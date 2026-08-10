(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="169",gu=0,Cl=1,_u=2,Qc=1,th=2,Un=3,Wn=0,Xe=1,We=2,Hn=0,Qi=1,bn=2,Rl=3,ca=4,vu=5,Mi=100,xu=101,Mu=102,Su=103,yu=104,wu=200,bu=201,Eu=202,Tu=203,ha=204,ua=205,Au=206,Cu=207,Ru=208,Pu=209,Lu=210,Iu=211,Du=212,Uu=213,Nu=214,da=0,fa=1,pa=2,is=3,ma=4,ga=5,_a=6,va=7,eh=0,Fu=1,Ou=2,oi=0,nh=1,ih=2,sh=3,ol=4,Bu=5,rh=6,oh=7,ah=300,ss=301,rs=302,xa=303,Ma=304,Xr=306,Me=1e3,wn=1001,Sa=1002,un=1003,zu=1004,Vs=1005,gn=1006,no=1007,wi=1008,Xn=1009,lh=1010,ch=1011,Ds=1012,al=1013,bi=1014,zn=1015,Gn=1016,ll=1017,cl=1018,os=1020,hh=35902,uh=1021,dh=1022,vn=1023,fh=1024,ph=1025,ts=1026,as=1027,mh=1028,hl=1029,gh=1030,ul=1031,dl=1033,Er=33776,Tr=33777,Ar=33778,Cr=33779,ya=35840,wa=35841,ba=35842,Ea=35843,Ta=36196,Aa=37492,Ca=37496,Ra=37808,Pa=37809,La=37810,Ia=37811,Da=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,Ba=37817,za=37818,ka=37819,Ha=37820,Ga=37821,Rr=36492,Va=36494,Wa=36495,_h=36283,Xa=36284,Ya=36285,qa=36286,ku=3200,Hu=3201,vh=0,Gu=1,ri="",te="srgb",ai="srgb-linear",fl="display-p3",Yr="display-p3-linear",Ur="linear",me="srgb",Nr="rec709",Fr="p3",Ti=7680,Pl=519,Vu=512,Wu=513,Xu=514,xh=515,Yu=516,qu=517,$u=518,ju=519,$a=35044,Ll="300 es",kn=2e3,Or=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const es=Math.PI/180,Us=180/Math.PI;function Vn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function pl(i,t){return(i%t+t)%t}function Ku(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ju(i,t,e){return i!==t?(e-i)/(t-i):0}function Rs(i,t,e){return(1-e)*i+e*t}function Zu(i,t,e,n){return Rs(i,t,1-Math.exp(-e*n))}function Qu(i,t=1){return t-Math.abs(pl(i,t*2)-t)}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function id(i,t){return i+Math.random()*(t-i)}function sd(i){return i*(.5-Math.random())}function rd(i){i!==void 0&&(Il=i);let t=Il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function od(i){return i*es}function ad(i){return i*Us}function ld(i){return(i&i-1)===0&&i!==0}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ud(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hn={DEG2RAD:es,RAD2DEG:Us,generateUUID:Vn,clamp:Pe,euclideanModulo:pl,mapLinear:Ku,inverseLerp:Ju,lerp:Rs,damp:Zu,pingpong:Qu,smoothstep:td,smootherstep:ed,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:rd,degToRad:od,radToDeg:ad,isPowerOfTwo:ld,ceilPowerOfTwo:cd,floorPowerOfTwo:hd,setQuaternionFromProperEuler:ud,normalize:ce,denormalize:_n};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,r,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],g=s[0],f=s[3],m=s[6],x=s[1],v=s[4],M=s[7],A=s[2],b=s[5],y=s[8];return r[0]=o*g+a*x+l*A,r[3]=o*f+a*v+l*b,r[6]=o*m+a*M+l*y,r[1]=c*g+h*x+u*A,r[4]=c*f+h*v+u*b,r[7]=c*m+h*M+u*y,r[2]=d*g+p*x+_*A,r[5]=d*f+p*v+_*b,r[8]=d*m+p*M+_*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,_=e*u+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const io=new Kt;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){const i=Br("canvas");return i.style.display="block",i}const Dl={};function Pr(i){i in Dl||(Dl[i]=!0,console.warn(i))}function fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function pd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function md(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ul=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nl=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vs={[ai]:{transfer:Ur,primaries:Nr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[te]:{transfer:me,primaries:Nr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Yr]:{transfer:Ur,primaries:Fr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Nl),fromReference:i=>i.applyMatrix3(Ul)},[fl]:{transfer:me,primaries:Fr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Nl),fromReference:i=>i.applyMatrix3(Ul).convertLinearToSRGB()}},gd=new Set([ai,Yr]),se={enabled:!0,_workingColorSpace:ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!gd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=vs[t].toReference,s=vs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return vs[i].primaries},getTransfer:function(i){return i===ri?Ur:vs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(vs[t].luminanceCoefficients)}};function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class _d{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Br("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vd=0;class Sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ro(s[o].image)):r.push(ro(s[o]))}else r=ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xd=0;class Je extends ds{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=wn,s=wn,r=gn,o=wi,a=vn,l=Xn,c=Je.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Vn(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Me:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Me:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=ah;Je.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],_=l[9],g=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,M=(p+1)/2,A=(m+1)/2,b=(h+d)/4,y=(u+g)/4,P=(_+f)/4;return v>M&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=y/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=y/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((f-_)*(f-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-_)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Md extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends Md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yh extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sd extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==p||h!==_){let f=1-a;const m=l*d+c*p+h*_+u*g,x=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const A=Math.sqrt(v),b=Math.atan2(A,m*x);f=Math.sin(f*b)/A,a=Math.sin(a*b)/A}const M=a*x;if(l=l*f+d*M,c=c*f+p*M,h=h*f+_*M,u=u*f+g*M,f===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*p-c*d,t[e+1]=l*_+h*d+c*u-a*p,t[e+2]=c*_+h*p+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"YZX":this._x=d*h*u+c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u-d*p*_;break;case"XZY":this._x=d*h*u-c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new R,Fl=new Hs;class qn{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Xs.subVectors(this.max,xs),Ci.subVectors(t.a,xs),Ri.subVectors(t.b,xs),Pi.subVectors(t.c,xs),jn.subVectors(Ri,Ci),Kn.subVectors(Pi,Ri),hi.subVectors(Ci,Pi);let e=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-hi.z,hi.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-hi.y,hi.x,0];return!ao(e,Ci,Ri,Pi,Xs)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,Ci,Ri,Pi,Xs))?!1:(Ys.crossVectors(jn,Kn),e=[Ys.x,Ys.y,Ys.z],ao(e,Ci,Ri,Pi,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new R,new R,new R,new R,new R,new R,new R,new R],fn=new R,Ws=new qn,Ci=new R,Ri=new R,Pi=new R,jn=new R,Kn=new R,hi=new R,xs=new R,Xs=new R,Ys=new R,ui=new R;function ao(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ui.fromArray(i,r);const a=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const yd=new qn,Ms=new R,lo=new R;class Gs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(lo)),this.expandByPoint(Ms.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new R,co=new R,qs=new R,Jn=new R,ho=new R,$s=new R,uo=new R;class qr{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){co.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(co);const r=t.distanceTo(e)*.5,o=-this.direction.dot(qs),a=Jn.dot(this.direction),l=-Jn.dot(qs),c=Jn.lengthSq(),h=Math.abs(1-o*o);let u,d,p,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){const g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(co).addScaledVector(qs,d),p}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){ho.subVectors(e,t),$s.subVectors(n,t),uo.crossVectors(ho,$s);let o=this.direction.dot(uo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,t);const l=a*this.direction.dot($s.crossVectors(Jn,$s));if(l<0)return null;const c=a*this.direction.dot(ho.cross(Jn));if(c<0||l+c>o)return null;const h=-a*Jn.dot(uo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,_,g,f){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,_,g,f)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,_,g,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=_,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+_,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,bd)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Zn.crossVectors(n,en),Zn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Zn.crossVectors(n,en)),Zn.normalize(),js.crossVectors(en,Zn),s[0]=Zn.x,s[4]=js.x,s[8]=en.x,s[1]=Zn.y,s[5]=js.y,s[9]=en.y,s[2]=Zn.z,s[6]=js.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],g=n[6],f=n[10],m=n[14],x=n[3],v=n[7],M=n[11],A=n[15],b=s[0],y=s[4],P=s[8],U=s[12],S=s[1],E=s[5],F=s[9],k=s[13],W=s[2],J=s[6],z=s[10],Y=s[14],H=s[3],ut=s[7],ot=s[11],dt=s[15];return r[0]=o*b+a*S+l*W+c*H,r[4]=o*y+a*E+l*J+c*ut,r[8]=o*P+a*F+l*z+c*ot,r[12]=o*U+a*k+l*Y+c*dt,r[1]=h*b+u*S+d*W+p*H,r[5]=h*y+u*E+d*J+p*ut,r[9]=h*P+u*F+d*z+p*ot,r[13]=h*U+u*k+d*Y+p*dt,r[2]=_*b+g*S+f*W+m*H,r[6]=_*y+g*E+f*J+m*ut,r[10]=_*P+g*F+f*z+m*ot,r[14]=_*U+g*k+f*Y+m*dt,r[3]=x*b+v*S+M*W+A*H,r[7]=x*y+v*E+M*J+A*ut,r[11]=x*P+v*F+M*z+A*ot,r[15]=x*U+v*k+M*Y+A*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],_=t[3],g=t[7],f=t[11],m=t[15];return _*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+g*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+f*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],_=t[12],g=t[13],f=t[14],m=t[15],x=u*f*c-g*d*c+g*l*p-a*f*p-u*l*m+a*d*m,v=_*d*c-h*f*c-_*l*p+o*f*p+h*l*m-o*d*m,M=h*g*c-_*u*c+_*a*p-o*g*p-h*a*m+o*u*m,A=_*u*l-h*g*l-_*a*d+o*g*d+h*a*f-o*u*f,b=e*x+n*v+s*M+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/b;return t[0]=x*y,t[1]=(g*d*r-u*f*r-g*s*p+n*f*p+u*s*m-n*d*m)*y,t[2]=(a*f*r-g*l*r+g*s*c-n*f*c-a*s*m+n*l*m)*y,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*y,t[4]=v*y,t[5]=(h*f*r-_*d*r+_*s*p-e*f*p-h*s*m+e*d*m)*y,t[6]=(_*l*r-o*f*r-_*s*c+e*f*c+o*s*m-e*l*m)*y,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*y,t[8]=M*y,t[9]=(_*u*r-h*g*r-_*n*p+e*g*p+h*n*m-e*u*m)*y,t[10]=(o*g*r-_*a*r+_*n*c-e*g*c-o*n*m+e*a*m)*y,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*y,t[12]=A*y,t[13]=(h*g*s-_*u*s+_*n*d-e*g*d-h*n*f+e*u*f)*y,t[14]=(_*a*s-o*g*s-_*n*l+e*g*l+o*n*f-e*a*f)*y,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,_=r*u,g=o*h,f=o*u,m=a*u,x=l*c,v=l*h,M=l*u,A=n.x,b=n.y,y=n.z;return s[0]=(1-(g+m))*A,s[1]=(p+M)*A,s[2]=(_-v)*A,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(d+m))*b,s[6]=(f+x)*b,s[7]=0,s[8]=(_+v)*y,s[9]=(f-x)*y,s[10]=(1-(d+g))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);const c=1/r,h=1/o,u=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(a===kn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,p=(n+s)*h;let _,g;if(a===kn)_=(o+r)*u,g=-2*u;else if(a===Or)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new R,pn=new fe,wd=new R(0,0,0),bd=new R(1,1,1),Zn=new R,js=new R,en=new R,Ol=new fe,Bl=new Hs;class Tn{constructor(t=0,e=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ed=0;const zl=new R,Ii=new Hs,Ln=new fe,Ks=new R,Ss=new R,Td=new R,Ad=new Hs,kl=new R(1,0,0),Hl=new R(0,1,0),Gl=new R(0,0,1),Vl={type:"added"},Cd={type:"removed"},Di={type:"childadded",child:null},fo={type:"childremoved",child:null};class Ce extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new R,e=new Tn,n=new Hs,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Kt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Hl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Hl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ss,Ks,this.up):Ln.lookAt(Ks,Ss,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new R(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new R,In=new R,po=new R,Dn=new R,Ui=new R,Ni=new R,Wl=new R,mo=new R,go=new R,_o=new R,vo=new de,xo=new de,Mo=new de;class rn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),In.subVectors(n,e),po.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(In),l=mn.dot(po),c=In.dot(In),h=In.dot(po),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return vo.setScalar(0),xo.setScalar(0),Mo.setScalar(0),vo.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vo,r.x),o.addScaledVector(xo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),In.subVectors(t,e),mn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),mn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),mo.subVectors(t,n);const l=Ui.dot(mo),c=Ni.dot(mo);if(l<=0&&c<=0)return e.copy(n);go.subVectors(t,s);const h=Ui.dot(go),u=Ni.dot(go);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ui,o);_o.subVectors(t,r);const p=Ui.dot(_o),_=Ni.dot(_o);if(_>=0&&p<=_)return e.copy(r);const g=p*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Ni,a);const f=h*_-p*u;if(f<=0&&u-h>=0&&p-_>=0)return Wl.subVectors(r,s),a=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(Wl,a);const m=1/(f+g+d);return o=g*m,a=d*m,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function So(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=pl(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=So(o,r,t+1/3),this.g=So(o,r,t),this.b=So(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const n=wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return se.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Pe(Ge.r*255,0,255))*65536+Math.round(Pe(Ge.g*255,0,255))*256+Math.round(Pe(Ge.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=te){se.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Js);const n=Rs(Qn.h,Js.h,e),s=Rs(Qn.s,Js.s,e),r=Rs(Qn.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Nt;Nt.NAMES=wh;let Rd=0;class li extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Qi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new R,Zs=new mt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}}class bh extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Eh extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pd=0;const cn=new fe,yo=new Ce,Fi=new R,nn=new qn,ys=new qn,De=new R;class Re extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Eh:bh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return yo.lookAt(t),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ae(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,ys.min),nn.expandByPoint(De),De.addVectors(nn.max,ys.max),nn.expandByPoint(De)):(nn.expandByPoint(ys.min),nn.expandByPoint(ys.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),De.add(Fi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new mt,p=new mt,_=new mt,g=new R,f=new R;function m(P,U,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,U),_.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),_.sub(d);const E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(E),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(E),a[P].add(g),a[U].add(g),a[S].add(g),l[P].add(f),l[U].add(f),l[S].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,U=x.length;P<U;++P){const S=x[P],E=S.start,F=S.count;for(let k=E,W=E+F;k<W;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const v=new R,M=new R,A=new R,b=new R;function y(P){A.fromBufferAttribute(s,P),b.copy(A);const U=a[P];v.copy(U),v.sub(A.multiplyScalar(A.dot(U))).normalize(),M.crossVectors(b,U);const E=M.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,E)}for(let P=0,U=x.length;P<U;++P){const S=x[P],E=S.start,F=S.count;for(let k=E,W=E+F;k<W;k+=3)y(t.getX(k+0)),y(t.getX(k+1)),y(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),g=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,_=0;for(let g=0,f=l.length;g<f;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)d[_++]=c[p++]}return new ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new fe,di=new qr,Qs=new Gs,Yl=new R,tr=new R,er=new R,nr=new R,wo=new R,ir=new R,ql=new R,sr=new R;class I extends Ce{constructor(t=new Re,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(wo.fromBufferAttribute(u,t),o?ir.addScaledVector(wo,h):ir.addScaledVector(wo.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(Qs.containsPoint(di.origin)===!1&&(di.intersectSphere(Qs,Yl)===null||di.origin.distanceToSquared(Yl)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),di.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const f=d[_],m=o[f.materialIndex],x=Math.max(f.start,p.start),v=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,A=v;M<A;M+=3){const b=a.getX(M),y=a.getX(M+1),P=a.getX(M+2);s=rr(this,m,t,n,c,h,u,b,y,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let f=_,m=g;f<m;f+=3){const x=a.getX(f),v=a.getX(f+1),M=a.getX(f+2);s=rr(this,o,t,n,c,h,u,x,v,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const f=d[_],m=o[f.materialIndex],x=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,A=v;M<A;M+=3){const b=M,y=M+1,P=M+2;s=rr(this,m,t,n,c,h,u,b,y,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let f=_,m=g;f<m;f+=3){const x=f,v=f+1,M=f+2;s=rr(this,o,t,n,c,h,u,x,v,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function Ld(i,t,e,n,s,r,o,a){let l;if(t.side===Xe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wn,a),l===null)return null;sr.copy(a),sr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,tr),i.getVertexPosition(l,er),i.getVertexPosition(c,nr);const h=Ld(i,t,e,n,tr,er,nr,ql);if(h){const u=new R;rn.getBarycoord(ql,tr,er,nr,u),s&&(h.uv=rn.getInterpolatedAttribute(s,a,l,c,u,new mt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,a,l,c,u,new mt)),o&&(h.normal=rn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};rn.getNormal(tr,er,nr,d.normal),h.face=d,h.barycoord=u}return h}class Mt extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function _(g,f,m,x,v,M,A,b,y,P,U){const S=M/y,E=A/P,F=M/2,k=A/2,W=b/2,J=y+1,z=P+1;let Y=0,H=0;const ut=new R;for(let ot=0;ot<z;ot++){const dt=ot*E-k;for(let Ft=0;Ft<J;Ft++){const Wt=Ft*S-F;ut[g]=Wt*x,ut[f]=dt*v,ut[m]=W,c.push(ut.x,ut.y,ut.z),ut[g]=0,ut[f]=0,ut[m]=b>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Ft/y),u.push(1-ot/P),Y+=1}}for(let ot=0;ot<P;ot++)for(let dt=0;dt<y;dt++){const Ft=d+dt+J*ot,Wt=d+dt+J*(ot+1),K=d+(dt+1)+J*(ot+1),q=d+(dt+1)+J*ot;l.push(Ft,Wt,q),l.push(Wt,K,q),H+=6}a.addGroup(p,H,U),p+=H,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=ls(i[e]);for(const s in n)t[s]=n[s]}return t}function Id(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Ns={clone:ls,merge:$e};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ah extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new R,$l=new mt,jl=new mt;class sn extends Ah{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,$l,jl),e.subVectors(jl,$l)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(es*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,Bi=1;class Nd extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Oi,Bi,t,e);s.layers=this.layers,this.add(s);const r=new sn(Oi,Bi,t,e);r.layers=this.layers,this.add(r);const o=new sn(Oi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new sn(Oi,Bi,t,e);a.layers=this.layers,this.add(a);const l=new sn(Oi,Bi,t,e);l.layers=this.layers,this.add(l);const c=new sn(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ch extends Je{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fd extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Hn});r.uniforms.tEquirect.value=e;const o=new I(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=gn),new Nd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const bo=new R,Od=new R,Bd=new Kt;class _i{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=bo.subVectors(n,e).cross(Od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bd.getNormalMatrix(t),s=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Gs,or=new R;class gl{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],_=s[9],g=s[10],f=s[11],m=s[12],x=s[13],v=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,f-p,M-m).normalize(),n[1].setComponents(l+r,d+c,f+p,M+m).normalize(),n[2].setComponents(l+o,d+h,f+_,M+x).normalize(),n[3].setComponents(l-o,d-h,f-_,M-x).normalize(),n[4].setComponents(l-a,d-u,f-g,M-v).normalize(),e===kn)n[5].setComponents(l+a,d+u,f+g,M+v).normalize();else if(e===Or)n[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(or.x=s.normal.x>0?t.max.x:t.min.x,or.y=s.normal.y>0?t.max.y:t.min.y,or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){const _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){const g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Ye extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],_=[],g=[],f=[];for(let m=0;m<h;m++){const x=m*d-o;for(let v=0;v<c;v++){const M=v*u-r;_.push(M,-x,0),g.push(0,0,1),f.push(v/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const v=x+c*m,M=x+c*(m+1),A=x+1+c*(m+1),b=x+1+c*m;p.push(v,M,b),p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(g,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.widthSegments,t.heightSegments)}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hf=`#define PI 3.141592653589793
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
} // validated`,uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,zf=`struct PhysicalMaterial {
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
}`,kf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,Jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,f0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:kd,alphahash_pars_fragment:Hd,alphamap_fragment:Gd,alphamap_pars_fragment:Vd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:Yd,aomap_pars_fragment:qd,batching_pars_vertex:$d,batching_vertex:jd,begin_vertex:Kd,beginnormal_vertex:Jd,bsdfs:Zd,iridescence_fragment:Qd,bumpmap_pars_fragment:tf,clipping_planes_fragment:ef,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:of,color_pars_fragment:af,color_pars_vertex:lf,color_vertex:cf,common:hf,cube_uv_reflection_fragment:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:_f,colorspace_pars_fragment:vf,envmap_fragment:xf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:Sf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Df,envmap_vertex:wf,fog_vertex:bf,fog_pars_vertex:Ef,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Rf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Lf,lights_pars_begin:If,lights_toon_fragment:Uf,lights_toon_pars_fragment:Nf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:zf,lights_fragment_begin:kf,lights_fragment_maps:Hf,lights_fragment_end:Gf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:Yf,map_fragment:qf,map_pars_fragment:$f,map_particle_fragment:jf,map_particle_pars_fragment:Kf,metalnessmap_fragment:Jf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:Qf,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:op,normal_pars_vertex:ap,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:_p,dithering_fragment:vp,dithering_pars_fragment:xp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:wp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Ap,skinning_vertex:Cp,skinnormal_vertex:Rp,specularmap_fragment:Pp,specularmap_pars_fragment:Lp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Dp,transmission_fragment:Up,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:zp,background_vert:kp,background_frag:Hp,backgroundCube_vert:Gp,backgroundCube_frag:Vp,cube_vert:Wp,cube_frag:Xp,depth_vert:Yp,depth_frag:qp,distanceRGBA_vert:$p,distanceRGBA_frag:jp,equirect_vert:Kp,equirect_frag:Jp,linedashed_vert:Zp,linedashed_frag:Qp,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:o0,meshnormal_frag:a0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:v0,sprite_frag:x0},yt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},yn={basic:{uniforms:$e([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:$e([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:$e([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:$e([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:$e([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:$e([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:$e([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:$e([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:$e([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:$e([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:$e([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:$e([yt.common,yt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:$e([yt.lights,yt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yn.physical={uniforms:$e([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const ar={r:0,b:0,g:0},pi=new Tn,M0=new fe;function S0(i,t,e,n,s,r,o){const a=new Nt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function _(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function g(x){let v=!1;const M=_(x);M===null?m(a,l):M&&M.isColor&&(m(M,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(x,v){const M=_(v);M&&(M.isCubeTexture||M.mapping===Xr)?(h===void 0&&(h=new I(new Mt(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ls(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(v.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(pi)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==me,(u!==M||d!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new I(new Ye(2,2),new Ke({name:"BackgroundMaterial",uniforms:ls(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(ar,Th(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:g,addToRenderList:f}}function y0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,E,F,k,W){let J=!1;const z=u(k,F,E);r!==z&&(r=z,c(r.object)),J=p(S,k,F,W),J&&_(S,k,F,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(S,E,F,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,E,F){const k=F.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let J=W[E.id];J===void 0&&(J={},W[E.id]=J);let z=J[k];return z===void 0&&(z=d(l()),J[k]=z),z}function d(S){const E=[],F=[],k=[];for(let W=0;W<e;W++)E[W]=0,F[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function p(S,E,F,k){const W=r.attributes,J=E.attributes;let z=0;const Y=F.getAttributes();for(const H in Y)if(Y[H].location>=0){const ot=W[H];let dt=J[H];if(dt===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function _(S,E,F,k){const W={},J=E.attributes;let z=0;const Y=F.getAttributes();for(const H in Y)if(Y[H].location>=0){let ot=J[H];ot===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));const dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),W[H]=dt,z++}r.attributes=W,r.attributesNum=z,r.index=k}function g(){const S=r.newAttributes;for(let E=0,F=S.length;E<F;E++)S[E]=0}function f(S){m(S,0)}function m(S,E){const F=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;F[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),W[S]!==E&&(i.vertexAttribDivisor(S,E),W[S]=E)}function x(){const S=r.newAttributes,E=r.enabledAttributes;for(let F=0,k=E.length;F<k;F++)E[F]!==S[F]&&(i.disableVertexAttribArray(F),E[F]=0)}function v(S,E,F,k,W,J,z){z===!0?i.vertexAttribIPointer(S,E,F,W,J):i.vertexAttribPointer(S,E,F,k,W,J)}function M(S,E,F,k){g();const W=k.attributes,J=F.getAttributes(),z=E.defaultAttributeValues;for(const Y in J){const H=J[Y];if(H.location>=0){let ut=W[Y];if(ut===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ut!==void 0){const ot=ut.normalized,dt=ut.itemSize,Ft=t.get(ut);if(Ft===void 0)continue;const Wt=Ft.buffer,K=Ft.type,q=Ft.bytesPerElement,at=K===i.INT||K===i.UNSIGNED_INT||ut.gpuType===al;if(ut.isInterleavedBufferAttribute){const ft=ut.data,Ut=ft.stride,lt=ut.offset;if(ft.isInstancedInterleavedBuffer){for(let nt=0;nt<H.locationSize;nt++)m(H.location+nt,ft.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let nt=0;nt<H.locationSize;nt++)f(H.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let nt=0;nt<H.locationSize;nt++)v(H.location+nt,dt/H.locationSize,K,ot,Ut*q,(lt+dt/H.locationSize*nt)*q,at)}else{if(ut.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft,ut.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ft=0;ft<H.locationSize;ft++)f(H.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ft=0;ft<H.locationSize;ft++)v(H.location+ft,dt/H.locationSize,K,ot,dt*q,dt/H.locationSize*ft*q,at)}}else if(z!==void 0){const ot=z[Y];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(H.location,ot);break;case 3:i.vertexAttrib3fv(H.location,ot);break;case 4:i.vertexAttrib4fv(H.location,ot);break;default:i.vertexAttrib1fv(H.location,ot)}}}}x()}function A(){P();for(const S in n){const E=n[S];for(const F in E){const k=E[F];for(const W in k)h(k[W].object),delete k[W];delete E[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const E=n[S.id];for(const F in E){const k=E[F];for(const W in k)h(k[W].object),delete k[W];delete E[F]}delete n[S.id]}function y(S){for(const E in n){const F=n[E];if(F[S.id]===void 0)continue;const k=F[S.id];for(const W in k)h(k[W].object),delete k[W];delete F[S.id]}}function P(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:f,disableUnusedAttributes:x}}function w0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g];for(let g=0;g<d.length;g++)e.update(_,n,d[g])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==vn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const P=y===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Xn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==zn&&!P)}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const y=t.get("EXT_clip_control");y.clipControlEXT(y.LOWER_LEFT_EXT,y.ZERO_TO_ONE_EXT)}const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:A,maxSamples:b}}function E0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new _i,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const _=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{const x=r?0:n,v=x*4;let M=m.clippingState||null;l.value=M,M=h(_,d,v,p);for(let A=0;A!==v;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,_){const g=u!==null?u.length:0;let f=null;if(g!==0){if(f=l.value,_!==!0||f===null){const m=p+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,M=p;v!==g;++v,M+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}function T0(i){let t=new WeakMap;function e(o,a){return a===xa?o.mapping=ss:a===Ma&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xa||a===Ma)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Fd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class _l extends Ah{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ki=4,Kl=[.125,.215,.35,.446,.526,.582],Si=20,Eo=new _l,Jl=new Nt;let To=null,Ao=0,Co=0,Ro=!1;const vi=(1+Math.sqrt(5))/2,zi=1/vi,Zl=[new R(-vi,zi,0),new R(vi,zi,0),new R(-zi,0,vi),new R(zi,0,vi),new R(0,vi,-zi),new R(0,vi,zi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class ja{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(To,Ao,Co),this._renderer.xr.enabled=Ro,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),To=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Gn,format:vn,colorSpace:ai,depthBuffer:!1},s=Ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,Eo)}_sceneToCubeUV(t,e,n,s){const a=new sn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jl),h.toneMapping=oi,h.autoClear=!1;const p=new Ue({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),_=new I(new Mt,p);let g=!1;const f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,g=!0):(p.color.copy(Jl),g=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const v=this._cubeSize;lr(s,x*v,m>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Eo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zl[(s-r-1)%Zl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Si-1),g=r/_,f=isFinite(r)?1+Math.floor(h*g):Si;f>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Si}`);const m=[];let x=0;for(let y=0;y<Si;++y){const P=y/g,U=Math.exp(-P*P/2);m.push(U),y===0?x+=U:y<f&&(x+=2*U)}for(let y=0;y<m.length;y++)m[y]=m[y]/x;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;const M=this._sizeLods[s],A=3*M*(s>v-Ki?s-v+Ki:0),b=4*(this._cubeSize-M);lr(e,A,b,3*M,2*M),l.setRenderTarget(e),l.render(u,Eo)}}function A0(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+Kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ki?l=Kl[o-i+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,g=3,f=2,m=1,x=new Float32Array(g*_*p),v=new Float32Array(f*_*p),M=new Float32Array(m*_*p);for(let b=0;b<p;b++){const y=b%3*2/3-1,P=b>2?0:-1,U=[y,P,0,y+2/3,P,0,y+2/3,P+1,0,y,P,0,y+2/3,P+1,0,y,P+1,0];x.set(U,g*_*b),v.set(d,f*_*b);const S=[b,b,b,b,b,b];M.set(S,m*_*b)}const A=new Re;A.setAttribute("position",new ze(x,g)),A.setAttribute("uv",new ze(v,f)),A.setAttribute("faceIndex",new ze(M,m)),t.push(A),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ql(i,t,e){const n=new xn(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){const n=new Float32Array(Si),s=new R(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function tc(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ec(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===xa||l===Ma,h=l===ss||l===rs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ja(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ja(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L0(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let f=0,m=g.length;f<m;f++)t.remove(g[f])}d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const _ in d)t.update(d[_],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const _ in p){const g=p[_];for(let f=0,m=g.length;f<m;f++)t.update(g[f],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,_=u.attributes.position;let g=0;if(p!==null){const x=p.array;g=p.version;for(let v=0,M=x.length;v<M;v+=3){const A=x[v+0],b=x[v+1],y=x[v+2];d.push(A,b,b,y,y,A)}}else if(_!==void 0){const x=_.array;g=_.version;for(let v=0,M=x.length/3-1;v<M;v+=3){const A=v+0,b=v+1,y=v+2;d.push(A,b,b,y,y,A)}}else return;const f=new(Mh(d)?Eh:bh)(d,1);f.version=g;const m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function I0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*o,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let f=0;for(let m=0;m<_;m++)f+=p[m];e.update(f,n,1)}function u(d,p,_,g){if(_===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/o,p[m],g[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,_);let m=0;for(let x=0;x<_;x++)m+=p[x];for(let x=0;x<g.length;x++)e.update(m,n,g[x])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){const n=new WeakMap,s=new de;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),g===!0&&(M=2),f===!0&&(M=3);let A=a.attributes.position.count*M,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const y=new Float32Array(A*b*4*u),P=new yh(y,A,b,u);P.type=zn,P.needsUpdate=!0;const U=M*4;for(let E=0;E<u;E++){const F=m[E],k=x[E],W=v[E],J=A*b*4*E;for(let z=0;z<F.count;z++){const Y=z*U;_===!0&&(s.fromBufferAttribute(F,z),y[J+Y+0]=s.x,y[J+Y+1]=s.y,y[J+Y+2]=s.z,y[J+Y+3]=0),g===!0&&(s.fromBufferAttribute(k,z),y[J+Y+4]=s.x,y[J+Y+5]=s.y,y[J+Y+6]=s.z,y[J+Y+7]=0),f===!0&&(s.fromBufferAttribute(W,z),y[J+Y+8]=s.x,y[J+Y+9]=s.y,y[J+Y+10]=s.z,y[J+Y+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new mt(A,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function N0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Ph extends Je{constructor(t,e,n,s,r,o,a,l,c,h=ts){if(h!==ts&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=bi),n===void 0&&h===as&&(n=os),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Lh=new Je,nc=new Ph(1,1),Ih=new yh,Dh=new Sd,Uh=new Ch,ic=[],sc=[],rc=new Float32Array(16),oc=new Float32Array(9),ac=new Float32Array(4);function fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ic[s];if(r===void 0&&(r=new Float32Array(s),ic[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=sc[t];e===void 0&&(e=new Int32Array(t),sc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function k0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;ac.set(n),i.uniformMatrix2fv(this.addr,!1,ac),Ie(e,n)}}function H0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;oc.set(n),i.uniformMatrix3fv(this.addr,!1,oc),Ie(e,n)}}function G0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;rc.set(n),i.uniformMatrix4fv(this.addr,!1,rc),Ie(e,n)}}function V0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function J0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nc.compareFunction=xh,r=nc):r=Lh,e.setTexture2D(t||r,s)}function Z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dh,s)}function Q0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uh,s)}function tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function em(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return H0;case 35676:return G0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return Y0;case 5125:return q0;case 36294:return $0;case 36295:return j0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tm}}function nm(i,t){i.uniform1fv(this.addr,t)}function im(i,t){const e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function sm(i,t){const e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function rm(i,t){const e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function om(i,t){const e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function am(i,t){const e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lm(i,t){const e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cm(i,t){i.uniform1iv(this.addr,t)}function hm(i,t){i.uniform2iv(this.addr,t)}function um(i,t){i.uniform3iv(this.addr,t)}function dm(i,t){i.uniform4iv(this.addr,t)}function fm(i,t){i.uniform1uiv(this.addr,t)}function pm(i,t){i.uniform2uiv(this.addr,t)}function mm(i,t){i.uniform3uiv(this.addr,t)}function gm(i,t){i.uniform4uiv(this.addr,t)}function _m(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lh,r[o])}function vm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dh,r[o])}function xm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uh,r[o])}function Mm(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ih,r[o])}function Sm(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return om;case 35675:return am;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Mm}}class ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=em(e.type)}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}}class bm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Po=/(\w+)(\])?(\[|\.)?/g;function lc(i,t){i.seq.push(t),i.map[t.id]=t}function Em(i,t,e){const n=i.name,s=n.length;for(Po.lastIndex=0;;){const r=Po.exec(n),o=Po.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lc(e,c===void 0?new ym(a,i,t):new wm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new bm(a),lc(e,u)),e=u}}}class Lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Em(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tm=37297;let Am=0;function Cm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Rm(i){const t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(i);let n;switch(t===e?n="":t===Fr&&e===Nr?n="LinearDisplayP3ToLinearSRGB":t===Nr&&e===Fr&&(n="LinearSRGBToLinearDisplayP3"),i){case ai:case Yr:return[n,"LinearTransferOETF"];case te:case fl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cm(i.getShaderSource(t),o)}else return s}function Pm(i,t){const e=Rm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Lm(i,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case sh:e="Cineon";break;case ol:e="ACESFilmic";break;case rh:e="AgX";break;case oh:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cr=new R;function Im(){se.getLuminanceCoefficients(cr);const i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Um(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cs(i){return i!==""}function uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(Fm,Bm)}const Om=new Map;function Bm(i,t){let e=jt[t];if(e===void 0){const n=Om.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ka(e)}const zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fc(i){return i.replace(zm,km)}function km(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Gm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function Wm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Fu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ym(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Hm(e),c=Gm(e),h=Vm(e),u=Wm(e),d=Xm(e),p=Dm(e),_=Um(r),g=s.createProgram();let f,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(f=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?Lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),o=Ka(o),o=uc(o,e),o=dc(o,e),a=Ka(a),a=uc(a,e),a=dc(a,e),o=fc(o),a=fc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=x+f+o,M=x+m+a,A=cc(s,s.VERTEX_SHADER,v),b=cc(s,s.FRAGMENT_SHADER,M);s.attachShader(g,A),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(E){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(A).trim(),W=s.getShaderInfoLog(b).trim();let J=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,b);else{const Y=hc(s,A,"vertex"),H=hc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+Y+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||W==="")&&(z=!1);z&&(E.diagnostics={runnable:J,programLog:F,vertexShader:{log:k,prefix:f},fragmentShader:{log:W,prefix:m}})}s.deleteShader(A),s.deleteShader(b),P=new Lr(s,g),U=Nm(s,g)}let P;this.getUniforms=function(){return P===void 0&&y(this),P};let U;this.getAttributes=function(){return U===void 0&&y(this),U};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Tm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Am++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=b,this}let qm=0;class $m{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jm(t),e.set(t,n)),n}}class jm{constructor(t){this.id=qm++,this.code=t,this.usedTimes=0}}function Km(i,t,e,n,s,r,o){const a=new ml,l=new $m,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,p=s.vertexTextures;let _=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,F,k,W){const J=k.fog,z=W.geometry,Y=S.isMeshStandardMaterial?k.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),ut=H&&H.mapping===Xr?H.image.height:null,ot=g[S.type];S.precision!==null&&(_=s.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));const dt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ft=dt!==void 0?dt.length:0;let Wt=0;z.morphAttributes.position!==void 0&&(Wt=1),z.morphAttributes.normal!==void 0&&(Wt=2),z.morphAttributes.color!==void 0&&(Wt=3);let K,q,at,ft;if(ot){const ke=yn[ot];K=ke.vertexShader,q=ke.fragmentShader}else K=S.vertexShader,q=S.fragmentShader,l.update(S),at=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);const Ut=i.getRenderTarget(),lt=W.isInstancedMesh===!0,nt=W.isBatchedMesh===!0,vt=!!S.map,Pt=!!S.matcap,L=!!H,X=!!S.aoMap,j=!!S.lightMap,it=!!S.bumpMap,et=!!S.normalMap,pt=!!S.displacementMap,tt=!!S.emissiveMap,C=!!S.metalnessMap,w=!!S.roughnessMap,B=S.anisotropy>0,Z=S.clearcoat>0,rt=S.dispersion>0,Q=S.iridescence>0,Ct=S.sheen>0,gt=S.transmission>0,xt=B&&!!S.anisotropyMap,qt=Z&&!!S.clearcoatMap,ct=Z&&!!S.clearcoatNormalMap,St=Z&&!!S.clearcoatRoughnessMap,Bt=Q&&!!S.iridescenceMap,Ht=Q&&!!S.iridescenceThicknessMap,Et=Ct&&!!S.sheenColorMap,Qt=Ct&&!!S.sheenRoughnessMap,$t=!!S.specularMap,he=!!S.specularColorMap,D=!!S.specularIntensityMap,Tt=gt&&!!S.transmissionMap,$=gt&&!!S.thicknessMap,st=!!S.gradientMap,wt=!!S.alphaMap,bt=S.alphaTest>0,Jt=!!S.alphaHash,we=!!S.extensions;let Ne=oi;S.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const ee={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:K,fragmentShader:q,defines:S.defines,customVertexShaderID:at,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:nt,batchingColor:nt&&W._colorsTexture!==null,instancing:lt,instancingColor:lt&&W.instanceColor!==null,instancingMorph:lt&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ai,alphaToCoverage:!!S.alphaToCoverage,map:vt,matcap:Pt,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:ut,aoMap:X,lightMap:j,bumpMap:it,normalMap:et,displacementMap:p&&pt,emissiveMap:tt,normalMapObjectSpace:et&&S.normalMapType===Gu,normalMapTangentSpace:et&&S.normalMapType===vh,metalnessMap:C,roughnessMap:w,anisotropy:B,anisotropyMap:xt,clearcoat:Z,clearcoatMap:qt,clearcoatNormalMap:ct,clearcoatRoughnessMap:St,dispersion:rt,iridescence:Q,iridescenceMap:Bt,iridescenceThicknessMap:Ht,sheen:Ct,sheenColorMap:Et,sheenRoughnessMap:Qt,specularMap:$t,specularColorMap:he,specularIntensityMap:D,transmission:gt,transmissionMap:Tt,thicknessMap:$,gradientMap:st,opaque:S.transparent===!1&&S.blending===Qi&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:Jt,combine:S.combine,mapUv:vt&&f(S.map.channel),aoMapUv:X&&f(S.aoMap.channel),lightMapUv:j&&f(S.lightMap.channel),bumpMapUv:it&&f(S.bumpMap.channel),normalMapUv:et&&f(S.normalMap.channel),displacementMapUv:pt&&f(S.displacementMap.channel),emissiveMapUv:tt&&f(S.emissiveMap.channel),metalnessMapUv:C&&f(S.metalnessMap.channel),roughnessMapUv:w&&f(S.roughnessMap.channel),anisotropyMapUv:xt&&f(S.anisotropyMap.channel),clearcoatMapUv:qt&&f(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&f(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&f(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&f(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&f(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(S.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&f(S.sheenRoughnessMap.channel),specularMapUv:$t&&f(S.specularMap.channel),specularColorMapUv:he&&f(S.specularColorMap.channel),specularIntensityMapUv:D&&f(S.specularIntensityMap.channel),transmissionMapUv:Tt&&f(S.transmissionMap.channel),thicknessMapUv:$&&f(S.thicknessMap.channel),alphaMapUv:wt&&f(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(et||B),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!z.attributes.uv&&(vt||wt),fog:!!J,useFog:S.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:W.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Wt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:vt&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===We,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function x(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const F in S.defines)E.push(F),E.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(v(E,S),M(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function v(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function M(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),S.push(a.mask)}function A(S){const E=g[S.type];let F;if(E){const k=yn[E];F=Ns.clone(k.uniforms)}else F=S.uniforms;return F}function b(S,E){let F;for(let k=0,W=h.length;k<W;k++){const J=h[k];if(J.cacheKey===E){F=J,++F.usedTimes;break}}return F===void 0&&(F=new Ym(i,E,S,r),h.push(F)),F}function y(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:A,acquireProgram:b,releaseProgram:y,releaseShaderCache:P,programs:h,dispose:U}}function Jm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,_,g,f){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:g,group:f},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=g,m.group=f),t++,m}function a(u,d,p,_,g,f){const m=o(u,d,p,_,g,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,d,p,_,g,f){const m=o(u,d,p,_,g,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Zm),n.length>1&&n.sort(d||mc),s.length>1&&s.sort(d||mc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Qm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gc,i.set(n,[o])):s>=r.length?(o=new gc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Nt};break;case"SpotLight":e={position:new R,direction:new R,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function eg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ng=0;function ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sg(i){const t=new tg,e=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,_=0,g=0,f=0,m=0,x=0,v=0,M=0,A=0,b=0,y=0;c.sort(ig);for(let U=0,S=c.length;U<S;U++){const E=c[U],F=E.color,k=E.intensity,W=E.distance,J=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],k);y++}else if(E.isDirectionalLight){const z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Y=E.shadow,H=e.get(E);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=E.shadow.matrix,x++}n.directional[p]=z,p++}else if(E.isSpotLight){const z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(F).multiplyScalar(k),z.distance=W,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[g]=z;const Y=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,Y.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[g]=Y.matrix,E.castShadow){const H=e.get(E);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=J,M++}g++}else if(E.isRectAreaLight){const z=t.get(E);z.color.copy(F).multiplyScalar(k),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=z,f++}else if(E.isPointLight){const z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){const Y=E.shadow,H=e.get(E);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=E.shadow.matrix,v++}n.point[_]=z,_++}else if(E.isHemisphereLight){const z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(k),z.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[m]=z,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==p||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==f||P.hemiLength!==m||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==M||P.numSpotMaps!==A||P.numLightProbes!==y)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=f,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=y,P.directionalLength=p,P.pointLength=_,P.spotLength=g,P.rectAreaLength=f,P.hemiLength=m,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=M,P.numSpotMaps=A,P.numLightProbes=y,n.version=ng++)}function l(c,h){let u=0,d=0,p=0,_=0,g=0;const f=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const v=c[m];if(v.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),u++}else if(v.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),p++}else if(v.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:n}}function _c(i){const t=new sg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function rg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _c(i),t.set(s,[a])):r>=o.length?(a=new _c(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class og extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ag extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const lg=`void main() {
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
}`;function hg(i,t,e){let n=new gl;const s=new mt,r=new mt,o=new de,a=new og({depthPacking:Hu}),l=new ag,c={},h=e.maxTextureSize,u={[Wn]:Xe,[Xe]:Wn,[We]:We},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:lg,fragmentShader:cg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new Re;_.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new I(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let m=this.type;this.render=function(b,y,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;const U=i.getRenderTarget(),S=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=m!==Un&&this.type===Un,W=m===Un&&this.type!==Un;for(let J=0,z=b.length;J<z;J++){const Y=b[J],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ut=H.getFrameExtents();if(s.multiply(ut),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,H.mapSize.y=r.y)),H.map===null||k===!0||W===!0){const dt=this.type!==Un?{minFilter:un,magFilter:un}:{};H.map!==null&&H.map.dispose(),H.map=new xn(s.x,s.y,dt),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const ot=H.getViewportCount();for(let dt=0;dt<ot;dt++){const Ft=H.getViewport(dt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),F.viewport(o),H.updateMatrices(Y,dt),n=H.getFrustum(),M(y,P,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===Un&&x(H,P),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(U,S,E)};function x(b,y){const P=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new xn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,P,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,P,p,g,null)}function v(b,y,P,U){let S=null;const E=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)S=E;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const F=S.uuid,k=y.uuid;let W=c[F];W===void 0&&(W={},c[F]=W);let J=W[k];J===void 0&&(J=S.clone(),W[k]=J,y.addEventListener("dispose",A)),S=J}if(S.visible=y.visible,S.wireframe=y.wireframe,U===Un?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:u[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=i.properties.get(S);F.light=P}return S}function M(b,y,P,U,S){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Un)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const k=t.update(b),W=b.material;if(Array.isArray(W)){const J=k.groups;for(let z=0,Y=J.length;z<Y;z++){const H=J[z],ut=W[H.materialIndex];if(ut&&ut.visible){const ot=v(b,ut,U,S);b.onBeforeShadow(i,b,y,P,k,ot,H),i.renderBufferDirect(P,null,k,ot,b,H),b.onAfterShadow(i,b,y,P,k,ot,H)}}}else if(W.visible){const J=v(b,W,U,S);b.onBeforeShadow(i,b,y,P,k,J,null),i.renderBufferDirect(P,null,k,J,b,null),b.onAfterShadow(i,b,y,P,k,J,null)}}const F=b.children;for(let k=0,W=F.length;k<W;k++)M(F[k],y,P,U,S)}function A(b){b.target.removeEventListener("dispose",A);for(const P in c){const U=c[P],S=b.target.uuid;S in U&&(U[S].dispose(),delete U[S])}}}const ug={[da]:fa,[pa]:_a,[ma]:va,[is]:ga,[fa]:da,[_a]:pa,[va]:ma,[ga]:is};function dg(i){function t(){let D=!1;const Tt=new de;let $=null;const st=new de(0,0,0,0);return{setMask:function(wt){$!==wt&&!D&&(i.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){D=wt},setClear:function(wt,bt,Jt,we,Ne){Ne===!0&&(wt*=we,bt*=we,Jt*=we),Tt.set(wt,bt,Jt,we),st.equals(Tt)===!1&&(i.clearColor(wt,bt,Jt,we),st.copy(Tt))},reset:function(){D=!1,$=null,st.set(-1,0,0,0)}}}function e(){let D=!1,Tt=!1,$=null,st=null,wt=null;return{setReversed:function(bt){Tt=bt},setTest:function(bt){bt?at(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(bt){$!==bt&&!D&&(i.depthMask(bt),$=bt)},setFunc:function(bt){if(Tt&&(bt=ug[bt]),st!==bt){switch(bt){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=bt}},setLocked:function(bt){D=bt},setClear:function(bt){wt!==bt&&(i.clearDepth(bt),wt=bt)},reset:function(){D=!1,$=null,st=null,wt=null}}}function n(){let D=!1,Tt=null,$=null,st=null,wt=null,bt=null,Jt=null,we=null,Ne=null;return{setTest:function(ee){D||(ee?at(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(ee){Tt!==ee&&!D&&(i.stencilMask(ee),Tt=ee)},setFunc:function(ee,ke,ht){($!==ee||st!==ke||wt!==ht)&&(i.stencilFunc(ee,ke,ht),$=ee,st=ke,wt=ht)},setOp:function(ee,ke,ht){(bt!==ee||Jt!==ke||we!==ht)&&(i.stencilOp(ee,ke,ht),bt=ee,Jt=ke,we=ht)},setLocked:function(ee){D=ee},setClear:function(ee){Ne!==ee&&(i.clearStencil(ee),Ne=ee)},reset:function(){D=!1,Tt=null,$=null,st=null,wt=null,bt=null,Jt=null,we=null,Ne=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],p=null,_=!1,g=null,f=null,m=null,x=null,v=null,M=null,A=null,b=new Nt(0,0,0),y=0,P=!1,U=null,S=null,E=null,F=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,z=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=z>=2);let H=null,ut={};const ot=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Ft=new de().fromArray(ot),Wt=new de().fromArray(dt);function K(D,Tt,$,st){const wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(D,bt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<$;Jt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Tt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}const q={};q[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),at(i.DEPTH_TEST),r.setFunc(is),j(!1),it(Cl),at(i.CULL_FACE),L(Hn);function at(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function ft(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function Ut(D,Tt){return h[D]!==Tt?(i.bindFramebuffer(D,Tt),h[D]=Tt,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Tt),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function lt(D,Tt){let $=d,st=!1;if(D){$=u.get(Tt),$===void 0&&($=[],u.set(Tt,$));const wt=D.textures;if($.length!==wt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Jt=wt.length;bt<Jt;bt++)$[bt]=i.COLOR_ATTACHMENT0+bt;$.length=wt.length,st=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,st=!0);st&&i.drawBuffers($)}function nt(D){return p!==D?(i.useProgram(D),p=D,!0):!1}const vt={[Mi]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};vt[Su]=i.MIN,vt[yu]=i.MAX;const Pt={[wu]:i.ZERO,[bu]:i.ONE,[Eu]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Au]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,Tt,$,st,wt,bt,Jt,we,Ne,ee){if(D===Hn){_===!0&&(ft(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),D!==vu){if(D!==g||ee!==P){if((f!==Mi||v!==Mi)&&(i.blendEquation(i.FUNC_ADD),f=Mi,v=Mi),ee)switch(D){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ca:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ca:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,x=null,M=null,A=null,b.set(0,0,0),y=0,g=D,P=ee}return}wt=wt||Tt,bt=bt||$,Jt=Jt||st,(Tt!==f||wt!==v)&&(i.blendEquationSeparate(vt[Tt],vt[wt]),f=Tt,v=wt),($!==m||st!==x||bt!==M||Jt!==A)&&(i.blendFuncSeparate(Pt[$],Pt[st],Pt[bt],Pt[Jt]),m=$,x=st,M=bt,A=Jt),(we.equals(b)===!1||Ne!==y)&&(i.blendColor(we.r,we.g,we.b,Ne),b.copy(we),y=Ne),g=D,P=!1}function X(D,Tt){D.side===We?ft(i.CULL_FACE):at(i.CULL_FACE);let $=D.side===Xe;Tt&&($=!$),j($),D.blending===Qi&&D.transparent===!1?L(Hn):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function it(D){D!==gu?(at(i.CULL_FACE),D!==S&&(D===Cl?i.cullFace(i.BACK):D===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),S=D}function et(D){D!==E&&(J&&i.lineWidth(D),E=D)}function pt(D,Tt,$){D?(at(i.POLYGON_OFFSET_FILL),(F!==Tt||k!==$)&&(i.polygonOffset(Tt,$),F=Tt,k=$)):ft(i.POLYGON_OFFSET_FILL)}function tt(D){D?at(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function C(D){D===void 0&&(D=i.TEXTURE0+W-1),H!==D&&(i.activeTexture(D),H=D)}function w(D,Tt,$){$===void 0&&(H===null?$=i.TEXTURE0+W-1:$=H);let st=ut[$];st===void 0&&(st={type:void 0,texture:void 0},ut[$]=st),(st.type!==D||st.texture!==Tt)&&(H!==$&&(i.activeTexture($),H=$),i.bindTexture(D,Tt||q[D]),st.type=D,st.texture=Tt)}function B(){const D=ut[H];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ht(D){Ft.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ft.copy(D))}function Et(D){Wt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Wt.copy(D))}function Qt(D,Tt){let $=l.get(Tt);$===void 0&&($=new WeakMap,l.set(Tt,$));let st=$.get(D);st===void 0&&(st=i.getUniformBlockIndex(Tt,D.name),$.set(D,st))}function $t(D,Tt){const st=l.get(Tt).get(D);a.get(Tt)!==st&&(i.uniformBlockBinding(Tt,st,D.__bindingPointIndex),a.set(Tt,st))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},H=null,ut={},h={},u=new WeakMap,d=[],p=null,_=!1,g=null,f=null,m=null,x=null,v=null,M=null,A=null,b=new Nt(0,0,0),y=0,P=!1,U=null,S=null,E=null,F=null,k=null,Ft.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:at,disable:ft,bindFramebuffer:Ut,drawBuffers:lt,useProgram:nt,setBlending:L,setMaterial:X,setFlipSided:j,setCullFace:it,setLineWidth:et,setPolygonOffset:pt,setScissorTest:tt,activeTexture:C,bindTexture:w,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:rt,texImage2D:St,texImage3D:Bt,updateUBOMapping:Qt,uniformBlockBinding:$t,texStorage2D:qt,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:gt,compressedTexSubImage3D:xt,scissor:Ht,viewport:Et,reset:he}}function vc(i,t,e,n){const s=fg(n);switch(e){case uh:return i*t;case fh:return i*t;case ph:return i*t*2;case mh:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case ul:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case dl:return i*t*4/s.components*s.byteLength;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case ya:case ba:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Va:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(i){switch(i){case Xn:case lh:return{byteLength:1,components:1};case Ds:case ch:case Gn:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case bi:case al:case zn:return{byteLength:4,components:1};case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function pg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,w){return p?new OffscreenCanvas(C,w):Br("canvas")}function g(C,w,B){let Z=1;const rt=tt(C);if((rt.width>B||rt.height>B)&&(Z=B/Math.max(rt.width,rt.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Q=Math.floor(Z*rt.width),Ct=Math.floor(Z*rt.height);u===void 0&&(u=_(Q,Ct));const gt=w?_(Q,Ct):u;return gt.width=Q,gt.height=Ct,gt.getContext("2d").drawImage(C,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Ct+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function f(C){return C.generateMipmaps&&C.minFilter!==un&&C.minFilter!==gn}function m(C){i.generateMipmap(C)}function x(C,w,B,Z,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=w;if(w===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),w===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){const Ct=rt?Ur:se.getTransfer(Z);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=Ct===me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(C,w){let B;return C?w===null||w===bi||w===os?B=i.DEPTH24_STENCIL8:w===zn?B=i.DEPTH32F_STENCIL8:w===Ds&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===os?B=i.DEPTH_COMPONENT24:w===zn?B=i.DEPTH_COMPONENT32F:w===Ds&&(B=i.DEPTH_COMPONENT16),B}function M(C,w){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){const w=C.target;w.removeEventListener("dispose",A),y(w),w.isVideoTexture&&h.delete(w)}function b(C){const w=C.target;w.removeEventListener("dispose",b),U(w)}function y(C){const w=n.get(C);if(w.__webglInit===void 0)return;const B=C.source,Z=d.get(B);if(Z){const rt=Z[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&P(C),Object.keys(Z).length===0&&d.delete(B)}n.remove(C)}function P(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const B=C.source,Z=d.get(B);delete Z[w.__cacheKey],o.memory.textures--}function U(C){const w=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let rt=0;rt<w.__webglFramebuffer[Z].length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[Z][rt]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=C.textures;for(let Z=0,rt=B.length;Z<rt;Z++){const Q=n.get(B[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(B[Z])}n.remove(C)}let S=0;function E(){S=0}function F(){const C=S;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),S+=1,C}function k(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function W(C,w){const B=n.get(C);if(C.isVideoTexture&&et(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(B,C,w);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function J(C,w){const B=n.get(C);if(C.version>0&&B.__version!==C.version){Wt(B,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function z(C,w){const B=n.get(C);if(C.version>0&&B.__version!==C.version){Wt(B,C,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function Y(C,w){const B=n.get(C);if(C.version>0&&B.__version!==C.version){K(B,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}const H={[Me]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},ut={[un]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},ot={[Vu]:i.NEVER,[ju]:i.ALWAYS,[Wu]:i.LESS,[xh]:i.LEQUAL,[Xu]:i.EQUAL,[$u]:i.GEQUAL,[Yu]:i.GREATER,[qu]:i.NOTEQUAL};function dt(C,w){if(w.type===zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===gn||w.magFilter===no||w.magFilter===Vs||w.magFilter===wi||w.minFilter===gn||w.minFilter===no||w.minFilter===Vs||w.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,H[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,H[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,H[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==Vs&&w.minFilter!==wi||w.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ft(C,w){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));const Z=w.source;let rt=d.get(Z);rt===void 0&&(rt={},d.set(Z,rt));const Q=k(w);if(Q!==C.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),rt[Q].usedTimes++;const Ct=rt[C.__cacheKey];Ct!==void 0&&(rt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&P(w)),C.__cacheKey=Q,C.__webglTexture=rt[Q].texture}return B}function Wt(C,w,B){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);const rt=Ft(C,w),Q=w.source;e.bindTexture(Z,C.__webglTexture,i.TEXTURE0+B);const Ct=n.get(Q);if(Q.version!==Ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+B);const gt=se.getPrimaries(se.workingColorSpace),xt=w.colorSpace===ri?null:se.getPrimaries(w.colorSpace),qt=w.colorSpace===ri||gt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ct=g(w.image,!1,s.maxTextureSize);ct=pt(w,ct);const St=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type);let Ht=x(w.internalFormat,St,Bt,w.colorSpace,w.isVideoTexture);dt(Z,w);let Et;const Qt=w.mipmaps,$t=w.isVideoTexture!==!0,he=Ct.__version===void 0||rt===!0,D=Q.dataReady,Tt=M(w,ct);if(w.isDepthTexture)Ht=v(w.format===as,w.type),he&&($t?e.texStorage2D(i.TEXTURE_2D,1,Ht,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ht,ct.width,ct.height,0,St,Bt,null));else if(w.isDataTexture)if(Qt.length>0){$t&&he&&e.texStorage2D(i.TEXTURE_2D,Tt,Ht,Qt[0].width,Qt[0].height);for(let $=0,st=Qt.length;$<st;$++)Et=Qt[$],$t?D&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,St,Bt,Et.data):e.texImage2D(i.TEXTURE_2D,$,Ht,Et.width,Et.height,0,St,Bt,Et.data);w.generateMipmaps=!1}else $t?(he&&e.texStorage2D(i.TEXTURE_2D,Tt,Ht,ct.width,ct.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,St,Bt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,ct.width,ct.height,0,St,Bt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$t&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ht,Qt[0].width,Qt[0].height,ct.depth);for(let $=0,st=Qt.length;$<st;$++)if(Et=Qt[$],w.format!==vn)if(St!==null)if($t){if(D)if(w.layerUpdates.size>0){const wt=vc(Et.width,Et.height,w.format,w.type);for(const bt of w.layerUpdates){const Jt=Et.data.subarray(bt*wt/Et.data.BYTES_PER_ELEMENT,(bt+1)*wt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,bt,Et.width,Et.height,1,St,Jt,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,ct.depth,St,Et.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ht,Et.width,Et.height,ct.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,ct.depth,St,Bt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ht,Et.width,Et.height,ct.depth,0,St,Bt,Et.data)}else{$t&&he&&e.texStorage2D(i.TEXTURE_2D,Tt,Ht,Qt[0].width,Qt[0].height);for(let $=0,st=Qt.length;$<st;$++)Et=Qt[$],w.format!==vn?St!==null?$t?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?D&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et.width,Et.height,St,Bt,Et.data):e.texImage2D(i.TEXTURE_2D,$,Ht,Et.width,Et.height,0,St,Bt,Et.data)}else if(w.isDataArrayTexture)if($t){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ht,ct.width,ct.height,ct.depth),D)if(w.layerUpdates.size>0){const $=vc(ct.width,ct.height,w.format,w.type);for(const st of w.layerUpdates){const wt=ct.data.subarray(st*$/ct.data.BYTES_PER_ELEMENT,(st+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ct.width,ct.height,1,St,Bt,wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,Bt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,ct.width,ct.height,ct.depth,0,St,Bt,ct.data);else if(w.isData3DTexture)$t?(he&&e.texStorage3D(i.TEXTURE_3D,Tt,Ht,ct.width,ct.height,ct.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,Bt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,ct.width,ct.height,ct.depth,0,St,Bt,ct.data);else if(w.isFramebufferTexture){if(he)if($t)e.texStorage2D(i.TEXTURE_2D,Tt,Ht,ct.width,ct.height);else{let $=ct.width,st=ct.height;for(let wt=0;wt<Tt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ht,$,st,0,St,Bt,null),$>>=1,st>>=1}}else if(Qt.length>0){if($t&&he){const $=tt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ht,$.width,$.height)}for(let $=0,st=Qt.length;$<st;$++)Et=Qt[$],$t?D&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,St,Bt,Et):e.texImage2D(i.TEXTURE_2D,$,Ht,St,Bt,Et);w.generateMipmaps=!1}else if($t){if(he){const $=tt(ct);e.texStorage2D(i.TEXTURE_2D,Tt,Ht,$.width,$.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Bt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ht,St,Bt,ct);f(w)&&m(Z),Ct.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function K(C,w,B){if(w.image.length!==6)return;const Z=Ft(C,w),rt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const Q=n.get(rt);if(rt.version!==Q.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);const Ct=se.getPrimaries(se.workingColorSpace),gt=w.colorSpace===ri?null:se.getPrimaries(w.colorSpace),xt=w.colorSpace===ri||Ct===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const qt=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,St=[];for(let st=0;st<6;st++)!qt&&!ct?St[st]=g(w.image[st],!0,s.maxCubemapSize):St[st]=ct?w.image[st].image:w.image[st],St[st]=pt(w,St[st]);const Bt=St[0],Ht=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),Qt=x(w.internalFormat,Ht,Et,w.colorSpace),$t=w.isVideoTexture!==!0,he=Q.__version===void 0||Z===!0,D=rt.dataReady;let Tt=M(w,Bt);dt(i.TEXTURE_CUBE_MAP,w);let $;if(qt){$t&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Qt,Bt.width,Bt.height);for(let st=0;st<6;st++){$=St[st].mipmaps;for(let wt=0;wt<$.length;wt++){const bt=$[wt];w.format!==vn?Ht!==null?$t?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt,0,0,bt.width,bt.height,Ht,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt,Qt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt,0,0,bt.width,bt.height,Ht,Et,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt,Qt,bt.width,bt.height,0,Ht,Et,bt.data)}}}else{if($=w.mipmaps,$t&&he){$.length>0&&Tt++;const st=tt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Qt,st.width,st.height)}for(let st=0;st<6;st++)if(ct){$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,St[st].width,St[st].height,Ht,Et,St[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Qt,St[st].width,St[st].height,0,Ht,Et,St[st].data);for(let wt=0;wt<$.length;wt++){const Jt=$[wt].image[st].image;$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt+1,0,0,Jt.width,Jt.height,Ht,Et,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt+1,Qt,Jt.width,Jt.height,0,Ht,Et,Jt.data)}}else{$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ht,Et,St[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Qt,Ht,Et,St[st]);for(let wt=0;wt<$.length;wt++){const bt=$[wt];$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt+1,0,0,Ht,Et,bt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt+1,Qt,Ht,Et,bt.image[st])}}}f(w)&&m(i.TEXTURE_CUBE_MAP),Q.__version=rt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function q(C,w,B,Z,rt,Q){const Ct=r.convert(B.format,B.colorSpace),gt=r.convert(B.type),xt=x(B.internalFormat,Ct,gt,B.colorSpace);if(!n.get(w).__hasExternalTextures){const ct=Math.max(1,w.width>>Q),St=Math.max(1,w.height>>Q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,xt,ct,St,w.depth,0,Ct,gt,null):e.texImage2D(rt,Q,xt,ct,St,0,Ct,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,rt,n.get(B).__webglTexture,0,j(w)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,rt,n.get(B).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const Z=w.depthTexture,rt=Z&&Z.isDepthTexture?Z.type:null,Q=v(w.stencilBuffer,rt),Ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=j(w);it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,C)}else{const Z=w.textures;for(let rt=0;rt<Z.length;rt++){const Q=Z[rt],Ct=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),xt=x(Q.internalFormat,Ct,gt,Q.colorSpace),qt=j(w);B&&it(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,xt,w.width,w.height):it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const Z=n.get(w.depthTexture).__webglTexture,rt=j(w);if(w.depthTexture.format===ts)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(w.depthTexture.format===as)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ut(C){const w=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",rt)};Z.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=Z}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ft(w.__webglFramebuffer,C)}else if(B){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),at(w.__webglDepthbuffer[Z],C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),at(w.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(C,w,B){const Z=n.get(C);w!==void 0&&q(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ut(C)}function nt(C){const w=C.texture,B=n.get(C),Z=n.get(w);C.addEventListener("dispose",b);const rt=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),Q){B.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[gt]=[];for(let xt=0;xt<w.mipmaps.length;xt++)B.__webglFramebuffer[gt][xt]=i.createFramebuffer()}else B.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let gt=0;gt<w.mipmaps.length;gt++)B.__webglFramebuffer[gt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let gt=0,xt=rt.length;gt<xt;gt++){const qt=n.get(rt[gt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&it(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){const xt=rt[gt];B.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[gt]);const qt=r.convert(xt.format,xt.colorSpace),ct=r.convert(xt.type),St=x(xt.internalFormat,qt,ct,xt.colorSpace,C.isXRRenderTarget===!0),Bt=j(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,B.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),at(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),dt(i.TEXTURE_CUBE_MAP,w);for(let gt=0;gt<6;gt++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)q(B.__webglFramebuffer[gt][xt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,xt);else q(B.__webglFramebuffer[gt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);f(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let gt=0,xt=rt.length;gt<xt;gt++){const qt=rt[gt],ct=n.get(qt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),dt(i.TEXTURE_2D,qt),q(B.__webglFramebuffer,C,qt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),f(qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),dt(gt,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)q(B.__webglFramebuffer[xt],C,w,i.COLOR_ATTACHMENT0,gt,xt);else q(B.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,gt,0);f(w)&&m(gt),e.unbindTexture()}C.depthBuffer&&Ut(C)}function vt(C){const w=C.textures;for(let B=0,Z=w.length;B<Z;B++){const rt=w[B];if(f(rt)){const Q=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(rt).__webglTexture;e.bindTexture(Q,Ct),m(Q),e.unbindTexture()}}}const Pt=[],L=[];function X(C){if(C.samples>0){if(it(C)===!1){const w=C.textures,B=C.width,Z=C.height;let rt=i.COLOR_BUFFER_BIT;const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),gt=w.length>1;if(gt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);const qt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,rt,i.NEAREST),l===!0&&(Pt.length=0,L.length=0,Pt.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pt.push(Q),L.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);const qt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function j(C){return Math.min(s.maxSamples,C.samples)}function it(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function et(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function pt(C,w){const B=C.colorSpace,Z=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ai&&B!==ri&&(se.getTransfer(B)===me?(Z!==vn||rt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=E,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=z,this.setTextureCube=Y,this.rebindTextures=lt,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=q,this.useMultisampledRTT=it}function mg(i,t){function e(n,s=ri){let r;const o=se.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===dh)return i.RGB;if(n===vn)return i.RGBA;if(n===fh)return i.LUMINANCE;if(n===ph)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===gh)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Er||n===Tr||n===Ar||n===Cr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===wa||n===ba||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===Aa)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ra)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Va||n===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===Xa||n===Ya||n===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class gg extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ue extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _g={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const f=e.getJointPose(g,n),m=this._getHandJoint(c,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:vg,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends ds{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,_=null;const g=new Mg,f=e.getContextAttributes();let m=null,x=null;const v=[],M=[],A=new mt;let b=null;const y=new sn;y.layers.enable(1),y.viewport=new de;const P=new sn;P.layers.enable(2),P.viewport=new de;const U=[y,P],S=new gg;S.layers.enable(1),S.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let q=v[K];return q===void 0&&(q=new Lo,v[K]=q),q.getTargetRaySpace()},this.getControllerGrip=function(K){let q=v[K];return q===void 0&&(q=new Lo,v[K]=q),q.getGripSpace()},this.getHand=function(K){let q=v[K];return q===void 0&&(q=new Lo,v[K]=q),q.getHandSpace()};function k(K){const q=M.indexOf(K.inputSource);if(q===-1)return;const at=v[q];at!==void 0&&(at.update(K.inputSource,K.frame,c||o),at.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let K=0;K<v.length;K++){const q=M[K];q!==null&&(M[K]=null,v[K].disconnect(q))}E=null,F=null,g.reset(),t.setRenderTarget(m),p=null,d=null,u=null,s=null,x=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new xn(p.framebufferWidth,p.framebufferHeight,{format:vn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let q=null,at=null,ft=null;f.depth&&(ft=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=f.stencil?as:ts,at=f.stencil?os:bi);const Ut={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new xn(d.textureWidth,d.textureHeight,{format:vn,type:Xn,depthTexture:new Ph(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let q=0;q<K.removed.length;q++){const at=K.removed[q],ft=M.indexOf(at);ft>=0&&(M[ft]=null,v[ft].disconnect(at))}for(let q=0;q<K.added.length;q++){const at=K.added[q];let ft=M.indexOf(at);if(ft===-1){for(let lt=0;lt<v.length;lt++)if(lt>=M.length){M.push(at),ft=lt;break}else if(M[lt]===null){M[lt]=at,ft=lt;break}if(ft===-1)break}const Ut=v[ft];Ut&&Ut.connect(at)}}const z=new R,Y=new R;function H(K,q,at){z.setFromMatrixPosition(q.matrixWorld),Y.setFromMatrixPosition(at.matrixWorld);const ft=z.distanceTo(Y),Ut=q.projectionMatrix.elements,lt=at.projectionMatrix.elements,nt=Ut[14]/(Ut[10]-1),vt=Ut[14]/(Ut[10]+1),Pt=(Ut[9]+1)/Ut[5],L=(Ut[9]-1)/Ut[5],X=(Ut[8]-1)/Ut[0],j=(lt[8]+1)/lt[0],it=nt*X,et=nt*j,pt=ft/(-X+j),tt=pt*-X;if(q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(tt),K.translateZ(pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const C=nt+pt,w=vt+pt,B=it-tt,Z=et+(ft-tt),rt=Pt*vt/w*C,Q=L*vt/w*C;K.projectionMatrix.makePerspective(B,Z,rt,Q,C,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ut(K,q){q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let q=K.near,at=K.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(at=g.depthFar)),S.near=P.near=y.near=q,S.far=P.far=y.far=at,(E!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,F=S.far);const ft=K.parent,Ut=S.cameras;ut(S,ft);for(let lt=0;lt<Ut.length;lt++)ut(Ut[lt],ft);Ut.length===2?H(S,y,P):S.projectionMatrix.copy(y.projectionMatrix),ot(K,S,ft)};function ot(K,q,at){at===null?K.matrix.copy(q.matrixWorld):(K.matrix.copy(at.matrixWorld),K.matrix.invert(),K.matrix.multiply(q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Us*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let dt=null;function Ft(K,q){if(h=q.getViewerPose(c||o),_=q,h!==null){const at=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ft=!1;at.length!==S.cameras.length&&(S.cameras.length=0,ft=!0);for(let lt=0;lt<at.length;lt++){const nt=at[lt];let vt=null;if(p!==null)vt=p.getViewport(nt);else{const L=u.getViewSubImage(d,nt);vt=L.viewport,lt===0&&(t.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(x))}let Pt=U[lt];Pt===void 0&&(Pt=new sn,Pt.layers.enable(lt),Pt.viewport=new de,U[lt]=Pt),Pt.matrix.fromArray(nt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(nt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(vt.x,vt.y,vt.width,vt.height),lt===0&&(S.matrix.copy(Pt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ft===!0&&S.cameras.push(Pt)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const lt=u.getDepthInformation(at[0]);lt&&lt.isValid&&lt.texture&&g.init(t,lt,s.renderState)}}for(let at=0;at<v.length;at++){const ft=M[at],Ut=v[at];ft!==null&&Ut!==void 0&&Ut.update(ft,q,c||o)}dt&&dt(K,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),_=null}const Wt=new Rh;Wt.setAnimationLoop(Ft),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}}const mi=new Tn,yg=new fe;function wg(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Th(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),_(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),g(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,x,v):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Xe&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Xe&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const x=t.get(m),v=x.envMap,M=x.envMapRotation;v&&(f.envMap.value=v,mi.copy(M),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),f.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(mi)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=v*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){const x=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const M=v.program;n.uniformBlockBinding(x,M)}function c(x,v){let M=s[x.id];M===void 0&&(_(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",f));const A=v.program;n.updateUBOMapping(x,A);const b=t.render.frame;r[x.id]!==b&&(d(x),r[x.id]=b)}function h(x){const v=u();x.__bindingPointIndex=v;const M=i.createBuffer(),A=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const v=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){const P=Array.isArray(M[b])?M[b]:[M[b]];for(let U=0,S=P.length;U<S;U++){const E=P[U];if(p(E,b,U,A)===!0){const F=E.__offset,k=Array.isArray(E.value)?E.value:[E.value];let W=0;for(let J=0;J<k.length;J++){const z=k[J],Y=g(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+W,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,W),W+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,v,M,A){const b=x.value,y=v+"_"+M;if(A[y]===void 0)return typeof b=="number"||typeof b=="boolean"?A[y]=b:A[y]=b.clone(),!0;{const P=A[y];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return A[y]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function _(x){const v=x.uniforms;let M=0;const A=16;for(let y=0,P=v.length;y<P;y++){const U=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,E=U.length;S<E;S++){const F=U[S],k=Array.isArray(F.value)?F.value:[F.value];for(let W=0,J=k.length;W<J;W++){const z=k[W],Y=g(z),H=M%A,ut=H%Y.boundary,ot=H+ut;M+=ut,ot!==0&&A-ot<Y.storage&&(M+=A-ot),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=Y.storage}}}const b=M%A;return b>0&&(M+=A-b),x.__size=M,x.__cache={},this}function g(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function f(x){const v=x.target;v.removeEventListener("dispose",f);const M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Eg{constructor(t={}){const{canvas:e=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=oi,this.toneMappingExposure=1;const v=this;let M=!1,A=0,b=0,y=null,P=-1,U=null;const S=new de,E=new de;let F=null;const k=new Nt(0);let W=0,J=e.width,z=e.height,Y=1,H=null,ut=null;const ot=new de(0,0,J,z),dt=new de(0,0,J,z);let Ft=!1;const Wt=new gl;let K=!1,q=!1;const at=new fe,ft=new fe,Ut=new R,lt=new de,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Pt(){return y===null?Y:1}let L=n;function X(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rl}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),L===null){const N="webgl2";if(L=X(N,T),L===null)throw X(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,it,et,pt,tt,C,w,B,Z,rt,Q,Ct,gt,xt,qt,ct,St,Bt,Ht,Et,Qt,$t,he,D;function Tt(){j=new P0(L),j.init(),$t=new mg(L,j),it=new b0(L,j,t,$t),et=new dg(L),it.reverseDepthBuffer&&et.buffers.depth.setReversed(!0),pt=new D0(L),tt=new Jm,C=new pg(L,j,et,tt,it,$t,pt),w=new T0(v),B=new R0(v),Z=new zd(L),he=new y0(L,Z),rt=new L0(L,Z,pt,he),Q=new N0(L,rt,Z,pt),Ht=new U0(L,it,C),ct=new E0(tt),Ct=new Km(v,w,B,j,it,he,ct),gt=new wg(v,tt),xt=new Qm,qt=new rg(j),Bt=new S0(v,w,B,et,Q,d,l),St=new hg(v,Q,it),D=new bg(L,pt,it,et),Et=new w0(L,j,pt),Qt=new I0(L,j,pt),pt.programs=Ct.programs,v.capabilities=it,v.extensions=j,v.properties=tt,v.renderLists=xt,v.shadowMap=St,v.state=et,v.info=pt}Tt();const $=new Sg(v,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(J,z,!1))},this.getSize=function(T){return T.set(J,z)},this.setSize=function(T,N,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,z=N,e.width=Math.floor(T*Y),e.height=Math.floor(N*Y),G===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(J*Y,z*Y).floor()},this.setDrawingBufferSize=function(T,N,G){J=T,z=N,Y=G,e.width=Math.floor(T*G),e.height=Math.floor(N*G),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,N,G,V){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,N,G,V),et.viewport(S.copy(ot).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,N,G,V){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,N,G,V),et.scissor(E.copy(dt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){et.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){H=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(T=!0,N=!0,G=!0){let V=0;if(T){let O=!1;if(y!==null){const _t=y.texture.format;O=_t===dl||_t===ul||_t===hl}if(O){const _t=y.texture.type,At=_t===Xn||_t===bi||_t===Ds||_t===os||_t===ll||_t===cl,Dt=Bt.getClearColor(),Ot=Bt.getClearAlpha(),Xt=Dt.r,Yt=Dt.g,zt=Dt.b;At?(p[0]=Xt,p[1]=Yt,p[2]=zt,p[3]=Ot,L.clearBufferuiv(L.COLOR,0,p)):(_[0]=Xt,_[1]=Yt,_[2]=zt,_[3]=Ot,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),xt.dispose(),qt.dispose(),tt.dispose(),w.dispose(),B.dispose(),Q.dispose(),he.dispose(),D.dispose(),Ct.dispose(),$.dispose(),$.removeEventListener("sessionstart",Lt),$.removeEventListener("sessionend",Gt),It.stop()};function st(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const T=pt.autoReset,N=St.enabled,G=St.autoUpdate,V=St.needsUpdate,O=St.type;Tt(),pt.autoReset=T,St.enabled=N,St.autoUpdate=G,St.needsUpdate=V,St.type=O}function bt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){const N=T.target;N.removeEventListener("dispose",Jt),we(N)}function we(T){Ne(T),tt.remove(T)}function Ne(T){const N=tt.get(T).programs;N!==void 0&&(N.forEach(function(G){Ct.releaseProgram(G)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,V,O,_t){N===null&&(N=nt);const At=O.isMesh&&O.matrixWorld.determinant()<0,Dt=Cn(T,N,G,V,O);et.setMaterial(V,At);let Ot=G.index,Xt=1;if(V.wireframe===!0){if(Ot=rt.getWireframeAttribute(G),Ot===void 0)return;Xt=2}const Yt=G.drawRange,zt=G.attributes.position;let le=Yt.start*Xt,ge=(Yt.start+Yt.count)*Xt;_t!==null&&(le=Math.max(le,_t.start*Xt),ge=Math.min(ge,(_t.start+_t.count)*Xt)),Ot!==null?(le=Math.max(le,0),ge=Math.min(ge,Ot.count)):zt!=null&&(le=Math.max(le,0),ge=Math.min(ge,zt.count));const be=ge-le;if(be<0||be===1/0)return;he.setup(O,V,Dt,G,Ot);let Qe,re=Et;if(Ot!==null&&(Qe=Z.get(Ot),re=Qt,re.setIndex(Qe)),O.isMesh)V.wireframe===!0?(et.setLineWidth(V.wireframeLinewidth*Pt()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(O.isLine){let kt=V.linewidth;kt===void 0&&(kt=1),et.setLineWidth(kt*Pt()),O.isLineSegments?re.setMode(L.LINES):O.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else O.isPoints?re.setMode(L.POINTS):O.isSprite&&re.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,Fe=O._multiDrawCounts,oe=O._multiDrawCount,dn=Ot?Z.get(Ot).bytesPerElement:1,Ei=tt.get(V).currentProgram.getUniforms();for(let tn=0;tn<oe;tn++)Ei.setValue(L,"_gl_DrawID",tn),re.render(kt[tn]/dn,Fe[tn])}else if(O.isInstancedMesh)re.renderInstances(le,be,O.count);else if(G.isInstancedBufferGeometry){const kt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Fe=Math.min(G.instanceCount,kt);re.renderInstances(le,be,Fe)}else re.render(le,be)};function ee(T,N,G){T.transparent===!0&&T.side===We&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,Ze(T,N,G),T.side=Wn,T.needsUpdate=!0,Ze(T,N,G),T.side=We):Ze(T,N,G)}this.compile=function(T,N,G=null){G===null&&(G=T),f=qt.get(G),f.init(N),x.push(f),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),T!==G&&T.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const V=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const _t=O.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){const Dt=_t[At];ee(Dt,G,O),V.add(Dt)}else ee(_t,G,O),V.add(_t)}),x.pop(),f=null,V},this.compileAsync=function(T,N,G=null){const V=this.compile(T,N,G);return new Promise(O=>{function _t(){if(V.forEach(function(At){tt.get(At).currentProgram.isReady()&&V.delete(At)}),V.size===0){O(T);return}setTimeout(_t,10)}j.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ke=null;function ht(T){ke&&ke(T)}function Lt(){It.stop()}function Gt(){It.start()}const It=new Rh;It.setAnimationLoop(ht),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(T){ke=T,$.setAnimationLoop(T),T===null?It.stop():It.start()},$.addEventListener("sessionstart",Lt),$.addEventListener("sessionend",Gt),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,y),f=qt.get(T,x.length),f.init(N),x.push(f),ft.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Wt.setFromProjectionMatrix(ft),q=this.localClippingEnabled,K=ct.init(this.clippingPlanes,q),g=xt.get(T,m.length),g.init(),m.push(g),$.enabled===!0&&$.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&ie(_t,N,-1/0,v.sortObjects)}ie(T,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(H,ut),vt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,vt&&Bt.addToRenderList(g,T),this.info.render.frame++,K===!0&&ct.beginShadows();const G=f.state.shadowsArray;St.render(G,T,N),K===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,O=g.transmissive;if(f.setupLights(),N.isArrayCamera){const _t=N.cameras;if(O.length>0)for(let At=0,Dt=_t.length;At<Dt;At++){const Ot=_t[At];Se(V,O,T,Ot)}vt&&Bt.render(T);for(let At=0,Dt=_t.length;At<Dt;At++){const Ot=_t[At];_e(g,T,Ot,Ot.viewport)}}else O.length>0&&Se(V,O,T,N),vt&&Bt.render(T),_e(g,T,N);y!==null&&(C.updateMultisampleRenderTarget(y),C.updateRenderTargetMipmap(y)),T.isScene===!0&&T.onAfterRender(v,T,N),he.resetDefaultState(),P=-1,U=null,x.pop(),x.length>0?(f=x[x.length-1],K===!0&&ct.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function ie(T,N,G,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Wt.intersectsSprite(T)){V&&lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);const At=Q.update(T),Dt=T.material;Dt.visible&&g.push(T,At,Dt,G,lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Wt.intersectsObject(T))){const At=Q.update(T),Dt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),lt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),lt.copy(At.boundingSphere.center)),lt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(Dt)){const Ot=At.groups;for(let Xt=0,Yt=Ot.length;Xt<Yt;Xt++){const zt=Ot[Xt],le=Dt[zt.materialIndex];le&&le.visible&&g.push(T,At,le,G,lt.z,zt)}}else Dt.visible&&g.push(T,At,Dt,G,lt.z,null)}}const _t=T.children;for(let At=0,Dt=_t.length;At<Dt;At++)ie(_t[At],N,G,V)}function _e(T,N,G,V){const O=T.opaque,_t=T.transmissive,At=T.transparent;f.setupLightsView(G),K===!0&&ct.setGlobalState(v.clippingPlanes,G),V&&et.viewport(S.copy(V)),O.length>0&&Te(O,N,G),_t.length>0&&Te(_t,N,G),At.length>0&&Te(At,N,G),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Se(T,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new xn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Gn:Xn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const _t=f.state.transmissionRenderTarget[V.id],At=V.viewport||S;_t.setSize(At.z,At.w);const Dt=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(k),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),vt&&Bt.render(G);const Ot=v.toneMapping;v.toneMapping=oi;const Xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),K===!0&&ct.setGlobalState(v.clippingPlanes,V),Te(T,G,V),C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t),j.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let zt=0,le=N.length;zt<le;zt++){const ge=N[zt],be=ge.object,Qe=ge.geometry,re=ge.material,kt=ge.group;if(re.side===We&&be.layers.test(V.layers)){const Fe=re.side;re.side=Xe,re.needsUpdate=!0,Mn(be,G,V,Qe,re,kt),re.side=Fe,re.needsUpdate=!0,Yt=!0}}Yt===!0&&(C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t))}v.setRenderTarget(Dt),v.setClearColor(k,W),Xt!==void 0&&(V.viewport=Xt),v.toneMapping=Ot}function Te(T,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,_t=T.length;O<_t;O++){const At=T[O],Dt=At.object,Ot=At.geometry,Xt=V===null?At.material:V,Yt=At.group;Dt.layers.test(G.layers)&&Mn(Dt,N,G,Ot,Xt,Yt)}}function Mn(T,N,G,V,O,_t){T.onBeforeRender(v,N,G,V,O,_t),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(v,N,G,V,T,_t),O.transparent===!0&&O.side===We&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,v.renderBufferDirect(G,N,V,O,T,_t),O.side=Wn,O.needsUpdate=!0,v.renderBufferDirect(G,N,V,O,T,_t),O.side=We):v.renderBufferDirect(G,N,V,O,T,_t),T.onAfterRender(v,N,G,V,O,_t)}function Ze(T,N,G){N.isScene!==!0&&(N=nt);const V=tt.get(T),O=f.state.lights,_t=f.state.shadowsArray,At=O.state.version,Dt=Ct.getParameters(T,O.state,_t,N,G),Ot=Ct.getProgramCacheKey(Dt);let Xt=V.programs;V.environment=T.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(T.isMeshStandardMaterial?B:w).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",Jt),Xt=new Map,V.programs=Xt);let Yt=Xt.get(Ot);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===At)return _s(T,Dt),Yt}else Dt.uniforms=Ct.getUniforms(T),T.onBeforeCompile(Dt,v),Yt=Ct.acquireProgram(Dt,Ot),Xt.set(Ot,Yt),V.uniforms=Dt.uniforms;const zt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=ct.uniform),_s(T,Dt),V.needsLights=pu(T),V.lightsStateVersion=At,V.needsLights&&(zt.ambientLightColor.value=O.state.ambient,zt.lightProbe.value=O.state.probe,zt.directionalLights.value=O.state.directional,zt.directionalLightShadows.value=O.state.directionalShadow,zt.spotLights.value=O.state.spot,zt.spotLightShadows.value=O.state.spotShadow,zt.rectAreaLights.value=O.state.rectArea,zt.ltc_1.value=O.state.rectAreaLTC1,zt.ltc_2.value=O.state.rectAreaLTC2,zt.pointLights.value=O.state.point,zt.pointLightShadows.value=O.state.pointShadow,zt.hemisphereLights.value=O.state.hemi,zt.directionalShadowMap.value=O.state.directionalShadowMap,zt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,zt.spotShadowMap.value=O.state.spotShadowMap,zt.spotLightMatrix.value=O.state.spotLightMatrix,zt.spotLightMap.value=O.state.spotLightMap,zt.pointShadowMap.value=O.state.pointShadowMap,zt.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Yt,V.uniformsList=null,Yt}function gs(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=Lr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function _s(T,N){const G=tt.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Cn(T,N,G,V,O){N.isScene!==!0&&(N=nt),C.resetTextureUnits();const _t=N.fog,At=V.isMeshStandardMaterial?N.environment:null,Dt=y===null?v.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:ai,Ot=(V.isMeshStandardMaterial?B:w).get(V.envMap||At),Xt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!G.morphAttributes.position,le=!!G.morphAttributes.normal,ge=!!G.morphAttributes.color;let be=oi;V.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(be=v.toneMapping);const Qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Qe!==void 0?Qe.length:0,kt=tt.get(V),Fe=f.state.lights;if(K===!0&&(q===!0||T!==U)){const ln=T===U&&V.id===P;ct.setState(V,T,ln)}let oe=!1;V.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Fe.state.version||kt.outputColorSpace!==Dt||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==Ot||V.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ct.numPlanes||kt.numIntersection!==ct.numIntersection)||kt.vertexAlphas!==Xt||kt.vertexTangents!==Yt||kt.morphTargets!==zt||kt.morphNormals!==le||kt.morphColors!==ge||kt.toneMapping!==be||kt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,kt.__version=V.version);let dn=kt.currentProgram;oe===!0&&(dn=Ze(V,N,O));let Ei=!1,tn=!1,Qr=!1;const Ee=dn.getUniforms(),$n=kt.uniforms;if(et.useProgram(dn.program)&&(Ei=!0,tn=!0,Qr=!0),V.id!==P&&(P=V.id,tn=!0),Ei||U!==T){it.reverseDepthBuffer?(at.copy(T.projectionMatrix),pd(at),md(at),Ee.setValue(L,"projectionMatrix",at)):Ee.setValue(L,"projectionMatrix",T.projectionMatrix),Ee.setValue(L,"viewMatrix",T.matrixWorldInverse);const ln=Ee.map.cameraPosition;ln!==void 0&&ln.setValue(L,Ut.setFromMatrixPosition(T.matrixWorld)),it.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,tn=!0,Qr=!0)}if(O.isSkinnedMesh){Ee.setOptional(L,O,"bindMatrix"),Ee.setOptional(L,O,"bindMatrixInverse");const ln=O.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ee.setValue(L,"boneTexture",ln.boneTexture,C))}O.isBatchedMesh&&(Ee.setOptional(L,O,"batchingTexture"),Ee.setValue(L,"batchingTexture",O._matricesTexture,C),Ee.setOptional(L,O,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",O._indirectTexture,C),Ee.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",O._colorsTexture,C));const to=G.morphAttributes;if((to.position!==void 0||to.normal!==void 0||to.color!==void 0)&&Ht.update(O,G,dn),(tn||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,Ee.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($n.envMap.value=Ot,$n.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&($n.envMapIntensity.value=N.environmentIntensity),tn&&(Ee.setValue(L,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&fu($n,Qr),_t&&V.fog===!0&&gt.refreshFogUniforms($n,_t),gt.refreshMaterialUniforms($n,V,Y,z,f.state.transmissionRenderTarget[T.id]),Lr.upload(L,gs(kt),$n,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Lr.upload(L,gs(kt),$n,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ee.setValue(L,"center",O.center),Ee.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ee.setValue(L,"normalMatrix",O.normalMatrix),Ee.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const ln=V.uniformsGroups;for(let eo=0,mu=ln.length;eo<mu;eo++){const Al=ln[eo];D.update(Al,dn),D.bind(Al,dn)}}return dn}function fu(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function pu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(T,N,G){tt.get(T.texture).__webglTexture=N,tt.get(T.depthTexture).__webglTexture=G;const V=tt.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const G=tt.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,G=0){y=T,A=N,b=G;let V=!0,O=null,_t=!1,At=!1;if(T){const Ot=tt.get(T);if(Ot.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(Ot.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ot.__hasExternalTextures)C.rebindTextures(T,tt.get(T.texture).__webglTexture,tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const zt=T.depthTexture;if(Ot.__boundDepthTexture!==zt){if(zt!==null&&tt.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(At=!0);const Yt=tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[N])?O=Yt[N][G]:O=Yt[N],_t=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?O=tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?O=Yt[G]:O=Yt,S.copy(T.viewport),E.copy(T.scissor),F=T.scissorTest}else S.copy(ot).multiplyScalar(Y).floor(),E.copy(dt).multiplyScalar(Y).floor(),F=Ft;if(et.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&et.drawBuffers(T,O),et.viewport(S),et.scissor(E),et.setScissorTest(F),_t){const Ot=tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ot.__webglTexture,G)}else if(At){const Ot=tt.get(T.texture),Xt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,G||0,Xt)}P=-1},this.readRenderTargetPixels=function(T,N,G,V,O,_t,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){et.bindFramebuffer(L.FRAMEBUFFER,Dt);try{const Ot=T.texture,Xt=Ot.format,Yt=Ot.type;if(!it.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&G>=0&&G<=T.height-O&&L.readPixels(N,G,V,O,$t.convert(Xt),$t.convert(Yt),_t)}finally{const Ot=y!==null?tt.get(y).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,V,O,_t,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){const Ot=T.texture,Xt=Ot.format,Yt=Ot.type;if(!it.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-V&&G>=0&&G<=T.height-O){et.bindFramebuffer(L.FRAMEBUFFER,Dt);const zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),L.readPixels(N,G,V,O,$t.convert(Xt),$t.convert(Yt),0);const le=y!==null?tt.get(y).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,le);const ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await fd(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(zt),L.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,G=0){T.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const V=Math.pow(2,-G),O=Math.floor(T.image.width*V),_t=Math.floor(T.image.height*V),At=N!==null?N.x:0,Dt=N!==null?N.y:0;C.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,At,Dt,O,_t),et.unbindTexture()},this.copyTextureToTexture=function(T,N,G=null,V=null,O=0){T.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1],N=arguments[2],O=arguments[3]||0,G=null);let _t,At,Dt,Ot,Xt,Yt;G!==null?(_t=G.max.x-G.min.x,At=G.max.y-G.min.y,Dt=G.min.x,Ot=G.min.y):(_t=T.image.width,At=T.image.height,Dt=0,Ot=0),V!==null?(Xt=V.x,Yt=V.y):(Xt=0,Yt=0);const zt=$t.convert(N.format),le=$t.convert(N.type);C.setTexture2D(N,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const ge=L.getParameter(L.UNPACK_ROW_LENGTH),be=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Qe=L.getParameter(L.UNPACK_SKIP_PIXELS),re=L.getParameter(L.UNPACK_SKIP_ROWS),kt=L.getParameter(L.UNPACK_SKIP_IMAGES),Fe=T.isCompressedTexture?T.mipmaps[O]:T.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Xt,Yt,_t,At,zt,le,Fe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Xt,Yt,Fe.width,Fe.height,zt,Fe.data):L.texSubImage2D(L.TEXTURE_2D,O,Xt,Yt,_t,At,zt,le,Fe),L.pixelStorei(L.UNPACK_ROW_LENGTH,ge),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,re),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kt),O===0&&N.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(T,N,G=null,V=null,O=0){T.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,T=arguments[2],N=arguments[3],O=arguments[4]||0);let _t,At,Dt,Ot,Xt,Yt,zt,le,ge;const be=T.isCompressedTexture?T.mipmaps[O]:T.image;G!==null?(_t=G.max.x-G.min.x,At=G.max.y-G.min.y,Dt=G.max.z-G.min.z,Ot=G.min.x,Xt=G.min.y,Yt=G.min.z):(_t=be.width,At=be.height,Dt=be.depth,Ot=0,Xt=0,Yt=0),V!==null?(zt=V.x,le=V.y,ge=V.z):(zt=0,le=0,ge=0);const Qe=$t.convert(N.format),re=$t.convert(N.type);let kt;if(N.isData3DTexture)C.setTexture3D(N,0),kt=L.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)C.setTexture2DArray(N,0),kt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const Fe=L.getParameter(L.UNPACK_ROW_LENGTH),oe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ei=L.getParameter(L.UNPACK_SKIP_ROWS),tn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt),T.isDataTexture||T.isData3DTexture?L.texSubImage3D(kt,O,zt,le,ge,_t,At,Dt,Qe,re,be.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,O,zt,le,ge,_t,At,Dt,Qe,be.data):L.texSubImage3D(kt,O,zt,le,ge,_t,At,Dt,Qe,re,be),L.pixelStorei(L.UNPACK_ROW_LENGTH,Fe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ei),L.pixelStorei(L.UNPACK_SKIP_IMAGES,tn),O===0&&N.generateMipmaps&&L.generateMipmap(kt),et.unbindTexture()},this.initRenderTarget=function(T){tt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),et.unbindTexture()},this.resetState=function(){A=0,b=0,y=null,et.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===fl?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===Yr?"display-p3":"srgb"}}class xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nh extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new R;class zr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fh extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const ws=new R,Hi=new R,Gi=new R,Vi=new mt,bs=new mt,Oh=new fe,hr=new R,Es=new R,ur=new R,xc=new mt,Io=new mt,Mc=new mt;class Ag extends Ce{constructor(t=new Fh){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tg(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new zr(n,3,0,!1)),ki.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;dr(hr.set(-.5,-.5,0),Gi,o,Hi,s,r),dr(Es.set(.5,-.5,0),Gi,o,Hi,s,r),dr(ur.set(.5,.5,0),Gi,o,Hi,s,r),xc.set(0,0),Io.set(1,0),Mc.set(1,1);let a=t.ray.intersectTriangle(hr,Es,ur,!1,ws);if(a===null&&(dr(Es.set(-.5,.5,0),Gi,o,Hi,s,r),Io.set(0,1),a=t.ray.intersectTriangle(hr,ur,Es,!1,ws),a===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:rn.getInterpolation(ws,hr,Es,ur,xc,Io,Mc,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function dr(i,t,e,n,s,r){Vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bs.x=r*Vi.x-s*Vi.y,bs.y=s*Vi.x+r*Vi.y):bs.copy(Vi),i.copy(t),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(Oh)}class Fs extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kr=new R,Hr=new R,Sc=new fe,Ts=new qr,fr=new Gs,Do=new R,yc=new R;class Cg extends Ce{constructor(t=new Re,e=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)kr.fromBufferAttribute(e,s-1),Hr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=kr.distanceTo(Hr);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,t.ray.intersectsSphere(fr)===!1)return;Sc.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(Sc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=p,f=_-1;g<f;g+=c){const m=h.getX(g),x=h.getX(g+1),v=pr(this,t,Ts,l,m,x);v&&e.push(v)}if(this.isLineLoop){const g=h.getX(_-1),f=h.getX(p),m=pr(this,t,Ts,l,g,f);m&&e.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=p,f=_-1;g<f;g+=c){const m=pr(this,t,Ts,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){const g=pr(this,t,Ts,l,_-1,p);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(kr.fromBufferAttribute(o,s),Hr.fromBufferAttribute(o,r),e.distanceSqToSegment(kr,Hr,Do,yc)>n)return;Do.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Do);if(!(l<t.near||l>t.far))return{distance:l,point:yc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const wc=new R,bc=new R;class Gr extends Cg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wc.fromBufferAttribute(e,s),bc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wc.distanceTo(bc);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bh extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ec=new fe,Ja=new qr,mr=new Gs,gr=new R;class Rg extends Ce{constructor(t=new Re,e=new Bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;Ec.copy(s).invert(),Ja.copy(t.ray).applyMatrix4(Ec);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,g=p;_<g;_++){const f=c.getX(_);gr.fromBufferAttribute(u,f),Tc(gr,f,l,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p;_<g;_++)gr.fromBufferAttribute(u,_),Tc(gr,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tc(i,t,e,n,s,r,o){const a=Ja.distanceSqToPoint(i);if(a<e){const l=new R;Ja.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class pe extends Je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],r=[],o=[],a=new R,l=new fe;for(let p=0;p<=t;p++){const _=p/t;s[p]=this.getTangentAt(_,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ml extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pg extends Ml{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const _r=new R,Uo=new Sl,No=new Sl,Fo=new Sl;class Lg extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_r.subVectors(s[0],s[1]).add(s[0]),c=_r);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_r),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),_<1e-4&&(_=g),f<1e-4&&(f=g),Uo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,f),No.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,f),Fo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,f)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),No.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Uo.calc(l),No.calc(l),Fo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ac(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ig(i,t){const e=1-i;return e*e*t}function Dg(i,t){return 2*(1-i)*i*t}function Ug(i,t){return i*i*t}function Ps(i,t,e,n){return Ig(i,t)+Dg(i,e)+Ug(i,n)}function Ng(i,t){const e=1-i;return e*e*e*t}function Fg(i,t){const e=1-i;return 3*e*e*i*t}function Og(i,t){return 3*(1-i)*i*i*t}function Bg(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Ng(i,t)+Fg(i,e)+Og(i,n)+Bg(i,s)}class zh extends An{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zg extends An{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y),Ls(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kh extends An{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kg extends An{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hh extends An{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hg extends An{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y),Ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ac(a,l.x,c.x,h.x,u.x),Ac(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var Cc=Object.freeze({__proto__:null,ArcCurve:Pg,CatmullRomCurve3:Lg,CubicBezierCurve:zh,CubicBezierCurve3:zg,EllipseCurve:Ml,LineCurve:kh,LineCurve3:kg,QuadraticBezierCurve:Hh,QuadraticBezierCurve3:Hg,SplineCurve:Gh});class Gg extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Cc[s.type]().fromJSON(s))}return this}}class Vg extends Gg{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kh(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hh(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new zh(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ml(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class yl extends Re{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,d=new mt,p=new R,_=new R,g=new R;let f=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:f=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-f,p.z=m*0,_.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(_)}for(let x=0;x<=e;x++){const v=n+x*h*s,M=Math.sin(v),A=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*A,o.push(u.x,u.y,u.z),d.x=x/e,d.y=b/(t.length-1),a.push(d.x,d.y);const y=l[3*b+0]*M,P=l[3*b+1],U=l[3*b+0]*A;c.push(y,P,U)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const M=v+x*t.length,A=M,b=M+t.length,y=M+t.length+1,P=M+1;r.push(A,b,P),r.push(y,P,b)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.points,t.segments,t.phiStart,t.phiLength)}}class Os extends yl{constructor(t=1,e=1,n=4,s=8){const r=new Vg;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Os(t.radius,t.length,t.capSegments,t.radialSegments)}}class Vt extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let _=0;const g=[],f=n/2;let m=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function x(){const M=new R,A=new R;let b=0;const y=(e-t)/n;for(let P=0;P<=r;P++){const U=[],S=P/r,E=S*(e-t)+t;for(let F=0;F<=s;F++){const k=F/s,W=k*l+a,J=Math.sin(W),z=Math.cos(W);A.x=E*J,A.y=-S*n+f,A.z=E*z,u.push(A.x,A.y,A.z),M.set(J,y,z).normalize(),d.push(M.x,M.y,M.z),p.push(k,1-S),U.push(_++)}g.push(U)}for(let P=0;P<s;P++)for(let U=0;U<r;U++){const S=g[U][P],E=g[U+1][P],F=g[U+1][P+1],k=g[U][P+1];t>0&&(h.push(S,E,k),b+=3),e>0&&(h.push(E,F,k),b+=3)}c.addGroup(m,b,0),m+=b}function v(M){const A=_,b=new mt,y=new R;let P=0;const U=M===!0?t:e,S=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,f*S,0),d.push(0,S,0),p.push(.5,.5),_++;const E=_;for(let F=0;F<=s;F++){const W=F/s*l+a,J=Math.cos(W),z=Math.sin(W);y.x=U*z,y.y=f*S,y.z=U*J,u.push(y.x,y.y,y.z),d.push(0,S,0),b.x=J*.5+.5,b.y=z*.5*S+.5,p.push(b.x,b.y),_++}for(let F=0;F<s;F++){const k=A+F,W=E+F;M===!0?h.push(W,W+1,k):h.push(W+1,W,k),P+=3}c.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Be extends Vt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jr extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new R,M=new R,A=new R;for(let b=0;b<e.length;b+=3)p(e[b+0],v),p(e[b+1],M),p(e[b+2],A),l(v,M,A,x)}function l(x,v,M,A){const b=A+1,y=[];for(let P=0;P<=b;P++){y[P]=[];const U=x.clone().lerp(M,P/b),S=v.clone().lerp(M,P/b),E=b-P;for(let F=0;F<=E;F++)F===0&&P===b?y[P][F]=U:y[P][F]=U.clone().lerp(S,F/E)}for(let P=0;P<b;P++)for(let U=0;U<2*(b-P)-1;U++){const S=Math.floor(U/2);U%2===0?(d(y[P][S+1]),d(y[P+1][S]),d(y[P][S])):(d(y[P][S+1]),d(y[P+1][S+1]),d(y[P+1][S]))}}function c(x){const v=new R;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(x),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){const x=new R;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];const M=f(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(M,1-A)}_(),u()}function u(){for(let x=0;x<o.length;x+=6){const v=o[x+0],M=o[x+2],A=o[x+4],b=Math.max(v,M,A),y=Math.min(v,M,A);b>.9&&y<.1&&(v<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,v){const M=x*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function _(){const x=new R,v=new R,M=new R,A=new R,b=new mt,y=new mt,P=new mt;for(let U=0,S=0;U<r.length;U+=9,S+=6){x.set(r[U+0],r[U+1],r[U+2]),v.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),b.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),A.copy(x).add(v).add(M).divideScalar(3);const E=f(A);g(b,S+0,x,E),g(y,S+2,v,E),g(P,S+4,M,E)}}function g(x,v,M,A){A<0&&x.x===1&&(o[v]=x.x-1),M.x===0&&M.z===0&&(o[v]=A/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.vertices,t.indices,t.radius,t.details)}}const vr=new R,xr=new R,Oo=new R,Mr=new rn;class Is extends Re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(es*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:f,c:m}=Mr;if(g.fromBufferAttribute(a,c[0]),f.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Mr.getNormal(Oo),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const v=(x+1)%3,M=u[x],A=u[v],b=Mr[h[x]],y=Mr[h[v]],P=`${M}_${A}`,U=`${A}_${M}`;U in d&&d[U]?(Oo.dot(d[U].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(y.x,y.y,y.z)),d[U]=null):P in d||(d[P]={index0:c[x],index1:c[v],normal:Oo.clone()})}}for(const _ in d)if(d[_]){const{index0:g,index1:f}=d[_];vr.fromBufferAttribute(a,g),xr.fromBufferAttribute(a,f),p.push(vr.x,vr.y,vr.z),p.push(xr.x,xr.y,xr.z)}this.setAttribute("position",new ae(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class On extends jr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new On(t.radius,t.detail)}}class Ve extends jr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ve(t.radius,t.detail)}}class Kr extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new R,_=new mt;for(let g=0;g<=s;g++){for(let f=0;f<=n;f++){const m=r+f/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let g=0;g<s;g++){const f=g*(n+1);for(let m=0;m<n;m++){const x=m+f,v=x,M=x+n+1,A=x+n+2,b=x+1;a.push(v,M,b),a.push(M,A,b)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Oe extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,p=[],_=[],g=[],f=[];for(let m=0;m<=n;m++){const x=[],v=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){const b=A/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+v*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(b+M,1-v),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const v=h[m][x+1],M=h[m][x],A=h[m+1][x],b=h[m+1][x+1];(m!==0||o>0)&&p.push(v,M,b),(m!==n-1||l<Math.PI)&&p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(g,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xe extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){const g=_/s*r,f=p/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(g),u.y=(t+e*Math.cos(f))*Math.sin(g),u.z=e*Math.sin(f),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){const g=(s+1)*p+_-1,f=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,x=(s+1)*p+_;o.push(g,f,x),o.push(f,m,x)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wg extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rt extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vh extends Rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class wl extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xg extends wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bo=new fe,Rc=new R,Pc=new R;class Wh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rc),Pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pc),e.updateMatrixWorld(),Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lc=new fe,As=new R,zo=new R;class Yg extends Wh{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),zo.copy(n.position),zo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zo),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),Lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc)}}class Xh extends wl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qg extends Wh{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ko extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new qg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ic(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ic();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ic(){return performance.now()}const Dc=new fe;class Bn{constructor(t,e,n=0,s=1/0){this.ray=new qr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dc),this}intersectObject(t,e=!0,n=[]){return Za(t,this,n,e),n.sort(Uc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Za(t[s],this,n,e);return n.sort(Uc),n}}function Uc(i,t){return i.distance-t.distance}function Za(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Za(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);const qh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $g=new _l(-1,1,1,-1,0,1);class jg extends Re{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const Kg=new jg;class bl{constructor(t){this._mesh=new I(Kg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$g)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Jg extends ps{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ns.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new bl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nc extends ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Zg extends ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Qg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new mt);this._width=n.width,this._height=n.height,e=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jg(qh),this.copyPass.material.blending=Hn,this.clock=new Yh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nc!==void 0&&(o instanceof Nc?n=!0:o instanceof Zg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class t_ extends ps{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const e_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cs extends ps{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new mt(t.x,t.y):new mt(256,256),this.clearColor=new Nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:Gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new xn(r,o,{type:Gn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new xn(r,o,{type:Gn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=e_;this.highPassUniforms=Ns.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new mt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=qh;this.copyUniforms=Ns.clone(h.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Nt,this.oldClearAlpha=1,this.basic=new Ue,this.fsQuad=new bl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new mt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new mt(.5,.5)},direction:{value:new mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}cs.BlurDirectionX=new mt(1,0);cs.BlurDirectionY=new mt(0,1);const n_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class i_ extends ps{constructor(){super();const t=n_;this.uniforms=Ns.clone(t.uniforms),this.material=new Wg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new bl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class s_ extends Nh{constructor(){super();const t=new Mt;t.deleteAttribute("uv");const e=new Rt({side:Xe}),n=new Rt,s=new Xh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new I(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new I(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new I(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new I(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new I(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new I(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new I(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new I(t,Wi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new I(t,Wi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const _=new I(t,Wi(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const g=new I(t,Wi(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const f=new I(t,Wi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const m=new I(t,Wi(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Wi(i){const t=new Ue;return t.color.setScalar(i),t}function on(i){let t=i>>>0;return function(){t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function r_(i){const t=i.clone().normalize(),e=Math.acos(hn.clamp(t.y,-1,1)),n=Math.sin(e)||1e-6;let r=Math.atan2(t.z/n,-t.x/n)/(Math.PI*2);return r-=Math.floor(r),{u:r,v:1-e/Math.PI}}function o_(i,t,e,n,s,r,o,a){const l=e-s/2,c=n+r*.42,h=2+Math.floor(t()*2),u=[],d=[];for(let M=0;M<h;M++)u.push(.22+.56*((M+.5)/h)+(t()-.5)*.12),d.push(.6+t()*.4);const p=M=>{let A=.2;for(let b=0;b<h;b++){const y=(M-u[b])/.2;A=Math.max(A,d[b]*Math.exp(-y*y))}return A*Math.sin(Math.min(Math.max(M,0),1)*Math.PI)**.45},_=(M,A,b,y,P)=>{if(b<=1)return;const U=i.createRadialGradient(M,A-b*.4,b*.06,M,A,b);U.addColorStop(0,`rgba(255,${250-P*8},${240-P*34},${y})`),U.addColorStop(.44,`rgba(250,253,255,${y*.97})`),U.addColorStop(.62,`rgba(236,245,254,${y*.88})`),U.addColorStop(.8,`rgba(211,229,247,${y*.48})`),U.addColorStop(.93,`rgba(190,211,236,${y*.13})`),U.addColorStop(1,"rgba(178,201,229,0)"),i.fillStyle=U,i.beginPath(),i.ellipse(M,A,b*1.15,b,0,0,Math.PI*2),i.fill()},g=11+Math.floor(t()*5),f=.88*s/(g-1),m=Math.max(f*1.15,r*.3),x=6,v=.7*s/(x-1);for(let M=0;M<x;M++){const A=.15+.7*(M/(x-1)),b=Math.max(v*1.1,r*.28)*(.9+t()*.2);_(l+A*s,c-b*.22,b,o*.32,0)}for(let M=0;M<g;M++){const A=.06+.88*(M/(g-1))+(t()-.5)*.03,b=p(A),y=m*(.9+b*.45)*(.9+t()*.2),P=c-b*r*.72-y*.1;_(l+A*s,P,y,o,a)}for(let M=0;M<h;M++){const A=u[M],b=p(A);if(b<=.25)continue;const y=m*.62*(.85+t()*.3);_(l+A*s,c-b*r*.72-y*.55,y,o*.92,a+1)}}function a_(i){const n=document.createElement("canvas");n.width=2048,n.height=1024;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,1024);r.addColorStop(0,"#071029"),r.addColorStop(.2,"#122c62"),r.addColorStop(.36,"#2467ae"),r.addColorStop(.45,"#4d92c8"),r.addColorStop(.5,"#86bcdd"),r.addColorStop(.55,"#b9dcf0"),r.addColorStop(.61,"#ecdfc2"),r.addColorStop(.72,"#c2dbec"),r.addColorStop(1,"#8fb4d0"),s.fillStyle=r,s.fillRect(0,0,2048,1024);const o=r_(i[0].dir),a=o.u*2048,l=(1-o.v)*1024;for(const[d,p]of[[2048*.26,.16],[2048*.12,.24],[2048*.045,.45]]){const _=s.createRadialGradient(a,l,0,a,l,d);_.addColorStop(0,`rgba(255,236,196,${p})`),_.addColorStop(.45,`rgba(255,222,170,${p*.28})`),_.addColorStop(1,"rgba(255,210,150,0)"),s.fillStyle=_,s.fillRect(0,0,2048,1024)}const c=[{cy:1024*.385,count:4,w:2048*.15,h:1024*.1,alpha:.58,warmth:1},{cy:1024*.325,count:4,w:2048*.13,h:1024*.085,alpha:.44,warmth:.7},{cy:1024*.25,count:4,w:2048*.11,h:1024*.07,alpha:.3,warmth:.4},{cy:1024*.155,count:3,w:2048*.09,h:1024*.055,alpha:.18,warmth:.2}],h=on(6036127);for(const d of c)for(let p=0;p<d.count;p++){const _=(p+h()*.8)/d.count*2048,g=d.cy+(h()-.5)*1024*.05,f=d.w*(.7+h()*.7),m=d.h*(.7+h()*.7),x=d.alpha*(.7+h()*.4),v=Math.floor(h()*16777215);for(const M of[-2048,0,2048])o_(s,on(v),_+M,g,f,m,x,d.warmth)}const u=new pe(n);return u.colorSpace=te,u}function l_(i,t){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),r=s.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);r.addColorStop(0,i),r.addColorStop(.28,t),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,256,256);const o=new pe(n);return o.colorSpace=te,o}function c_(){const e=document.createElement("canvas");e.width=128,e.height=512;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,128,0);s.addColorStop(0,"rgba(255,240,214,0)"),s.addColorStop(.22,"rgba(255,243,220,0.28)"),s.addColorStop(.5,"rgba(255,247,230,1)"),s.addColorStop(.78,"rgba(255,243,220,0.28)"),s.addColorStop(1,"rgba(255,240,214,0)"),n.fillStyle=s,n.fillRect(0,0,128,512);const r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.35,"rgba(0,0,0,0.1)"),r.addColorStop(.7,"rgba(0,0,0,0.45)"),r.addColorStop(.94,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0.55)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,128,512);const o=new pe(e);return o.colorSpace=te,o}function h_(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#3f5c37",e.fillRect(0,0,512,512);for(let r=0;r<90;r++){const o=Math.random()*512,a=Math.random()*512,l=20+Math.random()*70,c=e.createRadialGradient(o,a,0,o,a,l),h=Math.random()<.4;c.addColorStop(0,h?"rgba(122,124,64,0.35)":"rgba(60,102,66,0.35)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(o,a,l,0,Math.PI*2),e.fill()}for(let r=0;r<5e3;r++){const o=Math.random()*512,a=Math.random()*512,l=30+Math.random()*60;e.fillStyle=`rgba(${l+55},${l+105},${l+45},0.5)`,e.fillRect(o,a,1.5,2.5)}const n=e;n.strokeStyle="rgba(24,34,22,0.35)",n.lineWidth=2;for(let r=0;r<10;r++){n.beginPath();let o=Math.random()*512,a=Math.random()*512;n.moveTo(o,a);for(let l=0;l<6;l++)o+=(Math.random()-.5)*80,a+=(Math.random()-.5)*80,n.lineTo(o,a);n.stroke()}const s=new pe(t);return s.wrapS=s.wrapT=Me,s.repeat.set(24,24),s.colorSpace=te,s}function u_(i){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256),n.strokeStyle=`hsl(${i}, 90%, 70%)`,n.lineWidth=3,n.translate(256/2,256/2);const s=6;n.beginPath();for(let o=0;o<=s;o++){const a=o/s*Math.PI*2,l=o%2===0?95:45,c=Math.cos(a)*l,h=Math.sin(a)*l;o===0?n.moveTo(c,h):n.lineTo(c,h)}n.closePath(),n.stroke(),n.beginPath(),n.arc(0,0,30,0,Math.PI*2),n.stroke();const r=new pe(e);return r.colorSpace=te,r}const Ho=new Map;function d_(i){const t=Math.round(i*100);if(Ho.has(t))return Ho.get(t);const e=128,n=document.createElement("canvas");n.width=n.height=e;const s=n.getContext("2d"),r=e/2;s.fillStyle="#ffffff",s.fillRect(0,0,e,e);const o=s.createRadialGradient(r,r,0,r,r,r);for(const[l,c]of[[0,1],[.26,.8],[.5,.4],[.75,.12],[1,0]]){const h=Math.round(255*(1-i*c));o.addColorStop(l,`rgb(${h},${h},${h})`)}s.fillStyle=o,s.fillRect(0,0,e,e);const a=new pe(n);return a.colorSpace=te,Ho.set(t,a),a}function En(i,t=.7,e=.014){const n=new I(new Ye(i*2,i*2),new Ue({map:d_(t),blending:ca,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return n.rotation.x=-Math.PI/2,n.position.y=e,n.renderOrder=2,n.userData.contactAO=!0,n}const $h=9881316,Qa=22,jh=42,f_=.93,Zt={theta:5*Math.PI/4,radius:25.5,terminalOffset:3.9,clearRadius:13,corridorHalfWidth:4.6};Zt.x=Math.cos(Zt.theta)*Zt.radius;Zt.z=Math.sin(Zt.theta)*Zt.radius;Zt.ux=Math.cos(Zt.theta);Zt.uz=Math.sin(Zt.theta);function Kh(i){const t=Math.max(0,Math.min(1,(i-Qa)/(jh-Qa)));return Math.pow(t,1.6)*f_}function Go(i,t){const e=Kh(t);if(e<=.002)return;const n=new Nt($h);i.traverse(s=>{if(!(!s.material||s.userData.contactAO))for(const r of Array.isArray(s.material)?s.material:[s.material])r.color&&r.color.lerp(n,e*.8),r.emissiveIntensity!==void 0&&(r.emissiveIntensity*=1-e*.6)})}function Sn(i){const t=i.toNonIndexed();return t.computeVertexNormals(),i.dispose(),t}function Fc(i,t,e,n){const s=on(e),r=[];for(let l=0;l<t;l++)r.push(1+(s()-.5)*2*n);const o=i.attributes.position,a=Math.PI*2;for(let l=0;l<o.count;l++){const c=o.getX(l),h=o.getZ(l);if(Math.hypot(c,h)<1e-5)continue;let u=Math.atan2(c,h);u<0&&(u+=a);const d=Math.round(u/a*t)%t;o.setX(l,c*r[d]),o.setZ(l,h*r[d])}return o.needsUpdate=!0,i}function Oc(i,t,e,n,s,r){const o=on(e),a=[];for(let u=0;u<t;u++)a.push(1-n+o()*n*2);const l=i.attributes.position,c=new Float32Array(l.count*3),h=Math.PI*2;for(let u=0;u+2<l.count;u+=3){let d=0,p=0;for(let v=0;v<3;v++)d+=l.getX(u+v),p+=l.getZ(u+v);let _=Math.atan2(d,p);_<0&&(_+=h);const g=Math.floor(_/h*t)%t,f=Math.abs((_-s+Math.PI*3)%h-Math.PI),m=1+r*Math.pow(Math.max(0,1-f/(Math.PI*.85)),2),x=a[g]*m;for(let v=0;v<3;v++){const M=(u+v)*3;c[M]=x*.9,c[M+1]=x*.98,c[M+2]=x*1.12}}return i.setAttribute("color",new ze(c,3)),i}function Bs(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=t;const s=n.getContext("2d");i(s,t);const r=s.getImageData(0,0,t,t).data,o=s.createImageData(t,t),a=(l,c)=>{const h=l<0?0:l>=t?t-1:l,u=c<0?0:c>=t?t-1:c;return r[(u*t+h)*4]/255};for(let l=0;l<t;l++)for(let c=0;c<t;c++){const h=(a(c+1,l)-a(c-1,l))*e,u=(a(c,l+1)-a(c,l-1))*e,d=-h,p=u,_=1/Math.hypot(d,p,1),g=(l*t+c)*4;o.data[g]=Math.round((d*_*.5+.5)*255),o.data[g+1]=Math.round((p*_*.5+.5)*255),o.data[g+2]=Math.round((_*.5+.5)*255),o.data[g+3]=255}return s.putImageData(o,0,0),new pe(n)}function zs(i,t,e=t){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d");return i(s,t,e),new pe(n)}function p_(){const e=document.createElement("canvas");e.width=256,e.height=1024;const n=e.getContext("2d");n.fillStyle="#000000",n.fillRect(0,0,256,1024);const s=on(4004263);n.lineCap="round",n.lineJoin="round";for(let l=0;l<13;l++){let c=(l+.5)*19.692307692307693+(s()-.5)*26;const h=1024*(.02+s()*.16),u=1024*(.6+s()*.38);n.beginPath(),n.moveTo(c,h);for(let d=h;d<u;d+=1024*.04)c+=(s()-.5)*22,n.lineTo(c,d);n.strokeStyle="rgba(160,228,255,0.6)",n.lineWidth=1.2+s()*2.2,n.stroke(),n.strokeStyle="rgba(70,150,215,0.22)",n.lineWidth=8+s()*8,n.stroke()}for(let l=0;l<16;l++){const c=1024*(.03+s()*.92),h=s()*256*.5;n.beginPath(),n.moveTo(h,c),n.lineTo(h+256*(.2+s()*.55),c+(s()-.5)*26),n.strokeStyle="rgba(180,235,255,0.5)",n.lineWidth=1.4+s()*2.2,n.stroke()}for(let l=0;l<22;l++){const c=s()*256,h=1024*(.02+s()*.9),u=18+s()*46,d=n.createRadialGradient(c,h,0,c,h,u);d.addColorStop(0,"rgba(120,205,255,0.34)"),d.addColorStop(1,"rgba(60,140,210,0)"),n.fillStyle=d,n.fillRect(c-u,h-u,u*2,u*2)}const r=n.createLinearGradient(0,0,0,1024);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.34,"rgba(255,255,255,0.78)"),r.addColorStop(.62,"rgba(255,255,255,0.5)"),r.addColorStop(.82,"rgba(255,255,255,0.42)"),r.addColorStop(1,"rgba(255,255,255,0.34)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,256,1024);const o=n.createLinearGradient(0,0,256,0);o.addColorStop(0,"rgba(255,255,255,0.26)"),o.addColorStop(.22,"rgba(255,255,255,0.44)"),o.addColorStop(.42,"rgba(255,255,255,0.92)"),o.addColorStop(.5,"rgba(255,255,255,1)"),o.addColorStop(.58,"rgba(255,255,255,0.92)"),o.addColorStop(.78,"rgba(255,255,255,0.44)"),o.addColorStop(1,"rgba(255,255,255,0.26)"),n.fillStyle=o,n.fillRect(0,0,256,1024),n.globalCompositeOperation="source-over";const a=new pe(e);return a.colorSpace=te,a}function m_(){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,128);s.addColorStop(0,"#3a4664"),s.addColorStop(.5,"#232c42"),s.addColorStop(1,"#141a29"),n.fillStyle=s,n.fillRect(0,0,512,128),n.strokeStyle="rgba(150,180,220,0.3)",n.lineWidth=2;const r=16;for(let l=0;l<=r;l++){const c=l/r*512;n.beginPath(),n.moveTo(c,4),n.lineTo(c,124),n.stroke()}const o=128*.58;n.strokeStyle="rgba(10,14,22,0.55)",n.lineWidth=3,n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke(),n.fillStyle="rgba(190,215,235,0.55)";for(let l=0;l<r;l++){const c=(l+.5)/r*512;n.beginPath(),n.arc(c,o,1.6,0,Math.PI*2),n.fill()}n.fillStyle="rgba(120,224,255,0.6)",n.fillRect(0,128*.1,512,128*.035);const a=new pe(e);return a.wrapS=Me,a.wrapT=wn,a.repeat.set(4,1),a.colorSpace=te,a}function Jh(i,t,e,n,s,r={}){if(e==="height")return;const o=r.count??26,a=r.gain??1,l=r.patches??150;for(let c=0;c<o+l;c++){const h=c>=o,u=n()*Math.PI*2,d=Math.sqrt(n())*t*.95,p=t+Math.cos(u)*d,_=t+Math.sin(u)*d,g=h?t*(.028+n()*.07):t*(.16+n()*.3),f=n()<.47,m=.42+n()*.5,x=n()*Math.PI,v=(e==="albedo"?h?f?.2+n()*.22:.18+n()*.2:f?.15+n()*.13:.13+n()*.13:h?.34+n()*.3:.3+n()*.26)*a;i.save(),s(),i.clip(),i.translate(p,_),i.rotate(x),i.scale(1,m),i.translate(-p,-_);const M=i.createRadialGradient(p,_,0,p,_,g),A=e==="albedo"?f?"84,81,73":"247,246,243":f?"96,96,96":"212,212,212";M.addColorStop(0,`rgba(${A},${v})`),M.addColorStop(.55,`rgba(${A},${v*.5})`),M.addColorStop(1,`rgba(${A},0)`),i.fillStyle=M,i.fillRect(p-g*3,_-g*3,g*6,g*6),i.restore()}}function tl(i,t,e){const n=t/2,s=on(9544459),r=13,o=n*.985,a=d=>16+d*8,l=(d,p,_,g)=>{i.beginPath(),i.arc(n,n,p,_,g),i.arc(n,n,d,g,_,!0),i.closePath()};if(e==="albedo"){const d=i.createRadialGradient(n,n,0,n,n,n);d.addColorStop(0,"#dddcda"),d.addColorStop(.7,"#bdbcba"),d.addColorStop(1,"#8d8d8c"),i.fillStyle=d}else e==="height"?(i.fillStyle="#1a1a1a",i.fillRect(0,0,t,t),i.fillStyle="#b4b4b4"):(i.fillStyle="#9a9a9a",i.fillRect(0,0,t,t),i.fillStyle="#b0b0b0");i.beginPath(),i.arc(n,n,n,0,Math.PI*2),i.fill();for(let d=0;d<r;d++){const p=d/r*o,_=(d+1)/r*o,g=a(d);for(let f=0;f<g;f++){const m=(f+d%2*.5)/g*Math.PI*2,x=(f+1+d%2*.5)/g*Math.PI*2,v=s(),M=s();if(l(p+2,_-2,m+.004,x-.004),e==="albedo"){const A=Math.round(v*28-14),b=s()<.45;i.fillStyle=`rgba(${230+A+(b?6:0)},${229+A+2},${226+A+(b?-4:6)},0.44)`}else e==="height"?i.fillStyle=`rgba(255,255,255,${.06+v*.1})`:i.fillStyle=`rgba(${M<.4?95:165},${M<.4?95:165},${M<.4?95:165},${.18+v*.16})`;if(i.fill(),e==="albedo"&&(i.strokeStyle=`rgba(250,250,249,${.06+M*.1})`,i.lineWidth=2,i.beginPath(),i.arc(n,n,_-3,m+.01,x-.01),i.stroke(),i.strokeStyle=`rgba(96,94,90,${.09+M*.1})`,i.beginPath(),i.arc(n,n,p+3,m+.01,x-.01),i.stroke(),M>.72)){const A=(m+x)/2+(s()-.5)*(x-m)*.5,b=p+(_-p)*(.25+s()*.5),y=i.createRadialGradient(n+Math.cos(A)*b,n+Math.sin(A)*b,0,n+Math.cos(A)*b,n+Math.sin(A)*b,(_-p)*.5);y.addColorStop(0,"rgba(74,70,62,0.2)"),y.addColorStop(1,"rgba(74,70,62,0)"),i.fillStyle=y,i.fill()}}}const c=()=>{for(let d=1;d<=r;d++)i.beginPath(),i.arc(n,n,d/r*o,0,Math.PI*2),i.stroke();for(let d=0;d<r;d++){const p=d/r*o,_=(d+1)/r*o,g=a(d);for(let f=0;f<g;f++){const m=(f+d%2*.5)/g*Math.PI*2;i.beginPath(),i.moveTo(n+Math.cos(m)*p,n+Math.sin(m)*p),i.lineTo(n+Math.cos(m)*_,n+Math.sin(m)*_),i.stroke()}}},h=e==="height"?[["rgba(0,0,0,0.2)",7],["rgba(0,0,0,0.3)",4.5],["rgba(0,0,0,0.52)",2.4]]:e==="albedo"?[["rgba(103,100,94,0.36)",2.4]]:[["rgba(198,198,198,0.3)",2.6]];for(const[d,p]of h)i.strokeStyle=d,i.lineWidth=p,c();const u=e==="rough"?0:6e3;for(let d=0;d<u;d++){const p=s()*Math.PI*2,_=Math.sqrt(s())*n*.99,g=1.5+s()*3.5,f=Math.round(s()*255);i.fillStyle=e==="albedo"?`rgba(${f},${f-6},${f-16},0.07)`:`rgba(${f},${f},${f},0.05)`,i.fillRect(n+Math.cos(p)*_,n+Math.sin(p)*_,g,g)}for(let d=0;d<4;d++){const p=d/4*Math.PI*2+Math.PI/4;if(i.save(),i.translate(n,n),i.rotate(p),e==="albedo"){i.globalCompositeOperation="source-atop";const _=i.createLinearGradient(0,0,n,0);_.addColorStop(0,"rgba(202,195,180,0.5)"),_.addColorStop(.75,"rgba(190,184,169,0.38)"),_.addColorStop(1,"rgba(180,175,160,0)"),i.fillStyle=_,i.fillRect(0,-n*.075,n,n*.15),i.strokeStyle="rgba(108,105,99,0.3)",i.lineWidth=3.5,i.beginPath(),i.moveTo(0,-n*.075),i.lineTo(n*.94,-n*.075),i.moveTo(0,n*.075),i.lineTo(n*.94,n*.075),i.stroke(),i.globalCompositeOperation="source-over"}else if(e==="rough"){const _=i.createLinearGradient(0,-n*.06,0,n*.06);_.addColorStop(0,"rgba(70,70,70,0)"),_.addColorStop(.5,"rgba(50,50,50,0.75)"),_.addColorStop(1,"rgba(70,70,70,0)"),i.fillStyle=_,i.fillRect(0,-n*.06,n*.95,n*.12)}else i.fillStyle="rgba(255,255,255,0.09)",i.fillRect(0,-n*.072,n*.94,n*.144);i.restore()}return Jh(i,n,e,s,()=>{i.beginPath(),i.arc(n,n,n,0,Math.PI*2)}),e==="albedo"?(i.strokeStyle="rgba(250,250,249,0.3)",i.lineWidth=14,i.beginPath(),i.arc(n,n,n*.955,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(100,98,94,0.32)",i.lineWidth=4,i.beginPath(),i.arc(n,n,n*.925,0,Math.PI*2),i.stroke()):e==="height"&&(i.strokeStyle="rgba(255,255,255,0.5)",i.lineWidth=14,i.beginPath(),i.arc(n,n,n*.955,0,Math.PI*2),i.stroke()),n}function g_(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d");e.clearRect(0,0,1024,1024);const n=tl(e,1024,"albedo"),s=[{r:n*.38,color:"rgba(120,224,255,0.85)",w:5},{r:n*.4,color:"rgba(120,224,255,0.35)",w:12},{r:n*.86,color:"rgba(255,196,96,0.7)",w:4},{r:n*.88,color:"rgba(255,196,96,0.28)",w:11}];for(const o of s)e.strokeStyle=o.color,e.lineWidth=o.w,e.beginPath(),e.arc(n,n,o.r,0,Math.PI*2),e.stroke();const r=new pe(t);return r.colorSpace=te,r}function __(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const n=e.getContext("2d");n.fillStyle="#000000",n.fillRect(0,0,1024,1024);const s=[{r:512*.38,color:"rgba(120,224,255,1)",w:5},{r:512*.4,color:"rgba(90,180,220,0.5)",w:13},{r:512*.86,color:"rgba(255,190,90,0.95)",w:4},{r:512*.88,color:"rgba(210,150,70,0.45)",w:12}];for(const o of s)n.strokeStyle=o.color,n.lineWidth=o.w,n.beginPath(),n.arc(512,512,o.r,0,Math.PI*2),n.stroke();const r=new pe(e);return r.colorSpace=te,r}function el(i,t,e){const n=t/2,s=on(4487087),r=Math.PI/8,o=n*.995,a=(g,f)=>{const m=Math.PI/4,x=(f%m+m)%m;return g*Math.cos(r)/Math.cos(x-r)},l=(g,f,m,x,v)=>{i.beginPath();for(let A=0;A<=5;A++){const b=m+(x-m)*A/5,y=Math.max(0,a(f,b)-v);A===0?i.moveTo(n+Math.cos(b)*y,n+Math.sin(b)*y):i.lineTo(n+Math.cos(b)*y,n+Math.sin(b)*y)}for(let A=5;A>=0;A--){const b=m+(x-m)*A/5,y=g<=0?0:a(g,b)+v;i.lineTo(n+Math.cos(b)*y,n+Math.sin(b)*y)}i.closePath()},c=g=>{i.beginPath();for(let f=0;f<8;f++){const m=f/8*Math.PI*2,x=n+Math.cos(m)*g,v=n+Math.sin(m)*g;f===0?i.moveTo(x,v):i.lineTo(x,v)}i.closePath()};if(e==="albedo"){const g=i.createRadialGradient(n,n*.75,0,n,n,n);g.addColorStop(0,"#d7d6d4"),g.addColorStop(.62,"#aeadab"),g.addColorStop(1,"#767675"),i.fillStyle=g}else e==="height"?(i.fillStyle="#151515",i.fillRect(0,0,t,t),i.fillStyle="#b0b0b0"):(i.fillStyle="#9c9c9c",i.fillRect(0,0,t,t),i.fillStyle="#aeaeae");c(o),i.fill();const h=[0,.14,.27,.4,.53,.66,.79,.9,1].map(g=>g*o),u=[8,16,16,24,24,32,32,32];for(let g=0;g<u.length;g++){const f=u[g],m=g%2?.5:0;for(let x=0;x<f;x++){const v=(x+m)/f*Math.PI*2,M=(x+1+m)/f*Math.PI*2,A=s(),b=s();if(l(h[g],h[g+1],v,M,2.2),e==="albedo"){const y=Math.round(A*30-15),P=s()<.45;i.fillStyle=`rgba(${227+y+(P?7:0)},${226+y+2},${223+y+(P?-5:7)},0.46)`}else if(e==="height")i.fillStyle=`rgba(255,255,255,${.07+A*.11})`;else{const y=b<.38?98:170;i.fillStyle=`rgba(${y},${y},${y},${.2+A*.16})`}if(i.fill(),e==="albedo"&&b>.66){const y=(v+M)/2,P=(h[g]+h[g+1])/2,U=i.createRadialGradient(n+Math.cos(y)*P,n+Math.sin(y)*P,0,n+Math.cos(y)*P,n+Math.sin(y)*P,(h[g+1]-h[g])*.6);U.addColorStop(0,"rgba(70,67,60,0.22)"),U.addColorStop(1,"rgba(70,67,60,0)"),i.fillStyle=U,i.fill()}}}i.lineJoin="miter";const d=()=>{for(let g=1;g<h.length;g++){i.beginPath();for(let f=0;f<=64;f++){const m=f/64*Math.PI*2,x=a(h[g],m);f===0?i.moveTo(n+Math.cos(m)*x,n+Math.sin(m)*x):i.lineTo(n+Math.cos(m)*x,n+Math.sin(m)*x)}i.stroke()}for(let g=0;g<u.length;g++){const f=u[g],m=g%2?.5:0;for(let x=0;x<f;x++){const v=(x+m)/f*Math.PI*2;i.beginPath(),i.moveTo(n+Math.cos(v)*a(h[g],v),n+Math.sin(v)*a(h[g],v)),i.lineTo(n+Math.cos(v)*a(h[g+1],v),n+Math.sin(v)*a(h[g+1],v)),i.stroke()}}},p=e==="height"?[["rgba(0,0,0,0.2)",8],["rgba(0,0,0,0.3)",5],["rgba(0,0,0,0.66)",2.6]]:e==="albedo"?[["rgba(103,100,94,0.36)",2.6]]:[["rgba(200,200,200,0.3)",2.8]];for(const[g,f]of p)i.strokeStyle=g,i.lineWidth=f,d();const _=e==="rough"?0:5200;for(let g=0;g<_;g++){const f=s()*Math.PI*2,m=Math.sqrt(s())*o*.99,x=1.5+s()*3.5,v=Math.round(s()*255);i.fillStyle=e==="albedo"?`rgba(${v},${v-6},${v-16},0.07)`:`rgba(${v},${v},${v},0.05)`,i.fillRect(n+Math.cos(f)*m,n+Math.sin(f)*m,x,x)}if(Jh(i,n,e,s,()=>c(o),{count:30,gain:1.15}),e==="albedo"){i.strokeStyle="rgba(250,250,249,0.28)",i.lineWidth=12,c(o*.955),i.stroke();const g=i.createRadialGradient(n,n,o*.55,n,n,o*.95);g.addColorStop(0,"rgba(96,90,78,0)"),g.addColorStop(1,"rgba(96,90,78,0.30)"),i.fillStyle=g,c(o),i.fill()}else e==="height"&&(i.strokeStyle="rgba(255,255,255,0.55)",i.lineWidth=12,c(o*.955),i.stroke())}function Bc(i){const n=document.createElement("canvas");n.width=1024,n.height=1024;const s=n.getContext("2d");i?(s.fillStyle="#000000",s.fillRect(0,0,1024,1024)):el(s,1024,"albedo");const r=i?[{color:"rgba(44,104,138,0.34)",w:14},{color:"rgba(104,190,226,0.75)",w:3.5}]:[{color:"rgba(96,178,216,0.13)",w:14},{color:"rgba(148,206,230,0.6)",w:3.5}];for(const a of r){s.strokeStyle=a.color,s.lineWidth=a.w,s.lineJoin="round";for(const l of[0,Math.PI/4]){s.beginPath();for(let c=0;c<4;c++){const h=l+c/4*Math.PI*2,u=512+Math.cos(h)*512*.7,d=512+Math.sin(h)*512*.7;c===0?s.moveTo(u,d):s.lineTo(u,d)}s.closePath(),s.stroke()}for(const l of[512*.24,512*.9])s.beginPath(),s.arc(512,512,l,0,Math.PI*2),s.stroke()}for(const a of i?[{color:"rgba(140,92,36,0.4)",w:15},{color:"rgba(232,170,88,0.9)",w:4}]:[{color:"rgba(230,170,86,0.18)",w:15},{color:"rgba(246,206,146,0.85)",w:4}])s.strokeStyle=a.color,s.lineWidth=a.w,s.beginPath(),s.arc(512,512,512*.55,0,Math.PI*2),s.stroke();const o=new pe(n);return o.colorSpace=te,o}function je(i,t,e={}){t.updateMatrixWorld(!0);const n=new qn().setFromObject(t);i.push({mesh:t,box:n,static:!0,...e})}function v_(i,t){const e=new ue;e.position.set(18,0,-49),e.scale.setScalar(1.16),e.updateMatrixWorld(!0);const n=new Rt({color:14457384,roughness:.44,metalness:.55,fog:!1,envMapIntensity:.4,emissive:5913610,emissiveIntensity:.6}),s=new Rt({color:2831703,roughness:.72,metalness:.2,envMapIntensity:.6,fog:!1}),r=Sn(new Vt(5.4,7,4,8)),o=new Rt({color:2634321,roughness:.62,metalness:.28,fog:!1}),a=new I(r,o);a.position.y=2,a.castShadow=!0,a.receiveShadow=!0,e.add(a),je(t,a);const l=new I(Sn(new Vt(5.7,5.7,.45,8)),n);l.position.y=3.9,l.castShadow=!0,e.add(l);const c=new I(Sn(new Vt(4.2,5,2.2,8)),s);c.position.y=5.2,c.rotation.y=Math.PI/8,c.castShadow=!0,c.receiveShadow=!0,e.add(c),je(t,c);const h=4,u=38.5,d=u-h,p=p_(),_=Math.atan2(-e.position.x,10.5-e.position.z),g=Math.PI*2,f=(b,y,P=0)=>{const U=p.clone();return U.needsUpdate=!0,U.wrapS=Me,U.repeat.set(1,(y-b)/d),U.offset.set((.5-(_-P)/g)%1+1,(b-h)/d),U};function m(b,y,P,U,S){return new Vh({color:b,emissive:3119848,emissiveMap:S,emissiveIntensity:y,roughness:P,metalness:.1,envMapIntensity:.26,clearcoat:U,clearcoatRoughness:.62,flatShading:!0,vertexColors:!0,fog:!1})}const x=[[h,16,3.9,2.9,0,5149674,2.5,.62,.1,14],[16,25.5,2.75,2,Math.PI/7,5874674,2.8,.5,.2,14],[25.5,u,2,0,.22,7917055,3.2,.4,.26,11]];for(let b=0;b<x.length;b++){const[y,P,U,S,E,F,k,W,J,z]=x[b],Y=P-y,H=b===x.length-1,ut=Sn(Fc(H?new Be(U,Y,z):new Vt(S,U,Y,z),z,20928+b*977,H?.17:.14));Oc(ut,z,39473+b*613,H?.17:.15,_-E,H?.26:.2);const ot=new I(ut,m(F,k,W,J,f(y,P,E)));ot.position.y=y+Y/2,ot.rotation.y=E,ot.castShadow=!0,e.add(ot),je(t,ot);const dt=new Gr(new Is(ut,12),new Fs({color:b===0?7313080:b===1?10340838:14086911,transparent:!0,opacity:b===0?.28:b===1?.42:.6,depthWrite:!1,fog:!1}));if(dt.scale.setScalar(1.004),dt.position.copy(ot.position),dt.rotation.y=E,e.add(dt),!H){const Ft=new I(Sn(new Vt(S*1.22,S*1.32,.72,8)),n);Ft.position.y=P,Ft.rotation.y=E+Math.PI/12,Ft.castShadow=!0,e.add(Ft)}}const v=[{a:.3,r:4.3,h:25.5,w:1.35,tilt:.14,dark:!1},{a:1.15,r:3.6,h:13,w:.95,tilt:.26,dark:!0},{a:1.95,r:4.8,h:9,w:.85,tilt:.3,dark:!0},{a:2.75,r:3.9,h:16.5,w:1.15,tilt:.2,dark:!1},{a:3.6,r:4.6,h:10.5,w:.9,tilt:.28,dark:!0},{a:4.45,r:3.4,h:21.5,w:1.2,tilt:.16,dark:!1},{a:5.3,r:4.5,h:11.5,w:.95,tilt:.25,dark:!0},{a:5.95,r:3.1,h:14.5,w:1.05,tilt:.22,dark:!0}];for(let b=0;b<v.length;b++){const y=v[b],P=y.dark?m(3500192,1.05,.6,.12,f(h,h+y.h,y.a)):m(4362440,1.35,.5,.2,f(h,h+y.h,y.a)),U=Sn(Fc(new Be(y.w,y.h,7),7,11031+b*401,.2));Oc(U,7,30689+b*331,.26,_-y.a,.3);const S=new I(U,P);S.position.set(Math.cos(y.a)*y.r,5.2+y.h/2,Math.sin(y.a)*y.r),S.rotation.set(Math.sin(y.a)*y.tilt,y.a,-Math.cos(y.a)*y.tilt),S.castShadow=!0,e.add(S);const E=new Gr(new Is(S.geometry,12),new Fs({color:10340838,transparent:!0,opacity:.18,depthWrite:!1}));E.scale.setScalar(1.006),E.position.copy(S.position),E.rotation.copy(S.rotation),e.add(E)}for(let b=0;b<8;b++){const y=b/8*Math.PI*2+Math.PI/8,P=6.4,U=new I(Sn(new Vt(.16,.4,P,4)),s);U.position.set(Math.cos(y)*4.55,4.2+P/2,Math.sin(y)*4.55),U.rotation.set(Math.sin(y)*.1,y+Math.PI/4,-Math.cos(y)*.1),U.castShadow=!0,e.add(U);const S=new I(Sn(new Be(.26,.6,4)),n);S.position.set(Math.cos(y)*3.9,4.2+P+.25,Math.sin(y)*3.9),S.rotation.y=y+Math.PI/4,e.add(S)}const M=new Xh(7135487,1.15,42,2);M.position.y=29,e.add(M);const A=[{radius:9,y:14,tiltExtra:.08,emissiveIntensity:.12,metalness:.2,roughness:.65},{radius:14,y:20,tiltExtra:-.05,emissiveIntensity:.2,metalness:.3,roughness:.55}];for(let b=0;b<A.length;b++){const y=A[b],P=new xe(y.radius,.25,8,48),U=new Rt({color:10475775,emissive:3108776,emissiveIntensity:y.emissiveIntensity,metalness:y.metalness,roughness:y.roughness,fog:!1}),S=new I(P,U);S.rotation.x=Math.PI/2+y.tiltExtra,S.position.y=y.y,S.userData.spin=.05+b*.03,e.add(S);const E=new I(new xe(y.radius+.34,.09,6,40),n);E.rotation.x=Math.PI/2+y.tiltExtra,E.position.y=y.y,e.add(E)}return i.add(e),e}const nl=[{h:.29,hj:.05,s:.34,sj:.18,l:.26,lj:.1,w:3},{h:.36,hj:.06,s:.28,sj:.16,l:.2,lj:.08,w:2},{h:.19,hj:.04,s:.42,sj:.16,l:.3,lj:.1,w:2},{h:.115,hj:.03,s:.4,sj:.12,l:.28,lj:.07,w:1},{h:.05,hj:.025,s:.34,sj:.12,l:.24,lj:.06,w:1}],x_=nl.reduce((i,t)=>i+t.w,0);function M_(i,t,e,n,s=0){const r=i.index?i.toNonIndexed():i;r!==i&&i.dispose();const o=r.attributes.position,a=on(t);let l=1/0,c=-1/0,h=1e-5;for(let p=0;p<o.count;p++){const _=o.getY(p);_<l&&(l=_),_>c&&(c=_),h=Math.max(h,Math.hypot(o.getX(p),_,o.getZ(p)))}if(s>0){const p=(g,f,m,x)=>{const v=A=>Math.round(A*1e4)|0;let M=Math.imul(v(g),73856093)^Math.imul(v(f),19349663)^Math.imul(v(m),83492791);return M=Math.imul(M^Math.imul(x+1,2654435761)^t,2246822507),M=Math.imul(M^M>>>13,3266489909),((M^M>>>16)>>>0)/4294967296-.5},_=s*h;for(let g=0;g<o.count;g++){const f=o.getX(g),m=o.getY(g),x=o.getZ(g);o.setXYZ(g,f+p(f,m,x,0)*_,m+p(f,m,x,1)*_*.8,x+p(f,m,x,2)*_)}o.needsUpdate=!0,r.computeVertexNormals(),l=1/0,c=-1/0;for(let g=0;g<o.count;g++){const f=o.getY(g);f<l&&(l=f),f>c&&(c=f)}}const u=Math.max(1e-5,c-l),d=new Float32Array(o.count*3);for(let p=0;p+2<o.count;p+=3){const _=1-e+a()*e*2;for(let g=0;g<3;g++){const f=p+g,m=(o.getY(f)-l)/u,x=_*(1-n*(1-m)*(1-m));d[f*3]=d[f*3+1]=d[f*3+2]=x}}return r.setAttribute("color",new ze(d,3)),r}function Zh(i,t,e){const n=new ue;n.position.set(t,0,e);const s=.62+i()*.93;n.scale.setScalar(s),n.rotation.y=i()*Math.PI*2,n.rotation.z=(i()-.5)*.09;const r=1.3+i()*1.8,o=.1+i()*.12,a=new Rt({color:new Nt().setHSL(.07+i()*.05,.18+i()*.22,o),roughness:.92}),l=new I(new Vt(.09+i()*.05,.15+i()*.07,r,6),a);l.position.y=r/2,l.rotation.z=(i()-.5)*.12,l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=i()*x_,h=nl[0];for(const x of nl)if(c-=x.w,c<=0){h=x;break}const u=h.h+(i()-.5)*2*h.hj,d=h.s+i()*h.sj,p=h.l+i()*h.lj,_=x=>new Rt({color:new Nt().setHSL(u+(.5-x)*.022,Math.max(.08,d*(1.12-x*.26)),Math.max(.05,p*(.68+x*.62))),roughness:.74,flatShading:!0,vertexColors:!0});let g=0;const f=x=>{x.geometry=M_(x.geometry,(t*733+e*971|0)+g++*37>>>0,.32,.5,.16),x.castShadow=!0,x.receiveShadow=!0,n.add(x)},m=Math.floor(i()*5);if(m===0){const x=[[0,0,0,.85,.45],[.32,.26,.16,.55,.95],[-.28,.1,-.22,.52,.2],[.06,.46,-.06,.42,1]];for(const[v,M,A,b,y]of x){const P=b*(.8+i()*.4),U=new I(new On(P,0),_(y));U.position.set(v,r+.3+M,A),U.rotation.set(i()*.4,i()*Math.PI,i()*.4),f(U)}}else if(m===1){const x=3+Math.floor(i()*2);for(let v=0;v<x;v++){const M=v/(x-1),A=.62*(1-M*.62),b=new I(new Be(A,.62+i()*.2,6),_(M));b.position.y=r+.05+v*.4,b.rotation.y=i()*Math.PI,f(b)}}else if(m===2){const x=new I(new On(.62+i()*.28,0),_(.75));x.scale.set(1,1.35+i()*.35,1),x.position.y=r+.5,x.rotation.y=i()*Math.PI,f(x);const v=new I(new On(.4+i()*.16,0),_(.15));v.scale.set(1.25,.6,1.25),v.position.y=r+.02,f(v)}else if(m===3){const x=new I(new On(.72+i()*.26,0),_(.9));x.scale.set(1.22,.62,1.22),x.position.y=r+.36,x.rotation.y=i()*Math.PI,f(x);for(const v of[-1,1]){const M=new I(new On(.4+i()*.18,0),_(v>0?.55:.12));M.scale.set(1.1,.7,1.1),M.position.set(v*(.4+i()*.2),r+.1+i()*.16,(i()-.5)*.5),M.rotation.y=i()*Math.PI,f(M)}}else for(let v=0;v<3;v++){const M=v/2,A=new I(new On(.34+i()*.1,0),_(M));A.scale.set(.92-M*.25,1.5,.92-M*.25),A.position.y=r+.25+v*.52,A.rotation.y=i()*Math.PI,f(A)}return n.add(En(1.05,.74)),{group:n,trunk:l}}const Vo={};function gi(i,t){return Vo[i]||(Vo[i]=t()),Vo[i]}function Qh(i,t){const e=new ue,n=new Nt().setHSL(t,.3+i()*.28,.1+i()*.1),s=new Rt({color:n,roughness:.85}),r=new I(gi("torso",()=>new Os(.125,.28,3,6)),s);r.position.y=.72,r.castShadow=!0,e.add(r);const o=new I(gi("head",()=>new Oe(.115,8,6)),s);o.position.y=1,o.castShadow=!0,e.add(o);const a=gi("limb",()=>new Os(.045,.3,2,5)),l=(i()-.5)*.5;for(const h of[-1,1]){const u=new I(a,s);u.position.set(h*.07,.24,0),u.rotation.x=l*h,u.castShadow=!0,e.add(u)}for(const h of[-1,1]){const u=new I(a,s);u.position.set(h*.165,.7,0),u.rotation.z=h*(.12+i()*.22),u.rotation.x=(i()-.5)*.7,u.scale.setScalar(.88),u.castShadow=!0,e.add(u)}const c=i();if(c<.22){const h=new I(gi("cape",()=>new Be(.2,.62,6,1,!0)),s);h.position.set(0,.62,-.05),h.rotation.x=-.12,h.castShadow=!0,e.add(h)}else if(c<.4){const h=new I(gi("pole",()=>new Vt(.022,.022,1.5,4)),s);h.position.set(.2,.8,.05),h.rotation.z=.22,e.add(h)}else if(c<.56){const h=new I(gi("hat",()=>new Be(.15,.18,6)),s);h.position.y=1.09,h.castShadow=!0,e.add(h)}else if(c<.7){const h=new I(gi("pack",()=>new Mt(.2,.22,.12)),s);h.position.set(0,.76,-.15),h.castShadow=!0,e.add(h)}return e.add(En(.34,.62,.012)),e}function tu(i){const t=new ue,e=2.1+i()*1.7,n=new Rt({color:3754089,roughness:.5,metalness:.35});t.add(En(.72,.7));const s=new I(new Vt(.2,.32,e,6),n);s.position.y=e/2,s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=new Rt({color:12577023,emissive:7135487,emissiveIntensity:.8,roughness:.3,metalness:.4}),o=new I(new Ve(.22,0),r);return o.position.y=e+.24,t.add(o),{group:t,shaft:s}}function Wo(i,t,e,n,s,r){for(let o=0;o<s;o++){const a=t()*Math.PI*2,l=n*t(),{group:c}=Zh(t,Math.cos(a)*l,Math.sin(a)*l);r&&c.traverse(h=>{h.material&&h.material.color&&!h.userData.contactAO&&r(h.material.color)}),c.position.y=e,c.scale.multiplyScalar(.75+t()*.4),i.add(c)}}function Xo(i,t,e){const n=e==="height",s=e==="rough",r=n?"#808080":s?"#9a9a9a":"#6d7185";i.fillStyle=r,i.fillRect(0,0,t,t);const o=on(4711),a=9,l=t/a;for(let d=0;d<a;d++){const p=d*l,_=4+d%2,g=t/_,f=d%2*g*.5;for(let m=-1;m<=_;m++){const x=m*g+f,v=.055*g;if(!n&&!s){const M=.82+o()*.36,A=o()<.3?8:0;i.fillStyle=`rgb(${Math.round(109*M)+A}, ${Math.round(113*M)}, ${Math.round(133*M)})`,i.fillRect(x+v,p+v,g-v*2,l-v*2)}else if(n){const M=128+Math.round((o()-.5)*26);i.fillStyle=`rgb(${M},${M},${M})`,i.fillRect(x+v,p+v,g-v*2,l-v*2)}else{const M=150+Math.round(o()*60);i.fillStyle=`rgb(${M},${M},${M})`,i.fillRect(x+v,p+v,g-v*2,l-v*2)}if(i.lineWidth=Math.max(1.5,t/340),i.strokeStyle=n?"rgba(255,255,255,0.75)":s?"rgba(230,230,230,0.6)":"rgba(206,209,224,0.55)",i.beginPath(),i.moveTo(x+v,p+v),i.lineTo(x+g-v,p+v),i.stroke(),i.strokeStyle=n?"rgba(0,0,0,0.75)":s?"rgba(70,70,70,0.6)":"rgba(30,33,45,0.5)",i.beginPath(),i.moveTo(x+v,p+l-v),i.lineTo(x+g-v,p+l-v),i.stroke(),o()<.3){const M=g*(.1+o()*.14);i.fillStyle=n?"rgba(0,0,0,0.5)":s?"rgba(120,120,120,0.7)":"rgba(52,56,72,0.45)",i.beginPath(),i.moveTo(x+v,p+v),i.lineTo(x+v+M,p+v),i.lineTo(x+v,p+v+M*.8),i.closePath(),i.fill()}!n&&o()<.22&&(i.fillStyle=s?"rgba(105,105,105,0.5)":"rgba(84,88,104,0.3)",i.fillRect(x+g*.3,p+v,g*(.1+o()*.3),l-v*2))}}const c=t*.44,h=t*.11;i.save(),i.beginPath(),i.rect(0,c,t,h),i.clip(),i.fillStyle=n?"#4a4a4a":s?"#c8c8c8":"#565b70",i.fillRect(0,c,t,h),i.lineWidth=Math.max(2,t/190);const u=t/12;for(let d=-1;d<13;d++)i.strokeStyle=n?"rgba(255,255,255,0.8)":s?"rgba(200,200,200,0.7)":"rgba(196,168,110,0.75)",i.beginPath(),i.moveTo(d*u,c+h*.85),i.lineTo(d*u+u*.5,c+h*.18),i.lineTo(d*u+u,c+h*.85),i.stroke();i.strokeStyle=n?"rgba(0,0,0,0.85)":s?"rgba(80,80,80,0.7)":"rgba(26,29,40,0.65)",i.lineWidth=Math.max(2,t/260),i.beginPath(),i.moveTo(0,c+1),i.lineTo(t,c+1),i.moveTo(0,c+h-1),i.lineTo(t,c+h-1),i.stroke(),i.restore()}let Yo=null;function eu(){if(!Yo){const i=new pe((()=>{const n=document.createElement("canvas");return n.width=n.height=512,Xo(n.getContext("2d"),512,"albedo"),n})());i.colorSpace=te,i.wrapS=i.wrapT=Me;const t=Bs((n,s)=>Xo(n,s,"height"),512,4.5);t.wrapS=t.wrapT=Me;const e=zs((n,s)=>Xo(n,s,"rough"),512);e.wrapS=e.wrapT=Me,Yo={map:i,normal:t,rough:e}}return Yo}function S_(i,t,e,n){const s=new ue;s.position.set(Math.cos(e)*n,0,Math.sin(e)*n),s.rotation.y=Math.atan2(-Math.cos(e),-Math.sin(e)),s.updateMatrixWorld(!0);const r=eu(),o=(x,v)=>{const M=b=>{const y=b.clone();return y.needsUpdate=!0,y.wrapS=y.wrapT=Me,y.repeat.set(x,v),y},A=M(r.map);return new Rt({color:987e4,map:A,normalMap:M(r.normal),normalScale:new mt(.85,.85),roughnessMap:M(r.rough),roughness:.78,metalness:.12,emissive:2831176,emissiveMap:A,emissiveIntensity:.3})},a=o(1,2.2),l=o(1,.4),c=o(5,.6),h=new Rt({color:13607253,roughness:.35,metalness:.8,emissive:3022598,emissiveIntensity:.6}),u=new Rt({color:12577023,emissive:7135487,emissiveIntensity:.9,roughness:.3,metalness:.4}),d=5.2,p=2.3;for(const x of[-1,1]){const v=new I(new Mt(.78,d,1),a);v.position.set(x*p,d/2,0),v.castShadow=!0,v.receiveShadow=!0,s.add(v),je(t,v);const M=new I(new Mt(1.1,.4,1.3),l);M.position.set(x*p,.2,0),M.castShadow=!0,s.add(M);const A=En(1.35,.8);A.position.x=x*p,s.add(A);const b=new I(new Mt(.86,.16,1.08),h);b.position.set(x*p,d-.6,0),s.add(b);const y=new I(new Ve(.2,0),u);y.position.set(x*p,d+.35,0),s.add(y)}const _=new I(new xe(p,.36,8,20,Math.PI),c);_.position.y=d,_.castShadow=!0,s.add(_);const g=new I(new Mt(p*2+1.1,.42,1.05),l);g.position.y=d+p+.2,g.castShadow=!0,s.add(g);const f=new I(new Ve(.38,0),u);f.position.y=d+p+.72,s.add(f);const m=new I(new xe(.5,.07,6,20),h);return m.position.y=d+p+.72,s.add(m),i.add(s),s}function y_(i,t,e,n,s,r,o,a,l){const c=new ue;c.position.set(t,e,n),c.scale.setScalar(s);const h=Math.atan2(-t,-n);c.rotation.y=h+(a()-.5)*.7;let u,d,p;o===1?(u=.06+a()*.05,d=.28+a()*.14,p=.16+a()*.08):o===2?(u=.54+a()*.1,d=.2+a()*.16,p=.28+a()*.12):(u=.56+(a()-.5)*.18,d=.06+a()*.14,p=.24+a()*.16);const _=hn.clamp((Math.hypot(t,n)-40)/80,0,1),g=Y=>{const H={};return Y.getHSL(H),Y.setHSL(H.h,H.s*(1-.82*_),hn.lerp(H.l,.7,.74*_)),Y},f=g(new Nt().setHSL(u,d,p)),m=new Rt({color:f,roughness:.88,metalness:.08,emissive:f.clone(),emissiveIntensity:.11});let x,v,M,A,b=1,y=1;l===1?(x=6.4+a()*1.6,v=2.6+a()*1,M=5+Math.floor(a()*2),A=new I(new Vt(x*.78,x,v,M),m)):l===2?(x=5.2+a()*1.4,v=4.4+a()*1.6,M=4+Math.floor(a()*2),b=.72+a()*.5,y=.72+a()*.5,A=new I(new Be(x,v,M),m),A.rotation.x=Math.PI,A.scale.set(b,1,y)):l===3?(x=5.6+a()*1.2,v=4.2+a()*1.6,M=9+Math.floor(a()*4),b=1.5+a()*.4,y=.55+a()*.15,A=new I(new Be(x,v,M),m),A.rotation.x=Math.PI,A.scale.set(b,1,y)):(x=5.6+a()*1.2,v=4.4+a()*1.6,M=6+Math.floor(a()*3),A=new I(new Be(x,v,M),m),A.rotation.x=Math.PI),A.castShadow=!0,A.receiveShadow=!0,c.add(A);const P=f.clone(),U={};P.getHSL(U),P.setHSL(U.h,Math.min(1,U.s*1.15),U.l*(.66+.26*_)),g(P);const S=new Rt({color:P,roughness:.92,metalness:.06,emissive:P.clone(),emissiveIntensity:.16}),E=2+Math.floor(a()*2);for(let Y=0;Y<E;Y++){const H=a()*Math.PI*2,ut=x*(.22+a()*.4),ot=-v*(.06+a()*.36),dt=new I(new On(.45+a()*.6,0),S);dt.position.set(Math.cos(H)*ut*b,ot,Math.sin(H)*ut*y),dt.rotation.set(a()*Math.PI,a()*Math.PI,a()*Math.PI),dt.castShadow=!0,c.add(dt)}const F=v/2,k=x*1.05,W=new Rt({color:g(new Nt(4156746)),roughness:.9}),J=new I(new Vt(k,k*1.02,.6,M),W);J.position.y=F+.3,J.scale.set(b,1,y),J.receiveShadow=!0,c.add(J);const z=F+.6;if(o===1){const Y=[8028824,6581640,7173520],H=nt=>new Rt({color:g(new Nt(Y[nt%Y.length])),roughness:.68,metalness:.18}),ut=4+Math.floor(a()*3);for(let nt=0;nt<ut;nt++){const vt=2.4+a()*3.4,Pt=.4+a()*.28,L=(a()-.5)*2.1,X=k*(.25+a()*.5),j=Math.sin(L)*X,it=Math.cos(L)*X,et=new I(new Vt(Pt*.86,Pt,vt,6),H(nt));if(et.position.set(j,z+vt/2,it),et.rotation.z=(a()-.5)*.14,et.castShadow=!0,et.receiveShadow=!0,c.add(et),a()<.55){const pt=new I(new Mt(Pt*2.5,.35,Pt*2.5),H(nt+1));pt.position.set(j,z+vt+.17,it),pt.rotation.y=a()*.6,pt.castShadow=!0,c.add(pt)}}const ot=3.6+a()*1.6,dt=2.4+a()*1,Ft=(a()-.5)*1.2,Wt=k*.62,K=Math.sin(Ft)*Wt,q=Math.cos(Ft)*Wt,at=H(2);for(const nt of[-1,1]){const vt=new I(new Mt(.5,ot,.5),at);vt.position.set(K+Math.cos(Ft)*nt*dt*.5,z+ot/2,q-Math.sin(Ft)*nt*dt*.5),vt.rotation.y=Ft,vt.castShadow=!0,c.add(vt)}for(const nt of[-1,1]){const vt=new I(new Mt(dt*.36,.46,.5),at);vt.position.set(K+Math.cos(Ft)*nt*dt*.32,z+ot+.23-(nt>0?.35:0),q-Math.sin(Ft)*nt*dt*.32),vt.rotation.set(0,Ft,nt>0?.22:0),vt.castShadow=!0,c.add(vt)}const ft=new Rt({color:16777215,emissive:new Nt().setHSL(r,.85,.6),emissiveIntensity:1.2*(1-.5*_)}),Ut=new I(new Vt(.55,.75,1.6,6),H(0));Ut.position.set(0,z+.8,-k*.15),Ut.castShadow=!0,c.add(Ut);const lt=new I(new Ve(.5,0),ft);lt.position.set(0,z+2.4,-k*.15),c.add(lt),Wo(c,a,z,k*.7,3,g)}else if(o===2){const Y=new Vh({color:g(new Nt(10475775)),emissive:new Nt().setHSL(r,.85,.55),emissiveIntensity:.85*(1-.5*_),roughness:.25,metalness:.1,transmission:.25,thickness:1,clearcoat:.5}),H=2+Math.floor(a()*2);for(let ut=0;ut<H;ut++){const ot=1.8+a()*1.8,dt=new I(new Be(.3+a()*.2,ot,5),Y),Ft=a()*Math.PI*2,Wt=k*.35;dt.position.set(Math.cos(Ft)*Wt,z+ot/2,Math.sin(Ft)*Wt),dt.rotation.z=(a()-.5)*.35,dt.castShadow=!0,c.add(dt)}Wo(c,a,z,k*.5,1,g)}else{const Y=new Rt({color:g(new Nt(9413576)),roughness:.4,metalness:.5,envMapIntensity:1-.6*_}),H=5+a()*2.4,ut=new I(new Vt(.55,.85,H,6),Y);ut.position.set(1.5,z+H/2,.5),ut.castShadow=!0,c.add(ut);const ot=new Rt({color:16777215,emissive:new Nt().setHSL(r,.8,.55),emissiveIntensity:1.4*(1-.5*_)}),dt=new I(new Oe(.35,12,12),ot);dt.position.set(1.5,z+H+.3,.5),c.add(dt),Wo(c,a,z,k*.6,2,g)}return i.add(c),c}function w_(i,t,e,n){const s=new ue,r=t.dir.clone().normalize();s.position.copy(r.clone().multiplyScalar(t.dist));const o=new Ue({map:e,color:t.glowColor,transparent:!0,opacity:t.glowOpacity,blending:bn,depthWrite:!1,fog:!1}),a=new I(new Ye(t.size*14,t.size*14),o);a.position.z=6,s.add(a);const l=new Ue({map:n,color:t.glowColor,transparent:!0,opacity:1,blending:bn,depthWrite:!1,fog:!1,side:We});for(let c=0;c<t.rays;c++){const h=new ue;h.rotation.z=i()*Math.PI*2,h.position.z=4;const u=t.size*(10+i()*26),d=t.size*(.5+i()*1.9),p=l.clone();p.opacity=t.rayOpacity*(.45+i()*.75);const _=new I(new Ye(d,u),p);_.position.y=u/2,h.add(_),s.add(h)}return s}function Sr(i){const n=document.createElement("canvas");n.width=640,n.height=320;const s=n.getContext("2d"),r=.86,o=.74,a=2+Math.floor(i()*2),l=[],c=[];for(let g=0;g<a;g++)l.push(.24+.52*((g+.5)/a)+(i()-.5)*.1),c.push(.58+i()*.42);const h=g=>{let f=.16;for(let m=0;m<a;m++){const x=(g-l[m])/.19;f=Math.max(f,c[m]*Math.exp(-x*x))}return f},u=(g,f,m,x)=>{const v=Math.min(m,f-14.399999999999999,312-f,g-12.8,627.2-g);if(v<=2)return;const M=Math.min(v*1.25,g-640*.015,640*.985-g),A=s.createRadialGradient(g,f-v*.46,v*.06,g,f,v);A.addColorStop(0,`rgba(255,254,249,${x})`),A.addColorStop(.34,`rgba(246,251,255,${x*.8})`),A.addColorStop(.62,`rgba(214,231,248,${x*.42})`),A.addColorStop(.86,`rgba(188,210,236,${x*.11})`),A.addColorStop(1,"rgba(178,201,229,0)"),s.fillStyle=A,s.beginPath(),s.ellipse(g,f,M,v,0,0,Math.PI*2),s.fill()};for(let g=0;g<7;g++){const f=.2+.6*(g/6),m=320*(.1+i()*.05);u(f*640,320*r-m*.35,m*1.4,.3)}const d=13+Math.floor(i()*6);for(let g=0;g<d;g++){const f=.19+.62*(g/(d-1))+(i()-.5)*.045,m=h(f),x=320*(.085+m*.17)*(.82+i()*.42),v=320*r-m*320*o+x*.8;u(f*640,x*0+Math.min(v,320*r),x,.94)}for(let g=0;g<a;g++)for(let f=0;f<3;f++){const m=l[g]+(i()-.5)*.15,x=h(m),v=320*(.055+i()*.05);u(m*640,320*r-x*320*o+v*1.05,v,.98)}s.save(),s.translate(640*.5,320*.66),s.scale(1,320*.34/(640*.5));const p=s.createRadialGradient(0,0,0,0,0,640*.5);p.addColorStop(0,"rgba(230,240,251,0.22)"),p.addColorStop(.5,"rgba(214,229,245,0.1)"),p.addColorStop(1,"rgba(200,218,238,0)"),s.fillStyle=p,s.fillRect(-640*.5,-640*.5,640,640),s.restore();const _=new pe(n);return _.colorSpace=te,_}function zc(i,t,e,n,s,r){const o=new Fh({map:t[Math.floor(i()*t.length)%t.length],color:e,transparent:!0,opacity:n,depthWrite:!1,fog:!1}),a=new Ag(o);return a.scale.set(s,r,1),a.material.rotation=(i()-.5)*.12,a}function b_(i,t){const e=Math.PI/180,n=2,s=-.075,r=.68,o=.8,a=1.35,l=[{bearing:-58,half:22,r:640,peaks:6,color:9680083,sMin:.04,sMax:.064},{bearing:20,half:10,r:700,peaks:3,color:10337496,sMin:.032,sMax:.048},{bearing:98,half:18,r:610,peaks:5,color:9680083,sMin:.042,sMax:.062},{bearing:166,half:26,r:660,peaks:7,color:9942997,sMin:.038,sMax:.06},{bearing:-134,half:14,r:690,peaks:4,color:10337496,sMin:.034,sMax:.052},{bearing:-66,half:30,r:990,peaks:5,color:11980516,sMin:.026,sMax:.05},{bearing:172,half:32,r:1040,peaks:5,color:12375015,sMin:.024,sMax:.046}];for(const c of l){const h=new Ue({color:c.color,fog:!1}),u=c.half*2*r/c.peaks;for(let d=0;d<c.peaks;d++){const _=(c.bearing-c.half*r+u*(d+.5)+(t()-.5)*u*.5)*e,g=c.r*(.94+t()*.12),f=n+(c.sMin+t()*(c.sMax-c.sMin))*g,m=n+s*g,x=f-m,v=g*u*e*(o+t()*(a-o)),M=new I(new Be(v,x,4+Math.floor(t()*3)),h);M.position.set(Math.sin(_)*g,m+x/2,-Math.cos(_)*g),M.rotation.y=t()*Math.PI,i.add(M)}}}const qo=new Map;function E_(i){if(qo.has(i))return qo.get(i);const t=256,e=576,n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d"),r=new Nt(i),o={};r.getHSL(o);const a=(p,_=o.s)=>`hsl(${o.h*360},${_*100}%,${p*100}%)`,l=e*.13;s.beginPath(),s.moveTo(0,0),s.lineTo(t,0),s.lineTo(t,e-l),s.lineTo(t*.75,e),s.lineTo(t*.5,e-l*.82),s.lineTo(t*.25,e),s.lineTo(0,e-l),s.closePath(),s.clip();const c=s.createLinearGradient(0,0,t,e);c.addColorStop(0,a(Math.min(.62,o.l+.16))),c.addColorStop(.5,a(o.l)),c.addColorStop(1,a(Math.max(.08,o.l-.14))),s.fillStyle=c,s.fillRect(0,0,t,e);for(let p=0;p<7;p++){const _=p/7*t+t*.03,g=s.createLinearGradient(_-14,0,_+14,0);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.5,p%2?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.18)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(_-14,0,28,e)}s.strokeStyle="#e6be74",s.lineWidth=12,s.strokeRect(9,9,t-18,e-18-l*.5),s.strokeStyle="#8a6a2c",s.lineWidth=3,s.strokeRect(17,17,t-34,e-34-l*.5),s.fillStyle="#e6be74",s.fillRect(0,e-l-26,t,14);const h=t/2,u=e*.4;s.fillStyle="#f0cd8a",s.strokeStyle="#8a6a2c",s.lineWidth=3;for(const p of[-1,1])s.beginPath(),s.moveTo(h+p*16,u-6),s.quadraticCurveTo(h+p*78,u-46,h+p*92,u-4),s.quadraticCurveTo(h+p*62,u-12,h+p*52,u+16),s.quadraticCurveTo(h+p*42,u-4,h+p*16,u+8),s.closePath(),s.fill(),s.stroke();s.beginPath(),s.moveTo(h,u-46),s.lineTo(h+24,u+4),s.lineTo(h,u+62),s.lineTo(h-24,u+4),s.closePath(),s.fill(),s.stroke();const d=new pe(n);return d.colorSpace=te,qo.set(i,d),d}function nu(i,t,e,n,s,r=1,o=0,a=0){const l=new ue;l.position.set(t,a,e),l.rotation.y=o,l.scale.setScalar(r),i.add(l),l.updateMatrixWorld(!0);const c=6.4,h=new Rt({color:2830138,roughness:.6,metalness:.4}),u=new Rt({color:14265180,roughness:.32,metalness:.85,emissive:3811080,emissiveIntensity:.6}),d=new I(new Vt(.075,.1,c,8),h);d.position.y=c/2,d.castShadow=!0,l.add(d),s&&je(s,d),l.add(En(.62,.8));const p=new I(new Vt(.05,.05,1.5,6),u);p.rotation.z=Math.PI/2,p.position.set(.6,c-.35,0),p.castShadow=!0,l.add(p);for(const M of[.02,1.2]){const A=new I(new Oe(.09,8,8),u);A.position.set(M,c-.35,0),l.add(A)}const _=new I(new Be(.14,.5,6),u);_.position.y=c+.25,_.castShadow=!0,l.add(_);const g=new Rt({map:E_(n),transparent:!0,alphaTest:.35,roughness:.62,side:We,emissive:n,emissiveIntensity:.05}),f=new Ye(1.4,3.15,16,20),m=f.attributes.position,x=(t*.7+e*1.3)%6.283*1;for(let M=0;M<m.count;M++){const A=m.getX(M),b=m.getY(M),y=A/1.4+.5,P=.5-b/3.15,U=P*P,S=Math.sin(y*Math.PI*3.4+x)*(.045+U*.2)+Math.sin(y*Math.PI*1.7-x*.6)*(.02+U*.11),E=U*.26+Math.sin(P*Math.PI*1.15)*.05,F=Math.max(0,P-.74)/.26,k=F*F*.4*(.45+y*.5);m.setZ(M,S+E+k),m.setY(M,b+F*F*.16+U*y*.06),m.setX(M,A+Math.sin(y*Math.PI*3.4+x)*U*.05)}m.needsUpdate=!0,f.computeVertexNormals();const v=new I(f,g);return v.position.set(.62,c-2,0),v.castShadow=!0,v.receiveShadow=!0,v.userData.wave=Math.random()*Math.PI*2,l.add(v),{group:l,cloth:v}}const ne={ux:Zt.ux,uz:Zt.uz,nx:Zt.uz,nz:-Zt.ux,causewayR0:26,causewayR1:57,causewayY0:.1,causewayY1:.55,causewayHalf:3.8,causewayThick:.7,spanR0:39,centerR:70,deckR:15,deckY:.55,courtR:7,courtY:1,parapetH:.85,parapetR:14.5};ne.causewayY=i=>{const t=ne,e=(i-t.causewayR0)/(t.causewayR1-t.causewayR0);return t.causewayY0+e*(t.causewayY1-t.causewayY0)};ne.toWorld=(i,t)=>({x:ne.ux*t+ne.nx*i,z:ne.uz*t+ne.nz*i});ne.toLocal=(i,t)=>({lx:i*ne.nx+t*ne.nz,lz:i*ne.ux+t*ne.uz});const ye={mantleMax:1.35,capsuleCenter:1.3,boxHalfHeight:.72,jumpSpeed:8.4,gravity:26};ye.jumpRise=ye.jumpSpeed*ye.jumpSpeed/(2*ye.gravity);ye.mantleCeiling=ye.capsuleCenter+ye.jumpRise+ye.mantleMax;ye.jumpBoxFloor=ye.capsuleCenter+ye.jumpRise-ye.boxHalfHeight;const ks=.25,Vr=3.2,T_=2,A_=new Ue({visible:!1});function Xi(i,t,e){const n=new I(new Mt(i,t,e),A_);return n.layers.set(T_),n.visible=!1,n.castShadow=!1,n.receiveShadow=!1,n}function iu(i){return(i.layers.mask&1)===0}const hs=[];for(let i=0;i<4;i++){const t=Math.PI/4+i/4*Math.PI*2;hs.push({name:`arch-${Math.round(t*180/Math.PI)}`,x:Math.cos(t)*17.5,z:Math.sin(t)*17.5})}hs.push({name:"district-gate",x:Zt.ux*(Zt.radius-2.5),z:Zt.uz*(Zt.radius-2.5)});{const i=ne.toWorld(0,76);hs.push({name:"outbound-ring-gate",x:i.x,z:i.z})}function su(i,t){let e=hs[0],n=1/0;for(const s of hs){const r=(s.x-i)*(s.x-i)+(s.z-t)*(s.z-t);r<n&&(n=r,e=s)}return{name:e.name,x:e.x,z:e.z}}const Wr=[{label:"the district deck parapet ring",inside:(i,t)=>Math.hypot(i,t-ne.centerR)<ne.parapetR,standMin:ne.deckY,standMax:ne.courtY,blockTop:ne.deckY+Vr},{label:"the causeway parapets",inside:(i,t)=>Math.abs(i)<ne.causewayHalf+1.3&&t>ne.spanR0&&t<ne.causewayR1,standMin:ne.causewayY(ne.spanR0),standMax:ne.causewayY(ne.causewayR1),blockTop:ne.causewayY(ne.spanR0)-.02+Vr}];function ru(i,t){for(const e of t)for(const[n,s]of[[i.min.x,i.min.z],[i.max.x,i.min.z],[i.min.x,i.max.z],[i.max.x,i.max.z],[(i.min.x+i.max.x)/2,(i.min.z+i.max.z)/2]]){const r=ne.toLocal(n,s);if(e.inside(r.lx,r.lz))return e}return null}function C_(i,t=Wr){const e=new R(0,-1,0),n=new Bn(new R,e,0,400),s=new R,r=6,o=[];let a=0,l=-1/0;for(const c of i){if(c.isGround||c.ringWall||iu(c.mesh))continue;const h=c.box,u=ru(h,t);if(!u)continue;const d=u.standMin+.06,p=u.standMax+ye.mantleCeiling+ks;let _=null;for(let g=0;g<=r&&_===null;g++)for(let f=0;f<=r;f++){s.set(h.min.x+(h.max.x-h.min.x)*g/r,h.max.y+5,h.min.z+(h.max.z-h.min.z)*f/r),n.set(s,e);const m=n.intersectObject(c.mesh,!1)[0];if(m&&m.point.y>d&&m.point.y<=p){_=m.point.y;break}}_!==null&&(l=Math.max(l,_),c.isBuild?o.push({type:c.type||"?",enclosure:u.label,standY:+_.toFixed(2),aboveStaticFloor:+(_-u.standMax).toFixed(2),jumpApexBoxFloor:+(_+ye.jumpBoxFloor).toFixed(2),clearsBarrier:_+ye.jumpBoxFloor>u.blockTop}):a++)}return{staticOffenders:a,playerPieces:o.length,piecesClearingBarrier:o.filter(c=>c.clearsBarrier).length,highestPlayerStand:l===-1/0?null:+l.toFixed(2),pieces:o.slice(0,12)}}function R_(i,t){const e=new R(0,-1,0),n=new Bn(new R,e,0,400),s=new R,r=[],o=12;for(const a of i){if(a.isGround||a.ringWall||iu(a.mesh))continue;const l=a.box,c=ru(l,t);if(!c)continue;const h=c.standMin+.06,u=c.standMax+ye.mantleCeiling+ks;let d=null;for(let p=0;p<=o&&d===null;p++)for(let _=0;_<=o;_++){s.set(l.min.x+(l.max.x-l.min.x)*p/o,l.max.y+5,l.min.z+(l.max.z-l.min.z)*_/o),n.set(s,e);const g=n.intersectObject(a.mesh,!1)[0];if(g&&g.point.y>h&&g.point.y<=u){d=g.point.y;break}}d!==null&&r.push(`${a.mesh.geometry.type} at (${((l.min.x+l.max.x)/2).toFixed(1)}, ${((l.min.z+l.max.z)/2).toFixed(1)}) inside ${c.label}: probe lands at y=${d.toFixed(2)}, which is inside the player's reach window (${h.toFixed(2)}, ${u.toFixed(2)}]`)}if(r.length)throw new Error(`buildHubDistrict: prop inside a parapet ring presents a standable/mantleable ledge.
`+r.map(a=>`  - ${a}`).join(`
`)+`
Fix it one of two ways: register its collider through blocker() so it is collision-only (invisible to every Player raycast), or make it a vertical prism whose top clears standMax + `+(ye.mantleCeiling+ks).toFixed(2)+". See the PLAYER_REACH note above.")}function $o(i,t,e){const n=e==="height",s=e==="rough",r=e==="emissive",o=on(5350343);r?(i.fillStyle="#000000",i.fillRect(0,0,t,t)):(i.fillStyle=n?"#8c8c8c":s?"#b6b6b6":"#a49e8d",i.fillRect(0,0,t,t));const a=.118,l=t*a,c=t*(1-a),h=5,u=t/h;if(!r){for(let g=0;g<h;g++){const f=g*u,m=3,x=(c-l)/m;for(let v=0;v<m;v++){const M=l+v*x,A=2.6,b=o();if(n){const y=150+Math.round((b-.5)*26);i.fillStyle=`rgb(${y},${y},${y})`}else if(s){const y=150+Math.round(b*72);i.fillStyle=`rgb(${y},${y},${y})`}else{const y=.88+b*.28;i.fillStyle=`rgb(${Math.round(174*y)},${Math.round(169*y)},${Math.round(154*y)})`}i.fillRect(M+A,f+A,x-A*2,u-A*2),i.lineWidth=Math.max(1.5,t/340),i.strokeStyle=n?"rgba(255,255,255,0.75)":s?"rgba(228,228,228,0.5)":"rgba(214,220,226,0.4)",i.beginPath(),i.moveTo(M+A,f+A),i.lineTo(M+x-A,f+A),i.stroke(),i.strokeStyle=n?"rgba(0,0,0,0.75)":s?"rgba(86,86,86,0.55)":"rgba(46,52,60,0.42)",i.beginPath(),i.moveTo(M+A,f+u-A),i.lineTo(M+x-A,f+u-A),i.stroke()}}for(const[g,f]of[[0,l],[c,t]]){i.fillStyle=n?"#c8c8c8":s?"#8e8e8e":"#7e8494",i.fillRect(g,0,f-g,t),i.strokeStyle=n?"rgba(255,255,255,0.9)":s?"rgba(210,210,210,0.6)":"rgba(178,196,220,0.5)",i.lineWidth=Math.max(2,t/260),i.beginPath(),i.moveTo(g+2,0),i.lineTo(g+2,t),i.moveTo(f-2,0),i.lineTo(f-2,t),i.stroke();for(let m=0;m<10;m++){const x=(m+.5)/10*t;i.fillStyle=n?"rgba(255,255,255,0.85)":s?"rgba(96,96,96,0.9)":"rgba(196,212,236,0.42)",i.beginPath(),i.arc((g+f)/2,x,Math.max(1.8,t/180),0,Math.PI*2),i.fill()}}}const d=r?[{c:"rgba(60,148,190,0.42)",w:t*.03,off:0},{c:"rgba(126,226,255,1)",w:t*.008,off:0}]:n?[{c:"rgba(40,40,40,0.9)",w:t*.01,off:0}]:s?[{c:"rgba(70,70,70,0.8)",w:t*.012,off:0}]:[{c:"rgba(108,208,244,0.14)",w:t*.03,off:0},{c:"rgba(178,232,255,0.62)",w:t*.008,off:0}];for(const g of d){i.strokeStyle=g.c,i.lineWidth=g.w;for(const f of[-t*.036,t*.036])i.beginPath(),i.moveTo(t/2+f,0),i.lineTo(t/2+f,t),i.stroke()}const p=r?[{c:"rgba(150,98,38,0.5)",w:t*.018},{c:"rgba(240,182,96,0.95)",w:t*.005}]:n||s?[]:[{c:"rgba(232,172,88,0.16)",w:t*.018},{c:"rgba(246,206,146,0.7)",w:t*.005}];for(const g of p){i.strokeStyle=g.c,i.lineWidth=g.w;for(const f of[l,c])i.beginPath(),i.moveTo(f,0),i.lineTo(f,t),i.stroke()}const _=r?"rgba(126,226,255,0.85)":n?"rgba(255,255,255,0.7)":s?"rgba(120,120,120,0.7)":"rgba(186,226,246,0.5)";i.strokeStyle=_,i.lineWidth=Math.max(3,t/120),i.lineJoin="round";for(const g of[t*.26,t*.74])i.beginPath(),i.moveTo(t*.44,g+t*.045),i.lineTo(t*.5,g-t*.045),i.lineTo(t*.56,g+t*.045),i.stroke()}let jo=null;function P_(){if(!jo){const i=n=>{const s=document.createElement("canvas");s.width=s.height=512,$o(s.getContext("2d"),512,n);const r=new pe(s);return r.colorSpace=te,r.wrapS=r.wrapT=Me,r},t=Bs((n,s)=>$o(n,s,"height"),512,4.5);t.wrapS=t.wrapT=Me;const e=zs((n,s)=>$o(n,s,"rough"),512);e.wrapS=e.wrapT=Me,jo={map:i("albedo"),emissive:i("emissive"),normal:t,rough:e}}return jo}function Ko(i,t,e,n={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,t);o.addColorStop(0,n.top||"#101a28"),o.addColorStop(1,n.bottom||"#0a1119"),r.fillStyle=o,r.fillRect(0,0,i,t),r.strokeStyle=n.frame||"rgba(126,226,255,0.5)",r.lineWidth=Math.max(2,t/46),r.strokeRect(r.lineWidth,r.lineWidth,i-r.lineWidth*2,t-r.lineWidth*2),r.strokeStyle=n.rule||"rgba(126,226,255,0.22)",r.lineWidth=Math.max(1,t/120);for(const l of n.rules||[])r.beginPath(),r.moveTo(i*.06,t*l),r.lineTo(i*.94,t*l),r.stroke();for(const l of e){r.font=`${l.weight||700} ${Math.round(t*l.size)}px "Segoe UI", system-ui, sans-serif`,r.fillStyle=l.color,r.textAlign=l.align||"center",r.textBaseline="middle";const c=l.align==="left"?i*.07:l.align==="right"?i*.93:i/2;r.fillText(l.text,c,t*l.y)}if(n.swatch){const l=n.swatch;r.strokeStyle="rgba(150,160,176,0.7)",r.fillStyle="rgba(96,106,124,0.28)",r.lineWidth=Math.max(2,t/70),r.fillRect(i*l.x,t*l.y,i*l.w,t*l.h),r.strokeRect(i*l.x,t*l.y,i*l.w,t*l.h),r.beginPath();for(let c=1;c<3;c++)r.moveTo(i*l.x,t*(l.y+l.h*c/3)),r.lineTo(i*(l.x+l.w),t*(l.y+l.h*c/3));r.moveTo(i*(l.x+l.w/2),t*l.y),r.lineTo(i*(l.x+l.w/2),t*(l.y+l.h)),r.stroke()}const a=new pe(s);return a.colorSpace=te,a}function Jo(i,t=.6){return new Rt({color:2765894,map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:t,roughness:.4,metalness:.1})}function L_(i,t,e){const n=ne,s=on(662579),r=new ue;i.add(r),r.rotation.y=Math.atan2(n.ux,n.uz),r.updateMatrixWorld(!0);const o=[],a=(X,j)=>o.push([X,j]),l=P_(),c=new Rt({color:13288370,map:l.map,normalMap:l.normal,normalScale:new mt(.34,.34),roughnessMap:l.rough,roughness:.76,metalness:.08,emissive:16777215,emissiveMap:l.emissive,emissiveIntensity:.55});for(const X of[l.map,l.normal,l.rough,l.emissive])X.repeat.set(1,4.2);const h=e.hullSideMat,u=e.mouldMat,d=eu(),p=(X,j)=>{const it=pt=>{const tt=pt.clone();return tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Me,tt.repeat.set(X,j),tt},et=it(d.map);return new Rt({color:10396600,map:et,normalMap:it(d.normal),normalScale:new mt(.8,.8),roughnessMap:it(d.rough),roughness:.78,metalness:.12,emissive:2831176,emissiveMap:et,emissiveIntensity:.3})},_=(X,j,it=5003382,et=.34,pt=1779520)=>{const tt=e.hullSideMat.map.clone();return tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Me,tt.repeat.set(X,j),new Rt({color:it,map:tt,roughness:.5,metalness:.38,emissive:pt,emissiveMap:tt,emissiveIntensity:et})},g=_(1,4),f=p(2.4,.5),m=p(9,.5),x=p(2.4,.4),v=new Rt({color:1382950,roughness:.62,metalness:.22}),M=new Rt({color:5924224,roughness:.52,metalness:.32}),A=new Rt({color:13607253,roughness:.35,metalness:.8,emissive:3022598,emissiveIntensity:.6}),b=new Rt({color:12577023,emissive:7135487,emissiveIntensity:.85,roughness:.3,metalness:.4}),y=new Rt({color:10475775,emissive:7135487,emissiveIntensity:.7,roughness:.28,metalness:.45}),P=n.causewayR1-n.causewayR0,U=n.causewayY1-n.causewayY0,S=Math.atan2(U,P),E=(n.causewayR0+n.causewayR1)/2,F=(n.causewayY0+n.causewayY1)/2,k=new Mt(n.causewayHalf*2,n.causewayThick,P/Math.cos(S)),W=new I(k,[h,h,c,v,h,h]);W.position.set(0,F-n.causewayThick/2,E),W.rotation.x=-S,W.receiveShadow=!0,W.castShadow=!0,r.add(W),a(W,{isGround:!0});for(const X of[-1,1]){const j=new I(new Mt(.34,.62,P/Math.cos(S)),m);j.position.set(X*(n.causewayHalf-.17),F-.15,E),j.rotation.x=-S,j.castShadow=!0,j.receiveShadow=!0,r.add(j)}const J=n.causewayR1+.6-n.spanR0,z=(n.spanR0+n.causewayR1+.6)/2;for(const X of[-1,1]){const j=new I(new Mt(.5,1.25,J),h);j.position.set(X*2.45,n.causewayY(z)-n.causewayThick-.55,z),j.rotation.x=-S,j.castShadow=!0,r.add(j)}for(let X=n.spanR0+.9;X<n.causewayR1;X+=2.1){const j=new I(new Mt(6.6,.34,.36),h);j.position.set(0,n.causewayY(X)-n.causewayThick-1.02,X),j.castShadow=!0,r.add(j);const it=new I(new Mt(.2,.2,2.1),y);it.position.set(0,n.causewayY(X)-n.causewayThick-.42,X+1.05),r.add(it)}const Y=new I(new Mt(1.1,2.6,J*.62),h);Y.position.set(0,n.causewayY(z)-n.causewayThick-1.9,z),Y.rotation.x=-S,r.add(Y);const H=(X,j,it,et,pt)=>{const tt=new I(new Mt(it,n.parapetH,.42),f);tt.position.set(X,pt+n.parapetH/2,j),tt.rotation.y=et,tt.castShadow=!0,tt.receiveShadow=!0,r.add(tt),a(tt,{ringWall:!0});const C=Xi(it,Vr,.42);C.position.set(X,pt+Vr/2,j),C.rotation.y=et,r.add(C),a(C,{ringWall:!0});const w=new I(new Mt(it,.11,.16),A);w.position.set(X,pt+1.28,j),w.rotation.y=et,r.add(w);for(const B of[-.32,.32]){const Z=new I(new Mt(.13,.45,.13),f);Z.position.set(X+Math.cos(et)*it*B,pt+n.parapetH+.22,j-Math.sin(et)*it*B),r.add(Z)}};{const X=n.spanR0,j=n.causewayR1+.35,it=Math.max(1,Math.round((j-X)/2.8)),et=(j-X)/it;for(let pt=0;pt<it;pt++){const tt=X+et*(pt+.5);for(const C of[-1,1])H(C*(n.causewayHalf+.22),tt,et,Math.PI/2,n.causewayY(tt)-.02)}}for(const X of[44.5,51]){const j=n.causewayY(X);for(const pt of[-1,1]){const tt=new I(new Mt(.56,5.1,.66),g);tt.position.set(pt*(n.causewayHalf+.72),j+2.55,X),tt.castShadow=!0,tt.receiveShadow=!0,r.add(tt),a(tt,{});const C=new I(new Mt(.66,.16,.76),A);C.position.set(pt*(n.causewayHalf+.72),j+4.5,X),r.add(C);const w=new I(new Ve(.26,0),b);w.position.set(pt*(n.causewayHalf+.72),j+5.5,X),r.add(w)}const it=new I(new Mt((n.causewayHalf+1.05)*2,.5,.7),x);it.position.set(0,j+5.35,X),it.castShadow=!0,r.add(it);const et=new I(new Ve(.34,0),b);et.position.set(0,j+5.95,X),r.add(et);for(const pt of[-1,1]){const tt=new I(new Vt(.045,.045,5.2,5),y);tt.position.set(pt*(n.causewayHalf+.36),j+2.6,X),tt.rotation.z=pt*.07,r.add(tt)}}const ut=new I(new Vt(n.deckR,n.deckR+.4,1.1,32),[h,e.plazaTopMat,v]);ut.position.set(0,n.deckY-.55,n.centerR),ut.receiveShadow=!0,ut.castShadow=!0,r.add(ut),a(ut,{isGround:!0});const ot=new I(new Vt(n.deckR+.4,n.deckR*.62,2.7,32),h);ot.position.set(0,n.deckY-2.45,n.centerR),ot.castShadow=!0,r.add(ot);const dt=new I(new Vt(n.deckR*.62,n.deckR*.34,1.6,16),v);dt.position.set(0,n.deckY-4.6,n.centerR),r.add(dt);const Ft=new I(new Be(n.deckR*.34,2.4,12),h);Ft.position.set(0,n.deckY-6.6,n.centerR),Ft.rotation.x=Math.PI,r.add(Ft);for(let X=0;X<10;X++){const j=X/10*Math.PI*2,it=new I(new Vt(.18,.34,2,5),v);it.position.set(Math.sin(j)*(n.deckR-1.4),n.deckY-1.9,n.centerR+Math.cos(j)*(n.deckR-1.4)),it.rotation.z=Math.sin(j)*.16,it.rotation.x=-Math.cos(j)*.16,r.add(it)}const Wt=new I(new xe(n.deckR+.16,.2,8,72),u);Wt.rotation.x=Math.PI/2,Wt.position.set(0,n.deckY-.1,n.centerR),Wt.castShadow=!0,Wt.receiveShadow=!0,r.add(Wt);const K=new I(new xe(n.deckR-.22,.055,8,72),y);K.rotation.x=Math.PI/2,K.position.set(0,n.deckY+.02,n.centerR),r.add(K);for(let j=0;j<30;j++){const it=j/30*Math.PI*2;let et=Math.abs(it-Math.PI);if(et>Math.PI&&(et=Math.PI*2-et),et<.31)continue;const pt=Math.sin(it)*n.parapetR,tt=n.centerR+Math.cos(it)*n.parapetR,C=Math.PI*2*n.parapetR/30*1.06;H(pt,tt,C,it,n.deckY)}const q=new I(new Vt(n.courtR,n.courtR+.35,.9,8),[h,e.daisTopMat,v]);q.position.set(0,n.courtY-.45,n.centerR),q.receiveShadow=!0,q.castShadow=!0,r.add(q),a(q,{isGround:!0});const at=new I(new xe(n.courtR+.28,.18,8,56),u);at.rotation.x=Math.PI/2,at.position.set(0,n.courtY-.06,n.centerR),at.castShadow=!0,at.receiveShadow=!0,r.add(at);const ft=new I(new xe(n.courtR+.02,.05,8,48),y);ft.rotation.x=Math.PI/2,ft.position.set(0,n.courtY+.03,n.centerR),r.add(ft);for(let X=0;X<8;X++){const j=X/8*Math.PI*2+Math.PI/8,it=Math.sin(j)*(n.courtR-.6),et=n.centerR+Math.cos(j)*(n.courtR-.6),pt=new I(new Vt(.16,.24,.9,6),M);pt.position.set(it,n.courtY+.45,et),pt.castShadow=!0,r.add(pt);const tt=new I(new Ve(.18,0),b);tt.position.set(it,n.courtY+1.08,et),r.add(tt)}{const X=new ue;X.position.set(-8.4,n.deckY,65.6),X.rotation.y=1.98,r.add(X);const j=new I(new Vt(3.3,3.5,.34,6),f);j.position.y=.17,j.receiveShadow=!0,j.castShadow=!0,X.add(j),X.add(En(3.6,.62,.02));const it=3.1;for(let St=0;St<6;St++){const Bt=St/6*Math.PI*2,Ht=new I(new Mt(.3,it,.3),g);Ht.position.set(Math.cos(Bt)*2.9,it/2+.34,Math.sin(Bt)*2.9),Ht.rotation.y=-Bt,Ht.castShadow=!0,X.add(Ht);const Et=Xi(.3,it,.3);Et.position.copy(Ht.position),Et.rotation.y=-Bt,X.add(Et),a(Et,{})}const et=new I(new Vt(2.5,3.55,.62,6),x);et.position.y=4.24,et.castShadow=!0,X.add(et);const pt=new I(new xe(3.4,.07,6,36),A);pt.rotation.x=Math.PI/2,pt.position.y=3.95,X.add(pt);const tt=new I(new Ve(.42,0),b);tt.position.y=5,X.add(tt);const C=new I(new Mt(1.9,1,1.2),g);C.position.y=.84,C.castShadow=!0,C.receiveShadow=!0,X.add(C);const w=Xi(1.9,1,1.2);w.position.copy(C.position),X.add(w),a(w,{});const B=new I(new Ve(.44,0),b);B.position.set(0,1.72,0),X.add(B);const Z=Ko(768,192,[{text:"FORGE",size:.46,y:.52,color:"#ffe1a8"}]),rt=new I(new Ye(3,.75),Jo(Z,.7));rt.position.set(0,3.5,3.02),X.add(rt);const Q=new I(new Mt(3.2,.92,.16),f);Q.position.set(0,3.5,2.84),Q.castShadow=!0,X.add(Q);const Ct=Ko(1024,512,[{text:"BLUEPRINT LIBRARY",size:.095,y:.13,color:"#7ee2ff",align:"left"},{text:"CERTIFIED PANEL (TIER 2)",size:.095,y:.35,color:"#c3ccdb",align:"left"},{text:"LOCKED",size:.105,y:.35,color:"#ff9f6b",align:"right"},{text:"REQUIRES",size:.07,y:.61,color:"#8fa2bb",align:"left"},{text:"MULTI-STEP EQUATION MASTERY",size:.085,y:.76,color:"#e2eaf5",align:"left"}],{rules:[.22,.5],swatch:{x:.8,y:.56,w:.15,h:.3}}),gt=2.47,xt=new I(new Ye(2.5,1.25),Jo(Ct,.62));xt.position.set(0,gt,1.32),xt.rotation.x=-.2,X.add(xt);const qt=new I(new Mt(2.68,1.42,.14),g);qt.position.set(0,gt,1.16),qt.rotation.x=-.2,qt.castShadow=!0,X.add(qt);const ct=new I(new Mt(.24,1.92,.24),f);ct.position.set(0,1.26,1.28),X.add(ct)}{const X=new ue;X.position.set(0,n.deckY,81),r.add(X);const j=p(1,2.6),it=p(1.4,.4),et=p(5,.6),pt=6,tt=3.1;for(const gt of[-1,1]){const xt=new I(new Mt(1.2,pt,1.5),j);xt.position.set(gt*tt,pt/2,0),xt.castShadow=!0,xt.receiveShadow=!0,X.add(xt),a(xt,{});const qt=new I(new Mt(1.7,.46,2),it);qt.position.set(gt*tt,.23,0),qt.castShadow=!0,X.add(qt);const ct=En(1.8,.76,.02);ct.position.x=gt*tt,X.add(ct);const St=new I(new Mt(1.32,.18,1.62),A);St.position.set(gt*tt,pt-.7,0),X.add(St);const Bt=new I(new Ve(.3,0),A);Bt.position.set(gt*tt,pt+.42,0),X.add(Bt)}const C=new I(new xe(tt,.46,8,22,Math.PI),et);C.position.y=pt,C.castShadow=!0,X.add(C);const w=new I(new Mt(tt*2+1.5,.5,1.55),it);w.position.y=pt+tt+.25,w.castShadow=!0,X.add(w);const B=new I(new xe(.62,.08,6,22),A);B.position.y=pt+tt+.86,X.add(B);const Z=new I(new Mt(tt*2-.8,pt-.4,.4),_(2.4,2.4,7372190,.85,4478334));Z.position.set(0,(pt-.4)/2,0),Z.castShadow=!0,Z.receiveShadow=!0,X.add(Z),a(Z,{});for(let gt=0;gt<4;gt++){const xt=new I(new Mt(tt*2-.6,.16,.5),A);xt.position.set(0,.9+gt*1.3,0),X.add(xt)}const rt=Ko(1024,256,[{text:"ALGEBRA RING  ·  OUTBOUND TRANSIT",size:.2,y:.33,color:"#cfe0f2"},{text:"CTA CLEARANCE REQUIRED",size:.17,y:.72,color:"#ffb457"}],{rules:[.5],frame:"rgba(255,180,87,0.45)",rule:"rgba(255,180,87,0.22)"}),Q=new I(new Ye(5.6,1.4),Jo(rt,.6));Q.position.set(0,pt+tt+.25,-.9),Q.rotation.y=Math.PI,Q.rotation.x=.14,X.add(Q);const Ct=new I(new Mt(6,1.7,.22),it);Ct.position.set(0,pt+tt+.25,-.74),Ct.rotation.y=Math.PI,Ct.rotation.x=.14,Ct.castShadow=!0,X.add(Ct)}const Ut=[2846673,13712187,14725690,5913553],lt=[[-11,70.5],[11,70.5],[-6.2,78.4],[6.2,78.4]],nt=1.15;lt.forEach(([X,j],it)=>{nu(r,X,j,Ut[it%4],null,nt,Math.atan2(-X,-(j-n.centerR)),n.deckY);const et=6.4*nt,pt=Xi(.24,et,.24);pt.position.set(X,n.deckY+et/2,j),r.add(pt),a(pt,{})});for(const[X,j]of[[-11.6,63],[11.6,63],[-11.6,77.5],[11.6,77.5]]){const{group:it,shaft:et}=tu(s);et.material.color.set(6320271),it.position.set(X,n.deckY,j),r.add(it);const pt=et.geometry.parameters.height,tt=Xi(.64,pt,.64);tt.position.set(X,n.deckY+pt/2,j),r.add(tt),a(tt,{})}const vt=[.58,.02,.1,.75,.06,.52],Pt=[[5.6,61.5,0],[-4.2,74.5,0],[9.2,75.6,0],[-10.2,68.5,0],[2.4,58.6,0],[0,70,n.courtY-n.deckY]];for(const[X,j,it]of Pt){const et=3+Math.floor(s()*3),pt=Math.atan2(-X,-(j-n.centerR))+(s()-.5)*1.1;for(let tt=0;tt<et;tt++){const C=.7+s()*1.7,w=s()*Math.PI*2,B=Qh(s,vt[Math.floor(s()*vt.length)]);B.position.set(X+Math.cos(w)*C,n.deckY+it,j+Math.sin(w)*C),B.rotation.y=pt+(s()-.5)*1.4,B.scale.setScalar(.85+s()*.3),r.add(B)}}for(const X of[-1,1]){const j=new I(new Mt(.62,2.5,.62),f);j.position.set(X*4.8,n.deckY+1.25,57.2),j.castShadow=!0,j.receiveShadow=!0,r.add(j);const it=Xi(.62,2.5,.62);it.position.copy(j.position),r.add(it),a(it,{});const et=new I(new Ve(.32,0),b);et.position.set(X*4.8,n.deckY+2.9,57.2),r.add(et);const pt=new I(new Mt(.8,.16,.8),A);pt.position.set(X*4.8,n.deckY+2.45,57.2),r.add(pt)}r.updateMatrixWorld(!0);for(const[X,j]of o)je(t,X,j);const L=Wr;for(const X of L){const j=X.standMax+ye.jumpBoxFloor;if(X.blockTop<j+ks)throw new Error(`buildHubDistrict: ${X.label} can be jumped. Barrier top ${X.blockTop.toFixed(2)} vs jump-apex box floor ${j.toFixed(2)} (+${ks} margin). Raise PARAPET_BLOCK_H.`)}return R_(t,L),{group:r,trimMat:y,glowMat:b}}function I_(i){i.fog=new xl(11455205,.008);const t=on(90210),e=[{color:16773832,size:34,dist:900,dir:new R(.35,.55,-.75),glowColor:16768164,glowOpacity:.62,rays:9,rayOpacity:.1},{color:16771552,size:20,dist:950,dir:new R(-.15,.42,-.9),glowColor:16767440,glowOpacity:.38,rays:5,rayOpacity:.045},{color:14676735,size:15,dist:1e3,dir:new R(.65,.3,-.62),glowColor:13625599,glowOpacity:.34,rays:4,rayOpacity:.04}],n=a_(e),s=new Oe(1400,32,32),r=new Ue({map:n,side:Xe,fog:!1}),o=new I(s,r);i.add(o);const a=[],l=[],c=l_("rgba(255,250,232,0.95)","rgba(255,226,168,0.5)"),h=c_();for(const ht of e){const Lt=new Ue({color:ht.color,fog:!1}),Gt=new I(new Oe(ht.size,16,16),Lt),It=ht.dir.clone().normalize();Gt.position.copy(It.multiplyScalar(ht.dist)),i.add(Gt),a.push(Gt);const ie=w_(t,ht,c,h);i.add(ie),l.push(ie)}b_(i,t);const u=new Xg(9420264,3880231,.15);i.add(u);const d=new ko(16768944,2.93);d.position.set(116,130,160),d.castShadow=!0,d.shadow.mapSize.set(4096,4096),d.shadow.camera.left=-58,d.shadow.camera.right=58,d.shadow.camera.top=58,d.shadow.camera.bottom=-58,d.shadow.camera.far=400,d.shadow.camera.updateProjectionMatrix(),d.shadow.bias=-2e-4,d.shadow.normalBias=.035,d.shadow.radius=1,i.add(d),i.add(d.target);const p=new ko(8173808,.17);p.position.set(-100,60,120),i.add(p);const _=new ko(11980274,.09);_.position.set(-10,45,90),_.target.position.set(0,2,0),i.add(_),i.add(_.target);const g=[],f=on(1337),m=h_(),x=new Rt({map:m,roughness:.95,metalness:.02}),v=new Vt(42,42,1,24,1,!1),M=new I(v,x);M.position.y=-.5,M.receiveShadow=!0,M.castShadow=!1,i.add(M),je(g,M,{isGround:!0});const A=new Kr(Qa,jh,96,12),b=A.attributes.position,y=new Float32Array(b.count*4),P=new Nt($h);for(let ht=0;ht<b.count;ht++){const Lt=Math.hypot(b.getX(ht),b.getY(ht));y[ht*4]=P.r,y[ht*4+1]=P.g,y[ht*4+2]=P.b,y[ht*4+3]=Kh(Lt)}A.setAttribute("color",new ze(y,4));const U=new I(A,new Ue({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:We}));U.rotation.x=-Math.PI/2,U.position.y=.05,U.renderOrder=3,i.add(U);const S=g_(),E=__(),F=Bs((ht,Lt)=>tl(ht,Lt,"height"),1024,5.5),k=zs((ht,Lt)=>tl(ht,Lt,"rough"),1024),W=new Rt({map:S,normalMap:F,normalScale:new mt(.3,.3),roughnessMap:k,emissive:16777215,emissiveMap:E,emissiveIntensity:.75,roughness:.78,metalness:.06}),J=new Rt({color:10131343,roughness:.75,metalness:.1}),z=new I(new Vt(25,25,.16,48),[J,W,J]);z.position.y=-.08,z.receiveShadow=!0,i.add(z);const Y=new Vt(9,9.4,1.2,8),H=m_(),ut=new Rt({color:2304831,roughness:.45,metalness:.35,map:H,emissive:1715261,emissiveMap:H,emissiveIntensity:.35}),ot=Bc(!1),dt=Bc(!0),Ft=Bs((ht,Lt)=>el(ht,Lt,"height"),1024,5.5),Wt=zs((ht,Lt)=>el(ht,Lt,"rough"),1024),K=new Rt({map:ot,normalMap:Ft,normalScale:new mt(.48,.48),roughnessMap:Wt,emissive:16777215,emissiveMap:dt,emissiveIntensity:.13,roughness:.66,metalness:.12}),q=new Rt({color:1448486,roughness:.6,metalness:.2}),at=new I(Y,[ut,K,q]);at.position.y=.3,at.receiveShadow=!0,at.castShadow=!0,i.add(at),je(g,at,{isGround:!0});const ft=new Rt({color:2896966,roughness:.5,metalness:.3,map:H,emissive:1582906,emissiveMap:H,emissiveIntensity:.3}),Ut=new Rt({color:6973792,roughness:.72,metalness:.12}),lt=new I(new Vt(12.6,13,.9,16),[ft,Ut,Ut]);lt.position.y=0,lt.receiveShadow=!0,lt.castShadow=!0,i.add(lt),je(g,lt,{isGround:!0});const nt=new Rt({color:10475775,emissive:7135487,emissiveIntensity:.55,roughness:.3,metalness:.45}),vt=new I(new xe(12.68,.05,8,56),nt);vt.rotation.x=Math.PI/2,vt.position.y=.46,i.add(vt);const Pt=new Rt({color:10475775,emissive:7135487,emissiveIntensity:.9,roughness:.25,metalness:.5}),L=new I(new xe(9.2,.055,8,48),Pt);L.rotation.x=Math.PI/2,L.position.y=.93,i.add(L);const X=new Rt({color:9078652,roughness:.62,metalness:.1}),j=new I(new xe(9.24,.19,8,64),X);j.rotation.x=Math.PI/2,j.position.y=.86,j.castShadow=!0,j.receiveShadow=!0,i.add(j);const it=new I(new xe(12.72,.17,8,72),X);it.rotation.x=Math.PI/2,it.position.y=.41,it.castShadow=!0,it.receiveShadow=!0,i.add(it);const et=new I(new xe(25.1,.16,6,96),X);et.rotation.x=Math.PI/2,et.position.y=.02,et.receiveShadow=!0,et.castShadow=!0,i.add(et);const pt=new Rt({color:7311280,emissive:3108776,emissiveIntensity:.3,roughness:.4,metalness:.4}),tt=new I(new xe(9.35,.05,8,48),pt);tt.rotation.x=Math.PI/2,tt.position.y=.5,i.add(tt);const C=new Rt({color:1843504,roughness:.55,metalness:.4}),w=new Rt({color:2765380,roughness:.5,metalness:.4}),B=new Rt({color:10474218,emissive:5224152,emissiveIntensity:.5,roughness:.3,metalness:.4}),Z=new Rt({color:13213786,roughness:.34,metalness:.85,emissive:2759686,emissiveIntensity:.5}),rt=8;for(let ht=0;ht<rt;ht++){const Lt=ht/rt*Math.PI*2,Gt=new I(new Vt(.16,.32,1.5,5),C);Gt.position.set(Math.cos(Lt)*8.4,-.7,Math.sin(Lt)*8.4),Gt.castShadow=!0,i.add(Gt);const It=Lt+Math.PI/rt,ie=Math.cos(It)*12.05,_e=Math.sin(It)*12.05,Se=new I(Sn(new Vt(.15,.24,1.15,6)),w);Se.position.set(ie,1.02,_e),Se.castShadow=!0,i.add(Se),je(g,Se);const Te=Z,Mn=new I(Sn(new Vt(.2,.2,.1,6)),Te);Mn.position.set(ie,1.5,_e),i.add(Mn);const Ze=new I(new Ve(.115,0),B);Ze.position.set(ie,1.72,_e),Ze.rotation.y=It,i.add(Ze)}const Q=new Ue({map:u_(200),transparent:!0,opacity:.16,blending:bn,depthWrite:!1}),Ct=new I(new Ye(16,16),Q);Ct.rotation.x=-Math.PI/2,Ct.position.y=.95,i.add(Ct),v_(i,g);const gt=[{x:-40,y:18,z:-55,s:2.4,hue:.58,arch:0,land:0},{x:41.3,y:16,z:-66.1,s:2.9,hue:.08,arch:1,land:1},{x:-27,y:11,z:-94.2,s:1.8,hue:.75,arch:2,land:2},{x:39,y:12.5,z:-96.4,s:2.1,hue:.14,arch:1,land:3},{x:7.6,y:18,z:-144.8,s:3.4,hue:.6,arch:0,land:1},{x:-49,y:14,z:-41.1,s:1.5,hue:.46,arch:2,land:2},{x:48.3,y:11.5,z:-45,s:1.9,hue:.02,arch:0,land:3}];for(const ht of gt)y_(i,ht.x,ht.y,ht.z,ht.s,ht.hue,ht.arch,f,ht.land);const xt=[2846673,13712187,14725690,5913553],qt=[],ct=(ht,Lt,Gt=0)=>{if(Math.hypot(ht-Zt.x,Lt-Zt.z)<=Zt.clearRadius+Gt)return!1;const It=ht*Zt.ux+Lt*Zt.uz;return!(Math.abs(ht*Zt.uz-Lt*Zt.ux)<Zt.corridorHalfWidth+Gt&&It>8&&It<Zt.radius+1)},St=(ht,Lt,Gt)=>{const It=ht*Zt.ux+Lt*Zt.uz;if(It<Zt.radius||It>ne.causewayR1)return[ht,Lt];const ie=ne.nx,_e=ne.nz,Se=ht*ie+Lt*_e,Te=ne.causewayHalf+Gt;if(Math.abs(Se)>=Te)return[ht,Lt];const Mn=(Te-Math.abs(Se))*(Se>=0?1:-1);return[ht+ie*Mn,Lt+_e*Mn]},Bt=[{r:15,scale:1,offset:.4,count:4},{r:26.5,scale:1.75,offset:.4+Math.PI/4,count:4},{r:20,scale:1.3,offset:.4+Math.PI/8,count:4}];for(let ht=0;ht<Bt.length;ht++){const Lt=Bt[ht];for(let Gt=0;Gt<Lt.count;Gt++){let It=Gt/Lt.count*Math.PI*2+Lt.offset;for(let Se=0;Se<8&&!ct(Math.cos(It)*Lt.r,Math.sin(It)*Lt.r,1);Se++)It+=Math.PI/10;const[ie,_e]=St(Math.cos(It)*Lt.r,Math.sin(It)*Lt.r,1.7);qt.push(nu(i,ie,_e,xt[(Gt+ht)%xt.length],g,Lt.scale,Math.atan2(-ie,-_e)))}}for(let ht=0;ht<4;ht++)S_(i,g,Math.PI/4+ht/4*Math.PI*2,17.5);for(let ht=0;ht<30;ht++){let Lt=f()*Math.PI*2,Gt=14+f()*26;for(let Te=0;Te<12&&!ct(Math.cos(Lt)*Gt,Math.sin(Lt)*Gt);Te++)Lt=f()*Math.PI*2,Gt=14+f()*26;const[It,ie]=St(Math.cos(Lt)*Gt,Math.sin(Lt)*Gt,1.8),{group:_e,trunk:Se}=Zh(f,It,ie);Go(_e,Math.hypot(It,ie)),i.add(_e),_e.updateMatrixWorld(!0),je(g,Se)}const Ht=[.58,.02,.1,.75,.06,.52],Et=14;for(let ht=0;ht<Et;ht++){const Lt=f()*Math.PI*2;let Gt=15+f()*23,It=Lt;for(let Ze=0;Ze<12&&!ct(Math.cos(It)*Gt,Math.sin(It)*Gt,1.5);Ze++)It=f()*Math.PI*2,Gt=15+f()*23;const[ie,_e]=St(Math.cos(It)*Gt,Math.sin(It)*Gt,1.6),Se=Gt<12.4?.45:0,Te=2+Math.floor(f()*4),Mn=Math.atan2(-ie,-_e)+(f()-.5)*1.2;for(let Ze=0;Ze<Te;Ze++){const gs=.6+f()*1.9,_s=f()*Math.PI*2,Cn=Qh(f,Ht[Math.floor(f()*Ht.length)]);Cn.position.set(ie+Math.cos(_s)*gs,Se,_e+Math.sin(_s)*gs),Cn.rotation.y=Mn+(f()-.5)*1.5,Cn.scale.setScalar(.85+f()*.3),Go(Cn,Math.hypot(Cn.position.x,Cn.position.z)),i.add(Cn)}}for(let ht=0;ht<9;ht++){let Lt=f()*Math.PI*2,Gt=20+f()*14;for(let Te=0;Te<12&&!ct(Math.cos(Lt)*Gt,Math.sin(Lt)*Gt,1);Te++)Lt=f()*Math.PI*2,Gt=20+f()*14;const{group:It,shaft:ie}=tu(f),[_e,Se]=St(Math.cos(Lt)*Gt,Math.sin(Lt)*Gt,1.6);It.position.set(_e,0,Se),Go(It,Math.hypot(_e,Se)),i.add(It),It.updateMatrixWorld(!0),je(g,ie)}const Qt=L_(i,g,{plazaTopMat:W,daisTopMat:K,hullSideMat:ut,mouldMat:X}),$t=2,he=.055,D=[Sr(t),Sr(t),Sr(t),Sr(t)],Tt=Math.PI/180,$=[-64,36,96,164,-124].map(ht=>(ht-90)*Tt),st=[{count:16,offset:-.1,dMin:150,dMax:310,color:16514559,opacity:.66,hFrac:.115},{count:15,offset:0,dMin:310,dMax:620,color:15660541,opacity:.56,hFrac:.11},{count:12,offset:.1,dMin:620,dMax:1150,color:14674680,opacity:.46,hFrac:.1}];for(const ht of st)for(let Lt=0;Lt<ht.count;Lt++){const Gt=$[Lt%$.length]+ht.offset+(t()-.5)*.42,It=ht.dMin+t()*(ht.dMax-ht.dMin),ie=It*ht.hFrac*(.78+t()*.55),_e=t()<.35?.02+t()*.085:t()*.012,Se=$t+(he+_e)*It-ie*.5,Te=zc(t,D,ht.color,ht.opacity,ie*2.15,ie);Te.position.set(Math.cos(Gt)*It,Se,Math.sin(Gt)*It),i.add(Te)}for(let ht=0;ht<11;ht++){const Lt=(ht+t()*.85)/11*Math.PI*2,Gt=620+t()*560,It=Gt*(.075+t()*.05),ie=zc(t,D,15923197,.3+t()*.16,It*2.3,It);ie.position.set(Math.cos(Lt)*Gt,Gt*(.18+t()*.26),Math.sin(Lt)*Gt),i.add(ie)}const wt=new Re,bt=220,Jt=new Float32Array(bt*3);for(let ht=0;ht<bt;ht++)Jt[ht*3]=(Math.random()-.5)*90,Jt[ht*3+1]=Math.random()*20,Jt[ht*3+2]=(Math.random()-.5)*90;wt.setAttribute("position",new ze(Jt,3));const we=new Bh({color:13627135,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:.5,blending:bn,depthWrite:!1}),Ne=new Rg(wt,we);i.add(Ne);const ee=new R(0,1.9,6);function ke(ht,Lt){for(const It of a)It.lookAt(0,0,0);for(const It of l)It.lookAt(0,0,0);d.target.position.set(0,0,0);for(const It of qt)It.cloth.userData.wave+=ht*2,It.cloth.rotation.y=Math.sin(It.cloth.userData.wave)*.12;Pt.emissiveIntensity=.9+Math.sin(Lt*1.5)*.15,Qt.trimMat.emissiveIntensity=.7+Math.sin(Lt*1.5-.9)*.12;const Gt=Ne.geometry.attributes.position;for(let It=0;It<bt;It++)Gt.array[It*3+1]+=ht*.4,Gt.array[It*3+1]>20&&(Gt.array[It*3+1]=0);Gt.needsUpdate=!0}return{scene:i,colliders:g,spawnPoint:ee,update:ke,ground:M,RESPAWN_GATES:hs,nearestGateRespawn:su,ringEnclosures:Wr,ringDiagnostic:()=>C_(g,Wr)}}const qi=8.6,Ji=1.7,ei=1.9,si=3.4,D_=2*(si-Ji/2),Zo=4.8,yr=si+Ji/2,U_=7.5,Qo=qi+.45,kc=new R(-2.35,0,Zt.terminalOffset);function ta(i,t,e){const n=e==="height",s=e==="rough";i.fillStyle=n?"#7a7a7a":s?"#a8a8a8":"#39415a",i.fillRect(0,0,t,t);const r=6,o=t/r;let a=7989;const l=()=>(a=a*1103515245+12345&2147483647,(a>>>8)/8388608);for(let d=0;d<r;d++){const p=d*o,_=3+d%2,g=t/_,f=d%2*g*.5;for(let m=-1;m<=_;m++){const x=m*g+f,v=g*.035;if(n){const M=132+Math.round((l()-.5)*22);i.fillStyle=`rgb(${M},${M},${M})`}else if(s){const M=138+Math.round(l()*70);i.fillStyle=`rgb(${M},${M},${M})`}else{const M=.84+l()*.34;i.fillStyle=`rgb(${Math.round(57*M)},${Math.round(65*M)},${Math.round(90*M)})`}i.fillRect(x+v,p+v,g-v*2,o-v*2),i.lineWidth=Math.max(1.5,t/300),i.strokeStyle=n?"rgba(255,255,255,0.8)":s?"rgba(225,225,225,0.55)":"rgba(158,186,224,0.5)",i.beginPath(),i.moveTo(x+v,p+v),i.lineTo(x+g-v,p+v),i.stroke(),i.strokeStyle=n?"rgba(0,0,0,0.8)":s?"rgba(75,75,75,0.6)":"rgba(12,16,26,0.6)",i.beginPath(),i.moveTo(x+v,p+o-v),i.lineTo(x+g-v,p+o-v),i.stroke();for(let M=0;M<4;M++){const A=x+v+(M+.5)/4*(g-v*2),b=p+v+o*.12;i.fillStyle=n?"rgba(255,255,255,0.9)":s?"rgba(90,90,90,0.9)":"rgba(180,200,226,0.42)",i.beginPath(),i.arc(A,b,Math.max(1.6,t/190),0,Math.PI*2),i.fill()}}}const c=t*.2,h=t*.12;i.save(),i.beginPath(),i.rect(0,c,t,h),i.clip(),i.fillStyle=n?"#4d4d4d":s?"#cccccc":"#2a3149",i.fillRect(0,c,t,h);const u=t/10;i.lineWidth=Math.max(2,t/170);for(let d=-1;d<11;d++)i.strokeStyle=n?"rgba(255,255,255,0.85)":s?"rgba(195,195,195,0.7)":"rgba(196,168,110,0.8)",i.beginPath(),i.moveTo(d*u,c+h*.86),i.lineTo(d*u+u*.5,c+h*.16),i.lineTo(d*u+u,c+h*.86),i.stroke();i.restore()}function N_(i){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,i);n.addColorStop(0,"#0b2136"),n.addColorStop(.5,"#0e2c46"),n.addColorStop(1,"#08182a"),e.fillStyle=n,e.fillRect(0,0,i,i);const s=8,r=i/s;e.lineWidth=Math.max(1.5,i/420);for(let a=0;a<=s;a++)e.strokeStyle="rgba(108,224,255,0.30)",e.beginPath(),e.moveTo(a*r,0),e.lineTo(a*r,i),e.moveTo(0,a*r),e.lineTo(i,a*r),e.stroke();for(let a=0;a<=s;a++)for(let l=0;l<=s;l++)e.strokeStyle=(l+a)%2===0?"rgba(150,236,255,0.55)":"rgba(108,224,255,0.28)",e.lineWidth=Math.max(2,i/300),e.beginPath(),e.arc(l*r,a*r,r*.3,0,Math.PI*2),e.stroke();e.strokeStyle="rgba(190,245,255,0.4)",e.lineWidth=Math.max(2.5,i/250);for(let a=-s;a<=s*2;a+=3)e.beginPath(),e.moveTo(a*r,0),e.lineTo((a+s)*r,i),e.stroke();const o=new pe(t);return o.colorSpace=te,o.wrapS=o.wrapT=Me,o}const ni=2048,$i=512;function Hc(i,t,e,n,s){const r=i.getContext("2d");r.clearRect(0,0,ni,$i);const o=r.createLinearGradient(0,0,0,$i);o.addColorStop(0,"#0a1524"),o.addColorStop(.5,"#0d1e31"),o.addColorStop(1,"#070f1c"),r.fillStyle=o,r.fillRect(0,0,ni,$i),r.fillStyle="rgba(255,255,255,0.035)";for(let u=0;u<$i;u+=6)r.fillRect(0,u,ni,2);r.strokeStyle=n,r.lineWidth=8,r.globalAlpha=.75,r.strokeRect(14,14,ni-28,$i-28),r.globalAlpha=1,r.fillStyle=n,r.beginPath(),r.arc(70,74,15,0,Math.PI*2),r.fill(),r.font="600 40px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif",r.textAlign="left",r.textBaseline="middle",r.fillText(s,104,76);const a=(u,d,p,_)=>{let g=p;for(;;){if(r.font=`${_} ${g}px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif`,r.measureText(u).width<=d||g<=20)return g;g-=2}};r.textAlign="center";const l=ni-140,c=a(t,l,150,"700");r.font=`700 ${c}px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif`,r.shadowColor=n,r.shadowBlur=26,r.fillStyle="#f2fbff",r.fillText(t,ni/2,240);const h=a(e,l,82,"600");r.font=`600 ${h}px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif`,r.shadowBlur=14,r.fillStyle=n,r.fillText(e,ni/2,372),r.shadowBlur=0}function Gc(i,t,e){const r=i.getContext("2d");r.clearRect(0,0,1024,640);const o=r.createLinearGradient(0,0,0,640);o.addColorStop(0,"#0d2136"),o.addColorStop(1,"#08131f"),r.fillStyle=o,r.fillRect(0,0,1024,640),r.strokeStyle="rgba(108,224,255,0.7)",r.lineWidth=6,r.strokeRect(18,18,988,604),r.fillStyle="rgba(108,224,255,0.95)",r.font="600 40px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif",r.textAlign="center",r.fillText("AXION",1024/2,110),r.fillStyle="#eaf6ff",r.font="700 62px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif";const a=String(t).split(" "),l=[];let c="";for(const u of a){const d=c?`${c} ${u}`:u;r.measureText(d).width>904&&c?(l.push(c),c=u):c=d}c&&l.push(c);const h=250-(l.length-1)*74/2;l.slice(0,4).forEach((u,d)=>r.fillText(u,1024/2,h+d*74)),r.fillStyle="rgba(190,220,240,0.75)",r.font="500 36px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif",r.fillText(e,1024/2,544),r.fillStyle="rgba(108,224,255,0.5)",r.font="500 44px 'Segoe UI', 'DejaVu Sans', system-ui, sans-serif",r.fillText("x   +   n   =   ?",1024/2,468)}function F_(i,t){const e=new ue;e.position.set(Zt.x,0,Zt.z),e.rotation.y=Math.atan2(-Zt.x,-Zt.z),e.updateMatrixWorld(!0);const n=new pe((()=>{const q=document.createElement("canvas");return q.width=q.height=512,ta(q.getContext("2d"),512,"albedo"),q})());n.colorSpace=te,n.wrapS=n.wrapT=Me;const s=Bs((q,at)=>ta(q,at,"height"),512,4);s.wrapS=s.wrapT=Me;const r=zs((q,at)=>ta(q,at,"rough"),512);r.wrapS=r.wrapT=Me;const o=(q,at)=>{const ft=lt=>{const nt=lt.clone();return nt.needsUpdate=!0,nt.wrapS=nt.wrapT=Me,nt.repeat.set(q,at),nt},Ut=ft(n);return new Rt({color:11055304,map:Ut,normalMap:ft(s),normalScale:new mt(.85,.85),roughnessMap:ft(r),roughness:.72,metalness:.28,emissive:2765648,emissiveMap:Ut,emissiveIntensity:.28})},a=new Rt({color:13607253,roughness:.35,metalness:.8,emissive:3022598,emissiveIntensity:.6}),l=new Rt({color:16767392,emissive:16757847,emissiveIntensity:.85,roughness:.3,metalness:.4}),c=o(1,3),h=o(2,1.2),u=o(1.4,.35);for(const q of[-1,1]){const at=new I(new Mt(Ji,qi,ei),c);at.position.set(q*si,qi/2,0),at.castShadow=!0,at.receiveShadow=!0,e.add(at),je(t,at);const ft=new I(new Mt(Ji+.55,.5,ei+.55),u);ft.position.set(q*si,.25,0),ft.castShadow=!0,ft.receiveShadow=!0,e.add(ft);const Ut=En(1.7,.78);Ut.position.x=q*si,e.add(Ut);const lt=new I(new Mt(Ji+.14,.18,ei+.14),a);lt.position.set(q*si,qi-.85,0),e.add(lt);const nt=U_-yr,vt=new I(new Mt(nt,Zo,ei*.8),h);vt.position.set(q*(yr+nt/2),Zo/2,0),vt.castShadow=!0,vt.receiveShadow=!0,e.add(vt),je(t,vt);const Pt=new I(new Mt(nt+.3,.34,ei*.8+.3),u);Pt.position.set(q*(yr+nt/2),Zo+.17,0),Pt.castShadow=!0,e.add(Pt);const L=En(nt*.8,.6);L.position.x=q*(yr+nt/2),L.scale.set(1,.5,1),e.add(L);const X=new I(new Ve(.34,0),l);X.position.set(q*si,qi+.55,0),e.add(X)}const d=new I(new Mt(si*2+Ji+1,.9,ei+.35),u);d.position.y=Qo,d.castShadow=!0,d.receiveShadow=!0,e.add(d);const p=N_(512);p.repeat.set(2,3);const _=new Rt({color:8378111,map:p,emissive:7135487,emissiveMap:p,emissiveIntensity:.75,roughness:.25,metalness:.35,transparent:!0,opacity:.78,depthWrite:!1,side:We}),g=qi-.7,f=new I(new Mt(D_,g,.34),_);f.position.set(0,g/2,0),f.renderOrder=1,e.add(f);const m=new I(new xe(1.35,.075,6,28),new Rt({color:13607253,roughness:.35,metalness:.8,emissive:3811080,emissiveIntensity:.7}));m.position.set(0,g*.52,.24),e.add(m);const x=document.createElement("canvas");x.width=ni,x.height=$i,Hc(x,"…","…","#ffb457","LATTICE");const v=new pe(x);v.colorSpace=te;const M=new Rt({color:2765894,map:v,emissive:16777215,emissiveMap:v,emissiveIntensity:.62,roughness:.4,metalness:.1}),A=new I(new Ye(5.8,1.45),M);A.position.set(0,Qo,ei/2+.34),A.rotation.x=-.16,e.add(A);const b=new I(new Mt(6.2,1.75,.24),u);b.position.set(0,Qo,ei/2+.1),b.rotation.x=-.16,b.castShadow=!0,e.add(b);const y=new ue;y.position.copy(kc),y.rotation.y=.32,e.add(y);const P=new I(new Mt(1.55,1.15,.95),o(1,.5));P.position.y=.575,P.castShadow=!0,P.receiveShadow=!0,y.add(P);const U=new I(new Mt(1.85,.18,1.2),u);U.position.y=.09,U.castShadow=!0,y.add(U),y.add(En(1.15,.72));const S=new I(new Mt(.34,.62,.34),u);S.position.y=1.42,S.castShadow=!0,y.add(S);const E=new I(new Ve(.26,0),new Rt({color:12577023,emissive:7135487,emissiveIntensity:.95,roughness:.3,metalness:.4}));E.position.set(0,3.05,0),y.add(E);const F=document.createElement("canvas");F.width=1024,F.height=640,Gc(F,"AXION TERMINAL","…");const k=new pe(F);k.colorSpace=te;const W=new Rt({color:2833746,map:k,emissive:16777215,emissiveMap:k,emissiveIntensity:.55,roughness:.35,metalness:.15}),J=new I(new Ye(1.9,1.19),W);J.position.set(0,2.05,.2),J.rotation.x=-.34,y.add(J);const z=new I(new Mt(2.06,1.34,.12),u);z.position.set(0,2.05,.06),z.rotation.x=-.34,z.castShadow=!0,y.add(z),i.add(e),e.updateMatrixWorld(!0),je(t,P);const Y={mesh:f,box:new qn().setFromObject(f),static:!0};t.push(Y);const H=kc.clone().applyMatrix4(e.matrixWorld),ut=new R(Zt.x,0,Zt.z),ot={sealed:!0,dissolve:0};function dt(q,at,ft){Hc(x,q,at,ft?"#7ef0c8":"#ffb457",ft?"LATTICE · OK":"LATTICE"),v.needsUpdate=!0}function Ft(q,at){Gc(F,q,at),k.needsUpdate=!0}function Wt({instant:q=!1}={}){if(!ot.sealed)return;ot.sealed=!1,ot.dissolve=q?1:0;const at=t.indexOf(Y);at>=0&&t.splice(at,1),l.color.set(14090217),l.emissive.set(8319176),q&&(f.visible=!1,_.opacity=0)}function K(q,at){if(ot.sealed)_.emissiveIntensity=.62+Math.sin(at*.9)*.13,p.offset.y=at*.012%1,l.emissiveIntensity=.75+Math.sin(at*1.4)*.15;else if(ot.dissolve<1){ot.dissolve=Math.min(1,ot.dissolve+q/2.2);const ft=ot.dissolve;_.opacity=.78*Math.pow(1-ft,1.6),_.emissiveIntensity=.75+Math.sin(Math.min(ft,1)*Math.PI)*2.1,f.scale.y=1+ft*.35,f.position.y=g/2*(1+ft*.35),ft>=1&&(f.visible=!1)}else l.emissiveIntensity=.8+Math.sin(at*1.1)*.12}return{group:e,seal:f,update:K,open:Wt,setReadout:dt,setTerminalScreen:Ft,get sealed(){return ot.sealed},terminalPosition:H,gatePosition:ut}}const O_="../";function Vc(i){return O_+i}const Wc=["en","es","pl"],ou="axiom.world.lesson1.v1",ea="axiom-locale",Xc={en:{prompt:"Press <b>E</b> — Axion Terminal",close:"Close · Esc",terminalTitle:"Axion Terminal · Lumen House",mentorWho:"Lumen mentor",sealed:"District Gate · sealed",opened:"District Gate · passage open",gateOpen:"The District Gate dissolves. Passage is open.",gateHeld:"gates cleared",lang:"Language"},es:{prompt:"Pulsa <b>E</b> — Terminal Axion",close:"Cerrar · Esc",terminalTitle:"Terminal Axion · Casa Lumen",mentorWho:"Mentor de Lumen",sealed:"Puerta del Distrito · sellada",opened:"Puerta del Distrito · paso abierto",gateOpen:"La Puerta del Distrito se disuelve. El paso está abierto.",gateHeld:"criterios superados",lang:"Idioma"},pl:{prompt:"Naciśnij <b>E</b> — Terminal Axion",close:"Zamknij · Esc",terminalTitle:"Terminal Axion · Dom Lumen",mentorWho:"Mentor z Lumen",sealed:"Brama Dystryktu · zamknięta",opened:"Brama Dystryktu · przejście otwarte",gateOpen:"Brama Dystryktu rozpływa się. Przejście jest otwarte.",gateHeld:"zaliczone progi",lang:"Język"}},B_=`
.ax-lt-prompt, .ax-lt-mentor {
  position: fixed; left: 50%; transform: translateX(-50%);
  font-family: "Segoe UI", system-ui, sans-serif;
  background: var(--panel-bg, rgba(8,14,26,0.55));
  border: 1px solid var(--panel-border, rgba(120,190,255,0.28));
  backdrop-filter: blur(6px);
  color: var(--text-bright, #eaf6ff);
  z-index: 40; pointer-events: none;
  opacity: 0; transition: opacity 0.22s ease, transform 0.22s ease;
}
.ax-lt-prompt {
  bottom: 104px; padding: 7px 18px; border-radius: 999px;
  font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
  box-shadow: 0 0 18px rgba(0,0,0,0.28);
}
.ax-lt-prompt b { color: var(--accent, #6ce0ff); font-weight: 700; }
.ax-lt-prompt.show, .ax-lt-mentor.show { opacity: 1; }
.ax-lt-mentor {
  bottom: 148px; max-width: min(720px, 78vw); padding: 13px 20px 15px;
  border-radius: 8px; font-size: 14px; line-height: 1.5;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);
  box-shadow: 0 0 26px rgba(0,0,0,0.35);
}
.ax-lt-mentor .who {
  display: block; margin-bottom: 6px;
  font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--accent, #6ce0ff);
}
.ax-lt-mentor .line { color: #dceaf6; }

.ax-lt-overlay {
  position: fixed; inset: 0; z-index: 60; display: none;
  background: radial-gradient(ellipse at 50% 40%, rgba(6,12,24,0.86), rgba(2,5,11,0.95));
  font-family: "Segoe UI", system-ui, sans-serif;
}
.ax-lt-overlay.open { display: flex; align-items: center; justify-content: center; }
.ax-lt-frame {
  position: relative; width: min(1180px, 94vw); height: min(860px, 92vh);
  display: flex; flex-direction: column;
  background: rgba(6,11,21,0.96);
  border: 1px solid var(--panel-border, rgba(120,190,255,0.28));
  border-radius: 10px; overflow: hidden;
  box-shadow: 0 0 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(108,224,255,0.08);
}
.ax-lt-bar {
  flex: 0 0 auto; display: flex; align-items: center; gap: 10px;
  padding: 9px 14px; border-bottom: 1px solid var(--panel-border, rgba(120,190,255,0.28));
  background: rgba(9,16,30,0.9);
}
.ax-lt-bar .crest {
  width: 13px; height: 13px; flex: 0 0 auto;
  background: linear-gradient(135deg, var(--accent, #6ce0ff), #2f7ea3);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  box-shadow: 0 0 8px var(--accent-glow, rgba(108,224,255,0.55));
}
.ax-lt-bar .t {
  flex: 1; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--text-bright, #eaf6ff);
}
.ax-lt-bar .state { font-size: 10px; letter-spacing: 0.1em; color: var(--text-dim, #7fa2c2); }
.ax-lt-bar button {
  cursor: pointer; font: inherit; font-size: 11px; letter-spacing: 0.1em;
  padding: 5px 12px; border-radius: 4px;
  color: var(--text-bright, #eaf6ff);
  background: rgba(20,34,54,0.9);
  border: 1px solid var(--panel-border, rgba(120,190,255,0.28));
}
.ax-lt-bar button:hover { border-color: var(--accent, #6ce0ff); }
.ax-lt-overlay iframe { flex: 1 1 auto; width: 100%; border: 0; background: #0a1018; }
.ax-lt-toast {
  position: fixed; top: 84px; left: 50%; transform: translateX(-50%);
  z-index: 55; pointer-events: none; opacity: 0; transition: opacity 0.3s ease;
  font-family: "Segoe UI", system-ui, sans-serif; font-size: 13px; letter-spacing: 0.06em;
  padding: 10px 22px; border-radius: 6px; color: #eafff6;
  background: rgba(8,26,22,0.82); border: 1px solid rgba(126,240,200,0.5);
  box-shadow: 0 0 26px rgba(126,240,200,0.18);
}
.ax-lt-toast.show { opacity: 1; }
`;function z_(){try{const i=localStorage.getItem(ou);return i?JSON.parse(i):null}catch{return null}}function k_(i){try{localStorage.setItem(ou,JSON.stringify(i))}catch{}}function H_(i){var r,o;const t=((o=(r=i==null?void 0:i.worldIntegration)==null?void 0:r.entryBeat)==null?void 0:o.trigger)||"",e=t.match(/'([^']+)'/),n=(e?e[1]:t).trim(),s=n.split(/\s*--\s*/);return[s[0]||n,s.slice(1).join(" — ")||""]}function G_(i){var s,r;const e=(((r=(s=i==null?void 0:i.worldIntegration)==null?void 0:s.exitBeat)==null?void 0:r.gateWardenClosingLine)||"").replace(/^["']|["']$/g,"").split(new RegExp("(?<=\\.)\\s+")).filter(Boolean),n=o=>(o||"").replace(/\.$/,"").toUpperCase();return[n(e[0]),n(e[1])]}class V_{constructor({gate:t,input:e,onUnlock:n}){this.gate=t,this.input=e,this.onUnlock=n||(()=>{}),this.locale=Wc.includes(localStorage.getItem(ea))?localStorage.getItem(ea):"en",this.lesson=null,this.open=!1,this.inRange=!1,this.iframeLoaded=!1,this.gateState=z_()||{gatePassed:!1,passedCount:0,total:0},this.buildDom(),this.gateState.gatePassed&&(this.gate.open({instant:!0}),this.onUnlock({restored:!0,...this.gateState})),this.loadLesson(this.locale),window.addEventListener("message",s=>this.onMessage(s)),window.addEventListener("keydown",s=>{this.open&&s.key==="Escape"&&(s.preventDefault(),this.close())})}get ui(){return Xc[this.locale]||Xc.en}buildDom(){const t=document.createElement("style");t.textContent=B_,document.head.appendChild(t),this.promptEl=document.createElement("div"),this.promptEl.className="ax-lt-prompt",document.body.appendChild(this.promptEl),this.mentorEl=document.createElement("div"),this.mentorEl.className="ax-lt-mentor",document.body.appendChild(this.mentorEl),this.toastEl=document.createElement("div"),this.toastEl.className="ax-lt-toast",document.body.appendChild(this.toastEl),this.overlayEl=document.createElement("div"),this.overlayEl.className="ax-lt-overlay",this.overlayEl.innerHTML=`
      <div class="ax-lt-frame">
        <div class="ax-lt-bar">
          <span class="crest"></span>
          <span class="t"></span>
          <span class="state"></span>
          <button type="button" data-act="close"></button>
        </div>
        <iframe title="Axiom Rising — Lesson 1" allow="clipboard-write"></iframe>
      </div>`,document.body.appendChild(this.overlayEl),this.iframe=this.overlayEl.querySelector("iframe"),this.titleEl=this.overlayEl.querySelector(".ax-lt-bar .t"),this.stateEl=this.overlayEl.querySelector(".ax-lt-bar .state"),this.closeBtn=this.overlayEl.querySelector('[data-act="close"]'),this.closeBtn.addEventListener("click",()=>this.close()),this.syncChrome()}syncChrome(){const t=this.ui;this.promptEl.innerHTML=t.prompt,this.closeBtn.textContent=t.close,this.titleEl.textContent=t.terminalTitle,this.stateEl.textContent=this.gate.sealed?t.sealed:t.opened}async loadLesson(t){try{const e=await fetch(Vc(`data/${t}.json`));if(!e.ok)throw new Error(`HTTP ${e.status}`);this.lesson=await e.json()}catch(e){console.warn("[LessonTerminal] lesson strings unavailable:",e.message);return}this.applyWorldStrings()}applyWorldStrings(){if(!this.lesson)return;const t=!this.gate.sealed,[e,n]=t?G_(this.lesson):H_(this.lesson);this.gate.setReadout(e,n,t),this.gate.setTerminalScreen(this.lesson.title,this.ui.prompt.replace(/<[^>]+>/g,"")),this.syncChrome()}mentorLine(){var e,n,s;return(((s=(n=(e=this.lesson)==null?void 0:e.worldIntegration)==null?void 0:n.entryBeat)==null?void 0:s.mentorLine)||"").replace(/^["']|["']$/g,"")}update(t){const n=t.distanceTo(this.gate.terminalPosition)<5.5;n!==this.inRange&&(this.inRange=n,this.promptEl.classList.toggle("show",n&&!this.open),n&&!this.open&&this.gate.sealed&&this.showMentorLine(),n||this.hideMentorLine()),this.inRange&&!this.open&&this.input.wasPressed("KeyE")&&this.openTerminal()}showMentorLine(){const t=this.mentorLine();t&&(this.mentorEl.innerHTML='<span class="who"></span><span class="line"></span>',this.mentorEl.querySelector(".who").textContent=this.ui.mentorWho,this.mentorEl.querySelector(".line").textContent=t,this.mentorEl.classList.add("show"),clearTimeout(this.mentorTimer),this.mentorTimer=setTimeout(()=>this.hideMentorLine(),16e3))}hideMentorLine(){this.mentorEl.classList.remove("show")}openTerminal(){this.iframeLoaded||(this.iframe.src=`${Vc("index.html")}?embed=1&locale=${encodeURIComponent(this.locale)}`,this.iframeLoaded=!0),this.open=!0,this.overlayEl.classList.add("open"),this.promptEl.classList.remove("show"),this.hideMentorLine(),this.input.setBlocked(!0),document.pointerLockElement&&document.exitPointerLock(),setTimeout(()=>this.iframe.focus(),40)}close(){this.open=!1,this.overlayEl.classList.remove("open"),this.input.setBlocked(!1),this.promptEl.classList.toggle("show",this.inRange)}onMessage(t){if(t.origin!==window.location.origin)return;const e=t.data;if(!(!e||typeof e!="object"||typeof e.type!="string")&&e.type.startsWith("axiom-lesson-"))switch(e.type){case"axiom-lesson-ready":case"axiom-lesson-locale":this.setLocale(e.locale);break;case"axiom-lesson-close":this.close();break;case"axiom-lesson-progress":this.stateEl.textContent=`${this.ui[this.gate.sealed?"sealed":"opened"]} · ${e.passedCount}/${e.total} ${this.ui.gateHeld}`;break;case"axiom-lesson-complete":this.onLessonComplete(e);break}}setLocale(t){!Wc.includes(t)||t===this.locale||(this.locale=t,localStorage.setItem(ea,t),this.loadLesson(t))}onLessonComplete(t){const e={gatePassed:!!t.gatePassed,passedCount:t.passedCount??0,total:t.total??0,locale:t.locale||this.locale,at:new Date().toISOString()};if(!(!e.gatePassed&&this.gateState.gatePassed)){if(this.gateState=e,k_(e),!e.gatePassed){this.syncChrome();return}this.gate.sealed&&this.gate.open(),this.applyWorldStrings(),this.showToast(this.ui.gateOpen),this.onUnlock({restored:!1,...e})}}showToast(t){this.toastEl.textContent=t,this.toastEl.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.remove("show"),7e3)}}const au=-26,Yc=4.2,W_=7.6,X_=9.5,lu=8.4,Ir=1.35,ji=.4,Zi=1.8,xi=Zi/2+ji;for(const[i,t,e]of[["MANTLE_MAX_HEIGHT",Ir,ye.mantleMax],["CAPSULE_CENTER_OFFSET",xi,ye.capsuleCenter],["collision box half-height",Zi*.4,ye.boxHalfHeight],["JUMP_SPEED",lu,ye.jumpSpeed],["GRAVITY",-au,ye.gravity]])if(Math.abs(t-e)>1e-9)throw new Error(`Player.js/World.js reach constants disagree on ${i}: ${t} vs PLAYER_REACH ${e}. Update World.js's PLAYER_REACH — the district's parapet and prop assertions are derived from it.`);const Y_=.85,qc=.515,q_=.45,$_=3,j_=-1.15,K_=1.15,$c=.0022,il=1.05,J_=.012,cu=.42,Z_=2,hu=.397,Dr=1,Nn=.11,Q_=.63;function jc(i={}){const{seam:t=.52,base:e=.95,rows:n=4,cols:s=6,warm:r=!1}=i,o=256,a=256,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),h=Math.round(e*255);c.fillStyle=`rgb(${h},${h},${h})`,c.fillRect(0,0,o,a);for(let p=0;p<n;p++)for(let _=0;_<s;_++){const g=e+((p*7+_*3)%5-2)*.018,f=Math.round(hn.clamp(g,0,1)*255);c.fillStyle=`rgb(${f},${f},${f})`,c.fillRect(_/s*o,p/n*a,o/s+.5,a/n+.5)}const u=Math.round(t*255);c.strokeStyle=`rgb(${u},${u},${u})`,c.lineWidth=2;for(let p=0;p<=s;p++){const _=p/s*o;c.beginPath(),c.moveTo(_,0),c.lineTo(_,a),c.stroke()}for(let p=0;p<=n;p++){const _=p/n*a;c.beginPath(),c.moveTo(0,_),c.lineTo(o,_),c.stroke()}c.strokeStyle="rgba(255,255,255,0.55)",c.lineWidth=1;for(let p=1;p<n;p++){const _=p/n*a+2;c.beginPath(),c.moveTo(0,_),c.lineTo(o,_),c.stroke()}r&&(c.strokeStyle="rgba(255,255,255,0.85)",c.lineWidth=3,c.beginPath(),c.moveTo(0,a*.5),c.lineTo(o,a*.5),c.stroke());const d=new pe(l);return d.wrapS=Me,d.wrapT=Me,d.colorSpace=te,d}function tv(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#000000",n.fillRect(0,0,256,256),n.strokeStyle="#ffffff",n.lineWidth=2;for(const r of[256*.26,256*.74])n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke();n.lineWidth=2;for(const r of[256*.16,256*.84])n.beginPath(),n.moveTo(r,0),n.lineTo(r,256),n.stroke();const s=new pe(e);return s.wrapS=Me,s.wrapT=Me,s.colorSpace=te,s}function ev(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128/2,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.36,"rgba(255,255,255,0.96)"),s.addColorStop(.55,"rgba(255,255,255,0.68)"),s.addColorStop(.72,"rgba(255,255,255,0.36)"),s.addColorStop(.86,"rgba(255,255,255,0.14)"),s.addColorStop(.95,"rgba(255,255,255,0.03)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const r=new pe(t);return r.colorSpace=te,r.wrapS=wn,r.wrapT=wn,r}function nv(){const i=new Ue({map:ev(),color:660774,transparent:!0,opacity:cu,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,toneMapped:!1,side:Wn}),t=new I(new Ye(1,1),i);return t.rotation.x=-Math.PI/2,t.scale.set(il*2,il*2,1),t.castShadow=!1,t.receiveShadow=!1,t.name="playerContactShadow",t}function iv(){const i=new ue,t=jc({base:.96,seam:.64,rows:4,cols:5});t.repeat.set(1.7,1.7);const e=jc({base:.97,seam:.55,rows:2,cols:3});e.repeat.set(1,1);const n=tv();n.repeat.set(2,2);const s=new Rt({color:2767974,roughness:.5,metalness:.2,map:t,emissive:1920896,emissiveMap:n,emissiveIntensity:.55}),r=new Rt({color:1581370,roughness:.4,metalness:.35,map:e}),o=new Rt({color:7135487,emissive:3117014,emissiveIntensity:.45,roughness:.3,metalness:.5}),a=new Rt({color:15770403,emissive:9062917,emissiveIntensity:.4,roughness:.35,metalness:.45}),l=new Rt({color:14197623,roughness:.7}),c=new Rt({color:1448486,roughness:.72,metalness:.1}),h=new Rt({color:1712176,roughness:.35,metalness:.1}),u=new ue;u.position.y=hu,i.add(u);const d=.76,p=new I(new Os(.148,.05,4,8),r);p.position.y=.055,p.scale.set(1,1,d),p.castShadow=!0,u.add(p);for(const lt of[-1,1]){const nt=new I(new Mt(.09,.16,.13),r);nt.position.set(lt*.145,.02,0),nt.rotation.z=lt*.22,nt.castShadow=!0,u.add(nt);const vt=new I(new Mt(.02,.15,.135),a);vt.position.set(lt*.185,.02,0),vt.rotation.z=lt*.22,u.add(vt)}const _=new I(new Vt(.152,.146,.3,10),s);_.position.y=.19,_.scale.set(1,1,d),_.castShadow=!0,u.add(_);const g=new I(new xe(.155,.028,6,16),o);g.rotation.x=Math.PI/2,g.position.y=.11,g.scale.set(1,d,1),u.add(g);const f=new I(new Mt(.085,.075,.045),a);f.position.set(0,.115,.125),f.rotation.z=Math.PI*.25,u.add(f);const m=new I(new Vt(.215,.15,.34,10),s);m.position.y=.5,m.scale.set(1,1,d),m.castShadow=!0,u.add(m);const x=new I(new Oe(.215,10,6,0,Math.PI*2,0,Math.PI*.5),s);x.position.y=.67,x.scale.set(1,.55,d),x.castShadow=!0,u.add(x);const v=.185*d,M=new I(new Mt(.21,.17,.045),r);M.position.set(0,.495,v+.015),M.castShadow=!0,u.add(M);const A=new I(new Vt(.032,.032,.024,6),o);A.rotation.x=Math.PI/2,A.position.set(0,.5,v+.05),u.add(A);for(const lt of[-1,1]){const nt=new I(new Mt(.17,.026,.028),a);nt.position.set(lt*.082,.625,v+.005),nt.rotation.z=lt*-.34,u.add(nt)}const b=new I(new Mt(.14,.02,.02),o);b.position.set(0,.395,v+.03),u.add(b);const y=new I(new Mt(.085,.31,.04),r);y.position.set(0,.51,-v-.01),y.castShadow=!0,u.add(y);const P=new I(new Mt(.022,.25,.02),o);P.position.set(0,.51,-v-.035),u.add(P);for(const lt of[-1,1]){const nt=new I(new Mt(.11,.055,.035),r);nt.position.set(lt*.105,.6,-v-.005),nt.rotation.z=lt*.3,nt.castShadow=!0,u.add(nt);const vt=new I(new Mt(.1,.014,.02),a);vt.position.set(lt*.105,.6,-v-.03),vt.rotation.z=lt*.3,u.add(vt)}const U=new I(new Vt(.048,.062,.12,8),l);U.position.y=.835,u.add(U);const S=new I(new Vt(.086,.105,.07,10),r);S.position.y=.795,S.scale.set(1,1,.88),S.castShadow=!0,u.add(S);const E=new I(new xe(.087,.0065,5,12),a);E.rotation.x=Math.PI/2,E.position.y=.826,E.scale.set(1,.88,1),u.add(E);const F=new ue;F.position.y=Dr,u.add(F);const k=new I(new Oe(.132,16,14),l);k.scale.set(.96,1.08,1),k.castShadow=!0,F.add(k);const W=new I(new Oe(.079,10,8),l);W.position.set(0,-.068,.004),W.scale.set(.94,.74,.98),F.add(W);const J=new ue;F.add(J);const z=new I(new Oe(.138,14,10,0,Math.PI*2,0,Math.PI*.62),c);z.rotation.x=-.34,z.position.set(0,.012,-.012),z.scale.set(1.04,1.06,1.06),z.castShadow=!0,J.add(z);function Y(lt,nt,vt,Pt,L,X,j,it=0){const et=new I(new Be(L,Pt,4),c);return et.position.set(lt,nt,vt),et.rotation.set(X,it,j),et.castShadow=!0,J.add(et),et}Y(-.085,.115,.055,.135,.041,2.35,.5),Y(-.035,.128,.078,.14,.044,2.45,.34),Y(.018,.13,.082,.135,.043,2.5,.18),Y(.068,.122,.063,.125,.04,2.4,0),Y(.105,.098,.028,.115,.036,2.25,-.3),Y(-.055,.135,-.055,.13,.042,-.45,.3),Y(.05,.14,-.048,.135,.044,-.4,-.28),Y(0,.128,-.09,.12,.04,-.75,.05),Y(-.115,-.01,-.02,.13,.038,3,.22),Y(.115,-.01,-.02,.13,.038,3,-.22),Y(0,-.035,-.115,.14,.05,3.25,0);for(const lt of[-1,1]){const nt=new I(new Mt(.05,.022,.012),h);nt.position.set(lt*.049,-.022,.117),nt.rotation.set(0,lt*.34,lt*-.13),F.add(nt);const vt=new I(new Mt(.055,.012,.016),c);vt.position.set(lt*.05,.012,.116),vt.rotation.set(0,lt*.34,lt*.22),F.add(vt)}const H=new I(new Mt(.032,.009,.012),h);H.position.set(0,-.072,.108),F.add(H);const ut=new I(new Mt(.064,.032,.012),r);ut.position.set(.049,-.022,.118),ut.rotation.set(0,.34,-.13),F.add(ut);const ot=new I(new Mt(.05,.017,.012),o);ot.position.set(.049,-.022,.122),ot.rotation.set(0,.34,-.13),F.add(ot);const dt=new I(new Mt(.009,.009,.095),r);dt.position.set(.09,-.018,.05),dt.rotation.y=-.42,F.add(dt);function Ft(lt){const nt=new ue;nt.position.set(lt*.255,.625,0);const vt=new I(new Oe(.105,7,5,0,Math.PI*2,0,Math.PI*.62),r);vt.scale.set(1,1.1,.92),vt.rotation.z=lt*-.18,vt.castShadow=!0,nt.add(vt);const Pt=new I(new Vt(.098,.075,.075,7,1,!0),r);Pt.position.y=-.055,Pt.scale.set(1,1,.92),Pt.rotation.z=lt*-.18,Pt.castShadow=!0,nt.add(Pt);const L=new I(new xe(.098,.011,5,12),a);L.rotation.x=Math.PI/2,L.rotation.z=lt*-.18,L.position.y=-.012,L.scale.set(1,.92,1),nt.add(L);const X=new I(new Mt(.055,.016,.075),o);X.position.set(lt*.03,.075,0),X.rotation.z=lt*-.18,nt.add(X),u.add(nt)}Ft(-1),Ft(1);function Wt(lt){const nt=new ue;nt.position.set(lt*.255,Q_,0),nt.rotation.z=lt*Nn;const vt=new I(new Vt(.058,.046,.29,8),s);vt.position.y=-.145,vt.castShadow=!0,nt.add(vt);const Pt=new I(new Oe(.062,8,6),s);Pt.position.y=-.01,Pt.castShadow=!0,nt.add(Pt);const L=new ue;L.position.y=-.29,nt.add(L);const X=new I(new Oe(.049,8,6),r);X.castShadow=!0,L.add(X);const j=new I(new Vt(.046,.034,.24,8),s);j.position.y=-.13,j.castShadow=!0,L.add(j);const it=new I(new Vt(.058,.046,.125,8),r);it.position.y=-.1,it.scale.set(1,1,.9),it.castShadow=!0,L.add(it);const et=new I(new xe(.055,.009,5,10),a);et.rotation.x=Math.PI/2,et.position.y=-.045,et.scale.set(1,.9,1),L.add(et);const pt=new I(new Vt(.029,.029,.065,8),s);pt.position.y=-.2,L.add(pt);const tt=new I(new Oe(.052,10,8),r);tt.position.y=-.272,tt.scale.set(.95,1.25,.82),tt.castShadow=!0,L.add(tt);const C=new I(new Mt(.082,.024,.05),a);return C.position.set(0,-.268,.035),L.add(C),nt.userData.joint=L,nt}function K(lt){const nt=new ue;nt.position.set(lt*.145,0,0);const vt=new I(new Vt(.098,.073,.35,8),s);vt.position.y=-.175,vt.castShadow=!0,nt.add(vt);const Pt=new I(new Oe(.098,8,6),s);Pt.position.y=-.01,Pt.castShadow=!0,nt.add(Pt);const L=new ue;L.position.y=-.355,nt.add(L);const X=new I(new Oe(.079,8,6),r);X.scale.set(1,.92,1.05),X.castShadow=!0,L.add(X);const j=new I(new Mt(.08,.018,.03),a);j.position.set(0,.03,.068),L.add(j);const it=new I(new Vt(.07,.05,.31,8),s);it.position.y=-.165,it.castShadow=!0,L.add(it);const et=new I(new Vt(.076,.058,.2,8,1,!1,-.9,1.8),r);et.position.set(0,-.135,0),et.castShadow=!0,L.add(et);const pt=new I(new Mt(.135,.1,.155),r);pt.position.set(0,-.38,.012),pt.castShadow=!0,L.add(pt);const tt=new I(new Mt(.118,.062,.105),r);tt.position.set(0,-.397,.115),tt.castShadow=!0,L.add(tt);const C=new I(new Vt(.062,.075,.075,8),r);C.position.y=-.315,C.castShadow=!0,L.add(C);const w=new I(new Mt(.14,.016,.16),a);w.position.set(0,-.335,.012),L.add(w);const B=new I(new Mt(.105,.012,.17),r);return B.position.set(0,-.428,.05),L.add(B),nt.userData.joint=L,nt}const q=Wt(-1),at=Wt(1);u.add(q,at);const ft=K(-1),Ut=K(1);return u.add(ft,Ut),i.userData.limbs={leftArm:q,rightArm:at,leftLeg:ft,rightLeg:Ut,hipPivot:u,headGroup:F},i}class sv{constructor(t,e,n,s,r){this.scene=t,this.camera=e,this.colliders=n,this.buildSystem=s,this.input=r,this.position=new R(0,1.9,6),this.velocity=new R,this.yaw=Math.PI,this.pitch=-.18,this.camDistance=4.3,this.grounded=!1,this.state="idle",this.horizontalSpeed=0,this.sliding=!1,this.slideTimer=0,this.animTime=0,this.crouching=!1,this.teleported=!0,this.character=iv(),this.character.position.copy(this.position),this.character.rotation.y=this.yaw,t.add(this.character),this.contactShadow=nv(),t.add(this.contactShadow),this.cameraCollideRay=new Bn}setSpawn(t){this.position.copy(t),this.teleported=!0}respawn(){const t=su(this.position.x,this.position.z),e=this.groundHeightAt(t.x,t.z);return this.position.set(t.x,(e===null?.9:e)+xi,t.z),this.velocity.set(0,0,0),this.grounded=!0,this.sliding=!1,this.slideTimer=0,this.state="idle",this.horizontalSpeed=0,this.lastRespawnGate=t.name,this.teleported=!0,this.updateContactShadow(e),t}groundHeightAt(t,e){const s=[[0,0],[.001,0],[-.001,0],[0,.001],[0,-.001]],r=this.colliders.map(o=>o.mesh);for(const[o,a]of s){const l=new R(t+o,60,e+a),h=new Bn(l,new R(0,-1,0),0,200).intersectObjects(r,!1);if(h.length>0)return h[0].point.y}return null}resolveHorizontalCollisions(t){const e=new qn(new R(t.x-ji,t.y-Zi*.4,t.z-ji),new R(t.x+ji,t.y+Zi*.4,t.z+ji));for(const n of this.colliders){if(n.isGround||!n.box.intersectsBox(e))continue;const s=Math.min(e.max.x-n.box.min.x,n.box.max.x-e.min.x),r=Math.min(e.max.z-n.box.min.z,n.box.max.z-e.min.z);s<r?t.x+=t.x>(n.box.min.x+n.box.max.x)/2?s:-s:t.z+=t.z>(n.box.min.z+n.box.max.z)/2?r:-r}return t}findMantleTarget(t){const e=ji+.35,n=this.position.clone();n.y+=.15;const s=new Bn(n,t,0,e),r=this.colliders.filter(_=>!_.isGround).map(_=>_.mesh),o=s.intersectObjects(r,!1)[0];if(!o)return null;const a=this.position.clone();if(a.y+=Zi*.9,new Bn(a,t,0,e).intersectObjects(r,!1)[0])return null;const h=o.point.clone();h.x+=t.x*.3,h.z+=t.z*.3,h.y+=Ir+1;const d=new Bn(h,new R(0,-1,0),0,Ir+1.2).intersectObjects(r,!1)[0];if(!d)return null;const p=d.point.y-this.position.y;return p<=.05||p>Ir?null:d.point}update(t){const{input:e}=this,n=e.consumeMouseDelta();this.yaw-=n.x*$c,this.pitch-=n.y*$c,this.pitch=hn.clamp(this.pitch,j_,K_);const s=(e.isDown("KeyW")?1:0)-(e.isDown("KeyS")?1:0),r=(e.isDown("KeyD")?1:0)-(e.isDown("KeyA")?1:0),o=e.isDown("ShiftLeft")||e.isDown("ShiftRight"),a=o&&e.isDown("ControlLeft")&&this.grounded&&!this.sliding,l=new R(Math.sin(this.yaw),0,Math.cos(this.yaw)),c=new R(Math.cos(this.yaw),0,-Math.sin(this.yaw)),h=new R;h.addScaledVector(l,s),h.addScaledVector(c,r);const u=h.lengthSq()>1e-4;u&&h.normalize(),a&&u&&(this.sliding=!0,this.slideTimer=.55,this.slideDir=h.clone());let d;if(this.sliding){this.slideTimer-=t;const x=Math.max(this.slideTimer/.55,0);d=X_*x+Yc*(1-x),this.slideTimer<=0&&(this.sliding=!1)}else d=u?o?W_:Yc:0;const _=(this.sliding?this.slideDir:h).clone().multiplyScalar(d),g=this.grounded?this.sliding?3:18:4;if(this.velocity.x=hn.damp(this.velocity.x,_.x,g,t),this.velocity.z=hn.damp(this.velocity.z,_.z,g,t),this.grounded&&e.wasPressed("Space")&&(this.velocity.y=lu,this.grounded=!1),!this.grounded&&u){const x=this.findMantleTarget(h);x&&this.velocity.y<2&&(this.position.y=x.y+.02+xi,this.velocity.set(0,0,0),this.grounded=!0)}else if(this.grounded&&u){const x=this.findMantleTarget(h);x&&(this.position.y=x.y+.02+xi,this.state="mantle")}this.velocity.y+=au*t;const f=this.position.clone();f.x+=this.velocity.x*t,f.z+=this.velocity.z*t,this.resolveHorizontalCollisions(f),this.position.x=f.x,this.position.z=f.z,this.position.y+=this.velocity.y*t;const m=this.groundHeightAt(this.position.x,this.position.z);if(m!==null&&this.position.y<=m+.02+xi?(this.position.y=m+xi,this.velocity.y=0,this.grounded=!0):this.grounded=!1,this.updateContactShadow(m),this.position.y<-20&&this.respawn(),this.horizontalSpeed=Math.hypot(this.velocity.x,this.velocity.z),this.state=this.grounded?this.sliding?"slide":this.horizontalSpeed>5.5?"sprint":this.horizontalSpeed>.4?"run":"idle":this.velocity.y>0?"jump":"fall",this.character.position.copy(this.position),this.character.position.y-=Zi*.5,u||this.sliding){const x=this.sliding?this.slideDir:h,v=Math.atan2(x.x,x.z);this.character.rotation.y=hn.damp(this.character.rotation.y,v,12,t)}this.animate(t),this.updateCamera(t)}updateContactShadow(t){const e=this.contactShadow;if(t===null){e.visible=!1;return}const n=this.position.y-xi,s=hn.clamp((n-t)/Z_,0,1),r=(1-s)*(1-s);if(r<.02){e.visible=!1;return}e.visible=!0,e.position.set(this.position.x,t+J_,this.position.z),e.material.opacity=cu*r;const o=il*2*(1-.28*s);e.scale.set(o,o,1)}animate(t){const{leftArm:e,rightArm:n,leftLeg:s,rightLeg:r,headGroup:o,hipPivot:a}=this.character.userData.limbs,l=hn.damp,c=e.userData.joint,h=n.userData.joint,u=s.userData.joint,d=r.userData.joint,p=this.horizontalSpeed>.3&&this.grounded,_=this.state==="sprint",g=_?11:7;let f=0,m=0,x=0;if(p){this.animTime+=t*g;const v=Math.sin(this.animTime),M=v*(_?.9:.6);s.rotation.x=M,r.rotation.x=-M,e.rotation.x=-M*.85,n.rotation.x=M*.85;const A=_?1.25:.8;u.rotation.x=.12+Math.max(0,v)*A,d.rotation.x=.12+Math.max(0,-v)*A;const b=_?1.15:.7;c.rotation.x=-(b+Math.max(0,-v)*.5),h.rotation.x=-(b+Math.max(0,v)*.5),e.rotation.z=l(e.rotation.z,-Nn*.5,10,t),n.rotation.z=l(n.rotation.z,Nn*.5,10,t),m=Math.abs(Math.sin(this.animTime))*(_?.038:.022),f=_?.2:.09,x=-v*(_?.16:.09),o.position.y=l(o.position.y,Dr,10,t),o.rotation.y=l(o.rotation.y,-x,12,t)}else if(this.state==="slide")s.rotation.x=l(s.rotation.x,-.9,10,t),r.rotation.x=l(r.rotation.x,.5,10,t),u.rotation.x=l(u.rotation.x,1.5,10,t),d.rotation.x=l(d.rotation.x,.3,10,t),e.rotation.x=l(e.rotation.x,.4,10,t),n.rotation.x=l(n.rotation.x,-.9,10,t),c.rotation.x=l(c.rotation.x,-.5,10,t),h.rotation.x=l(h.rotation.x,-1.4,10,t),e.rotation.z=l(e.rotation.z,-Nn*2,10,t),n.rotation.z=l(n.rotation.z,Nn*.4,10,t);else{s.rotation.x=l(s.rotation.x,.03,10,t),r.rotation.x=l(r.rotation.x,-.03,10,t),u.rotation.x=l(u.rotation.x,.06,10,t),d.rotation.x=l(d.rotation.x,.06,10,t),this.animTime+=t*1.4;const v=Math.sin(this.animTime);e.rotation.x=l(e.rotation.x,-.05+v*.03,6,t),n.rotation.x=l(n.rotation.x,-.05-v*.03,6,t),c.rotation.x=l(c.rotation.x,-.28-v*.04,6,t),h.rotation.x=l(h.rotation.x,-.28+v*.04,6,t),e.rotation.z=l(e.rotation.z,-Nn,8,t),n.rotation.z=l(n.rotation.z,Nn,8,t),o.position.y=Dr+v*.008,o.rotation.y=l(o.rotation.y,Math.sin(this.animTime*.37)*.16,3,t),m=v*.006}if(!this.grounded){const v=this.velocity.y>0;s.rotation.x=l(s.rotation.x,v?-.5:-.22,8,t),r.rotation.x=l(r.rotation.x,v?.3:.58,8,t),u.rotation.x=l(u.rotation.x,v?1.15:.45,8,t),d.rotation.x=l(d.rotation.x,v?.3:.7,8,t),e.rotation.x=l(e.rotation.x,v?-1.15:-.7,9,t),n.rotation.x=l(n.rotation.x,v?-.8:-.4,9,t),c.rotation.x=l(c.rotation.x,v?-.55:-1,9,t),h.rotation.x=l(h.rotation.x,v?-.85:-.7,9,t),e.rotation.z=l(e.rotation.z,-Nn-.3,9,t),n.rotation.z=l(n.rotation.z,Nn+.3,9,t),o.position.y=l(o.position.y,Dr,10,t),o.rotation.y=l(o.rotation.y,0,8,t),f=v?-.12:.14,m=0,x=0}a.position.y=l(a.position.y,hu+m,14,t),a.rotation.y=l(a.rotation.y,x,12,t),a.rotation.x=this.sliding?.5:l(a.rotation.x,f,10,t)}updateCamera(t){const e=this.position.clone();e.y+=Y_,e.x+=Math.cos(this.yaw)*qc,e.z+=-Math.sin(this.yaw)*qc;const n=new R(Math.sin(this.yaw)*-Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*-Math.cos(this.pitch)).multiplyScalar(this.camDistance),r=e.clone().add(n).clone().sub(e),o=r.length();r.normalize(),this.cameraCollideRay.set(e,r),this.cameraCollideRay.far=o;const a=this.colliders.map(u=>u.mesh),l=this.cameraCollideRay.intersectObjects(a,!1);let c=o;l.length>0&&(c=Math.max(l[0].distance-.3,.6));const h=e.clone().add(r.multiplyScalar(c));this.teleported?(this.camera.position.copy(h),this.teleported=!1):this.camera.position.lerp(h,1-Math.pow(.001,t)),this.camera.lookAt(e.clone().addScaledVector(new R(Math.sin(this.yaw),0,Math.cos(this.yaw)),$_).setY(e.y+Math.sin(this.pitch)*2+q_))}}const ve=3,na=7,El=ve*.6,rv=ve*.72,ov=.05,Kc={floor:0,wall:ve/2,ramp:ve/2,roof:El/2},av={floor:.11,wall:ve/2,ramp:ve/2,roof:El/2},Yi=["wall","floor","ramp","roof"],lv={wall:"WALL",floor:"FLOOR",ramp:"RAMP",roof:"ROOF"},ii={wall:7135487,floor:16757844,ramp:8191922,roof:13079295},cv=16732754,ia=.72;function sa(i){switch(i){case"wall":return new Mt(ve,ve,.22);case"floor":return new Mt(ve,.22,ve);case"ramp":{const t=new Re,e=ve,n=ve/2,s=new Float32Array([-n,-e/2,-n,n,-e/2,-n,n,-e/2,n,-n,-e/2,n,-n,e/2,n,n,e/2,n]),r=[0,1,2,0,2,3,3,2,5,3,5,4,0,4,5,0,5,1,0,3,4,1,5,2],o=new Float32Array([0,0,1,0,1,1,0,1,0,1,1,1]);return t.setAttribute("position",new ze(s,3)),t.setAttribute("uv",new ze(o,2)),t.setIndex(r),t.computeVertexNormals(),t}case"roof":return new Be(rv,El,4);default:return new Mt(ve,ve,.22)}}let ra=null;function hv(){if(ra)return ra;const i=256,t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,i,i);n.addColorStop(0,"#3a4560"),n.addColorStop(.5,"#232b3f"),n.addColorStop(1,"#161c2b"),e.fillStyle=n,e.fillRect(0,0,i,i),e.strokeStyle="rgba(210,225,245,0.28)",e.lineWidth=2;const s=4;for(let l=1;l<s;l++){const c=l/s*i;e.beginPath(),e.moveTo(c,6),e.lineTo(c,i-6),e.stroke(),e.beginPath(),e.moveTo(6,c),e.lineTo(i-6,c),e.stroke()}e.fillStyle="rgba(255,255,255,0.55)";for(let l=1;l<s;l++)for(let c=1;c<s;c++){const h=l/s*i,u=c/s*i;e.beginPath(),e.arc(h,u,2,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(255,255,255,0.95)",e.lineWidth=7,e.strokeRect(4,4,i-8,i-8);const r=i*.16;e.lineWidth=3;const o=[[3,3,1,1],[i-3,3,-1,1],[3,i-3,1,-1],[i-3,i-3,-1,-1]];for(const[l,c,h,u]of o)e.beginPath(),e.moveTo(l,c+u*r),e.lineTo(l,c),e.lineTo(l+h*r,c),e.stroke();const a=new pe(t);return a.colorSpace=te,ra=a,a}let oa=null;function uv(){if(oa)return oa;const i=128,t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d");e.clearRect(0,0,i,i),e.strokeStyle="#ffffff",e.lineWidth=4;const n=8,s=26,r=[[n,n,1,1],[i-n,n,-1,1],[n,i-n,1,-1],[i-n,i-n,-1,-1]];for(const[a,l,c,h]of r)e.beginPath(),e.moveTo(a,l+h*s),e.lineTo(a,l),e.lineTo(a+c*s,l),e.stroke();e.globalAlpha=.55,e.lineWidth=2,e.beginPath(),e.moveTo(i/2-9,i/2),e.lineTo(i/2+9,i/2),e.moveTo(i/2,i/2-9),e.lineTo(i/2,i/2+9),e.stroke(),e.globalAlpha=1;const o=new pe(t);return o.colorSpace=te,oa=o,o}function wr(i){const t=ii[i],e=hv(),n=new Nt(9413576).lerp(new Nt(t),.16);return new Rt({color:n,map:e,roughness:.5,metalness:.5,emissive:new Nt(t),emissiveMap:e,emissiveIntensity:.4})}const dv={wall:wr("wall"),floor:wr("floor"),ramp:wr("ramp"),roof:wr("roof")};class fv{constructor(t,e,n){this.scene=t,this.colliders=e,this.input=n,this.pieceIndex=0,this.editMode=!1,this.ghostRotation=0,this.placed=[],this.raycaster=new Bn,this.raycaster.far=na+ve,this.ghost=new ue,this.ghostFillMat=new Ue({color:ii.wall,transparent:!0,opacity:.22,depthWrite:!1,side:We}),this.ghostEdgeMat=new Fs({color:ii.wall,transparent:!0,opacity:.9}),this.ghostFill=new I(sa("wall"),this.ghostFillMat),this.ghostEdges=new Gr(new Is(this.ghostFill.geometry),this.ghostEdgeMat),this.ghost.add(this.ghostFill,this.ghostEdges),this.ghost.visible=!1,this.scene.add(this.ghost),this._rebuildGhostGeometry(),this.reticleMat=new Ue({map:uv(),color:ii.wall,transparent:!0,opacity:.6,depthWrite:!1,blending:bn,side:We}),this.snapPad=new I(new Ye(ve*.92,ve*.92),this.reticleMat),this.snapPad.visible=!1,this.scene.add(this.snapPad),this._time=0,this._lastTime=null,this.pendingBuildFx=[],this.pendingRings=[],this.pendingDemolishFx=[],this.pendingDebris=[]}get activePieceLabel(){return lv[Yi[this.pieceIndex]]}selectSlot(t){t<0||t>=Yi.length||(this.pieceIndex=t,this._rebuildGhostGeometry())}toggleEditMode(){this.editMode=!this.editMode}rotateGhost(){this.ghostRotation+=Math.PI/2}_rebuildGhostGeometry(){const t=sa(Yi[this.pieceIndex]);this.ghostFill.geometry.dispose(),this.ghostFill.geometry=t,this.ghostEdges.geometry.dispose(),this.ghostEdges.geometry=new Is(t)}_aimHit(t){this.raycaster.setFromCamera(new mt(0,0),t);const e=this.colliders.map(s=>s.mesh);return this.raycaster.intersectObjects(e,!1)[0]||null}_snap(t){return Math.round(t/ve)*ve}_supportHeightAt(t,e,n){const s=new R(t,n,e),r=new Bn(s,new R(0,-1,0),0,n+250),o=this.colliders.map(l=>l.mesh),a=r.intersectObjects(o,!1)[0];return a?a.point.y:null}_columnTopAt(t,e){return this._supportHeightAt(t,e,60)}_hitFaceNormal(t){return t.face.normal.clone().transformDirection(t.object.matrixWorld)}_dominantAxisNormal(t){const e=Math.abs(t.x),n=Math.abs(t.y),s=Math.abs(t.z);return e>=n&&e>=s?new R(Math.sign(t.x)||1,0,0):n>=e&&n>=s?new R(0,Math.sign(t.y)||1,0):new R(0,0,Math.sign(t.z)||1)}_ghostTargetFromHit(t){const e=Yi[this.pieceIndex],n=this._dominantAxisNormal(this._hitFaceNormal(t)),s=t.point.clone().addScaledVector(n,ve/2),r=Kc[e],o=this._snap(s.x),a=this._snap(s.z);let l;if(Math.abs(n.y)>.5)l=t.point.y+Math.sign(n.y)*r;else{const c=this.placed.find(h=>h.mesh===t.object);if(c)l=c.position.y-Kc[c.type]+r;else{const h=this._supportHeightAt(o,a,t.point.y+ve);l=(h===null?t.point.y:h)+r}}return new R(o,l,a)}_wouldBeBuried(t,e){const n=this._columnTopAt(t.x,t.z);return n===null?!1:t.y+av[e]<=n+.02}update(t,e){const{input:n}=this,s=performance.now()/1e3,r=this._lastTime!=null?Math.min(s-this._lastTime,1/20):1/60;this._lastTime=s,this._time+=r,n.wasPressed("Digit1")&&this.selectSlot(0),n.wasPressed("Digit2")&&this.selectSlot(1),n.wasPressed("Digit3")&&this.selectSlot(2),n.wasPressed("Digit4")&&this.selectSlot(3),n.wasPressed("KeyB")&&this.toggleEditMode(),n.wasPressed("KeyR")&&this.rotateGhost();const o=this._aimHit(t);if(o&&o.distance<=na){const l=this._ghostTargetFromHit(o);this.ghost.position.copy(l),this.ghost.rotation.y=this.ghostRotation,this.ghost.visible=!0;const c=this.placed.some(f=>f.mesh!==o.object&&f.position.distanceTo(l)<ov),h=Yi[this.pieceIndex],u=this._wouldBeBuried(l,h),d=c||u;this._validPlacement=!d,this._pendingPos=l,this._rejectReason=c?"overlap":u?"buried":null;const p=d?cv:ii[h];this.ghostFillMat.color.setHex(p),this.ghostEdgeMat.color.setHex(p);const _=.72+Math.sin(this._time*6)*.22;this.ghostEdgeMat.opacity=_,this.ghostFillMat.opacity=d?.3:.22;const g=this._hitFaceNormal(o);this.snapPad.visible=!0,this.snapPad.position.copy(o.point).addScaledVector(g,.03),g.lengthSq()>.001&&this.snapPad.quaternion.setFromUnitVectors(new R(0,0,1),g),this.reticleMat.color.setHex(p),this.reticleMat.opacity=.5+Math.sin(this._time*6)*.18}else this.ghost.visible=!1,this.snapPad.visible=!1,this._validPlacement=!1,this._rejectReason="no-target";n.wasMousePressed(0)&&this._validPlacement&&this._place(this._pendingPos.clone(),this.ghostRotation),n.wasMousePressed(2)&&this._demolish(t),this._updateBuildFx(r),this._updateRings(r),this._updateDemolishFx(r),this._updateDebris(r)}tryPlace(){}tryDemolish(){}_place(t,e){const n=Yi[this.pieceIndex],s=dv[n].clone(),r=s.emissiveIntensity;s.emissiveIntensity=r*2.8;const o=new I(sa(n),s);o.position.copy(t),o.rotation.y=e,o.castShadow=!0,o.receiveShadow=!0,o.scale.setScalar(ia),this.scene.add(o);const a=new Fs({color:ii[n],transparent:!0,opacity:.65}),l=new Gr(new Is(o.geometry),a);o.add(l),o.updateMatrixWorld(!0);const c=new qn().setFromObject(o),h={mesh:o,box:c,static:!0,isBuild:!0,position:t.clone(),type:n};this.colliders.push(h),this.placed.push(h),this.pendingBuildFx.push({mesh:o,t:0,baseEmissive:r}),this._spawnPlaceRing(t,e,n)}_spawnPlaceRing(t,e,n){const s=ii[n],r=new Ue({color:s,transparent:!0,opacity:.85,side:We,blending:bn,depthWrite:!1}),o=new I(new Kr(ve*.05,ve*.15,24),r);o.position.copy(t),n==="floor"||n==="roof"?o.rotation.x=-Math.PI/2:o.rotation.y=e,this.scene.add(o),this.pendingRings.push({mesh:o,t:0,duration:.32})}_updateBuildFx(t){for(let e=this.pendingBuildFx.length-1;e>=0;e--){const n=this.pendingBuildFx[e];n.t+=t*6;const s=Math.min(n.t,1),r=s<1?1+Math.sin(s*Math.PI)*.08:1;if(n.mesh.scale.setScalar((ia+(1-ia)*s)*r),n.mesh.material.emissiveIntensity=hn.lerp(n.baseEmissive*2.8,n.baseEmissive,s),s>=1){n.mesh.scale.setScalar(1),n.mesh.material.emissiveIntensity=n.baseEmissive,n.mesh.updateMatrixWorld(!0);const o=this.placed.find(a=>a.mesh===n.mesh);o&&o.box.setFromObject(n.mesh),this.pendingBuildFx.splice(e,1)}}}_updateRings(t){for(let e=this.pendingRings.length-1;e>=0;e--){const n=this.pendingRings[e];n.t+=t;const s=Math.min(n.t/n.duration,1);n.mesh.scale.setScalar(1+s*7),n.mesh.material.opacity=.85*(1-s),s>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.pendingRings.splice(e,1))}}_demolish(t){this.raycaster.setFromCamera(new mt(0,0),t);const e=this.placed.map(l=>l.mesh),s=this.raycaster.intersectObjects(e,!1)[0];if(!s||s.distance>na)return;const r=this.placed.findIndex(l=>l.mesh===s.object);if(r===-1)return;const o=this.placed[r];this.placed.splice(r,1);const a=this.colliders.indexOf(o);a!==-1&&this.colliders.splice(a,1),this.pendingDemolishFx.push({mesh:o.mesh,t:0,duration:.26}),this._spawnDebris(o)}_spawnDebris(t){const e=ii[t.type]||7135487,n=5+Math.floor(Math.random()*3);for(let s=0;s<n;s++){const r=.08+Math.random()*.14,o=new Ue({color:e,transparent:!0,opacity:.9,blending:bn,depthWrite:!1}),a=new I(new Mt(r,r,r),o);a.position.copy(t.position),a.position.addScaledVector(new R(Math.random()-.5,Math.random()-.5,Math.random()-.5),ve*.35);const l=new R(Math.random()-.5,Math.random()*.7+.4,Math.random()-.5).multiplyScalar(2.6);this.scene.add(a),this.pendingDebris.push({mesh:a,vel:l,t:0,duration:.45})}}_updateDemolishFx(t){for(let e=this.pendingDemolishFx.length-1;e>=0;e--){const n=this.pendingDemolishFx[e];n.t+=t;const s=Math.min(n.t/n.duration,1);n.mesh.scale.setScalar(Math.max(1-s,.001)),n.mesh.rotation.y+=t*3,n.mesh.material&&(n.mesh.material.transparent=!0,n.mesh.material.opacity=1-s),s>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material&&n.mesh.material.dispose(),this.pendingDemolishFx.splice(e,1))}}_updateDebris(t){for(let e=this.pendingDebris.length-1;e>=0;e--){const n=this.pendingDebris[e];n.t+=t,n.mesh.position.addScaledVector(n.vel,t),n.vel.y-=t*4.5;const s=Math.min(n.t/n.duration,1);n.mesh.material.opacity=(1-s)*.9,n.mesh.scale.setScalar(1-s*.6),s>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.pendingDebris.splice(e,1))}}}class pv{constructor(t){this.domElement=t,this.keys=new Set,this.keysPressed=new Set,this.mouseDX=0,this.mouseDY=0,this.pointerLocked=!1,this.mouseButtonsDown=new Set,this.mouseButtonsPressed=new Set,this.wheelDelta=0,this.blocked=!1,t.addEventListener("click",()=>{this.pointerLocked||t.requestPointerLock()}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t}),window.addEventListener("keydown",e=>{if(this.blocked)return;const n=e.code;this.keys.has(n)||this.keysPressed.add(n),this.keys.add(n),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n)&&e.preventDefault()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("mousemove",e=>{this.pointerLocked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("mousedown",e=>{this.mouseButtonsDown.has(e.button)||this.mouseButtonsPressed.add(e.button),this.mouseButtonsDown.add(e.button)}),window.addEventListener("mouseup",e=>{this.mouseButtonsDown.delete(e.button)}),window.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("wheel",e=>{this.wheelDelta+=Math.sign(e.deltaY)},{passive:!0})}setBlocked(t){this.blocked=t,t&&(this.keys.clear(),this.keysPressed.clear(),this.mouseButtonsDown.clear(),this.mouseButtonsPressed.clear(),this.mouseDX=0,this.mouseDY=0,this.wheelDelta=0)}isDown(t){return this.keys.has(t)}wasPressed(t){return this.keysPressed.has(t)}isMouseDown(t){return this.mouseButtonsDown.has(t)}wasMousePressed(t){return this.mouseButtonsPressed.has(t)}consumeMouseDelta(){const t={x:this.mouseDX,y:this.mouseDY};return this.mouseDX=0,this.mouseDY=0,t}consumeWheel(){const t=this.wheelDelta;return this.wheelDelta=0,t}postUpdate(){this.keysPressed.clear(),this.mouseButtonsPressed.clear()}}const mv=document.getElementById("app"),gv=document.getElementById("boot-msg"),_v=document.getElementById("state-value"),vv=document.getElementById("speed-value"),xv=document.getElementById("fps-value"),Mv=document.getElementById("pos-value"),Sv=document.getElementById("compass"),yv=document.getElementById("build-bar"),wv=document.querySelectorAll(".build-slot"),ci=new Nh,an=new Eg({antialias:!0,powerPreference:"high-performance"});an.setPixelRatio(Math.min(window.devicePixelRatio,2));an.setSize(window.innerWidth,window.innerHeight);an.shadowMap.enabled=!0;an.shadowMap.type=th;an.toneMapping=ol;an.toneMappingExposure=.95;an.outputColorSpace=te;mv.appendChild(an.domElement);const uu=new ja(an);ci.environment=uu.fromScene(new s_,.035).texture;uu.dispose();ci.environmentIntensity=.15;const us=new sn(62,window.innerWidth/window.innerHeight,.1,3e3),ms=new Qg(an);ms.addPass(new t_(ci,us));const bv=new cs(new mt(window.innerWidth,window.innerHeight),.3,.25,.98);ms.addPass(bv);ms.addPass(new i_);const Yn=I_(ci),Jr=new pv(an.domElement),yi=new fv(ci,Yn.colliders,Jr),Fn=new sv(ci,us,Yn.colliders,yi,Jr),Zr=F_(ci,Yn.colliders);Yn.districtGate=Zr;const Tl=new V_({gate:Zr,input:Jr,onUnlock:i=>{window.dispatchEvent(new CustomEvent("lesson-1-acquisition-passed",{detail:i}))}});Yn.lessonTerminal=Tl;Fn.setSpawn(Yn.spawnPoint);window.addEventListener("resize",()=>{us.aspect=window.innerWidth/window.innerHeight,us.updateProjectionMatrix(),an.setSize(window.innerWidth,window.innerHeight),ms.setSize(window.innerWidth,window.innerHeight)});gv.style.display="none";const aa=new Yh;let la=0,br=0,Jc=60,Zc=-1,sl=null;function du(){requestAnimationFrame(du);const i=Math.min(aa.getDelta(),1/30);Yn.update(i,aa.elapsedTime),Zr.update(i,aa.elapsedTime),Fn.update(i),yi.update(us,Fn),Tl.update(Fn.position),Jr.postUpdate(),la++,br+=i,br>=.5&&(Jc=Math.round(la/br),la=0,br=0);const t=Fn.position;_v.textContent=Fn.state,vv.textContent=`${Fn.horizontalSpeed.toFixed(1)} m/s`,xv.textContent=`${Jc} fps`,Mv.textContent=`${t.x.toFixed(1)}, ${t.y.toFixed(1)}, ${t.z.toFixed(1)}`,wv.forEach((r,o)=>{r.classList.toggle("active",o===yi.pieceIndex)}),yv.classList.toggle("edit-mode",yi.editMode),yi.placed.length!==Zc&&(Zc=yi.placed.length,sl=Yn.ringDiagnostic(),window.__axiomDebug.ringSafety=sl);const e=(hn.radToDeg(Fn.yaw)%360+360)%360,s=["N","NE","E","SE","S","SW","W","NW"][Math.round(e/45)%8];Sv.textContent=`${s}  ${e.toFixed(0)}°`,ms.render()}window.__axiomDebug={scene:ci,camera:us,player:Fn,world:Yn,buildSystem:yi,renderer:an,composer:ms,districtGate:Zr,lessonTerminal:Tl,ringSafety:sl};du();
