(()=>{var Vd=0,lu=1,Gd=2;var wf=1,Mh=2,mi=3,Bi=0,en=1,Gn=2,Fi=0,Xs=1,cu=2,hu=3,uu=4,To=5,ns=100,Wd=101,Xd=102,qd=103,Yd=104,$d=200,or=201,Zd=202,Jd=203,Xl=204,ql=205,Kd=206,jd=207,Qd=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,Yl=0,$l=1,Zl=2,Zs=3,Jl=4,Kl=5,jl=6,Ql=7,bh=0,ap=1,op=2,Oi=0,lp=1,cp=2,hp=3,up=4,fp=5,dp=6,pp=7;var Ef=300,Js=301,Ks=302,tc=303,ec=304,Ao=306,nc=1e3,ss=1001,ic=1002,Xn=1003,mp=1004;var ha=1005;var Mn=1006,cl=1007;var rs=1008;var vi=1009,Tf=1010,Af=1011,Ir=1012,Sh=1013,as=1014,gi=1015,Vr=1016,wh=1017,Eh=1018,js=1020,Rf=35902,Cf=1021,If=1022,Wn=1023,Pf=1024,Lf=1025,qs=1026,Qs=1027,Df=1028,Th=1029,Uf=1030,Ah=1031;var Rh=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,sc=35840,rc=35841,ac=35842,oc=35843,lc=36196,cc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,_c=37815,yc=37816,vc=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,qa=36492,Ec=36494,Tc=36495,Nf=36283,Ac=36284,Rc=36285,Cc=36286;var Ya=2300,Ic=2301,hl=2302,fu=2400,du=2401,pu=2402;var gp=3200,xp=3201;var zf=0,_p=1,Kn="",tn="srgb",lr="srgb-linear",Ro="linear",ge="srgb";var Es=7680;var mu=519,yp=512,vp=513,Mp=514,Ff=515,bp=516,Sp=517,wp=518,Ep=519,Pc=35044;var gu="300 es",xi=2e3,$a=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Lc=180/Math.PI;function _i(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function Tp(n,t){return(n%t+t)%t}function fl(n,t,e){return(1-e)*n+e*t}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var st=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],w=s[1],E=s[4],_=s[7],z=s[2],A=s[5],M=s[8];return r[0]=a*x+o*w+l*z,r[3]=a*g+o*E+l*A,r[6]=a*p+o*_+l*M,r[1]=c*x+h*w+u*z,r[4]=c*g+h*E+u*A,r[7]=c*p+h*_+u*M,r[2]=d*x+f*w+m*z,r[5]=d*g+f*E+m*A,r[8]=d*p+f*_+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dl.makeScale(t,e)),this}rotate(t){return this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new Kt;function Of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ap(){let n=Za("canvas");return n.style.display="block",n}var xu={};function wr(n){n in xu||(xu[n]=!0,console.warn(n))}function Rp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Cp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ip(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(n.r=yi(n.r),n.g=yi(n.g),n.b=yi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Kn?Ro:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _u=[.64,.33,.3,.6,.15,.06],yu=[.2126,.7152,.0722],vu=[.3127,.329],Mu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[lr]:{primaries:_u,whitePoint:vu,transfer:Ro,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:yu,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:_u,whitePoint:vu,transfer:ge,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:yu,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}});var Ts,Dc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Za("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Za("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yi(e[i]/255)*255):e[i]=yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pp=0,Ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,Sn=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ss,s=ss,r=Mn,a=rs,o=Wn,l=vi,c=n.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=_i(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nc:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nc:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Ef;Sn.DEFAULT_ANISOTROPY=1;var Ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(f+1)/2,z=(p+1)/2,A=(h+d)/4,M=(u+x)/4,P=(m+g)/4;return E>_&&E>z?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=M/i):_>z?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):z<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),i=M/r,s=P/r),this.set(i,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ka=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*x,w=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let z=Math.sqrt(E),A=Math.atan2(z,p*w);g=Math.sin(g*A)/z,o=Math.sin(o*A)/z}let _=o*w;if(l=l*g+d*_,c=c*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-o){let z=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=z,c*=z,h*=z,u*=z}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new D,Su=new wn,os=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),fa.subVectors(this.max,gr),As.subVectors(t.a,gr),Rs.subVectors(t.b,gr),Cs.subVectors(t.c,gr),Ii.subVectors(Rs,As),Pi.subVectors(Cs,Rs),Zi.subVectors(As,Cs);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return!gl(e,As,Rs,Cs,fa)||(e=[1,0,0,0,1,0,0,0,1],!gl(e,As,Rs,Cs,fa))?!1:(da.crossVectors(Ii,Pi),e=[da.x,da.y,da.z],gl(e,As,Rs,Cs,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,ua=new os,As=new D,Rs=new D,Cs=new D,Ii=new D,Pi=new D,Zi=new D,gr=new D,fa=new D,da=new D,Ji=new D;function gl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ji.fromArray(n,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dp=new os,xr=new D,xl=new D,ls=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(xl)),this.expandByPoint(xr.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new D,_l=new D,pa=new D,Li=new D,yl=new D,ma=new D,vl=new D,tr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_l.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=Li.dot(this.direction),l=-Li.dot(pa),c=Li.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_l).addScaledVector(pa,d),f}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){yl.subVectors(e,t),ma.subVectors(i,t),vl.crossVectors(yl,ma);let a=this.direction.dot(vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,t);let l=o*this.direction.dot(ma.crossVectors(Li,ma));if(l<0)return null;let c=o*this.direction.dot(yl.cross(Li));if(c<0||l+c>a)return null;let h=-o*Li.dot(vl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Np)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Di.crossVectors(i,yn),Di.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Di.crossVectors(i,yn)),Di.normalize(),ga.crossVectors(yn,Di),s[0]=Di.x,s[4]=ga.x,s[8]=yn.x,s[1]=Di.y,s[5]=ga.y,s[9]=yn.y,s[2]=Di.z,s[6]=ga.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],w=i[3],E=i[7],_=i[11],z=i[15],A=s[0],M=s[4],P=s[8],b=s[12],y=s[1],I=s[5],H=s[9],U=s[13],k=s[2],Y=s[6],W=s[10],nt=s[14],$=s[3],ft=s[7],vt=s[11],Tt=s[15];return r[0]=a*A+o*y+l*k+c*$,r[4]=a*M+o*I+l*Y+c*ft,r[8]=a*P+o*H+l*W+c*vt,r[12]=a*b+o*U+l*nt+c*Tt,r[1]=h*A+u*y+d*k+f*$,r[5]=h*M+u*I+d*Y+f*ft,r[9]=h*P+u*H+d*W+f*vt,r[13]=h*b+u*U+d*nt+f*Tt,r[2]=m*A+x*y+g*k+p*$,r[6]=m*M+x*I+g*Y+p*ft,r[10]=m*P+x*H+g*W+p*vt,r[14]=m*b+x*U+g*nt+p*Tt,r[3]=w*A+E*y+_*k+z*$,r[7]=w*M+E*I+_*Y+z*ft,r[11]=w*P+E*H+_*W+z*vt,r[15]=w*b+E*U+_*nt+z*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],w=u*g*c-x*d*c+x*l*f-o*g*f-u*l*p+o*d*p,E=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,_=h*x*c-m*u*c+m*o*f-a*x*f-h*o*p+a*u*p,z=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,A=e*w+i*E+s*_+r*z;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return t[0]=w*M,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*p-i*d*p)*M,t[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*p+i*l*p)*M,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*M,t[4]=E*M,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*M,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*M,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*M,t[8]=_*M,t[9]=(m*u*r-h*x*r-m*i*f+e*x*f+h*i*p-e*u*p)*M,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*p+e*o*p)*M,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*M,t[12]=z*M,t[13]=(h*x*s-m*u*s+m*i*d-e*x*d-h*i*g+e*u*g)*M,t[14]=(m*o*s-a*x*s-m*i*l+e*x*l+a*i*g-e*o*g)*M,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,w=l*c,E=l*h,_=l*u,z=i.x,A=i.y,M=i.z;return s[0]=(1-(x+p))*z,s[1]=(f+_)*z,s[2]=(m-E)*z,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(g+w)*A,s[7]=0,s[8]=(m+E)*M,s[9]=(g-w)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,h=1/a,u=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=xi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(o===xi)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===$a)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=xi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,m,x;if(o===xi)m=(a+r)*u,x=-2*u;else if(o===$a)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new D,kn=new de,Up=new D(0,0,0),Np=new D(1,1,1),Di=new D,ga=new D,yn=new D,wu=new de,Eu=new wn,Ln=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Tu=new D,Ps=new wn,fi=new de,xa=new D,_r=new D,Fp=new D,Op=new wn,Au=new D(1,0,0),Ru=new D(0,1,0),Cu=new D(0,0,1),Iu={type:"added"},Bp={type:"removed"},Ls={type:"childadded",child:null},Ml={type:"childremoved",child:null},Ge=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ln,i=new wn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xa.copy(t):xa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(_r,xa,this.up):fi.lookAt(xa,_r,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(fi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new D(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new D,di=new D,bl=new D,pi=new D,Ds=new D,Us=new D,Pu=new D,Sl=new D,wl=new D,El=new D,Tl=new Ue,Al=new Ue,Rl=new Ue,zi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),di.subVectors(i,e),bl.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(di),l=Hn.dot(bl),c=di.dot(di),h=di.dot(bl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Tl.setScalar(0),Al.setScalar(0),Rl.setScalar(0),Tl.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,i),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),di.subVectors(t,e),Hn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,i),Us.subVectors(r,i),Sl.subVectors(t,i);let l=Ds.dot(Sl),c=Us.dot(Sl);if(l<=0&&c<=0)return e.copy(i);wl.subVectors(t,s);let h=Ds.dot(wl),u=Us.dot(wl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ds,a);El.subVectors(t,r);let f=Ds.dot(El),m=Us.dot(El);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Us,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Pu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Pu,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Ds,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Tp(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Cl(a,r,t+1/3),this.g=Cl(a,r,t),this.b=Cl(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=Bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return oe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(qe(Qe.r*255,0,255))*65536+Math.round(qe(Qe.g*255,0,255))*256+Math.round(qe(Qe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=tn){oe.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(_a);let i=fl(Ui.h,_a.h,e),s=fl(Ui.s,_a.s,e),r=fl(Ui.l,_a.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Bt;Bt.NAMES=Bf;var kp=0,Qn=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=_i(),this.name="",this.blending=Xs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new D,ya=new st,pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var ja=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qa=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hp=0,Pn=new de,Il=new Ge,Ns=new D,vn=new os,yr=new os,Ve=new D,Ce=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(vn.min,yr.min),vn.expandByPoint(Ve),Ve.addVectors(vn.max,yr.max),vn.expandByPoint(Ve)):(vn.expandByPoint(yr.min),vn.expandByPoint(yr.max))}vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),Ve.add(Ns)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;let c=new D,h=new D,u=new D,d=new st,f=new st,m=new st,x=new D,g=new D;function p(P,b,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[P].add(x),o[b].add(x),o[y].add(x),l[P].add(g),l[b].add(g),l[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,b=w.length;P<b;++P){let y=w[P],I=y.start,H=y.count;for(let U=I,k=I+H;U<k;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new D,_=new D,z=new D,A=new D;function M(P){z.fromBufferAttribute(s,P),A.copy(z);let b=o[P];E.copy(b),E.sub(z.multiplyScalar(z.dot(b))).normalize(),_.crossVectors(A,b);let I=_.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,I)}for(let P=0,b=w.length;P<b;++P){let y=w[P],I=y.start,H=y.count;for(let U=I,k=I+H;U<k;U+=3)M(t.getX(U+0)),M(t.getX(U+1)),M(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new de,Ki=new tr,va=new ls,Du=new D,Ma=new D,ba=new D,Sa=new D,Pl=new D,wa=new D,Uu=new D,Ea=new D,_e=class extends Ge{constructor(t=new Ce,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pl.fromBufferAttribute(u,t),a?wa.addScaledVector(Pl,h):wa.addScaledVector(Pl.sub(e),h))}e.add(wa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(va.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(va,Du)===null||Ki.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Lu),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=w,z=E;_<z;_+=3){let A=o.getX(_),M=o.getX(_+1),P=o.getX(_+2);s=Ta(this,p,t,i,c,h,u,A,M,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let w=o.getX(g),E=o.getX(g+1),_=o.getX(g+2);s=Ta(this,a,t,i,c,h,u,w,E,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=w,z=E;_<z;_+=3){let A=_,M=_+1,P=_+2;s=Ta(this,p,t,i,c,h,u,A,M,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let w=g,E=g+1,_=g+2;s=Ta(this,a,t,i,c,h,u,w,E,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vp(n,t,e,i,s,r,a,o){let l;if(t.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:n}}function Ta(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ma),n.getVertexPosition(l,ba),n.getVertexPosition(c,Sa);let h=Vp(n,t,e,i,Ma,ba,Sa,Uu);if(h){let u=new D;zi.getBarycoord(Uu,Ma,ba,Sa,u),s&&(h.uv=zi.getInterpolatedAttribute(s,o,l,c,u,new st)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};zi.getNormal(Ma,ba,Sa,d.normal),h.face=d,h.barycoord=u}return h}var cn=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function m(x,g,p,w,E,_,z,A,M,P,b){let y=_/M,I=z/P,H=_/2,U=z/2,k=A/2,Y=M+1,W=P+1,nt=0,$=0,ft=new D;for(let vt=0;vt<W;vt++){let Tt=vt*I-U;for(let qt=0;qt<Y;qt++){let ce=qt*y-H;ft[x]=ce*w,ft[g]=Tt*E,ft[p]=k,c.push(ft.x,ft.y,ft.z),ft[x]=0,ft[g]=0,ft[p]=A>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(qt/M),u.push(1-vt/P),nt+=1}}for(let vt=0;vt<P;vt++)for(let Tt=0;Tt<M;Tt++){let qt=d+Tt+Y*vt,ce=d+Tt+Y*(vt+1),j=d+(Tt+1)+Y*(vt+1),lt=d+(Tt+1)+Y*vt;l.push(qt,ce,lt),l.push(ce,j,lt),$+=6}o.addGroup(f,$,b),f+=$,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function Gp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Wp={clone:er,merge:on},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},to=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new D,Nu=new st,zu=new st,ln=class extends to{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,zu),e.subVectors(zu,Nu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Fs=1,zc=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(zs,Fs,t,e);s.layers=this.layers,this.add(s);let r=new ln(zs,Fs,t,e);r.layers=this.layers,this.add(r);let a=new ln(zs,Fs,t,e);a.layers=this.layers,this.add(a);let o=new ln(zs,Fs,t,e);o.layers=this.layers,this.add(o);let l=new ln(zs,Fs,t,e);l.layers=this.layers,this.add(l);let c=new ln(zs,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},eo=class extends Sn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fc=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new eo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Fi});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=Mn),new zc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ll=new D,Yp=new D,$p=new Kt,Vn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ll.subVectors(i,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$p.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new ls,Aa=new D,Lr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],w=s[13],E=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,g-f,_-p).normalize(),i[1].setComponents(l+r,d+c,g+f,_+p).normalize(),i[2].setComponents(l+a,d+h,g+m,_+w).normalize(),i[3].setComponents(l-a,d-h,g-m,_-w).normalize(),i[4].setComponents(l-o,d-u,g-x,_-E).normalize(),e===xi)i[5].setComponents(l+o,d+u,g+x,_+E).normalize();else if(e===$a)i[5].setComponents(o,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yn=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let w=p*d-a;for(let E=0;E<c;E++){let _=E*u-r;m.push(_,-w,0),x.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let E=w+c*p,_=w+c*(p+1),z=w+1+c*(p+1),A=w+1+c*p;f.push(E,_,A),f.push(_,z,A)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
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
#endif`,zm=`#ifdef USE_FOG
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
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Jp,alphahash_pars_fragment:Kp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:_m,common:ym,cube_uv_reflection_fragment:vm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:bm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Em,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Vm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:zm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:$m,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:b0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:z0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:k0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:Z0,background_frag:J0,backgroundCube_vert:K0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:ag,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:wg,shadow_vert:Eg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg},dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Jn={basic:{uniforms:on([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:on([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:on([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:on([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:on([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:on([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:on([dt.points,dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:on([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:on([dt.common,dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:on([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:on([dt.sprite,dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:on([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:on([dt.lights,dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Jn.physical={uniforms:on([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ra={r:0,b:0,g:0},Qi=new Ln,Cg=new de;function Ig(n,t,e,i,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?e:t).get(E)),E}function x(w){let E=!1,_=m(w);_===null?p(o,l):_&&_.isColor&&(p(_,1),E=!0);let z=n.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,a):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,E){let _=m(E);_&&(_.isCubeTexture||_.mapping===Ao)?(h===void 0&&(h=new _e(new cn(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:er(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(E.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Qi)),h.material.toneMapped=oe.getTransfer(_.colorSpace)!==ge,(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new _e(new Yn(2,2),new Be({name:"BackgroundMaterial",uniforms:er(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=oe.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,E){w.getRGB(Ra,kf(n)),i.buffers.color.setClear(Ra.r,Ra.g,Ra.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),l=E,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:x,addToRenderList:g}}function Pg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,I,H,U,k){let Y=!1,W=u(U,H,I);r!==W&&(r=W,c(r.object)),Y=f(y,U,H,k),Y&&m(y,U,H,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(y,I,H,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,H){let U=H.wireframe===!0,k=i[y.id];k===void 0&&(k={},i[y.id]=k);let Y=k[I.id];Y===void 0&&(Y={},k[I.id]=Y);let W=Y[U];return W===void 0&&(W=d(l()),Y[U]=W),W}function d(y){let I=[],H=[],U=[];for(let k=0;k<e;k++)I[k]=0,H[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,I,H,U){let k=r.attributes,Y=I.attributes,W=0,nt=H.getAttributes();for(let $ in nt)if(nt[$].location>=0){let vt=k[$],Tt=Y[$];if(Tt===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Tt=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Tt=y.instanceColor)),vt===void 0||vt.attribute!==Tt||Tt&&vt.data!==Tt.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function m(y,I,H,U){let k={},Y=I.attributes,W=0,nt=H.getAttributes();for(let $ in nt)if(nt[$].location>=0){let vt=Y[$];vt===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor));let Tt={};Tt.attribute=vt,vt&&vt.data&&(Tt.data=vt.data),k[$]=Tt,W++}r.attributes=k,r.attributesNum=W,r.index=U}function x(){let y=r.newAttributes;for(let I=0,H=y.length;I<H;I++)y[I]=0}function g(y){p(y,0)}function p(y,I){let H=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;H[y]=1,U[y]===0&&(n.enableVertexAttribArray(y),U[y]=1),k[y]!==I&&(n.vertexAttribDivisor(y,I),k[y]=I)}function w(){let y=r.newAttributes,I=r.enabledAttributes;for(let H=0,U=I.length;H<U;H++)I[H]!==y[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function E(y,I,H,U,k,Y,W){W===!0?n.vertexAttribIPointer(y,I,H,k,Y):n.vertexAttribPointer(y,I,H,U,k,Y)}function _(y,I,H,U){x();let k=U.attributes,Y=H.getAttributes(),W=I.defaultAttributeValues;for(let nt in Y){let $=Y[nt];if($.location>=0){let ft=k[nt];if(ft===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),ft!==void 0){let vt=ft.normalized,Tt=ft.itemSize,qt=t.get(ft);if(qt===void 0)continue;let ce=qt.buffer,j=qt.type,lt=qt.bytesPerElement,Rt=j===n.INT||j===n.UNSIGNED_INT||ft.gpuType===Sh;if(ft.isInterleavedBufferAttribute){let ht=ft.data,Nt=ht.stride,Gt=ft.offset;if(ht.isInstancedInterleavedBuffer){for(let kt=0;kt<$.locationSize;kt++)p($.location+kt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let kt=0;kt<$.locationSize;kt++)g($.location+kt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let kt=0;kt<$.locationSize;kt++)E($.location+kt,Tt/$.locationSize,j,vt,Nt*lt,(Gt+Tt/$.locationSize*kt)*lt,Rt)}else{if(ft.isInstancedBufferAttribute){for(let ht=0;ht<$.locationSize;ht++)p($.location+ht,ft.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ht=0;ht<$.locationSize;ht++)g($.location+ht);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let ht=0;ht<$.locationSize;ht++)E($.location+ht,Tt/$.locationSize,j,vt,Tt*lt,Tt/$.locationSize*ht*lt,Rt)}}else if(W!==void 0){let vt=W[nt];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv($.location,vt);break;case 3:n.vertexAttrib3fv($.location,vt);break;case 4:n.vertexAttrib4fv($.location,vt);break;default:n.vertexAttrib1fv($.location,vt)}}}}w()}function z(){P();for(let y in i){let I=i[y];for(let H in I){let U=I[H];for(let k in U)h(U[k].object),delete U[k];delete I[H]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let H in I){let U=I[H];for(let k in U)h(U[k].object),delete U[k];delete I[H]}delete i[y.id]}function M(y){for(let I in i){let H=i[I];if(H[y.id]===void 0)continue;let U=H[y.id];for(let k in U)h(U[k].object),delete U[k];delete H[y.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:A,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Lg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Wn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let P=M===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==vi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==gi&&!P)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),z=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:z,maxSamples:A}}function Ug(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Vn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:i,E=w*4,_=p.clippingState||null;l.value=_,_=h(m,d,E,f);for(let z=0;z!==E;++z)_[z]=e[z];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,_=f;E!==x;++E,_+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ng(n){let t=new WeakMap;function e(a,o){return o===tc?a.mapping=Js:o===ec&&(a.mapping=Ks),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===tc||o===ec)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Fc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var nr=class extends to{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,Fu=[.125,.215,.35,.446,.526,.582],is=20,Dl=new nr,Ou=new Bt,Ul=null,Nl=0,zl=0,Fl=!1,es=(1+Math.sqrt(5))/2,Os=1/es,Bu=[new D(-es,Os,0),new D(es,Os,0),new D(-Os,0,es),new D(Os,0,es),new D(0,es,-Os),new D(0,es,Os),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],no=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Nl,zl),this._renderer.xr.enabled=Fl,t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Vr,format:Wn,colorSpace:lr,depthBuffer:!1},s=ku(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ku(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Fg(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Dl)}_sceneToCubeUV(t,e,i,s){let o=new ln(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ou),h.toneMapping=Oi,h.autoClear=!1;let f=new ti({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new _e(new cn,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Ou),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let E=this._cubeSize;Ca(s,w*E,p>2?E:0,E,E),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new _e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Dl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bu[(s-r-1)%Bu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);let p=[],w=0;for(let M=0;M<is;++M){let P=M/x,b=Math.exp(-P*P/2);p.push(b),M===0?w+=b:M<g&&(w+=2*b)}for(let M=0;M<p.length;M++)p[M]=p[M]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=m,d.mipInt.value=E-i;let _=this._sizeLods[s],z=3*_*(s>E-Gs?s-E+Gs:0),A=4*(this._cubeSize-_);Ca(e,z,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Dl)}};function zg(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+Fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Gs?l=Fu[a-n+Gs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*f),E=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){let M=A%3*2/3-1,P=A>2?0:-1,b=[M,P,0,M+2/3,P,0,M+2/3,P+1,0,M,P,0,M+2/3,P+1,0,M,P+1,0];w.set(b,x*m*A),E.set(d,g*m*A);let y=[A,A,A,A,A,A];_.set(y,p*m*A)}let z=new Ce;z.setAttribute("position",new pe(w,x)),z.setAttribute("uv",new pe(E,g)),z.setAttribute("faceIndex",new pe(_,p)),t.push(z),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ku(n,t,e){let i=new qn(n,t,e);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Fg(n,t,e){let i=new Float32Array(is),s=new D(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Hu(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Vu(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function Og(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===tc||l===ec,h=l===Js||l===Ks;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new no(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new no(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Bg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kg(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let E=0,_=w.length;E<_;E+=3){let z=w[E+0],A=w[E+1],M=w[E+2];d.push(z,A,A,M,M,z)}}else if(m!==void 0){let w=m.array;x=m.version;for(let E=0,_=w.length/3-1;E<_;E+=3){let z=E+0,A=E+1,M=E+2;d.push(z,A,A,M,M,z)}}else return;let g=new(Of(d)?Qa:ja)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Hg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*x[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Gg(n,t,e){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let _=o.attributes.position.count*E,z=1;_>t.maxTextureSize&&(z=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*z*4*u),M=new Ka(A,_,z,u);M.type=gi,M.needsUpdate=!0;let P=E*4;for(let y=0;y<u;y++){let I=g[y],H=p[y],U=w[y],k=_*z*4*y;for(let Y=0;Y<I.count;Y++){let W=Y*P;f===!0&&(s.fromBufferAttribute(I,Y),A[k+W+0]=s.x,A[k+W+1]=s.y,A[k+W+2]=s.z,A[k+W+3]=0),m===!0&&(s.fromBufferAttribute(H,Y),A[k+W+4]=s.x,A[k+W+5]=s.y,A[k+W+6]=s.z,A[k+W+7]=0),x===!0&&(s.fromBufferAttribute(U,Y),A[k+W+8]=s.x,A[k+W+9]=s.y,A[k+W+10]=s.z,A[k+W+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new st(_,z)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Wg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var io=class extends Sn{constructor(t,e,i,s,r,a,o,l,c,h=qs){if(h!==qs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qs&&(i=as),i===void 0&&h===Qs&&(i=js),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xn,this.minFilter=l!==void 0?l:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vf=new Sn,Gu=new io(1,1),Gf=new Ka,Wf=new Nc,Xf=new eo,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),$u=new Float32Array(4);function cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Co(n,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Xg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),He(e,i)}}function Jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;Yu.set(i),n.uniformMatrix3fv(this.addr,!1,Yu),He(e,i)}}function Kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;qu.set(i),n.uniformMatrix4fv(this.addr,!1,qu),He(e,i)}}function jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function ax(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gu.compareFunction=Ff,r=Gu):r=Vf,e.setTexture2D(t||r,s)}function ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wf,s)}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xf,s)}function cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gf,s)}function hx(n){switch(n){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return $g;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(n,t){n.uniform1fv(this.addr,t)}function fx(n,t){let e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function dx(n,t){let e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function px(n,t){let e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function mx(n,t){let e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gx(n,t){let e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xx(n,t){let e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _x(n,t){n.uniform1iv(this.addr,t)}function yx(n,t){n.uniform2iv(this.addr,t)}function vx(n,t){n.uniform3iv(this.addr,t)}function Mx(n,t){n.uniform4iv(this.addr,t)}function bx(n,t){n.uniform1uiv(this.addr,t)}function Sx(n,t){n.uniform2uiv(this.addr,t)}function wx(n,t){n.uniform3uiv(this.addr,t)}function Ex(n,t){n.uniform4uiv(this.addr,t)}function Tx(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vf,r[a])}function Ax(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function Rx(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xf,r[a])}function Cx(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gf,r[a])}function Ix(n){switch(n){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return wx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Zu(n,t){n.seq.push(t),n.map[t.id]=t}function Px(n,t,e){let i=n.name,s=i.length;for(Ol.lastIndex=0;;){let r=Ol.exec(i),a=Ol.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zu(e,c===void 0?new Oc(o,n,t):new Bc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new kc(o),Zu(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Px(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Lx=37297,Dx=0;function Ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ku=new Kt;function Nx(n){oe._getMatrix(Ku,oe.workingColorSpace,n);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ro:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ju(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ux(n.getShaderSource(t),a)}else return s}function zx(n,t){let e=Nx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fx(n,t){let e;switch(t){case lp:e="Linear";break;case cp:e="Reinhard";break;case hp:e="Cineon";break;case up:e="ACESFilmic";break;case dp:e="AgX";break;case pp:e="Neutral";break;case fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ia=new D;function Ox(){oe.getLuminanceCoefficients(Ia);let n=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function kx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Er(n){return n!==""}function Qu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(Vx,Wx)}var Gx=new Map;function Wx(n,t){let e=Qt[t];if(e===void 0){let i=Gx.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(n){return n.replace(Xx,qx)}function qx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function $x(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Jx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bh:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case op:t="ENVMAP_BLENDING_ADD";break}return t}function Kx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yx(e),c=$x(e),h=Zx(e),u=Jx(e),d=Kx(e),f=Bx(e),m=kx(r),x=s.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(g=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,zx("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=Hc(a),a=Qu(a,e),a=tf(a,e),o=Hc(o),o=Qu(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=w+g+a,_=w+p+o,z=Ju(s,s.VERTEX_SHADER,E),A=Ju(s,s.FRAGMENT_SHADER,_);s.attachShader(x,z),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(I){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(z).trim(),k=s.getShaderInfoLog(A).trim(),Y=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,z,A);else{let nt=ju(s,z,"vertex"),$=ju(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+nt+`
`+$)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||k==="")&&(W=!1);W&&(I.diagnostics={runnable:Y,programLog:H,vertexShader:{log:U,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(z),s.deleteShader(A),P=new $s(s,x),b=Hx(s,x)}let P;this.getUniforms=function(){return P===void 0&&M(this),P};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Lx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=z,this.fragmentShader=A,this}var Qx=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gc(t),e.set(t,i)),i}},Gc=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function t1(n,t,e,i,s,r,a){let o=new Pr,l=new Vc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,y,I,H,U){let k=H.fog,Y=U.geometry,W=b.isMeshStandardMaterial?H.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),$=nt&&nt.mapping===Ao?nt.image.height:null,ft=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tt=vt!==void 0?vt.length:0,qt=0;Y.morphAttributes.position!==void 0&&(qt=1),Y.morphAttributes.normal!==void 0&&(qt=2),Y.morphAttributes.color!==void 0&&(qt=3);let ce,j,lt,Rt;if(ft){let fe=Jn[ft];ce=fe.vertexShader,j=fe.fragmentShader}else ce=b.vertexShader,j=b.fragmentShader,l.update(b),lt=l.getVertexShaderID(b),Rt=l.getFragmentShaderID(b);let ht=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,kt=U.isBatchedMesh===!0,ae=!!b.map,tt=!!b.matcap,ot=!!nt,C=!!b.aoMap,Dt=!!b.lightMap,it=!!b.bumpMap,St=!!b.normalMap,ut=!!b.displacementMap,Ft=!!b.emissiveMap,Mt=!!b.metalnessMap,T=!!b.roughnessMap,v=b.anisotropy>0,V=b.clearcoat>0,J=b.dispersion>0,et=b.iridescence>0,K=b.sheen>0,Ct=b.transmission>0,pt=v&&!!b.anisotropyMap,bt=V&&!!b.clearcoatMap,ne=V&&!!b.clearcoatNormalMap,rt=V&&!!b.clearcoatRoughnessMap,wt=et&&!!b.iridescenceMap,Ot=et&&!!b.iridescenceThicknessMap,Vt=K&&!!b.sheenColorMap,Et=K&&!!b.sheenRoughnessMap,se=!!b.specularMap,jt=!!b.specularColorMap,be=!!b.specularIntensityMap,F=Ct&&!!b.transmissionMap,mt=Ct&&!!b.thicknessMap,Z=!!b.gradientMap,Q=!!b.alphaMap,yt=b.alphaTest>0,gt=!!b.alphaHash,Zt=!!b.extensions,De=Oi;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(De=n.toneMapping);let Ke={shaderID:ft,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:j,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:Rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:kt,batchingColor:kt&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:lr,alphaToCoverage:!!b.alphaToCoverage,map:ae,matcap:tt,envMap:ot,envMapMode:ot&&nt.mapping,envMapCubeUVHeight:$,aoMap:C,lightMap:Dt,bumpMap:it,normalMap:St,displacementMap:d&&ut,emissiveMap:Ft,normalMapObjectSpace:St&&b.normalMapType===_p,normalMapTangentSpace:St&&b.normalMapType===zf,metalnessMap:Mt,roughnessMap:T,anisotropy:v,anisotropyMap:pt,clearcoat:V,clearcoatMap:bt,clearcoatNormalMap:ne,clearcoatRoughnessMap:rt,dispersion:J,iridescence:et,iridescenceMap:wt,iridescenceThicknessMap:Ot,sheen:K,sheenColorMap:Vt,sheenRoughnessMap:Et,specularMap:se,specularColorMap:jt,specularIntensityMap:be,transmission:Ct,transmissionMap:F,thicknessMap:mt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:yt,alphaHash:gt,combine:b.combine,mapUv:ae&&x(b.map.channel),aoMapUv:C&&x(b.aoMap.channel),lightMapUv:Dt&&x(b.lightMap.channel),bumpMapUv:it&&x(b.bumpMap.channel),normalMapUv:St&&x(b.normalMap.channel),displacementMapUv:ut&&x(b.displacementMap.channel),emissiveMapUv:Ft&&x(b.emissiveMap.channel),metalnessMapUv:Mt&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:pt&&x(b.anisotropyMap.channel),clearcoatMapUv:bt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(b.sheenRoughnessMap.channel),specularMapUv:se&&x(b.specularMap.channel),specularColorMapUv:jt&&x(b.specularColorMap.channel),specularIntensityMapUv:be&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:mt&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(St||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(ae||Q),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:qt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:ae&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(w(y,b),E(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function E(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let y=m[b.type],I;if(y){let H=Jn[y];I=Wp.clone(H.uniforms)}else I=b.uniforms;return I}function z(b,y){let I;for(let H=0,U=h.length;H<U;H++){let k=h[H];if(k.cacheKey===y){I=k,++I.usedTimes;break}}return I===void 0&&(I=new jx(n,y,b,r),h.push(I)),I}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function M(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:z,releaseProgram:A,releaseShaderCache:M,programs:h,dispose:P}}function e1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function n1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||n1),i.length>1&&i.sort(d||sf),s.length>1&&s.sort(d||sf)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function i1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new rf,n.set(i,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function s1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function r1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var a1=0;function o1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function l1(n){let t=new s1,e=r1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new de,a=new de;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,w=0,E=0,_=0,z=0,A=0,M=0;c.sort(o1);for(let b=0,y=c.length;b<y;b++){let I=c[b],H=I.color,U=I.intensity,k=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*U,u+=H.g*U,d+=H.b*U;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],U);M++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,$=e.get(I);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=I.shadow.matrix,w++}i.directional[f]=W,f++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(H).multiplyScalar(U),W.distance=k,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let nt=I.shadow;if(I.map&&(i.spotLightMap[z]=I.map,z++,nt.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=nt.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(H).multiplyScalar(U),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=W,g++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let nt=I.shadow,$=e.get(I);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,$.shadowCameraNear=nt.camera.near,$.shadowCameraFar=nt.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=W,m++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(U),W.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==z||P.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=_+z-A,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=M,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=z,P.numLightProbes=M,i.version=a1++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let E=c[p];if(E.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(E.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(E.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function af(n){let t=new l1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function c1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new af(n),t.set(s,[o])):r>=a.length?(o=new af(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Wc=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function f1(n,t,e){let i=new Lr,s=new st,r=new st,a=new Ue,o=new Wc({depthPacking:xp}),l=new Xc,c={},h=e.maxTextureSize,u={[Bi]:en,[en]:Bi,[Gn]:Gn},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:h1,fragmentShader:u1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let p=this.type;this.render=function(A,M,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Fi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=p!==mi&&this.type===mi,k=p===mi&&this.type!==mi;for(let Y=0,W=A.length;Y<W;Y++){let nt=A[Y],$=nt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ft=$.getFrameExtents();if(s.multiply(ft),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,$.mapSize.y=r.y)),$.map===null||U===!0||k===!0){let Tt=this.type!==mi?{minFilter:Xn,magFilter:Xn}:{};$.map!==null&&$.map.dispose(),$.map=new qn(s.x,s.y,Tt),$.map.texture.name=nt.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let vt=$.getViewportCount();for(let Tt=0;Tt<vt;Tt++){let qt=$.getViewport(Tt);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),H.viewport(a),$.updateMatrices(nt,Tt),i=$.getFrustum(),_(M,P,$.camera,nt,this.type)}$.isPointLightShadow!==!0&&this.type===mi&&w($,P),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,y,I)};function w(A,M){let P=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(M,null,P,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(M,null,P,f,x,null)}function E(A,M,P,b){let y=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?l:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let H=y.uuid,U=M.uuid,k=c[H];k===void 0&&(k={},c[H]=k);let Y=k[U];Y===void 0&&(Y=y.clone(),k[U]=Y,M.addEventListener("dispose",z)),y=Y}if(y.visible=M.visible,y.wireframe=M.wireframe,b===mi?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=n.properties.get(y);H.light=P}return y}function _(A,M,P,b,y){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===mi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let U=t.update(A),k=A.material;if(Array.isArray(k)){let Y=U.groups;for(let W=0,nt=Y.length;W<nt;W++){let $=Y[W],ft=k[$.materialIndex];if(ft&&ft.visible){let vt=E(A,ft,b,y);A.onBeforeShadow(n,A,M,P,U,vt,$),n.renderBufferDirect(P,null,U,vt,A,$),A.onAfterShadow(n,A,M,P,U,vt,$)}}}else if(k.visible){let Y=E(A,k,b,y);A.onBeforeShadow(n,A,M,P,U,Y,null),n.renderBufferDirect(P,null,U,Y,A,null),A.onAfterShadow(n,A,M,P,U,Y,null)}}let H=A.children;for(let U=0,k=H.length;U<k;U++)_(H[U],M,P,b,y)}function z(A){A.target.removeEventListener("dispose",z);for(let P in c){let b=c[P],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var d1={[Yl]:$l,[Zl]:jl,[Jl]:Ql,[Zs]:Kl,[$l]:Yl,[jl]:Zl,[Ql]:Jl,[Kl]:Zs};function p1(n,t){function e(){let F=!1,mt=new Ue,Z=null,Q=new Ue(0,0,0,0);return{setMask:function(yt){Z!==yt&&!F&&(n.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){F=yt},setClear:function(yt,gt,Zt,De,Ke){Ke===!0&&(yt*=De,gt*=De,Zt*=De),mt.set(yt,gt,Zt,De),Q.equals(mt)===!1&&(n.clearColor(yt,gt,Zt,De),Q.copy(mt))},reset:function(){F=!1,Z=null,Q.set(-1,0,0,0)}}}function i(){let F=!1,mt=!1,Z=null,Q=null,yt=null;return{setReversed:function(gt){if(mt!==gt){let Zt=t.get("EXT_clip_control");mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let De=yt;yt=null,this.setClear(De)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?ht(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(gt){Z!==gt&&!F&&(n.depthMask(gt),Z=gt)},setFunc:function(gt){if(mt&&(gt=d1[gt]),Q!==gt){switch(gt){case Yl:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=gt}},setLocked:function(gt){F=gt},setClear:function(gt){yt!==gt&&(mt&&(gt=1-gt),n.clearDepth(gt),yt=gt)},reset:function(){F=!1,Z=null,Q=null,yt=null,mt=!1}}}function s(){let F=!1,mt=null,Z=null,Q=null,yt=null,gt=null,Zt=null,De=null,Ke=null;return{setTest:function(fe){F||(fe?ht(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(fe){mt!==fe&&!F&&(n.stencilMask(fe),mt=fe)},setFunc:function(fe,Fn,li){(Z!==fe||Q!==Fn||yt!==li)&&(n.stencilFunc(fe,Fn,li),Z=fe,Q=Fn,yt=li)},setOp:function(fe,Fn,li){(gt!==fe||Zt!==Fn||De!==li)&&(n.stencilOp(fe,Fn,li),gt=fe,Zt=Fn,De=li)},setLocked:function(fe){F=fe},setClear:function(fe){Ke!==fe&&(n.clearStencil(fe),Ke=fe)},reset:function(){F=!1,mt=null,Z=null,Q=null,yt=null,gt=null,Zt=null,De=null,Ke=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,E=null,_=null,z=null,A=null,M=new Bt(0,0,0),P=0,b=!1,y=null,I=null,H=null,U=null,k=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec($)[1]),W=nt>=1):$.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=nt>=2);let ft=null,vt={},Tt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),ce=new Ue().fromArray(Tt),j=new Ue().fromArray(qt);function lt(F,mt,Z,Q){let yt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(F,gt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<Z;Zt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(mt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return gt}let Rt={};Rt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(Zs),it(!1),St(lu),ht(n.CULL_FACE),C(Fi);function ht(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Nt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Gt(F,mt){return u[F]!==mt?(n.bindFramebuffer(F,mt),u[F]=mt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=mt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function kt(F,mt){let Z=f,Q=!1;if(F){Z=d.get(mt),Z===void 0&&(Z=[],d.set(mt,Z));let yt=F.textures;if(Z.length!==yt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Zt=yt.length;gt<Zt;gt++)Z[gt]=n.COLOR_ATTACHMENT0+gt;Z.length=yt.length,Q=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Z)}function ae(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let tt={[ns]:n.FUNC_ADD,[Wd]:n.FUNC_SUBTRACT,[Xd]:n.FUNC_REVERSE_SUBTRACT};tt[qd]=n.MIN,tt[Yd]=n.MAX;let ot={[$d]:n.ZERO,[or]:n.ONE,[Zd]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[Qd]:n.DST_COLOR,[Kd]:n.DST_ALPHA,[Jd]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[jd]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function C(F,mt,Z,Q,yt,gt,Zt,De,Ke,fe){if(F===Fi){x===!0&&(Nt(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),F!==To){if(F!==g||fe!==b){if((p!==ns||_!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,_=ns),fe)switch(F){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cu:n.blendFunc(n.ONE,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,E=null,z=null,A=null,M.set(0,0,0),P=0,g=F,b=fe}return}yt=yt||mt,gt=gt||Z,Zt=Zt||Q,(mt!==p||yt!==_)&&(n.blendEquationSeparate(tt[mt],tt[yt]),p=mt,_=yt),(Z!==w||Q!==E||gt!==z||Zt!==A)&&(n.blendFuncSeparate(ot[Z],ot[Q],ot[gt],ot[Zt]),w=Z,E=Q,z=gt,A=Zt),(De.equals(M)===!1||Ke!==P)&&(n.blendColor(De.r,De.g,De.b,Ke),M.copy(De),P=Ke),g=F,b=!1}function Dt(F,mt){F.side===Gn?Nt(n.CULL_FACE):ht(n.CULL_FACE);let Z=F.side===en;mt&&(Z=!Z),it(Z),F.blending===Xs&&F.transparent===!1?C(Fi):C(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Q=F.stencilWrite;o.setTest(Q),Q&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function St(F){F!==Vd?(ht(n.CULL_FACE),F!==I&&(F===lu?n.cullFace(n.BACK):F===Gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),I=F}function ut(F){F!==H&&(W&&n.lineWidth(F),H=F)}function Ft(F,mt,Z){F?(ht(n.POLYGON_OFFSET_FILL),(U!==mt||k!==Z)&&(n.polygonOffset(mt,Z),U=mt,k=Z)):Nt(n.POLYGON_OFFSET_FILL)}function Mt(F){F?ht(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function T(F){F===void 0&&(F=n.TEXTURE0+Y-1),ft!==F&&(n.activeTexture(F),ft=F)}function v(F,mt,Z){Z===void 0&&(ft===null?Z=n.TEXTURE0+Y-1:Z=ft);let Q=vt[Z];Q===void 0&&(Q={type:void 0,texture:void 0},vt[Z]=Q),(Q.type!==F||Q.texture!==mt)&&(ft!==Z&&(n.activeTexture(Z),ft=Z),n.bindTexture(F,mt||Rt[F]),Q.type=F,Q.texture=mt)}function V(){let F=vt[ft];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){ce.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ce.copy(F))}function Et(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function se(F,mt){let Z=c.get(mt);Z===void 0&&(Z=new WeakMap,c.set(mt,Z));let Q=Z.get(F);Q===void 0&&(Q=n.getUniformBlockIndex(mt,F.name),Z.set(F,Q))}function jt(F,mt){let Q=c.get(mt).get(F);l.get(mt)!==Q&&(n.uniformBlockBinding(mt,Q,F.__bindingPointIndex),l.set(mt,Q))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ft=null,vt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,E=null,_=null,z=null,A=null,M=new Bt(0,0,0),P=0,b=!1,y=null,I=null,H=null,U=null,k=null,ce.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Nt,bindFramebuffer:Gt,drawBuffers:kt,useProgram:ae,setBlending:C,setMaterial:Dt,setFlipSided:it,setCullFace:St,setLineWidth:ut,setPolygonOffset:Ft,setScissorTest:Mt,activeTexture:T,bindTexture:v,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:wt,texImage3D:Ot,updateUBOMapping:se,uniformBlockBinding:jt,texStorage2D:ne,texStorage3D:rt,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:pt,compressedTexSubImage3D:bt,scissor:Vt,viewport:Et,reset:be}}function of(n,t,e,i){let s=m1(i);switch(e){case Cf:return n*t;case Pf:return n*t;case Lf:return n*t*2;case Df:return n*t/s.components*s.byteLength;case Th:return n*t/s.components*s.byteLength;case Uf:return n*t*2/s.components*s.byteLength;case Ah:return n*t*2/s.components*s.byteLength;case If:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Rh:return n*t*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:case oc:return Math.max(n,16)*Math.max(t,8)/4;case sc:case ac:return Math.max(n,8)*Math.max(t,8)/2;case lc:case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qa:case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nf:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m1(n){switch(n){case vi:case Tf:return{byteLength:1,components:1};case Ir:case Af:case Vr:return{byteLength:2,components:1};case wh:case Eh:return{byteLength:2,components:4};case as:case Sh:case gi:return{byteLength:4,components:1};case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function g1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return f?new OffscreenCanvas(T,v):Za("canvas")}function x(T,v,V){let J=1,et=Mt(T);if((et.width>V||et.height>V)&&(J=V/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(J*et.width),Ct=Math.floor(J*et.height);u===void 0&&(u=m(K,Ct));let pt=v?m(K,Ct):u;return pt.width=K,pt.height=Ct,pt.getContext("2d").drawImage(T,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Ct+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,v,V,J,et=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=v;if(v===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),v===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),v===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),v===n.RGBA){let Ct=et?Ro:oe.getTransfer(J);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Ct===ge?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(T,v){let V;return T?v===null||v===as||v===js?V=n.DEPTH24_STENCIL8:v===gi?V=n.DEPTH32F_STENCIL8:v===Ir&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===as||v===js?V=n.DEPTH_COMPONENT24:v===gi?V=n.DEPTH_COMPONENT32F:v===Ir&&(V=n.DEPTH_COMPONENT16),V}function z(T,v){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xn&&T.minFilter!==Mn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){let v=T.target;v.removeEventListener("dispose",A),P(v),v.isVideoTexture&&h.delete(v)}function M(T){let v=T.target;v.removeEventListener("dispose",M),y(v)}function P(T){let v=i.get(T);if(v.__webglInit===void 0)return;let V=T.source,J=d.get(V);if(J){let et=J[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(T),Object.keys(J).length===0&&d.delete(V)}i.remove(T)}function b(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let V=T.source,J=d.get(V);delete J[v.__cacheKey],a.memory.textures--}function y(T){let v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let et=0;et<v.__webglFramebuffer[J].length;et++)n.deleteFramebuffer(v.__webglFramebuffer[J][et]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=T.textures;for(let J=0,et=V.length;J<et;J++){let K=i.get(V[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(T)}let I=0;function H(){I=0}function U(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function k(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Y(T,v){let V=i.get(T);if(T.isVideoTexture&&ut(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,T,v);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function W(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){j(V,T,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function nt(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){j(V,T,v);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function $(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){lt(V,T,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let ft={[nc]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[ic]:n.MIRRORED_REPEAT},vt={[Xn]:n.NEAREST,[mp]:n.NEAREST_MIPMAP_NEAREST,[ha]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[cl]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Tt={[yp]:n.NEVER,[Ep]:n.ALWAYS,[vp]:n.LESS,[Ff]:n.LEQUAL,[Mp]:n.EQUAL,[wp]:n.GEQUAL,[bp]:n.GREATER,[Sp]:n.NOTEQUAL};function qt(T,v){if(v.type===gi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Mn||v.magFilter===cl||v.magFilter===ha||v.magFilter===rs||v.minFilter===Mn||v.minFilter===cl||v.minFilter===ha||v.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ft[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ft[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ft[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,vt[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,vt[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Tt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xn||v.minFilter!==ha&&v.minFilter!==rs||v.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ce(T,v){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));let J=v.source,et=d.get(J);et===void 0&&(et={},d.set(J,et));let K=k(v);if(K!==T.__cacheKey){et[K]===void 0&&(et[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[K].usedTimes++;let Ct=et[T.__cacheKey];Ct!==void 0&&(et[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(v)),T.__cacheKey=K,T.__webglTexture=et[K].texture}return V}function j(T,v,V){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);let et=ce(T,v),K=v.source;e.bindTexture(J,T.__webglTexture,n.TEXTURE0+V);let Ct=i.get(K);if(K.version!==Ct.__version||et===!0){e.activeTexture(n.TEXTURE0+V);let pt=oe.getPrimaries(oe.workingColorSpace),bt=v.colorSpace===Kn?null:oe.getPrimaries(v.colorSpace),ne=v.colorSpace===Kn||pt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let rt=x(v.image,!1,s.maxTextureSize);rt=Ft(v,rt);let wt=r.convert(v.format,v.colorSpace),Ot=r.convert(v.type),Vt=E(v.internalFormat,wt,Ot,v.colorSpace,v.isVideoTexture);qt(J,v);let Et,se=v.mipmaps,jt=v.isVideoTexture!==!0,be=Ct.__version===void 0||et===!0,F=K.dataReady,mt=z(v,rt);if(v.isDepthTexture)Vt=_(v.format===Qs,v.type),be&&(jt?e.texStorage2D(n.TEXTURE_2D,1,Vt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Vt,rt.width,rt.height,0,wt,Ot,null));else if(v.isDataTexture)if(se.length>0){jt&&be&&e.texStorage2D(n.TEXTURE_2D,mt,Vt,se[0].width,se[0].height);for(let Z=0,Q=se.length;Z<Q;Z++)Et=se[Z],jt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,wt,Ot,Et.data):e.texImage2D(n.TEXTURE_2D,Z,Vt,Et.width,Et.height,0,wt,Ot,Et.data);v.generateMipmaps=!1}else jt?(be&&e.texStorage2D(n.TEXTURE_2D,mt,Vt,rt.width,rt.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,wt,Ot,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,rt.width,rt.height,0,wt,Ot,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Vt,se[0].width,se[0].height,rt.depth);for(let Z=0,Q=se.length;Z<Q;Z++)if(Et=se[Z],v.format!==Wn)if(wt!==null)if(jt){if(F)if(v.layerUpdates.size>0){let yt=of(Et.width,Et.height,v.format,v.type);for(let gt of v.layerUpdates){let Zt=Et.data.subarray(gt*yt/Et.data.BYTES_PER_ELEMENT,(gt+1)*yt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,gt,Et.width,Et.height,1,wt,Zt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,rt.depth,wt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Vt,Et.width,Et.height,rt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,rt.depth,wt,Ot,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Vt,Et.width,Et.height,rt.depth,0,wt,Ot,Et.data)}else{jt&&be&&e.texStorage2D(n.TEXTURE_2D,mt,Vt,se[0].width,se[0].height);for(let Z=0,Q=se.length;Z<Q;Z++)Et=se[Z],v.format!==Wn?wt!==null?jt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Vt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,wt,Ot,Et.data):e.texImage2D(n.TEXTURE_2D,Z,Vt,Et.width,Et.height,0,wt,Ot,Et.data)}else if(v.isDataArrayTexture)if(jt){if(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Vt,rt.width,rt.height,rt.depth),F)if(v.layerUpdates.size>0){let Z=of(rt.width,rt.height,v.format,v.type);for(let Q of v.layerUpdates){let yt=rt.data.subarray(Q*Z/rt.data.BYTES_PER_ELEMENT,(Q+1)*Z/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,wt,Ot,yt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Ot,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,rt.width,rt.height,rt.depth,0,wt,Ot,rt.data);else if(v.isData3DTexture)jt?(be&&e.texStorage3D(n.TEXTURE_3D,mt,Vt,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Ot,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,rt.width,rt.height,rt.depth,0,wt,Ot,rt.data);else if(v.isFramebufferTexture){if(be)if(jt)e.texStorage2D(n.TEXTURE_2D,mt,Vt,rt.width,rt.height);else{let Z=rt.width,Q=rt.height;for(let yt=0;yt<mt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Vt,Z,Q,0,wt,Ot,null),Z>>=1,Q>>=1}}else if(se.length>0){if(jt&&be){let Z=Mt(se[0]);e.texStorage2D(n.TEXTURE_2D,mt,Vt,Z.width,Z.height)}for(let Z=0,Q=se.length;Z<Q;Z++)Et=se[Z],jt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,wt,Ot,Et):e.texImage2D(n.TEXTURE_2D,Z,Vt,wt,Ot,Et);v.generateMipmaps=!1}else if(jt){if(be){let Z=Mt(rt);e.texStorage2D(n.TEXTURE_2D,mt,Vt,Z.width,Z.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Ot,rt)}else e.texImage2D(n.TEXTURE_2D,0,Vt,wt,Ot,rt);g(v)&&p(J),Ct.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,V){if(v.image.length!==6)return;let J=ce(T,v),et=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let K=i.get(et);if(et.version!==K.__version||J===!0){e.activeTexture(n.TEXTURE0+V);let Ct=oe.getPrimaries(oe.workingColorSpace),pt=v.colorSpace===Kn?null:oe.getPrimaries(v.colorSpace),bt=v.colorSpace===Kn||Ct===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ne=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,wt=[];for(let Q=0;Q<6;Q++)!ne&&!rt?wt[Q]=x(v.image[Q],!0,s.maxCubemapSize):wt[Q]=rt?v.image[Q].image:v.image[Q],wt[Q]=Ft(v,wt[Q]);let Ot=wt[0],Vt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),se=E(v.internalFormat,Vt,Et,v.colorSpace),jt=v.isVideoTexture!==!0,be=K.__version===void 0||J===!0,F=et.dataReady,mt=z(v,Ot);qt(n.TEXTURE_CUBE_MAP,v);let Z;if(ne){jt&&be&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,se,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){Z=wt[Q].mipmaps;for(let yt=0;yt<Z.length;yt++){let gt=Z[yt];v.format!==Wn?Vt!==null?jt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,gt.width,gt.height,Vt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,se,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,0,0,gt.width,gt.height,Vt,Et,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt,se,gt.width,gt.height,0,Vt,Et,gt.data)}}}else{if(Z=v.mipmaps,jt&&be){Z.length>0&&mt++;let Q=Mt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,se,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,wt[Q].width,wt[Q].height,Vt,Et,wt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,se,wt[Q].width,wt[Q].height,0,Vt,Et,wt[Q].data);for(let yt=0;yt<Z.length;yt++){let Zt=Z[yt].image[Q].image;jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,Zt.width,Zt.height,Vt,Et,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,se,Zt.width,Zt.height,0,Vt,Et,Zt.data)}}else{jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Vt,Et,wt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,se,Vt,Et,wt[Q]);for(let yt=0;yt<Z.length;yt++){let gt=Z[yt];jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,0,0,Vt,Et,gt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt+1,se,Vt,Et,gt.image[Q])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),K.__version=et.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Rt(T,v,V,J,et,K){let Ct=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),bt=E(V.internalFormat,Ct,pt,V.colorSpace),ne=i.get(v),rt=i.get(V);if(rt.__renderTarget=v,!ne.__hasExternalTextures){let wt=Math.max(1,v.width>>K),Ot=Math.max(1,v.height>>K);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,K,bt,wt,Ot,v.depth,0,Ct,pt,null):e.texImage2D(et,K,bt,wt,Ot,0,Ct,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),St(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,et,rt.__webglTexture,0,it(v)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,et,rt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(T,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let J=v.depthTexture,et=J&&J.isDepthTexture?J.type:null,K=_(v.stencilBuffer,et),Ct=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=it(v);St(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,K,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,T)}else{let J=v.textures;for(let et=0;et<J.length;et++){let K=J[et],Ct=r.convert(K.format,K.colorSpace),pt=r.convert(K.type),bt=E(K.internalFormat,Ct,pt,K.colorSpace),ne=it(v);V&&St(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,bt,v.width,v.height):St(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,bt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,bt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let et=J.__webglTexture,K=it(v);if(v.depthTexture.format===qs)St(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===Qs)St(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Gt(T){let v=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=J}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Nt(v.__webglFramebuffer,T)}else if(V){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),ht(v.__webglDepthbuffer[J],T,!1);else{let et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ht(v.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(T,v,V){let J=i.get(T);v!==void 0&&Rt(J.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Gt(T)}function ae(T){let v=T.texture,V=i.get(T),J=i.get(v);T.addEventListener("dispose",M);let et=T.textures,K=T.isWebGLCubeRenderTarget===!0,Ct=et.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let bt=0;bt<v.mipmaps.length;bt++)V.__webglFramebuffer[pt][bt]=n.createFramebuffer()}else V.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<v.mipmaps.length;pt++)V.__webglFramebuffer[pt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let pt=0,bt=et.length;pt<bt;pt++){let ne=i.get(et[pt]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&St(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){let bt=et[pt];V.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let ne=r.convert(bt.format,bt.colorSpace),rt=r.convert(bt.type),wt=E(bt.internalFormat,ne,rt,bt.colorSpace,T.isXRRenderTarget===!0),Ot=it(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,wt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),qt(n.TEXTURE_CUBE_MAP,v);for(let pt=0;pt<6;pt++)if(v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)Rt(V.__webglFramebuffer[pt][bt],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt);else Rt(V.__webglFramebuffer[pt],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,bt=et.length;pt<bt;pt++){let ne=et[pt],rt=i.get(ne);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),qt(n.TEXTURE_2D,ne),Rt(V.__webglFramebuffer,T,ne,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),g(ne)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),qt(pt,v),v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)Rt(V.__webglFramebuffer[bt],T,v,n.COLOR_ATTACHMENT0,pt,bt);else Rt(V.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,pt,0);g(v)&&p(pt),e.unbindTexture()}T.depthBuffer&&Gt(T)}function tt(T){let v=T.textures;for(let V=0,J=v.length;V<J;V++){let et=v[V];if(g(et)){let K=w(T),Ct=i.get(et).__webglTexture;e.bindTexture(K,Ct),p(K),e.unbindTexture()}}}let ot=[],C=[];function Dt(T){if(T.samples>0){if(St(T)===!1){let v=T.textures,V=T.width,J=T.height,et=n.COLOR_BUFFER_BIT,K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(T),pt=v.length>1;if(pt)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let ne=i.get(v[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,et,n.NEAREST),l===!0&&(ot.length=0,C.length=0,ot.push(n.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ot.push(K),C.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let ne=i.get(v[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function St(T){let v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ut(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Ft(T,v){let V=T.colorSpace,J=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==lr&&V!==Kn&&(oe.getTransfer(V)===ge?(J!==Wn||et!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Mt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=$,this.rebindTextures=kt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=St}function x1(n,t){function e(i,s=Kn){let r,a=oe.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tf)return n.BYTE;if(i===Af)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===Sh)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Vr)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===If)return n.RGB;if(i===Wn)return n.RGBA;if(i===Pf)return n.LUMINANCE;if(i===Lf)return n.LUMINANCE_ALPHA;if(i===qs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Df)return n.RED;if(i===Th)return n.RED_INTEGER;if(i===Uf)return n.RG;if(i===Ah)return n.RG_INTEGER;if(i===Rh)return n.RGBA_INTEGER;if(i===Va||i===Ga||i===Wa||i===Xa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===rc||i===ac||i===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lc||i===cc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===vc||i===Mc||i===bc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Ec||i===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nf||i===Ac||i===Rc||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var qc=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},bn=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},_1={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Be({vertexShader:y1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new Yc,g=e.getContextAttributes(),p=null,w=null,E=[],_=[],z=new st,A=null,M=new ln;M.viewport=new Ue;let P=new ln;P.viewport=new Ue;let b=[M,P],y=new qc,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=E[j];return lt===void 0&&(lt=new Tr,E[j]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=E[j];return lt===void 0&&(lt=new Tr,E[j]=lt),lt.getGripSpace()},this.getHand=function(j){let lt=E[j];return lt===void 0&&(lt=new Tr,E[j]=lt),lt.getHandSpace()};function U(j){let lt=_.indexOf(j.inputSource);if(lt===-1)return;let Rt=E[lt];Rt!==void 0&&(Rt.update(j.inputSource,j.frame,c||a),Rt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<E.length;j++){let lt=_[j];lt!==null&&(_[j]=null,E[j].disconnect(lt))}I=null,H=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new qn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,Rt=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?Qs:qs,Rt=g.stencil?js:as);let Nt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new qn(d.textureWidth,d.textureHeight,{format:Wn,type:vi,depthTexture:new io(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(j){for(let lt=0;lt<j.removed.length;lt++){let Rt=j.removed[lt],ht=_.indexOf(Rt);ht>=0&&(_[ht]=null,E[ht].disconnect(Rt))}for(let lt=0;lt<j.added.length;lt++){let Rt=j.added[lt],ht=_.indexOf(Rt);if(ht===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=_.length){_.push(Rt),ht=Gt;break}else if(_[Gt]===null){_[Gt]=Rt,ht=Gt;break}if(ht===-1)break}let Nt=E[ht];Nt&&Nt.connect(Rt)}}let W=new D,nt=new D;function $(j,lt,Rt){W.setFromMatrixPosition(lt.matrixWorld),nt.setFromMatrixPosition(Rt.matrixWorld);let ht=W.distanceTo(nt),Nt=lt.projectionMatrix.elements,Gt=Rt.projectionMatrix.elements,kt=Nt[14]/(Nt[10]-1),ae=Nt[14]/(Nt[10]+1),tt=(Nt[9]+1)/Nt[5],ot=(Nt[9]-1)/Nt[5],C=(Nt[8]-1)/Nt[0],Dt=(Gt[8]+1)/Gt[0],it=kt*C,St=kt*Dt,ut=ht/(-C+Dt),Ft=ut*-C;if(lt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ft),j.translateZ(ut),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Nt[10]===-1)j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Mt=kt+ut,T=ae+ut,v=it-Ft,V=St+(ht-Ft),J=tt*ae/T*Mt,et=ot*ae/T*Mt;j.projectionMatrix.makePerspective(v,V,J,et,Mt,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,lt){lt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let lt=j.near,Rt=j.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),y.near=P.near=M.near=lt,y.far=P.far=M.far=Rt,(I!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,H=y.far),M.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,y.layers.mask=M.layers.mask|P.layers.mask;let ht=j.parent,Nt=y.cameras;ft(y,ht);for(let Gt=0;Gt<Nt.length;Gt++)ft(Nt[Gt],ht);Nt.length===2?$(y,M,P):y.projectionMatrix.copy(M.projectionMatrix),vt(j,y,ht)};function vt(j,lt,Rt){Rt===null?j.matrix.copy(lt.matrixWorld):(j.matrix.copy(Rt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Lc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Tt=null;function qt(j,lt){if(h=lt.getViewerPose(c||a),m=lt,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ht=!1;Rt.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let Gt=0;Gt<Rt.length;Gt++){let kt=Rt[Gt],ae=null;if(f!==null)ae=f.getViewport(kt);else{let ot=u.getViewSubImage(d,kt);ae=ot.viewport,Gt===0&&(t.setRenderTargetTextures(w,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(w))}let tt=b[Gt];tt===void 0&&(tt=new ln,tt.layers.enable(Gt),tt.viewport=new Ue,b[Gt]=tt),tt.matrix.fromArray(kt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(kt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ae.x,ae.y,ae.width,ae.height),Gt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(tt)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Gt=u.getDepthInformation(Rt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,s.renderState)}}for(let Rt=0;Rt<E.length;Rt++){let ht=_[Rt],Nt=E[Rt];ht!==null&&Nt!==void 0&&Nt.update(ht,lt,c||a)}Tt&&Tt(j,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),m=null}let ce=new Hf;ce.setAnimationLoop(qt),this.setAnimationLoop=function(j){Tt=j},this.dispose=function(){}}},ts=new Ln,M1=new de;function b1(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,kf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,E,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,w,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),E=w.envMap,_=w.envMapRotation;E&&(g.envMap.value=E,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(ts)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let _=E.program;i.uniformBlockBinding(w,_)}function c(w,E){let _=s[w.id];_===void 0&&(m(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",g));let z=E.program;i.updateUBOMapping(w,z);let A=t.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let E=u();w.__bindingPointIndex=E;let _=n.createBuffer(),z=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,z,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,_),_}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let E=s[w.id],_=w.uniforms,z=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,M=_.length;A<M;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,y=P.length;b<y;b++){let I=P[b];if(f(I,A,b,z)===!0){let H=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],k=0;for(let Y=0;Y<U.length;Y++){let W=U[Y],nt=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,H+k,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,k),k+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,E,_,z){let A=w.value,M=E+"_"+_;if(z[M]===void 0)return typeof A=="number"||typeof A=="boolean"?z[M]=A:z[M]=A.clone(),!0;{let P=z[M];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return z[M]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(w){let E=w.uniforms,_=0,z=16;for(let M=0,P=E.length;M<P;M++){let b=Array.isArray(E[M])?E[M]:[E[M]];for(let y=0,I=b.length;y<I;y++){let H=b[y],U=Array.isArray(H.value)?H.value:[H.value];for(let k=0,Y=U.length;k<Y;k++){let W=U[k],nt=x(W),$=_%z,ft=$%nt.boundary,vt=$+ft;_+=ft,vt!==0&&z-vt<nt.storage&&(_+=z-vt),H.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=nt.storage}}}let A=_%z;return A>0&&(_+=z-A),w.__size=_,w.__cache={},this}function x(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function g(w){let E=w.target;E.removeEventListener("dispose",g);let _=a.indexOf(E.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var so=class{constructor(t={}){let{canvas:e=Ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Oi,this.toneMappingExposure=1;let _=this,z=!1,A=0,M=0,P=null,b=-1,y=null,I=new Ue,H=new Ue,U=null,k=new Bt(0),Y=0,W=e.width,nt=e.height,$=1,ft=null,vt=null,Tt=new Ue(0,0,W,nt),qt=new Ue(0,0,W,nt),ce=!1,j=new Lr,lt=!1,Rt=!1,ht=new de,Nt=new de,Gt=new D,kt=new Ue,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ot(){return P===null?$:1}let C=i;function Dt(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),C===null){let O="webgl2";if(C=Dt(O,S),C===null)throw Dt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let it,St,ut,Ft,Mt,T,v,V,J,et,K,Ct,pt,bt,ne,rt,wt,Ot,Vt,Et,se,jt,be,F;function mt(){it=new Bg(C),it.init(),jt=new x1(C,it),St=new Dg(C,it,t,jt),ut=new p1(C,it),St.reverseDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Ft=new Vg(C),Mt=new e1,T=new g1(C,it,ut,Mt,St,jt,Ft),v=new Ng(_),V=new Og(_),J=new Zp(C),be=new Pg(C,J),et=new kg(C,J,Ft,be),K=new Wg(C,et,J,Ft),Vt=new Gg(C,St,T),rt=new Ug(Mt),Ct=new t1(_,v,V,it,St,be,rt),pt=new b1(_,Mt),bt=new i1,ne=new c1(it),Ot=new Ig(_,v,V,ut,K,f,l),wt=new f1(_,K,St),F=new S1(C,Ft,St,ut),Et=new Lg(C,it,Ft),se=new Hg(C,it,Ft),Ft.programs=Ct.programs,_.capabilities=St,_.extensions=it,_.properties=Mt,_.renderLists=bt,_.shadowMap=wt,_.state=ut,_.info=Ft}mt();let Z=new $c(_,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(W,nt,!1))},this.getSize=function(S){return S.set(W,nt)},this.setSize=function(S,O,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,nt=O,e.width=Math.floor(S*$),e.height=Math.floor(O*$),X===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(W*$,nt*$).floor()},this.setDrawingBufferSize=function(S,O,X){W=S,nt=O,$=X,e.width=Math.floor(S*X),e.height=Math.floor(O*X),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Tt)},this.setViewport=function(S,O,X,q){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,O,X,q),ut.viewport(I.copy(Tt).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(qt)},this.setScissor=function(S,O,X,q){S.isVector4?qt.set(S.x,S.y,S.z,S.w):qt.set(S,O,X,q),ut.scissor(H.copy(qt).multiplyScalar($).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(S){ut.setScissorTest(ce=S)},this.setOpaqueSort=function(S){ft=S},this.setTransparentSort=function(S){vt=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(S=!0,O=!0,X=!0){let q=0;if(S){let B=!1;if(P!==null){let ct=P.texture.format;B=ct===Rh||ct===Ah||ct===Th}if(B){let ct=P.texture.type,xt=ct===vi||ct===as||ct===Ir||ct===js||ct===wh||ct===Eh,It=Ot.getClearColor(),Pt=Ot.getClearAlpha(),Wt=It.r,Jt=It.g,Lt=It.b;xt?(m[0]=Wt,m[1]=Jt,m[2]=Lt,m[3]=Pt,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Wt,x[1]=Jt,x[2]=Lt,x[3]=Pt,C.clearBufferiv(C.COLOR,0,x))}else q|=C.COLOR_BUFFER_BIT}O&&(q|=C.DEPTH_BUFFER_BIT),X&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),bt.dispose(),ne.dispose(),Mt.dispose(),v.dispose(),V.dispose(),K.dispose(),be.dispose(),F.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",tu),Z.removeEventListener("sessionend",eu),$i.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let S=Ft.autoReset,O=wt.enabled,X=wt.autoUpdate,q=wt.needsUpdate,B=wt.type;mt(),Ft.autoReset=S,wt.enabled=O,wt.autoUpdate=X,wt.needsUpdate=q,wt.type=B}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Zt(S){let O=S.target;O.removeEventListener("dispose",Zt),De(O)}function De(S){Ke(S),Mt.remove(S)}function Ke(S){let O=Mt.get(S).programs;O!==void 0&&(O.forEach(function(X){Ct.releaseProgram(X)}),S.isShaderMaterial&&Ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,X,q,B,ct){O===null&&(O=ae);let xt=B.isMesh&&B.matrixWorld.determinant()<0,It=Bd(S,O,X,q,B);ut.setMaterial(q,xt);let Pt=X.index,Wt=1;if(q.wireframe===!0){if(Pt=et.getWireframeAttribute(X),Pt===void 0)return;Wt=2}let Jt=X.drawRange,Lt=X.attributes.position,le=Jt.start*Wt,Se=(Jt.start+Jt.count)*Wt;ct!==null&&(le=Math.max(le,ct.start*Wt),Se=Math.min(Se,(ct.start+ct.count)*Wt)),Pt!==null?(le=Math.max(le,0),Se=Math.min(Se,Pt.count)):Lt!=null&&(le=Math.max(le,0),Se=Math.min(Se,Lt.count));let Ee=Se-le;if(Ee<0||Ee===1/0)return;be.setup(B,q,It,X,Pt);let fn,he=Et;if(Pt!==null&&(fn=J.get(Pt),he=se,he.setIndex(fn)),B.isMesh)q.wireframe===!0?(ut.setLineWidth(q.wireframeLinewidth*ot()),he.setMode(C.LINES)):he.setMode(C.TRIANGLES);else if(B.isLine){let Ut=q.linewidth;Ut===void 0&&(Ut=1),ut.setLineWidth(Ut*ot()),B.isLineSegments?he.setMode(C.LINES):B.isLineLoop?he.setMode(C.LINE_LOOP):he.setMode(C.LINE_STRIP)}else B.isPoints?he.setMode(C.POINTS):B.isSprite&&he.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)he.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))he.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ut=B._multiDrawStarts,ci=B._multiDrawCounts,ue=B._multiDrawCount,On=Pt?J.get(Pt).bytesPerElement:1,ws=Mt.get(q).currentProgram.getUniforms();for(let _n=0;_n<ue;_n++)ws.setValue(C,"_gl_DrawID",_n),he.render(Ut[_n]/On,ci[_n])}else if(B.isInstancedMesh)he.renderInstances(le,Ee,B.count);else if(X.isInstancedBufferGeometry){let Ut=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ci=Math.min(X.instanceCount,Ut);he.renderInstances(le,Ee,ci)}else he.render(le,Ee)};function fe(S,O,X){S.transparent===!0&&S.side===Gn&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,ca(S,O,X),S.side=Bi,S.needsUpdate=!0,ca(S,O,X),S.side=Gn):ca(S,O,X)}this.compile=function(S,O,X=null){X===null&&(X=S),p=ne.get(X),p.init(O),E.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==X&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let q=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){let It=ct[xt];fe(It,X,B),q.add(It)}else fe(ct,X,B),q.add(ct)}),E.pop(),p=null,q},this.compileAsync=function(S,O,X=null){let q=this.compile(S,O,X);return new Promise(B=>{function ct(){if(q.forEach(function(xt){Mt.get(xt).currentProgram.isReady()&&q.delete(xt)}),q.size===0){B(S);return}setTimeout(ct,10)}it.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Fn=null;function li(S){Fn&&Fn(S)}function tu(){$i.stop()}function eu(){$i.start()}let $i=new Hf;$i.setAnimationLoop(li),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(S){Fn=S,Z.setAnimationLoop(S),S===null?$i.stop():$i.start()},Z.addEventListener("sessionstart",tu),Z.addEventListener("sessionend",eu),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,P),p=ne.get(S,E.length),p.init(O),E.push(p),Nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Nt),Rt=this.localClippingEnabled,lt=rt.init(this.clippingPlanes,Rt),g=bt.get(S,w.length),g.init(),w.push(g),Z.enabled===!0&&Z.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&ll(ct,O,-1/0,_.sortObjects)}ll(S,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ft,vt),tt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,tt&&Ot.addToRenderList(g,S),this.info.render.frame++,lt===!0&&rt.beginShadows();let X=p.state.shadowsArray;wt.render(X,S,O),lt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ct=O.cameras;if(B.length>0)for(let xt=0,It=ct.length;xt<It;xt++){let Pt=ct[xt];iu(q,B,S,Pt)}tt&&Ot.render(S);for(let xt=0,It=ct.length;xt<It;xt++){let Pt=ct[xt];nu(g,S,Pt,Pt.viewport)}}else B.length>0&&iu(q,B,S,O),tt&&Ot.render(S),nu(g,S,O);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(_,S,O),be.resetDefaultState(),b=-1,y=null,E.pop(),E.length>0?(p=E[E.length-1],lt===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function ll(S,O,X,q){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){q&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);let xt=K.update(S),It=S.material;It.visible&&g.push(S,xt,It,X,kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let xt=K.update(S),It=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),kt.copy(xt.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)),Array.isArray(It)){let Pt=xt.groups;for(let Wt=0,Jt=Pt.length;Wt<Jt;Wt++){let Lt=Pt[Wt],le=It[Lt.materialIndex];le&&le.visible&&g.push(S,xt,le,X,kt.z,Lt)}}else It.visible&&g.push(S,xt,It,X,kt.z,null)}}let ct=S.children;for(let xt=0,It=ct.length;xt<It;xt++)ll(ct[xt],O,X,q)}function nu(S,O,X,q){let B=S.opaque,ct=S.transmissive,xt=S.transparent;p.setupLightsView(X),lt===!0&&rt.setGlobalState(_.clippingPlanes,X),q&&ut.viewport(I.copy(q)),B.length>0&&la(B,O,X),ct.length>0&&la(ct,O,X),xt.length>0&&la(xt,O,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function iu(S,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new qn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Vr:vi,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let ct=p.state.transmissionRenderTarget[q.id],xt=q.viewport||I;ct.setSize(xt.z,xt.w);let It=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(k),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Ot.render(X);let Pt=_.toneMapping;_.toneMapping=Oi;let Wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),lt===!0&&rt.setGlobalState(_.clippingPlanes,q),la(S,X,q),T.updateMultisampleRenderTarget(ct),T.updateRenderTargetMipmap(ct),it.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Lt=0,le=O.length;Lt<le;Lt++){let Se=O[Lt],Ee=Se.object,fn=Se.geometry,he=Se.material,Ut=Se.group;if(he.side===Gn&&Ee.layers.test(q.layers)){let ci=he.side;he.side=en,he.needsUpdate=!0,su(Ee,X,q,fn,he,Ut),he.side=ci,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(T.updateMultisampleRenderTarget(ct),T.updateRenderTargetMipmap(ct))}_.setRenderTarget(It),_.setClearColor(k,Y),Wt!==void 0&&(q.viewport=Wt),_.toneMapping=Pt}function la(S,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ct=S.length;B<ct;B++){let xt=S[B],It=xt.object,Pt=xt.geometry,Wt=q===null?xt.material:q,Jt=xt.group;It.layers.test(X.layers)&&su(It,O,X,Pt,Wt,Jt)}}function su(S,O,X,q,B,ct){S.onBeforeRender(_,O,X,q,B,ct),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(_,O,X,q,S,ct),B.transparent===!0&&B.side===Gn&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,_.renderBufferDirect(X,O,q,B,S,ct),B.side=Bi,B.needsUpdate=!0,_.renderBufferDirect(X,O,q,B,S,ct),B.side=Gn):_.renderBufferDirect(X,O,q,B,S,ct),S.onAfterRender(_,O,X,q,B,ct)}function ca(S,O,X){O.isScene!==!0&&(O=ae);let q=Mt.get(S),B=p.state.lights,ct=p.state.shadowsArray,xt=B.state.version,It=Ct.getParameters(S,B.state,ct,O,X),Pt=Ct.getProgramCacheKey(It),Wt=q.programs;q.environment=S.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(S.isMeshStandardMaterial?V:v).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",Zt),Wt=new Map,q.programs=Wt);let Jt=Wt.get(Pt);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===xt)return au(S,It),Jt}else It.uniforms=Ct.getUniforms(S),S.onBeforeCompile(It,_),Jt=Ct.acquireProgram(It,Pt),Wt.set(Pt,Jt),q.uniforms=It.uniforms;let Lt=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=rt.uniform),au(S,It),q.needsLights=Hd(S),q.lightsStateVersion=xt,q.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Jt,q.uniformsList=null,Jt}function ru(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=$s.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function au(S,O){let X=Mt.get(S);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Bd(S,O,X,q,B){O.isScene!==!0&&(O=ae),T.resetTextureUnits();let ct=O.fog,xt=q.isMeshStandardMaterial?O.environment:null,It=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lr,Pt=(q.isMeshStandardMaterial?V:v).get(q.envMap||xt),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,Se=!!X.morphAttributes.color,Ee=Oi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ee=_.toneMapping);let fn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,he=fn!==void 0?fn.length:0,Ut=Mt.get(q),ci=p.state.lights;if(lt===!0&&(Rt===!0||S!==y)){let In=S===y&&q.id===b;rt.setState(q,S,In)}let ue=!1;q.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ci.state.version||Ut.outputColorSpace!==It||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==Pt||q.fog===!0&&Ut.fog!==ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==rt.numPlanes||Ut.numIntersection!==rt.numIntersection)||Ut.vertexAlphas!==Wt||Ut.vertexTangents!==Jt||Ut.morphTargets!==Lt||Ut.morphNormals!==le||Ut.morphColors!==Se||Ut.toneMapping!==Ee||Ut.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Ut.__version=q.version);let On=Ut.currentProgram;ue===!0&&(On=ca(q,O,B));let ws=!1,_n=!1,pr=!1,Te=On.getUniforms(),Zn=Ut.uniforms;if(ut.useProgram(On.program)&&(ws=!0,_n=!0,pr=!0),q.id!==b&&(b=q.id,_n=!0),ws||y!==S){ut.buffers.depth.getReversed()?(ht.copy(S.projectionMatrix),Cp(ht),Ip(ht),Te.setValue(C,"projectionMatrix",ht)):Te.setValue(C,"projectionMatrix",S.projectionMatrix),Te.setValue(C,"viewMatrix",S.matrixWorldInverse);let Ri=Te.map.cameraPosition;Ri!==void 0&&Ri.setValue(C,Gt.setFromMatrixPosition(S.matrixWorld)),St.logarithmicDepthBuffer&&Te.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,_n=!0,pr=!0)}if(B.isSkinnedMesh){Te.setOptional(C,B,"bindMatrix"),Te.setOptional(C,B,"bindMatrixInverse");let In=B.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Te.setValue(C,"boneTexture",In.boneTexture,T))}B.isBatchedMesh&&(Te.setOptional(C,B,"batchingTexture"),Te.setValue(C,"batchingTexture",B._matricesTexture,T),Te.setOptional(C,B,"batchingIdTexture"),Te.setValue(C,"batchingIdTexture",B._indirectTexture,T),Te.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(C,"batchingColorTexture",B._colorsTexture,T));let mr=X.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0)&&Vt.update(B,X,On),(_n||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,Te.setValue(C,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Zn.envMap.value=Pt,Zn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Zn.envMapIntensity.value=O.environmentIntensity),_n&&(Te.setValue(C,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&kd(Zn,pr),ct&&q.fog===!0&&pt.refreshFogUniforms(Zn,ct),pt.refreshMaterialUniforms(Zn,q,$,nt,p.state.transmissionRenderTarget[S.id]),$s.upload(C,ru(Ut),Zn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($s.upload(C,ru(Ut),Zn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(C,"center",B.center),Te.setValue(C,"modelViewMatrix",B.modelViewMatrix),Te.setValue(C,"normalMatrix",B.normalMatrix),Te.setValue(C,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let In=q.uniformsGroups;for(let Ri=0,Ci=In.length;Ri<Ci;Ri++){let ou=In[Ri];F.update(ou,On),F.bind(ou,On)}}return On}function kd(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Hd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,X){Mt.get(S.texture).__webglTexture=O,Mt.get(S.depthTexture).__webglTexture=X;let q=Mt.get(S);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let X=Mt.get(S);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,X=0){P=S,A=O,M=X;let q=!0,B=null,ct=!1,xt=!1;if(S){let Pt=Mt.get(S);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Pt.__hasExternalTextures)T.rebindTextures(S,Mt.get(S.texture).__webglTexture,Mt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Lt=S.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(xt=!0);let Jt=Mt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Jt[O])?B=Jt[O][X]:B=Jt[O],ct=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?B=Mt.get(S).__webglMultisampledFramebuffer:Array.isArray(Jt)?B=Jt[X]:B=Jt,I.copy(S.viewport),H.copy(S.scissor),U=S.scissorTest}else I.copy(Tt).multiplyScalar($).floor(),H.copy(qt).multiplyScalar($).floor(),U=ce;if(ut.bindFramebuffer(C.FRAMEBUFFER,B)&&q&&ut.drawBuffers(S,B),ut.viewport(I),ut.scissor(H),ut.setScissorTest(U),ct){let Pt=Mt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,X)}else if(xt){let Pt=Mt.get(S.texture),Wt=O||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pt.__webglTexture,X||0,Wt)}b=-1},this.readRenderTargetPixels=function(S,O,X,q,B,ct,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(It=It[xt]),It){ut.bindFramebuffer(C.FRAMEBUFFER,It);try{let Pt=S.texture,Wt=Pt.format,Jt=Pt.type;if(!St.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-q&&X>=0&&X<=S.height-B&&C.readPixels(O,X,q,B,jt.convert(Wt),jt.convert(Jt),ct)}finally{let Pt=P!==null?Mt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,O,X,q,B,ct,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(It=It[xt]),It){let Pt=S.texture,Wt=Pt.format,Jt=Pt.type;if(!St.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-q&&X>=0&&X<=S.height-B){ut.bindFramebuffer(C.FRAMEBUFFER,It);let Lt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Lt),C.bufferData(C.PIXEL_PACK_BUFFER,ct.byteLength,C.STREAM_READ),C.readPixels(O,X,q,B,jt.convert(Wt),jt.convert(Jt),0);let le=P!==null?Mt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(C.FRAMEBUFFER,le);let Se=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Rp(C,Se,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Lt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ct),C.deleteBuffer(Lt),C.deleteSync(Se),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,X=0){S.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let q=Math.pow(2,-X),B=Math.floor(S.image.width*q),ct=Math.floor(S.image.height*q),xt=O!==null?O.x:0,It=O!==null?O.y:0;T.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,xt,It,B,ct),ut.unbindTexture()},this.copyTextureToTexture=function(S,O,X=null,q=null,B=0){S.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,S=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let ct,xt,It,Pt,Wt,Jt,Lt,le,Se,Ee=S.isCompressedTexture?S.mipmaps[B]:S.image;X!==null?(ct=X.max.x-X.min.x,xt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Wt=X.min.y,Jt=X.isBox3?X.min.z:0):(ct=Ee.width,xt=Ee.height,It=Ee.depth||1,Pt=0,Wt=0,Jt=0),q!==null?(Lt=q.x,le=q.y,Se=q.z):(Lt=0,le=0,Se=0);let fn=jt.convert(O.format),he=jt.convert(O.type),Ut;O.isData3DTexture?(T.setTexture3D(O,0),Ut=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Ut=C.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Ut=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let ci=C.getParameter(C.UNPACK_ROW_LENGTH),ue=C.getParameter(C.UNPACK_IMAGE_HEIGHT),On=C.getParameter(C.UNPACK_SKIP_PIXELS),ws=C.getParameter(C.UNPACK_SKIP_ROWS),_n=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ee.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ee.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Jt);let pr=S.isDataArrayTexture||S.isData3DTexture,Te=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Zn=Mt.get(S),mr=Mt.get(O),In=Mt.get(Zn.__renderTarget),Ri=Mt.get(mr.__renderTarget);ut.bindFramebuffer(C.READ_FRAMEBUFFER,In.__webglFramebuffer),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ci=0;Ci<It;Ci++)pr&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(S).__webglTexture,B,Jt+Ci),S.isDepthTexture?(Te&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mt.get(O).__webglTexture,B,Se+Ci),C.blitFramebuffer(Pt,Wt,ct,xt,Lt,le,ct,xt,C.DEPTH_BUFFER_BIT,C.NEAREST)):Te?C.copyTexSubImage3D(Ut,B,Lt,le,Se+Ci,Pt,Wt,ct,xt):C.copyTexSubImage2D(Ut,B,Lt,le,Se+Ci,Pt,Wt,ct,xt);ut.bindFramebuffer(C.READ_FRAMEBUFFER,null),ut.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Te?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Ut,B,Lt,le,Se,ct,xt,It,fn,he,Ee.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,B,Lt,le,Se,ct,xt,It,fn,Ee.data):C.texSubImage3D(Ut,B,Lt,le,Se,ct,xt,It,fn,he,Ee):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,B,Lt,le,ct,xt,fn,he,Ee.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,B,Lt,le,Ee.width,Ee.height,fn,Ee.data):C.texSubImage2D(C.TEXTURE_2D,B,Lt,le,ct,xt,fn,he,Ee);C.pixelStorei(C.UNPACK_ROW_LENGTH,ci),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ue),C.pixelStorei(C.UNPACK_SKIP_PIXELS,On),C.pixelStorei(C.UNPACK_SKIP_ROWS,ws),C.pixelStorei(C.UNPACK_SKIP_IMAGES,_n),B===0&&O.generateMipmaps&&C.generateMipmap(Ut),ut.unbindTexture()},this.copyTextureToTexture3D=function(S,O,X=null,q=null,B=0){return S.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,S=arguments[2],O=arguments[3],B=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,X,q,B)},this.initRenderTarget=function(S){Mt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){A=0,M=0,P=null,ut.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var ro=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ao=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new D,Dr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ur=class extends Qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,vr=new D,ks=new D,Hs=new D,Vs=new st,Mr=new st,qf=new de,Pa=new D,br=new D,La=new D,lf=new st,Bl=new st,cf=new st,oo=class extends Ge{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ao(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Dr(i,3,0,!1)),Bs.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Hs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Da(Pa.set(-.5,-.5,0),Hs,a,ks,s,r),Da(br.set(.5,-.5,0),Hs,a,ks,s,r),Da(La.set(.5,.5,0),Hs,a,ks,s,r),lf.set(0,0),Bl.set(1,0),cf.set(1,1);let o=t.ray.intersectTriangle(Pa,br,La,!1,vr);if(o===null&&(Da(br.set(-.5,.5,0),Hs,a,ks,s,r),Bl.set(0,1),o=t.ray.intersectTriangle(Pa,La,br,!1,vr),o===null))return;let l=t.ray.origin.distanceTo(vr);l<t.near||l>t.far||e.push({distance:l,point:vr.clone(),uv:zi.getInterpolation(vr,Pa,br,La,lf,Bl,cf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Da(n,t,e,i,s,r){Vs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Mr.x=r*Vs.x-s*Vs.y,Mr.y=s*Vs.x+r*Vs.y):Mr.copy(Vs),n.copy(t),n.x+=Mr.x,n.y+=Mr.y,n.applyMatrix4(qf)}var Zc=class extends Qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lo=new D,co=new D,hf=new de,Sr=new tr,Ua=new ls,kl=new D,uf=new D,Jc=class extends Ge{constructor(t=new Ce,e=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)lo.fromBufferAttribute(e,s-1),co.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=lo.distanceTo(co);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;hf.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),w=h.getX(x+1),E=Na(this,t,Sr,l,p,w);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Na(this,t,Sr,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=Na(this,t,Sr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Na(this,t,Sr,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Na(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(lo.fromBufferAttribute(a,s),co.fromBufferAttribute(a,r),e.distanceSqToSegment(lo,co,kl,uf)>i)return;kl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(kl);if(!(l<t.near||l>t.far))return{distance:l,point:uf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ff=new D,df=new D,ho=class extends Jc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ff.fromBufferAttribute(e,s),df.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ff.distanceTo(df);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kc=class extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new de,jc=new tr,za=new ls,Fa=new D,uo=class extends Ge{constructor(t=new Ce,e=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;pf.copy(s).invert(),jc.copy(t.ray).applyMatrix4(pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);Fa.fromBufferAttribute(u,g),mf(Fa,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Fa.fromBufferAttribute(u,m),mf(Fa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mf(n,t,e,i,s,r,a){let o=jc.distanceSqToPoint(n);if(o<e){let l=new D;jc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hi=class extends Sn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],a=[],o=new D,l=new de;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Nr=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends Nr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Oa=new D,Hl=new Ih,Vl=new Ih,Gl=new Ih,th=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),c=Oa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Hl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Vl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Gl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Hl.calc(l),Vl.calc(l),Gl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function w1(n,t){let e=1-n;return e*e*t}function E1(n,t){return 2*(1-n)*n*t}function T1(n,t){return n*n*t}function Ar(n,t,e,i){return w1(n,t)+E1(n,e)+T1(n,i)}function A1(n,t){let e=1-n;return e*e*e*t}function R1(n,t){let e=1-n;return 3*e*e*n*t}function C1(n,t){return 3*(1-n)*n*n*t}function I1(n,t){return n*n*n*t}function Rr(n,t,e,i,s){return A1(n,t)+R1(n,e)+C1(n,i)+I1(n,s)}var fo=class extends Dn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends Dn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends Dn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends Dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Dn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends Dn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y),Ar(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(gf(o,l.x,c.x,h.x,u.x),gf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},sh=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:th,CubicBezierCurve:fo,CubicBezierCurve3:eh,EllipseCurve:Nr,LineCurve:po,LineCurve3:nh,QuadraticBezierCurve:mo,QuadraticBezierCurve3:ih,SplineCurve:go}),rh=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new sh[s.type]().fromJSON(s))}return this}},zr=class extends rh{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new po(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new mo(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new fo(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new go(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Nr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fr=class n extends Ce{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,d=new st,f=new D,m=new D,x=new D,g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let w=0;w<=e;w++){let E=i+w*h*s,_=Math.sin(E),z=Math.cos(E);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*z,a.push(u.x,u.y,u.z),d.x=w/e,d.y=A/(t.length-1),o.push(d.x,d.y);let M=l[3*A+0]*_,P=l[3*A+1],b=l[3*A+0]*z;c.push(M,P,b)}}for(let w=0;w<e;w++)for(let E=0;E<t.length-1;E++){let _=E+w*t.length,z=_,A=_+t.length,M=_+t.length+1,P=_+1;r.push(z,A,P),r.push(M,P,A)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},xo=class n extends Fr{constructor(t=1,e=1,i=4,s=8){let r=new zr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var cs=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;w(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function w(){let _=new D,z=new D,A=0,M=(e-t)/i;for(let P=0;P<=r;P++){let b=[],y=P/r,I=y*(e-t)+t;for(let H=0;H<=s;H++){let U=H/s,k=U*l+o,Y=Math.sin(k),W=Math.cos(k);z.x=I*Y,z.y=-y*i+g,z.z=I*W,u.push(z.x,z.y,z.z),_.set(Y,M,W).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-y),b.push(m++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let y=x[b][P],I=x[b+1][P],H=x[b+1][P+1],U=x[b][P+1];(t>0||b!==0)&&(h.push(y,I,U),A+=3),(e>0||b!==r-1)&&(h.push(I,H,U),A+=3)}c.addGroup(p,A,0),p+=A}function E(_){let z=m,A=new st,M=new D,P=0,b=_===!0?t:e,y=_===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let I=m;for(let H=0;H<=s;H++){let k=H/s*l+o,Y=Math.cos(k),W=Math.sin(k);M.x=b*W,M.y=g*y,M.z=b*Y,u.push(M.x,M.y,M.z),d.push(0,y,0),A.x=Y*.5+.5,A.y=W*.5*y+.5,f.push(A.x,A.y),m++}for(let H=0;H<s;H++){let U=z+H,k=I+H;_===!0?h.push(k,k+1,U):h.push(k+1,k,U),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ne=class n extends cs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Or=class extends zr{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new zr().fromJSON(s))}return this}},P1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=z1(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Br(r,a,e,o,l,f,0),a}};function Yf(n,t,e,i,s){let r,a;if(s===Y1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=xf(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=xf(r,n[r],n[r+1],a);return a&&Io(a,a.next)&&(Hr(a),a=a.next),a}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Io(e,e.next)||Le(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Br(n,t,e,i,s,r,a){if(!n)return;!a&&r&&H1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?D1(n,i,s,r):L1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Hr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=U1(hs(n),t,e),Br(n,t,e,i,s,r,2)):a===2&&N1(n,t,e,i,s,r):Br(hs(n),t,e,i,s,r,1);break}}}function L1(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ws(s,o,r,l,a,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function D1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=ah(f,m,t,e,i),w=ah(x,g,t,e,i),E=n.prevZ,_=n.nextZ;for(;E&&E.z>=p&&_&&_.z<=w;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Ws(o,h,l,u,c,d,E.x,E.y)&&Le(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Ws(o,h,l,u,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Ws(o,h,l,u,c,d,E.x,E.y)&&Le(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Ws(o,h,l,u,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function U1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Io(s,r)&&$f(s,i,i.next,r)&&kr(s,r)&&kr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Hr(i),Hr(i.next),i=n=r),i=i.next}while(i!==n);return hs(i)}function N1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W1(a,o)){let l=Zf(a,o);a=hs(a,a.next),l=hs(l,l.next),Br(a,t,e,i,s,r,0),Br(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function z1(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Yf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(G1(c));for(s.sort(F1),r=0;r<s.length;r++)e=O1(s[r],e);return e}function F1(n,t){return n.x-t.x}function O1(n,t){let e=B1(n,t);if(!e)return t;let i=Zf(e,n);return hs(i,i.next),hs(e,e.next)}function B1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ws(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),kr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&k1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function k1(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function H1(n,t,e,i){let s=n;do s.z===0&&(s.z=ah(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,V1(s)}function V1(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function ah(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function G1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ws(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function W1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!X1(n,t)&&(kr(n,t)&&kr(t,n)&&q1(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Io(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Io(n,t){return n.x===t.x&&n.y===t.y}function $f(n,t,e,i){let s=ka(Le(n,t,e)),r=ka(Le(n,t,i)),a=ka(Le(e,i,n)),o=ka(Le(e,i,t));return!!(s!==r&&a!==o||s===0&&Ba(n,e,t)||r===0&&Ba(n,i,t)||a===0&&Ba(e,n,i)||o===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ka(n){return n>0?1:n<0?-1:0}function X1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$f(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function kr(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function q1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Zf(n,t){let e=new oh(n.i,n.x,n.y),i=new oh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xf(n,t,e,i){let s=new oh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function oh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Y1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Cr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_f(t),yf(i,t);let a=t.length;e.forEach(_f);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yf(i,e[l]);let o=P1.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _o=class n extends Ce{constructor(t=new Or([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:$1,E,_=!1,z,A,M,P;p&&(E=p.getSpacedPoints(h),_=!0,d=!1,z=p.computeFrenetFrames(h,!1),A=new D,M=new D,P=new D),d||(g=0,f=0,m=0,x=0);let b=o.extractPoints(c),y=b.shape,I=b.holes;if(!Cr.isClockWise(y)){y=y.reverse();for(let tt=0,ot=I.length;tt<ot;tt++){let C=I[tt];Cr.isClockWise(C)&&(I[tt]=C.reverse())}}let U=Cr.triangulateShape(y,I),k=y;for(let tt=0,ot=I.length;tt<ot;tt++){let C=I[tt];y=y.concat(C)}function Y(tt,ot,C){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,C)}let W=y.length,nt=U.length;function $(tt,ot,C){let Dt,it,St,ut=tt.x-ot.x,Ft=tt.y-ot.y,Mt=C.x-tt.x,T=C.y-tt.y,v=ut*ut+Ft*Ft,V=ut*T-Ft*Mt;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(v),et=Math.sqrt(Mt*Mt+T*T),K=ot.x-Ft/J,Ct=ot.y+ut/J,pt=C.x-T/et,bt=C.y+Mt/et,ne=((pt-K)*T-(bt-Ct)*Mt)/(ut*T-Ft*Mt);Dt=K+ut*ne-tt.x,it=Ct+Ft*ne-tt.y;let rt=Dt*Dt+it*it;if(rt<=2)return new st(Dt,it);St=Math.sqrt(rt/2)}else{let J=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&(J=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&(J=!0):Math.sign(Ft)===Math.sign(T)&&(J=!0),J?(Dt=-Ft,it=ut,St=Math.sqrt(v)):(Dt=ut,it=Ft,St=Math.sqrt(v/2))}return new st(Dt/St,it/St)}let ft=[];for(let tt=0,ot=k.length,C=ot-1,Dt=tt+1;tt<ot;tt++,C++,Dt++)C===ot&&(C=0),Dt===ot&&(Dt=0),ft[tt]=$(k[tt],k[C],k[Dt]);let vt=[],Tt,qt=ft.concat();for(let tt=0,ot=I.length;tt<ot;tt++){let C=I[tt];Tt=[];for(let Dt=0,it=C.length,St=it-1,ut=Dt+1;Dt<it;Dt++,St++,ut++)St===it&&(St=0),ut===it&&(ut=0),Tt[Dt]=$(C[Dt],C[St],C[ut]);vt.push(Tt),qt=qt.concat(Tt)}for(let tt=0;tt<g;tt++){let ot=tt/g,C=f*Math.cos(ot*Math.PI/2),Dt=m*Math.sin(ot*Math.PI/2)+x;for(let it=0,St=k.length;it<St;it++){let ut=Y(k[it],ft[it],Dt);ht(ut.x,ut.y,-C)}for(let it=0,St=I.length;it<St;it++){let ut=I[it];Tt=vt[it];for(let Ft=0,Mt=ut.length;Ft<Mt;Ft++){let T=Y(ut[Ft],Tt[Ft],Dt);ht(T.x,T.y,-C)}}}let ce=m+x;for(let tt=0;tt<W;tt++){let ot=d?Y(y[tt],qt[tt],ce):y[tt];_?(M.copy(z.normals[0]).multiplyScalar(ot.x),A.copy(z.binormals[0]).multiplyScalar(ot.y),P.copy(E[0]).add(M).add(A),ht(P.x,P.y,P.z)):ht(ot.x,ot.y,0)}for(let tt=1;tt<=h;tt++)for(let ot=0;ot<W;ot++){let C=d?Y(y[ot],qt[ot],ce):y[ot];_?(M.copy(z.normals[tt]).multiplyScalar(C.x),A.copy(z.binormals[tt]).multiplyScalar(C.y),P.copy(E[tt]).add(M).add(A),ht(P.x,P.y,P.z)):ht(C.x,C.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){let ot=tt/g,C=f*Math.cos(ot*Math.PI/2),Dt=m*Math.sin(ot*Math.PI/2)+x;for(let it=0,St=k.length;it<St;it++){let ut=Y(k[it],ft[it],Dt);ht(ut.x,ut.y,u+C)}for(let it=0,St=I.length;it<St;it++){let ut=I[it];Tt=vt[it];for(let Ft=0,Mt=ut.length;Ft<Mt;Ft++){let T=Y(ut[Ft],Tt[Ft],Dt);_?ht(T.x,T.y+E[h-1].y,E[h-1].x+C):ht(T.x,T.y,u+C)}}}j(),lt();function j(){let tt=s.length/3;if(d){let ot=0,C=W*ot;for(let Dt=0;Dt<nt;Dt++){let it=U[Dt];Nt(it[2]+C,it[1]+C,it[0]+C)}ot=h+g*2,C=W*ot;for(let Dt=0;Dt<nt;Dt++){let it=U[Dt];Nt(it[0]+C,it[1]+C,it[2]+C)}}else{for(let ot=0;ot<nt;ot++){let C=U[ot];Nt(C[2],C[1],C[0])}for(let ot=0;ot<nt;ot++){let C=U[ot];Nt(C[0]+W*h,C[1]+W*h,C[2]+W*h)}}i.addGroup(tt,s.length/3-tt,0)}function lt(){let tt=s.length/3,ot=0;Rt(k,ot),ot+=k.length;for(let C=0,Dt=I.length;C<Dt;C++){let it=I[C];Rt(it,ot),ot+=it.length}i.addGroup(tt,s.length/3-tt,1)}function Rt(tt,ot){let C=tt.length;for(;--C>=0;){let Dt=C,it=C-1;it<0&&(it=tt.length-1);for(let St=0,ut=h+g*2;St<ut;St++){let Ft=W*St,Mt=W*(St+1),T=ot+Dt+Ft,v=ot+it+Ft,V=ot+it+Mt,J=ot+Dt+Mt;Gt(T,v,V,J)}}}function ht(tt,ot,C){l.push(tt),l.push(ot),l.push(C)}function Nt(tt,ot,C){kt(tt),kt(ot),kt(C);let Dt=s.length/3,it=w.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);ae(it[0]),ae(it[1]),ae(it[2])}function Gt(tt,ot,C,Dt){kt(tt),kt(ot),kt(Dt),kt(ot),kt(C),kt(Dt);let it=s.length/3,St=w.generateSideWallUV(i,s,it-6,it-3,it-2,it-1);ae(St[0]),ae(St[1]),ae(St[3]),ae(St[1]),ae(St[2]),ae(St[3])}function kt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ae(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Z1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sh[s.type]().fromJSON(s)),new n(i,t.options)}},$1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(d,1-m),new st(x,1-p)]:[new st(o,1-l),new st(h,1-u),new st(f,1-m),new st(g,1-p)]}};function Z1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class n extends Ce{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new D,m=new st;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let w=p+g,E=w,_=w+i+1,z=w+i+2,A=w+1;o.push(E,_,A),o.push(_,z,A)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var yo=class n extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let w=[],E=p/i,_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let z=0;z<=e;z++){let A=z/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+E*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-E),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){let E=h[p][w+1],_=h[p][w],z=h[p+1][w],A=h[p+1][w+1];(p!==0||a>0)&&f.push(E,_,A),(p!==i-1||l<Math.PI)&&f.push(_,z,A)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vo=class n extends Ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,w=(s+1)*f+m;a.push(x,g,w),a.push(g,p,w)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var rr=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zf,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ha(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function J1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case du:r=t,o=2*e-i;break;case pu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:a=t,l=2*i-e;break;case pu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,w=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let z=0;z!==o;++z)r[z]=p*a[h+z]+w*a[c+z]+E*a[l+z]+_*a[u+z];return r}},ch=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hh=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&J1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ic;var us=class extends $n{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ya;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends $n{};uh.prototype.ValueTypeName="color";var fh=class extends $n{};fh.prototype.ValueTypeName="number";var dh=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mo=class extends $n{InterpolantFactoryMethodLinear(t){return new dh(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends $n{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ya;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends $n{};ph.prototype.ValueTypeName="vector";var mh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},K1=new mh,gh=class{constructor(t){this.manager=t!==void 0?t:K1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},So=class extends bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wl=new de,vf=new D,Mf=new D,xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(vf),Mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mf),e.updateMatrixWorld(),Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _h=class extends xh{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ph="\\[\\]\\.:\\/",j1=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Q1="[^"+Ph.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Lh),e_=/(WCOD+)?/.source.replace("WCOD",Q1),n_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),i_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),s_=new RegExp("^"+t_+e_+n_+i_+"$"),r_=["material","materials","bones","map"],yh=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j1,"")}static parseTrackName(t){let e=s_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=yh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var bf=new de,Eo=class{constructor(t,e,i=0,s=1/0){this.ray=new tr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(t,e=!0,i=[]){return vh(t,this,i,e),i.sort(Sf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,i,e);return i.sort(Sf),i}};function Sf(n,t){return n.distance-t.distance}function vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)vh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Gr=new D;function Un(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Gr.copy(t),Gr[i]=0,Gr.normalize();let c=.5*a/(a+o),h=1-Gr.angleTo(n)/l;return Math.sign(Gr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Po=class extends cn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,l=new D,c=new D(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new D,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Un(m,l,"z","y",r,i),d[p+1]=1-Un(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[p+0]=1-Un(m,l,"z","y",r,i),d[p+1]=1-Un(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[p+0]=1-Un(m,l,"x","z",r,t),d[p+1]=Un(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[p+0]=1-Un(m,l,"x","z",r,t),d[p+1]=1-Un(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[p+0]=1-Un(m,l,"x","y",r,t),d[p+1]=1-Un(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[p+0]=Un(m,l,"x","y",r,t),d[p+1]=1-Un(m,l,"y","x",r,e);break}}};function Kf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ce,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=Jf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Jf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new pe(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ie={x0:-18,z0:-14,w:36,h:32},En={lightMap:{value:null},player:{value:new D(0,0,99)},time:{value:0},lampOff:{value:0}},Wr=new Bt,jf=new de,a_=new wn,o_=new Ln,dn=class{constructor(t=2){this.parts=[],this.base=new de,this.seg=t}at(t=0,e=0,i=0,s=0){return this.base.makeRotationY(s).setPosition(t,e,i),this}add(t,e,i={}){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv");let s=i.p||[0,0,0],r=i.r||[0,0,0],a=i.s||[1,1,1];jf.compose(new D(...s),a_.setFromEuler(o_.set(...r)),Array.isArray(a)?new D(...a):new D(a,a,a)),t.applyMatrix4(jf);let o=t.attributes.position,l=o.count,c=new Float32Array(l*3),h=new Float32Array(l*2);Wr.set(e);for(let u=0;u<l;u++)i.paint&&Wr.set(i.paint(o.getX(u),o.getY(u),o.getZ(u))??e),c[u*3]=Wr.r,c[u*3+1]=Wr.g,c[u*3+2]=Wr.b,h[u*2]=i.glow||0,h[u*2+1]=i.gloss||0;return t.setAttribute("color",new pe(c,3)),t.setAttribute("aMat",new pe(h,2)),t.applyMatrix4(this.base),this.parts.push(t),this}box(t,e,i,s,r=0,a=0,o=0,l={}){let c=Math.min(l.rad??.06,t/2.01,e/2.01,i/2.01);return this.add(c<.012?new cn(t,e,i):new Po(t,e,i,this.seg,c),s,{...l,p:[r,a+e/2,o]})}ball(t,e,i,s,r=0,a=0,o=0,l={}){return this.add(new yo(1,l.ws||16,l.hs||10),s,{...l,p:[r,a,o],s:[t,e,i]})}cyl(t,e,i,s,r=0,a=0,o=0,l={}){return this.add(new cs(t,e,i,l.rs||18,1),s,{...l,p:[r,l.c?a:a+i/2,o]})}cap(t,e,i,s=0,r=0,a=0,o={}){return this.add(new xo(t,e,4,10),i,{...o,p:[s,r,a]})}torus(t,e,i,s=0,r=0,a=0,o={}){return this.add(new vo(t,e,7,o.ts||22,o.arc||Math.PI*2),i,{...o,p:[s,r,a]})}lathe(t,e,i=0,s=0,r=0,a={}){return this.add(new Fr(t.map(o=>new st(...o)),a.rs||24),e,{...a,p:[i,s,r]})}geometry(){let t=Kf(this.parts);return this.parts.length=0,t.computeBoundingSphere(),t}mesh(t=0,e=c_){let i=new _e(this.geometry(),e);if(i.castShadow=i.receiveShadow=!0,t){let s=new _e(i.geometry,t===2?new Lo:h_);i.add(s),i.userData.outline=s}return i}};function l_(n,t){Object.assign(n.uniforms,{uLM:En.lightMap,uPlayer:En.player,uOff:En.lampOff}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aMat; varying vec2 vMat; varying vec3 vW; varying vec3 vWN; uniform vec3 uPlayer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vMat=aMat; vWN=normalize(mat3(modelMatrix)*objectNormal);
      ${t?`{ vec2 d=position.xz-uPlayer.xz;
        float k=smoothstep(.05,.55,d.y)*(1.-smoothstep(2.3,3.3,d.y))*(1.-smoothstep(1.5,2.9,abs(d.x)));
        if(transformed.y>.35) transformed.y=mix(transformed.y,.35+(transformed.y-.35)*.1,k); }`:""}
      vW=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uLM; uniform float uOff; varying vec2 vMat; varying vec3 vW; varying vec3 vWN;`).replace("#include <opaque_fragment>",`
      vec3 wn=normalize(vWN), vd=normalize(cameraPosition-vW);
      vec2 luv=vec2((vW.x-(${ie.x0.toFixed(1)}))/${ie.w.toFixed(1)}, 1.-(vW.z-(${ie.z0.toFixed(1)}))/${ie.h.toFixed(1)});
      vec3 lm=texture2D(uLM,luv).rgb;
      outgoingLight+=diffuseColor.rgb*lm*1.75*(.62+.38*wn.y);
      float rim=pow(1.-max(dot(wn,vd),0.),3.);
      outgoingLight+=diffuseColor.rgb*rim*(vec3(.5,.6,1.)*.55+lm*.8);
      if(vMat.y>0.){ vec3 rf=reflect(-vd,wn);
        float s=smoothstep(.55,.95,dot(rf,normalize(vec3(-.45,.8,.35))));
        float b=.5+.5*sin(rf.y*7.+rf.x*3.);
        outgoingLight+=vMat.y*(s*vec3(1.,.97,.9)*.75+diffuseColor.rgb*b*.35+rim*.35); }
      float gl=vMat.x; if(gl>.93&&gl<.97) gl*=1.-uOff;
      outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.15,gl);
      #include <opaque_fragment>`)}function Xr(n={},t=!1){let e=new rr({vertexColors:!0,...n});return e.onBeforeCompile=i=>l_(i,t),e.customProgramCacheKey=()=>"toon"+t,e}var c_=Xr(),Qf=Xr({},!0),Lo=class extends Be{constructor(t=1511976,e=.02){super({side:en,uniforms:{c:{value:new Bt(t)},w:{value:e}},vertexShader:"uniform float w; void main(){ vec3 n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); p.xyz+=n*w; gl_Position=projectionMatrix*p; }",fragmentShader:`uniform vec3 c; void main(){ gl_FragColor=vec4(c,1.); 
        #include <colorspace_fragment>
      }`})}},h_=new Lo,at=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),ei=n=>n[Math.floor(Math.random()*n.length)],qr=n=>{for(let t=n.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}return n},Ht=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),te=(n,t,e)=>n+(t-n)*e,ye=(n,t,e,i)=>te(n,t,1-Math.exp(-e*i)),Vi=(n,t,e,i)=>{let s=((t-n+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return n+s*(1-Math.exp(-e*i))};var Uo=[{id:"bedroom",x0:-12,x1:-3.5,z0:-8,z1:-1,wall:[8024004,7300280],base:15262463},{id:"bath",x0:-3.5,x1:3.5,z0:-8,z1:-1,wall:[5223359,4695988],base:15924223},{id:"study",x0:3.5,x1:12,z0:-8,z1:-1,wall:[4165483,3638370],base:9067068},{id:"living",x0:-12,x1:1.5,z0:-1,z1:8,wall:[14250074,13526353],base:16771538},{id:"kitchen",x0:1.5,x1:12,z0:-1,z1:8,wall:[15775822,15117378],base:16774879}],$r=(n,t)=>Uo.find(e=>n>e.x0&&n<e.x1&&t>e.z0&&t<e.z1)||null,we={x:9.3,z:12.6,r:1.35},Uh={x:7.4,z:11.6},We={x0:-16,x1:16,z0:-12,z1:15.6},u_=[[-8,-12,12],[8,-12,-6.4],[8,-4,5.4],[8,7.8,12],[-1,-12,-9.3],[-1,-7,-1.3],[-1,1,6.4],[-1,8.7,12]],f_=[[-12,-8,8],[12,-8,8],[-3.5,-8,-5.1],[-3.5,-2.8,-1],[3.5,-8,-5.1],[3.5,-2.8,-1],[1.5,-1,1.5],[1.5,5.1,8]],Dh=2,pn=.16,Zr=[],Jr=[],No=[],zo=[],Do=[],hr=[],Gi,Pe,ps,Nn=.5,ds=(n,t,e,i,s=!1)=>Zr.push({x0:n-e/2,x1:n+e/2,z0:t-i/2,z1:t+i/2,tall:s}),Ie=(n,t,e=0,i=!1)=>Jr.push({x:n,z:t,y:e,floor:i,room:$r(n,t)?.id}),mn=12088388,ni=9787183,td=6108452,Yr=16249834;var Si={bed(n){n.box(3,.35,4,ni,0,.1,0).box(3.1,1.3,.22,mn,0,0,-1.98,{rad:.1}).box(3.05,.7,.2,mn,0,0,1.98,{rad:.09}),n.box(2.8,.35,3.75,Yr,0,.4,0,{rad:.14}),n.box(1.15,.26,.75,16777215,-.68,.7,-1.4,{rad:.12}).box(1.15,.26,.75,16777215,.68,.7,-1.4,{rad:.12}),n.box(2.95,.3,2.5,5205984,0,.55,.62,{rad:.14}).box(2.97,.32,.5,16765788,0,.56,-.5,{rad:.14});for(let t=0;t<3;t++)for(let e=0;e<3;e++)n.ball(.13,.04,.13,10466559,-1+t,.86,.1+e*.7,{ws:8,hs:5})},nightstand(n){n.box(.95,.7,.85,mn,0,0,0).box(.75,.22,.06,ni,0,.38,.42).ball(.05,.05,.05,16765788,0,.49,.47,{ws:8,hs:6}),Si.tablelamp(n,0,.7,0)},tablelamp(n,t,e,i,s=16764794){n.cyl(.14,.19,.08,5917322,t,e,i).cyl(.04,.04,.3,5917322,t,e+.05,i,{rs:8}).cyl(.19,.32,.36,s,t,e+.3,i,{glow:.95})},wardrobe(n){n.box(2.6,2.05,.95,mn,0,.05,0).box(1.18,1.7,.08,13338448,-.62,.25,.46).box(1.18,1.7,.08,13338448,.62,.25,.46),n.ball(.07,.07,.07,16765788,-.12,1.05,.54,{ws:8,hs:6}).ball(.07,.07,.07,16765788,.12,1.05,.54,{ws:8,hs:6}).box(2.75,.16,1.05,ni,0,2.05,0)},sofa(n){n.box(3.6,.42,1.4,2524536,0,.1,0,{rad:.1}).box(3.6,1.05,.42,3120783,0,.12,-.55,{rad:.18}),n.box(.42,.8,1.45,3120783,-1.68,.1,0,{rad:.18}).box(.42,.8,1.45,3120783,1.68,.1,0,{rad:.18}),n.box(1.42,.28,1,3912610,-.73,.45,.14,{rad:.12}).box(1.42,.28,1,3912610,.73,.45,.14,{rad:.12}),n.box(.55,.5,.2,16763210,-1.15,.7,-.2,{rad:.09,r:[-.3,.3,.2]}).box(.55,.5,.2,16743787,1.15,.7,-.2,{rad:.09,r:[-.3,-.3,-.1]})},coffee(n){n.box(2.1,.14,1.15,mn,0,.42,0,{rad:.07});for(let t of[-.85,.85])for(let e of[-.4,.4])n.cyl(.07,.05,.42,ni,t,0,e,{rs:8});n.box(.5,.05,.35,16743787,.7,.56,.2,{rad:.02,r:[0,.4,0]}).box(.45,.05,.32,7317759,.68,.61,.18,{rad:.02,r:[0,.1,0]})},tvstand(n){n.box(2.7,.5,.85,ni,0,.08,0).box(1.2,.32,.06,mn,-.66,.17,.42).box(1.2,.32,.06,mn,.66,.17,.42)},armchair(n){n.box(1.7,.42,1.5,11023922,0,.1,0,{rad:.1}).box(1.7,1.35,.42,13124927,0,.12,-.6,{rad:.18}).box(.4,.82,1.5,13124927,-.74,.1,0,{rad:.17}).box(.4,.82,1.5,13124927,.74,.1,0,{rad:.17}),n.box(1.12,.26,1.05,14441040,0,.46,.15,{rad:.12})},floorlamp(n){n.cyl(.28,.32,.08,4865899,0,0,0).cyl(.04,.04,1.55,4865899,0,.05,0,{rs:8}).cyl(.24,.42,.46,16766602,0,1.45,0,{glow:.95})},shelf(n){n.box(2.5,2.05,.2,ni,0,0,-.25).box(.12,2.1,.7,mn,-1.2,0,0).box(.12,2.1,.7,mn,1.2,0,0);let t=[16743787,7317759,16763210,5753227,11633898,15918800,16752458];for(let e=0;e<4;e++)if(n.box(2.4,.09,.68,mn,0,.02+e*.52,0,{rad:.02}),e<3)for(let i=-1.05;i<1.02;){let s=at(.11,.19),r=at(.28,.4);Math.random()<.88&&n.box(s-.015,r,.42,t[Math.floor(at(7))],i+s/2,.11+e*.52,.06,{rad:0}),i+=s}n.box(2.55,.1,.72,mn,0,2.05,0)},dining(n){n.cyl(1.3,1.3,.14,mn,0,.62,0,{rs:32}).cyl(1.33,1.33,.05,16748410,0,.74,0,{rs:32}).cyl(.95,.95,.06,16777215,0,.74,0,{rs:32}).cyl(.16,.2,.62,ni,0,0,0).cyl(.55,.65,.1,ni,0,0,0)},chair(n){n.box(.7,.1,.7,7317759,0,.42,0,{rad:.05}).box(.7,.75,.1,mn,0,.45,-.32,{rad:.05});for(let t of[-.27,.27])for(let e of[-.27,.27])n.cyl(.045,.04,.42,ni,t,0,e,{rs:7})},counter(n,t){n.box(t,.82,.95,5211846,0,.06,0,{rad:.04}).box(t+.06,.1,1.04,Yr,0,.88,.02,{rad:.04});let e=Math.round(t/.95);for(let i=0;i<e;i++){let s=(i+.5)*t/e-t/2;n.box(t/e-.1,.62,.05,6790104,s,.18,.47,{rad:.02}).box(.28,.05,.05,16769162,s,.68,.51,{rad:.02})}},sinkTop(n){n.box(.9,.06,.6,10465476,0,.96,0,{rad:.02,gloss:.6}).box(.72,.04,.44,6056832,0,1,0,{rad:.01}).cyl(.035,.035,.34,13621734,0,.95,-.3,{rs:8,gloss:1}).cap(.035,.2,13621734,0,1.3,-.2,{r:[Math.PI/2,0,0],gloss:1})},stove(n){n.box(1.1,.95,.98,15330805,0,.04,0,{rad:.05,gloss:.25}).box(.8,.42,.05,2894404,0,.22,.5,{rad:.03,gloss:.5}).box(.8,.05,.07,10135226,0,.7,.53,{rad:.02});for(let t of[-.26,.26])for(let e of[-.22,.22])n.cyl(.17,.17,.03,2894404,t,.98,e).torus(.1,.018,16738877,t,1.02,e,{r:[Math.PI/2,0,0],glow:.5});n.cyl(.2,.2,.22,15228234,-.26,1,-.22,{gloss:.4}).cyl(.21,.21,.04,13060922,-.26,1.22,-.22).ball(.05,.05,.05,2894404,-.26,1.29,-.22,{ws:8,hs:6})},fridge(n){n.box(1.25,2.05,1.05,16748410,0,.04,0,{rad:.14,gloss:.25}).box(1.2,.04,.04,13066318,0,1.3,.52).box(.07,.5,.08,16053503,-.45,1.45,.56,{gloss:.6}).box(.07,.6,.08,16053503,-.45,.6,.56,{gloss:.6}),n.box(.24,.3,.02,16777215,.2,.95,.54,{r:[0,0,.12],rad:0}).box(.18,.18,.02,16769628,.3,1.55,.54,{r:[0,0,-.1],rad:0}).ball(.04,.04,.02,5205984,.2,1.22,.56,{ws:8,hs:6})},tub(n){n.box(3,.78,1.55,16777215,0,.08,0,{rad:.28,gloss:.3}).box(2.6,.05,1.16,8378607,0,.84,0,{rad:.02,gloss:.5});for(let t=0;t<12;t++)n.ball(at(.12,.24),.14,at(.12,.24),16777215,at(-1.1,1.1),.9,at(-.4,.4),{ws:10,hs:7});n.cyl(.05,.05,.4,16765788,1.42,.8,0,{rs:8,gloss:1}).cap(.05,.2,16765788,1.28,1.2,0,{r:[0,0,Math.PI/2],gloss:1})},basin(n){n.box(1.3,.8,.75,15923199,0,.05,0).box(1.45,.14,.85,16777215,0,.84,.02,{gloss:.4}).ball(.4,.05,.26,10476780,0,.98,.04).cyl(.035,.035,.25,16765788,0,.95,-.28,{rs:8,gloss:1}),n.box(1.2,1,.06,12577279,0,1.15,-.4,{rad:.02,gloss:.7}).box(1.32,1.1,.04,16765788,0,1.1,-.43)},toilet(n){n.cyl(.3,.22,.4,16777215,0,0,.1,{gloss:.3}).cyl(.4,.32,.14,16777215,0,.4,.12,{gloss:.3}).cyl(.4,.4,.06,16757670,0,.54,.12).box(.75,.7,.3,16777215,0,.4,-.32,{rad:.08,gloss:.3})},hamper(n){n.cyl(.42,.34,.8,14725232,0,0,0).torus(.42,.05,12619084,0,.8,0,{r:[Math.PI/2,0,0]}).ball(.32,.16,.3,16752560,.04,.84,0).ball(.2,.14,.22,10469631,-.12,.92,.1)},desk(n){n.box(2.5,.12,1.1,td,0,.7,0).box(.7,.7,.95,7619372,-.85,0,0).box(.12,.7,.95,7619372,1.14,0,0);for(let t=0;t<2;t++)n.box(.56,.24,.04,mn,-.85,.1+t*.3,.48).ball(.04,.04,.04,16765788,-.85,.22+t*.3,.52,{ws:6,hs:5});Si.tablelamp(n,-.9,.82,-.2,10481848),n.box(.5,.02,.4,16777215,.75,.82,.2,{rad:0,r:[0,.3,0]})},pedestal(n){n.box(1,.12,1,15788252,0,0,0).cyl(.32,.38,.5,16777215,0,.1,0).box(.92,.12,.92,15788252,0,.56,0)},globe(n){n.cyl(.25,.3,.1,td,0,0,0).cyl(.04,.04,.5,16765788,0,.1,0,{rs:8}).ball(.38,.38,.38,6271214,0,.9,0,{gloss:.3,ws:24,hs:18,paint:(t,e,i)=>Math.sin(t*9+1)+Math.cos(e*8)+Math.sin(i*9+e*5)>.9?7261050:5218272}).torus(.43,.025,16765788,0,.9,0,{r:[0,.5,.3]})},plant(n){n.cyl(.32,.24,.45,14711375,0,0,0).cyl(.29,.29,.03,4861736,0,.44,0);for(let t=0;t<9;t++){let e=t*2.4,i=.16+t%3*.1;n.ball(.1,.4,.2,t%2?4173418:5751676,Math.cos(e)*i,.78+t%3*.1,Math.sin(e)*i,{r:[Math.sin(e)*.7,-e,-Math.cos(e)*.7],ws:8,hs:8})}},basket(n){n.lathe([[0,.04],[.62,.04],[.78,.16],[.8,.34],[.7,.36],[.62,.2],[0,.16]],14252618).ball(.62,.12,.62,16769976,0,.16,0)},window(n){n.box(1.9,1.15,.08,Yr,0,.62,0,{rad:.03}).box(1.7,.95,.1,6258664,0,.72,.01,{rad:.01,glow:.85}).box(.07,.95,.13,Yr,0,.72,0,{rad:.02}).box(1.7,.07,.13,Yr,0,1.17,0,{rad:.02}),n.ball(.16,.16,.03,16775119,.42,1.42,.06,{glow:1,ws:12,hs:8}),n.box(.34,1.3,.12,16743787,-1.08,.5,.06,{rad:.06}).box(.34,1.3,.12,16743787,1.08,.5,.06,{rad:.06}).box(2.6,.1,.14,16765788,0,1.76,.05)},picture(n,t=7317759){n.box(.9,.7,.06,16765788,0,.95,0,{rad:.03}).box(.74,.54,.08,t,0,1.03,0,{rad:.01}).ball(.14,.14,.02,16777215,.1,1.3,.04,{ws:8,hs:6}).ball(.3,.14,.02,5753227,-.1,1.12,.04,{ws:10,hs:6})}},d_=[["bed",-9.6,-5.7,0,3.1,4.1],["nightstand",-7.35,-7.3,0,.95,.85,0,{lamp:1.5}],["wardrobe",-5.3,-7.35,0,2.6,.95,1],["plant",-11.3,-1.9,0,.6,.6],["tub",-1.7,-7.05,0,3,1.5],["toilet",.75,-7.35,0,.75,.9],["basin",2.35,-7.4,0,1.4,.8,0,{lamp:1.4}],["hamper",2.85,-1.75,0,.8,.8],["shelf",5.2,-7.5,0,2.5,.7,1],["desk",8.6,-7.2,0,2.5,1.1,0,{lamp:1.6,lx:-.9,lc:[.75,1,.6]}],["armchair",10.6,-4.1,-Math.PI/2,1.7,1.5],["globe",11.3,-7.2,0,.7,.7],["pedestal",5.1,-2.4,0,1,1],["floorlamp",11.4,-2.3,0,.5,.5,0,{lamp:1.9}],["sofa",-7.6,2,0,3.6,1.4],["coffee",-7.6,3.9,0,2.1,1.15],["tvstand",-8.6,7.25,Math.PI,2.7,.85],["floorlamp",-10.9,1.6,0,.5,.5,0,{lamp:2.2}],["plant",-11.3,7.2,0,.6,.6],["shelf",-4.2,-.5,0,2.5,.7,1],["nightstand",.85,7.3,0,.9,.85,0,{lamp:1.6}],["armchair",-3.2,4.3,-1.57,1.7,1.5],["plant",.85,-.35,0,.6,.6],["counter",3.55,-.4,0,2.6,.95,0,{w:2.6,sink:1}],["stove",5.45,-.42,0,1.1,1],["fridge",9.5,-.35,0,1.25,1.05,1],["counter",11.4,1.6,-Math.PI/2,2.8,.95,0,{w:2.8,lamp:1.4,tl:1}],["dining",7.2,3.6,0,1.9,1.9],["chair",5.4,3.7,Math.PI/2,.7,.7],["chair",9,3.4,-Math.PI/2,.7,.7],["plant",11.3,7.2,0,.6,.6]];function nd(n){let t=new dn(1),e=(u,d,f,m,x)=>{let g=x?$r(u,d-.4):$r(u-.4,d),p=x?$r(u,d+.4):$r(u+.4,d),w=Math.round((x?u:d)*2)&1,E=w?9081801:9608144,_=(z,A)=>(M,P,b)=>{let I=(x?b-d:M-u)<0?g:p;return I?A?I.base:I.wall[w]:E};t.add(new cn(f,Dh,m),0,{p:[u,Dh/2,d],paint:_(0)}),t.add(new cn(f+(x?0:.06),.2,m+(x?.06:0)),0,{p:[u,.1,d],paint:_(0,1)}),t.add(new cn(f+(x?0:.08),.1,m+(x?.08:0)),2827090,{p:[u,Dh+.05,d]})},i=(u,d,f)=>{let m=Math.ceil((d-u)/.5),x=(d-u)/m;for(let g=0;g<m;g++)f(u+(g+.5)*x,x+.002)};for(let[u,d,f]of u_)i(d-pn,f+pn,(m,x)=>e(m,u,x,pn*2,!0)),ds((d+f)/2,u,f-d+pn*2,pn*2,!0);for(let[u,d,f]of f_)i(d+pn,f-pn,(m,x)=>e(u,m,pn*2,x,!1)),ds(u,(d+f)/2,pn*2,f-d+pn*2,!0);for(let[u,d,f,m,x,g,p,w={}]of d_){t.at(d,0,f,m),Si[u](t,u==="counter"?w.w:void 0),w.sink&&Si.sinkTop(t),w.tl&&Si.tablelamp(t,-1.1,.97,-.1,16752506);let E=Math.abs(Math.sin(m))>.5;ds(d,f,E?g:x,E?x:g,!!p),w.lamp&&Do.push({x:d+(w.lx||0)+(w.tl?.1:0),z:f+(w.tl?-1.1:.15),r:w.lamp*2.5,c:w.lc||[1,.62,.27]})}for(let u of[-9.6,-.2,8.6])t.at(u,.1,-8+pn+.04),Si.window(t);for(let[u,d]of[[-12+pn+.04,4.6],[-12+pn+.04,-3.2]])t.at(u,.1,d,Math.PI/2),Si.window(t);for(let[u,d,f]of[[-10.8,-1,16758858],[-6,-1,7317759],[2.1,-1,16748410]])t.at(u,.15,d+pn+.03),Si.picture(t,f);t.at(0,0,0);for(let[u,d,f]of[[-5.2,8,2.4],[6.6,8,2.4]])t.box(.18,2.12,.42,16773328,u-f/2-.02,0,d,{rad:.04}).box(.18,2.12,.42,16773328,u+f/2+.02,0,d,{rad:.04});let s=new _e(t.geometry(),Qf);s.castShadow=s.receiveShadow=!0,n.add(s);let r=new dn(1),a=(u,d,f)=>{r.at(u,0,d,f);for(let m=-1;m<=1;m+=.5)r.box(.36,.86,.1,14206960,m,0,0,{rad:0}).add(new cs(.18,.18,.1,10,1,!1,Math.PI/2,Math.PI),14206960,{p:[m,.86,0],r:[-Math.PI/2,0,0]});r.box(2.5,.12,.08,12166620,0,.28,-.07,{rad:0}).box(2.5,.12,.08,12166620,0,.66,-.07,{rad:0})};for(let u=-15.7;u<=16;u+=2.5)a(u,16.4,Math.PI),a(u,-12.8,0);for(let u=-11.6;u<=15.6;u+=2.5)a(-16.8,u,Math.PI/2),a(16.8,u,-Math.PI/2);let o=(u,d,f=1,m=3116906)=>{r.at(u,0,d);for(let x=0;x<5;x++){let g=x*1.26;r.ball(.55*f,.5*f,.55*f,x%2?m:3843448,Math.cos(g)*.42*f,.42*f,Math.sin(g)*.42*f,{ws:10,hs:8})}r.ball(.6*f,.6*f,.6*f,4568453,0,.72*f,0,{ws:10,hs:8});for(let x=0;x<5;x++)r.ball(.07,.07,.07,16757712,at(-.5,.5)*f,at(.8,1.1)*f,at(.1,.5)*f,{ws:6,hs:5})},l=(u,d,f=1)=>{r.at(u,0,d),r.cyl(.2*f,.3*f,1.4*f,7031390,0,0,0,{rs:10});for(let[m,x,g,p]of[[0,2,0,1.05],[.6,1.7,.3,.75],[-.6,1.8,.2,.8],[.1,1.7,-.6,.75],[.1,2.7,.1,.7]])r.ball(p*f,p*.9*f,p*f,x>1.9?4568453:3116906,m*f,x*f,g*f,{ws:12,hs:9})};for(let[u,d,f]of[[-14.5,11,1.2],[-15.2,2,1],[-14.6,-7,1.2],[14.8,-4,1.2],[15,4.5,1],[-3,-11.2,1.2],[8,-11.4,1.1],[-10,-11.3,1],[14.5,-11,1.2],[3,-11.6,.9]])l(u,d,f),ds(u,d,.7*f,.7*f);for(let[u,d,f]of[[-8.6,9.2,.9],[-1.8,9.2,1],[0,9.1,.8],[1.9,9.2,.95],[11,9.1,.8],[-10.8,9.2,.9],[-13.2,6,.8],[13.2,0,.9]])o(u,d,f),ds(u,d,1.3*f,1.1*f);r.at(0,0,0);for(let u=0;u<70;u++){let d=at(-16,16),f=at(9.8,16);Math.abs(d-we.x)<2&&Math.abs(f-we.z)<2||(u%3?r.add(new Ne(.05,.3,4),3843448,{p:[d,.13,f]}).add(new Ne(.05,.24,4),4568453,{p:[d+.1,.1,f+.05],r:[0,0,-.3]}):r.cyl(.02,.02,.25,3843448,d,0,f,{rs:5}).ball(.09,.06,.09,[16765788,16752576,16777215][u%9/3|0],d,.27,f,{ws:7,hs:5}))}let c=(u,d,f,m)=>{r.at(u,0,d),r.cyl(.48,.4,1.05,f,0,0,0,{gloss:.25}).torus(.46,.04,7305884,0,.35,0,{r:[Math.PI/2,0,0]}).torus(.48,.04,7305884,0,.75,0,{r:[Math.PI/2,0,0]}),m?r.cyl(.2,.54,.14,10135240,0,1.05,0,{gloss:.3}).torus(.1,.03,7305884,0,1.2,0):r.cyl(.42,.42,.03,2761800,0,1.04,0),ds(u,d,.95,.95)};c(we.x+1.9,we.z-.7,8885176,1),c(we.x+2.1,we.z+.5,7833005,0),r.at(we.x+.7,0,we.z-1.75),r.ball(.42,.36,.4,3880288,0,.3,0,{gloss:.5}).cyl(.06,.12,.14,3880288,0,.6,0,{rs:8}).ball(.36,.3,.34,4866935,.65,.26,.15,{gloss:.5}),ds(we.x+1,we.z-1.75,1.3,.7),r.at(-3.4,0,14.8),r.cyl(.06,.06,.9,ni,0,0,0,{rs:8}).box(.45,.4,.7,15228234,0,.85,0,{rad:.15}).box(.05,.3,.1,16765788,.26,1.05,.1),r.at(0,0,0);let h=new _e(r.geometry(),Xr());return h.castShadow=h.receiveShadow=!0,n.add(h),Do.push({x:6.6,z:8.8,r:3.4,c:[1,.7,.35]},{x:-5.2,z:8.8,r:3,c:[1,.7,.35]}),Ie(-7.35,3.9,.56),Ie(-8.9,7.2,.58),Ie(-7.9,7.2,.58),Ie(-5,5.9,0,!0),Ie(-1,1.4,0,!0),Ie(-11,4.2,0,!0),Ie(-2.4,7,0,!0),Ie(7,3.6,.8),Ie(11.35,1.7,.98),Ie(4,6.9,0,!0),Ie(10.6,5.4,0,!0),Ie(3.05,-.3,.98),Ie(-11.2,-3,0,!0),Ie(-4.4,-6,0,!0),Ie(-7.3,-5.8,0,!0),Ie(-4.6,-1.8,0,!0),Ie(-2.7,-5,0,!0),Ie(2.4,-4,0,!0),Ie(-2.7,-1.9,0,!0),Ie(5.1,-2.4,.68),Ie(8.8,-7.1,.82),Ie(6.9,-4.8,0,!0),Ie(4.5,-6.4,0,!0),Ie(11.2,-6,0,!0),No.push({id:"bed",x:-10.2,z:-5.35,y:1.08,ry:0,lie:!0,outX:-7.5,outZ:-4.6,blanket:!0},{id:"sofa",x:-6.7,z:2.12,y:1.12,ry:Math.PI/2,lie:!0,outX:-5.1,outZ:3.2},{id:"chair",x:10.55,z:-4.1,y:.5,ry:-Math.PI/2,lie:!1,outX:9,outZ:-4.1},{id:"tub",x:-.85,z:-7.05,y:.8,ry:Math.PI/2,lie:!0,outX:-1.6,outZ:-5.4}),zo.push({x:-5.6,z:-3,ry:.6},{x:1.6,z:-2.5,ry:-2.6},{x:8.6,z:-2.6,ry:2.6},{x:-10.6,z:5.8,ry:1.2},{x:-.4,z:5.4,ry:-1.2}),hr.push([-8.2,-1],[0,.4],[7.5,-1.9],[-3.5,-4],[3.5,-4],[-4.6,1.6],[-9.7,-2.6],[6,-3.8],[-.5,3.4],[-5.4,5]),n.add(p_()),m_(),{house:s,yard:h}}function id(){let n=new dn(2);return Si.basket(n),n.mesh()}function p_(){let t=2048/ie.w,e=Math.round(ie.h*t),i=document.createElement("canvas");i.width=2048,i.height=e;let s=i.getContext("2d");s.scale(t,t),s.translate(-ie.x0,-ie.z0);let r=(M,P,b,y,I)=>{s.fillStyle=M,s.fillRect(P,b,y,I)};r("#3a8f74",ie.x0,ie.z0,ie.w,ie.h);for(let M=0;M<1500;M++)s.fillStyle=M%2?"rgba(80,175,130,.16)":"rgba(20,70,80,.13)",s.beginPath(),s.ellipse(at(-18,18),at(-14,18),at(.1,.4),at(.05,.16),0,0,7),s.fill();let a=(M,P)=>{s.fillStyle="rgba(15,40,60,.35)",s.beginPath(),s.ellipse(M+.05,P+.09,.5,.36,0,0,7),s.fill(),s.fillStyle="#9aa3c4",s.beginPath(),s.ellipse(M,P,.48,.34,0,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.18)",s.beginPath(),s.ellipse(M-.06,P-.06,.34,.2,0,0,7),s.fill()};for(let M=0;M<7;M++)a(-5.2+Math.sin(M)*.25,9.1+M*1.1);for(let M=0;M<4;M++)a(6.7+M*.55,9+M*.9);let o=(M,P,b)=>{s.save(),s.beginPath(),s.rect(M.x0,M.z0,M.x1-M.x0,M.z1-M.z0),s.clip();for(let y=M.z0,I=0;y<M.z1;y+=b,I++)for(let H=M.x0-at(3);H<M.x1;){let U=at(2,3.8);r(P[Math.floor(at(P.length))],H,y,U,b),s.strokeStyle="rgba(70,30,20,.13)",s.lineWidth=.025;for(let k=0;k<3;k++){let Y=y+at(.08,b-.08);s.beginPath(),s.moveTo(H+at(.3),Y),s.bezierCurveTo(H+U*.3,Y+at(-.06,.06),H+U*.6,Y+at(-.06,.06),H+U-at(.3),Y),s.stroke()}r("rgba(255,240,210,.12)",H,y,U,.035),r("rgba(50,20,20,.4)",H,y+b-.03,U,.03),r("rgba(50,20,20,.4)",H+U-.03,y,.03,b),H+=U}s.restore()},l=(M,P,b,y)=>{for(let I=M.x0,H=0;I<M.x1-.01;I+=y,H++)for(let U=M.z0,k=0;U<M.z1-.01;U+=y,k++){let Y=Math.min(y,M.x1-I),W=Math.min(y,M.z1-U);r((H+k)%2?P:b,I,U,Y,W),r("rgba(255,255,255,.14)",I+.04,U+.04,Y-.08,.04),r("rgba(40,40,90,.16)",I,U+W-.025,Y,.025),r("rgba(40,40,90,.16)",I+Y-.025,U,.025,W)}},[c,h,u,d,f]=Uo;o(c,["#c79a72","#bf9069","#cda27b","#b88962"],.5),o(d,["#cf8f56","#c5844c","#d69a62","#bd7c46"],.55),o(u,["#96603f","#8c5738","#9f6847","#855133"],.5),l(h,"#d8f1f5","#9fd3de",.7),l(f,"#fff1d6","#f2b98a",.875);for(let[M,P,b,y]of[[-9.3,-1.2,2.3,.4],[-1.3,-1.2,2.3,.4],[6.4,-1.2,2.3,.4],[-3.7,-5.1,.4,2.3],[3.3,-5.1,.4,2.3],[1.3,1.5,.4,3.6],[-6.4,7.8,2.4,.5],[5.4,7.8,2.4,.5]])r("#8d5a3a",M,P,b,y);let m=(M,P,b,y,I)=>{for(let H=0;H<I.length;H++){let U=H*.22;s.fillStyle=I[H],s.beginPath(),s.roundRect(M-b/2+U,P-y/2+U,b-2*U,y-2*U,.25),s.fill()}},x=(M,P,b,y,I)=>I.forEach((H,U)=>{s.fillStyle=H,s.beginPath(),s.ellipse(M,P,b-U*.24,y-U*.24,0,0,7),s.fill()});s.shadowColor="rgba(40,15,30,.5)",s.shadowBlur=10,m(-7.6,4,5.2,3.6,["#7b3f8c","#f2c14e","#a1529f","#8c4694"]),x(-7.4,-4.2,2.4,1.6,["#f7f0ff","#8fa6ff","#f7f0ff","#8fa6ff"]),m(8,-4.3,4,3,["#8c2f3a","#e8b64c","#a83c45"]),x(-.2,-4.4,1.5,1,["#ff9fb0","#ffd0d8","#ff9fb0"]),x(7.2,3.6,2.5,2.3,["#4f9fa8","#e8f6f0","#4f9fa8","#5fb3bb"]),m(6.6,7.1,1.9,1,["#b5533c","#d9764f"]),m(-5.2,7.2,1.9,1,["#3f7f6b","#59a487"]),s.shadowBlur=0;for(let[M,P]of hr){s.save(),s.translate(M,P),s.rotate(.09),r("rgba(40,15,20,.55)",-.68,-.42,1.36,.84);for(let b=0;b<3;b++){s.save(),s.rotate((b-1)*.05),r(["#a3683f","#b5774a","#98603a"][b],-.64,-.38+b*.26,1.28,.22),r("rgba(255,235,200,.25)",-.64,-.38+b*.26,1.28,.03),s.fillStyle="#4a2a22";for(let y of[-.54,.54])s.beginPath(),s.arc(y,-.27+b*.26,.035,0,7),s.fill();s.restore()}s.strokeStyle="#4a2a22",s.lineWidth=.035,s.beginPath(),s.moveTo(-.2,-.38),s.lineTo(-.05,-.18),s.lineTo(-.18,.02),s.lineTo(.02,.2),s.stroke(),s.restore()}s.fillStyle="rgba(30,12,50,.55)",s.shadowColor="rgba(30,12,50,.75)",s.shadowBlur=.32*t;for(let M of Zr)s.globalAlpha=.55,s.fillRect(M.x0+.04,M.z0+.04,M.x1-M.x0-.08,M.z1-M.z0-.08);s.globalAlpha=1,s.shadowBlur=0;let g=new Hi(i);g.colorSpace=tn,g.anisotropy=4;let p=new Yn(ie.w,ie.h).rotateX(-Math.PI/2).translate(ie.x0+ie.w/2,0,ie.z0+ie.h/2);p.setAttribute("aMat",new pe(new Float32Array(8),2));let w=Xr({map:g,vertexColors:!1});w.customProgramCacheKey=()=>"ground";let E=new _e(p,w);E.receiveShadow=!0;let _=new rr({color:3837812}),z=new _e(new Yn(120,120).rotateX(-Math.PI/2).translate(0,-.05,0),_),A=new bn;return A.add(E,z),A}var bi={x:0,z:0,nx:0,nz:0,any:!1};function Fo(n,t,e){bi.any=!1,bi.nx=bi.nz=0;for(let i=0;i<2;i++)for(let s of Zr){let r=Ht(n,s.x0,s.x1),a=Ht(t,s.z0,s.z1),o=n-r,l=t-a,c=o*o+l*l;if(!(c>=e*e)){if(c>1e-8){let h=Math.sqrt(c);o/=h,l/=h,n=r+o*e,t=a+l*e}else{let h=n-s.x0,u=s.x1-n,d=t-s.z0,f=s.z1-t,m=Math.min(h,u,d,f);o=l=0,m===h?(n=s.x0-e,o=-1):m===u?(n=s.x1+e,o=1):m===d?(t=s.z0-e,l=-1):(t=s.z1+e,l=1)}bi.any=!0,bi.nx=o,bi.nz=l}}return n=Ht(n,We.x0,We.x1),t=Ht(t,We.z0,We.z1),bi.x=n,bi.z=t,bi}function Oo(n,t,e,i,s,r=!0){let a=s;for(let o of Zr){if(r&&!o.tall)continue;let l=1/(e||1e-9),c=1/(i||1e-9),h=(o.x0-n)*l,u=(o.x1-n)*l,d=(o.z0-t)*c,f=(o.z1-t)*c,m=Math.max(Math.min(h,u),Math.min(d,f)),x=Math.min(Math.max(h,u),Math.max(d,f));x>=Math.max(m,0)&&m<a&&x>0&&(a=Math.max(m,0))}return a}function Bo(n,t,e,i,s=!0){let r=e-n,a=i-t,o=Math.hypot(r,a)||1e-6;return Oo(n,t,r/o,a/o,o,s)>=o-.001}function m_(){Pe=Math.round((We.x1-We.x0)/Nn),ps=Math.round((We.z1-We.z0)/Nn),Gi=new Uint8Array(Pe*ps);for(let n=0;n<ps;n++)for(let t=0;t<Pe;t++){let e=We.x0+(t+.5)*Nn,i=We.z0+(n+.5)*Nn;for(let s of Zr){let r=e-Ht(e,s.x0,s.x1),a=i-Ht(i,s.z0,s.z1);if(r*r+a*a<.46*.46){Gi[n*Pe+t]=1;break}}}}var ed=(n,t)=>{let e=Ht(Math.floor((n-We.x0)/Nn),0,Pe-1),i=Ht(Math.floor((t-We.z0)/Nn),0,ps-1);if(!Gi[i*Pe+e])return i*Pe+e;let s=-1,r=1e9;for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){let l=e+o,c=i+a;if(l<0||c<0||l>=Pe||c>=ps||Gi[c*Pe+l])continue;let h=We.x0+(l+.5)*Nn-n,u=We.z0+(c+.5)*Nn-t,d=h*h+u*u;d<r&&(r=d,s=c*Pe+l)}return s},g_=(n,t,e,i)=>{let s=e-n,r=i-t,a=Math.hypot(s,r)||1,o=Math.ceil(a/.25);for(let l=0;l<=o;l++){let c=n+s*l/o,h=t+r*l/o,u=Math.floor((c-We.x0)/Nn),d=Math.floor((h-We.z0)/Nn);if(Gi[d*Pe+u])return!1}return!0};function sd(n,t,e,i){let s=ed(n,t),r=ed(e,i);if(s<0||r<0)return[];let a=Pe*ps,o=new Float32Array(a).fill(1e9),l=new Int32Array(a).fill(-1),c=[s],h=new Float32Array(a).fill(1e9),u=new Uint8Array(a),d=r%Pe,f=r/Pe|0,m=w=>Math.hypot(w%Pe-d,(w/Pe|0)-f);for(o[s]=0,h[s]=m(s);c.length;){let w=0;for(let A=1;A<c.length;A++)h[c[A]]<h[c[w]]&&(w=A);let E=c[w];if(c[w]=c[c.length-1],c.pop(),E===r)break;if(u[E])continue;u[E]=1;let _=E%Pe,z=E/Pe|0;for(let A=-1;A<=1;A++)for(let M=-1;M<=1;M++){if(!M&&!A)continue;let P=_+M,b=z+A;if(P<0||b<0||P>=Pe||b>=ps)continue;let y=b*Pe+P;if(Gi[y]||u[y]||M&&A&&(Gi[z*Pe+P]||Gi[b*Pe+_]))continue;let I=o[E]+(M&&A?1.414:1);I<o[y]&&(o[y]=I,h[y]=I+m(y),l[y]=E,c.push(y))}}if(l[r]<0&&r!==s)return[];let x=[];for(let w=r;w>=0;w=l[w])x.push([We.x0+(w%Pe+.5)*Nn,We.z0+((w/Pe|0)+.5)*Nn]);x.reverse();let g=[],p=0;for(;p<x.length-1;){let w=x.length-1;for(;w>p+1&&!g_(...x[p],...x[w]);)w--;g.push(x[w]),p=w}return g}var ko=56,x_=288,__=256,Ho=class{constructor(t){this.r=t,this.rt=new qn(x_,__,{depthBuffer:!1,minFilter:Mn,magFilter:Mn}),En.lightMap.value=this.rt.texture,this.scene=new ir,this.cam=new nr(ie.x0,ie.x0+ie.w,-ie.z0,-(ie.z0+ie.h),-10,10);let e=new _e(new Yn(ie.w,ie.h).translate(ie.x0+ie.w/2,-(ie.z0+ie.h/2),0),this.bgMat=new ti({map:this.on=this.bake(1),depthTest:!1,depthWrite:!1}));this.off=this.bake(.1),e.renderOrder=0,this.scene.add(e);let i=new Ce;this.pos=new Float32Array((ko+1)*3),i.setAttribute("position",new pe(this.pos,3));let s=[];for(let a=1;a<ko;a++)s.push(0,a,a+1);i.setIndex(s),this.torchU={o:{value:new st},d:{value:new st(0,1)},len:{value:7},ca:{value:.8},k:{value:0},c:{value:new Bt(1,.93,.62)}},this.torch=new _e(i,new Be({uniforms:this.torchU,transparent:!0,depthTest:!1,depthWrite:!1,blending:To,blendSrc:or,blendDst:or,side:Gn,vertexShader:"varying vec2 p; void main(){ p=vec2(position.x,-position.y); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform vec2 o,d; uniform float len,ca,k; uniform vec3 c; void main(){ vec2 v=p-o; float r=length(v); float a=dot(v/max(r,.001),d);
        float e=max(smoothstep(ca-.012,ca+.05,a),1.-smoothstep(.3,.7,r)); float f=(1.-smoothstep(len*.55,len,r))*.75+.25*(1.-r/len); float ring=.86+.14*sin(r*5.); gl_FragColor=vec4(c*e*f*ring*k*.85,1.); }`})),this.torch.frustumCulled=!1,this.torch.renderOrder=1,this.torch.visible=!1,this.scene.add(this.torch);let r=(a,o,l,c)=>new Be({transparent:!0,depthTest:!1,depthWrite:!1,blending:To,blendSrc:or,blendDst:or,uniforms:{k:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k; varying vec2 u; void main(){ float a=1.-smoothstep(0.,1.,length(u)); gl_FragColor=vec4(vec3(${a},${o},${l})*a*${c}*k,1.); }`});this.glow=new _e(new Yn(7,7),r(".55",".62",".95",".34")),this.glow.renderOrder=2,this.scene.add(this.glow),this.stash=new _e(new Yn(6.5,6.5),r(".35","1.",".55",".55")),this.stash.renderOrder=2,this.scene.add(this.stash)}power(t){this.bgMat.map=t?this.on:this.off,this.bgMat.needsUpdate=!0,En.lampOff.value=t?0:1}bake(t){let i=document.createElement("canvas");i.width=ie.w*16,i.height=ie.h*16;let s=i.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i.width,i.height),s.scale(16,16),s.translate(-ie.x0,-ie.z0),s.globalCompositeOperation="lighter";let r=10;for(let l of Do)for(let c=0;c<r;c++){let h=c/r*6.283,u=l.x+Math.cos(h)*.16,d=l.z+Math.sin(h)*.16;s.beginPath();for(let x=0;x<=96;x++){let g=x/96*6.2832,p=Oo(u,d,Math.cos(g),Math.sin(g),l.r)+.3;s.lineTo(u+Math.cos(g)*p,d+Math.sin(g)*p)}s.closePath();let f=s.createRadialGradient(u,d,0,u,d,l.r),m=x=>`rgba(${l.c.map(g=>Math.round(g*255*x*t)).join()},${1/r})`;f.addColorStop(0,m(.95)),f.addColorStop(.35,m(.52)),f.addColorStop(.7,m(.16)),f.addColorStop(1,m(0)),s.fillStyle=f,s.fill()}let a=(l,c,h,u,d,f)=>{for(let m=0;m<5;m++){let x=m*.05;s.fillStyle="rgba(70,95,190,.12)";for(let g of[-.45,.45]){let p=l+d*g,w=c+f*g;s.beginPath(),s.moveTo(p-d*(.4-x),w-f*(.4-x)),s.lineTo(p+d*(.4-x),w+f*(.4-x)),s.lineTo(p+d*(.5-x)+h,w+f*(.5-x)+u),s.lineTo(p-d*(.3-x)+h,w-f*(.3-x)+u),s.fill()}}};for(let l of[-9.6,-.2,8.6])a(l,-7.6,.9,3.4,.95,0);a(-11.7,4.6,3.4,.8,0,.95),a(-11.7,-3.2,3.2,.8,0,.95);let o=new Hi(i);return o.colorSpace=Kn,o}update(t,e,i,s){if(this.glow.position.set(t,-e,0),this.stash.material.uniforms.k.value=s,this.torch.visible=i.k>.01,this.torch.visible){let a=this.torchU;a.o.value.set(i.x,i.z),a.d.value.set(Math.sin(i.a),Math.cos(i.a)),a.len.value=i.len,a.ca.value=Math.cos(i.half),a.k.value=i.k,a.c.value.setRGB(1,i.hot?.55:.93,i.hot?.4:.62);let o=this.pos,l=i.half+.06;o[0]=i.x,o[1]=-i.z;for(let c=0;c<ko;c++){let h=i.a-l+2*l*c/(ko-1),u=Math.sin(h),d=Math.cos(h),f=Oo(i.x,i.z,u,d,i.len)+.25;o[(c+1)*3]=i.x+u*f,o[(c+1)*3+1]=-(i.z+d*f)}this.torch.geometry.attributes.position.needsUpdate=!0}let r=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,this.r.setRenderTarget(this.rt),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.r.shadowMap.autoUpdate=r}setStash(t,e){this.stash.position.set(t,-e,0)}};var y_=(n,t,e,i,s,r)=>{let a=new Or;for(let o=0;o<10;o++){let l=o*Math.PI/5+Math.PI/2,c=o%2?s*.45:s;o?a.lineTo(Math.cos(l)*c,Math.sin(l)*c):a.moveTo(Math.cos(l)*c,Math.sin(l)*c)}n.add(new _o(a,{depth:.04,bevelEnabled:!1}),r,{p:[t,e,i],gloss:.5})},Ye={duck:{name:"Rubber duck",value:10,w:.5,h:.5,squeak:1,build(n){n.ball(.34,.24,.28,16765471,0,.22,0,{gloss:.5}).ball(.12,.12,.14,16765471,0,.32,-.32,{r:[.6,0,0],gloss:.4}).ball(.21,.2,.2,16765471,0,.52,.12,{gloss:.5}).ball(.12,.045,.13,16742959,0,.49,.32).ball(.07,.16,.2,16760084,.29,.25,-.03).ball(.07,.16,.2,16760084,-.29,.25,-.03);for(let t of[-1,1])n.ball(.055,.065,.03,1774896,t*.1,.57,.29,{ws:10,hs:8,gloss:1}).ball(.02,.02,.02,16777215,t*.1+.02,.6,.315,{ws:6,hs:5,glow:1})}},pizza:{name:"Pizza",value:15,w:1,h:.16,build(n){n.cyl(.56,.5,.09,14256954,0,0,0,{rs:28}).torus(.51,.065,15245388,0,.1,0,{r:[Math.PI/2,0,0],ts:28}).cyl(.49,.49,.04,16765527,0,.08,0,{rs:28});for(let t=0;t<8;t++){let e=t*2.4,i=.1+t%4*.1;n.cyl(.085,.085,.025,14040622,Math.cos(e)*i,.12,Math.sin(e)*i,{rs:12}),t<6&&n.ball(.035,.012,.05,4827215,Math.cos(e+1)*i*1.2,.13,Math.sin(e+1)*i*1.2,{ws:6,hs:5})}}},teddy:{name:"Teddy bear",value:20,w:1,h:.74,build(n){n.ball(.27,.28,.24,12877637,0,.27,0).ball(.17,.19,.08,15778956,0,.27,.19).ball(.25,.23,.22,12877637,0,.66,.02).ball(.11,.09,.09,15778956,0,.6,.22).ball(.045,.035,.03,2759200,0,.64,.31,{ws:8,hs:6,gloss:1});for(let i of[-1,1])n.ball(.1,.1,.06,12877637,i*.2,.84,0).ball(.06,.06,.03,15778956,i*.2,.84,.05).ball(.035,.04,.02,2759200,i*.09,.71,.225,{ws:8,hs:6,gloss:1}).ball(.1,.1,.17,12877637,i*.19,.1,.22).ball(.07,.07,.03,15778956,i*.19,.1,.38).ball(.08,.16,.09,12877637,i*.28,.36,.08,{r:[0,0,i*.6]});n.ball(.09,.06,.04,15222847,-.07,.46,.22,{r:[0,0,.5]}).ball(.09,.06,.04,15222847,.07,.46,.22,{r:[0,0,-.5]})}},toaster:{name:"Toaster",value:25,w:2,h:.52,build(n){n.box(.82,.46,.5,15228234,0,.05,0,{rad:.13,gloss:.6}).box(.86,.08,.54,15397114,0,0,0,{rad:.03,gloss:.6}).box(.6,.03,.1,3810360,0,.495,-.1,{rad:0}).box(.6,.03,.1,3810360,0,.495,.1,{rad:0}).box(.44,.22,.07,15249514,0,.42,-.1,{rad:.03}).box(.44,.22,.07,15249514,0,.4,.1,{rad:.03}).box(.1,.07,.1,2761784,.45,.3,0).cyl(.06,.06,.04,15397114,-.2,.22,.26,{c:1,r:[Math.PI/2,0,0],gloss:.5})}},fish:{name:"Goldfish",value:35,w:2.5,h:.62,build(n){n.ball(.4,.34,.4,8376565,0,.33,0,{gloss:1,ws:24,hs:18,paint:(t,e)=>e>.5?13955839:e<.1?16112794:7128046}).torus(.26,.04,15399679,0,.6,0,{r:[Math.PI/2,0,0],gloss:1}).cyl(.24,.24,.02,10478335,0,.59,0,{glow:.4}),n.ball(.17,.12,.06,16747050,0,.32,.37,{glow:.35}).add(new Ne(.1,.15,8),16738847,{p:[-.2,.32,.35],r:[0,0,-Math.PI/2],s:[1,1,.4],glow:.35}).ball(.032,.04,.02,1774896,.09,.35,.43,{ws:8,hs:6}),n.ball(.03,.03,.02,16777215,.2,.48,.33,{ws:6,hs:5,glow:1}).ball(.022,.022,.02,16777215,.16,.55,.31,{ws:6,hs:5,glow:1}).ball(.17,.12,.06,16747050,0,.32,-.37,{glow:.35})}},guitar:{name:"Guitar",value:45,w:2.5,h:.24,wide:1,build(n){n.cyl(.36,.36,.18,15237690,-.42,.02,0,{rs:26,gloss:.4}).cyl(.28,.28,.18,15237690,.02,.02,0,{rs:26,gloss:.4}).cyl(.33,.33,.02,16758884,-.42,.195,0,{rs:26}).cyl(.25,.25,.02,16758884,.02,.195,0,{rs:26}).cyl(.11,.11,.02,3808280,-.12,.212,0).box(.06,.04,.3,6108452,-.52,.21,0,{rad:.01}).box(.8,.08,.11,6108452,.5,.17,0,{rad:.02}).box(.26,.07,.19,3808280,1,.17,0,{rad:.03});for(let t of[-.03,0,.03])n.box(1.45,.01,.008,16774352,.22,.265,t,{rad:0,glow:.3});for(let t of[.93,1.05])for(let e of[-.12,.12])n.ball(.035,.035,.035,16769162,t,.2,e,{ws:6,hs:5})}},vase:{name:"Fancy vase",value:55,w:2.5,h:.8,build(n){n.lathe([[0,0],[.2,0],[.22,.05],[.3,.2],[.34,.36],[.28,.52],[.15,.64],[.13,.7],[.2,.8],[.17,.8],[.1,.7]],16777215,0,0,0,{gloss:.8,rs:32,paint:(t,e,i)=>{let s=Math.atan2(i,t);return e<.06||e>.12&&e<.17||e>.74?4154080:e>.24&&e<.5&&Math.sin(s*5)>.2?5996789:16777215}});for(let t=0;t<5;t++){let e=t*1.2566;n.ball(.07,.1,.02,4154080,Math.cos(e)*.34,.36,Math.sin(e)*.34,{r:[0,Math.PI/2-e,0],ws:8,hs:6})}}},trophy:{name:"Bowling trophy",value:70,w:3,h:.92,build(n){let t={gloss:1};n.box(.5,.2,.5,8012582,0,0,0).box(.3,.1,.02,16769162,0,.05,.255,{rad:0}).cyl(.06,.16,.2,16761375,0,.2,0,t).lathe([[0,.38],[.1,.4],[.24,.52],[.3,.72],[.31,.92],[.27,.92],[.24,.72],[0,.55]],16761375,0,0,0,{gloss:1});for(let e of[-1,1])n.torus(.14,.035,16761375,e*.33,.72,0,t);y_(n,0,.72,.27,.13,16777215)}},painting:{name:"Famous painting",value:90,w:3,h:.18,wide:1,build(n){n.box(1.15,.1,.9,15247391,0,0,0,{rad:.04,gloss:.7}).box(1,.06,.75,16764746,0,.07,0,{rad:.02,gloss:.5}).box(.86,.02,.6,3108751,0,.125,0,{rad:0}),n.ball(.26,.02,.16,3877450,0,.15,.2).ball(.17,.02,.2,10134197,0,.16,-.02).ball(.16,.02,.06,2761784,0,.175,-.05).ball(.09,.02,.07,16117732,0,.178,.08).ball(.03,.02,.02,1774896,0,.195,.05);for(let t of[-1,1])n.ball(.05,.02,.06,10134197,t*.13,.155,-.2).ball(.03,.02,.03,16777215,t*.07,.19,-.05,{glow:.5}).ball(.013,.02,.015,1774896,t*.065,.2,-.045)}},tv:{name:"Big TV",value:120,w:5,h:.84,wide:1,build(n){n.box(1.15,.78,.6,10115642,0,.06,0,{rad:.1}).box(.8,.6,.06,2761024,-.13,.15,.29,{rad:.05}).box(.72,.52,.06,5230847,-.13,.19,.3,{rad:.05,glow:.8,paint:(t,e)=>{let i=Math.floor((t+.6)/.13);return[16770140,6087167,7336074,16743104,16738908,7310591][(i%6+6)%6]}});for(let t=0;t<6;t++)n.box(.12,.5,.02,[16770140,6087167,7336074,16743104,16738908,7310591][t],-.43+t*.12,.2,.325,{rad:0,glow:.85});n.cyl(.065,.065,.06,16769162,.42,.62,.31,{c:1,r:[Math.PI/2,0,0]}).cyl(.065,.065,.06,16769162,.42,.45,.31,{c:1,r:[Math.PI/2,0,0]}).box(.16,.16,.03,6108452,.42,.16,.3,{rad:.01});for(let t of[-1,1])n.cyl(.014,.014,.42,14673909,t*.13,1,0,{c:1,r:[0,0,-t*.5],rs:6}).ball(.035,.035,.035,16735306,t*.23,1.18,0,{ws:8,hs:6}).box(.1,.06,.4,3810360,t*.4,0,0)}},cake:{name:"Birthday cake",value:30,w:1.5,h:.5,build(n){n.cyl(.5,.5,.04,15397114,0,0,0,{rs:28,gloss:.5}).cyl(.42,.42,.22,16239068,0,.04,0,{rs:28}).cyl(.29,.29,.18,16773596,0,.26,0,{rs:26}).torus(.41,.045,16777215,0,.26,0,{r:[Math.PI/2,0,0]}).torus(.28,.04,16743852,0,.44,0,{r:[Math.PI/2,0,0]});for(let t=0;t<5;t++){let e=t*1.2566;n.cyl(.022,.022,.15,t%2?7328767:16765788,Math.cos(e)*.17,.44,Math.sin(e)*.17,{rs:7}).ball(.025,.045,.025,16756783,Math.cos(e)*.17,.63,Math.sin(e)*.17,{glow:1,ws:7,hs:6})}for(let t=0;t<9;t++)n.ball(.05,.05,.05,15221567,Math.cos(t*.698)*.35,.3,Math.sin(t*.698)*.35,{ws:8,hs:6,gloss:.5})}},cactus:{name:"Cactus",value:25,w:1.5,h:.8,build(n){n.cyl(.27,.2,.3,14711375,0,0,0).cyl(.3,.3,.07,15766114,0,.26,0).cap(.17,.34,5226346,0,.62,0).cap(.075,.1,5226346,.27,.66,0).cap(.07,.1,5226346,.2,.57,0,{r:[0,0,Math.PI/2]}).cap(.065,.07,5226346,-.24,.56,0).cap(.06,.08,5226346,-.18,.49,0,{r:[0,0,Math.PI/2]}).ball(.09,.06,.09,16740270,0,.97,0);for(let t=0;t<16;t++){let e=t*2.4;n.ball(.015,.015,.03,16775120,Math.sin(e)*.17,.42+t*.026,Math.cos(e)*.17,{r:[0,e,0],ws:5,hs:4})}for(let t of[-1,1])n.ball(.025,.03,.015,1774896,t*.06,.66,.168,{ws:8,hs:6});n.torus(.035,.009,1774896,0,.61,.172,{arc:Math.PI,r:[0,0,Math.PI],ts:9})}},skate:{name:"Skateboard",value:40,w:1.5,h:.24,wide:1,build(n){n.box(1.15,.05,.36,3129256,0,.16,0,{rad:.024}).box(.2,.05,.34,3129256,.62,.2,0,{rad:.02,r:[0,0,.4]}).box(.2,.05,.34,3129256,-.62,.2,0,{rad:.02,r:[0,0,-.4]}).box(1,.02,.1,16765788,0,.205,.08,{rad:0}).box(1,.02,.06,16743787,0,.205,-.06,{rad:0});for(let t of[-.4,.4])for(let e of[-.15,.15])n.cyl(.08,.08,.08,16773596,t,.08,e,{c:1,r:[Math.PI/2,0,0],rs:14})}},piggy:{name:"Piggy bank",value:60,w:2,h:.6,build(n){let e={gloss:.5};n.ball(.36,.29,.28,16752576,0,.34,0,{...e,ws:22,hs:16}).cyl(.11,.12,.1,16746158,.37,.34,0,{c:1,r:[0,0,Math.PI/2]}).box(.16,.015,.04,8007504,0,.625,0,{rad:0}).cyl(.07,.07,.02,16764735,.02,.68,0,{c:1,r:[Math.PI/2,0,0],gloss:1}).torus(.05,.015,16746158,-.38,.4,0,{ts:12});for(let i of[-1,1]){n.ball(.025,.035,.025,1774896,.3,.44,i*.12,{ws:8,hs:6}).ball(.02,.025,.02,8007504,.43,.34,i*.04,{ws:6,hs:5}).add(new Ne(.07,.12,8),16746158,{p:[.16,.62,i*.15],r:[i*.4,0,-.2]});for(let s of[-.18,.18])n.cyl(.07,.06,.14,16746158,s,0,i*.14,{rs:10})}}},console:{name:"Game console",value:80,w:2,h:.4,build(n){n.box(.95,.22,.62,6970061,0,.03,0,{rad:.07}).box(.8,.06,.3,4865440,0,.22,-.1,{rad:.02}).box(.44,.17,.1,10463432,0,.25,-.1,{rad:.02}).box(.34,.1,.012,16770140,0,.28,-.045,{rad:0,glow:.4}).box(.08,.03,.03,8384672,-.34,.13,.31,{rad:0,glow:1}),n.box(.42,.08,.2,15659514,.12,.25,.2,{rad:.035,r:[0,.25,0]}).ball(.028,.02,.028,15221567,.23,.335,.16,{ws:7,hs:5}).ball(.028,.02,.028,5230847,.27,.335,.22,{ws:7,hs:5}).box(.1,.02,.03,2761784,.02,.325,.22,{rad:0,r:[0,.25,0]}).box(.03,.02,.1,2761784,.02,.326,.22,{rad:0,r:[0,.25,0]})}},toilet:{name:"GOLDEN TOILET",value:600,w:30,h:1.02,legendary:1,thud:1,build(n){let e={gloss:1.2};n.lathe([[0,0],[.34,0],[.36,.06],[.24,.14],[.22,.26],[.34,.42],[.42,.52],[.42,.58],[.3,.58],[.24,.46],[0,.4]],16758784,0,0,.12,{...e,rs:28}).ball(.27,.02,.27,8380671,0,.5,.12,{glow:.4}).torus(.36,.065,16767306,0,.6,.12,{...e,r:[Math.PI/2,0,0],ts:28}),n.box(.86,.56,.3,16758784,0,.42,-.36,{...e,rad:.1}).box(.94,.1,.38,16767306,0,.96,-.36,{...e,rad:.04}).cyl(.4,.4,.06,16767306,0,.84,-.15,{...e,r:[Math.PI/2-.12,0,0],c:1,rs:28}).cap(.03,.1,16777215,.3,.88,-.18,{r:[0,0,Math.PI/2],gloss:1}),n.ball(.07,.08,.05,16732029,0,.77,-.1,{gloss:1.5,ws:8,hs:5})}},crown:{name:"ROYAL CROWN",value:500,w:6,h:.62,legendary:1,alarm:1,build(n){let t={gloss:1.2};n.box(.8,.22,.8,11546453,0,.02,0,{rad:.11});for(let e of[-1,1])for(let i of[-1,1])n.ball(.06,.06,.06,16765788,e*.37,.13,i*.37,{...t,ws:8,hs:6});n.cyl(.3,.27,.15,16760346,0,.23,0,{...t,rs:28}).torus(.29,.035,16769162,0,.24,0,{...t,r:[Math.PI/2,0,0]}).ball(.24,.16,.24,9056192,0,.38,0);for(let e=0;e<8;e++){let i=e*Math.PI/4+Math.PI/2;n.add(new Ne(.08,.2,8),16760346,{p:[Math.cos(i)*.27,.46,Math.sin(i)*.27],...t}).ball(.042,.042,.042,[16732029,5230847][e%2],Math.cos(i)*.275,.57,Math.sin(i)*.275,{...t,ws:9,hs:7}).ball(.035,.035,.02,8384672,Math.cos(i)*.295,.31,Math.sin(i)*.295,{...t,r:[0,Math.PI/2-i,0],ws:7,hs:5})}}},disco:{name:"DISCO BALL",value:550,w:13,h:.92,legendary:1,music:1,build(n){n.cyl(.2,.28,.1,3814752,0,0,0).ball(.42,.42,.42,12570879,0,.5,0,{gloss:.8,ws:22,hs:14,paint:(t,e,i)=>{let s=Math.floor((Math.atan2(i,t)+3.15)*3.5),r=Math.floor(e*11);return[15331839,9417983,16752608,10483199,16777215,13084927][((s*7+r*5)%6+6)%6]}}).cyl(.05,.07,.08,16765788,0,.9,0,{gloss:1,rs:10})}},dino:{name:"DINO SKULL",value:750,w:34,h:.95,legendary:1,thud:1,wide:1,build(n){n.box(1,.12,.7,8012582,0,0,0,{rad:.04}).box(.3,.06,.02,16765788,0,.03,.355,{rad:0,gloss:1}).cyl(.05,.05,.2,4864576,-.15,.1,0,{rs:8}),n.ball(.33,.28,.27,15984328,-.2,.62,0).box(.72,.24,.36,15984328,.25,.5,0,{rad:.1}).box(.75,.12,.32,15062190,.2,.24,0,{rad:.05,r:[0,0,-.12]}).ball(.05,.05,.05,4864576,.55,.7,.1).ball(.05,.05,.05,4864576,.55,.7,-.1);for(let i of[-1,1]){n.ball(.1,.11,.05,4864576,-.08,.68,i*.22).ball(.04,.04,.02,16752442,-.07,.68,i*.262,{glow:.8,ws:8,hs:6}).ball(.07,.08,.05,4864576,.2,.66,i*.17);for(let s=0;s<6;s++)n.add(new Ne(.032,.12,6),16777215,{p:[.02+s*.105,.46,i*.15],r:[Math.PI,0,0]});for(let s=0;s<5;s++)n.add(new Ne(.028,.1,6),16777215,{p:[.08+s*.105,.38,i*.12]})}}}},Wi=Object.keys(Ye),rd=Wi.filter(n=>Ye[n].legendary),ad=Wi.filter(n=>!Ye[n].legendary),Nh={};function zh(n){let t=new dn(2),e;return Nh[n]?(t.add(new cn(.1,.1,.1),0),e=t.mesh(2),e.geometry=e.userData.outline.geometry=Nh[n],e):(Ye[n].build(t),e=t.mesh(2),Nh[n]=e.geometry,e)}var od=new wn,ld=new wn,Fh=new D,cd=new D(0,1,0),ii={k:330,up:.06,z:.4,s:.2,soft:.5,m:.5},Vo=class{constructor(){this.items=[],this.cap=10,this.reset()}reset(){this.items.length=0,this.bx=this.bz=null,this.vx=this.vz=0,this.stress=0,this.lean={x:0,z:0}}get weight(){let t=0;for(let e of this.items)t+=e.def.w;return t}get load(){return this.weight/this.cap}get height(){let t=0;for(let e of this.items)t+=e.def.h;return t}push(t){let e=this.items.length,i=e?this.items[e-1]:null;Object.assign(t,{x:i?i.x:this.bx,z:i?i.z:this.bz,vx:this.vx,vz:this.vz,y:0,yaw:(Math.random()-.5)*.5,fly:0}),this.items.push(t)}limit(t){return t===0?.7:.6}shove(t,e,i=1){this.items.forEach((s,r)=>{s.vx+=t*(1+r*.35)*i,s.vz+=e*(1+r*.35)*i})}update(t,e,i,s){this.bx===null&&(this.bx=e.x,this.bz=e.z,this.ox=e.ox,this.oz=e.oz);{let A=(e.ox-this.ox)*.82,M=(e.oz-this.oz)*.82;this.ox=e.ox,this.oz=e.oz,this.bx+=A,this.bz+=M;for(let P of this.items)P.x+=A,P.z+=M}let r=(e.x-this.bx)/t,a=(e.z-this.bz)/t;this.bx=e.x,this.bz=e.z;let o=1-Math.exp(-t*40);this.vx+=(r-this.vx)*o,this.vz+=(a-this.vz)*o;let l=this.load,c=1/(1+l*ii.soft),h=-1,u=0,d=e.x,f=e.z,m=this.vx,x=this.vz,g=0,p=0,w=e.y,E=Math.cos(i)*s,_=-Math.sin(i)*s;for(let A=0;A<this.items.length;A++){let M=this.items[A],P=ii.k*c/(1+A*ii.up),b=2*ii.z*Math.sqrt(P),y=d+g*ii.s+E,I=f+p*ii.s+_;M.vx+=((y-M.x)*P-(M.vx-m*(1-ii.m)-this.vx*ii.m)*b)*t,M.vz+=((I-M.z)*P-(M.vz-x*(1-ii.m)-this.vz*ii.m)*b)*t,M.x+=M.vx*t,M.z+=M.vz*t;let H=M.x-d,U=M.z-f,k=Math.hypot(H,U),Y=this.limit(A);if(k/Y>u&&(u=k/Y),k>Y&&M.fly>=1&&h<0&&(h=A),k>Y*1.02){let W=Y*1.02/k;H*=W,U*=W,M.x=d+H,M.z=f+U}if(M.y=w,g=H,p=U,M.fly<1){M.fly=Math.min(1,M.fly+t*3.4);let W=M.fly*M.fly*(3-2*M.fly);if(M.mesh.position.set(M.fx+(M.x-M.fx)*W,M.fy+(w-M.fy)*W+Math.sin(W*Math.PI)*.9,M.fz+(M.z-M.fz)*W),M.mesh.rotation.set(0,i+M.yaw+(1-W)*5,0),M.mesh.scale.setScalar(1),M.fly>=1){M.squash=1;for(let nt=0;nt<A;nt++)this.items[nt].squash=Math.max(this.items[nt].squash||0,.7)}}else{M.mesh.position.set(M.x,w,M.z),Fh.set(U*.95,0,-H*.95);let W=Fh.length();if(od.setFromAxisAngle(W>1e-5?Fh.divideScalar(W):cd,Math.min(W,.75)),ld.setFromAxisAngle(cd,i+M.yaw),M.mesh.quaternion.copy(od).multiply(ld),M.squash>0){M.squash=Math.max(0,M.squash-t*3);let nt=Math.sin(M.squash*9)*M.squash*.22;M.mesh.scale.set(1+nt,1-nt,1+nt)}else M.mesh.scale.setScalar(1)}w+=M.def.h*(1-Ht(k*.15,0,.1)),d=M.x,f=M.z,m=M.vx,x=M.vz}this.stress=u;let z=this.items[this.items.length-1];return this.lean.x=z?z.x-e.x:0,this.lean.z=z?z.z-e.z:0,this.topY=w,h}breakAt(t){return this.items.splice(t)}};var si=()=>new dn(2),ri=(n,t=0,e=0,i=0)=>{let s=new bn;return s.position.set(t,e,i),n.add(s),s},nn=(n,t,e=0,i=0,s=0)=>{let r=si();t(r);let a=r.mesh(1),o=ri(n,e,i,s);return o.add(a),o.mesh=a,o},wi=1774896,Kr=9147307,Go=7634070,ms=2893632,Wo=16183266,Xo=class{constructor(){let t=this.root=new bn,e=this.body=ri(t,0,.4,0);t.scale.setScalar(1.18),this.torso=nn(e,o=>{o.ball(.3,.34,.27,Kr,0,.14,0,{ws:28,hs:22,paint:(l,c,h)=>h>.1&&Math.abs(l)<.19-(c-.14)*.12?Wo:Kr}),o.torus(.215,.055,15221567,0,.4,.02,{r:[Math.PI/2-.15,0,0],ts:22}).add(new Ne(.12,.24,4),15221567,{p:[0,.29,.24],r:[Math.PI-.25,0,0],s:[1.2,1,.4]}),o.box(.5,.46,.26,4088790,0,.05,-.33,{rad:.11}).box(.36,.22,.12,5996784,0,.07,-.47,{rad:.05}).box(.54,.1,.3,2902440,0,.47,-.33,{rad:.045}).box(.08,.12,.05,16765788,0,.22,-.54,{rad:.02});for(let l of[-1,1])o.torus(.2,.035,2902440,l*.2,.2,-.03,{r:[0,Math.PI/2,0],ts:18});o.box(.62,.06,.4,12088388,0,.55,-.35,{rad:.03});for(let l of[-.2,0,.2])o.box(.1,.03,.4,9787183,l,.61,-.35,{rad:.01})}),this.head=nn(e,o=>{o.ball(.4,.35,.35,Kr,0,.3,.02,{ws:48,hs:36,paint:(l,c,h)=>{c-=.3;let u=Math.abs(l);if(h<.02)return u>.3&&c<.05?12173264:Kr;let d=Math.hypot((u-.16)/.17,(c-.015+(u-.16)*.35)/.105);return d<1?ms:u<.055&&c>-.02?c>.12?Go:ms:d<1.42&&c>-.02||c<-.03&&u<.3?Wo:u>.27&&c<.08?14014950:Kr}}),o.ball(.15,.11,.15,Wo,0,.2,.33).ball(.055,.042,.045,wi,0,.25,.475,{gloss:1}),o.torus(.06,.011,wi,.05,.185,.465,{arc:Math.PI*.8,r:[.1,.3,Math.PI*1.1],ts:10}).torus(.05,.011,wi,-.045,.19,.466,{arc:Math.PI*.7,r:[.1,-.3,Math.PI*1.15],ts:10});for(let l of[-1,1])o.ball(.13,.15,.06,Go,l*.27,.59,-.02,{r:[0,0,-l*.35]}).ball(.08,.095,.04,15906493,l*.27,.585,.025,{r:[0,0,-l*.35]}),o.add(new Ne(.07,.2,8),14014950,{p:[l*.39,.2,.02],r:[0,0,-l*2.1]}).add(new Ne(.06,.17,8),12173264,{p:[l*.37,.29,-.02],r:[0,0,-l*1.7]})},0,.34,.04),this.eyes=[-1,1].map(o=>{let l=ri(this.head,o*.155,.325,.335),c=si();c.ball(.085,.1,.05,16777215,0,0,0,{glow:.55,ws:16,hs:12});let h=c.mesh();h.castShadow=!1,l.add(h);let u=si();u.ball(.048,.06,.03,wi,0,0,0,{ws:14,hs:10}).ball(.018,.02,.012,16777215,.016,.024,.025,{glow:1,ws:8,hs:6});let d=u.mesh();return d.castShadow=!1,d.position.z=.037,l.add(d),l.rotation.y=o*.3,l.pupil=d,l}),this.brows=[-1,1].map(o=>{let l=ri(this.head,o*.16,.46,.35),c=si();c.cap(.018,.09,4867170,0,0,0,{r:[0,0,Math.PI/2]});let h=c.mesh();return h.castShadow=!1,l.add(h),l});let i=o=>nn(e,l=>l.cap(.07,.2,Go,0,-.12,0).ball(.085,.085,.095,ms,0,-.27,.02).ball(.03,.03,.05,ms,o*-.05,-.3,.08,{ws:8,hs:6}),o*.27,.3,.06);this.armL=i(-1),this.armR=i(1);let s=o=>nn(t,l=>l.cap(.09,.12,Go,0,-.08,0).ball(.105,.07,.16,ms,0,-.25,.06),o*.14,.33,0);this.legL=s(-1),this.legR=s(1),this.tail=[];let r=ri(e,0,.02,-.2);this.tailRoot=r;let a=[.11,.17,.22,.255,.26,.23,.15];for(let o=0;o<a.length;o++){let l=ri(r,0,o?.05:0,o?-.185:-.05),c=si(),h=a[o],u=o%2||o===6?ms:12831454;c.ball(h,h,.165,u,0,0,-.06,{ws:16,hs:12}),l.add(c.mesh(1)),this.tail.push(l),r=l}this.t=Math.random()*9,this.phase=0,this.blink=2,this.turnV=0,this.lastRy=0,this.dance=0,this.wide=0,this.packY=1.05}update(t,e){this.t+=t;let i=this.t,s=Ht(e.speed/1.2),r=e.run,a=this.body,o=s*(1-r),l=Math.sin(this.phase);this.phase+=t*(e.speed*te(2.9,2.75,r)+.001);let c=this.phase,h=Math.sin(c),u=Math.cos(c);this.step=s>.3&&Math.sign(l)!==Math.sign(h);let d=.4,f=0,m=0,x=0,g=0,p=0,w=[0,0,0],E=[0,0,0],_=.35,z=Math.sin(i*1.7)*.16,A=Math.min(e.load,1.8);if(e.mode==="dance"){let U=i*9.4,k=Math.abs(Math.sin(U));this.root.position.y=k*.22,d=.4-(1-k)*.05,m=Math.sin(U)*.2,p=-Math.sin(U)*.28,x=-.15,w=[0,0,-2.5+Math.sin(U*2)*.45],E=[0,0,2.5+Math.sin(U*2)*.45],this.legL.rotation.set(Math.max(0,Math.sin(U))*-.9,0,-.15),this.legR.rotation.set(Math.max(0,-Math.sin(U))*-.9,0,.15),this.legL.position.y=this.legR.position.y=.33,_=.9,z=Math.sin(U)*.5,this.spin=(this.spin||0)+t*(Math.sin(i*2.2)>.2?9:0),a.rotation.y=this.spin,this.legL.position.z=this.legR.position.z=0}else if(e.mode==="caught")this.root.position.y=0,d=.36,w=[-2.7,0,-.35],E=[-2.7,0,.35],x=-.2,p=Math.sin(i*22)*.03,a.rotation.y=0,this.legL.rotation.set(0,0,0),this.legR.rotation.set(0,0,0),_=-.5,z=Math.sin(i*20)*.06;else{this.root.position.y=0,a.rotation.y=0,this.spin=0;let U=te(.13,.1,r),k=te(.17,.27,r);this.legL.position.y=.33+Math.max(0,u)*U*s,this.legR.position.y=.33+Math.max(0,-u)*U*s,this.legL.position.z=h*k*s,this.legR.position.z=-h*k*s,this.legL.rotation.set(-Math.max(0,u)*te(.5,1,r)*s,0,0),this.legR.rotation.set(-Math.max(0,-u)*te(.5,1,r)*s,0,0),d=.4+Math.abs(u)*te(.055,.09,r)*s-o*.02-A*.03+(1-s)*Math.sin(i*2.4)*.008,f=o*.24+r*s*.34+A*.1,m=h*te(.07,.1,r)*s,x=-f*.7+(1-s)*Math.sin(i*1.1)*.04,g=(1-s)*Math.sin(i*.8)*Math.sin(i*.31)*.7+o*Math.sin(c*.25)*.3,p=-m*.7;let Y=Ht(A*1.4)*(1-r*.6),W=-1.25+Math.sin(c+.5)*.16*s,nt=.3;w=[te(W*o,-2.2-Math.sin(c*2)*.55,r*s),0,-te(.12+o*.1,.75,r*s)],E=[te((W-.05-Math.cos(c)*.16)*o,-2.2+Math.sin(c*2)*.55,r*s),0,te(.12+o*.1,.75,r*s)],Y>.3&&(w=[te(w[0],.75,Y*.7),0,te(w[2],-.5,Y*.7)],E=[te(E[0],.75,Y*.7),0,te(E[2],.5,Y*.7)]),_=te(.45+o*.25+Math.sin(c)*.08*s,.95,r*s),z+=h*.13*s}let M=1-Math.exp(-t*16),P=(U,k)=>{U.rotation.x+=(k[0]-U.rotation.x)*M,U.rotation.y+=(k[1]-U.rotation.y)*M,U.rotation.z+=(k[2]-U.rotation.z)*M};a.position.y+=(d-a.position.y)*M,a.rotation.x+=(f-a.rotation.x)*M,a.rotation.z+=(m-a.rotation.z)*M,P(this.head,[x,g,p]),P(this.armL,w),P(this.armR,E);let b=this.root.rotation.y-this.lastRy;b=Math.atan2(Math.sin(b),Math.cos(b)),this.lastRy=this.root.rotation.y,this.turnV=ye(this.turnV,Ht(b/Math.max(t,.001),-9,9),7,t);let y=z-this.turnV*.045;this.tail.forEach((U,k)=>{U.rotation.y=ye(U.rotation.y,y*(k?.62:1.3)+Math.sin(i*2.1-k*.5)*.05,10-k,t),U.rotation.x=ye(U.rotation.x,k===0?_*.5-.62:k<5?.1+_*.1:-.1,10-k,t)}),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3);let I=this.blink<0?.1:1,H=Math.max(e.panic,Ht((e.stress-.55)*2.2));this.wide=ye(this.wide,e.mode==="caught"?1:H,10,t),this.eyes.forEach((U,k)=>{let Y=k?1:-1;U.scale.set(1+this.wide*.22,e.mode==="dance"?.28:I*(.82+this.wide*.5),1),U.pupil.position.x=ye(U.pupil.position.x,Ht((e.lookX||0)*.03,-.03,.03)-Y*.012,8,t),U.pupil.position.y=ye(U.pupil.position.y,(e.lookY||0)*.025,8,t),U.pupil.scale.setScalar(1-this.wide*.35)}),this.brows.forEach((U,k)=>{let Y=k?1:-1;U.rotation.z=te(Y*.32,-Y*.45,this.wide),U.position.y=.465+this.wide*.06})}},qo=class{constructor(){let t=this.root=new bn,e=this.body=ri(t,0,.42,0),i=14721120,s=16774111,r=8014388;this.torso=nn(e,a=>{a.ball(.3,.28,.46,i,0,0,-.05,{ws:24,hs:18,paint:(o,l,c)=>l<-.08||c>.28?s:Math.hypot(o-.15,c+.2)<.17&&l>0?r:i}).torus(.2,.05,4099824,0,.13,.34,{r:[.5,0,0],ts:20}).ball(.06,.07,.03,16765788,0,-.06,.47,{gloss:1,ws:10,hs:8})}),this.head=nn(e,a=>{a.ball(.29,.26,.26,i,0,.1,.08,{ws:28,hs:20,paint:(o,l,c)=>Math.abs(o)<.055&&c>0?s:Math.hypot(o+.13,l-.16)<.11&&c>.1?r:i}).ball(.19,.14,.17,s,0,.02,.29).ball(.075,.055,.05,wi,0,.1,.455,{gloss:1}).ball(.08,.1,.06,s,-.1,-.03,.37).ball(.08,.1,.06,s,.1,-.03,.37);for(let o of[-1,1])a.ball(.035,.045,.025,wi,o*.125,.19,.305,{gloss:1,ws:10,hs:8})},0,.24,.42),this.jaw=nn(this.head,a=>a.ball(.12,.05,.12,s,0,0,.07).ball(.055,.02,.11,16743823,0,.035,.1),0,-.09,.26),this.ears=[-1,1].map(a=>nn(this.head,o=>o.ball(.07,.17,.1,r,0,-.13,0),a*.25,.25,.05)),this.legs=[[-.17,.24],[.17,.24],[-.17,-.32],[.17,-.32]].map(([a,o])=>nn(t,l=>l.cap(.075,.12,i,0,-.12,0).ball(.085,.06,.11,s,0,-.27,.03),a,.33,o)),this.tail=nn(e,a=>a.cap(.05,.2,i,0,.12,0).ball(.055,.055,.055,s,0,.25,0),0,.12,-.45),this.t=Math.random()*9,this.ph=0,this.barkT=0}bark(){this.barkT=.28}update(t,e){this.t+=t,this.ph+=t*e.speed*3.6,this.barkT=Math.max(0,this.barkT-t);let i=this.t,s=Ht(e.speed/1.5)*(1-e.sleep),r=e.sleep,a=1-Math.exp(-t*12),o=Math.sin(i*1.9)*.5+.5;this.body.position.y+=(te(.42+Math.abs(Math.sin(this.ph))*.07*s,.3,r)-this.body.position.y)*a,this.torso.scale.setScalar(1+r*o*.05),this.head.position.y=te(.24,.02,r),this.head.rotation.x+=(te(this.barkT>0?-.45:e.sniff?.5+Math.sin(i*14)*.05:0,.15,r)-this.head.rotation.x)*a*1.5,this.head.rotation.z+=(r*.35+(e.happy?Math.sin(i*7)*.25:0)-this.head.rotation.z)*a,this.jaw.rotation.x=this.barkT>0?.6:e.happy?.3:.08+(1-r)*s*.12,this.legs.forEach((l,c)=>{let h=Math.sin(this.ph+(c===1||c===2?Math.PI:0));l.rotation.x=te(h*.75*s,c<2?-1.45:1.45,r),l.position.y=te(.33,.16,r)}),this.ears.forEach((l,c)=>{l.rotation.z=(c?1:-1)*(.25+s*Math.abs(Math.sin(this.ph))*.5+(this.barkT>0?.6:0))}),this.tail.rotation.z=Math.sin(i*(e.happy?24:15))*.6*(1-r),this.tail.rotation.x=-.5-r*.9}},Yo=class{constructor(){let t=this.root=new bn,e=this.body=ri(t,0,.62,0),i=16761754,s=8368895,r=16054527,a=(c,h)=>Math.sin(h*34)>0?s:r;this.torso=nn(e,c=>{c.lathe([[0,-.12],[.32,-.12],[.47,.05],[.5,.25],[.43,.5],[.3,.74],[.17,.86],[0,.88]],s,0,0,0,{rs:30,paint:(h,u,d)=>d>.1&&Math.abs(h)<.035?16777215:r})});{let c=si();for(let[h,u]of[[0,.425],[.16,.493],[.32,.49],[.48,.437],[.63,.37]])c.cyl(u-.012,u+.004,.085,s,0,h-.04,0,{rs:30});for(let h of[.12,.3,.47])c.ball(.035,.035,.03,16765788,0,h,.5-Math.max(0,h-.2)*.28,{ws:8,hs:6});this.torso.add(c.mesh())}this.head=nn(e,c=>{c.ball(.3,.3,.28,i,0,.2,.02,{ws:24,hs:18}).ball(.085,.1,.1,16753277,0,.17,.3).ball(.07,.08,.05,i,-.3,.19,0).ball(.07,.08,.05,i,.3,.19,0).ball(.07,.05,.03,16752524,-.18,.11,.24).ball(.07,.05,.03,16752524,.18,.11,.24);for(let h of[-1,1])c.ball(.14,.065,.07,9062956,h*.1,.075,.285,{r:[0,0,h*-.35]}).ball(.05,.035,.04,9062956,h*.23,.035,.25,{r:[0,0,h*.5]});c.lathe([[.315,.3],[.325,.36],[.26,.5],[.14,.64]],8017624,0,0,0,{rs:22}).torus(.3,.055,16777215,0,.34,0,{r:[Math.PI/2,0,0],ts:22})},0,.84,.02),this.capTip=nn(this.head,c=>c.add(new Ne(.15,.42,14),8017624,{p:[0,.17,0]}).ball(.09,.09,.09,16777215,0,.4,0),0,.6,0),this.capTip.rotation.z=-1,this.eyes=[-1,1].map(c=>{let h=ri(this.head,c*.11,.26,.265),u=si();u.ball(.06,.07,.03,16777215,0,0,0,{glow:.5}).ball(.03,.038,.02,wi,0,0,.025,{ws:10,hs:8});let d=u.mesh();return d.castShadow=!1,h.add(d),h}),this.lids=[-1,1].map(c=>{let h=si();h.torus(.05,.013,wi,c*.11,.27,.285,{arc:Math.PI,r:[0,0,Math.PI],ts:10});let u=h.mesh();return u.castShadow=!1,this.head.add(u),u}),this.brows=[-1,1].map(c=>{let h=ri(this.head,c*.12,.355,.285),u=si();return u.cap(.026,.1,9062956,0,0,0,{r:[0,0,Math.PI/2]}),h.add(u.mesh()),h});let o=c=>nn(e,h=>h.cap(.105,.3,s,0,-.18,0,{paint:a}).ball(.095,.1,.095,i,0,-.42,0),c*.4,.62,0);this.armL=o(-1),this.armR=o(1),this.torch=nn(this.armR,c=>c.cyl(.055,.055,.3,3814752,0,-.46,.18,{c:1,r:[Math.PI/2,0,0]}).cyl(.1,.06,.12,16765788,0,-.46,.38,{c:1,r:[Math.PI/2,0,0]}).cyl(.085,.085,.02,16775119,0,-.46,.45,{c:1,r:[Math.PI/2,0,0],glow:1}));let l=c=>nn(t,h=>{h.cap(.13,.26,s,0,-.2,0,{paint:a}).ball(.16,.11,.23,16752576,0,-.45,.07).ball(.03,.03,.02,wi,0,-.41,.285,{ws:6,hs:5});for(let u of[-1,1])h.ball(.035,.1,.03,16752576,u*.06,-.32,.12,{r:[-.4,0,-u*.25],ws:8,hs:6})},c*.19,.56,0);this.legL=l(-1),this.legR=l(1);{let c=si();c.box(1.3,.34,1.9,16748410,0,0,0,{rad:.16}).box(1.32,.36,.3,16777215,0,0,-.85,{rad:.13}),this.blanket=c.mesh(),this.blanket.visible=!1}this.t=Math.random()*9,this.ph=0}update(t,e){this.t+=t,this.ph+=t*e.speed*2.5;let i=this.t,s=e.sleep,r=Ht(e.speed/1.4)*(1-s),a=Math.sin(this.ph),o=1-Math.exp(-t*11),l=e.angry,c=Ht((e.speed-2.6)/1.4);this.body.position.y=.62+Math.abs(Math.cos(this.ph))*.07*r,this.body.rotation.z=a*.07*r,this.body.rotation.x+=(c*.22-this.body.rotation.x)*o,this.torso.scale.set(1+s*Math.sin(i*1.6)*.035,1,1+s*Math.sin(i*1.6)*.05);let h=s>.5&&!e.lie;this.legL.rotation.x=h?-1.4:a*.75*r,this.legR.rotation.x=h?-1.4:-a*.75*r,this.legL.position.y=this.legR.position.y=.56;let u=this.armR.rotation,d=this.armL.rotation,f=e.caught?-2.3:te(-1.25+Math.sin(this.ph)*.06,h?-.5:-.1,s),m=e.caught?.2:te(te(-a*.6*r,-1.9+Math.sin(i*16)*.3,c),h?-.5:-.1,s);u.x+=(f-u.x)*o,d.x+=(m-d.x)*o,u.z+=((s?.15:.12)-u.z)*o,d.z+=(-(s?.15:.2+c*.4)-d.z)*o,this.torch.visible=s<.5,this.head.rotation.y+=((e.look||0)-this.head.rotation.y)*o,this.head.rotation.x=h?.28:0,this.head.rotation.z=h?.25+Math.sin(i*1.6)*.05:Math.sin(this.ph)*.05*r,this.capTip.rotation.z=-1+Math.sin(i*1.6)*.12*s+Math.sin(this.ph*2)*.22*r;let x=s<.5;this.eyes.forEach(g=>{g.visible=x,g.scale.setScalar(1+l*.18)}),this.lids.forEach(g=>{g.visible=!x}),this.brows.forEach((g,p)=>{g.rotation.z=(p?1:-1)*te(-.12,.5,l)})}};var $o=260,Zo=class{constructor(t){this.p=[];let e=this.g=new Ce;this.pos=new Float32Array($o*3),this.col=new Float32Array($o*4),this.siz=new Float32Array($o*2),e.setAttribute("position",new pe(this.pos,3)),e.setAttribute("c",new pe(this.col,4)),e.setAttribute("s",new pe(this.siz,2)),this.mat=new Be({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 c; attribute vec2 s; varying vec4 v; varying float k; uniform float h; void main(){ v=c; k=s.y; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=s.x*h*1.6/-p.z; }",fragmentShader:`varying vec4 v; varying float k; void main(){ vec2 u=gl_PointCoord*2.-1.; float r=length(u); float a; if(k<.5) a=1.-smoothstep(.75,1.,r); else { vec2 q=abs(u); a=smoothstep(.09,.0,q.x*q.y)*(1.-smoothstep(.5,1.,r)); a=max(a,1.-smoothstep(.1,.45,r)); } if(a*v.a<.01) discard; gl_FragColor=vec4(v.rgb,v.a*a); 
      #include <colorspace_fragment>
    }`});let i=new uo(e,this.mat);i.frustumCulled=!1,i.renderOrder=5,t.add(i),this.words=[],this.cache={},this.rings=[];for(let r=0;r<14;r++){let a=new oo(new Ur({transparent:!0,depthTest:!1,depthWrite:!1}));a.visible=!1,a.renderOrder=10,t.add(a),this.words.push({s:a,t:1,d:1})}let s=new sr(.93,1,48).rotateX(-Math.PI/2);for(let r=0;r<8;r++){let a=new _e(s,new ti({transparent:!0,depthWrite:!1,color:16777215}));a.visible=!1,a.renderOrder=4,t.add(a),this.rings.push({m:a,t:1,R:1})}this._c=new Bt}add(t){this.p.length>=$o&&this.p.shift(),this.p.push({vx:0,vy:0,vz:0,g:0,t:0,d:.6,s:.15,k:0,a:1,drag:2,grow:0,...t})}puff(t,e,i,s=5,r=.16,a=14210288){for(let o=0;o<s;o++){let l=at(6.28),c=at(.4,1.6);this.add({x:t,y:e,z:i,vx:Math.cos(l)*c,vy:at(.2,1),vz:Math.sin(l)*c,s:r*at(.6,1.3),d:at(.35,.7),c:a,a:.55,grow:.5})}}sparkle(t,e,i,s=8,r=16769658,a=2.2){for(let o=0;o<s;o++){let l=at(6.28);this.add({x:t,y:e,z:i,vx:Math.cos(l)*at(a),vy:at(.5,a),vz:Math.sin(l)*at(a),g:2.5,s:at(.12,.28),d:at(.4,.9),c:r,k:1})}}confetti(t,e,i){let s=[16765788,16743787,7328767,8384672,16752856];for(let r=0;r<46;r++){let a=at(6.28),o=at(1,4.5);this.add({x:t,y:e,z:i,vx:Math.cos(a)*o,vy:at(4,9),vz:Math.sin(a)*o,g:9,s:at(.07,.15),d:at(1,2),c:s[r%5],drag:1})}}word(t,e,i,s,r={}){let a=t+(r.c||""),o=this.cache[a];if(!o){let c=document.createElement("canvas"),h=c.getContext("2d"),u="64px 'Lilita One', sans-serif";h.font=u;let d=Math.ceil(h.measureText(t).width)+36;c.width=d,c.height=92,h.font=u,h.textBaseline="middle",h.textAlign="center",h.lineJoin="round",h.lineWidth=15,h.strokeStyle="#1b1530",h.strokeText(t,d/2,48),h.fillStyle=r.c||"#fff",h.fillText(t,d/2,48),o=new Hi(c),o.colorSpace=tn,o.userData={r:d/92},this.cache[a]=o}let l=this.words.reduce((c,h)=>h.t/h.d>c.t/c.d?h:c);Object.assign(l,{t:0,d:r.d||1,x:e,y:i,z:s,size:r.s||.62,up:r.up??.8,r:o.userData.r,dx:r.dx||0}),l.s.material.map=o,l.s.material.needsUpdate=!0,l.s.visible=!0,l.s.material.rotation=r.rot??at(-.14,.14)}ring(t,e,i,s=16777215){let r=this.rings.reduce((a,o)=>o.t>a.t?o:a);r.t=0,r.R=i,r.m.visible=!0,r.m.position.set(t,.05,e),r.m.material.color.set(s)}update(t,e){this.mat.uniforms.h.value=e;let i=0;for(let s=this.p.length-1;s>=0;s--){let r=this.p[s];if(r.t+=t,r.t>r.d){this.p.splice(s,1);continue}let a=Math.exp(-r.drag*t);r.vx*=a,r.vz*=a,r.vy=(r.vy-r.g*t)*(r.g?1:a),r.x+=r.vx*t,r.y=Math.max(.04,r.y+r.vy*t),r.z+=r.vz*t}for(let s of this.p){let r=s.t/s.d;this.pos.set([s.x,s.y,s.z],i*3),this._c.set(s.c),this.col.set([this._c.r,this._c.g,this._c.b,s.a*(1-r*r)],i*4),this.siz[i*2]=s.s*(1+s.grow*r*2)*(s.k?Math.sin(Math.min(1,r*1.2+.15)*3.1):1),this.siz[i*2+1]=s.k,i++}this.g.setDrawRange(0,i);for(let s of["position","c","s"])this.g.attributes[s].needsUpdate=!0;for(let s of this.words){if(!s.s.visible)continue;s.t+=t;let r=s.t/s.d;if(r>=1){s.s.visible=!1;continue}let a=r<.15?r/.15*1.25:1.25-Math.min(1,(r-.15)/.12)*.25,o=s.size*a;s.s.scale.set(o*s.r,o,1),s.s.position.set(s.x+s.dx*r,s.y+s.up*r,s.z),s.s.material.opacity=1-Math.max(0,(r-.65)/.35)}for(let s of this.rings){if(!s.m.visible)continue;if(s.t+=t*1.7,s.t>=1){s.m.visible=!1;continue}let r=s.R*(1-Math.pow(1-s.t,2));s.m.scale.set(r,1,r),s.m.material.opacity=(1-s.t)*.4}}};var Jo=class{constructor(t,e){this.keys=new Set,this.x=this.z=0,this.run=!1,this.grabQ=0,this.touch=matchMedia("(pointer:coarse) and (hover:none)").matches,this.ptr=null,this.onFirst=null,this.toGround=e,this.used=!1;let i=()=>{this.onFirst&&this.onFirst()};addEventListener("keydown",r=>{r.ctrlKey||r.metaKey||(i(),/^(Arrow|Space)/.test(r.code)&&r.preventDefault(),!r.repeat&&(this.keys.add(r.code),/^(Space|KeyE|Enter)$/.test(r.code)&&(this.grabQ=.18),this.touch&&this.setTouch(!1)))}),addEventListener("keyup",r=>{this.keys.delete(r.code),r.key==="Shift"&&(this.keys.delete("ShiftLeft"),this.keys.delete("ShiftRight"))}),addEventListener("blur",()=>{this.keys.clear(),this.ptr=null,this.drawStick()}),t.addEventListener("pointerdown",r=>{if(i(),r.button===2){this.grabQ=.18;return}if(this.ptr)return;let a=r.pointerType==="touch"||r.pointerType==="pen";this.setTouch(a),this.ptr={id:r.pointerId,t:a,x0:r.clientX,y0:r.clientY,x:r.clientX,y:r.clientY,at:performance.now(),moved:0},this.drawStick()}),addEventListener("pointermove",r=>{let a=this.ptr;if(!(!a||a.id!==r.pointerId)&&(a.moved+=Math.hypot(r.clientX-a.x,r.clientY-a.y),a.x=r.clientX,a.y=r.clientY,a.t)){let o=this.R(),l=Math.hypot(a.x-a.x0,a.y-a.y0);if(l>o*1.25){let c=1-o*1.25/l;a.x0+=(a.x-a.x0)*c,a.y0+=(a.y-a.y0)*c}this.drawStick()}});let s=r=>{let a=this.ptr;!a||a.id!==r.pointerId||(!a.t&&performance.now()-a.at<190&&a.moved<8&&(this.grabQ=.18),this.ptr=null,this.drawStick())};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("contextmenu",r=>r.preventDefault()),this.stick=document.getElementById("stick"),this.knob=document.getElementById("knob"),this.setTouch(this.touch)}R(){return Ht(innerHeight*.15,42,90)}setTouch(t){this.touch=t,document.body.classList.toggle("touch",t)}drawStick(){let t=this.ptr,e=t&&t.t;if(this.stick.style.display=e?"block":"none",e){let i=this.R();this.stick.style.transform=`translate(${t.x0}px,${t.y0}px)`,this.stick.style.setProperty("--r",i+"px");let s=t.x-t.x0,r=t.y-t.y0,a=Math.hypot(s,r),o=a>i?i/a:1;this.knob.style.transform=`translate(${s*o}px,${r*o}px)`,this.stick.classList.toggle("hot",a>i*.78)}}update(t,e,i){this.grabQ=Math.max(0,this.grabQ-t);let s=this.keys,r=(...c)=>c.some(h=>s.has(h)),a=0,o=0,l=0;if(this.run=!1,r("KeyA","ArrowLeft")&&a--,r("KeyD","ArrowRight")&&a++,r("KeyW","ArrowUp")&&o--,r("KeyS","ArrowDown")&&o++,a||o){let c=Math.hypot(a,o);a/=c,o/=c,l=1,this.run=r("ShiftLeft","ShiftRight")}else if(this.ptr){let c=this.ptr;if(c.t){let h=this.R(),u=c.x-c.x0,d=c.y-c.y0,f=Math.hypot(u,d);f>h*.16&&(a=u/f,o=d/f,l=Ht((f/h-.1)/.5),this.run=f>h*.78)}else if(performance.now()-c.at>120){let h=this.toGround(c.x,c.y),u=h.x-e,d=h.z-i,f=Math.hypot(u,d);f>.3&&(a=u/f,o=d/f,l=Ht(f/.8),this.run=f>3.6)}}this.x=a*l,this.z=o*l,l>.2&&(this.used=!0)}};var ee=null,Xi,Ze,hn,jr,jo,Ko=!1,$e=0,Oh=0,ud=0,ur=0,fd=!1,gs=null,Bh=!1,Yi=()=>ee.currentTime,At={get muted(){return Ko},unlock(){if(!ee){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ee=new n;let t=ee.createDynamicsCompressor();t.threshold.value=-14,t.connect(ee.destination),Xi=ee.createGain(),Xi.gain.value=Ko?0:.8,Xi.connect(t),Ze=ee.createGain(),Ze.gain.value=.9,Ze.connect(Xi),hn=ee.createGain(),hn.gain.value=.42,hn.connect(Xi),jo=ee.createBuffer(1,ee.sampleRate*2,ee.sampleRate);let e=jo.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let i=ee.createBuffer(2,ee.sampleRate*.9,ee.sampleRate);for(let r=0;r<2;r++){let a=i.getChannelData(r);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/a.length,3.2)}let s=ee.createConvolver();s.buffer=i,jr=ee.createGain(),jr.gain.value=.16,jr.connect(s),s.connect(Xi),Ze.connect(jr),hn.connect(jr),$e=Yi()+.1,setInterval(b_,60),Bh&&this.rain(!0)}ee.state!=="running"&&ee.resume().catch(()=>{})},mute(n){Ko=n,ee&&Xi.gain.setTargetAtTime(n?0:.8,Yi(),.03)},hidden(n){ee&&(n?ee.suspend():ee.resume().catch(()=>{}))},duck(n){ee&&hn.gain.setTargetAtTime(n?.15:.42,Yi(),.1)},mood(n,t,e){ud=n,ur=t,fd=e},rain(n){if(!ee){Bh=n;return}if(Bh=n,n&&!gs){let t=ee.createBufferSource(),e=ee.createBiquadFilter();gs=ee.createGain(),t.buffer=jo,t.loop=!0,e.type="bandpass",e.frequency.value=1400,e.Q.value=.4,gs.gain.value=0,t.connect(e),e.connect(gs),gs.connect(Xi),t.start()}gs&&gs.gain.setTargetAtTime(n?.09:0,Yi(),.5)},play(n,t=1,e=1){ee&&ee.state==="running"&&!Ko&&t>.02&&hd[n]&&hd[n](Yi(),t,e)}};function Xt(n,t,e,i,s,r="sine",a=Ze,o=.005){let l=ee.createOscillator(),c=ee.createGain();return l.type=r,l.frequency.setValueAtTime(t,n),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e),n+i),c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(s,n+o),c.gain.exponentialRampToValueAtTime(8e-4,n+i),l.connect(c),c.connect(a),l.start(n),l.stop(n+i+.02),[l,c]}function ve(n,t,e,i,s,r=1,a=s,o=Ze,l=.004){let c=ee.createBufferSource(),h=ee.createBiquadFilter(),u=ee.createGain();c.buffer=jo,h.type=i,h.Q.value=r,h.frequency.setValueAtTime(s,n),a!==s&&h.frequency.exponentialRampToValueAtTime(a,n+t),u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(e,n+l),u.gain.exponentialRampToValueAtTime(8e-4,n+t),c.connect(h),h.connect(u),u.connect(o),c.start(n,Math.random()),c.stop(n+t+.02)}var qi=(n,t)=>n+Math.random()*(t-n);function sn(n,t,e,i,s,r,a,o=r,l=a){let c=ee.createOscillator(),h=ee.createGain();c.type="sawtooth",c.frequency.setValueAtTime(t,n),c.frequency.linearRampToValueAtTime(e,n+i),h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(s,n+.04),h.gain.setValueAtTime(s,n+i*.7),h.gain.linearRampToValueAtTime(1e-4,n+i);for(let[u,d]of[[r,o],[a,l]]){let f=ee.createBiquadFilter();f.type="bandpass",f.Q.value=6,f.frequency.setValueAtTime(u,n),f.frequency.linearRampToValueAtTime(d,n+i),c.connect(f),f.connect(h)}h.connect(Ze),c.start(n),c.stop(n+i+.02)}var hd={tip:(n,t)=>{ve(n,.05,.1*t,"lowpass",700),Xt(n,170,90,.05,.06*t)},run:(n,t)=>{ve(n,.07,.32*t,"lowpass",1100),Xt(n,150,60,.09,.32*t)},creak:(n,t)=>{for(let e=0;e<15;e++){let i=n+e*.026+qi(0,.008),s=330+Math.sin(e/14*3)*260;Xt(i,s,s*1.1,.035,.13*t,"sawtooth"),ve(i,.02,.14*t,"bandpass",s*3,5)}},bump:(n,t)=>{Xt(n,130,45,.2,.75*t),ve(n,.1,.4*t,"lowpass",800),Xt(n+.02,420,380,.12,.14*t,"triangle")},clatter:(n,t,e)=>{for(let i=0;i<9;i++){let s=n+Math.pow(i/9,1.4)*.75+qi(0,.02),r=t*(1-i/11);Xt(s,qi(500,1900)*e,qi(400,1500)*e,qi(.08,.25),.16*r,"triangle"),Xt(s,qi(2100,4200)*e,qi(2100,4200)*e,.1,.05*r),ve(s,.04,.3*r,"bandpass",qi(900,3200),2)}Xt(n,110,50,.22,.55*t)},clang:(n,t)=>{for(let e of[311,466,742,1109,1567])Xt(n,e,e*.995,1.3,.12*t,"triangle");ve(n,.05,.4*t,"highpass",1500)},grab:(n,t,e)=>{Xt(n,380*e,720*e,.09,.25*t,"triangle"),Xt(n+.09,760*e,1140*e,.13,.22*t,"triangle"),ve(n,.12,.1*t,"highpass",2500)},land:(n,t,e)=>{Xt(n,300*e,170*e,.09,.3*t,"triangle"),ve(n,.04,.16*t,"lowpass",1500)},squeak:(n,t)=>{Xt(n,750,1500,.09,.22*t,"square"),Xt(n+.1,1450,800,.12,.18*t,"square")},bark:(n,t)=>{for(let e of[0,.19])sn(n+e,330,170,.13,1.1*t,650,1300,380,900),ve(n+e,.09,.3*t,"bandpass",900,1.5)},yip:(n,t)=>{sn(n,480,720,.13,.8*t,900,1900),sn(n+.16,520,800,.15,.8*t,900,1900)},whine:(n,t)=>sn(n,420,620,.4,.5*t,700,1500),snore:(n,t)=>{ve(n,.95,.5*t,"bandpass",170,3,330,Ze,.5);for(let e=0;e<15;e++)Xt(n+.1+e*.052,74,66,.05,.3*t*Math.sin(e/14*3.1),"sawtooth");ve(n+1.25,.8,.16*t,"bandpass",1300,5,600,Ze,.2),Xt(n+1.3,720,480,.55,.035*t,"sine",Ze,.15)},dogsnore:(n,t)=>{ve(n,.5,.4*t,"bandpass",420,4,620,Ze,.25),ve(n+.75,.45,.18*t,"bandpass",900,5,500,Ze,.12)},huh:(n,t)=>sn(n,125,235,.42,1.6*t,620,1100,700,1500),hey:(n,t)=>{sn(n,215,300,.16,1.9*t,480,1900),sn(n+.15,300,170,.36,1.9*t,500,2e3,350,2300)},hmph:(n,t)=>{sn(n,135,100,.24,1.3*t,380,900),sn(n+.32,110,85,.4,1.1*t,330,800)},alert:(n,t)=>{for(let e of[523,622,880])Xt(n,e,e,.42,.13*t,"sawtooth");Xt(n,98,98,.5,.35*t,"triangle")},coin:(n,t,e)=>{Xt(n,988*e,988*e,.07,.15*t,"square"),Xt(n+.06,1319*e,1319*e,.22,.13*t,"square")},buy:(n,t)=>{[523,659,784,1047].forEach((e,i)=>Xt(n+i*.06,e,e,.22,.2*t,"triangle")),ve(n+.2,.35,.1*t,"highpass",5e3)},no:(n,t)=>{Xt(n,200,150,.14,.22*t,"square")},tap:(n,t)=>Xt(n,520,700,.06,.2*t,"triangle"),win:(n,t)=>{[[0,523],[.12,659],[.24,784],[.36,1047],[.56,880],[.68,1047],[.84,1319]].forEach(([e,i])=>{Xt(n+e,i,i,.3,.2*t,"square"),Xt(n+e,i/2,i/2,.3,.24*t,"triangle")});for(let e of[262,330,392])Xt(n+.84,e,e,.9,.14*t,"triangle")},lose:(n,t)=>{[[0,311,311],[.32,294,294],[.64,277,277],[.96,262,233]].forEach(([e,i,s],r)=>{let a=r===3?1.1:.3;for(let o of[1,2.003]){let l=Xt(n+e,i*o/1,s*o,a,.13*t/o,"sawtooth",Ze,.03)[0];if(r===3){let c=ee.createOscillator(),h=ee.createGain();c.frequency.value=6,h.gain.value=9,c.connect(h),h.connect(l.frequency),c.start(n+e),c.stop(n+e+a)}}})},rooster:(n,t)=>{sn(n,420,620,.16,1.2*t,900,1700),sn(n+.2,560,700,.18,1.2*t,1e3,1900),sn(n+.42,720,860,.5,1.4*t,1100,2100,900,1700),sn(n+.92,820,480,.4,1.1*t,1e3,1800,600,1300)},thunder:(n,t)=>{ve(n,.12,.9*t,"highpass",900,.7,2500),ve(n+.03,2.6,1.5*t,"lowpass",420,.8,70,Ze,.06),Xt(n,70,28,1.8,.9*t),ve(n+.5,1.6,.7*t,"lowpass",200,1,60,Ze,.3)},smoke:(n,t)=>{Xt(n,260,60,.16,.6*t),ve(n,.9,.7*t,"lowpass",2600,.8,300,Ze,.02)},cough:(n,t)=>{for(let e of[0,.22,.5])sn(n+e,190,120,.12,1.3*t,550,1100),ve(n+e,.1,.35*t,"bandpass",1200,1.2)},nom:(n,t)=>{for(let e=0;e<4;e++)ve(n+e*.17,.07,.5*t,"bandpass",1500,2,600),Xt(n+e*.17,190,120,.06,.3*t,"triangle")},alarm:(n,t)=>{for(let e=0;e<6;e++)Xt(n+e*.26,880,880,.12,.2*t,"square"),Xt(n+e*.26+.13,660,660,.12,.2*t,"square")},disco:(n,t,e)=>{Xt(n,120,45,.12,.6*t),Xt(n,523*e,523*e,.1,.14*t,"square"),Xt(n+.12,784*e,784*e,.1,.12*t,"square"),ve(n+.24,.05,.2*t,"highpass",7e3)},oink:(n,t)=>{sn(n,210,330,.1,1.2*t,700,1500),sn(n+.13,260,180,.16,1.2*t,600,1300)},star:(n,t)=>[784,988,1319].forEach((e,i)=>Xt(n+i*.08,e,e,.25,.18*t,"triangle")),whoosh:(n,t)=>ve(n,.3,.22*t,"bandpass",500,1.2,2200,Ze,.12)},ai=n=>55*Math.pow(2,n/12),v_=[[0,,,3,,,5,,6,,5,,3,,,,],[0,,,3,,,5,,10,,9,,6,,5,,],[5,,,8,,,10,,11,,10,,8,,,,],[7,,6,,5,,3,,0,,,,-2,,-1,,]],M_=[[,,,,24,,27,,,30,,29,,,,,],[,,,,,,,,27,,24,,,22,,,],[,,,,29,,32,,,35,,34,,,,,],[31,,,30,,,29,,,27,,,24,,,,]];function kh(n,t,e,i=hn){Xt(n,t,t,.28,e,"triangle",i),Xt(n,t*2,t*2,.1,e*.35,"square",i),ve(n,.015,e*.4,"highpass",1800,1,1800,i)}function b_(){if(ee.state==="running")for($e<Yi()-.3&&($e=Yi()+.05);$e<Yi()+.16;){let n=Ht(ud),t=Oh%16,e=(Oh>>4)%4,i=60/(92+n*34+ur*34)/4;if(fd){let s=v_[e][t];s!==void 0&&kh($e,ai(s)*1,.5),ur&&t%2===0&&kh($e,ai((s??0)+(t%4?12:0)),.32);let r=M_[e][t];if(r!==void 0&&!ur&&(Xt($e,ai(r),ai(r),.16,.1,"square",hn),Xt($e,ai(r)*2,ai(r)*2,.1,.05,"sine",hn)),t%8===4&&ve($e,.05,.13,"bandpass",1900,3,1900,hn),n>.2&&t%2===0&&ve($e,.03,.05+n*.08,"highpass",7e3,1,7e3,hn),n>.4&&t%4===0&&Xt($e,95,45,.13,.3+n*.3,"sine",hn),n>.55){let a=ai(24+[0,3,6,3][t%4]+(e>1?1:0));Xt($e,a,a,i*.9,.035+n*.045,"sawtooth",hn)}ur&&(t%8===4&&ve($e,.12,.4,"bandpass",1500,.8,1500,hn),t%2&&ve($e,.02,.12,"highpass",8e3,1,8e3,hn))}else if(t%4===0){let s=[[0,7,15],[5,8,12],[3,7,10],[-2,5,10]][e];if(kh($e,ai(t===0?s[0]:s[t/4%3]+12),.3),t%8===4)for(let r of s)Xt($e,ai(r+24),ai(r+24),.16,.06,"triangle",hn)}$e+=i*(t%2?.88:1.12),Oh++}}var dd="raccoon-save-1",Hh=null,Vh=!1,pd=[],gn={async init(){},loadingDone(){},gameplayStart(){},gameplayStop(){},happy(){},load(){try{return JSON.parse(localStorage.getItem(dd))||Hh}catch{return Hh}},save(n){Hh=n;try{localStorage.setItem(dd,JSON.stringify(n))}catch{}},onMute(n){pd.push(n)},setMute(n){pd.forEach(t=>t(n))},async breakAd(){Vh||(Vh=!0,Vh=!1)}};var md="Raccoon Overload",re={sneak:2.25,run:5,dogAt:35,ownerAt:71,sunrise:150,warnAt:30,greed:.1,want:3,owner:{walk:2.25,hurry:3.1,chase:4.35,view:6.8,half:.5},dog:{walk:2.7,chase:4.45,view:6.3},maxStars:5,starPay:.1,star:{dogAt:-2.4,ownerAt:-4,chase:.13,view:.34,walk:.1,spot:.15,ears:.13},smokeTime:3.4,treatTime:11},Gh={pack:{name:"Backpack",text:"Carry more, wobble less",icon:"pack",cost:[60,150,320,600,1e3]},paws:{name:"Soft paws",text:"Make less noise",icon:"paw",cost:[50,130,280,520,900]},legs:{name:"Fast legs",text:"Sneak and run faster",icon:"legs",cost:[50,130,280,520,900]}},fr={smoke:{name:"Smoke bomb",text:"Nobody can see you",icon:"smoke",cost:60,max:3,key:"Q"},treat:{name:"Dog treat",text:"Keeps the dog busy",icon:"treat",cost:40,max:3,key:"F"}},Wh=n=>({cap:10+n.pack*5,quiet:1-n.paws*.1,speed:1+n.legs*.07});var oi={beanie:{name:"Burglar beanie",cost:100,build(n){n.ball(.3,.26,.29,3095439,0,0,0).torus(.285,.06,4872912,0,0,0,{r:[Math.PI/2,0,0]}).ball(.09,.09,.09,16765788,0,.28,0)}},party:{name:"Party hat",cost:150,build(n){n.add(new Ne(.2,.5,20,8),16740270,{p:[0,.22,0],paint:(t,e)=>Math.sin(e*34)>.1?16769628:16740270}).ball(.08,.08,.08,7332095,0,.49,0)}},chef:{name:"Chef hat",cost:250,build(n){n.cyl(.23,.21,.24,16777215,0,-.02,0);for(let t=0;t<6;t++)n.ball(.15,.14,.15,16777215,Math.cos(t*1.047)*.16,.3,Math.sin(t*1.047)*.16);n.ball(.2,.17,.2,16777215,0,.36,0)}},cowboy:{name:"Cowboy hat",cost:400,build(n){n.cyl(.5,.5,.04,11102266,0,0,0,{s:[1,1,.82],rs:28}).torus(.47,.045,12154949,0,.04,0,{r:[Math.PI/2,0,0],s:[1,.82,1]}).cyl(.17,.25,.28,11102266,0,.02,0).ball(.18,.07,.18,9918767,0,.3,0).cyl(.256,.262,.07,3810360,0,.03,0).ball(.05,.05,.03,16765788,0,.07,.26,{gloss:1})}},tophat:{name:"Top hat",cost:600,build(n){n.cyl(.4,.4,.04,2761792,0,0,0,{rs:28,gloss:.3}).cyl(.27,.23,.46,2761792,0,.02,0,{rs:26,gloss:.3}).cyl(.243,.24,.1,15221567,0,.05,0,{rs:26})}},pirate:{name:"Pirate hat",cost:800,build(n){n.ball(.27,.24,.25,2761792,0,.04,0).ball(.46,.23,.07,2761792,0,.14,.17,{r:[-.2,0,0],ws:22}).ball(.46,.23,.07,2761792,0,.14,-.17,{r:[.2,0,0],ws:22}).ball(.09,.085,.03,16777215,0,.17,.24).box(.07,.05,.03,16777215,0,.06,.235,{rad:.01});for(let t of[-1,1])n.ball(.022,.026,.015,2761792,t*.034,.175,.268,{ws:7,hs:5}).ball(.05,.05,.05,16765788,t*.45,.15,0,{gloss:1})}},wizard:{name:"Wizard hat",cost:1200,build(n){n.cyl(.46,.46,.04,5914576,0,0,0,{rs:28}).cyl(.15,.27,.32,5914576,0,.02,0).cyl(.07,.15,.22,7033056,.03,.32,-.01,{r:[0,0,-.2]}).add(new Ne(.08,.22,14),8020206,{p:[.13,.57,-.01],r:[0,0,-.7]}).cyl(.273,.28,.06,16765788,0,.03,0);for(let t=0;t<6;t++)n.ball(.03,.03,.03,16769628,Math.cos(t*1.9)*(.26-t*.015),.1+t*.05,Math.sin(t*1.9)*(.26-t*.015),{glow:1,ws:7,hs:5})}},crown:{name:"King of thieves",cost:2e3,build(n){let t={gloss:1.2};n.cyl(.27,.24,.15,16760346,0,0,0,{...t,rs:26});for(let e=0;e<7;e++){let i=e*Math.PI*2/7+Math.PI/2;n.add(new Ne(.085,.22,8),16760346,{p:[Math.cos(i)*.235,.23,Math.sin(i)*.235],...t}).ball(.04,.04,.04,[16732029,5230847,8384672][e%3],Math.cos(i)*.24,.35,Math.sin(i)*.24,t).ball(.035,.035,.025,[5230847,16732029][e%2],Math.cos(i)*.262,.075,Math.sin(i)*.262,t)}n.ball(.2,.1,.2,12728922,0,.12,0)}}};function gd(n){let t=new dn(2);return oi[n].build(t),t.mesh(1)}var Qo=[{id:"esc2",text:"Escape 2 times",n:2,coins:40,add:n=>n.win},{id:"pile3",text:"Escape with 3 things at once",n:1,coins:60,add:n=>n.win&&n.n>=3},{id:"quiet",text:"Escape with 3 things while the dog sleeps",n:1,coins:80,add:n=>n.win&&n.n>=3&&!n.dogWoke},{id:"want",text:"Bring home a wanted item",n:1,coins:80,add:n=>n.win&&n.wanted},{id:"pile5",text:"Escape with 5 things at once",n:1,coins:120,add:n=>n.win&&n.n>=5},{id:"awake",text:"Escape while the owner is awake",n:1,coins:120,add:n=>n.win&&n.ownWoke},{id:"tip",text:"Escape with 4 things without running",n:1,coins:150,add:n=>n.win&&n.n>=4&&!n.ran},{id:"star2",text:"Reach 2 danger stars",n:1,coins:150,add:n=>n.stars>=2},{id:"fast",text:"Escape with 3 things in 40 seconds",n:1,coins:180,add:n=>n.win&&n.n>=3&&n.t<40},{id:"coll8",text:"Have 8 kinds of loot in your collection",n:8,coins:200,set:n=>Object.keys(n.seen).length},{id:"val500",text:"Get 500 coins in one night",n:1,coins:200,add:n=>n.win&&n.value>=500},{id:"leg",text:"Steal a legendary item",n:1,coins:300,add:n=>n.win&&n.legend},{id:"esc15",text:"Escape 15 times",n:15,coins:250,add:n=>n.win},{id:"pile7",text:"Escape with 7 things at once",n:1,coins:350,add:n=>n.win&&n.n>=7},{id:"star5",text:"Reach 5 danger stars",n:1,coins:500,add:n=>n.stars>=5},{id:"val1500",text:"Get 1500 coins in one night",n:1,coins:500,add:n=>n.win&&n.value>=1500},{id:"legq",text:"Steal a legendary while the owner sleeps",n:1,coins:600,add:n=>n.win&&n.legend&&!n.ownWoke},{id:"all",text:"Fill your whole collection",n:19,coins:1500,set:n=>Object.keys(n.seen).length}],Xh=n=>Qo.filter(t=>!n.goalsDone[t.id]).slice(0,3);function xd(n,t){let e=[];for(let i of Xh(t)){let s=i.set?i.set(t):(t.goals[i.id]||0)+(i.add(n)?1:0);t.goals[i.id]=Math.min(s,i.n),s>=i.n&&(t.goalsDone[i.id]=1,t.coins+=i.coins,e.push(i))}return e}var S_=`<svg class="face" viewBox="0 0 240 170"><g stroke="#1b1530" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
<path d="M42 66C22 40 24 14 40 9c16-4 38 10 46 26z" fill="#747c96"/><path d="M198 66c20-26 18-52 2-57-16-4-38 10-46 26z" fill="#747c96"/>
<path d="M46 50c-9-14-8-24-3-27 7-3 20 5 26 14z" fill="#f2a9b6" stroke="none"/><path d="M194 50c9-14 8-24 3-27-7-3-20 5-26 14z" fill="#f2a9b6" stroke="none"/>
<path d="M120 22c46 0 82 24 88 66l16 17-18 3 8 17-19-2c-14 22-42 34-75 34s-61-12-75-34l-19 2 8-17-18-3 16-17C38 46 74 22 120 22z" fill="#98a1ba"/></g>
<path d="M120 26c10 0 14 3 14 3l-6 47h-16l-6-47s4-3 14-3z" fill="#6d7590"/>
<path d="M37 98c6-26 28-40 50-38 14 1 23 9 26 20l7 26-50 18c-18-2-30-12-33-26zM203 98c-6-26-28-40-50-38-14 1-23 9-26 20l-7 26 50 18c18-2 30-12 33-26z" fill="#fff6e6"/>
<path d="M42 100c6-20 26-30 45-27 14 2 22 12 25 24l3 13-33 16c-20 2-37-8-40-26zM198 100c-6-20-26-30-45-27-14 2-22 12-25 24l-3 13 33 16c20 2 37-8 40-26z" fill="#2c2740"/>
<ellipse cx="120" cy="128" rx="37" ry="27" fill="#fff6e6"/>
<g><circle cx="85" cy="97" r="19" fill="#fff"/><circle cx="155" cy="97" r="19" fill="#fff"/><circle cx="92" cy="100" r="11" fill="#1b1530"/><circle cx="162" cy="100" r="11" fill="#1b1530"/><circle cx="96" cy="95" r="4" fill="#fff"/><circle cx="166" cy="95" r="4" fill="#fff"/><path d="M62 88c8-13 34-14 44 1l-3-20-36 1zM178 88c-8-13-34-14-44 1l3-20 36 1z" fill="#2c2740"/></g>
<path d="M107 112c4-6 22-6 26 0 2 6-7 14-13 14s-15-8-13-14z" fill="#1b1530"/><ellipse cx="116" cy="114" rx="4" ry="2.500" fill="#fff"/>
<path d="M120 126v7M99 134c5 10 17 10 21 0 5 11 21 9 26-5" fill="none" stroke="#1b1530" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 139l5 8 5-9z" fill="#fff" stroke="#1b1530" stroke-width="3" stroke-linejoin="round"/></svg>`,_d='<svg class="paw" viewBox="0 0 60 50"><path d="M6 44C2 24 12 8 30 8s28 16 24 36c-2 5-10 5-12 0-2 6-10 6-12 0-2 6-10 6-12 0-2 5-10 5-12 0z" fill="#2c2740" stroke="#1b1530" stroke-width="5" stroke-linejoin="round"/><path d="M18 22c6-6 18-6 24 0" stroke="#5a5378" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',yd=(n,t,e)=>["s","f"].map(i=>`<span class="${i}">`+w_(n,t,e)+"</span>").join(""),w_=(n,t,e)=>[...n].map((i,s)=>`<b style="--c:${t[s%t.length]};--r:${e[s%e.length][0]}deg;--y:${e[s%e.length][1]}em;--d:${s*.09}s">${i}</b>`).join(""),qh=`<div class="logo">${S_}<div class="l1">${_d}${yd("RACCOON",["#fff6e6"],[[-5,.05],[-2,0],[1,-.03],[-1,-.04],[2,-.03],[3,0],[6,.05]])}${_d}</div><div class="l2">${yd("OVERLOAD",["#ffd35c","#ff7d5c","#6fd6ff","#8df0a4","#ff9fd0","#ffd35c","#ff7d5c","#6fd6ff"],[[-7,.05],[6,-.04],[-4,.04],[7,0],[-6,-.05],[4,.05],[-5,-.02],[9,.06]])}</div></div>`,vd=`.logo{position:relative;display:inline-block;text-align:center;font:400 1em/1 'Lilita One',sans-serif;letter-spacing:0;filter:drop-shadow(0 .09em 0 rgba(12,8,36,.55))}
.logo .face{display:block;width:2.15em;height:1.52em;margin:0 auto -.42em;transform-origin:50% 100%;animation:peek 4.5s infinite}
.logo .l1,.logo .l2{position:relative;display:flex;justify-content:center;white-space:nowrap}.logo span.s{position:absolute;inset:0}.logo span.f{position:relative}.logo .s b{-webkit-text-stroke:.19em #1b1530;text-shadow:0 .055em 0 #1b1530;color:#1b1530}.logo .l1{font-size:1em}.logo .l2{font-size:1.02em;margin-top:-.1em}
.logo b{font-weight:400;display:inline-block;color:var(--c);transform:translateY(var(--y)) rotate(var(--r));margin:0 .012em;animation:sway 2.6s calc(var(--d)*-3) infinite ease-in-out}
.logo .paw{position:absolute;width:.5em;height:.42em;top:-.13em;z-index:2;left:22%}.logo .paw:last-child{left:auto;right:22%}
@keyframes sway{50%{transform:translateY(calc(var(--y) - .03em)) rotate(calc(var(--r)*-.35))}}@keyframes peek{0%,60%,100%{transform:none}70%{transform:translateY(.12em) rotate(-2deg)}85%{transform:translateY(-.03em) rotate(3deg)}}`;var Md="data:image/webp;base64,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";var bd="data:image/webp;base64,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";var _t=n=>document.getElementById(n),Ae={dog:'<svg viewBox="0 0 48 48"><path d="M8 14c-5 2-6 14-2 18 3 2 6-1 7-5zM40 14c5 2 6 14 2 18-3 2-6-1-7-5z" fill="#7a4a34"/><ellipse cx="24" cy="24" rx="15" ry="16" fill="#e0a060"/><ellipse cx="24" cy="31" rx="10" ry="8" fill="#fff3df"/><ellipse cx="24" cy="27" rx="4" ry="3" fill="#1b1530"/><path d="M24 30v3m0 0c-2 2-4 2-5 0m5 0c2 2 4 2 5 0" stroke="#1b1530" stroke-width="1.8" fill="none" stroke-linecap="round"/><g class="open"><circle cx="17.500" cy="20" r="2.600" fill="#1b1530"/><circle cx="30.500" cy="20" r="2.600" fill="#1b1530"/></g><g class="shut" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"><path d="M15 20c1 2 4 2 5 0M28 20c1 2 4 2 5 0"/></g></svg>',owner:'<svg viewBox="0 0 48 48"><path d="M10 18C12 6 26 2 38 8c4 2 6 7 5 11-3-3-5-4-7-3z" fill="#7a56d8"/><circle cx="42" cy="20" r="4" fill="#fff"/><circle cx="24" cy="27" r="14" fill="#ffc39a"/><rect x="8" y="14" width="30" height="6" rx="3" fill="#cdbcff"/><circle cx="24" cy="29" r="4" fill="#ffa27d"/><path d="M24 33c-4-3-9 0-11 4 4 1 8 1 11-1 3 2 7 2 11 1-2-4-7-7-11-4z" fill="#8a4a2c"/><g class="open"><circle cx="18" cy="25" r="2.300" fill="#1b1530"/><circle cx="30" cy="25" r="2.300" fill="#1b1530"/></g><g class="shut" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"><path d="M15.500 25c1 2 4 2 5 0M27.500 25c1 2 4 2 5 0"/></g></svg>',coin:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#e8961a"/><circle cx="24" cy="22.500" r="18.500" fill="#ffcf3f"/><circle cx="24" cy="22.500" r="13" fill="#ffb81f"/><g fill="#fff0b0"><ellipse cx="24" cy="27" rx="6" ry="4.600"/><circle cx="16.500" cy="22" r="2.500"/><circle cx="21.500" cy="17.500" r="2.500"/><circle cx="27" cy="17.500" r="2.500"/><circle cx="31.500" cy="22" r="2.500"/></g></svg>',pack:'<svg viewBox="0 0 48 48"><path d="M16 12c0-10 16-10 16 0" stroke="#2c49a8" stroke-width="4" fill="none"/><rect x="9" y="10" width="30" height="33" rx="10" fill="#4f78ee"/><path d="M9 21c0-14 30-14 30 0v3H9z" fill="#2c49a8"/><rect x="15" y="28" width="18" height="11" rx="4" fill="#86a6ff"/><rect x="21" y="20" width="6" height="8" rx="2" fill="#ffd35c"/></svg>',paw:'<svg viewBox="0 0 48 48"><g fill="#8f7bff"><ellipse cx="24" cy="32" rx="12" ry="10"/><ellipse cx="9" cy="22" rx="5" ry="6.500"/><ellipse cx="18.500" cy="12.500" rx="5" ry="7"/><ellipse cx="29.500" cy="12.500" rx="5" ry="7"/><ellipse cx="39" cy="22" rx="5" ry="6.500"/></g><ellipse cx="24" cy="33" rx="7" ry="5.500" fill="#d9d0ff"/></svg>',legs:'<svg viewBox="0 0 48 48"><path d="M14 12h13l3 12 11 5c4 2 4 9 0 9H15c-3 0-4-2-4-5z" fill="#ff7d4f"/><path d="M11 33h33c0 3-1 6-4 6H15c-3 0-4-3-4-6z" fill="#fff"/><path d="M27 19l5-1M28 24l5-2" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><path d="M2 16h7M1 23h8M4 30h5" stroke="#ffd35c" stroke-width="3" stroke-linecap="round"/></svg>',smoke:'<svg viewBox="0 0 48 48"><path d="M30 12c2-6 8-7 11-4" stroke="#8a5a2a" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M41 3l1.500 3.500L46 8l-3.500 1.500L41 13l-1.500-3.500L36 8l3.500-1.500z" fill="#ffb02f"/><circle cx="21" cy="28" r="16" fill="#3a3163"/><rect x="24" y="9" width="10" height="9" rx="2.500" transform="rotate(35 29 13)" fill="#5a4f8c"/><path d="M11 25c1-5 4-8 9-9" stroke="#a99be8" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>',treat:'<svg viewBox="0 0 48 48"><path d="M13 17c-7-4-3-13 4-10 4 2 4 6 3 9l12 12c3-1 7-1 9 3 3 7-6 11-10 4-4 7-13 3-10-4 1-2 1-3 0-4l-7-7c-1-1-1-2-1-3z" transform="rotate(4 24 24)" fill="#e8a45c" stroke="#a5642a" stroke-width="2.500" stroke-linejoin="round"/></svg>',hat:'<svg viewBox="0 0 48 48"><ellipse cx="24" cy="38" rx="21" ry="5.500" fill="#2a2440"/><path d="M12 37L10 11c0-6 28-6 28 0l-2 26c-5 3-19 3-24 0z" fill="#3d3560"/><path d="M11.500 29l.6 7c5 3 18.500 3 23.800 0l.6-7c-6 3-19 3-25 0z" fill="#e8433f"/></svg>',book:'<svg viewBox="0 0 48 48"><path d="M15 8h18v13c0 7-4 11-9 11s-9-4-9-11z" fill="#ffc21f"/><path d="M15 12H7c0 8 3 12 9 12M33 12h8c0 8-3 12-9 12" stroke="#ffc21f" stroke-width="4" fill="none"/><rect x="21" y="31" width="6" height="7" fill="#e8961a"/><rect x="13" y="37" width="22" height="6" rx="2" fill="#7a4326"/><path d="M24 12l2 4 4.500.6-3.300 3 .8 4.400-4-2.100-4 2.100.8-4.400-3.300-3L22 16z" fill="#fff"/></svg>',goal:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#ff6a4a"/><circle cx="24" cy="24" r="13" fill="#fff"/><circle cx="24" cy="24" r="7.500" fill="#ff6a4a"/><path d="M24 24L41 7" stroke="#1b1530" stroke-width="3.500" stroke-linecap="round"/><path d="M36 4v8h8l-4 5-8-1v-8z" fill="#ffd35c"/></svg>',star:'<svg viewBox="0 0 48 48"><path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z" fill="currentColor" stroke="#1b1530" stroke-width="3" stroke-linejoin="round"/></svg>',pause:'<svg viewBox="0 0 48 48"><rect x="12" y="9" width="9" height="30" rx="3" fill="#fff"/><rect x="27" y="9" width="9" height="30" rx="3" fill="#fff"/></svg>',home:'<svg viewBox="0 0 48 48"><path d="M12 16h24l-3 26H15z" fill="#a9b6dc"/><path d="M19 21l1 16M24 21v16M29 21l-1 16" stroke="#6f7a9c" stroke-width="2.500" stroke-linecap="round"/><rect x="8" y="10" width="32" height="7" rx="3.500" fill="#d3dcf7"/><rect x="19" y="5" width="10" height="6" rx="3" fill="#a9b6dc"/></svg>',on:'<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 17c4 4 4 10 0 14M38 12c7 7 7 17 0 24" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>',off:'<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 19l10 10M43 19L33 29" stroke="#ff9f8a" stroke-width="4" stroke-linecap="round"/></svg>'},tl=n=>`<i class="th" style="background-image:url(${bd});background-size:${Wi.length*100}% 100%;background-position:${Wi.indexOf(n)/(Wi.length-1)*100}% 0"></i>`,el=Object.keys(oi),A_=n=>`<i class="th" style="background-image:url(${Md});background-size:${el.length*100}% 100%;background-position:${el.indexOf(n)/(el.length-1)*100}% 0"></i>`,Yh=n=>Array.from({length:re.maxStars},(t,e)=>`<i class="${e<n?"f":""}">${Ae.star}</i>`).join(""),Ei=n=>`<kbd>${n}</kbd>`,nl=class{constructor(t){this.save=t,this.on={},this.c={},document.title=md;let e=document.createElement("style");e.textContent=vd,document.head.append(e),_t("load").innerHTML=qh,_t("mlogo").innerHTML=qh,_t("dogI").innerHTML=Ae.dog,_t("ownI").innerHTML=Ae.owner,_t("home").innerHTML=Ae.home+"<b></b>",_t("mute").innerHTML=t.mute?Ae.off:Ae.on,_t("pauseB").innerHTML=Ae.pause,_t("pauseB").addEventListener("click",()=>{_t("pauseB").blur(),this.on.pause(!0)}),_t("resume").addEventListener("click",()=>this.on.pause(!1)),_t("quit").addEventListener("click",()=>this.on.menu()),_t("tomenu").addEventListener("click",()=>{this.open&&(this.open=!1,this.on.sound("tap",1),this.on.menu())}),_t("play").addEventListener("click",()=>this.play());for(let[s,r,a]of[["hats","hat","Hats"],["coll","book","Collection"],["goals","goal","Goals"]]){let o=document.createElement("button");o.id="b"+s,o.innerHTML=Ae[r]+`<span>${a}</span>`,o.addEventListener("click",()=>{this.on.sound("tap",1),this.sheet(s)}),_t("mrow").append(o)}_t("close").addEventListener("click",()=>{this.on.sound("tap",1),this.sheet(null)});for(let[s,r]of Object.entries(fr)){let a=document.createElement("button");a.id="g"+s,a.tabIndex=-1,a.innerHTML=`${Ae[r.icon]}<b></b><kbd>${r.key}</kbd>`,a.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this.on.gadget(s)}),_t("gads").append(a)}let i=(s,r)=>s.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),r()});i(_t("grab"),()=>this.on.grab()),i(_t("bubble"),()=>this.on.grab()),_t("mute").addEventListener("click",()=>{_t("mute").innerHTML=this.on.mute()?Ae.off:Ae.on,_t("mute").blur()}),_t("again").addEventListener("click",()=>this.again()),addEventListener("keydown",s=>{if(this.inMenu&&!s.repeat&&/^(Space|Enter)$/.test(s.code)&&!this.sh){s.preventDefault(),this.play();return}this.open&&!s.repeat&&/^(Space|Enter)$/.test(s.code)&&performance.now()-this.openAt>700&&(s.preventDefault(),this.again())})}play(){this.inMenu&&(this.inMenu=!1,this.sheet(null),_t("menu").classList.add("hide"),document.body.classList.remove("menu"),this.on.play())}menu(t){this.inMenu=!0,document.body.classList.remove("end"),document.body.classList.add("menu"),_t("menu").classList.remove("hide"),_t("intro").classList.remove("on"),_t("say").classList.remove("on"),this.menuInfo()}menuInfo(){let t=this.save;_t("mcoins").innerHTML=Ae.coin+`<b>${t.coins}</b>`,_t("mstars").innerHTML=`${Yh(t.stars)}<span>${t.stars?`Danger level ${t.stars}. Loot is worth ${Math.round(t.stars*re.starPay*100)}% more!`:"Escape to raise the danger and the loot value"}</span>`,_t("mbest").textContent=t.best?`Best night: ${t.best}`:""}pause(t){_t("paused").classList.toggle("hide",!t)}gadgets(t){for(let e of Object.keys(fr)){let i=_t("g"+e);i.querySelector("b").textContent=t.gad[e],i.classList.toggle("none",!t.gad[e])}}sheet(t){if(this.sh=t,_t("sheet").classList.toggle("hide",!t),_t("sheet").className=t?"k-"+t:"hide",!t)return;let e=this.save,i=_t("sbody"),s=Object.keys(e.seen).length;if(_t("stitle").textContent={hats:"Hats",coll:`Collection ${s}/${Wi.length}`,goals:"Goals"}[t],t==="hats"&&(i.innerHTML=el.map(r=>`<button class="hat ${e.hat===r?"on":""} ${e.hats[r]||e.coins>=oi[r].cost?"":"poor"}" data-h="${r}">${A_(r)}<span>${oi[r].name}</span><em>${e.hat===r?"Wearing":e.hats[r]?"Wear":Ae.coin+oi[r].cost}</em></button>`).join(""),i.querySelectorAll(".hat").forEach(r=>r.addEventListener("click",()=>{this.on.hat(r.dataset.h)?(this.menuInfo(),this.sheet("hats")):(r.classList.remove("nope"),r.offsetWidth,r.classList.add("nope"))}))),t==="coll"&&(i.innerHTML=Wi.map(r=>`<div class="col ${e.seen[r]?"":"no"} ${Ye[r].legendary?"leg":""}">${tl(r)}<span>${e.seen[r]?Ye[r].name:"???"}</span></div>`).join("")),t==="goals"){let r=Xh(e),a=Qo.filter(o=>e.goalsDone[o.id]).length;i.innerHTML=r.map(o=>{let l=o.set?Math.min(o.set(e),o.n):e.goals[o.id]||0;return`<div class="goal"><div><span>${o.text}</span><div class="bar"><i style="width:${l/o.n*100}%"></i></div></div><small>${l}/${o.n}</small><em>${Ae.coin}${o.coins}</em></div>`}).join("")+`<p>${r.length?`${a} of ${Qo.length} goals done`:"All goals done. You are a legend!"}</p>`}}again(){this.open&&(this.open=!1,this.on.sound("tap",1),this.on.again())}set(t,e,i,s){this.c[t+e]!==i&&(this.c[t+e]=i,s(_t(t),i))}text(t,e){this.set(t,"t",e,(i,s)=>{i.textContent=s})}show(t,e){this.set(t,"s",e,(i,s)=>i.classList.toggle("hide",!s))}cls(t,e,i){this.set(t,e,i,(s,r)=>s.classList.toggle(e,r))}say(t,e=2){_t("say").textContent=t,_t("say").classList.add("on"),clearTimeout(this.sayT),this.sayT=setTimeout(()=>_t("say").classList.remove("on"),e*1e3)}bumpNoise(t){let e=_t("meter");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}wake(t){this.say(t==="dog"?"The dog is awake!":"The owner is coming!",1.8)}sleep(){this.say("Back to sleep. Phew!",1.8)}round(t){document.body.classList.remove("end"),_t("dogI").style.left=t.c.dogAt+"%",_t("ownI").style.left=t.c.ownerAt+"%",this.gadgets(this.save),_t("gads").classList.toggle("hide",t.first),_t("stars").innerHTML=t.stars?Yh(t.stars):"",_t("want").classList.toggle("hide",!t.want),t.want&&(_t("want").innerHTML=`${tl(t.want)}<b>x${re.want}</b>`);let e={storm:["Stormy night","Thunder hides your noise!"],dark:["Power cut","Dark house, 25% more coins!"],calm:[t.want?"Tonight":"",""]}[t.night],i=_t("intro");clearTimeout(this.inT),t.want?(i.innerHTML=`<h2>${e[0]}</h2>${e[1]?`<p>${e[1]}</p>`:""}<div>${tl(t.want)}<span>WANTED: ${Ye[t.want].name}<br><small>Worth ${re.want} times more</small></span></div>`,i.classList.add("on"),this.inT=setTimeout(()=>i.classList.remove("on"),3600)):i.classList.remove("on"),this.pile(0,0,0),_t("say").classList.remove("on")}pile(t,e,i,s){if(this.text("val",t),_t("mult").textContent=e>1?`x${(1+re.greed*(e-1)).toFixed(1)}`:"",_t("pile").classList.toggle("hide",!e),s){let r=_t("pile");r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop")}}end(t){document.body.classList.add("end"),this.say(t==="win"?"Clean getaway!":"Busted!",2.2)}frame(t){let e=Math.round(t.noise*2)/2;this.set("fill","w",e,(f,m)=>{f.style.transform=`scaleX(${m/100})`,f.style.setProperty("--h",Math.round(130-m*1.3))}),this.cls("dogI","awake",t.dog!=="sleep"),this.cls("ownI","awake",t.owner!=="sleep"),this.cls("meter","mad",t.owner==="chase"),this.set("moon","l",Math.round(t.left*100),(f,m)=>{f.style.setProperty("--p",1-m/100)}),this.cls("clock","late",t.left<.19),this.cls("pile","wob",t.stress>.68);let i=t.near;if(this.show("bubble",!!i),i){let f=i.l.def,m=t.S.want===i.l.type;this.set("bubble","c",i.l.type+t.touch+m,x=>{x.innerHTML=`${t.touch?"":Ei("SPACE")}<span>${f.name}</span><em>${Ae.coin}${f.value*(m?re.want:1)}</em>`,x.classList.toggle("leg",!!f.legendary||m)}),_t("bubble").style.transform=`translate(${i.p.x|0}px,${i.p.y|0}px) translate(-50%,-100%)`}this.cls("grab","ready",!!i),this.cls("meter","thun",t.thunder),this.cls("vig","hid",t.hid>0),this.cls("gsmoke","use",t.owner==="chase"||t.owner==="shock"),this.cls("gtreat","use",t.dog==="chase");let s=t.home,r=innerWidth,a=innerHeight,o=a*.13,l=s&&(s.off||s.x<o*.5||s.x>r-o*.5||s.y>a-o*.3||s.y<0);if(this.show("home",!!l),l){let f=Ht(s.x,o,r-o*3),m=Ht(s.y,o*1.5,a-o*(this.c.hinth?1.6:.75)),x=Math.atan2(s.y-m,s.x-f);_t("home").style.transform=`translate(${f|0}px,${m|0}px) translate(-50%,-50%)`,_t("home").lastElementChild.style.transform=`rotate(${x}rad) translateX(2.1rem)`}let c=t.S,h="";c.mode==="play"&&(c.tut===0?h=t.touch?'<i class="thumb"></i><span>Drag to sneak</span>':`<div class="wasd">${Ei("W")}${Ei("A")}${Ei("S")}${Ei("D")}</div><span>or hold the mouse to sneak</span>`:c.tut===1?h="<span>Follow the arrow. Pizza time!</span>":c.tut===2?h=t.touch?"<span>Tap GRAB</span>":`${Ei("SPACE")}<span>to grab it</span>`:c.tut===3&&(c.tutT=(c.tutT||0)+1/60,h=c.tutT<5?"<span>Take it to the trash cans, or grab one more?</span>":c.tutT<10?t.touch?"<span>Drag further to run. Running is LOUD!</span>":`${Ei("SHIFT")}<span>to run. Running is LOUD!</span>`:""));let u=this.save,d=(f,m,x)=>{h||!m||u.tips[f]>=200||(u.tips[f]=(u.tips[f]||0)+1,h=x)};c.mode==="play"&&!c.first&&(d("smoke",t.owner==="chase"&&u.gad.smoke,`${t.touch?Ae.smoke:Ei("Q")}<span>Smoke bomb! He can't see you</span>`),d("treat",t.dog==="chase"&&u.gad.treat,`${t.touch?Ae.treat:Ei("F")}<span>Throw a treat to the dog</span>`),d("thunder",t.thunder,"<span>Thunder! Nobody hears you. RUN!</span>")),this.set("hint","h",h,(f,m)=>{m&&(f.innerHTML=m),f.classList.toggle("hide",!m)})}results(t){let e=t.mode==="win",i=_t("panel");this.open=!0,this.openAt=performance.now(),_t("res").classList.remove("hide"),_t("res").classList.toggle("lost",!e),_t("title").textContent=e?t.record?"New record!":"You got away!":"Busted!";let s=a=>Ye[a].value*(a===t.want?re.want:1);if(_t("haul").innerHTML=t.got.map((a,o)=>`<div class="it ${a===t.want?"w":""}" style="animation-delay:${.15+o*.09}s">${tl(a)}<b>${s(a)}</b></div>`).join("")||"<p>Empty paws. Even the pizza got away.</p>",_t("sum").innerHTML=e?`<small>${[t.got.length>1?`x${(1+re.greed*(t.got.length-1)).toFixed(1)} big pile`:"",t.stars?`x${(1+re.starPay*t.stars).toFixed(1)} danger`:"",t.night==="dark"?"x1.25 dark":""].filter(Boolean).join(" &nbsp; ")}</small><strong>${Ae.coin}+<span id="cnt">0</span></strong>`:t.lost?`<strong class="bad">${Ae.coin}${t.lost} lost</strong>`:"",e){t.got.forEach((c,h)=>setTimeout(()=>this.on.sound("coin",.7,1+h*.06),150+h*90));let a=performance.now(),o=500+t.got.length*110,l=()=>{let c=Ht((performance.now()-a)/o),h=_t("cnt");h&&(h.textContent=Math.round(t.value*c)),c<1&&this.open&&requestAnimationFrame(l)};l()}let r=t.goals||[];_t("haul").classList.toggle("many",t.got.length>5),_t("done").innerHTML=r.length?`<div>${Ae.goal}<span>${r.length>1?`${r.length} goals done!`:r[0].text}</span><em>+${r.reduce((a,o)=>a+o.coins,0)}</em></div>`:"",t.goals?.length&&setTimeout(()=>this.on.sound("star",1),500),_t("rstars").innerHTML=e?Yh(this.save.stars):t.stars?"Danger level back to 0":"",this.shop()}shop(){_t("coins").innerHTML=Ae.coin+`<b>${this.save.coins}</b>`,_t("shop").innerHTML="";for(let[e,i]of Object.entries(Gh)){let s=this.save.up[e],r=i.cost[s],a=document.createElement("button");a.className="card"+(r===void 0?" max":this.save.coins>=r?" can":""),a.innerHTML=`${Ae[i.icon]}<div><h3>${i.name}</h3><p>${i.text}</p><div class="pips">${i.cost.map((o,l)=>`<i class="${l<s?"f":""}"></i>`).join("")}</div></div><span class="cost">${r===void 0?"MAX":Ae.coin+r}</span>`,a.addEventListener("click",()=>{r!==void 0&&(this.on.buy(e,r)?(this.shop(),_t("shop").children[Object.keys(Gh).indexOf(e)].classList.add("got")):(a.classList.remove("nope"),a.offsetWidth,a.classList.add("nope")),a.blur())}),_t("shop").append(a)}let t=document.createElement("div");t.className="grow";for(let[e,i]of Object.entries(fr)){let s=this.save.gad[e],r=s>=i.max,a=document.createElement("button");a.className="card g"+(r?" max":this.save.coins>=i.cost?" can":""),a.innerHTML=`${Ae[i.icon]}<div><h3>${i.name}</h3><span class="cost">${r?"FULL":Ae.coin+i.cost}</span></div><b class="cnt">${s}</b>`,a.addEventListener("click",()=>{r||(this.on.gad(e)?this.shop():(a.classList.remove("nope"),a.offsetWidth,a.classList.add("nope")))}),t.append(a)}_t("shop").append(t)}hideResults(){this.open=!1,_t("res").classList.add("hide")}};var Ad=document.getElementById("game"),zt=Object.assign({coins:0,up:{pack:0,paws:0,legs:0},rounds:0,best:0,mute:!1,stars:0,gad:{smoke:1,treat:1},seen:{},hats:{},hat:"",goals:{},goalsDone:{},tips:{}},gn.load()||{}),_s=()=>gn.save(zt),zn=new so({canvas:Ad,antialias:!0,powerPreference:"high-performance"});zn.shadowMap.enabled=!0;zn.shadowMap.type=Mh;zn.setClearColor(1916760);var rn=new ir,Rn=new ln(34,16/9,1,90);rn.fog=new ro(1716304,24,48);var ia=new So(9280757,5521532,1.75),Xe=new wo(12175103,1.55);Xe.castShadow=!0;Xe.shadow.mapSize.set(1024,1024);Xe.shadow.bias=-.0012;Xe.shadow.normalBias=.03;Object.assign(Xe.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:50});rn.add(ia,Xe,Xe.target);nd(rn);var oa=new Ho(zn),$t=new Zo(rn),Fe=new nl(zt),Yt=new Vo,Me=new Xo,dr=new qo,Ti=new Yo,Rd=id();rn.add(Me.root,dr.root,Ti.root,Rd,Ti.blanket);var xs=null;function Cd(n){xs&&Me.head.remove(xs),xs=n&&oi[n]?gd(n):null,xs&&(xs.position.set(0,.645,-.02),xs.rotation.x=-.14,Me.head.add(xs))}Cd(zt.hat);var R_=new Bt(16769628),Id=new Bt(1511976),sa=new _e(new sr(1.12,1.35,40).rotateX(-Math.PI/2),new ti({color:8257456,transparent:!0,opacity:.8,depthWrite:!1}));sa.position.set(we.x,.04,we.z);rn.add(sa);oa.setStash(we.x,we.z);var na=(()=>{let n=new dn(2);n.add(new Ne(.26,.36,20),16769628,{p:[0,.18,0],r:[Math.PI,0,0],glow:1}).cyl(.1,.1,.32,16769628,0,.34,0,{glow:1});let t=n.mesh(1);return t.castShadow=!1,t.visible=!1,rn.add(t),t})(),Jh=(()=>{let t=new Float32Array(2520),e=new Float32Array(420*2);for(let r=0;r<420;r++){let a=at(-13,13),o=at(12),l=at(-12,12);t.set([a,o,l,a,o,l],r*6),e[r*2+1]=1}let i=new Ce;i.setAttribute("position",new pe(t,3)),i.setAttribute("e",new pe(e,1));let s=new ho(i,new Be({transparent:!0,depthWrite:!1,uniforms:{t:En.time,c:{value:new st}},vertexShader:"attribute float e; uniform float t; uniform vec2 c; varying float a; void main(){ vec3 p=position; p.xz=mod(p.xz-c+13.,26.)-13.+c; p.y=mod(p.y-t*17.,12.); vec2 q=p.xz; a=(q.x>-12.3&&q.x<12.3&&q.y>-8.3&&q.y<8.3)?0.:(1.-e)*.55+.1; p.y+=e*.75; p.x-=e*.1; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying float a; void main(){ if(a<.01) discard; gl_FragColor=vec4(.68,.8,1.,a); }"}));return s.frustumCulled=!1,s.visible=!1,s.renderOrder=6,rn.add(s),s})(),Qr=0,Je={dpr:Math.min(devicePixelRatio||1,2),slow:0,n:0,level:0};function Kh(){let n=innerWidth,t=innerHeight;zn.setPixelRatio(Je.dpr),zn.setSize(n,t,!1),Rn.aspect=n/t,Rn.updateProjectionMatrix(),document.documentElement.style.fontSize=Ht(Math.min(n/50,t/28),11,34)+"px"}addEventListener("resize",Kh);Kh();function C_(n){document.hidden||n>.3||(Je.n++,Je.slow=te(Je.slow,n,.03),Je.n>90&&Je.slow>1/44&&Je.level<4&&(Je.level++,Je.n=0,Je.level===1&&(Je.dpr=Math.min(Je.dpr,1.35)),Je.level===2&&(Je.dpr=1),Je.level===3&&(zn.shadowMap.enabled=!1,Xe.castShadow=!1,rn.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})),Je.level===4&&(Je.dpr=.75),Kh()))}var Sd=new Eo,wd=new st,vs=new D,I_=new Vn(new D(0,1,0),0),An=new Jo(Ad,(n,t)=>(wd.set(n/innerWidth*2-1,1-t/innerHeight*2),Sd.setFromCamera(wd,Rn),Sd.ray.intersectPlane(I_,vs)||{x:0,z:0})),R={x:0,z:0,vx:0,vz:0,a:0,spd:0,run:0,panic:0,bumpT:0,creak:-1,stepS:0,squash:0},N=null,ra=Wh(zt.up),Cn=0,ze=0,Tn=new D,il=new D,ta=1,ea={noise:0};function sl(){if(N)for(let f of[...N.loot,...Yt.items,...N.fall,...N.show||[]])rn.remove(f.mesh);Yt.reset(),ra=Wh(zt.up),Yt.cap=ra.cap;let n=zt.rounds===0;N={mode:"play",t:0,noise:0,quietT:0,loot:[],fall:[],first:n,near:null,tut:n?0:-1,warned:!1,dawn:!1,dogWoke:!1,last:{x:0,z:0},endT:0,ownWoke:!1,ran:!1,chased:!1,hid:0,thunder:0,nextThunder:at(5,8),stars:zt.stars,music:0};let t=re.star,e=N.stars;N.c={dogAt:re.dogAt+t.dogAt*e,ownerAt:re.ownerAt+t.ownerAt*e,chase:re.owner.chase+t.chase*e,dogChase:re.dog.chase+t.chase*e*.5,view:re.owner.view+t.view*e,walk:t.walk*e,spot:1+t.spot*e,ears:1+t.ears*e};let i=Math.random();N.night=zt.rounds<3?"calm":zt.rounds===3?"storm":zt.rounds===4?"dark":i<.24?"storm":i<.44?"dark":"calm",oa.power(N.night!=="dark"),Jh.visible=N.night==="storm",At.rain(N.night==="storm"),En.lampOff.value=N.night==="dark"?1:0,Object.assign(R,{x:Uh.x,z:Uh.z,vx:0,vz:0,a:-.25,spd:0,run:0,panic:0,creak:-1}),Me.root.rotation.y=R.a;let s=n?No[0]:ei(No),r=n?zo[3]:ei(zo.filter(f=>Math.hypot(f.x-s.x,f.z-s.z)>5.2&&!(zt.rounds<3&&f.x>5))),a=qr(Jr.filter(f=>Math.hypot(f.x-r.x,f.z-r.z)>1.5&&Math.hypot(f.x-s.outX,f.z-s.outZ)>.8)),o=a.filter(f=>f.floor&&f.z<-1&&f.x<0),l=new Set,c=(f,m)=>{l.add(m);let x=zh(f);x.position.set(m.x,m.y,m.z),x.rotation.y=at(-.45,.45),rn.add(x),N.loot.push({type:f,def:Ye[f],mesh:x,x:m.x,y:m.y,z:m.z,room:m.room,vx:0,vy:0,vz:0,tw:at(2)})};c(n?"toilet":ei(rd),ei(o));let h=qr([...ad]);if(n&&(h=qr(["duck","pizza","teddy","toaster","fish","guitar","vase","trophy","painting","tv"])),h=h.slice(0,10),n){let f=Jr.find(m=>m.y===.8);c("pizza",f),h.splice(h.indexOf("pizza"),1)}N.want=n?null:ei(h);let u=Uo.map(f=>a.filter(m=>m.room===f.id&&!l.has(m))),d=Math.floor(at(5));for(;h.length;){let f=u[d++%5];if(f.length){let m=Ye[h[0]].wide,x=f.findIndex(g=>!l.has(g)&&(!m||g.floor||g.y<.7));x>=0?(c(h.shift(),f[x]),f.splice(x,1)):h.push(h.shift())}}Object.assign(G,{state:"sleep",x:r.x,z:r.z,a:r.ry,home:r,spd:0,path:[],t:0,see:0,bark:0,calm:0,sleep:1,snoreT:at(1,3),re:0,stuck:0}),Rd.position.set(r.x,0,r.z),Object.assign(L,{state:"sleep",bed:s,x:s.x,z:s.z,a:s.ry,spd:0,path:[],t:0,spot:0,sleep:1,snoreT:at(1,2),torch:0,search:0,re:0,look:0,goal:null,caught:!1,ang:0,stuck:0}),Ti.blanket.visible=!!s.blanket,Ti.blanket.position.set(s.x,s.y+.12,s.z+.1),Tn.set(R.x,0,R.z),ta=1.25,ea.noise=0,Fe.round(N),na.visible=!1,gn.gameplayStart()}function xn(n,t,e,i={}){if(N.mode==="play"){if(N.thunder>0&&!i.raw){n>2.5&&$t.word("shh\u2026 thunder!",t,1.6,e,{s:.45,c:"#bfe0ff"});return}n*=i.raw?1:ra.quiet*N.c.ears*(N.night==="storm"?.8:1);for(let s of[G,L])s.state==="sleep"&&Math.hypot(s.x-t,s.z-e)<3.6&&(n*=1.5);N.noise=Math.min(100,N.noise+n),N.quietT=0,n>.7&&(N.last.x=t,N.last.z=e),n>2.5&&($t.ring(t,e,1.5+n*.22,n>9?16747114:16777215),Fe.bumpNoise(n),(L.state==="search"||L.state==="back")&&(L.goal=null,un(L,t+at(-.6,.6),e+at(-.6,.6)),L.state="search",L.hurry=!0),(G.state==="back"||G.state==="go")&&(G.state="go",un(G,t,e))),N.noise>=N.c.dogAt&&G.state==="sleep"&&Pd(),N.noise>=N.c.ownerAt&&L.state==="sleep"&&Ld()}}var G={r:.36},L={r:.4};function un(n,t,e){n.path=sd(n.x,n.z,t,e),n.re=.35,n.stuck=0}function Ms(n,t,e,i=9){let s=n.path[0];if(!s)return n.spd=ye(n.spd,0,12,e),!0;let r=s[0]-n.x,a=s[1]-n.z,o=Math.hypot(r,a);if(o<.22)return n.path.shift(),!n.path.length;n.a=Vi(n.a,Math.atan2(r,a),i,e),n.spd=ye(n.spd,t,8,e);let l=Math.min(o,n.spd*e),c=n.x,h=n.z,u=Fo(n.x+r/o*l,n.z+a/o*l,n.r);return n.x=u.x,n.z=u.z,n.stuck=Math.hypot(n.x-c,n.z-h)<l*.25?n.stuck+e:0,n.stuck>.6&&(n.path.shift(),n.stuck=0),!1}var al=n=>Math.hypot(n.x-R.x,n.z-R.z);function Pd(){G.state="wake",G.t=.9,N.dogWoke=!0,$t.word("!",G.x,1.5,G.z,{c:"#ffd35c",s:.9}),At.play("yip",Ai(G)),Fe.wake("dog")}var Ai=n=>Ht(1.25-al(n)/15,.12,1);function P_(n){let t=al(G),e=N.mode==="play"&&N.hid<=0&&!(G.calm>0)&&G.state!=="sleep"&&G.state!=="eat"&&t<re.dog.view&&Bo(G.x,G.z,R.x,R.z);G.t-=n,G.re-=n,G.calm-=n;let i=!1,s=!1;if(G.state==="sleep"?(G.sleep=ye(G.sleep,1,6,n),G.spd=0,G.snoreT-=n,G.snoreT<0&&(G.snoreT=2.7,At.play("dogsnore",Ai(G)*.6),$t.word("z",G.x+.3,.9,G.z,{s:.42,d:1.8,up:1,dx:.5,c:"#bfe0ff"}))):G.sleep=ye(G.sleep,0,7,n),G.state==="wake"&&G.t<0)G.state="go",un(G,N.last.x,N.last.z),G.t=6;else if(G.state==="go"){s=G.spd<1;let r=Ms(G,re.dog.walk,n);e?(G.state="chase",G.see=0,G.bark=.1):r&&G.t<0?(G.state="back",un(G,G.home.x,G.home.z)):r&&!G.path.length&&G.t>1&&G.re<0&&(un(G,G.x+at(-2.5,2.5),G.z+at(-2.5,2.5)),G.re=1.2)}else if(G.state==="chase"){if(e?(G.see=0,G.re<0&&un(G,R.x,R.z),t<1.6&&(G.path=[[R.x,R.z]])):G.see+=n,Ms(G,N.c.dogChase,n,12),G.bark-=n,G.bark<0&&G.see<1&&(G.bark=at(.85,1.25),dr.bark(),At.play("bark",Ai(G)),$t.word(ei(["WOOF!","BARK!","WOOF!","ARF!"]),G.x,1.6,G.z,{c:"#ffd35c",s:.6}),xn(6.5,G.x,G.z,{raw:1})),t<.85&&N.mode==="play"){let r=Yt.items.length;Cn=.25,r?(jh(Math.max(0,r-1-(r>4?1:0)),(R.x-G.x)*3,(R.z-G.z)*3),Yt.shove((R.x-G.x)*2.4,(R.z-G.z)*2.4)):(R.vx+=(R.x-G.x)*7,R.vz+=(R.z-G.z)*7,$t.word("SLURP!",R.x,1.8,R.z,{c:"#ffa0d8",s:.7})),At.play("yip",1),G.state="play",G.t=3.2,G.path=[]}G.see>3&&(G.state="go",G.t=3.5,un(G,R.x+at(-3,3),R.z+at(-3,3)))}else G.state==="play"?(i=!0,G.spd=ye(G.spd,0,10,n),G.a=Vi(G.a,Math.atan2(R.x-G.x,R.z-G.z),5,n),G.t<0&&(G.state="go",G.t=2,un(G,R.x,R.z))):G.state==="eat"?((Ms(G,3.6,n,12)||!G.path.length)&&(s=!0,G.munch=(G.munch||0)-n,G.munch<0&&(G.munch=1.1,At.play("nom",Ai(G)*.7),$t.word("nom nom",G.x,1.3,G.z,{s:.45,c:"#ffd0a0"}))),i=!s,G.t<0&&(G.state="back",un(G,G.home.x,G.home.z),G.calm=9,N.noise=Math.min(N.noise,N.c.dogAt-8),$t.word("yawn\u2026",G.x,1.3,G.z,{s:.45,c:"#bfe0ff"}))):G.state==="back"&&(e?(G.state="chase",G.see=0,G.bark=.1):(Ms(G,1.7,n)||Math.hypot(G.x-G.home.x,G.z-G.home.z)<.35)&&(G.x=G.home.x,G.z=G.home.z,N.noise<N.c.dogAt-6&&(G.state="sleep",G.path=[],Fe.sleep("dog"))));dr.root.position.set(G.x,te(0,.1,G.sleep),G.z),dr.root.rotation.y=G.a,dr.update(n,{speed:G.spd,sleep:G.sleep,happy:i,sniff:s})}function Ld(){N.ownWoke=!0,L.state="wake",L.t=1.7,At.play("huh",Ai(L)*1.1),$t.word("HUH?!",L.x,2.6,L.z,{c:"#ff9f7a",s:.85,d:1.4}),Fe.wake("owner")}function L_(){if(Math.random()<(N.dawn?.8:.33))return[R.x+at(-3,3),Math.min(R.z+at(-3,3),9)];let n=ei(Jr);return[n.x+at(-1,1),n.z+at(-1,1)]}function D_(n){let t=al(L),e=re.owner;L.t-=n,L.re-=n;let i=0,s=L.state!=="sleep"&&L.state!=="wake",r=!1;if(s&&L.state!=="cough"&&N.hid<=0&&N.mode==="play"&&t<N.c.view+.4){let c=Math.atan2(R.x-L.x,R.z-L.z)-(L.a+L.look);r=(Math.abs(Math.atan2(Math.sin(c),Math.cos(c)))<e.half+.08||t<1.35)&&Bo(L.x,L.z,R.x,R.z)}if(L.state==="sleep"){if(L.sleep=ye(L.sleep,1,5,n),L.snoreT-=n,L.snoreT<0){L.snoreT=3.1,At.play("snore",Ai(L)*.75);let c=L.bed.lie?-Math.sin(L.bed.ry)*1.7:0,h=L.bed.lie?-Math.cos(L.bed.ry)*1.7:0;for(let u=0;u<2;u++)$t.word("Z",L.x+c+.2+u*.4,1.8+u*.5,L.z+h,{s:.5+u*.16,d:2.1,up:1.1,dx:.6,c:"#bfd4ff"})}}else if(L.state==="wake")L.sleep=ye(L.sleep,0,3,n),L.t<0&&(L.state="search",L.search=0,L.x=L.bed.outX,L.z=L.bed.outZ,Ti.blanket.visible=!1,L.sleep=0,L.hurry=!0,un(L,N.last.x,N.last.z),$t.puff(L.x,.3,L.z,8));else if(L.torch=ye(L.torch,1,6,n),L.state!=="chase"&&L.state!=="shock"&&L.state!=="cough"&&(L.spot=Ht(L.spot+(r?n*N.c.spot*(t<3?4.5:2.6):-n*.8)),L.spot>=1&&(L.state="shock",L.t=.5,L.spd=0,At.play("alert",1),At.play("hey",1),$t.word("!",L.x,3,L.z,{c:"#ff5c4a",s:1.5,d:.9,rot:0}),Cn=.15)),L.state==="cough")L.spd=ye(L.spd,0,12,n),L.look=Math.sin(ze*9)*.5,L.t<0&&(L.state="search",L.goal="look",L.t=1.8,L.search=8,L.spot=0,L.look=0,$t.word("?",L.x,3,L.z,{c:"#ffd35c",s:1.1}));else if(L.state==="shock")N.chased=!0,i=1,L.a=Vi(L.a,Math.atan2(R.x-L.x,R.z-L.z),12,n),L.look=0,L.t<0&&(L.state="chase",L.lost=0,L.re=0);else if(L.state==="chase"){i=1,L.look=0,N.noise=Math.max(N.noise,88),r||t<2.2?(L.lost=0,N.last.x=R.x,N.last.z=R.z):L.lost+=n,L.lost<.7&&L.re<0&&un(L,R.x,R.z),t<1.7&&Bo(L.x,L.z,R.x,R.z,!1)&&(L.path=[[R.x,R.z]]);let c=Ms(L,N.c.chase*(N.dawn?1.08:1),n,10);if(t<.95&&N.mode==="play")return B_();L.lost>.7&&(c||L.lost>4)&&(L.state="search",L.search=0,L.spot=.3,L.t=1.6,L.goal="look",L.hurry=!1,$t.word("?",L.x,3,L.z,{c:"#ffd35c",s:1.1}),At.play("huh",Ai(L)))}else if(L.state==="search"){if(L.search+=n,L.goal==="look"){if(L.spd=ye(L.spd,0,10,n),L.look=Math.sin(L.t*3.6)*.85,L.t<0){L.goal=null,L.look=0;let[c,h]=L_();un(L,c,h),L.hurry=!1}}else L.look=Math.sin(ze*2.1)*.3,Ms(L,(L.hurry?e.hurry:e.walk)+N.c.walk,n,6)&&(L.goal="look",L.t=1.7);L.search>22&&N.noise<30&&!N.dawn&&L.spot<=0&&(L.state="back",L.look=0,un(L,L.bed.outX,L.bed.outZ),At.play("hmph",Ai(L)),$t.word("Must be the wind\u2026",L.x,3,L.z,{s:.55,d:2.2,rot:0}))}else L.state==="back"&&Ms(L,1.8,n,6)&&(L.state="sleep",L.x=L.bed.x,L.z=L.bed.z,L.a=L.bed.ry,L.spd=0,Ti.blanket.visible=!!L.bed.blanket,Fe.sleep("owner"));(L.state==="sleep"||L.state==="wake")&&(L.torch=ye(L.torch,0,8,n));let a=L.state==="sleep"||L.state==="wake",o=L.bed,l=Ti.root;if(l.rotation.order="YXZ",l.rotation.y=L.a,a&&o.lie){let c=L.sleep;l.rotation.x=-Math.PI/2*c,l.position.set(L.x,o.y*c+(1-c)*.55,L.z),L.state==="wake"&&(l.position.y+=Math.max(0,Math.sin(L.t*9))*.1)}else l.rotation.x=ye(l.rotation.x,0,14,n),l.position.set(L.x,a?o.y-.33:0,L.z);Ti.update(n,{speed:L.spd,sleep:L.sleep>.5?1:0,lie:o.lie,angry:i,look:L.look,caught:L.caught})}function U_(n){N.loot.splice(N.loot.indexOf(n),1);let t=n.x,e=n.y,i=n.z;Yt.push(n),n.fx=t,n.fy=e,n.fz=i,n.squash=0,n.mesh.userData.outline.material.uniforms.c.value.copy(Id);let s=Yt.items.length,r=n.def;At.play("grab",1,1+s*.07),At.play("whoosh",.7),$t.sparkle(t,e+.4,i,r.legendary?30:9),r.alarm?(At.play("alarm",1),$t.word("ALARM!",R.x,2.6,R.z,{c:"#ff7a5a",s:1.1,d:1.6}),Cn=.3,xn(48,R.x,R.z,{raw:1})):n.type==="piggy"?(At.play("oink",1),xn(2.5,R.x,R.z)):n.type==="cactus"?(At.play("yip",.8),$t.word("OUCH!",R.x,2.2,R.z,{c:"#9ff0a0",s:.55}),R.panic=1,xn(4,R.x,R.z)):r.squeak?(At.play("squeak",1),$t.word("SQUEAK!",R.x,2.2,R.z,{c:"#ffd35c",s:.55}),xn(6,R.x,R.z)):r.legendary?(At.play("clang",1),$t.word("LEGENDARY!",R.x,2.6,R.z,{c:"#ffd35c",s:1,d:1.6}),xn(12,R.x,R.z),Cn=.3):xn(.6+r.w*.5,R.x,R.z),R.squash=1,Fe.pile(ol(),s,Yt.load,r),N.tut>=0&&N.tut<3&&(N.tut=3)}var Dd=()=>Yt.items.reduce((n,t)=>n+t.def.value*(t.type===N.want?re.want:1),0),ol=()=>Math.round(Dd()*(1+re.greed*Math.max(0,Yt.items.length-1))*(1+re.starPay*N.stars)*(N.night==="dark"?1.25:1));function jh(n,t=0,e=0){let i=Yt.breakAt(n);i.length&&(i.forEach((s,r)=>{s.x=s.mesh.position.x,s.y=s.mesh.position.y,s.z=s.mesh.position.z,s.vx=Ht(s.vx,-3,3)*.8+R.vx*.5+t+at(-.7,.7),s.vz=Ht(s.vz,-3,3)*.8+R.vz*.5+e+at(-.7,.7),s.vy=1.4+r*.35,s.hits=0,s.sx=at(-6,6),s.sz=at(-6,6),s.mesh.scale.setScalar(1),N.fall.push(s)}),N.mode==="play"&&$t.word(ei(["WHOOPS!","OH NO!","OOPSIE!"]),R.x,2.4,R.z,{c:"#ff9f7a",s:.8}),R.panic=1,Fe.pile(ol(),Yt.items.length,Yt.load))}function N_(n){for(let t=N.fall.length-1;t>=0;t--){let e=N.fall[t],i=e.mesh;e.vy-=17*n;let s=Fo(e.x+e.vx*n,e.z+e.vz*n,.32);if(s.any&&(e.vx*=.4,e.vz*=.4),e.x=s.x,e.z=s.z,e.y+=e.vy*n,i.rotation.x+=e.sx*n,i.rotation.z+=e.sz*n,e.y<0){if(e.y=0,!e.hits++){let r=e.def.w;At.play("clatter",.5+r*.1,e.def.legendary?.6:at(.85,1.2)),e.def.legendary&&At.play("clang",1),e.def.squeak&&At.play("squeak",1),$t.puff(e.x,.1,e.z,9,.22),N.mode==="play"&&ze-(N.crashT||-9)>.35&&(N.crashT=ze,$t.word(ei(["CRASH!","CLONK!","CLATTER!","BONK!"]),e.x,1.1,e.z,{s:.55+r*.03,c:"#fff"})),Cn=Math.max(Cn,.16+r*.02),xn(6+r*1.6,e.x,e.z)}e.vy=-e.vy*.36,e.vx*=.5,e.vz*=.5,e.sx*=.3,e.sz*=.3,e.vy<.9&&(i.rotation.set(0,i.rotation.y,0),e.settle=1,N.fall.splice(t,1),N.loot.push(e),e.tw=at(1),e.y=0)}i.position.set(e.x,e.y,e.z)}}var bs=new D;function z_(n){An.update(n,R.x,R.z);let t=Yt.load,e=1/(1+.55*t),i=Math.hypot(An.x,An.z),s=An.run,r=(s?re.run/(1+t*t*.2):re.sneak)*ra.speed*e;s||(r=Math.max(r,.95));let a=An.x*r,o=An.z*r,l=(i>.05?s?11:9:12)/(1+t*.3),c=1-Math.exp(-l*n);R.vx+=(a-R.vx)*c,R.vz+=(o-R.vz)*c,N.tut===0&&i>.2&&N.t>.5&&(N.tut=1);let h=Math.hypot(R.vx,R.vz),u=Fo(R.x+R.vx*n,R.z+R.vz*n,.36);if(R.x=u.x,R.z=u.z,R.bumpT-=n,u.any){let _=-(R.vx*u.nx+R.vz*u.nz);_>0&&(R.vx+=u.nx*_,R.vz+=u.nz*_),_>2.9&&R.bumpT<0&&(R.bumpT=.55,At.play("bump",Ht(_/5)),$t.word("BONK!",R.x,1.7,R.z,{s:.6,c:"#ffd0a0"}),$t.puff(R.x-u.nx*.3,.5,R.z-u.nz*.3,6),Cn=.18,Yt.shove(-u.nx*_*.75,-u.nz*_*.75),R.vx+=u.nx*2.2,R.vz+=u.nz*2.2,xn(5+_*.8+t*2.5,R.x,R.z),R.panic=Math.max(R.panic,.6))}R.spd=Math.hypot(R.vx,R.vz);let d=Ht((R.spd-re.sneak*ra.speed*e*1.12)/1.2);R.run=ye(R.run,s?Math.max(d,.4*i):0,9,n),R.spd>.25&&i>.05&&(R.a=Vi(R.a,Math.atan2(R.vx,R.vz),13,n)),Me.root.position.set(R.x,0,R.z),Me.root.rotation.y=R.a;let f=L.state==="chase"||L.state==="shock"||G.state==="chase";R.panic=ye(R.panic,f?.8:0,3,n);let m=0,x=0;if(N.near){let _=Math.atan2(N.near.x-R.x,N.near.z-R.z)-R.a;m=Math.sin(_)}if(Yt.stress>.5&&(x=1),Me.update(n,{speed:R.spd,run:R.run,load:t,stress:Yt.stress,panic:R.panic,mode:"play",lookX:m,lookY:x}),Me.step){let _=R.run>.35;At.play(_?"run":"tip",_?.55+t*.2:.5),_?($t.puff(R.x,.06,R.z,2,.13),xn(1+t*.55,R.x,R.z),$t.ring(R.x,R.z,1.1+t*.5,16777215)):t>.55&&xn((t-.4)*.55,R.x,R.z),Yt.items.some(z=>z.def.thud)&&(At.play("bump",.35),$t.puff(R.x,.06,R.z,3,.16),xn(3.6,R.x,R.z),Cn=Math.max(Cn,.1))}if(R.run>.4&&i>.3&&(N.ran=!0),Yt.items.some(_=>_.def.music&&_.fly>=1)&&(N.music-=n,N.music<0)){N.music=.5,N.beat=((N.beat||0)+1)%8,At.play("disco",.8,[1,1.19,1.33,1.19,1.5,1.33,1.19,.89][N.beat]);let _=[16743104,7332095,16769628,10485663];for(let z=0;z<4;z++)$t.add({x:R.x+at(-1.6,1.6),y:at(.1,2),z:R.z+at(-1.4,1.4),s:.35,d:.6,c:_[z],k:1});xn(2.6,R.x,R.z)}let g=-1;for(let _=0;_<hr.length;_++)Math.abs(R.x-hr[_][0])<.72&&Math.abs(R.z-hr[_][1])<.5&&(g=_);g>=0&&g!==R.creak&&R.spd>.3&&(At.play("creak",1),$t.word("CREEEAK",R.x,.9,R.z,{s:.5,c:"#ffcf9a",d:1.2}),xn(7+t*2,R.x,R.z)),R.creak=g,R.squash=Math.max(0,R.squash-n*3.5);let p=1-Math.sin(R.squash*Math.PI)*.13;Me.body.scale.set(2-p,p,2-p),Qh();let w=Math.sin(Me.phase)*te(.035,.085,R.run)*Ht(R.spd/1.5)*(1+t*.4),E=Yt.update(n,bs,R.a,w);E>=0&&jh(E),Yt.stress>.72&&!R.warn?(R.warn=!0,At.play("creak",.35)):Yt.stress<.5&&(R.warn=!1)}function Qh(){let n=Me.body,t=Math.sin(R.a),e=Math.cos(R.a),i=-.41;bs.ox=t*i,bs.oz=e*i,bs.set(R.x+t*i,n.position.y+Me.root.position.y+.75*n.scale.y,R.z+e*i)}function F_(n){let t=null,e=1.5;for(let i of N.loot){i.tw-=n,i.tw<0&&(i.tw=i.def.legendary?.22:at(1.1,2.2),$t.add({x:i.x+at(-.4,.4),y:i.y+i.def.h*at(.6,1.2),z:i.z+at(-.1,.4),s:i.def.legendary?.4:.3,d:.7,c:i.def.legendary?16769658:16774863,k:1,vy:.2}));let s=i.x-R.x,r=i.z-R.z,a=Math.hypot(s,r)-(s*Math.sin(R.a)+r*Math.cos(R.a))*.15;a<e&&(e=a,t=i),i.mesh.position.y=i.y}if(t!==N.near){for(let i of[N.near,t])i&&(i.mesh.userData.outline.material.uniforms.c.value.copy(i===t?R_:Id),i.mesh.userData.outline.material.uniforms.w.value=i===t?.045:.02);N.near=t}if(t&&(t.mesh.position.y=t.y+Math.abs(Math.sin(ze*5))*.06),N.near&&An.grabQ>0){An.grabQ=0;let i=N.near;i.mesh.userData.outline.material.uniforms.w.value=.02,N.near=null,U_(i)}}function $h(n){if(!(!N||N.mode!=="play"||Ss)){if(!zt.gad[n]){At.play("no",.7);return}if(n==="treat"){if(G.state==="sleep"||G.state==="eat"){Fe.say(G.state==="sleep"?"The dog is asleep":"The dog is busy",1.2);return}let t=R.x+Math.sin(R.a)*1.6,e=R.z+Math.cos(R.a)*1.6;G.state="eat",G.t=re.treatTime,G.munch=.4,un(G,t,e),$t.word("TREAT!",R.x,2.2,R.z,{c:"#ffd0a0",s:.7}),At.play("whoosh",1),At.play("yip",.8),$t.sparkle(t,.3,e,12,16763274)}else N.hid=re.smokeTime,At.play("smoke",1),$t.word("POOF!",R.x,2.6,R.z,{s:1,c:"#e8dcff"}),Ud(26),L.state!=="sleep"&&L.state!=="wake"&&L.state!=="back"&&(al(L)<8||L.state==="chase"||L.state==="shock")&&(L.state="cough",L.t=2.6,L.path=[],L.spot=0,At.play("cough",Ai(L)),$t.word("COUGH!",L.x,3,L.z,{s:.8})),(G.state==="chase"||G.state==="go")&&(G.state="go",G.t=3,G.see=0,un(G,R.x+at(-4,4),R.z+at(-4,4)));zt.gad[n]--,_s(),Fe.gadgets(zt)}}function Ud(n){for(let t=0;t<n;t++){let e=at(6.28),i=at(.3,3.4);$t.add({x:R.x,y:at(.2,1.4),z:R.z,vx:Math.cos(e)*i,vy:at(.1,.8),vz:Math.sin(e)*i,s:at(.7,1.3),d:at(1,2.2),c:[14274805,12169440,15788799][t%3],a:.5,grow:.5,drag:2.4})}}function O_(){N.mode="win",N.endT=0,N.value=ol(),N.got=Yt.items.map(n=>n.type),At.play("win",1),$t.confetti(R.x,1.5,R.z),gn.gameplayStop(),gn.happy(),N.plain=Dd(),zt.stars=Math.min(re.maxStars,N.stars+1);for(let n of N.got)zt.seen[n]=(zt.seen[n]||0)+1;Nd(N.value),Fe.end("win")}function B_(){N.mode="caught",N.endT=0,N.value=0,N.lost=ol(),N.got=Yt.items.map(n=>n.type),L.caught=!0,L.spd=0,L.path=[],L.a=Math.atan2(R.x-L.x,R.z-L.z),$t.word("GOTCHA!",L.x,3.1,L.z,{c:"#ff9f7a",s:1.2,d:1.6}),At.play("hey",1),setTimeout(()=>At.play("lose",1),350),Yt.items.length&&jh(0),zt.stars=0,gn.gameplayStop(),Nd(0),Fe.end("caught")}function Nd(n){zt.rounds++,zt.coins+=n,N.record=n>zt.best&&n>0&&zt.rounds>1,zt.best=Math.max(zt.best,n),N.goals=xd({win:N.mode==="win",n:N.got.length,value:n,dogWoke:N.dogWoke,ownWoke:N.ownWoke,ran:N.ran,t:N.t,wanted:N.got.includes(N.want),legend:N.got.some(t=>Ye[t].legendary),stars:zt.stars},zt),_s()}function Ed(n,t,e){return vs.set(n,t,e).project(Rn),{x:(vs.x+1)/2*innerWidth,y:(1-vs.y)/2*innerHeight,off:vs.z>1}}function k_(n){if(ze+=n,N.t+=N.mode==="play"&&(An.used||N.t>0)?n:0,N.mode==="play"){z_(n),F_(n),N.quietT+=n,N.hid=Math.max(0,N.hid-n),N.hid>.6&&Math.random()<n*14&&Ud(1),N.night==="storm"&&(N.thunder=Math.max(0,N.thunder-n),N.nextThunder-=n,N.nextThunder<0&&(N.nextThunder=at(8,13),N.thunder=2.6,Qr=1,setTimeout(()=>At.play("thunder",1),120))),N.quietT>.5&&(N.noise=Math.max(N.dawn?60:0,N.noise-n*(N.quietT>2?3.8:2.3))),Math.hypot(R.x-we.x,R.z-we.z)<we.r&&Yt.items.length&&Yt.items.every(e=>e.fly>=1)&&O_();let t=re.sunrise-N.t;t<re.warnAt&&!N.warned&&(N.warned=!0,Fe.say("Sunrise is coming. Get out!",3),At.play("rooster",.35)),t<0&&!N.dawn&&(N.dawn=!0,At.play("rooster",1),Fe.say("The house is waking up. RUN!",3),N.last.x=R.x,N.last.z=R.z,N.noise=100,G.state==="sleep"&&Pd(),L.state==="sleep"&&Ld())}else if(N.mode!=="menu"){if(N.endT+=n,N.mode==="win")R.vx=R.vz=0,R.x=ye(R.x,we.x,5,n),R.z=ye(R.z,we.z,5,n),R.a=Vi(R.a,0,6,n),Me.root.position.x=R.x,Me.root.position.z=R.z,Me.root.rotation.y=R.a,Me.update(n,{speed:0,run:0,load:0,stress:0,panic:0,mode:"dance"}),Qh(),Yt.update(n,bs,0,Math.sin(Me.t*9.4)*.05),Math.random()<n*5&&$t.sparkle(R.x+at(-1,1),1.5,R.z,3);else{let t=Ht(N.endT*4),e=L.x+Math.sin(L.a)*.75,i=L.z+Math.cos(L.a)*.75;Me.root.position.set(te(R.x,e,t),.62*t,te(R.z,i,t)),Me.root.rotation.y=R.a=Vi(R.a,0,9,n),Me.update(n,{speed:0,run:0,load:0,stress:1,panic:1,mode:"caught"}),Me.root.position.y=.62*t,L.a=Vi(L.a,Math.sin(L.a)>=0?.9:-.9,3,n)}if(N.endT>(N.mode==="win"?2.3:2.1)&&!N.shown){N.shown=!0;for(let t of N.fall)N.loot.push(t);N.fall=[],Fe.results(N)}}if(N.mode==="menu"){H_(n),$t.update(n,zn.domElement.height);return}P_(n),D_(n),N_(n),$t.update(n,zn.domElement.height)}var Td={x:8.1,z:11.2},ys=0,Zh=0;function zd(){sl(),N.mode="menu",gn.gameplayStop(),N.near=null,An.grabQ=0,Object.assign(R,{x:Td.x,z:Td.z,a:-.15,vx:0,vz:0}),Yt.reset(),ys=0,Zh=0,At.rain(!1),Jh.visible=!1,oa.power(!0);for(let e of N.loot)rn.remove(e.mesh);N.loot=[];let n=Object.keys(zt.seen).filter(e=>!Ye[e].wide||e==="tv"),t=qr([...new Set([...n,"pizza","duck","teddy","toaster"])]).slice(0,5).sort((e,i)=>Ye[i].w-Ye[e].w);N.show=t.map(e=>{let i=zh(e);return i.visible=!1,rn.add(i),{type:e,def:Ye[e],mesh:i,x:R.x,y:1,z:R.z,vx:0,vz:0}}),Yt.cap=30,Fe.menu(zt)}function H_(n){ys=Math.max(0,ys-n),Me.root.position.set(R.x,0,R.z),Me.root.rotation.y=R.a;let t=Math.sin(ze*1.3);if(Me.update(n,{speed:0,run:0,load:.3,stress:0,panic:0,mode:ys>0?"dance":"play",lookX:Math.sin(ze*.7),lookY:0}),Me.body.scale.set(1,1,1),ys||(Me.head.rotation.y=-.25+Math.sin(ze*.6)*.25,Me.body.rotation.z=t*.05),Qh(),Zh<N.show.length&&ze>(N.nextShow||0)){let e=N.show[Zh++];N.nextShow=ze+.16,e.mesh.visible=!0,Yt.update(n,bs,R.a,0),Yt.push(e),e.fx=R.x-3,e.fy=5,e.fz=R.z}Yt.update(n,bs,R.a,t*.07+(ys?Math.sin(ze*9.4)*.05:0)),Math.random()<n*1.5&&$t.sparkle(R.x+at(-1,1),at(1,3),R.z,1),G.sleep=L.sleep=1,dr.update(n,{speed:0,sleep:1}),Ti.update(n,{speed:0,sleep:1,lie:L.bed.lie,angry:0})}function V_(n){let t=Ht(Rn.aspect/1.78,.75,1.2),e=Math.sin(ze*.25)*.18;Rn.position.set(R.x-2.2+e,3.1,R.z+6.9/Math.min(t,1)),il.set(R.x-2.05*t+e*.4,1.75,R.z),Rn.lookAt(il),En.player.value.set(0,0,99),En.time.value=ze,Xe.target.position.set(R.x,0,R.z-2),Xe.position.copy(Xe.target.position).add(vs.set(-9,19,9)),ia.color.setRGB(.33,.38,.95),Xe.color.setRGB(.6,.66,1),ia.intensity=1.9,Xe.intensity=1.55,oa.update(R.x,R.z+.6,{k:0},.7),na.visible=!1,sa.material.opacity=0,At.mood(0,0,!1),zn.render(rn,Rn)}function Fd(n){if(N.mode==="menu")return V_(n);let t=N.mode!=="play",e=t?.62:1+Ht((Yt.height-1.5)*.07,0,.3);ta=ye(ta,e,t?3:2,n);let i=N.mode==="caught"?(R.x+L.x)/2:R.x,s=N.mode==="caught"?(R.z+L.z)/2:R.z;Tn.x=ye(Tn.x,i+R.vx*.32,4.5,n),Tn.z=ye(Tn.z,s+R.vz*.32,4.5,n),Cn=Math.max(0,Cn-n*.9);let r=Math.sin(ze*71)*Cn*.5,a=Math.cos(ze*83)*Cn*.5,o=Ht(1.6/Rn.aspect,1,1.5),l=12.7*ta*o,c=10.7*ta*o,h=t?.75:.35+Yt.height*.18;Rn.position.set(Tn.x+r,l+h+a,Tn.z+c),il.set(Tn.x+r*.5,h,Tn.z-.35),Rn.lookAt(il),En.player.value.set(R.x,0,R.z),En.time.value=ze;let u=.4;Xe.target.position.set(Math.round(Tn.x/u)*u,0,Math.round(Tn.z/u)*u-1),Xe.position.copy(Xe.target.position).add(vs.set(-9,19,5));let d=Ht((N.t-re.sunrise+25)/25);ia.color.setRGB(te(.27,.85,d),te(.33,.5,d),te(.91,.7,d)),Xe.color.setRGB(te(.48,1,d),te(.56,.6,d),te(1,.5,d)),Qr=Math.max(0,Qr-n*1.6);let f=Qr*(.6+.4*Math.sin(Qr*40));ia.intensity=(N.night==="dark"?.85:N.night==="storm"?1.5:1.75)+f*3.2,Xe.intensity=N.night==="dark"?1.1:1.55,Jh.material.uniforms.c.value.set(Tn.x,Tn.z);let m=L.state==="chase"||L.state==="shock",x=L.a+L.look;oa.update(R.x,R.z,{x:L.x+Math.sin(x+.6)*.3,z:L.z+Math.cos(x+.6)*.3,a:x,len:N.c.view,half:re.owner.half,k:L.torch*(L.state==="shock"?1.3:1),hot:m},Yt.items.length?.75+Math.sin(ze*4)*.25:.45),sa.scale.setScalar(1+Math.sin(ze*3)*.05),sa.material.opacity=Yt.items.length?.9:.45;let g=null;if(N.mode==="play")if(N.tut>=0&&N.tut<3){let p=N.loot.find(w=>w.type==="pizza");p&&(g=[p.x,p.y+.75,p.z]),N.near&&N.tut<2&&(N.tut=2)}else Yt.items.length&&Math.hypot(R.x-we.x,R.z-we.z)<9&&(g=[we.x,1.1,we.z]);na.visible=!!g,g&&(na.position.set(g[0],g[1]+Math.abs(Math.sin(ze*4))*.28,g[2]),na.rotation.y=ze*2),ea.noise=ye(ea.noise,N.noise,12,n),At.mood(Ht(ea.noise/100),L.state==="chase"?1:0,N.mode==="play"),Fe.frame({S:N,noise:ea.noise,near:N.near&&N.mode==="play"?{l:N.near,p:Ed(N.near.x,N.near.y+N.near.def.h+.35,N.near.z)}:null,home:N.mode==="play"&&Yt.items.length?Ed(we.x,.5,we.z):null,dog:G.state,owner:L.state,touch:An.touch,left:Ht(1-N.t/re.sunrise),stress:Yt.stress,load:Yt.load,thunder:N.thunder>0,hid:N.hid}),zn.render(rn,Rn)}var aa=performance.now(),G_=!1,Ss=!1;function rl(n){n===Ss||N.mode!=="play"&&n||(Ss=n,Fe.pause(n),n?gn.gameplayStop():N.mode==="play"&&gn.gameplayStart(),At.duck(n),aa=performance.now())}function Od(n){requestAnimationFrame(Od);let t=(n-aa)/1e3;if(aa=n,G_)return;C_(t);let e=Ht(t,5e-4,.1),i=Math.ceil(e/(1/60)-.05)||1;if(!Ss)for(let s=0;s<i;s++)k_(e/i);Fd(Ss?1e-4:e)}An.onFirst=()=>At.unlock();addEventListener("touchend",()=>At.unlock());addEventListener("click",()=>At.unlock());document.addEventListener("visibilitychange",()=>{At.hidden(document.hidden),aa=performance.now(),document.hidden&&N&&N.mode==="play"&&N.t>0&&rl(!0)});addEventListener("keydown",n=>{n.repeat||n.ctrlKey||n.metaKey||!N||(n.code==="KeyP"?rl(!Ss):n.code==="KeyQ"?$h("smoke"):n.code==="KeyF"&&$h("treat"))});gn.onMute(n=>At.mute(n||zt.mute));At.mute(zt.mute);Fe.on={again:async()=>{await gn.breakAd(),Fe.hideResults(),sl()},play:()=>{sl(),At.play("win",.25)},menu:()=>{Ss&&(rl(!1),(Yt.items.length||L.state!=="sleep")&&(zt.stars=0,_s())),Fe.hideResults(),zd()},pause:n=>rl(n),gadget:n=>$h(n),gad:n=>{let t=fr[n];return zt.gad[n]>=t.max||zt.coins<t.cost?(At.play("no",1),!1):(zt.coins-=t.cost,zt.gad[n]++,_s(),At.play("buy",1),!0)},hat:n=>{if(n&&!zt.hats[n]){if(zt.coins<oi[n].cost)return At.play("no",1),!1;zt.coins-=oi[n].cost,zt.hats[n]=1,At.play("buy",1)}else At.play("tap",1);return zt.hat=zt.hat===n?"":n,Cd(zt.hat),_s(),ys=1.6,!0},grab:()=>{An.grabQ=.18,At.unlock()},mute:()=>(zt.mute=!zt.mute,At.mute(zt.mute),_s(),zt.mute),buy:(n,t)=>zt.coins<t?(At.play("no",1),!1):(zt.coins-=t,zt.up[n]++,_s(),At.play("buy",1),!0),sound:(n,t,e)=>At.play(n,t,e)};gn.init().then(async()=>{try{await Promise.race([document.fonts.load("20px 'Lilita One'"),new Promise(n=>setTimeout(n,800))])}catch{}zt.rounds>0?zd():sl(),zn.compile(rn,Rn),Fd(.016),gn.loadingDone(),document.getElementById("load").classList.add("gone"),aa=performance.now(),requestAnimationFrame(Od)});})();
