(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,te=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,P=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,F=36285,je=36286,Me=2300,Ne=2301,I=2302,Pe=2303,L=2400,Fe=2401,Ie=2402,Le=3200,Re=3201,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={},Ze=null;function Qe(...e){let t=`THREE.`+e.shift();Ze?Ze(`log`,t,...e):console.log(t,...e)}function $e(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=$e(e);let t=`THREE.`+e.shift();if(Ze)Ze(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=$e(e);let t=`THREE.`+e.shift();if(Ze)Ze(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,R(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function lt(e,t,n){return Math.max(t,Math.min(n,e))}function ut(e,t){return(e%t+t)%t}function dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ft(e,t,n){return e===t?0:(n-e)/(t-e)}function pt(e,t,n){return(1-n)*e+n*t}function mt(e,t,n,r){return pt(e,t,1-Math.exp(-n*r))}function ht(e,t=1){return t-Math.abs(ut(e,t*2)-t)}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function vt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function yt(e,t){return e+Math.random()*(t-e)}function bt(e){return e*(.5-Math.random())}function xt(e){e!==void 0&&(at=e);let t=at+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function St(e){return e*ot}function Ct(e){return e*st}function wt(e){return(e&e-1)==0&&e!==0}function Tt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Et(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Dt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function kt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var At={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:lt,euclideanModulo:ut,mapLinear:dt,inverseLerp:ft,lerp:pt,damp:mt,pingpong:ht,smoothstep:gt,smootherstep:_t,randInt:vt,randFloat:yt,randFloatSpread:bt,seededRandom:xt,degToRad:St,radToDeg:Ct,isPowerOfTwo:wt,ceilPowerOfTwo:Tt,floorPowerOfTwo:Et,setQuaternionFromProperEuler:Dt,normalize:kt,denormalize:Ot},B=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mt.copy(this).projectOnVector(e),this.sub(Mt)}reflect(e){return this.sub(Mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mt=new V,Nt=new jt,H=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pt.makeScale(e,t)),this}rotate(e){return this.premultiply(Pt.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pt=new H,Ft=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),It=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return et(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return et(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Rt=Lt();function zt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Vt,Ht=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vt===void 0&&(Vt=Je(`canvas`)),Vt.width=e.width,Vt.height=e.height;let t=Vt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Vt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=zt(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(zt(t[e]/255)*255):t[e]=zt(t[e]);return{data:t,width:e.width,height:e.height}}else return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ut=0,Wt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,`id`,{value:Ut++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Gt(r[t].image)):e.push(Gt(r[t]))}else e=Gt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Gt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ht.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Kt=0,qt=new V,Jt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,`id`,{value:Kt++}),this.uuid=ct(),this.name=``,this.source=new Wt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(qt).x}get height(){return this.source.getSize(qt).y}get depth(){return this.source.getSize(qt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){R(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x);break}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y);break}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=300,Jt.DEFAULT_ANISOTROPY=1;var Yt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let r=new Jt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Wt(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zt=class extends Xt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qt=class extends Jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$t=class extends Jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},en=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tn.set(r[0],r[1],r[2]).length(),o=tn.set(r[4],r[5],r[6]).length(),s=tn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nn.copy(this);let c=1/a,l=1/o,u=1/s;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new V,nn=new en,rn=new V(0,0,0),an=new V(1,1,1),on=new V,sn=new V,cn=new V,ln=new en,un=new jt,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},pn=0,mn=new V,hn=new jt,gn=new en,_n=new V,vn=new V,yn=new V,bn=new jt,xn=new V(1,0,0),Sn=new V(0,1,0),Cn=new V(0,0,1),wn={type:`added`},Tn={type:`removed`},En={type:`childadded`,child:null},Dn={type:`childremoved`,child:null},On=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,`id`,{value:pn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new dn,r=new jt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new en},normalMatrix:{value:new H}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(Cn,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(Cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};On.DEFAULT_UP=new V(0,1,0),On.DEFAULT_MATRIX_AUTO_UPDATE=!0,On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends On{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position),s=.02,l=.005;c.inputState.pinching&&o>s+l?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=s-l&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=ut(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=jn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}copyLinearToSRGB(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Rt.workingToColorSpace(Fn.copy(this),e),Math.round(lt(Fn.r*255,0,255))*65536+Math.round(lt(Fn.g*255,0,255))*256+Math.round(lt(Fn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,i=Fn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=ze){Rt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn);let n=pt(Mn.h,Nn.h,t),r=pt(Mn.s,Nn.s,t),i=pt(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new W;W.NAMES=jn;var In=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends On{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new V,zn=new V,Bn=new V,Vn=new V,Hn=new V,Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new Yt,Yn=new Yt,Xn=new Yt,Zn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new V,new V,new V,new V,new V,new V,new V,new V],er=new V,tr=new Qn,nr=new V,rr=new V,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new V,dr=new V;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new V,mr=new B,hr=0,gr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,`id`,{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ot(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ot(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ot(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ot(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ot(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),r=kt(r,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yr=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new Qn,xr=new V,Sr=new V,Cr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new en,Er=new On,Dr=new V,Or=new Qn,kr=new Qn,Ar=new V,jr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,`id`,{value:wr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ke(e)?vr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new gr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=0,Nr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,`id`,{value:Mr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){R(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Pr=new V,Fr=new V,Ir=new V,Lr=new V,Rr=new V,zr=new V,Br=new V,Vr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pr.copy(this.origin).addScaledVector(this.direction,t),Pr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fr.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(Fr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ir),o=Lr.dot(this.direction),s=-Lr.dot(Ir),c=Lr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fr).addScaledVector(Ir,d),f}intersectSphere(e,t){Pr.subVectors(e.center,this.origin);let n=Pr.dot(this.direction),r=Pr.dot(Pr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pr)!==null}intersectTriangle(e,t,n,r,i){Rr.subVectors(t,e),zr.subVectors(n,e),Br.crossVectors(Rr,zr);let a=this.direction.dot(Br),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Lr.subVectors(this.origin,e);let s=o*this.direction.dot(zr.crossVectors(Lr,zr));if(s<0)return null;let c=o*this.direction.dot(Rr.cross(Lr));if(c<0||s+c>a)return null;let l=-o*Lr.dot(Br);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ur=new en,Wr=new Vr,Gr=new Cr,Kr=new V,qr=new V,Jr=new V,Yr=new V,Xr=new V,Zr=new V,Qr=new V,$r=new V,G=class extends On{constructor(e=new jr,t=new Hr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Zr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Xr.fromBufferAttribute(s,e),a?Zr.addScaledVector(Xr,r):Zr.addScaledVector(Xr.sub(t),r))}t.add(Zr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Wr.copy(e.ray).recast(e.near),!(Gr.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Gr,Kr)===null||Wr.origin.distanceToSquared(Kr)>(e.far-e.near)**2))&&(Ur.copy(i).invert(),Wr.copy(e.ray).applyMatrix4(Ur),!(n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;$r.copy(s),$r.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo($r);return l<n.near||l>n.far?null:{distance:l,point:$r.clone(),object:e}}function ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,qr),e.getVertexPosition(c,Jr),e.getVertexPosition(l,Yr);let u=ei(e,t,n,r,qr,Jr,Yr,Qr);if(u){let e=new V;Zn.getBarycoord(Qr,qr,Jr,Yr,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Zn.getNormal(qr,Jr,Yr,t.normal),u.face=t,u.barycoord=e}return u}var ni=class extends Jt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ii=new en,ai=new en,oi=[],si=new Qn,ci=new en,li=new G,ui=new Cr,di=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),si.copy(e.boundingBox).applyMatrix4(ii),this.boundingBox.union(si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),ui.copy(e.boundingSphere).applyMatrix4(ii),this.boundingSphere.union(ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(li.geometry=this.geometry,li.material=this.material,li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),e.ray.intersectsSphere(ui)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ii),ai.multiplyMatrices(n,ii),li.matrixWorld=ai,li.raycast(e,oi);for(let e=0,n=oi.length;e<n;e++){let n=oi[e];n.instanceId=i,n.object=this,t.push(n)}oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fi=new V,pi=new V,mi=new H,hi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fi.subVectors(n,t).cross(pi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mi.getNormalMatrix(e),r=this.coplanarPoint(fi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Cr,_i=new B(.5,.5),vi=new V,yi=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,i=new hi,a=new hi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476+_i.distanceTo(e.center),gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vi.x=r.normal.x>0?e.max.x:e.min.x,vi.y=r.normal.y>0?e.max.y:e.min.y,vi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bi=class extends Nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xi=new V,Si=new V,Ci=new en,wi=new Vr,Ti=new Cr,Ei=new V,Di=new V,Oi=class extends On{constructor(e=new jr,t=new bi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xi.fromBufferAttribute(t,e-1),Si.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xi.distanceTo(Si);e.setAttribute(`lineDistance`,new yr(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere),Ti.applyMatrix4(r),Ti.radius+=i,e.ray.intersectsSphere(Ti)===!1)return;Ci.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Ci);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ki(this,e,wi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ki(this,e,wi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ki(this,e,wi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ki(this,e,wi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xi.fromBufferAttribute(s,i),Si.fromBufferAttribute(s,a),n.distanceSqToSegment(xi,Si,Ei,Di)>r)return;Ei.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ei);if(!(c<t.near||c>t.far))return{distance:c,point:Di.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ai=class extends Oi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ji=class extends Nr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mi=new en,Ni=new Vr,Pi=new Cr,Fi=new V,Ii=class extends On{constructor(e=new jr,t=new ji){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pi.copy(n.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=i,e.ray.intersectsSphere(Pi)===!1)return;Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fi.fromBufferAttribute(l,n),Li(Fi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fi.fromBufferAttribute(l,a),Li(Fi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=Ni.distanceSqToPoint(e);if(s<n){let n=new V;Ni.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ri=class extends Jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends Jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends Jt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vi=class extends Bi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends jr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new yr(a,3)),this.setAttribute(`normal`,new yr(o,3)),this.setAttribute(`uv`,new yr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class e extends Gi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new yr(i,3)),this.setAttribute(`normal`,new yr(i.slice(),3)),this.setAttribute(`uv`,new yr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ji=class e extends qi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Yi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new en;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(lt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(lt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xi=class extends Yi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zi=class extends Xi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Qi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var $i=new V,ea=new V,ta=new Qi,na=new Qi,ra=new Qi,ia=class extends Yi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ea.subVectors(r[0],r[1]).add(r[0]),c=ea);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:($i.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=$i),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ta.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),na.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ra.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ta.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),na.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ra.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ta.calc(s),na.calc(s),ra.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function aa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function oa(e,t){let n=1-e;return n*n*t}function sa(e,t){return 2*(1-e)*e*t}function ca(e,t){return e*e*t}function la(e,t,n,r){return oa(e,t)+sa(e,n)+ca(e,r)}function ua(e,t){let n=1-e;return n*n*n*t}function da(e,t){let n=1-e;return 3*n*n*e*t}function fa(e,t){return 3*(1-e)*e*e*t}function pa(e,t){return e*e*e*t}function ma(e,t,n,r,i){return ua(e,t)+da(e,n)+fa(e,r)+pa(e,i)}var ha=class extends Yi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,r.x,i.x,a.x,o.x),ma(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Yi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,r.x,i.x,a.x,o.x),ma(e,r.y,i.y,a.y,o.y),ma(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Yi{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Yi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Yi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(la(e,r.x,i.x,a.x),la(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Yi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(la(e,r.x,i.x,a.x),la(e,r.y,i.y,a.y),la(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(aa(o,s.x,c.x,l.x,u.x),aa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:Zi,CatmullRomCurve3:ia,CubicBezierCurve:ha,CubicBezierCurve3:ga,EllipseCurve:Xi,LineCurve:_a,LineCurve3:va,QuadraticBezierCurve:ya,QuadraticBezierCurve3:ba,SplineCurve:xa}),Ca=class extends Yi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sa[n.type]().fromJSON(n))}return this}},wa=class extends Ca{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ya(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ha(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Xi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ta=class extends wa{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wa().fromJSON(n))}return this}};function Ea(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Da(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Pa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ka(a,o,n,s,c,l,0),o}function Da(e,t,n,r,i){let a;if(i===io(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=to(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=to(i/r|0,e[i],e[i+1],a);return a&&qa(a,a.next)&&(no(a),a=a.next),a}function Oa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(qa(n,n.next)||Ka(n.prev,n,n.next)===0)){if(no(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ka(e,t,n,r,i,a,o){if(!e)return;!o&&a&&za(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ja(e,r,i,a):Aa(e)){t.push(c.i,e.i,l.i),no(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=Ma(Oa(e),t),ka(e,t,n,r,i,a,2)):o===2&&Na(e,t,n,r,i,a):ka(Oa(e),t,n,r,i,a,1);break}}}function Aa(e){let t=e.prev,n=e,r=e.next;if(Ka(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Wa(i,s,a,c,o,l,m.x,m.y)&&Ka(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ja(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ka(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Va(p,m,t,n,r),v=Va(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wa(s,u,c,d,l,f,y.x,y.y)&&Ka(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wa(s,u,c,d,l,f,b.x,b.y)&&Ka(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wa(s,u,c,d,l,f,y.x,y.y)&&Ka(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wa(s,u,c,d,l,f,b.x,b.y)&&Ka(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ma(e,t){let n=e;do{let r=n.prev,i=n.next.next;!qa(r,i)&&Ja(r,n,n.next,i)&&Qa(r,i)&&Qa(i,r)&&(t.push(r.i,n.i,i.i),no(n),no(n.next),n=e=i),n=n.next}while(n!==e);return Oa(n)}function Na(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ga(o,e)){let s=eo(o,e);o=Oa(o,o.next),s=Oa(s,s.next),ka(o,t,n,r,i,a,0),ka(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Pa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Da(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ha(o))}i.sort(Fa);for(let e=0;e<i.length;e++)n=Ia(i[e],n);return n}function Fa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ia(e,t){let n=La(e,t);if(!n)return t;let r=eo(n,e);return Oa(r,r.next),Oa(n,n.next)}function La(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(qa(e,n))return n;do{if(qa(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ua(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Qa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ra(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ra(e,t){return Ka(e.prev,e,t.prev)<0&&Ka(t.next,e,e.next)<0}function za(e,t,n,r){let i=e;do i.z===0&&(i.z=Va(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ba(i)}function Ba(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Va(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ha(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ua(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Wa(e,t,n,r,i,a,o,s){return!(e===o&&t===s)&&Ua(e,t,n,r,i,a,o,s)}function Ga(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Za(e,t)&&(Qa(e,t)&&Qa(t,e)&&$a(e,t)&&(Ka(e.prev,e,t.prev)||Ka(e,t.prev,t))||qa(e,t)&&Ka(e.prev,e,e.next)>0&&Ka(t.prev,t,t.next)>0)}function Ka(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qa(e,t){return e.x===t.x&&e.y===t.y}function Ja(e,t,n,r){let i=Xa(Ka(e,t,n)),a=Xa(Ka(e,t,r)),o=Xa(Ka(n,r,e)),s=Xa(Ka(n,r,t));return!!(i!==a&&o!==s||i===0&&Ya(e,n,t)||a===0&&Ya(e,r,t)||o===0&&Ya(n,e,r)||s===0&&Ya(n,t,r))}function Ya(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Xa(e){return e>0?1:e<0?-1:0}function Za(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ja(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qa(e,t){return Ka(e.prev,e,e.next)<0?Ka(e,t,e.next)>=0&&Ka(e,e.prev,t)>=0:Ka(e,t,e.prev)<0||Ka(e,e.next,t)<0}function $a(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function eo(e,t){let n=ro(e.i,e.x,e.y),r=ro(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function to(e,t,n,r){let i=ro(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function no(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ro(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function io(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ao=class{static triangulate(e,t,n=2){return Ea(e,t,n)}},oo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];so(e),co(n,e);let a=e.length;t.forEach(so);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,co(n,t[e]);let o=ao.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function so(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function co(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lo=class e extends jr{constructor(e=new Ta([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new yr(r,3)),this.setAttribute(`uv`,new yr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0?!0:t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?uo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!oo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];oo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=1e-10;t*t;let n=e[0];for(let t=1;t<=e.length;t++){let r=t%e.length,i=e[r],a=i.x-n.x,o=i.y-n.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(n.x),Math.abs(n.y));if(s<=10000000000000001e-36*c*c){e.splice(r,1),t--;continue}n=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,te=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),te=te.concat(M)}let ne;if(p===0)ne=oo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);P(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);P(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=oo.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),P(x.x,x.y,x.z)):P(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),P(x.x,x.y,x.z)):P(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);P(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?P(i.x,i.y+g[s-1].y,g[s-1].x+n):P(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function P(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fo(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sa[i.type]().fromJSON(i)),new e(r,t.options)}},uo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function fo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var po=class e extends qi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mo=class e extends qi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ho=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},go=class e extends jr{constructor(e=new Ta([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new yr(r,3)),this.setAttribute(`normal`,new yr(i,3)),this.setAttribute(`uv`,new yr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;oo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];oo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=oo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _o(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function _o(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var vo=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yo=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},bo=class e extends jr{constructor(e=new ba(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},xo=class extends Nr{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new W(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function So(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wo(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(wo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function Co(e){let t={};for(let n=0;n<e.length;n++){let r=So(e[n]);for(let e in r)t[e]=r[e]}return t}function wo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function To(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Eo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rt.workingColorSpace}var Do={clone:So,merge:Co},Oo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ao=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oo,this.fragmentShader=ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=To(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jo=class extends Ao{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Mo=class extends Nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},No=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Io=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Lo=class extends Io{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L,endingEnd:L}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fe:i=e,o=2*t-n;break;case Ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fe:a=e,s=2*n-t;break;case Ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ro=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},zo=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bo=class extends Io{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Vo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vo.prototype.ValueTypeName=``,Vo.prototype.TimeBufferType=Float32Array,Vo.prototype.ValueBufferType=Float32Array,Vo.prototype.DefaultInterpolation=Ne;var Ho=class extends Vo{constructor(e,t,n){super(e,t,n)}};Ho.prototype.ValueTypeName=`bool`,Ho.prototype.ValueBufferType=Array,Ho.prototype.DefaultInterpolation=Me,Ho.prototype.InterpolantFactoryMethodLinear=void 0,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Uo.prototype.ValueTypeName=`color`;var Wo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName=`number`;var Go=class extends Io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ko=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};Ko.prototype.ValueTypeName=`quaternion`,Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Vo{constructor(e,t,n){super(e,t,n)}};qo.prototype.ValueTypeName=`string`,qo.prototype.ValueBufferType=Array,qo.prototype.DefaultInterpolation=Me,qo.prototype.InterpolantFactoryMethodLinear=void 0,qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName=`vector`;var Yo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Xo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Xo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Xo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Zo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Qo=class{constructor(e){this.manager=e===void 0?Zo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var $o=new WeakMap,es=class extends Qo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Yo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=$o.get(a);e===void 0&&(e=[],$o.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Je(`img`);function s(){l(),t&&t(this);let n=$o.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}$o.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Yo.remove(`image:${e}`);let n=$o.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}$o.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},ts=class extends Qo{constructor(e){super(e)}load(e,t,n,r){let i=new Jt,a=new es(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ns=class extends On{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rs=class extends ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},is=new en,as=new V,os=new V,ss=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;as.setFromMatrixPosition(e.matrixWorld),t.position.copy(as),os.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(os),t.updateMatrixWorld(),is.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(is,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(is)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cs=new V,ls=new jt,us=new V,ds=class extends On{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cs,ls,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cs,ls,us.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(cs,ls,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cs,ls,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new V,ps=new B,ms=new B,hs=class extends ds{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,ps,ms),t.subVectors(ms,ps)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=class extends ss{constructor(){super(new hs(90,1,.5,500)),this.isPointLightShadow=!0}},_s=class extends ns{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vs=class extends ds{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=class extends ss{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new ys}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xs=-90,Ss=1,Cs=class extends On{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hs(xs,Ss,e,t);r.layers=this.layers,this.add(r);let i=new hs(xs,Ss,e,t);i.layers=this.layers,this.add(i);let a=new hs(xs,Ss,e,t);a.layers=this.layers,this.add(a);let o=new hs(xs,Ss,e,t);o.layers=this.layers,this.add(o);let s=new hs(xs,Ss,e,t);s.layers=this.layers,this.add(s);let c=new hs(xs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ws=class extends hs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ts=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Es.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Es(){this._document.hidden===!1&&this.reset()}var Ds=`\\[\\]\\.:\\/`,Os=RegExp(`[`+Ds+`]`,`g`),ks=`[^`+Ds+`]`,As=`[^`+Ds.replace(`\\.`,``)+`]`,js=`((?:WC+[\\/:])*)`.replace(`WC`,ks),Ms=`(WCOD+)?`.replace(`WCOD`,As),Ns=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ks),Ps=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ks),Fs=RegExp(`^`+js+Ms+Ns+Ps+`$`),Is=[`material`,`materials`,`bones`,`map`],Ls=class{constructor(e,t,n){let r=n||Rs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Os,``)}static parseTrackName(e){let t=Fs.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Is.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;z(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rs.Composite=Ls,Rs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Rs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Rs.prototype.GetterByBindingType=[Rs.prototype._getValue_direct,Rs.prototype._getValue_array,Rs.prototype._getValue_arrayElement,Rs.prototype._getValue_toArray],Rs.prototype.SetterByBindingTypeAndVersioning=[[Rs.prototype._setValue_direct,Rs.prototype._setValue_direct_setNeedsUpdate,Rs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rs.prototype._setValue_array,Rs.prototype._setValue_array_setNeedsUpdate,Rs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rs.prototype._setValue_arrayElement,Rs.prototype._setValue_arrayElement_setNeedsUpdate,Rs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rs.prototype._setValue_fromArray,Rs.prototype._setValue_fromArray_setNeedsUpdate,Rs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zs=new en,Bs=class{constructor(e,t,n=0,r=1/0){this.ray=new Vr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return zs.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zs),this}intersectObject(e,t=!0,n=[]){return Hs(e,this,n,t),n.sort(Vs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Hs(e[r],this,n,t);return n.sort(Vs),n}};function Vs(e,t){return e.distance-t.distance}function Hs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Hs(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Us(e,t,n,r){let i=Ws(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case P:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case F:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ws(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function Gs(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ks(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},qs={basic:{uniforms:Co([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Co([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Co([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Co([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Co([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Co([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Co([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Co([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Co([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Co([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Co([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Co([q.common,q.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Co([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};qs.physical={uniforms:Co([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Js={r:0,b:0,g:0},Ys=new en,Xs=new H;Xs.set(-1,0,0,0,1,0,0,0,1);function Zs(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new G(new Ui(1,1,1),new Ao({name:`BackgroundCubeMaterial`,uniforms:So(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,`envMap`,{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ys.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xs),l.material.toneMapped=Rt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new ho(2,2),new Ao({name:`BackgroundMaterial`,uniforms:So(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,`map`,{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Js,Eo(e)),n.buffers.color.setClear(Js.r,Js.g,Js.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Qs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function $s(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ec(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function tc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hi,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nc=4,rc=[.125,.215,.35,.446,.526,.582],ic=20,ac=256,oc=new vs,sc=new W,cc=null,lc=0,uc=0,dc=!1,fc=new V,pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fc}=i;cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(cc,lc,uc),this._renderer.xr.enabled=dc,e.scissorTest=!1,gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Be,depthBuffer:!1},r=hc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=mc(r)),this._blurMaterial=vc(r,e,t),this._ggxMaterial=_c(r,e,t)}return r}_compileMaterial(e){let t=new G(new jr,e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,r,i){let a=new hs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(sc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new G(new Ui,new Hr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(sc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;gc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;gc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-nc?n-d+nc:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,gc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,oc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,gc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,oc)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&z(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*ic-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):ic;m>ic&&R(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ic}`);let h=[],g=0;for(let e=0;e<ic;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];gc(t,3*v*(r>_-nc?r-_+nc:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,oc)}};function mc(e){let t=[],n=[],r=[],i=e,a=e-nc+1+rc.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-nc?s=rc[o-e+nc-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new jr;h.setAttribute(`position`,new gr(f,3)),h.setAttribute(`uv`,new gr(p,2)),h.setAttribute(`faceIndex`,new gr(m,1)),r.push(new G(h,null)),i>nc&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function hc(e,t,n){let r=new Zt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _c(e,t,n){return new Ao({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:ac,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vc(e,t,n){let r=new Float32Array(ic),i=new V(0,1,0);return new Ao({name:`SphericalGaussianBlur`,defines:{n:ic,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yc(){return new Ao({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function bc(){return new Ao({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}var Sc=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),i=new Ao({name:`CubemapFromEquirect`,uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Cs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Cc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new Sc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function wc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?vr:_r)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Ec(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Dc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Oc(e,t,n){let r=new WeakMap,i=new Yt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Qt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function kc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ac={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function jc(e,t,n,r,i){let a=new Zt(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new Bi(t,n):void 0}),o=new Zt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),s=new jr;s.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new yr([0,2,0,0,2,0],2));let c=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new G(s,c),u=new vs(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,_=[],v=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&_.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},Rt.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=Ac[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var Mc=new Jt,Nc=new Bi(1,1),Pc=new Qt,Fc=new $t,Ic=new Ri,Lc=[],Rc=[],zc=new Float32Array(16),Bc=new Float32Array(9),Vc=new Float32Array(4);function Hc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Lc[i];if(a===void 0&&(a=new Float32Array(i),Lc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Uc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Wc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Gc(e,t){let n=Rc[t];n===void 0&&(n=new Int32Array(t),Rc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Uc(n,t))return;e.uniform2fv(this.addr,t),Wc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Uc(n,t))return;e.uniform3fv(this.addr,t),Wc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Uc(n,t))return;e.uniform4fv(this.addr,t),Wc(n,t)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Uc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wc(n,t)}else{if(Uc(n,r))return;Vc.set(r),e.uniformMatrix2fv(this.addr,!1,Vc),Wc(n,r)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Uc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wc(n,t)}else{if(Uc(n,r))return;Bc.set(r),e.uniformMatrix3fv(this.addr,!1,Bc),Wc(n,r)}}function Qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Uc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wc(n,t)}else{if(Uc(n,r))return;zc.set(r),e.uniformMatrix4fv(this.addr,!1,zc),Wc(n,r)}}function $c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Uc(n,t))return;e.uniform2iv(this.addr,t),Wc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Uc(n,t))return;e.uniform3iv(this.addr,t),Wc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Uc(n,t))return;e.uniform4iv(this.addr,t),Wc(n,t)}}function rl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Uc(n,t))return;e.uniform2uiv(this.addr,t),Wc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Uc(n,t))return;e.uniform3uiv(this.addr,t),Wc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Uc(n,t))return;e.uniform4uiv(this.addr,t),Wc(n,t)}}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Nc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Nc):a=Mc,n.setTexture2D(t||a,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Fc,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ic,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Pc,i)}function dl(e){switch(e){case 5126:return Kc;case 35664:return qc;case 35665:return Jc;case 35666:return Yc;case 35674:return Xc;case 35675:return Zc;case 35676:return Qc;case 5124:case 35670:return $c;case 35667:case 35671:return el;case 35668:case 35672:return tl;case 35669:case 35673:return nl;case 5125:return rl;case 36294:return il;case 36295:return al;case 36296:return ol;case 35678:case 36198:case 36298:case 36306:case 35682:return sl;case 35679:case 36299:case 36307:return cl;case 35680:case 36300:case 36308:case 36293:return ll;case 36289:case 36303:case 36311:case 36292:return ul}}function fl(e,t){e.uniform1fv(this.addr,t)}function pl(e,t){let n=Hc(t,this.size,2);e.uniform2fv(this.addr,n)}function ml(e,t){let n=Hc(t,this.size,3);e.uniform3fv(this.addr,n)}function hl(e,t){let n=Hc(t,this.size,4);e.uniform4fv(this.addr,n)}function gl(e,t){let n=Hc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _l(e,t){let n=Hc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vl(e,t){let n=Hc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yl(e,t){e.uniform1iv(this.addr,t)}function bl(e,t){e.uniform2iv(this.addr,t)}function xl(e,t){e.uniform3iv(this.addr,t)}function Sl(e,t){e.uniform4iv(this.addr,t)}function Cl(e,t){e.uniform1uiv(this.addr,t)}function wl(e,t){e.uniform2uiv(this.addr,t)}function Tl(e,t){e.uniform3uiv(this.addr,t)}function El(e,t){e.uniform4uiv(this.addr,t)}function Dl(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Nc:Mc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ol(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Fc,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ic,a[e])}function Al(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Pc,a[e])}function jl(e){switch(e){case 5126:return fl;case 35664:return pl;case 35665:return ml;case 35666:return hl;case 35674:return gl;case 35675:return _l;case 35676:return vl;case 5124:case 35670:return yl;case 35667:case 35671:return bl;case 35668:case 35672:return xl;case 35669:case 35673:return Sl;case 5125:return Cl;case 36294:return wl;case 36295:return Tl;case 36296:return El;case 35678:case 36198:case 36298:case 36306:case 35682:return Dl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return kl;case 36289:case 36303:case 36311:case 36292:return Al}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dl(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jl(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Il(e,t){e.seq.push(t),e.map[t.id]=t}function Ll(e,t,n){let r=e.name,i=r.length;for(Fl.lastIndex=0;;){let a=Fl.exec(r),o=Fl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Il(n,l===void 0?new Ml(s,e,t):new Nl(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Pl(s),Il(n,e)),n=e}}}var Rl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ll(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bl=37297,Vl=0;function Hl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ul=new H;function Wl(e){Rt._getMatrix(Ul,Rt.workingColorSpace,e);let t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(Rt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hl(e.getShaderSource(t),r)}else return i}function Kl(e,t){let n=Wl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var ql={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jl(e,t){let n=ql[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yl=new V;function Xl(){return Rt.getLuminanceCoefficients(Yl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yl.x.toFixed(4)}, ${Yl.y.toFixed(4)}, ${Yl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eu).join(`
`)}function Ql(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $l(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eu(e){return e!==``}function tu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ru=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(e){return e.replace(ru,ou)}var au=new Map;function ou(e,t){let n=K[t];if(n===void 0){let e=au.get(t);if(e!==void 0)n=K[e],R(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return iu(n)}var su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(e){return e.replace(su,lu)}function lu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var du={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function fu(e){return du[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var pu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function mu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:pu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var hu={302:`ENVMAP_MODE_REFRACTION`};function gu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:hu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var _u={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_u[e.combine]||`ENVMAP_BLENDING_NONE`}function yu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function bu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fu(n),l=mu(n),u=gu(n),d=vu(n),f=yu(n),p=Zl(n),m=Ql(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(eu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(eu).join(`
`),_.length>0&&(_+=`
`)):(g=[uu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eu).join(`
`),_=[uu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:Jl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Kl(`linearToOutputTexel`,n.outputColorSpace),Xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eu).join(`
`)),o=iu(o),o=tu(o,n),o=nu(o,n),s=iu(s),s=tu(s,n),s=nu(s,n),o=cu(o),s=cu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=zl(i,i.VERTEX_SHADER,y),S=zl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Gl(i,x,`vertex`),n=Gl(i,S,`fragment`);z(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Rl(i,h),T=$l(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Bl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var xu=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=xu++,this.code=e,this.usedTimes=0}};function wu(e){return e===1030||e===37490||e===36285}function Tu(e,t,n,r,i,a){let o=new fn,s=new Su,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=qs[C];D=e.vertexShader,O=e.fragmentShader}else D=i.vertexShader,O=i.fragmentShader,s.update(i),k=s.getVertexShaderID(i),A=s.getFragmentShaderID(i);let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap,P=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.dispersion>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=de&&!!i.anisotropyMap,ve=fe&&!!i.clearcoatMap,ye=fe&&!!i.clearcoatNormalMap,be=fe&&!!i.clearcoatRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=ge&&!!i.transmissionMap,ke=ge&&!!i.thicknessMap,Ae=!!i.gradientMap,F=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,I=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(I=e.toneMapping);let Pe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:P,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&wu(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:_e,clearcoat:fe,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:ge,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:P&&m(i.normalMap.channel),displacementMapUv:se&&m(i.displacementMap.channel),emissiveMapUv:ce&&m(i.emissiveMap.channel),metalnessMapUv:le&&m(i.metalnessMap.channel),roughnessMapUv:ue&&m(i.roughnessMap.channel),anisotropyMapUv:_e&&m(i.anisotropyMap.channel),clearcoatMapUv:ve&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(i.sheenRoughnessMap.channel),specularMapUv:Te&&m(i.specularMap.channel),specularColorMapUv:Ee&&m(i.specularColorMap.channel),specularIntensityMapUv:De&&m(i.specularIntensityMap.channel),transmissionMapUv:Oe&&m(i.transmissionMap.channel),thicknessMapUv:ke&&m(i.thicknessMap.channel),alphaMapUv:F&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ne||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Rt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=qs[t];n=Do.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new bu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Eu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Du(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ou(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ku(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Du),r.length>1&&r.sort(t||Ou),i.length>1&&i.sort(t||Ou)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Au(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ku,e.set(t,[i])):n>=r.length?(i=new ku,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ju(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function Mu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Nu=0;function Pu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Fu(e){let t=new ju,n=Mu(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new en,o=new en;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Pu);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Nu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Iu(e){let t=new Fu(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Lu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Iu(e),t.set(n,[a])):r>=i.length?(a=new Iu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ru=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Vu=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Hu=new en,Uu=new V,Wu=new V;function Gu(e,t,n){let i=new yi,a=new B,s=new B,c=new Yt,l=new No,u=new Po,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ao({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Ru,fragmentShader:zu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Zt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Bi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Sc(a.x),p.map.depthTexture=new Vi(a.x,m)):(p.map=new Zt(a.x,a.y),p.map.depthTexture=new Bi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Uu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Uu),Wu.copy(e.position),Wu.add(Bu[t]),e.up.copy(Vu[t]),e.lookAt(Wu),e.updateMatrixWorld(),n.makeTranslation(-Uu.x,-Uu.y,-Uu.z),Hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Hu,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);i=p.getFrustum(),E(n,l,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Zt(a.x,a.y,{format:k,type:g})),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value=n.mapSize,v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ku(e,t){function n(){let t=!1,n=new Yt,r=null,i=new Yt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Yt().fromArray(ie),P=new Yt().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(ue(e.BLEND),g=!1);return}if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function L(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Ne,texImage3D:I,pixelStorei:L,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:F,scissor:Fe,viewport:Ie,reset:ze}}function qu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Je(`canvas`)}function T(e,t,n){let r=1,i=Pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function D(e){return e.generateMipmaps}function O(e){l.generateMipmap(e)}function k(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:Rt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ee(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function j(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),ne(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),re(t)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function N(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function re(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let ie=0;function ae(){ie=0}function oe(){return ie}function P(e){ie=e}function se(){let e=ie;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ie+=1,e}function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&Ne(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){be(n,e,t);return}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){be(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version){xe(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,M));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&N(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Rt.getPrimaries(Rt.workingColorSpace),n=t.colorSpace===``?null:Rt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=I(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=j(t,e);if(t.isDepthTexture)u=ee(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture)if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023)if(s!==null)if(g){if(v)if(t.layerUpdates.size>0){let e=Us(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0);else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data)}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}else if(t.isDataArrayTexture)if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v)if(t.layerUpdates.size>0){let n=Us(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_)if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=l.RGBA,i=l.RGBA,a=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,r,i,a,e),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Pe(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Pe(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Rt.getPrimaries(Rt.workingColorSpace),o=t.colorSpace===``?null:Rt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=I(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=j(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Pe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&O(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,je(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ee(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,je(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,je(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,je(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,je(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,M)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else le(t.depthTexture,0);let a=i.__webglTexture,o=je(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`Unknown depthTexture format`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer)if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ee(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)}function De(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,te);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Me(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=je(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&O(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&O(i),d.unbindTexture()}e.depthBuffer&&Te(e)}function Oe(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let ke=[],Ae=[];function F(e){if(e.samples>0){if(Me(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(ke.length=0,Ae.length=0,ke.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(ke.push(a),Ae.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Ae)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,ke))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function je(e){return Math.min(p.maxSamples,e.samples)}function Me(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ne(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function I(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Rt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=se,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=P,this.setTexture2D=le,this.setTexture2DArray=ue,this.setTexture3D=de,this.setTextureCube=fe,this.rebindTextures=Ee,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Me,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Ju(e,t){function n(n,r=``){let i,a=Rt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Yu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xu=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ao({vertexShader:Yu,fragmentShader:Xu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new ho(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Zu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=new hs;A.viewport=new Yt;let ee=new hs;ee.viewport=new Yt;let j=[A,ee],M=new ws,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getHandSpace()};function N(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Zt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Bi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ae=new V,oe=new V;function P(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=A.near=t,M.far=ee.far=A.far=n,(te!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;se(M,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?P(M,A,ee):M.projectionMatrix.copy(A.projectionMatrix),ce(e,M,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new hs,o.layers.enable(n),o.viewport=new Yt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Hi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let de=new Gs;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},$u=new en,ed=new H;ed.set(-1,0,0,0,1,0,0,0,1);function td(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Eo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4($u.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ed),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function nd(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return z(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var rd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),id=null;function ad(){return id===null&&(id=new ni(rd,16,16,k,g),id.name=`DFG_LUT`,id.minFilter=o,id.magFilter=o,id.wrapS=t,id.wrapT=t,id.generateMipmaps=!1,id.needsUpdate=!0),id}var od=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new V,k=null,j=null,M=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null;this._outputColorSpace=ze;let ae=0,oe=0,P=null,se=-1,ce=null,le=new Yt,ue=new Yt,de=null,fe=new W(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Yt(0,0,me,he),be=new Yt(0,0,me,he),xe=!1,Se=new yi,Ce=!1,we=!1,Te=new en,Ee=new V,De=new Yt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return P===null?ge:1}let F=n;function je(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),F===null){let t=`webgl2`;if(F=je(t,e),F===null)throw je(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw z(`WebGLRenderer: `+e.message),e}let Me,Ne,I,Pe,L,Fe,Ie,Le,Re,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Ze,$e,et,nt,rt;function it(){Me=new wc(F),Me.init(),et=new Ju(F,Me),Ne=new ec(F,Me,e,et),I=new Ku(F,Me),Ne.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),Pe=new Dc(F),L=new Eu,Fe=new qu(F,Me,I,L,Ne,et,Pe),Ie=new Cc(N),Le=new Ks(F),nt=new Qs(F,Le),Re=new Tc(F,Le,Pe,nt),Be=new kc(F,Re,Le,nt,Pe),Xe=new Oc(F,Ne,Fe),Ke=new tc(L),Ve=new Tu(N,Ie,Me,Ne,nt,Ke),He=new td(N,L),Ue=new Au,We=new Lu(Me),Je=new Zs(N,Ie,I,Be,x,s),qe=new Gu(N,Be,Ne),rt=new nd(F,Pe,Ne,I),Ze=new $s(F,Me,Pe),$e=new Ec(F,Me,Pe),Pe.programs=Ve.programs,N.capabilities=Ne,N.extensions=Me,N.properties=L,N.renderLists=Ue,N.shadowMap=qe,N.state=I,N.info=Pe}it(),S!==1009&&(ne=new jc(S,t.width,t.height,r,i));let at=new Qu(N,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){if(at.isPresenting){R(`WebGLRenderer: Can't change size while VR device is presenting.`);return}me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){z(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),I.viewport(le.copy(ye).multiplyScalar(ge).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),I.scissor(ue.copy(be).multiplyScalar(ge).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){I.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Je.dispose(),Ue.dispose(),We.dispose(),L.dispose(),Ie.dispose(),Be.dispose(),nt.dispose(),rt.dispose(),Ve.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,ht),at.removeEventListener(`sessionend`,gt),_t.stop()};function ot(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),re=!0}function st(){Qe(`WebGLRenderer: Context Restored.`),re=!1;let e=Pe.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;it(),Pe.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),L.remove(e)}function dt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Dt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Le.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh)if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,n),e.side=0,e.needsUpdate=!0,Ct(e,t,n),e.side=2):Ct(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),j=We.get(n),j.init(t),te.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ft(a,n,e),r.add(a)}else ft(t,n,e),r.add(t)}),j=te.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){L.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Gs;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,at.setAnimationLoop(e),e===null?_t.stop():_t.start()},at.addEventListener(`sessionstart`,ht),at.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=We.get(e,te.length),j.init(t),j.state.textureUnits=Fe.getTextureUnits(),te.push(j),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Se.setFromProjectionMatrix(Te,Ge,t.reversedDepth),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),k=Ue.get(e,M.length),k.init(),M.push(k),at.enabled===!0&&at.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,N.sortObjects)}vt(e,t,0,N.sortObjects),k.finish(),N.sortObjects===!0&&k.sort(_e,ve),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&Je.addToRenderList(k,e),this.info.render.frame++,Ce===!0&&Ke.beginShadows();let i=j.state.shadowsArray;if(qe.render(i,e,t),Ce===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}ke&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),ke&&Je.render(e),yt(k,e,t)}P!==null&&oe===0&&(Fe.updateMultisampleRenderTarget(P),Fe.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),nt.resetDefaultState(),se=-1,ce=null,te.pop(),te.length>0?(j=te[te.length-1],Fe.setTextureUnits(j.state.textureUnits),Ce===!0&&Ke.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,ie!==null&&ie.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||Se.intersectsSprite(e)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let t=Be.update(e),i=e.material;i.visible&&k.push(e,t,i,n,De.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||Se.intersectsObject(e))){let t=Be.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),De.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&k.push(e,t,s,n,De.z,o)}}else i.visible&&k.push(e,t,i,n,De.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ce===!0&&Ke.setGlobalState(N.clippingPlanes,n),r&&I.viewport(le.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Zt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(fe),pe=N.getClearAlpha(),pe<1&&N.setClearColor(16777215,.5),N.clear(),ke&&Je.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ce===!0&&Ke.setGlobalState(N.clippingPlanes,r),xt(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ct(e,t,n){t.isScene!==!0&&(t=Oe);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Ve.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Tt(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(Ce===!0&&(we===!0||e!==ce)){let t=e===ce&&r.id===se;Ke.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Ct(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(I.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==se&&(se=r.id,C=!0),v.needsLights){let e=Et(j.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ce!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(F,`projectionMatrix`,e.projectionMatrix),T.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(F,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&T.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Fe),y.state.spotShadowMap.length>0&&T.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Fe),y.state.pointShadowMap.length>0&&T.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Fe)),i.isSkinnedMesh){T.setOptional(F,i,`bindMatrix`),T.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(F,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(T.setOptional(F,i,`batchingTexture`),T.setValue(F,`batchingTexture`,i._matricesTexture,Fe),T.setOptional(F,i,`batchingIdTexture`),T.setValue(F,`batchingIdTexture`,i._indirectTexture,Fe),T.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(F,`batchingColorTexture`,i._colorsTexture,Fe));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Xe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=ad()),C){if(T.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Ot(E,w),a&&r.fog===!0&&He.refreshFogUniforms(E,a),He.refreshMaterialUniforms(E,r,ge,he,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Rl.upload(F,wt(v),E,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rl.upload(F,wt(v),E,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(F,`center`,i.center),T.setValue(F,`modelViewMatrix`,i.modelViewMatrix),T.setValue(F,`normalMatrix`,i.normalMatrix),T.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,x),rt.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let At=F.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){P=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,I.viewport(le),I.scissor(ue),I.setScissorTest(de),se=-1;return}else if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=At),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(le),I.scissor(ue),I.setScissorTest(de),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s),!Ne.textureFormatReadable(c)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ne.textureTypeReadable(l)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s),!Ne.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ne.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,d),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,et.convert(l),et.convert(u),0);let f=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,f);let p=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tt(F,p,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,d),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.deleteBuffer(d),F.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()};let B=F.createFramebuffer(),jt=F.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,B),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,jt);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ae=0,oe=0,P=null,I.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}},sd=class{update;render;frameId=0;lastTime=0;running=!1;constructor(e,t){this.update=e,this.render=t}start(){this.running||(this.running=!0,this.lastTime=performance.now(),this.frameId=requestAnimationFrame(this.tick))}stop(){this.running=!1,cancelAnimationFrame(this.frameId)}tick=e=>{if(!this.running)return;let t=Math.min((e-this.lastTime)/1e3,.05);this.lastTime=e,this.update(t,e/1e3),this.render(),this.frameId=requestAnimationFrame(this.tick)}};function cd(e){let t=new od({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`});return t.outputColorSpace=ze,t.toneMapping=4,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=1,t}var ld={skin:`#C99068`,shirt:`#EE3D66`,pants:`#2D2852`,hat:`cap`,hatColor:`#160F2B`,shades:!0},ud=(e,t,n,r,i)=>({who:e,text:t,bm:n,en:r,dialect:!0,learn:i}),dd=(e,t,n)=>({who:e,text:t,en:n}),fd={korang:{word:`korang`,bm:`kamu semua`,en:`you (plural)`,note:`Johor (kau orang)`},diorang:{word:`diorang`,bm:`mereka`,en:`they`,note:`Johor (dia orang)`},mende:{word:`mende`,bm:`benda / apa`,en:`thing / what`,note:`Johor`},ngape:{word:`ngape`,bm:`kenapa`,en:`why`,note:`Johor`},wak:{word:`Wak`,bm:`panggilan pak cik atau mak cik yang lebih tua`,en:`respectful title for an older uncle or aunt`,note:`Jawa (Uwak)`},monggo:{word:`monggo`,bm:`silakan / jemput`,en:`please, go ahead`,note:`Jawa`},maturnuwun:{word:`matur nuwun`,bm:`terima kasih`,en:`thank you`,note:`Jawa`}},pd=[{id:`laksa`,cat:`Makanan`,title:`Laksa Johor`,color:`#25C773`,glyph:`🍝`,bm:`Laksa berkuah ikan, santan dan kerisik, dimakan dengan spageti, ulam dan sambal belacan. Menurut cerita, Sultan Abu Bakar suka spageti selepas melawat Eropah, jadi laksa Johor pun guna spageti.`,en:`A laksa of fish, coconut milk and toasted coconut, eaten with spaghetti, fresh herbs and sambal belacan. The story goes that Sultan Abu Bakar loved spaghetti after visiting Europe, so Johor laksa uses it.`},{id:`loghat`,cat:`Loghat`,title:`Bahasa Johor-Riau`,color:`#18B5C6`,glyph:`💬`,bm:`Bahasa Melayu baku yang dipelajari di sekolah berasaskan loghat Johor-Riau. Orang Johor sebut hujung "a" macam "e" ("ape", "mane") dan guna "korang", "diorang", "mende" dan "ngape".`,en:`Standard Malay taught in school is based on the Johor-Riau dialect. Johoreans say a final "a" like "e" ("ape", "mane") and use "korang" (you all), "diorang" (they), "mende" (what) and "ngape" (why).`},{id:`teluk`,cat:`Pakaian / Kraf`,title:`Baju Teluk Belanga`,color:`#E6233F`,glyph:`👘`,bm:`Baju kurung tanpa kolar. Lehernya dikemas dengan jahitan halus yang dipanggil "tulang belut". Namanya dari Teluk Belanga di Singapura, tempat pemerintah Johor bersemayam sebelum berpindah ke Johor Bahru.`,en:`A collarless baju kurung. The neckline is finished with fine "tulang belut" (eel-bone) stitching. It is named after Teluk Belanga in Singapore, where Johor's rulers lived before moving to Johor Bahru.`},{id:`zapin`,cat:`Seni / Permainan`,title:`Tarian Zapin`,color:`#FFB224`,glyph:`🪘`,bm:`Tarian yang dibawa pedagang Arab, kemudian menjadi tarian Melayu. Diiringi gambus dan marwas, dibuka dengan petikan gambus (taksim). Johor terkenal sebagai rumah zapin.`,en:`A dance brought by Arab traders that became a Malay dance. Played on the gambus lute and marwas drums, it opens with a gambus solo (taksim). Johor is known as the home of zapin.`},{id:`rumahlimas`,cat:`Seni Bina`,title:`Rumah Limas Johor`,color:`#9257F2`,glyph:`🏠`,bm:`Rumah kayu bertiang dengan bumbung limas: empat sisi bertemu di puncak. Hujung atapnya dihias papan ukir yang dipanggil "lebah bergantung".`,en:`A wooden house on posts with a limas roof: four sides meeting at the top. Its eaves are trimmed with carved boards called "lebah bergantung" (hanging bees).`},{id:`kudakepang`,cat:`Perayaan / Adat`,title:`Kuda Kepang`,color:`#EE3D66`,glyph:`🐎`,bm:`Tarian rakyat yang dibawa masyarakat Jawa ke Johor. Penari "menunggang" kuda daripada buluh yang dianyam (kepang = anyam), diiringi gendang, gong dan angklung, biasanya di majlis kahwin dan keramaian.`,en:`A folk dance brought to Johor by the Javanese community. Dancers "ride" horses of woven bamboo (kepang = plaited), with drums, gongs and angklung, usually at weddings and festivals.`}],md=[{id:`dikir`,title:`Dikir Barat`,from:`Kelantan`,glyph:`👏`},{id:`ngajat`,title:`Tarian Ngajat`,from:`Sarawak`,glyph:`🪶`},{id:`branyo`,title:`Tarian Branyo`,from:`Melaka`,glyph:`💃`}],hd=[dd(`narrator`,`Muar, Johor. Bandar Diraja di tepi Sungai Muar. Bau mee bandung dan otak-otak di mana-mana.`,`Muar, Johor. A royal town on the Muar River. The smell of mee bandung and otak-otak everywhere.`),ud(`dila`,`Assalamualaikum! Awak cucu Tok Ali ke? Saye Dila.`,`Assalamualaikum! Kamu cucu Tok Ali ke? Saya Dila.`,`Assalamualaikum! Are you Tok Ali's grandkid? I'm Dila.`),dd(`dila`,`Wak Karto, kawan lama Atuk awak, tunggu di Kampung Parit Jawa sebelah barat. Jom!`,`Wak Karto, your Atuk's old friend, is waiting in Kampung Parit Jawa to the west. Come on!`)],gd=[dd(`long`,`Aku dah makan laksa Johor tiga mangkuk! Jawapan teka-teki Johor mesti... SPAGETI!`,`I have eaten three bowls of Johor laksa! The Johor answer must be... SPAGHETTI!`),dd(`narrator`,`*Ting!* Mesej suara daripada Atuk: "Kenyang, Long? Tapi salah."`,`*Ding!* Voice note from Atuk: "Full, Long? But wrong."`),dd(`long`,`Takpe! Aku pergi Singapura, cari jawapan kat sana!`,`Never mind! I will go to Singapore and find the answer there!`),dd(`narrator`,`*Ting!* "Long... Singapura bukan negeri dalam Malaysia."`,`*Ding!* "Long... Singapore is not a state of Malaysia."`),ud(`dila`,`Sepupu awak ni memang macam tu ke?`,`Sepupu kamu ni memang macam tu ke?`,`Is your cousin always like this?`)],_d=[ud(`wak`,`Monggo, monggo! Masuk, cucu Ali. Panggil saja Wak.`,`Jemput, jemput! Masuk, cucu Ali. Panggil saja Pak Cik.`,`Welcome, welcome! Come in, Ali's grandchild. Just call me Wak.`,[`monggo`,`wak`]),dd(`wak`,`Datuk nenek Wak datang dari Tanah Jawa dulu. Mereka bawa kuda kepang, nasi ambeng, macam-macam. Sekarang semua tu jadi budaya Johor.`,`My grandparents came from Java long ago. They brought kuda kepang, nasi ambeng and more. Now it is all part of Johor.`),dd(`wak`,`Rumah Wak ni Rumah Limas Johor. Tengok bumbung: empat sisi bertemu di puncak, macam limas.`,`My house is a Johor limas house. Look at the roof: four sides meeting at the top, like a pyramid.`),dd(`wak`,`Johor ni macam laksa Johor: ada ikan, ada santan, ada... spageti! Lain-lain asal, tapi sedap bila bercampur.`,`Johor is like Johor laksa: fish, coconut milk and... spaghetti! Different origins, but delicious together.`),dd(`wak`,`Pergi belajar cakap Johor dengan Mak Andak, anyam kuda kepang dengan Mas Joko, menari zapin dengan Cikgu Hamid dan cuba baju Teluk Belanga di kedai Mak Engku. Lepas tu, kita masak laksa!`,`Go learn Johor speech with Mak Andak, weave a kuda kepang with Mas Joko, dance zapin with Cikgu Hamid and try a Teluk Belanga at Mak Engku's shop. Then we cook laksa!`)],vd=[dd(`wak`,`Orang Jawa masak laksa Johor? Boleh! Ini Johor, semua orang kongsi resipi.`,`A Javanese man cooking Johor laksa? Of course! This is Johor, everyone shares recipes.`)],yd=[ud(`wak`,`Matur nuwun, cucu! Sedap tenan!`,`Terima kasih, cucu! Sedap betul!`,`Thank you, grandchild! Really delicious!`,[`maturnuwun`])],bd=[ud(`andak`,`Mari, mari! Mee bandung Muar paling sedap. Sambil makan, Mak Andak ajar korang cakap Johor.`,`Mari, mari! Mee bandung Muar paling sedap. Sambil makan, Mak Andak ajar kamu semua cakap Johor.`,`Come, come! The best Muar mee bandung. While you eat, I will teach you Johor speech.`,[`korang`])],xd=[ud(`andak`,`Pandai! Dah macam budak Muar dah awak ni.`,`Pandai! Dah macam budak Muar dah kamu ni.`,`Clever! You sound like a Muar kid already.`)],Sd=[dd(`joko`,`Ini kuda kepang. "Kepang" maksudnya anyam. Badan kuda dibuat daripada buluh yang dianyam.`,`This is a kuda kepang. "Kepang" means plaited. The horse is made of woven bamboo.`),dd(`joko`,`Malam ni ada persembahan, tapi satu kuda belum siap. Tolong Mas anyam coraknya!`,`There is a show tonight, but one horse is not finished. Help me weave its pattern!`)],Cd=[dd(`joko`,`Kuda kamu dah siap! Malam ni kami menari, diiringi gendang, gong dan angklung.`,`Your horse is ready! Tonight we dance to drums, gongs and angklung.`)],wd=[dd(`hamid`,`Selamat datang ke Tanjung Emas! Zapin dibawa pedagang Arab, kemudian jadi tarian Melayu. Johor terkenal sebagai rumah zapin.`,`Welcome to Tanjung Emas! Zapin came with Arab traders, then became a Malay dance. Johor is known as the home of zapin.`),dd(`hamid`,`Dengar marwas. Langkah ke depan, langkah ke belakang, ikut rentak!`,`Listen to the marwas drums. Step forward, step back, follow the beat!`)],Td=[dd(`hamid`,`Bagus! Langkah kamu kemas. Tahun depan masuk pertandingan zapin!`,`Great! Neat steps. Join the zapin competition next year!`)],Ed=[dd(`engku`,`Ini baju kurung Teluk Belanga. Tengok leher dia: tak ada kolar, cuma jahitan halus yang dipanggil "tulang belut".`,`This is a Teluk Belanga baju kurung. Look at the neck: no collar, just fine stitching called "tulang belut".`),dd(`engku`,`Namanya dari Teluk Belanga di Singapura, tempat pemerintah Johor bersemayam dulu, sebelum berpindah ke Johor Bahru.`,`It is named after Teluk Belanga in Singapore, where Johor's rulers lived before moving to Johor Bahru.`),ud(`dila`,`Cantik! Awak nampak macam nak pergi beraya.`,`Cantik! Kamu nampak macam nak pergi beraya.`,`Nice! You look like you are off to Hari Raya.`)],Dd=[dd(`ton`,`Otak-otak Muar! Isi ikan, santan dan rempah, dibalut daun kelapa, lepas tu dibakar atas bara.`,`Muar otak-otak! Fish, coconut milk and spices, wrapped in coconut leaf, then grilled over charcoal.`)],Od=[dd(`leman`,`Ini ladang nanas Pak Leman. Johor pengeluar nanas terbesar di Malaysia!`,`This is my pineapple farm. Johor grows more pineapples than any other state in Malaysia!`),dd(`leman`,`Tahu tak? Mahkota nanas boleh ditanam semula. Tunggu lebih setahun, dapat buah baru.`,`Did you know? A pineapple crown can be replanted. Wait over a year and you get a new fruit.`)],kd=[dd(`din`,`Gambus ni macam buah pir terbelah dua. Zapin selalu dibuka dengan petikan gambus seorang diri, namanya taksim.`,`This gambus looks like half a pear. Zapin always opens with a solo on the gambus, called the taksim.`)],Ad=[dd(`misteri`,`Eh! Saya... penjual nanas. Ya. Nanas. Bukan Atuk!`,`Oh! I am... a pineapple seller. Yes. Pineapples. Not Atuk!`),ud(`dila`,`Penjual nanas tapi tak de nanas pun. Pelik betul pakcik tu.`,`Penjual nanas tapi tak ada nanas pun. Pelik betul pakcik tu.`,`A pineapple seller with no pineapples. What a strange uncle.`)],jd=[dd(`atuk`,`*Mesej suara* Johor, tempat bahasa Melayu kita berakar. Bagus, cucu! Satu lagi kepingan geran.`,`*Voice note* Johor, where our Malay language has its roots. Well done! Another deed piece.`),ud(`dila`,`Matur nuwun! Eh, itu cakap Wak. Datang lagi, kite makan laksa!`,`Terima kasih! Eh, itu cakap Wak. Datang lagi, kita makan laksa!`,`Matur nuwun! Oops, that's Wak's word. Come again, we'll eat laksa!`,[`maturnuwun`])],Md={dila:{skin:`#C48459`,shirt:`#18B5C6`,pants:`#2D2852`,hat:`tudung`,hatColor:`#FFD24A`,height:.86},wak:{skin:`#9E6A48`,shirt:`#8A5A33`,pants:`#2D2852`,hat:`kopiah`,hatColor:`#ECE9FA`,height:.94},andak:{skin:`#B07A55`,shirt:`#F25AA2`,pants:`#3A3466`,hat:`tudung`,hatColor:`#9257F2`},joko:{skin:`#A86E48`,shirt:`#160F2B`,pants:`#E6233F`,hat:`none`},hamid:{skin:`#B07A55`,shirt:`#18B5C6`,pants:`#18B5C6`,hat:`songkok`,hatColor:`#160F2B`},din:{skin:`#9E6A48`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`kopiah`,hatColor:`#ECE9FA`},engku:{skin:`#C48459`,shirt:`#9257F2`,pants:`#3A3466`,hat:`tudung`,hatColor:`#FFD24A`},ton:{skin:`#B07A55`,shirt:`#25C773`,pants:`#3A3466`,hat:`tudung`,hatColor:`#FF7B22`},leman:{skin:`#8E5A3A`,shirt:`#FFB224`,pants:`#3A3466`,hat:`straw`,hatColor:`#E8C77A`},misteri:{skin:`#B07A55`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`,shades:!0}},Nd=(e,t,n)=>({if:{notFlags:[`wakStart`]},lines:[dd(e,t,n)]}),Pd={id:`johor`,name:`Johor`,tagline:`Darul Takzim`,region:`Selatan`,travel:`🚗 Memandu Kancil Atuk ke Muar, Johor...`,about:`Negeri paling selatan di Semenanjung, bersempadan dengan Singapura. Terkenal dengan zapin, kuda kepang, nanas dan laksa Johor. Bahasa Melayu baku berasaskan loghat Johor-Riau. Ibu negerinya Johor Bahru.`,aboutEn:`The southernmost state of the Peninsula, next to Singapore. Known for zapin, kuda kepang, pineapples and Johor laksa. Standard Malay is based on the Johor-Riau dialect. Its capital is Johor Bahru.`,funFact:`Tanjung Piai di Johor ialah hujung paling selatan tanah besar benua Asia.`,speakers:{dila:{name:`Dila`,color:`#18B5C6`,initial:`D`,role:`Kawan Johor`},wak:{name:`Wak Karto`,color:`#8A5A33`,initial:`W`,role:`Kawan Atuk`},andak:{name:`Mak Andak`,color:`#F25AA2`,initial:`A`,role:`Penjual Mee Bandung`},joko:{name:`Mas Joko`,color:`#E6233F`,initial:`J`,role:`Penari Kuda Kepang`},hamid:{name:`Cikgu Hamid`,color:`#18B5C6`,initial:`H`,role:`Guru Zapin`},din:{name:`Pak Din`,color:`#FFB224`,initial:`D`,role:`Pemain Gambus`},engku:{name:`Mak Engku`,color:`#9257F2`,initial:`E`,role:`Tukang Jahit`},ton:{name:`Kak Ton`,color:`#25C773`,initial:`T`,role:`Penjual Otak-Otak`},leman:{name:`Pak Leman`,color:`#FFB224`,initial:`L`,role:`Pekebun Nanas`}},kamus:fd,cards:pd,decoys:md,items:[{id:`meebandung`,title:`Mee Bandung Muar`,glyph:`🍜`,bm:`Mee berkuah pekat udang dan telur, kebanggaan Muar.`},{id:`kuda`,title:`Kuda Kepang Mini`,glyph:`🐎`,bm:`Kuda anyaman buluh yang kamu siapkan untuk Mas Joko.`},{id:`otak`,title:`Otak-Otak Muar`,glyph:`🍢`,bm:`Ikan berempah dibalut daun kelapa dan dibakar atas bara.`},{id:`nanas`,title:`Nanas Johor`,glyph:`🍍`,bm:`Hadiah Pak Leman dari ladang nanas.`},{id:`misteri`,title:`Pakcik Misteri`,glyph:`🕶️`,bm:`Enam negeri. Pakcik yang sama. Siapa sebenarnya dia?`},{id:`geran`,title:`Kepingan Geran (Johor)`,glyph:`🗺️`,bm:`Kepingan geran tanah Atuk dari Darul Takzim.`}],tasks:[{id:`loghat`,label:`Belajar cakap Johor dengan Mak Andak`,main:!0,npc:`andak`},{id:`kuda`,label:`Anyam kuda kepang dengan Mas Joko`,main:!0,npc:`joko`},{id:`zapin`,label:`Menari zapin dengan Cikgu Hamid`,main:!0,npc:`hamid`},{id:`teluk`,label:`Cuba baju Teluk Belanga di kedai Mak Engku`,main:!0,npc:`engku`},{id:`laksa`,label:`Masak laksa Johor dengan Wak Karto`,main:!0,npc:`wak`},{id:`otak`,label:`Bakar otak-otak dengan Kak Ton`,main:!1,npc:`ton`},{id:`nanas`,label:`Lawat ladang nanas Pak Leman`,main:!1,npc:`leman`},{id:`riddle`,label:`Jawab teka-teki Atuk`,main:!0}],riddle:{pantun:[`Pergi ke Muar menaiki perahu,`,`Singgah sebentar di Tanjung Emas;`,`Gambus dipetik, marwas dipalu,`,`Tarian apa langkahnya pantas?`],en:`Going to Muar by boat, / Stopping a while at Tanjung Emas; / The gambus is plucked, the marwas is drummed, / Which dance has such quick steps?`,answer:`zapin`,hint:`Baca pantun sekali lagi: tarian apa yang diiringi gambus dan marwas?`,requires:[`laksa`],rewardItem:`geran`},start:{flag:`wakStart`,hint:`Jumpa Wak Karto di Kampung Parit Jawa`,npc:`wak`},arrive:hd,ending:jd,buddy:{id:`dila`,speaker:`dila`,at:[1.6,15.5],look:Md.dila,rules:[]},npcs:[{id:`wak`,speaker:`wak`,at:[-21,5.4],look:Md.wak,rules:[{if:{notFlags:[`wakStart`]},lines:_d,then:[{do:`flag`,id:`wakStart`},{do:`card`,id:`rumahlimas`}]},{if:{tasks:[`loghat`,`kuda`,`zapin`,`teluk`],notTasks:[`laksa`]},lines:vd,then:[{do:`minigame`,winLines:yd,game:{kind:`sequence`,title:`Masak Laksa Johor`,winText:`Kuah pekat, spageti dan ulam segar. Laksa Johor siap!`,intro:`Susun langkah memasak laksa Johor ikut turutan.`,steps:[`Rebus ikan dan buang tulangnya`,`Kisar isi ikan bersama bawang, serai dan lengkuas`,`Tumis rempah kari sampai naik bau`,`Masukkan ikan kisar, santan dan kerisik, masak sampai pekat`,`Rebus spageti dan toskan`,`Hidang dengan ulam, sambal belacan dan limau kasturi`]},win:[{do:`task`,id:`laksa`},{do:`card`,id:`laksa`},{do:`journal`,tab:`riddle`}]}]},{if:{tasks:[`laksa`]},lines:[dd(`wak`,`Teka-teki Ali jangan lupa! Ingat apa yang kamu nampak di Tanjung Emas.`,`Don't forget Ali's riddle! Remember what you saw at Tanjung Emas.`)]},{lines:[dd(`wak`,`Belum siap lagi? Mak Andak, Mas Joko, Cikgu Hamid dan Mak Engku dulu.`,`Not done yet? Mak Andak, Mas Joko, Cikgu Hamid and Mak Engku first.`)]}]},{id:`andak`,speaker:`andak`,at:[6.2,2.4],face:-.8,look:Md.andak,rules:[Nd(`andak`,`Wak Karto cari kamu tadi. Rumah dia di Kampung Parit Jawa, sebelah barat.`,`Wak Karto was looking for you. His house is in Kampung Parit Jawa, to the west.`),{if:{notTasks:[`loghat`]},lines:bd,then:[{do:`minigame`,winLines:xd,game:{kind:`dialect`,title:`Cakap Johor`,speakerLabel:`Mak Andak berkata:`,intro:`Mak Andak cakap loghat Johor. Pilih maksud yang betul.`,rounds:[{line:ud(`andak`,`Korang nak makan ape? Mee bandung ke mee rebus?`,`Kamu semua nak makan apa? Mee bandung atau mee rebus?`,`What do you all want to eat? Mee bandung or mee rebus?`,[`korang`]),question:`Apa maksud "korang"?`,options:[`kami`,`kamu semua`,`mereka`],answer:1,why:`"Korang" = kau orang = kamu semua. "Kitorang" pula = kami.`},{line:ud(`andak`,`Diorang tu datang dari KL semata-mata nak makan mee bandung.`,`Mereka tu datang dari KL semata-mata nak makan mee bandung.`,`They came all the way from KL just for mee bandung.`,[`diorang`]),question:`Siapa "diorang"?`,options:[`mereka`,`kita`,`saya`],answer:0,why:`"Diorang" = dia orang = mereka.`},{line:ud(`andak`,`Mende tu dalam beg awak? Buku Atuk?`,`Benda apa tu dalam beg kamu? Buku Atuk?`,`What's that in your bag? Atuk's journal?`,[`mende`]),question:`Apa maksud "mende"?`,options:[`benda / apa`,`mana`,`bila`],answer:0,why:`"Mende" = benda, atau apa.`},{line:ud(`andak`,`Ngape muke awak merah? Pedas sangat ke?`,`Kenapa muka kamu merah? Pedas sangat ke?`,`Why is your face red? Too spicy?`,[`ngape`]),question:`"Ngape" bermaksud...`,options:[`bila`,`kenapa`,`bagaimana`],answer:1,why:`"Ngape" = kenapa. Perasan tak? "Muke" = muka: orang Johor sebut hujung "a" macam "e".`},{line:dd(`andak`,`Orang kata cakap Johor bunyi macam bahasa buku teks. Tau tak kenape?`,`People say Johor speech sounds like a textbook. Know why?`),question:`Kenapa loghat Johor dekat dengan Bahasa Melayu baku?`,options:[`Sebab orang Johor suka membaca`,`Bahasa Melayu baku berasaskan loghat Johor-Riau`,`Sebab Johor dekat dengan Singapura`],answer:1,why:`Bahasa Melayu baku yang kita belajar di sekolah berasaskan loghat Johor-Riau.`}]},win:[{do:`task`,id:`loghat`},{do:`card`,id:`loghat`},{do:`item`,id:`meebandung`}]}]},{lines:xd}]},{id:`joko`,speaker:`joko`,at:[-12.6,10.6],look:Md.joko,rules:[Nd(`joko`,`Kuda kepang ni untuk malam nanti. Jumpa Wak Karto dulu, dia datuk Mas!`,`These horses are for tonight. See Wak Karto first, he's my grandfather!`),{if:{notTasks:[`kuda`]},lines:Sd,then:[{do:`minigame`,winLines:Cd,game:{kind:`pattern`,title:`Anyam Kuda Kepang`,winText:`Anyaman kelarai kamu kemas. Kuda kepang sedia untuk menari!`,intro:`Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Anyam corak kelarai pada badan kuda!`,motif:`Kelarai`,boardLabel:`Anyam di sini`,note:`Kuda kepang dianyam daripada bilah buluh, bilah demi bilah. Corak kelarai selalunya simetri, kiri sama dengan kanan.`,target:[`#.....#`,`.#...#.`,`..#.#..`,`#..#..#`,`.#...#.`,`..#.#..`,`...#...`]},win:[{do:`task`,id:`kuda`},{do:`card`,id:`kudakepang`},{do:`item`,id:`kuda`}]}]},{lines:Cd}]},{id:`hamid`,speaker:`hamid`,at:[21,14.8],look:Md.hamid,rules:[Nd(`hamid`,`Pentas zapin ni dibuka petang nanti. Pergi jumpa Wak Karto dulu.`,`The zapin stage opens this afternoon. Go and see Wak Karto first.`),{if:{notTasks:[`zapin`]},lines:wd,then:[{do:`minigame`,winLines:Td,game:{kind:`rhythm`,title:`Tarian Zapin`,intro:`Tekan MAJU bila bulatan biru sampai ke garis, UNDUR bila bulatan kuning sampai. Ikut rentak marwas!`,bpm:100,keys:[`MAJU`,`UNDUR`],pass:.65,dancer:`zapin`,pattern:`L.L.P...L.L.P...L...L...P.P.L...L.L.P...L.P.L.P...P...L.L.P...L...P...`},win:[{do:`task`,id:`zapin`},{do:`card`,id:`zapin`}]}]},{lines:Td}]},{id:`din`,speaker:`din`,at:[24.6,14],look:Md.din,rules:[{lines:kd}]},{id:`engku`,speaker:`engku`,at:[-5,.6],look:Md.engku,rules:[Nd(`engku`,`Kedai jahit Mak Engku buka. Tapi jumpa Wak Karto dulu, nak.`,`My tailor shop is open. But see Wak Karto first, dear.`),{if:{notTasks:[`teluk`]},lines:Ed,then:[{do:`task`,id:`teluk`},{do:`card`,id:`teluk`}]},{lines:[dd(`engku`,`Raya nanti datang tempah baju, Mak Engku jahitkan.`,`Come and order clothes for Raya, I will sew them.`)]}]},{id:`ton`,speaker:`ton`,at:[11.2,1.6],face:-.6,look:Md.ton,rules:[{if:{notTasks:[`otak`]},lines:Dd,then:[{do:`minigame`,winLines:[dd(`ton`,`Wangi! Bawa balik untuk Atuk kamu.`,`Smells great! Take some home for your Atuk.`)],game:{kind:`timing`,title:`Bakar Otak-Otak Muar`,intro:`Pilih 3 bahan yang betul, kemudian angkat otak-otak bila penanda dalam zon hijau.`,ingredients:[{name:`Ikan tenggiri`,ok:!0},{name:`Santan`,ok:!0},{name:`Cili kering & rempah`,ok:!0},{name:`Ayam`,ok:!1},{name:`Tepung gandum`,ok:!1}],pick:3,reps:5,verb:`ANGKAT`,product:`otak-otak`,cook:`Kak Ton`,mixLabel:`BALUT DALAM DAUN ▸`,style:`grill`,winText:`Lima batang otak-otak wangi, tak hangus langsung! Kak Ton puji kamu.`,loseText:`Otak-otak hangus! Angkat bila penanda betul-betul dalam zon hijau.`},win:[{do:`task`,id:`otak`},{do:`item`,id:`otak`}]}]},{lines:[dd(`ton`,`Otak-otak Muar, sekali rasa mesti datang lagi!`,`Muar otak-otak, one taste and you will be back!`)]}]},{id:`leman`,speaker:`leman`,at:[24.6,4.8],face:.6,look:Md.leman,rules:[{if:{notTasks:[`nanas`]},lines:Od,then:[{do:`task`,id:`nanas`},{do:`item`,id:`nanas`}]},{lines:[dd(`leman`,`Nanas Johor manis macam orang Johor!`,`Johor pineapples are sweet, like Johoreans!`)]}]},{id:`misteri`,speaker:`misteri`,at:[-31.5,16.5],face:.6,look:Md.misteri,secret:!0,rules:[{if:{notFlags:[`misteri`]},lines:Ad,then:[{do:`flag`,id:`misteri`},{do:`item`,id:`misteri`}]},{lines:[dd(`misteri`,`Nanas! Nanas manis! ... Esok baru ada.`,`Pineapples! Sweet pineapples! ... Tomorrow, that is.`)]}]}],triggers:[{id:`long`,at:[0,9],radius:3.5,if:{notFlags:[`longSeen`]},lines:gd,then:[{do:`flag`,id:`longSeen`}],actor:{look:ld,at:[3.5,11]}}],world:{half:[34,20],ground:`#7EC255`,sand:`#C9A06A`,seaZ:-12,water:[`#7FA89A`,`#3E6670`],walkways:[],spawn:[0,16],sky:[`#9AD6F2`,`#FFE8C4`],paths:[[[0,16],[0,6]],[[0,6],[-24,6]],[[0,6],[25,6]],[[-12.6,6],[-12.6,10]],[[21,6],[21,8.6]],[[-5,6],[-5,1]],[[-21,6],[-21,4.4]],[[0,6],[0,-11]]],props:[{kind:`car`,at:[-2.4,17],rot:.3},{kind:`sign`,at:[3.6,10],label:`Muar, Johor`},{kind:`rumahLimas`,at:[-24,-1]},{kind:`rumahLimas`,at:[-30.4,9.6],color:`#B9773F`},{kind:`kudaKepang`,at:[-14,13.8]},{kind:`gong`,at:[-9.4,13.2]},{kind:`bamboo`,at:[-33,-6]},{kind:`bamboo`,at:[-17,-5.5]},{kind:`bamboo`,at:[-34,13]},{kind:`bush`,at:[-28.5,4.4],label:`flowering`},{kind:`bush`,at:[-19,1.5]},{kind:`shophouse`,at:[-10.5,-3.6],color:`#F7C89C`,label:`Kopi Tiam`},{kind:`shophouse`,at:[-5,-3.6],color:`#B9C8F2`,label:`Kedai Jahit Mak Engku`},{kind:`stall`,at:[4,1.6],color:`#FF7B22`,label:`Mee Bandung`},{kind:`grill`,at:[9,1.6]},{kind:`umbrella`,at:[14.2,4.4],color:`#25C773`},{kind:`masjidJohor`,at:[14.5,-7.2]},{kind:`wakaf`,at:[21,11]},{kind:`bunting`,at:[21,16.6]},{kind:`nanas`,at:[28,-.2]},{kind:`crate`,at:[23.2,3.4]},{kind:`crate`,at:[22.4,2.4]},{kind:`jetty`,at:[0,-11.4],scale:.5},{kind:`boat`,at:[-5,-17],rot:.05,scale:1.3,color:`#18B5C6`,label:`Bot Sungai Muar`},{kind:`boat`,at:[9,-19],rot:-.2,color:`#E6233F`},{kind:`forestBank`,at:[0,-40]},{kind:`palm`,at:[-8,-10.6]},{kind:`palm`,at:[4,-10.8]},{kind:`palm`,at:[27,-9.5]},{kind:`palm`,at:[31,14]},{kind:`palm`,at:[-24,17.5]},{kind:`tree`,at:[8,15],scale:1.4},{kind:`tree`,at:[-8,15],scale:1.3},{kind:`tree`,at:[-33,3],scale:1.2},{kind:`tree`,at:[32,8],scale:1.2},{kind:`lamp`,at:[-4,8.4]},{kind:`lamp`,at:[4,8.4]},{kind:`lamp`,at:[-17,8.2]},{kind:`lamp`,at:[16,8.2]}]}},Fd=(e,t,n,r,i)=>({who:e,text:t,bm:n,en:r,dialect:!0,learn:i}),Id=(e,t,n)=>({who:e,text:t,en:n}),Ld={ambo:{word:`ambo`,bm:`saya`,en:`I / me`},demo:{word:`demo`,bm:`kamu`,en:`you`},gapo:{word:`gapo`,bm:`apa`,en:`what`},guano:{word:`guano`,bm:`bagaimana / macam mana`,en:`how`},mano:{word:`mano`,bm:`mana`,en:`where`,note:`Bunyi -a jadi -o`},bakpo:{word:`bakpo`,bm:`kenapa`,en:`why`},sokmo:{word:`sokmo`,bm:`selalu`,en:`always`},loni:{word:`loni`,bm:`sekarang`,en:`now`},kecek:{word:`kecek`,bm:`cakap`,en:`talk`},ore:{word:`ore`,bm:`orang`,en:`person / people`},make:{word:`make`,bm:`makan`,en:`eat`,note:`Bunyi -an jadi -e`},kelik:{word:`kelik`,bm:`balik / pulang`,en:`go home / return`},maghi:{word:`maghi`,bm:`mari`,en:`come`,note:`Bunyi r jadi gh`},molek:{word:`molek`,bm:`elok, cantik`,en:`nice, pretty`},kito:{word:`kito`,bm:`kita`,en:`we / us`,note:`Bunyi -a jadi -o`},kelate:{word:`Kelate`,bm:`Kelantan`,en:`Kelantan`,note:`Bunyi -an jadi -e`}},Rd=[{id:`nasikerabu`,cat:`Makanan`,title:`Nasi Kerabu`,color:`#3D93F0`,glyph:`💙`,bm:`Nasi berwarna biru daripada bunga telang, dimakan dengan ulam-ulaman, kerisik, sambal, ikan goreng dan keropok. Hidangan terkenal Kelantan.`,en:`Rice coloured blue with butterfly-pea flowers, eaten with fresh herbs, toasted coconut, sambal, fried fish and crackers.`},{id:`loghat`,cat:`Loghat`,title:`Loghat Kelate`,color:`#18B5C6`,glyph:`💬`,bm:`Dalam loghat Kelantan, bunyi -a jadi -o (mana → mano), -an jadi -e (makan → make) dan r jadi gh (mari → maghi). "Ambo" = saya, "demo" = kamu.`,en:`In Kelantanese, -a becomes -o (mana → mano), -an becomes -e (makan → make) and r becomes gh (mari → maghi). "Ambo" = I, "demo" = you.`},{id:`wau`,cat:`Pakaian / Kraf`,title:`Wau Bulan`,color:`#FFB224`,glyph:`🪁`,bm:`Wau tradisional Kelantan, ekornya berbentuk bulan sabit. Rangka buluh dihias kertas berwarna bermotif bunga. Busur di kepalanya berdengung bila terbang.`,en:`The traditional Kelantan kite with a crescent-moon tail. A bamboo frame is decorated with coloured paper; the bow on its head hums in the wind.`},{id:`dikir`,cat:`Seni / Permainan`,title:`Dikir Barat`,color:`#EE3D66`,glyph:`🥁`,bm:`Persembahan nyanyian berkumpulan dari Kelantan. Tok juara dan tukang karut menyanyi, awok-awok menepuk tangan dan melenggok mengikut rentak.`,en:`A group singing performance from Kelantan. The lead singers sing while the chorus (awok-awok) clap and sway to the beat.`},{id:`istana`,cat:`Seni Bina`,title:`Istana Jahar`,color:`#9257F2`,glyph:`🏯`,bm:`Istana kayu berukir halus di Kota Bharu dari abad ke-19. Kini menjadi muzium adat istiadat diraja Kelantan.`,en:`A finely carved 19th-century wooden palace in Kota Bharu, now a museum of Kelantan royal customs.`},{id:`pasar`,cat:`Perayaan / Adat`,title:`Pasar Siti Khadijah`,color:`#F25AA2`,glyph:`🧺`,bm:`Pasar terkenal di Kota Bharu. Kebanyakan peniaganya wanita. Namanya sempena Siti Khadijah, isteri Nabi Muhammad yang juga seorang peniaga.`,en:`Kota Bharu's famous market, where most traders are women. It is named after Siti Khadijah, the Prophet's wife, who was a merchant.`}],zd=[{id:`kenyalang`,title:`Burung Kenyalang`,from:`Sarawak`,glyph:`🐦`},{id:`layangplastik`,title:`Layang-layang plastik`,from:`kedai RM2`,glyph:`🛍️`},{id:`kapalkertas`,title:`Kapal terbang kertas`,from:`Sepupu Long`,glyph:`✈️`}],Bd=[Id(`narrator`,`Kota Bharu, Kelantan. Bau nasi kerabu dan bunyi rebana di mana-mana.`,`Kota Bharu, Kelantan. The smell of nasi kerabu and the sound of drums everywhere.`),Fd(`mek`,`Demo ni cucu Tok Ali ko? Ambo Mek Ros!`,`Kamu ni cucu Tok Ali ke? Saya Mek Ros!`,`Are you Tok Ali's grandkid? I'm Mek Ros!`,[`demo`,`ambo`]),Fd(`mek`,`Esok ado Pesta Wau, tapi wau ambo koyak! Guano ni?`,`Esok ada Pesta Wau, tapi wau saya koyak! Macam mana ni?`,`Tomorrow is the Kite Festival, but my kite is torn! What do I do?`,[`guano`]),Id(`mek`,`Jom jumpa Pak Su Wau di kampung sebelah barat. Dialah tukang wau paling hebat!`,`Let's see Pak Su Wau in the village to the west. He's the best kite maker!`)],Vd=[Id(`long`,`Aku dah siasat! Jawapan Kelantan ialah... NASI KERABU! Sebab nasi dia biru macam langit!`,`I investigated! The Kelantan answer is... NASI KERABU! Because the rice is blue like the sky!`),Id(`narrator`,`*Ting!* Mesej suara daripada Atuk: "Hampir, Long. Tapi salah."`,`*Ding!* Voice note from Atuk: "Close, Long. But wrong."`),Id(`long`,`HAMPIR?! Maknanya aku makin pandai! Aku gi Pahang!`,`CLOSE?! So I am getting smarter! Off to Pahang!`),Fd(`mek`,`Sepupu demo tu kecek laju sungguh.`,`Sepupu kamu tu cakap laju sungguh.`,`Your cousin talks really fast.`,[`kecek`])],Hd=[Fd(`paksu`,`Maghi, maghi! Wau Mek koyak? Ambo boleh baiki.`,`Mari, mari! Wau Mek koyak? Saya boleh baiki.`,`Come, come! Mek's kite is torn? I can fix it.`,[`maghi`]),Id(`paksu`,`Ini wau bulan. Ekornya macam bulan sabit, sebab tu namanya wau bulan.`,`This is a wau bulan. Its tail is like a crescent moon, hence the name.`),Id(`paksu`,`Ambo perlukan kertas warna dari Pasar Siti Khadijah. Lepas tu kita hias wau sama-sama.`,`I need coloured paper from Pasar Siti Khadijah. Then we decorate the kite together.`),Id(`mek`,`Kita pun kena siapkan bekal nasi kerabu dengan Mak Esah, dan berlatih dikir barat untuk pesta!`,`We also need nasi kerabu for the festival from Mak Esah, and to practise dikir barat!`)],Ud=[Fd(`paksu`,`Molek sungguh! Wau ni mesti terbang tinggi.`,`Cantik sungguh! Wau ini mesti terbang tinggi.`,`Beautiful! This kite will fly high.`,[`molek`])],Wd=[Id(`moksom`,`Di Pasar Siti Khadijah, kebanyakan peniaganya wanita, macam ambo. Nama pasar ni sempena Siti Khadijah, isteri Nabi, seorang peniaga.`,`Most traders in Pasar Siti Khadijah are women, like me. It is named after Siti Khadijah, the Prophet's wife, a merchant.`),Id(`mek`,`Mok Som cakap loghat pekat. Cuba faham!`,`Mok Som speaks thick dialect. Try to understand!`)],Gd=[Fd(`moksom`,`Pandai demo kecek Kelate! Ambik kertas ni, ambo bagi murah.`,`Pandai kamu cakap Kelantan! Ambil kertas ni, saya bagi murah.`,`You speak Kelantanese well! Take this paper, cheap for you.`,[`kelate`])],Kd=[Fd(`esah`,`Pesta keno ado bekal! Maghi kito masak nasi kerabu.`,`Pesta kena ada bekal! Mari kita masak nasi kerabu.`,`A festival needs food! Let's cook nasi kerabu.`,[`kito`]),Id(`esah`,`Nasi kerabu jadi biru sebab dimasak dengan air bunga telang. Makan dengan ulam, kerisik, ikan goreng dan keropok.`,`Nasi kerabu turns blue because it is cooked with butterfly-pea water. Eat it with herbs, kerisik, fried fish and crackers.`)],qd=[Id(`esah`,`Biru macam langit! Bekal pesta dah siap.`,`Blue as the sky! The festival food is ready.`)],Jd=[Id(`juara`,`Ini kumpulan dikir barat kami. Tok juara menyanyi, tukang karut berpantun, awok-awok menepuk dan melenggok.`,`This is our dikir barat group. The lead sings, the karut improvises verses, and the chorus claps and sways.`),Id(`juara`,`Ikut rentak rebana: biru untuk TEPUK, kuning untuk LENGGOK!`,`Follow the drum: blue to CLAP, yellow to SWAY!`)],Yd=[Fd(`juara`,`Molek! Demo boleh jadi awok-awok kami!`,`Cantik! Kamu boleh jadi ahli korus kami!`,`Lovely! You can join our chorus!`)],Xd=[Id(`narrator`,`Pantai Cahaya Bulan. Pesta Wau bermula! Langit penuh wau warna-warni.`,`Pantai Cahaya Bulan. The Kite Festival begins! The sky is full of colourful kites.`),Id(`tokwan`,`Wau dinaikkan bila angin laut kuat. Tarik tali bila angin kencang, longgarkan bila angin lemah.`,`Raise the kite when the sea wind is strong. Pull when it gusts, let go when it drops.`),Id(`mek`,`Busur di kepala wau berbunyi "ngung-ngung" bila terbang tinggi. Jom!`,`The bow on the kite hums "ngung-ngung" when it flies high. Go!`)],Zd=[Id(`tokwan`,`Wau Mek Ros paling tinggi! Juara Pesta Wau tahun ni!`,`Mek Ros's kite flew highest! This year's Kite Festival champion!`),Id(`mek`,`Tok Ali pesan: jawapan teka-teki Kelantan terbang di langit. Buka Buku Atuk!`,`Tok Ali said the Kelantan answer flies in the sky. Open Atuk's journal!`)],Qd=[Id(`nor`,`Ini Istana Jahar, istana kayu dari abad ke-19. Kini ia muzium adat istiadat diraja Kelantan.`,`This is Istana Jahar, a 19th-century wooden palace. Today it is a museum of Kelantan royal customs.`),Id(`nor`,`Lihat ukiran kayunya: halus dan berlapis-lapis. Tukang ukir Kelantan memang terkenal.`,`Look at the wood carving: fine and layered. Kelantan carvers are famous.`)],$d=[Id(`mat`,`Ini gasing uri, boleh berpusing lama. Ada juga gasing pangkah, untuk memangkah gasing lawan.`,`This is a gasing uri, it spins for a long time. There is also gasing pangkah, used to strike an opponent's top.`),Fd(`mat`,`Ore Kelate sokmo main gasing lepas musim menuai.`,`Orang Kelantan selalu main gasing lepas musim menuai.`,`Kelantanese often play tops after the harvest.`,[`ore`,`sokmo`])],ef=[Id(`misteri`,`Eh! Saya... nak beli nasi kerabu je. Bukan Atuk!`,`Oh! I... just want to buy nasi kerabu. Not Atuk!`),Fd(`mek`,`Pakcik ni ado di Terengganu dan Sarawak jugok, kan?`,`Pakcik ni ada di Terengganu dan Sarawak juga, kan?`,`Was this uncle in Terengganu and Sarawak too?`)],tf=[Id(`atuk`,`*Mesej suara* Wau kamu terbang tinggi, cucu! Satu lagi kepingan geran untuk kamu.`,`*Voice note* Your kite flew high! Another deed piece for you.`),Fd(`mek`,`Kelik sini lagi, boleh kito make nasi kerabu sama-sama!`,`Balik sini lagi, boleh kita makan nasi kerabu sama-sama!`,`Come back again, we'll eat nasi kerabu together!`,[`kelik`,`make`])],nf={mek:{skin:`#C68B5E`,shirt:`#F25AA2`,pants:`#2D2852`,hat:`tudung`,hatColor:`#FFD24A`,height:.86},moksom:{skin:`#B97A52`,shirt:`#9257F2`,pants:`#3A3466`,hat:`tudung`,hatColor:`#18B5C6`},paksu:{skin:`#A86C45`,shirt:`#B06B00`,pants:`#3A3466`,hat:`kopiah`,hatColor:`#FFFFFF`},esah:{skin:`#B07A55`,shirt:`#25C773`,pants:`#2D2852`,hat:`tudung`,hatColor:`#7CC8FF`},juara:{skin:`#A86C45`,shirt:`#EE3D66`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`},awok:{skin:`#B98257`,shirt:`#EE3D66`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`},tokwan:{skin:`#9E6A48`,shirt:`#ECE9FA`,pants:`#3B3566`,hat:`straw`,hatColor:`#E8C77A`},nor:{skin:`#C48459`,shirt:`#4F7BEA`,pants:`#2D2852`,hat:`tudung`,hatColor:`#9257F2`},mat:{skin:`#B07A55`,shirt:`#FF7B22`,pants:`#3A3466`,hat:`cap`,hatColor:`#3D93F0`},misteri:{skin:`#B07A55`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`,shades:!0}},rf=(e,t,n,r)=>({if:{notFlags:[`pakSuStart`]},lines:[Fd(e,t,n,r)]}),af={id:`kelantan`,name:`Kelantan`,tagline:`Serambi Mekah`,region:`Pantai Timur`,travel:`🚗 Memandu Kancil Atuk ke Kota Bharu, Kelantan...`,about:`Negeri di timur laut Semenanjung, bersempadan dengan Thailand. Terkenal dengan wau, dikir barat, mak yong, wayang kulit, batik, songket dan nasi kerabu. Ibu negerinya Kota Bharu.`,aboutEn:`A northeastern state of the Peninsula bordering Thailand, known for kites, dikir barat, mak yong, shadow puppets, batik, songket and nasi kerabu. Its capital is Kota Bharu.`,funFact:`Mak Yong, teater tradisional dari Kelantan, diiktiraf UNESCO sebagai warisan budaya tidak ketara dunia.`,speakers:{mek:{name:`Mek Ros`,color:`#F25AA2`,initial:`M`,role:`Kawan Kelate`},moksom:{name:`Mok Som`,color:`#9257F2`,initial:`S`,role:`Peniaga Pasar`},paksu:{name:`Pak Su Wau`,color:`#B06B00`,initial:`P`,role:`Tukang Wau`},esah:{name:`Mak Esah`,color:`#25C773`,initial:`E`,role:`Penjual Nasi Kerabu`},juara:{name:`Tok Juara`,color:`#EE3D66`,initial:`J`,role:`Ketua Dikir Barat`},awok:{name:`Awok-awok`,color:`#EE3D66`,initial:`A`,role:`Korus Dikir`},tokwan:{name:`Tok Wan Daud`,color:`#4F7BEA`,initial:`D`,role:`Hakim Pesta Wau`},nor:{name:`Cik Nor`,color:`#4F7BEA`,initial:`N`,role:`Pemandu Muzium`},mat:{name:`Abang Mat`,color:`#FF7B22`,initial:`M`,role:`Pemain Gasing`}},kamus:Ld,cards:Rd,decoys:zd,items:[{id:`piala`,title:`Piala Pesta Wau`,glyph:`🏆`,bm:`Piala juara Pesta Wau Pantai Cahaya Bulan.`},{id:`gasing`,title:`Gasing Uri`,glyph:`🌀`,bm:`Gasing yang boleh berpusing lama, hadiah daripada Abang Mat.`},{id:`misteri`,title:`Pakcik Misteri`,glyph:`🕶️`,bm:`Tiga negeri, satu pakcik bersongkok. Siapa dia sebenarnya?`},{id:`geran`,title:`Kepingan Geran (Kelantan)`,glyph:`🗺️`,bm:`Kepingan geran tanah Atuk dari Serambi Mekah.`}],tasks:[{id:`pasar`,label:`Beli kertas warna di Pasar Siti Khadijah`,main:!0,npc:`moksom`},{id:`wau`,label:`Hias wau bulan dengan Pak Su`,main:!0,npc:`paksu`},{id:`kerabu`,label:`Masak nasi kerabu dengan Mak Esah`,main:!0,npc:`esah`},{id:`dikir`,label:`Berlatih dikir barat dengan Tok Juara`,main:!0,npc:`juara`},{id:`pesta`,label:`Naikkan wau di Pesta Wau`,main:!0,npc:`tokwan`},{id:`istana`,label:`Lawat Istana Jahar`,main:!1,npc:`nor`},{id:`gasing`,label:`Tengok main gasing`,main:!1,npc:`mat`},{id:`riddle`,label:`Jawab teka-teki Atuk`,main:!0}],riddle:{pantun:[`Angin pantai bertiup kencang,`,`Budak berlari di tepi laut;`,`Ekornya bulan, sayapnya panjang,`,`Terbang tinggi apa disebut?`],en:`The beach wind blows strong, / A child runs by the sea; / Its tail a moon, its wings so long, / Flying high, what can it be?`,answer:`wau`,hint:`Baca pantun sekali lagi: apa yang terbang tinggi dengan ekor seperti bulan?`,requires:[`pesta`],rewardItem:`geran`},start:{flag:`pakSuStart`,hint:`Jumpa Pak Su Wau di kampung sebelah barat`,npc:`paksu`},arrive:Bd,ending:tf,buddy:{id:`mek`,speaker:`mek`,at:[2,15],look:nf.mek,rules:[]},npcs:[{id:`paksu`,speaker:`paksu`,at:[-17.5,3.2],look:nf.paksu,rules:[{if:{notFlags:[`pakSuStart`]},lines:Hd,then:[{do:`flag`,id:`pakSuStart`}]},{if:{notTasks:[`pasar`]},lines:[Fd(`paksu`,`Kertas warna belum ado lagi. Gi pasar dulu, Mok Som ado jual.`,`Kertas warna belum ada lagi. Pergi pasar dulu, Mok Som ada jual.`,`No coloured paper yet. Go to the market first, Mok Som sells it.`)]},{if:{notTasks:[`wau`]},lines:[Id(`paksu`,`Kertas dah ada! Wau dihias dengan motif bunga. Kiri kanan mesti sama, baru terbang lurus.`,`We have the paper! A kite is decorated with flower motifs. Both sides must match so it flies straight.`)],then:[{do:`minigame`,winLines:Ud,game:{kind:`pattern`,title:`Hias Wau Bulan`,winText:`Wau bulan kamu cantik dan seimbang, sedia untuk terbang!`,intro:`Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Bentukkan wau bulan!`,motif:`Wau Bulan`,target:[`#######`,`.#####.`,`...#...`,`..###..`,`...#...`,`#..#..#`,`.#####.`]},win:[{do:`task`,id:`wau`},{do:`card`,id:`wau`}]}]},{lines:Ud}]},{id:`moksom`,speaker:`moksom`,at:[-4.5,-.3],look:nf.moksom,rules:[rf(`moksom`,`Demo cari gapo? Jumpa Pak Su Wau dulu, dia tengah cari demo.`,`Kamu cari apa? Jumpa Pak Su Wau dulu, dia tengah cari kamu.`,`Looking for something? See Pak Su Wau first, he is looking for you.`),{if:{notTasks:[`pasar`]},lines:Wd,then:[{do:`minigame`,winLines:Gd,game:{kind:`dialect`,title:`Kecek Kelate: Pasar Siti Khadijah`,speakerLabel:`Mok Som berkata:`,intro:`Mok Som cakap loghat Kelantan. Pilih maksud yang betul untuk beli kertas warna.`,rounds:[{line:Fd(`moksom`,`Demo nok beli gapo?`,`Kamu nak beli apa?`,`What do you want to buy?`,[`demo`,`gapo`]),question:`Apa maksud Mok Som?`,options:[`Kamu dari mana?`,`Kamu nak beli apa?`,`Kamu dah makan?`],answer:1,why:`"Demo" = kamu, "gapo" = apa.`},{line:Fd(`moksom`,`Kertas warna ado, tapi loni tinggal sikit.`,`Kertas warna ada, tapi sekarang tinggal sikit.`,`There is coloured paper, but only a little left now.`,[`loni`]),question:`Apa maksud "loni"?`,options:[`semalam`,`esok`,`sekarang`],answer:2,why:`"Loni" = sekarang.`},{line:Fd(`moksom`,`Ore Kelate sokmo make nasi kerabu pagi-pagi.`,`Orang Kelantan selalu makan nasi kerabu pagi-pagi.`,`Kelantanese often eat nasi kerabu in the morning.`,[`ore`,`sokmo`,`make`]),question:`Apa maksud "make"?`,options:[`makan`,`buat`,`masak`],answer:0,why:`Bunyi -an jadi -e: makan → make, ikan → ike.`},{line:Fd(`moksom`,`Bakpo demo nok kertas banyak sangat?`,`Kenapa kamu nak kertas banyak sangat?`,`Why do you want so much paper?`,[`bakpo`]),question:`Pilih jawapan yang sesuai:`,options:[`"Saya nak tidur."`,`"Untuk hias wau Mek Ros!"`,`"Saya tak suka kertas."`],answer:1,why:`"Bakpo" = kenapa. Jawab dengan sopan.`},{line:Fd(`moksom`,`Mano rumah Pak Su? Kelik nanti kirim salam.`,`Mana rumah Pak Su? Balik nanti kirim salam.`,`Where is Pak Su's house? Say hi when you go back.`,[`mano`,`kelik`]),question:`Apa maksud "kelik"?`,options:[`pergi`,`lari`,`balik / pulang`],answer:2,why:`"Kelik" = balik. Bunyi -a jadi -o: mana → mano.`}]},win:[{do:`task`,id:`pasar`},{do:`card`,id:`loghat`},{do:`card`,id:`pasar`}]}]},{lines:[Fd(`moksom`,`Kirim salam ke Pak Su!`,`Kirim salam pada Pak Su!`,`Say hi to Pak Su!`)]}]},{id:`esah`,speaker:`esah`,at:[-14,8.8],look:nf.esah,rules:[rf(`esah`,`Demo baru sampai? Jumpa Pak Su Wau dulu.`,`Kamu baru sampai? Jumpa Pak Su Wau dulu.`,`Just arrived? See Pak Su Wau first.`),{if:{notTasks:[`kerabu`]},lines:Kd,then:[{do:`minigame`,winLines:qd,game:{kind:`sequence`,title:`Masak Nasi Kerabu`,winText:`Nasi biru, ulam segar dan budu. Nasi kerabu siap!`,intro:`Susun langkah memasak nasi kerabu ikut turutan.`,steps:[`Rendam bunga telang dalam air panas`,`Masak nasi dengan air bunga telang yang biru`,`Hiris ulam: daun kesum, kacang botol dan taugeh`,`Sediakan kerisik, sambal dan ikan goreng`,`Hidang nasi biru dengan ulam dan keropok`]},win:[{do:`task`,id:`kerabu`},{do:`card`,id:`nasikerabu`}]}]},{lines:qd}]},{id:`juara`,speaker:`juara`,at:[17,9.4],look:nf.juara,rules:[rf(`juara`,`Kumpulan kami tengah berlatih. Jumpa Pak Su Wau dulu, nanti maghi sini.`,`Kumpulan kami tengah berlatih. Jumpa Pak Su Wau dulu, nanti mari sini.`,`We are rehearsing. See Pak Su Wau first, then come here.`),{if:{notTasks:[`dikir`]},lines:Jd,then:[{do:`minigame`,winLines:Yd,game:{kind:`rhythm`,title:`Dikir Barat`,intro:`Tekan TEPUK bila bulatan biru sampai ke garis, LENGGOK bila bulatan kuning sampai.`,bpm:104,keys:[`TEPUK`,`LENGGOK`],pass:.65,dancer:`dikir`,pattern:`L...L...L.L.P...L...L...L.L.P...P...L.L.L...P...L.L.L.L.P...P...L...L.L.P.`},win:[{do:`task`,id:`dikir`},{do:`card`,id:`dikir`}]}]},{lines:Yd}]},{id:`awok1`,speaker:`awok`,at:[15.2,8.6],look:nf.awok,rules:[{lines:[Id(`awok`,`Tepuk! Tepuk! Ikut rentak rebana!`,`Clap! Clap! Follow the drum!`)]}]},{id:`awok2`,speaker:`awok`,at:[18.8,8.6],look:nf.awok,rules:[{lines:[Id(`awok`,`Pesta esok kami main dikir barat lepas pertandingan wau.`,`Tomorrow we perform dikir barat after the kite contest.`)]}]},{id:`tokwan`,speaker:`tokwan`,at:[5.5,-12.5],face:.4,look:nf.tokwan,rules:[{if:{tasks:[`pasar`,`wau`,`kerabu`,`dikir`],notTasks:[`pesta`]},lines:Xd,then:[{do:`minigame`,winLines:Zd,game:{kind:`kite`,title:`Naikkan Wau Bulan`,intro:`Tahan butang (atau SPACE) untuk naikkan wau, lepas untuk turun. Kekalkan wau dalam jalur hijau ZON TERBANG!`,target:10,seconds:55},win:[{do:`task`,id:`pesta`},{do:`item`,id:`piala`},{do:`journal`,tab:`riddle`}]}]},{if:{tasks:[`pesta`]},lines:[Id(`tokwan`,`Juara tahun ni! Datang lagi tahun depan.`,`This year's champion! Come again next year.`)]},{lines:[Fd(`tokwan`,`Pesta wau mulo bilo semuo siap: wau, bekal, dikir. Gi siapke dulu.`,`Pesta wau mula bila semua siap: wau, bekal, dikir. Pergi siapkan dulu.`,`The kite festival starts when everything is ready: kite, food, dikir. Go get ready.`)]}]},{id:`nor`,speaker:`nor`,at:[19.5,4.6],look:nf.nor,rules:[{if:{notTasks:[`istana`]},lines:Qd,then:[{do:`task`,id:`istana`},{do:`card`,id:`istana`}]},{lines:[Id(`nor`,`Datanglah lagi, banyak lagi ukiran nak dilihat!`,`Come again, there is much more carving to see!`)]}]},{id:`mat`,speaker:`mat`,at:[8.2,12.6],face:-1.2,look:nf.mat,rules:[{if:{notTasks:[`gasing`]},lines:$d,then:[{do:`task`,id:`gasing`},{do:`item`,id:`gasing`}]},{lines:[Id(`mat`,`Gasing ni boleh pusing lebih sejam kalau dilambung betul!`,`This top can spin for over an hour if thrown right!`)]}]},{id:`misteri`,speaker:`misteri`,at:[-27.5,-6],face:.5,look:nf.misteri,secret:!0,rules:[{if:{notFlags:[`misteri`]},lines:ef,then:[{do:`flag`,id:`misteri`},{do:`item`,id:`misteri`}]},{lines:[Id(`misteri`,`Nasi kerabu! Saya cari nasi kerabu je!`,`Nasi kerabu! I am just looking for nasi kerabu!`)]}]}],triggers:[{id:`long`,at:[0,9.5],radius:3.5,if:{notFlags:[`longSeen`]},lines:Vd,then:[{do:`flag`,id:`longSeen`}],actor:{look:ld,at:[3,11]}}],world:{half:[34,20],ground:`#7EC255`,sand:`#F2D99A`,seaZ:-16,beach:7,walkways:[],spawn:[0,16],sky:[`#86CDF2`,`#FFE6BC`],paths:[[[0,16],[0,6]],[[0,-4.5],[0,-9.5]],[[-4,7],[-14,10.6]],[[-4,7],[-17,4.5]],[[4,7],[17,12.4]],[[4,7],[20,5.6]]],props:[{kind:`marketHall`,at:[0,1],color:`#18B5C6`,label:`Pasar Siti Khadijah`},{kind:`stall`,at:[-4.5,.9],color:`#F25AA2`,label:`Kertas & Barang Mok Som`},{kind:`stall`,at:[4.5,.9],color:`#FFB224`},{kind:`stall`,at:[-4.5,4.6],color:`#9257F2`},{kind:`stall`,at:[4.5,4.6],color:`#25C773`},{kind:`car`,at:[-2.4,17],rot:.3},{kind:`sign`,at:[-3.6,10],label:`Kota Bharu`},{kind:`stiltHouse`,at:[-23,-1.5],rot:.2,color:`#B9773F`},{kind:`wau`,at:[-16,.4],y:2.1,color:`#E6233F`},{kind:`wau`,at:[-19.2,.6],y:2.1,color:`#3D93F0`},{kind:`wau`,at:[-13,.8],y:2.1,color:`#25C773`},{kind:`flowers`,at:[-20,6]},{kind:`stall`,at:[-14,10],color:`#3D93F0`,label:`Nasi Kerabu Mak Esah`},{kind:`umbrella`,at:[-10,12.5],color:`#3D93F0`},{kind:`wakaf`,at:[17,8.6]},{kind:`rumah12`,at:[24.5,-2],scale:1.2},{kind:`sign`,at:[20.5,6.6],label:`Istana Jahar`},{kind:`gasing`,at:[10.5,12.6]},{kind:`bunting`,at:[-4,-10.2]},{kind:`bunting`,at:[12,-10.2]},{kind:`wau`,at:[-10,-24],y:9,color:`#E6233F`,label:`flying`},{kind:`wau`,at:[3,-28],y:11.5,color:`#FFB224`,label:`flying`},{kind:`wau`,at:[14,-22],y:8,color:`#9257F2`,label:`flying`},{kind:`wau`,at:[-22,-27],y:10,color:`#25C773`,label:`flying`},{kind:`palm`,at:[-30,-9.8]},{kind:`palm`,at:[-18,-9.6]},{kind:`palm`,at:[22,-9.8]},{kind:`palm`,at:[30,-10]},{kind:`palm`,at:[-26,14]},{kind:`palm`,at:[28,15]},{kind:`tree`,at:[-30,4]},{kind:`tree`,at:[12,17]},{kind:`tree`,at:[-12,17]},{kind:`tree`,at:[30,9]},{kind:`lamp`,at:[-6,8.5]},{kind:`lamp`,at:[6,8.5]},{kind:`rock`,at:[-12,-15.4]},{kind:`rock`,at:[25,-15.2]}]}},of=(e,t,n,r,i)=>({who:e,text:t,bm:n,en:r,dialect:!0,learn:i}),sf=(e,t,n)=>({who:e,text:t,en:n}),cf={gua:{word:`gua`,bm:`saya`,en:`I / me`,note:`Melayu Baba (asal Hokkien)`},lu:{word:`lu`,bm:`kamu`,en:`you`,note:`Melayu Baba (asal Hokkien)`},pigi:{word:`pigi`,bm:`pergi`,en:`go`,note:`Melayu Baba`},kasi:{word:`kasi`,bm:`beri`,en:`give`,note:`Melayu Baba`},bibik:{word:`bibik`,bm:`panggilan hormat wanita Nyonya yang lebih tua`,en:`respectful title for an older Nyonya lady`,note:`Peranakan`},bongdia:{word:`Bong dia`,bm:`selamat pagi`,en:`good morning`,note:`Kristang (asal Portugis)`},obrigadu:{word:`Obrigadu`,bm:`terima kasih`,en:`thank you`,note:`Kristang (asal Portugis)`}},lf=[{id:`kuih`,cat:`Makanan`,title:`Kuih Nyonya`,color:`#25C773`,glyph:`🍡`,bm:`Kuih berwarna-warni masyarakat Baba Nyonya (Peranakan) seperti seri muka, kuih lapis dan onde-onde, dibuat daripada pulut, santan, gula Melaka dan pandan.`,en:`Colourful Baba Nyonya (Peranakan) cakes like seri muka, kuih lapis and onde-onde, made with glutinous rice, coconut milk, palm sugar and pandan.`},{id:`loghat`,cat:`Loghat`,title:`Baba & Kristang`,color:`#18B5C6`,glyph:`💬`,bm:`Melaka ada bahasa unik: Melayu Baba masyarakat Peranakan ("gua" = saya, "lu" = kamu, "pigi" = pergi) dan bahasa Kristang masyarakat Portugis-Melaka ("Bong dia" = selamat pagi, "Obrigadu" = terima kasih).`,en:`Melaka has unique languages: Baba Malay of the Peranakan ("gua" = I, "lu" = you) and Kristang of the Portuguese-Eurasians ("Bong dia" = good morning, "Obrigadu" = thank you).`},{id:`manek`,cat:`Pakaian / Kraf`,title:`Kasut Manek`,color:`#E6233F`,glyph:`👡`,bm:`Kasut bersulam manik-manik halus, dijahit dengan tangan oleh wanita Nyonya. Sepasang boleh mengambil masa berminggu-minggu untuk siap.`,en:`Slippers embroidered with tiny beads, hand-sewn by Nyonya women. One pair can take weeks to finish.`},{id:`branyo`,cat:`Seni / Permainan`,title:`Tarian Branyo`,color:`#FFB224`,glyph:`💃`,bm:`Tarian riang masyarakat Kristang (Portugis-Melaka), diiringi biola, gitar dan rebana, biasanya ditarikan ketika perayaan.`,en:`A cheerful Kristang (Portuguese-Eurasian) dance with violin, guitar and tambourine, usually danced at celebrations.`},{id:`rumahmelaka`,cat:`Seni Bina`,title:`Rumah Melaka`,color:`#9257F2`,glyph:`🏡`,bm:`Rumah kayu tradisional Melayu Melaka dengan tangga batu berjubin bunga berwarna-warni di hadapan. Masih boleh dilihat di Kampung Morten.`,en:`A traditional Malay Melaka wooden house with a colourful tiled stone staircase at the front, still found at Kampung Morten.`},{id:`warisan`,cat:`Perayaan / Adat`,title:`Bandar Warisan Dunia`,color:`#EE3D66`,glyph:`🏛️`,bm:`Dibuka oleh Parameswara sekitar tahun 1400, Melaka pernah dikuasai Portugis, Belanda dan British. Pada 2008, Melaka dan George Town diiktiraf UNESCO sebagai Tapak Warisan Dunia.`,en:`Founded by Parameswara around 1400, Melaka was later ruled by the Portuguese, Dutch and British. In 2008 Melaka and George Town became UNESCO World Heritage Sites.`}],uf=[{id:`rumahpanjang`,title:`Rumah Panjang`,from:`Sarawak`,glyph:`🛖`},{id:`rumah12`,title:`Rumah Tiang Dua Belas`,from:`Terengganu`,glyph:`🏠`},{id:`istana`,title:`Istana Jahar`,from:`Kelantan`,glyph:`🏯`}],df=[sf(`narrator`,`Bandar Hilir, Melaka. Bangunan merah, beca berbunga dan bau gula Melaka di udara.`,`Bandar Hilir, Melaka. Red buildings, flower-covered trishaws and the smell of palm sugar.`),of(`meiling`,`Hello! Lu cucu Tok Ali kan? Gua Mei Ling.`,`Hello! Kamu cucu Tok Ali kan? Saya Mei Ling.`,`Hello! You're Tok Ali's grandkid, right? I'm Mei Ling.`,[`lu`,`gua`]),sf(`meiling`,`Bibik Neo, nenek saudara gua, kawan lama Tok Ali. Rumah dia di Jonker Street. Jom!`,`Bibik Neo, my great-aunt, is Tok Ali's old friend. Her house is on Jonker Street. Let's go!`)],ff=[sf(`long`,`Aku dah naik beca sepuluh kali! AI kata jawapan teka-teki Melaka ialah... CENDOL!`,`I have ridden ten trishaws! AI says the Melaka answer is... CENDOL!`),sf(`narrator`,`*Ting!* Mesej suara daripada Atuk: "Sedap, Long. Tapi salah."`,`*Ding!* Voice note from Atuk: "Tasty, Long. But wrong."`),sf(`long`,`Habis duit aku naik beca! Aku pergi Johor!`,`I spent all my money on trishaws! Off to Johor!`),of(`meiling`,`Sepupu lu banyak bising.`,`Sepupu kamu banyak bising.`,`Your cousin is so noisy.`)],pf=[sf(`bibik`,`Aiyo, cucu Ali! Mari masuk. Bibik kenal Atuk kamu sejak kami muda.`,`Aiyo, Ali's grandchild! Come in. I have known your Atuk since we were young.`),sf(`bibik`,`Melaka ni macam kuih lapis: berlapis-lapis budaya. Melayu, Baba Nyonya, Kristang, Chetti, India, Cina... semua ada.`,`Melaka is like kuih lapis: layer upon layer of cultures. Malay, Baba Nyonya, Kristang, Chetti, Indian, Chinese... all here.`),sf(`bibik`,`Pergi kenal semua lapisan tu: belajar bahasa dengan Baba Kim, naik beca dengan Pak Abu, menari dengan Aunty Maria, dan lawat Kampung Morten. Lepas tu, kita buat kuih sama-sama.`,`Go and meet every layer: learn the languages with Baba Kim, ride a trishaw with Pak Abu, dance with Aunty Maria, and visit Kampung Morten. Then we make kuih together.`)],mf=[sf(`bibik`,`Sekarang kita buat onde-onde. Dalamnya gula Melaka, gula kabung dari nira kelapa yang Melaka terkenal tu.`,`Now we make onde-onde. Inside is gula Melaka, the coconut palm sugar Melaka is famous for.`)],hf=[sf(`bibik`,`Cantik! Gigit perlahan-lahan, gula Melaka dia meletup dalam mulut!`,`Beautiful! Bite gently, the gula Melaka bursts in your mouth!`)],gf=[sf(`babakim`,`Selamat datang ke kedai antik gua. Di Melaka, satu jalan boleh ada tiga bahasa!`,`Welcome to my antique shop. In Melaka one street can have three languages!`)],_f=[of(`babakim`,`Bagus! Lu cakap macam orang Melaka.`,`Bagus! Kamu cakap macam orang Melaka.`,`Good! You talk like a Melakan.`)],vf=[sf(`abu`,`Naik beca Pak Abu! Sambil jalan, Pak Abu tanya soalan sejarah. Jawab betul, tambang percuma!`,`Hop on Pak Abu's trishaw! As we ride I'll ask history questions. Answer right and the ride is free!`)],yf=[sf(`abu`,`Pandai! Kamu dah jadi pemandu pelancong Melaka.`,`Clever! You could be a Melaka tour guide.`)],bf=[of(`maria`,`Bong dia! Welcome to the Portuguese Settlement.`,`Selamat pagi! Selamat datang ke Perkampungan Portugis.`,`Good morning! Welcome to the Portuguese Settlement.`,[`bongdia`]),sf(`maria`,`Kami orang Kristang. Datuk nenek kami datang sejak zaman Portugis. Jom menari branyo, ikut rentak biola!`,`We are Kristang. Our ancestors arrived in Portuguese times. Come dance branyo, follow the violin!`)],xf=[of(`maria`,`Obrigadu! Kamu menari macam orang Kristang.`,`Terima kasih! Kamu menari macam orang Kristang.`,`Thank you! You dance like a Kristang.`,[`obrigadu`])],Sf=[sf(`timah`,`Ini Kampung Morten, kampung Melayu di tengah bandar, di tepi Sungai Melaka.`,`This is Kampung Morten, a Malay village in the middle of the city, by the Melaka River.`),sf(`timah`,`Tengok tangga rumah Mak Cik: batu berjubin bunga warna-warni. Itulah ciri istimewa Rumah Melaka.`,`Look at my staircase: stone with colourful floral tiles. That is the special feature of a Melaka house.`),sf(`meiling`,`Tok Ali pesan, ingat tangga ni. Nanti ada dalam teka-teki!`,`Tok Ali said to remember these stairs. They will be in the riddle!`)],Cf=[sf(`mei`,`Gua jahit kasut manek. Manik kecil-kecil, satu demi satu. Mau cuba?`,`I sew beaded slippers. Tiny beads, one by one. Want to try?`)],wf=[sf(`ros`,`Cendol Melaka! Santan, cendol hijau dan gula Melaka. Gula Melaka ni dibuat daripada nira kelapa.`,`Melaka cendol! Coconut milk, green jelly and gula Melaka, which is made from coconut-flower sap.`)],Tf=[sf(`misteri`,`Eh! Saya... pelancong. Tengah ambil gambar bangunan merah. Bukan Atuk!`,`Oh! I am... a tourist. Photographing the red buildings. Not Atuk!`),of(`meiling`,`Pakcik tu sama macam yang lu cerita? Gua rasa dia ikut lu.`,`Pakcik tu sama macam yang kamu cerita? Saya rasa dia ikut kamu.`,`Is that the uncle you told me about? I think he is following you.`)],Ef=[sf(`atuk`,`*Mesej suara* Melaka, tempat semua budaya bertemu. Bagus, cucu! Satu lagi kepingan geran.`,`*Voice note* Melaka, where every culture meets. Well done! Another deed piece.`),of(`meiling`,`Datang lagi! Gua kasi lu kuih banyak-banyak.`,`Datang lagi! Saya beri kamu kuih banyak-banyak.`,`Come again! I'll give you lots of kuih.`,[`kasi`])],Df={meiling:{skin:`#E0B48A`,shirt:`#FF9ACD`,pants:`#3A3466`,hat:`bun`,hatColor:`#1E120C`,height:.86},bibik:{skin:`#E3B88E`,shirt:`#7CC8FF`,pants:`#8E1F3A`,hat:`bun`,hatColor:`#D6D0F5`,height:.92},babakim:{skin:`#E0B48A`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`none`},mei:{skin:`#E3B88E`,shirt:`#FF9ACD`,pants:`#3D93F0`,hat:`bun`,hatColor:`#1E120C`},maria:{skin:`#C99068`,shirt:`#E6233F`,pants:`#2D2852`,hat:`none`},joe:{skin:`#C08A60`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`straw`,hatColor:`#E8C77A`},abu:{skin:`#9E6A48`,shirt:`#FFB224`,pants:`#3A3466`,hat:`cap`,hatColor:`#25C773`},timah:{skin:`#B07A55`,shirt:`#9257F2`,pants:`#2D2852`,hat:`tudung`,hatColor:`#ECE9FA`},ros:{skin:`#C48459`,shirt:`#25C773`,pants:`#3A3466`,hat:`tudung`,hatColor:`#FF7B22`},misteri:{skin:`#B07A55`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`,shades:!0}},Of=(e,t,n)=>({if:{notFlags:[`bibikStart`]},lines:[sf(e,t,n)]}),kf={id:`melaka`,name:`Melaka`,tagline:`Negeri Bersejarah`,region:`Selatan`,travel:`🚗 Memandu Kancil Atuk ke Bandar Hilir, Melaka...`,about:`Negeri bersejarah di pantai barat, tempat Kesultanan Melayu Melaka bermula. Bandarnya dipenuhi budaya Melayu, Baba Nyonya, Kristang, Chetti, Cina dan India. Ibu negerinya Bandaraya Melaka.`,aboutEn:`A historic west-coast state where the Malay Sultanate of Melaka began, with Malay, Baba Nyonya, Kristang, Chetti, Chinese and Indian cultures side by side. Its capital is Melaka City.`,funFact:`Menurut legenda, Parameswara menamakan Melaka sempena pokok Melaka tempat dia berteduh, selepas melihat seekor pelanduk menendang anjing pemburunya.`,speakers:{meiling:{name:`Mei Ling`,color:`#FF9ACD`,initial:`M`,role:`Kawan Nyonya`},bibik:{name:`Bibik Neo`,color:`#7CC8FF`,initial:`B`,role:`Nyonya, Kawan Atuk`},babakim:{name:`Baba Kim`,color:`#4F7BEA`,initial:`K`,role:`Peniaga Antik`},mei:{name:`Nyonya Mei`,color:`#E6233F`,initial:`M`,role:`Tukang Kasut Manek`},maria:{name:`Aunty Maria`,color:`#E6233F`,initial:`A`,role:`Penari Kristang`},joe:{name:`Uncle Joe`,color:`#FFB224`,initial:`J`,role:`Pemain Biola`},abu:{name:`Pak Abu`,color:`#25C773`,initial:`P`,role:`Penarik Beca`},timah:{name:`Mak Cik Timah`,color:`#9257F2`,initial:`T`,role:`Penduduk Kampung Morten`},ros:{name:`Kak Ros`,color:`#FF7B22`,initial:`R`,role:`Penjual Cendol`}},kamus:cf,cards:lf,decoys:uf,items:[{id:`cendol`,title:`Cendol Gula Melaka`,glyph:`🍧`,bm:`Cendol dengan santan dan gula Melaka dari nira kelapa.`},{id:`tiket`,title:`Tiket Beca Pak Abu`,glyph:`🎫`,bm:`Tambang percuma kerana menjawab semua soalan sejarah.`},{id:`misteri`,title:`Pakcik Misteri`,glyph:`🕶️`,bm:`Lima negeri. Pakcik yang sama. Siapa sebenarnya dia?`},{id:`geran`,title:`Kepingan Geran (Melaka)`,glyph:`🗺️`,bm:`Kepingan geran tanah Atuk dari Negeri Bersejarah.`}],tasks:[{id:`baba`,label:`Belajar bahasa Baba & Kristang dengan Baba Kim`,main:!0,npc:`babakim`},{id:`beca`,label:`Naik beca sejarah dengan Pak Abu`,main:!0,npc:`abu`},{id:`branyo`,label:`Menari branyo dengan Aunty Maria`,main:!0,npc:`maria`},{id:`rumah`,label:`Lawat Rumah Melaka di Kampung Morten`,main:!0,npc:`timah`},{id:`kuih`,label:`Buat kuih Nyonya dengan Bibik Neo`,main:!0,npc:`bibik`},{id:`manek`,label:`Cuba jahit kasut manek`,main:!1,npc:`mei`},{id:`cendol`,label:`Rasa cendol gula Melaka`,main:!1,npc:`ros`},{id:`riddle`,label:`Jawab teka-teki Atuk`,main:!0}],riddle:{pantun:[`Kapal dagang singgah di kuala,`,`Membawa kain sutera dan rempah;`,`Tangga berjubin bunga warna-warna,`,`Di Melaka apakah nama rumah?`],en:`Trading ships call at the river mouth, / Bringing silk and spices; / Stairs of colourful flower tiles, / In Melaka, what is this house called?`,answer:`rumahmelaka`,hint:`Baca pantun sekali lagi: rumah apa yang tangganya berjubin bunga?`,requires:[`kuih`],rewardItem:`geran`},start:{flag:`bibikStart`,hint:`Jumpa Bibik Neo di Jonker Street`,npc:`bibik`},arrive:df,ending:Ef,buddy:{id:`meiling`,speaker:`meiling`,at:[1.6,15.5],look:Df.meiling,rules:[]},npcs:[{id:`bibik`,speaker:`bibik`,at:[-19,3.4],look:Df.bibik,rules:[{if:{notFlags:[`bibikStart`]},lines:pf,then:[{do:`flag`,id:`bibikStart`}]},{if:{tasks:[`baba`,`beca`,`branyo`,`rumah`],notTasks:[`kuih`]},lines:mf,then:[{do:`minigame`,winLines:hf,game:{kind:`sequence`,title:`Buat Onde-Onde Gula Melaka`,winText:`Bulat, hijau dan bersalut kelapa. Onde-onde gula Melaka siap!`,intro:`Susun langkah membuat onde-onde gula Melaka ikut turutan.`,steps:[`Uli tepung pulut dengan jus pandan sampai lembut`,`Potong gula Melaka kecil-kecil`,`Balut gula Melaka dalam bebola adunan`,`Rebus bebola sampai terapung`,`Gaul dengan kelapa parut`,`Hidang. Gigit, gula Melaka meletup!`]},win:[{do:`task`,id:`kuih`},{do:`card`,id:`kuih`},{do:`journal`,tab:`riddle`}]}]},{if:{tasks:[`kuih`]},lines:[sf(`bibik`,`Jangan lupa jawab teka-teki Ali, ya!`,`Don't forget Ali's riddle!`)]},{lines:[sf(`bibik`,`Belum habis jalan-jalan? Baba Kim, Pak Abu, Aunty Maria dan Kampung Morten dulu.`,`Not done exploring? Baba Kim, Pak Abu, Aunty Maria and Kampung Morten first.`)]}]},{id:`babakim`,speaker:`babakim`,at:[-13.5,3.4],look:Df.babakim,rules:[Of(`babakim`,`Bibik Neo tengah cari kamu. Rumah dia dua pintu dari sini.`,`Bibik Neo is looking for you. Her house is two doors down.`),{if:{notTasks:[`baba`]},lines:gf,then:[{do:`minigame`,winLines:_f,game:{kind:`dialect`,title:`Bahasa Baba & Kristang`,speakerLabel:`Baba Kim berkata:`,intro:`Baba Kim cakap Melayu Baba dan sedikit bahasa Kristang. Pilih maksud yang betul.`,rounds:[{line:of(`babakim`,`Lu mau pigi mana?`,`Kamu nak pergi mana?`,`Where are you going?`,[`lu`,`pigi`]),question:`Apa maksud "lu"?`,options:[`saya`,`kamu`,`dia`],answer:1,why:`"Lu" = kamu, "gua" = saya. Perkataan ini asalnya dari bahasa Hokkien.`},{line:of(`babakim`,`Gua kasi lu tengok barang antik.`,`Saya beri kamu tengok barang antik.`,`Let me show you some antiques.`,[`gua`,`kasi`]),question:`Apa maksud "kasi"?`,options:[`ambil`,`jual`,`beri`],answer:2,why:`"Kasi" = beri.`},{line:of(`babakim`,`Bibik Neo sudah tunggu lu.`,`Bibik Neo sudah tunggu kamu.`,`Bibik Neo is waiting for you.`,[`bibik`]),question:`Siapa "Bibik"?`,options:[`Wanita Nyonya yang lebih tua`,`Budak kecil`,`Penjual kuih`],answer:0,why:`"Bibik" ialah panggilan hormat untuk wanita Nyonya yang lebih tua.`},{line:of(`babakim`,`Kawan Kristang gua selalu cakap "Bong dia!"`,`Kawan Kristang saya selalu cakap "Selamat pagi!"`,`My Kristang friend always says "Bong dia!"`,[`bongdia`]),question:`Apa maksud "Bong dia" dalam bahasa Kristang?`,options:[`Selamat tinggal`,`Selamat pagi`,`Jom makan`],answer:1,why:`Bahasa Kristang berasal daripada bahasa Portugis: "Bom dia".`},{line:of(`babakim`,`Ok, lu pigi lah. Jangan lupa ucap terima kasih!`,`Ok, kamu pergilah. Jangan lupa ucap terima kasih!`,`Off you go. Remember to say thank you!`),question:`Dalam bahasa Kristang, "terima kasih" ialah...`,options:[`Xie xie`,`Arigato`,`Obrigadu`],answer:2,why:`"Obrigadu" = terima kasih dalam bahasa Kristang.`}]},win:[{do:`task`,id:`baba`},{do:`card`,id:`loghat`}]}]},{lines:_f}]},{id:`abu`,speaker:`abu`,at:[8.5,4.6],look:Df.abu,rules:[Of(`abu`,`Beca Pak Abu tunggu sini. Jumpa Bibik Neo di Jonker Street dulu!`,`Pak Abu's trishaw waits here. See Bibik Neo on Jonker Street first!`),{if:{notTasks:[`beca`]},lines:vf,then:[{do:`minigame`,winLines:yf,game:{kind:`dialect`,title:`Beca Sejarah Melaka`,speakerLabel:`Pak Abu bertanya:`,hint:`Soalan sejarah sambil naik beca!`,intro:`Pak Abu bawa kamu keliling Melaka dan bertanya soalan sejarah.`,rounds:[{line:sf(`abu`,`Siapa yang membuka Melaka sekitar tahun 1400?`,`Who founded Melaka around 1400?`),question:`Pilih jawapan:`,options:[`Parameswara`,`Hang Tuah`,`Francis Light`],answer:0,why:`Menurut sejarah, Parameswara membuka Melaka.`},{line:sf(`abu`,`Melaka dinamakan sempena apa?`,`What is Melaka named after?`),question:`Pilih jawapan:`,options:[`Sebuah kapal`,`Pokok Melaka`,`Sebuah gunung`],answer:1,why:`Legenda: Parameswara berteduh di bawah pokok Melaka ketika pelanduk menendang anjing pemburunya.`},{line:sf(`abu`,`Pintu kota A Famosa yang tinggal hari ini dibina oleh siapa?`,`Who built the A Famosa gate that still stands today?`),question:`Pilih jawapan:`,options:[`Belanda`,`British`,`Portugis`],answer:2,why:`Portugis menawan Melaka pada 1511 dan membina kota A Famosa.`},{line:sf(`abu`,`Bangunan merah Stadthuys dibina pada zaman siapa?`,`Which era was the red Stadthuys built in?`),question:`Pilih jawapan:`,options:[`Belanda`,`Portugis`,`Jepun`],answer:0,why:`Stadthuys dibina oleh Belanda sebagai dewan bandar.`},{line:sf(`abu`,`Pada tahun 2008, Melaka dan George Town diiktiraf sebagai apa?`,`What did Melaka and George Town become in 2008?`),question:`Pilih jawapan:`,options:[`Bandar Raya Teknologi`,`Tapak Warisan Dunia UNESCO`,`Taman Negara`],answer:1,why:`Kedua-dua bandar diiktiraf UNESCO sebagai Tapak Warisan Dunia.`}]},win:[{do:`task`,id:`beca`},{do:`card`,id:`warisan`},{do:`item`,id:`tiket`}]}]},{lines:yf}]},{id:`maria`,speaker:`maria`,at:[22,14.2],look:Df.maria,rules:[Of(`maria`,`Hello! Pergi jumpa Bibik Neo dulu, lepas tu datang menari dengan kami.`,`Hello! Go see Bibik Neo first, then come and dance with us.`),{if:{notTasks:[`branyo`]},lines:bf,then:[{do:`minigame`,winLines:xf,game:{kind:`rhythm`,title:`Tarian Branyo`,intro:`Tekan KIRI bila bulatan biru sampai ke garis, KANAN bila bulatan kuning sampai. Rentaknya riang!`,bpm:112,keys:[`KIRI`,`KANAN`],pass:.65,dancer:`branyo`,pattern:`L...P...L.L.P...L...P...L.P.L.P...L...P.P.L...P...L.L.P.P.L...P...L.P.`},win:[{do:`task`,id:`branyo`},{do:`card`,id:`branyo`}]}]},{lines:xf}]},{id:`joe`,speaker:`joe`,at:[20.4,10.7],look:Df.joe,rules:[{lines:[sf(`joe`,`Biola ni tua, macam lagu-lagu kami. Tapi bunyinya masih ceria!`,`This violin is old, like our songs. But it still sounds cheerful!`)]}]},{id:`timah`,speaker:`timah`,at:[-19.8,15.2],face:.6,look:Df.timah,rules:[Of(`timah`,`Jumpa Bibik Neo dulu, nak. Nanti datang lawat Kampung Morten.`,`See Bibik Neo first, dear. Then come visit Kampung Morten.`),{if:{notTasks:[`rumah`]},lines:Sf,then:[{do:`task`,id:`rumah`},{do:`card`,id:`rumahmelaka`}]},{lines:[sf(`timah`,`Datang lagi, Mak Cik buat dodol.`,`Come again, I will make dodol.`)]}]},{id:`mei`,speaker:`mei`,at:[-8,3.4],look:Df.mei,rules:[{if:{notTasks:[`manek`]},lines:Cf,then:[{do:`minigame`,winLines:[sf(`mei`,`Wah, kemas! Lu boleh jadi tukang kasut manek.`,`Wow, neat! You could be a beaded-slipper maker.`)],game:{kind:`pattern`,title:`Jahit Kasut Manek`,winText:`Manik-manik berkilau. Bunga di kasut kamu kemas dan seimbang!`,intro:`Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Jahit motif bunga!`,motif:`Bunga`,boardLabel:`Jahit di sini`,note:`Kasut manek dijahit manik demi manik. Corak bunganya selalunya simetri, kiri sama dengan kanan.`,target:[`...#...`,`..#.#..`,`.#.#.#.`,`#.###.#`,`.#.#.#.`,`..#.#..`,`...#...`]},win:[{do:`task`,id:`manek`},{do:`card`,id:`manek`}]}]},{lines:[sf(`mei`,`Satu kasut, beribu manik!`,`One slipper, thousands of beads!`)]}]},{id:`ros`,speaker:`ros`,at:[-2.5,7.6],look:Df.ros,rules:[{if:{notTasks:[`cendol`]},lines:wf,then:[{do:`task`,id:`cendol`},{do:`item`,id:`cendol`}]},{lines:[sf(`ros`,`Panas-panas, cendol paling sedap!`,`On a hot day, cendol is the best!`)]}]},{id:`misteri`,speaker:`misteri`,at:[16,-8.5],face:.4,look:Df.misteri,secret:!0,rules:[{if:{notFlags:[`misteri`]},lines:Tf,then:[{do:`flag`,id:`misteri`},{do:`item`,id:`misteri`}]},{lines:[sf(`misteri`,`Gambar! Saya ambil gambar je!`,`Photos! I am only taking photos!`)]}]}],triggers:[{id:`long`,at:[0,9],radius:3.5,if:{notFlags:[`longSeen`]},lines:ff,then:[{do:`flag`,id:`longSeen`}],actor:{look:ld,at:[3.5,11]}}],world:{half:[34,20],ground:`#7EC255`,sand:`#C9A06A`,seaZ:-13,water:[`#7FB6A6`,`#3E6E78`],walkways:[],spawn:[0,16],sky:[`#9AD6F2`,`#FFE4BE`],paths:[[[0,16],[0,6]],[[0,6],[-30,6]],[[0,6],[10,6]],[[10,6],[22,15.5]],[[-17,6],[-20,13.5]],[[10,6],[14,3.6]]],props:[{kind:`car`,at:[-2.4,17],rot:.3},{kind:`sign`,at:[3.6,10],label:`Bandar Hilir`},{kind:`shophouse`,at:[-8,-.6],color:`#F7B5C8`,label:`Kasut Manek`},{kind:`shophouse`,at:[-13.5,-.6],color:`#9CD8C8`,label:`Antik Baba Kim`},{kind:`shophouse`,at:[-19,-.6],color:`#FFE08A`,label:`Rumah Bibik Neo`},{kind:`shophouse`,at:[-24.5,-.6],color:`#B9C8F2`},{kind:`shophouse`,at:[-30,-.6],color:`#F7C89C`},{kind:`bunting`,at:[-11,6.4],label:`lantern`},{kind:`bunting`,at:[-24,6.4],label:`lantern`},{kind:`redBuilding`,at:[17,-3.5]},{kind:`beca`,at:[10.6,4.4],rot:-.3,color:`#E6233F`},{kind:`beca`,at:[6.2,3.2],rot:.4,color:`#3D93F0`},{kind:`beca`,at:[12.6,7.2],rot:-.8,color:`#F25AA2`},{kind:`fortGate`,at:[29,4]},{kind:`rumahMelaka`,at:[-24,13],rot:0},{kind:`flowers`,at:[-17,16]},{kind:`flowers`,at:[-28.5,17]},{kind:`wakaf`,at:[22,10.6]},{kind:`umbrella`,at:[-2.5,9.4],color:`#25C773`},{kind:`boat`,at:[-4,-18],rot:.05,scale:1.4,color:`#3D93F0`,label:`Kapal Persiaran`},{kind:`boat`,at:[12,-20],rot:-.2,color:`#EE3D66`},{kind:`jetty`,at:[-1,-12],scale:.5},{kind:`forestBank`,at:[0,-40]},{kind:`palm`,at:[-6,-11.5]},{kind:`palm`,at:[6,-11.8]},{kind:`palm`,at:[26,-11.4]},{kind:`palm`,at:[30,14]},{kind:`palm`,at:[-32,12]},{kind:`tree`,at:[30,-4],scale:1.4},{kind:`tree`,at:[8,15],scale:1.4},{kind:`tree`,at:[-9,15],scale:1.3},{kind:`tree`,at:[-31,3.5],scale:1.2},{kind:`lamp`,at:[-4,8.4]},{kind:`lamp`,at:[4,8.4]},{kind:`lamp`,at:[-21,8.2]},{kind:`lamp`,at:[17,8]}]}},Af=(e,t,n,r,i)=>({who:e,text:t,bm:n,en:r,dialect:!0,learn:i}),jf=(e,t,n)=>({who:e,text:t,en:n}),Mf={kome:{word:`kome`,bm:`kamu / kamu semua`,en:`you`,note:`Loghat Pahang (draf, perlu disemak)`},ngape:{word:`ngape`,bm:`kenapa`,en:`why`,note:`Loghat Pahang (draf, perlu disemak)`},kabo:{word:`kabo`,bm:`khabar`,en:`news`,note:`"Ape kabo?" = Apa khabar?`},deme:{word:`deme`,bm:`mereka`,en:`they`,note:`Loghat Pahang (draf, perlu disemak)`}},Nf=[{id:`patin`,cat:`Makanan`,title:`Patin Masak Tempoyak`,color:`#FFB224`,glyph:`🐟`,bm:`Ikan patin sungai dimasak dengan tempoyak (isi durian yang diperam), cili dan kunyit. Temerloh terkenal sebagai Bandar Ikan Patin.`,en:`River patin fish cooked with tempoyak (fermented durian), chilli and turmeric. Temerloh is known as the Patin Fish Town.`},{id:`loghat`,cat:`Loghat`,title:`Loghat Pahang`,color:`#18B5C6`,glyph:`💬`,bm:`Loghat Pahang berbeza mengikut daerah. Contohnya "kome" (kamu), "ngape" (kenapa) dan "Ape kabo?" (apa khabar?).`,en:`Pahang Malay varies by district. Examples: "kome" (you), "ngape" (why) and "Ape kabo?" (how are you?).`},{id:`tenun`,cat:`Pakaian / Kraf`,title:`Tenun Pahang Diraja`,color:`#5A2A6E`,glyph:`🧵`,bm:`Kain tenunan halus dari Pahang, ditenun dengan benang sutera bercorak petak. Kraf ini dihidupkan semula di Pulau Keladi, Pekan.`,en:`Fine Pahang woven cloth of silk with chequered patterns, revived at Pulau Keladi in Pekan.`},{id:`gamelan`,cat:`Seni / Permainan`,title:`Gamelan Melayu`,color:`#C9A227`,glyph:`🎶`,bm:`Muzik ensembel gong, saron dan gendang. Gamelan Melayu pernah dimainkan di istana Pahang sebelum berkembang ke Terengganu.`,en:`Ensemble music of gongs, metallophones and drums. Malay gamelan was played at the Pahang court before spreading to Terengganu.`},{id:`kanopi`,cat:`Seni Bina`,title:`Jambatan Kanopi`,color:`#25C773`,glyph:`🌉`,bm:`Titian gantung yang tinggi di antara pokok-pokok Taman Negara, antara yang terpanjang di dunia. Pelawat melihat hutan dari paras kanopi.`,en:`A high hanging walkway between Taman Negara's trees, among the longest in the world, for seeing the forest at canopy level.`},{id:`hutan`,cat:`Perayaan / Adat`,title:`Taman Negara`,color:`#12804A`,glyph:`🌳`,bm:`Hutan hujan tropika yang dianggarkan berusia lebih 130 juta tahun, rumah kepada harimau, gajah, tenuk (tapir) dan masyarakat Orang Asli Batek. Adatnya: ambil gambar sahaja, tinggalkan jejak kaki sahaja.`,en:`A rainforest estimated at over 130 million years old, home to tigers, elephants, tapirs and the Batek Orang Asli. The rule: take only photos, leave only footprints.`}],Pf=[{id:`nasikerabu`,title:`Nasi Kerabu`,from:`Kelantan`,glyph:`💙`},{id:`pansoh`,title:`Manok Pansoh`,from:`Sarawak`,glyph:`🎋`},{id:`nasidagang`,title:`Nasi Dagang`,from:`Terengganu`,glyph:`🍛`}],Ff=[jf(`narrator`,`Kuala Tahan, Pahang. Di seberang Sungai Tembeling terbentang hutan Taman Negara.`,`Kuala Tahan, Pahang. Across the Tembeling River lies the Taman Negara rainforest.`),Af(`ijat`,`Ape kabo! Kome ni cucu Tok Ali, kan? Aku Ijat.`,`Apa khabar! Kamu ni cucu Tok Ali, kan? Saya Ijat.`,`How are you! You're Tok Ali's grandkid, right? I'm Ijat.`,[`kabo`,`kome`]),jf(`ijat`,`Hari ni Hari Rimba untuk budak-budak. Abang Lan, renjer Taman Negara, tengah cari pembantu. Jom!`,`Today is Forest Day for kids. Abang Lan, the park ranger, needs helpers. Let's go!`)],If=[jf(`long`,`Tolong! Aku sesat dalam hutan! AI suruh aku "belok kiri di pokok hijau". SEMUA pokok hijau!`,`Help! I got lost in the forest! AI told me "turn left at the green tree". ALL the trees are green!`),jf(`narrator`,`*Ting!* Mesej suara daripada Atuk: "Long, tanya renjer. Bukan telefon."`,`*Ding!* Voice note from Atuk: "Long, ask a ranger. Not your phone."`),jf(`long`,`Okey, okey... Aku balik naik bas. Jumpa di Selangor!`,`Okay, okay... I am taking the bus back. See you in Selangor!`),Af(`ijat`,`Ngape sepupu kome tak bawa peta?`,`Kenapa sepupu kamu tak bawa peta?`,`Why didn't your cousin bring a map?`,[`ngape`])],Lf=[jf(`lan`,`Selamat datang ke Taman Negara! Hutan ni antara hutan hujan tertua di dunia.`,`Welcome to Taman Negara! This is one of the oldest rainforests in the world.`),jf(`lan`,`Hari Rimba nanti, budak-budak kena faham adat hutan. Tolong saya: belajar loghat dengan Pak Mail, makan tengah hari di restoran terapung, cuba jambatan kanopi, dan tengok persembahan gamelan.`,`For Forest Day the kids must learn the forest ways. Help me: learn the dialect with Pak Mail, have lunch at the floating restaurant, try the canopy walk, and see the gamelan show.`),jf(`lan`,`Lepas tu datang balik. Saya ada soalan Hari Rimba untuk kamu!`,`Then come back. I have Forest Day questions for you!`)],Rf=[jf(`lan`,`Belum siap lagi? Loghat, makan tengah hari, kanopi dan gamelan dulu!`,`Not done yet? Dialect, lunch, the canopy and the gamelan first!`)],zf=[jf(`lan`,`Kamu dah sedia jadi Duta Rimba! Ingat: ambil gambar sahaja, tinggalkan jejak kaki sahaja.`,`You are ready to be a Forest Ambassador! Remember: take only photos, leave only footprints.`),jf(`ijat`,`Tok Ali pesan: jawapan teka-teki Pahang ada di restoran terapung tadi. Buka Buku Atuk!`,`Tok Ali said the Pahang answer was at the floating restaurant. Open Atuk's journal!`)],Bf=[Af(`mail`,`Ape kabo, budak! Nok naik bot ke seberang? Kome kena faham cakap aku dulu.`,`Apa khabar, budak! Nak naik bot ke seberang? Kamu kena faham cakap saya dulu.`,`Hello, kid! Want the boat across? You must understand me first.`,[`kabo`])],Vf=[Af(`mail`,`Pandai kome! Macam budak Pahang dah.`,`Pandai kamu! Macam budak Pahang dah.`,`Clever! Like a Pahang kid already.`,[`kome`])],Hf=[jf(`maklong`,`Maghi... eh, mari makan di restoran terapung Mak Long! Hari ni patin masak tempoyak.`,`Come and eat at Mak Long's floating restaurant! Today it is patin in tempoyak.`),jf(`maklong`,`Tempoyak tu isi durian yang diperam. Masam-masam sikit, sedap dengan ikan sungai.`,`Tempoyak is fermented durian. A little sour, lovely with river fish.`)],Uf=[jf(`maklong`,`Kuning, masam, pedas! Itulah rasa Pahang.`,`Yellow, sour, spicy! That is the taste of Pahang.`)],Wf=[jf(`ana`,`Ini pintu masuk jambatan kanopi. Ia tergantung tinggi di antara pokok-pokok besar.`,`This is the canopy walkway entrance. It hangs high between the giant trees.`),jf(`ana`,`Jalan perlahan, pegang tali, dan ambil gambar haiwan. Jangan bising, nanti deme lari!`,`Walk slowly, hold the rope, and photograph the animals. Stay quiet or they will run!`)],Gf=[Af(`ana`,`Hebat! Deme pun suka kome.`,`Hebat! Mereka pun suka kamu.`,`Great! They like you too.`,[`deme`])],Kf=[jf(`ngah`,`Ini gamelan Melayu: gong, saron, kenong dan gendang. Dulu ia dimainkan di istana Pahang.`,`This is Malay gamelan: gong, saron, kenong and drum. It used to be played in the Pahang palace.`),jf(`ngah`,`Ikut rentak: biru untuk GONG, kuning untuk SARON. Perlahan dan lembut.`,`Follow the beat: blue for GONG, yellow for SARON. Slow and gentle.`)],qf=[jf(`ngah`,`Merdu! Kamu ada telinga muzik.`,`Lovely! You have an ear for music.`)],Jf=[jf(`engku`,`Saya dari Pulau Keladi, Pekan. Ini tenun Pahang diraja, ditenun dengan benang sutera.`,`I am from Pulau Keladi in Pekan. This is royal Pahang weaving, done with silk thread.`),jf(`engku`,`Coraknya petak-petak, kiri kanan sama. Mahu cuba?`,`The pattern is chequered, both sides matching. Want to try?`)],Yf=[jf(`siti`,`Teh ni dari Cameron Highlands, tanah tinggi Pahang yang sejuk. Ladang teh di sana dibuka sejak tahun 1920-an.`,`This tea is from Cameron Highlands, the cool Pahang highlands. Tea estates there began in the 1920s.`),jf(`siti`,`Ambil sebungkus untuk Atuk kamu!`,`Take a pack for your Atuk!`)],Xf=[jf(`misteri`,`Eh! Saya... tengah cari tenuk. Tapir! Bukan Atuk!`,`Oh! I am... looking for a tapir. Not Atuk!`),jf(`ijat`,`Pakcik tu ikut kome dari negeri ke negeri ke?`,`Is that uncle following you from state to state?`)],Zf=[jf(`atuk`,`*Mesej suara* Bagus, cucu. Hutan tu lebih tua daripada Atuk! Satu lagi kepingan geran untuk kamu.`,`*Voice note* Well done. That forest is older than Atuk! Another deed piece for you.`),Af(`ijat`,`Datang lagi! Kite naik bot sampai ke Lata Berkoh.`,`Datang lagi! Kita naik bot sampai ke Lata Berkoh.`,`Come again! We'll take a boat up to Lata Berkoh.`)],Qf={ijat:{skin:`#B98257`,shirt:`#25C773`,pants:`#3A3466`,hat:`cap`,hatColor:`#FFB224`,height:.86},lan:{skin:`#A86C45`,shirt:`#4E7A3A`,pants:`#3A3466`,hat:`straw`,hatColor:`#8A6A3A`},mail:{skin:`#9E6A48`,shirt:`#3D93F0`,pants:`#2D2852`,hat:`kopiah`,hatColor:`#FFFFFF`},maklong:{skin:`#B07A55`,shirt:`#FF7B22`,pants:`#3A3466`,hat:`tudung`,hatColor:`#FFD24A`},ana:{skin:`#C48459`,shirt:`#4E7A3A`,pants:`#2D2852`,hat:`tudung`,hatColor:`#2F6B2C`},ngah:{skin:`#A86C45`,shirt:`#C9A227`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`},pemain:{skin:`#B98257`,shirt:`#C9A227`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`},engku:{skin:`#C99068`,shirt:`#5A2A6E`,pants:`#2D2852`,hat:`tudung`,hatColor:`#ECE9FA`},siti:{skin:`#C48459`,shirt:`#12804A`,pants:`#3A3466`,hat:`tudung`,hatColor:`#7BF5A6`},misteri:{skin:`#B07A55`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`,shades:!0}},$f=(e,t,n)=>({if:{notFlags:[`lanStart`]},lines:[jf(e,t,n)]}),ep={id:`pahang`,name:`Pahang`,tagline:`Negeri Hijau`,region:`Pantai Timur`,travel:`🚗 Memandu Kancil Atuk ke Kuala Tahan, pintu masuk Taman Negara...`,about:`Negeri terbesar di Semenanjung, dengan hutan hujan Taman Negara, tanah tinggi Cameron Highlands dan Sungai Pahang yang panjang. Ibu negerinya Kuantan, bandar dirajanya Pekan.`,aboutEn:`The largest state on the Peninsula, with the Taman Negara rainforest, the Cameron Highlands and the long Pahang River. Its capital is Kuantan and its royal town is Pekan.`,funFact:`Sungai Pahang ialah sungai terpanjang di Semenanjung Malaysia.`,speakers:{ijat:{name:`Ijat`,color:`#25C773`,initial:`I`,role:`Kawan Pahang`},lan:{name:`Abang Lan`,color:`#4E7A3A`,initial:`L`,role:`Renjer Taman Negara`},mail:{name:`Pak Mail`,color:`#3D93F0`,initial:`M`,role:`Tekong Bot`},maklong:{name:`Mak Long`,color:`#FF7B22`,initial:`L`,role:`Restoran Terapung`},ana:{name:`Kak Ana`,color:`#2F6B2C`,initial:`A`,role:`Pemandu Kanopi`},ngah:{name:`Pak Ngah`,color:`#C9A227`,initial:`N`,role:`Ketua Gamelan`},pemain:{name:`Pemain Gamelan`,color:`#C9A227`,initial:`G`,role:`Pemuzik`},engku:{name:`Mak Engku`,color:`#5A2A6E`,initial:`E`,role:`Penenun Pulau Keladi`},siti:{name:`Kak Siti`,color:`#12804A`,initial:`S`,role:`Penjual Teh Cameron`}},kamus:Mf,cards:Nf,decoys:Pf,items:[{id:`teh`,title:`Teh Cameron Highlands`,glyph:`🍵`,bm:`Teh dari tanah tinggi Pahang yang sejuk.`},{id:`duta`,title:`Lencana Duta Rimba`,glyph:`🏅`,bm:`Lencana daripada Abang Lan untuk penjaga hutan muda.`},{id:`misteri`,title:`Pakcik Misteri`,glyph:`🕶️`,bm:`Empat negeri, pakcik yang sama. Makin pelik!`},{id:`geran`,title:`Kepingan Geran (Pahang)`,glyph:`🗺️`,bm:`Kepingan geran tanah Atuk dari Negeri Hijau.`}],tasks:[{id:`loghat`,label:`Belajar loghat dengan Pak Mail di jeti`,main:!0,npc:`mail`},{id:`patin`,label:`Masak patin tempoyak di restoran terapung`,main:!0,npc:`maklong`},{id:`kanopi`,label:`Lintas jambatan kanopi dengan Kak Ana`,main:!0,npc:`ana`},{id:`gamelan`,label:`Main gamelan dengan Pak Ngah`,main:!0,npc:`ngah`},{id:`rimba`,label:`Jawab soalan Hari Rimba Abang Lan`,main:!0,npc:`lan`},{id:`tenun`,label:`Cuba tenun Pahang dengan Mak Engku`,main:!1,npc:`engku`},{id:`teh`,label:`Singgah gerai teh Cameron`,main:!1,npc:`siti`},{id:`riddle`,label:`Jawab teka-teki Atuk`,main:!0}],riddle:{pantun:[`Lotong bergayut di dalam hutan,`,`Melompat ke dahan pokok cengal;`,`Ikan sungai gulai tempoyak durian,`,`Masakan Pahang apa yang terkenal?`],en:`A leaf monkey swings in the forest, / Leaping to a cengal branch; / River fish in durian tempoyak curry, / Which Pahang dish is famous?`,answer:`patin`,hint:`Baca pantun sekali lagi: ikan sungai apa yang dimasak dengan tempoyak?`,requires:[`rimba`],rewardItem:`geran`},start:{flag:`lanStart`,hint:`Jumpa Abang Lan di Pusat Pelawat`,npc:`lan`},arrive:Ff,ending:Zf,buddy:{id:`ijat`,speaker:`ijat`,at:[9.5,15.5],look:Qf.ijat,rules:[]},npcs:[{id:`lan`,speaker:`lan`,at:[0,2.7],look:Qf.lan,rules:[{if:{notFlags:[`lanStart`]},lines:Lf,then:[{do:`flag`,id:`lanStart`}]},{if:{tasks:[`loghat`,`patin`,`kanopi`,`gamelan`],notTasks:[`rimba`]},lines:[jf(`lan`,`Semua dah siap! Sekarang soalan Hari Rimba.`,`All done! Now the Forest Day questions.`)],then:[{do:`minigame`,winLines:zf,game:{kind:`dialect`,title:`Soalan Hari Rimba`,speakerLabel:`Abang Lan bertanya:`,hint:`Ingat adat hutan!`,intro:`Jawab soalan Abang Lan tentang Taman Negara.`,rounds:[{line:jf(`lan`,`Di Taman Negara, apa yang boleh kita ambil?`,`What may we take in Taman Negara?`),question:`Pilih jawapan:`,options:[`Bunga dan buah hutan`,`Gambar sahaja`,`Anak burung`],answer:1,why:`Ambil gambar sahaja, tinggalkan jejak kaki sahaja.`},{line:jf(`lan`,`Kalau terserempak gajah liar, apa patut buat?`,`What should you do if you meet a wild elephant?`),question:`Pilih jawapan:`,options:[`Kejar dan ambil swafoto`,`Baling makanan`,`Jauhkan diri dengan tenang dan beritahu renjer`],answer:2,why:`Haiwan liar perlukan ruang. Renjer tahu apa nak buat.`},{line:jf(`lan`,`Masyarakat mana yang sudah lama tinggal di hutan Taman Negara?`,`Which community has long lived in the Taman Negara forest?`),question:`Pilih jawapan:`,options:[`Orang Asli Batek`,`Orang Iban`,`Orang Bajau`],answer:0,why:`Orang Asli Batek mengenali hutan ini turun-temurun.`},{line:jf(`lan`,`Kenapa sampah tak boleh ditinggalkan di hutan?`,`Why must rubbish never be left in the forest?`),question:`Pilih jawapan:`,options:[`Sebab sampah berat`,`Haiwan boleh termakan dan sakit`,`Supaya hutan nampak kosong`],answer:1,why:`Plastik dan sisa makanan membahayakan haiwan.`}]},win:[{do:`task`,id:`rimba`},{do:`card`,id:`hutan`},{do:`item`,id:`duta`},{do:`journal`,tab:`riddle`}]}]},{if:{tasks:[`rimba`]},lines:[jf(`lan`,`Duta Rimba! Jaga hutan kita, ya.`,`Forest Ambassador! Look after our forest.`)]},{lines:Rf}]},{id:`mail`,speaker:`mail`,at:[7.4,-24.2],face:-1.2,look:Qf.mail,rules:[$f(`mail`,`Jumpa Abang Lan dulu di Pusat Pelawat, dia ada tugas untuk kamu.`,`See Abang Lan at the Visitor Centre first, he has jobs for you.`),{if:{notTasks:[`loghat`]},lines:Bf,then:[{do:`minigame`,winLines:Vf,game:{kind:`dialect`,title:`Kecek Loghat Pahang`,speakerLabel:`Pak Mail berkata:`,intro:`Pak Mail cakap loghat Pahang. Pilih maksud yang betul.`,rounds:[{line:Af(`mail`,`Ape kabo kome?`,`Apa khabar kamu?`,`How are you?`,[`kabo`,`kome`]),question:`Apa maksud Pak Mail?`,options:[`Kamu nak ke mana?`,`Apa khabar kamu?`,`Siapa nama kamu?`],answer:1,why:`"Ape kabo?" = apa khabar? "Kome" = kamu.`},{line:Af(`mail`,`Ngape kome datang awal sangat?`,`Kenapa kamu datang awal sangat?`,`Why did you come so early?`,[`ngape`]),question:`Apa maksud "ngape"?`,options:[`bila`,`kenapa`,`dengan siapa`],answer:1,why:`"Ngape" = kenapa.`},{line:Af(`mail`,`Deme semua dah tunggu di Pusat Pelawat.`,`Mereka semua dah tunggu di Pusat Pelawat.`,`They are all waiting at the Visitor Centre.`,[`deme`]),question:`Siapa "deme"?`,options:[`mereka`,`kami`,`kamu`],answer:0,why:`"Deme" = mereka.`},{line:Af(`mail`,`Kome nak naik bot pukul berape?`,`Kamu nak naik bot pukul berapa?`,`What time do you want the boat?`,[`kome`]),question:`Pilih jawapan yang sopan:`,options:[`"Lepas Hari Rimba, Pak Mail. Terima kasih!"`,`"Bila-bila lah!"`,`"Saya tak nak bot buruk ni."`],answer:0,why:`Jawab dengan sopan, orang tua pun senang hati.`}]},win:[{do:`task`,id:`loghat`},{do:`card`,id:`loghat`}]}]},{lines:Vf}]},{id:`maklong`,speaker:`maklong`,at:[-6,-18.6],look:Qf.maklong,rules:[$f(`maklong`,`Restoran buka tengah hari. Jumpa Abang Lan dulu!`,`The restaurant opens at noon. See Abang Lan first!`),{if:{notTasks:[`patin`]},lines:Hf,then:[{do:`minigame`,winLines:Uf,game:{kind:`sequence`,title:`Masak Patin Tempoyak`,winText:`Kuah kuning tempoyak yang wangi. Patin masak tempoyak siap!`,intro:`Susun langkah memasak patin masak tempoyak.`,steps:[`Bersihkan ikan patin dan potong`,`Tumbuk cili api, kunyit dan bawang`,`Masukkan tempoyak dan bahan tumbuk ke dalam periuk berair`,`Didihkan kuah`,`Masukkan ikan patin dan daun kunyit`,`Masak perlahan sampai ikan empuk`]},win:[{do:`task`,id:`patin`},{do:`card`,id:`patin`}]}]},{lines:Uf}]},{id:`ana`,speaker:`ana`,at:[-17,3],look:Qf.ana,rules:[$f(`ana`,`Jambatan kanopi belum dibuka. Jumpa Abang Lan dulu.`,`The canopy walk is not open yet. See Abang Lan first.`),{if:{notTasks:[`kanopi`]},lines:Wf,then:[{do:`minigame`,winLines:Gf,game:{kind:`balance`,title:`Jambatan Kanopi`,intro:`Kamu berjalan sendiri. Bila angin datang, condong ke arah bertentangan dengan ◀ ▶. Bila haiwan muncul, tekan 📷 atau ketik haiwan itu!`,seconds:75,spots:[`Tenuk (Tapir)`,`Lotong`,`Kuang Raya`],need:3},win:[{do:`task`,id:`kanopi`},{do:`card`,id:`kanopi`}]}]},{lines:Gf}]},{id:`ngah`,speaker:`ngah`,at:[14,13.2],look:Qf.ngah,rules:[$f(`ngah`,`Kami berlatih untuk Hari Rimba. Jumpa Abang Lan dulu, nanti datang dengar.`,`We are rehearsing for Forest Day. See Abang Lan first, then come listen.`),{if:{notTasks:[`gamelan`]},lines:Kf,then:[{do:`minigame`,winLines:qf,game:{kind:`rhythm`,title:`Gamelan Melayu`,intro:`Tekan GONG bila bulatan biru sampai ke garis, SARON bila bulatan kuning sampai.`,bpm:84,keys:[`GONG`,`SARON`],pass:.65,dancer:`gamelan`,pattern:`L...P.P.P...L...P.P.P...L...P...P.P.L...P...P.P.P...L...P.P...L...`},win:[{do:`task`,id:`gamelan`},{do:`card`,id:`gamelan`}]}]},{lines:qf}]},{id:`pemain1`,speaker:`pemain`,at:[12.6,9.6],look:Qf.pemain,rules:[{lines:[jf(`pemain`,`Gong besar dipukul perlahan. Bunyinya dalam dan panjang.`,`The big gong is struck softly. Its sound is deep and long.`)]}]},{id:`pemain2`,speaker:`pemain`,at:[15.4,9.6],look:Qf.pemain,rules:[{lines:[jf(`pemain`,`Saron ni macam piano kecil daripada logam.`,`The saron is like a little metal piano.`)]}]},{id:`engku`,speaker:`engku`,at:[22.4,7.6],face:-1.57,look:Qf.engku,rules:[{if:{notTasks:[`tenun`]},lines:Jf,then:[{do:`minigame`,winLines:[jf(`engku`,`Kemas! Benang sutera kamu tak berselirat langsung.`,`Neat! Your silk threads are not tangled at all.`)],game:{kind:`pattern`,title:`Tenun Pahang`,winText:`Corak petak tenun Pahang kamu kemas dan seimbang!`,intro:`Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Padankan corak petak tenun Pahang!`,motif:`Corak Petak`,target:[`#.#.#.#`,`.#####.`,`##...##`,`.#.#.#.`,`##...##`,`.#####.`,`#.#.#.#`]},win:[{do:`task`,id:`tenun`},{do:`card`,id:`tenun`}]}]},{lines:[jf(`engku`,`Datanglah ke Pulau Keladi, tengok kami menenun.`,`Come to Pulau Keladi to watch us weave.`)]}]},{id:`siti`,speaker:`siti`,at:[24,11.8],look:Qf.siti,rules:[{if:{notTasks:[`teh`]},lines:Yf,then:[{do:`task`,id:`teh`},{do:`item`,id:`teh`}]},{lines:[jf(`siti`,`Teh panas pagi-pagi, nikmat!`,`Hot tea in the morning, wonderful!`)]}]},{id:`misteri`,speaker:`misteri`,at:[28,-6],face:.5,look:Qf.misteri,secret:!0,rules:[{if:{notFlags:[`misteri`]},lines:Xf,then:[{do:`flag`,id:`misteri`},{do:`item`,id:`misteri`}]},{lines:[jf(`misteri`,`Tenuk! Saya cari tenuk!`,`Tapirs! I am looking for tapirs!`)]}]}],triggers:[{id:`long`,at:[-11,6],radius:3.5,if:{notFlags:[`longSeen`]},lines:If,then:[{do:`flag`,id:`longSeen`}],actor:{look:ld,at:[-15,8]}}],world:{half:[34,20],ground:`#6FB54E`,sand:`#B89466`,seaZ:-12,water:[`#9AA86A`,`#4E6A3E`],walkways:[{x:[5,7.1],z:[-23.3,-10]},{x:[4.9,7.9],z:[-24.9,-22.8]},{x:[-6.6,-5.4],z:[-14.2,-10]},{x:[-10.5,-1.5],z:[-20,-14]}],spawn:[8,16],flag:[3.4,13.4],sky:[`#A8DDE8`,`#FFF0C8`],paths:[[[8,16],[8,8],[0,6]],[[0,6],[-15.5,5]],[[0,6],[6,-10.5]],[[0,6],[-6,-10.5]],[[8,8],[14,14.6]],[[14,14.6],[22,10]]],props:[{kind:`stall`,at:[0,4],color:`#4E7A3A`,label:`Pusat Pelawat Taman Negara`},{kind:`sign`,at:[4.5,9],label:`Taman Negara`},{kind:`car`,at:[5.6,17],rot:.3},{kind:`jetty`,at:[6,-11],scale:.7},{kind:`boat`,at:[9.6,-23.4],rot:.15,scale:1.1,color:`#7A4B2A`},{kind:`boat`,at:[14,-17],rot:-.3,scale:1,color:`#3D93F0`},{kind:`rakit`,at:[-6,-17],color:`#6E2F1C`,label:`Restoran Terapung`},{kind:`forestBank`,at:[0,-36]},{kind:`canopy`,at:[-12,-30],scale:1.2},{kind:`sign`,at:[-14,7.2],label:`Jambatan Kanopi`},{kind:`canopy`,at:[-25,0]},{kind:`tallTree`,at:[-30,-7]},{kind:`tallTree`,at:[-20,-6.5]},{kind:`tallTree`,at:[-31,9]},{kind:`tallTree`,at:[-22,12]},{kind:`tallTree`,at:[-15,-4]},{kind:`tallTree`,at:[-28,16]},{kind:`bamboo`,at:[-11,12]},{kind:`bamboo`,at:[-18,15]},{kind:`wakaf`,at:[14,9.6]},{kind:`gong`,at:[14,8.4],y:.7},{kind:`loom`,at:[24,7.6],color:`#5A2A6E`},{kind:`stall`,at:[24,13],color:`#12804A`,label:`Teh Cameron Highlands`},{kind:`stiltHouse`,at:[24,-2],rot:-.2,color:`#A0673A`},{kind:`stiltHouse`,at:[32,3],rot:-.4,color:`#B9773F`},{kind:`tree`,at:[12,-6],scale:1.6},{kind:`tree`,at:[30,14],scale:1.8},{kind:`tree`,at:[-4,15],scale:1.6},{kind:`tree`,at:[18,18],scale:1.5},{kind:`tree`,at:[-8,-7],scale:1.4},{kind:`lamp`,at:[-3,8]},{kind:`lamp`,at:[11,7]},{kind:`rock`,at:[-14,-11.2]},{kind:`rock`,at:[18,-11.4]}]}},tp=(e,t,n,r,i)=>({who:e,text:t,bm:n,en:r,dialect:!0,learn:i}),J=(e,t,n)=>({who:e,text:t,en:n}),np={kamek:{word:`kamek`,bm:`saya`,en:`I / me`,note:`Bahasa Sarawak`},kitak:{word:`kitak`,bm:`kamu`,en:`you`,note:`Bahasa Sarawak`},sik:{word:`sik`,bm:`tidak / tak`,en:`not`,note:`Bahasa Sarawak`},tok:{word:`tok`,bm:`ini`,en:`this`,note:`Bahasa Sarawak`},sitok:{word:`sitok`,bm:`sini`,en:`here`,note:`Bahasa Sarawak`},mok:{word:`mok`,bm:`nak / mahu`,en:`want`,note:`Bahasa Sarawak`},nyaman:{word:`nyaman`,bm:`sedap`,en:`tasty`,note:`Bahasa Sarawak. Bukan "selesa"!`},kenak:{word:`kenak`,bm:`kenapa`,en:`why`,note:`Bahasa Sarawak`},kinek:{word:`kinek`,bm:`sekarang`,en:`now`,note:`Bahasa Sarawak`},polah:{word:`polah`,bm:`buat`,en:`do / make`,note:`Bahasa Sarawak`},namaberita:{word:`Nama berita`,bm:`Apa khabar?`,en:`How are you?`,note:`Iban`},nuan:{word:`nuan`,bm:`kamu`,en:`you`,note:`Iban`},datai:{word:`datai`,bm:`datang`,en:`come`,note:`Iban. "Selamat datai" = selamat datang`},aram:{word:`aram`,bm:`jom / mari`,en:`let's go`,note:`Iban`},kitai:{word:`kitai`,bm:`kita`,en:`we / us`,note:`Iban`},panjai:{word:`panjai`,bm:`panjang`,en:`long`,note:`Iban. "Rumah panjai" = rumah panjang`},gayu:{word:`Gayu guru, gerai nyamai`,bm:`Panjang umur, sihat dan sejahtera`,en:`Long life, good health, well-being`,note:`Ucapan Gawai (Iban)`}},rp=[{id:`pansoh`,cat:`Makanan`,title:`Manok Pansoh`,color:`#FF7B22`,glyph:`🎋`,bm:`Ayam dimasak di dalam buluh bersama serai, halia, bawang dan daun ubi, kemudian dibakar atas api. Hidangan Iban untuk hari istimewa.`,en:`Chicken cooked inside bamboo with lemongrass, ginger, shallots and tapioca leaves over an open fire. An Iban dish for special days.`},{id:`loghat`,cat:`Loghat`,title:`Bahasa Sarawak & Iban`,color:`#18B5C6`,glyph:`💬`,bm:`Sarawak ada puluhan bahasa. Bahasa Melayu Sarawak: "kamek" (saya), "kitak" (kamu), "sik" (tak). Bahasa Iban: "Nama berita?" (apa khabar?).`,en:`Sarawak has dozens of languages. Sarawak Malay: "kamek" (I), "kitak" (you), "sik" (not). Iban: "Nama berita?" (how are you?).`},{id:`puakumbu`,cat:`Pakaian / Kraf`,title:`Pua Kumbu`,color:`#7A2A1C`,glyph:`🧶`,bm:`Kain tenunan wanita Iban. Benang diikat dan dicelup dahulu sebelum ditenun, jadi motifnya muncul ketika menenun. Digunakan dalam upacara penting.`,en:`Cloth woven by Iban women. Threads are tied and dyed before weaving, so the motif appears as it is woven. Used in important ceremonies.`},{id:`ngajat`,cat:`Seni / Permainan`,title:`Tarian Ngajat`,color:`#8E1F3A`,glyph:`🪶`,bm:`Tarian pahlawan Iban mengikut rentak gendang dan gong. Penari memakai pakaian tradisional dan topi berhias bulu burung.`,en:`The Iban warrior dance, performed to drums and gongs, with traditional dress and a feathered headdress.`},{id:`rumahpanjang`,cat:`Seni Bina`,title:`Rumah Panjang`,color:`#9257F2`,glyph:`🛖`,bm:`Rumah panjai (Iban) dibina atas tiang. Setiap keluarga ada bilik sendiri di sebalik satu pintu. Ruai ialah galeri panjang yang dikongsi; tanju ialah beranda terbuka.`,en:`A longhouse on stilts. Each family has its own bilik behind one door. The ruai is the shared gallery; the tanju is the open deck.`},{id:`gawai`,cat:`Perayaan / Adat`,title:`Hari Gawai`,color:`#12804A`,glyph:`🌾`,bm:`Pesta menuai masyarakat Dayak, disambut setiap 1 Jun. Ucapannya: "Gayu guru, gerai nyamai" (panjang umur, sihat dan sejahtera).`,en:`The Dayak harvest festival, celebrated every 1 June. The greeting: "Gayu guru, gerai nyamai" (long life, health and well-being).`}],ip=[{id:`rumah12`,title:`Rumah Tiang Dua Belas`,from:`Terengganu`,glyph:`🏠`},{id:`minang`,title:`Rumah Minangkabau`,from:`Negeri Sembilan`,glyph:`🏯`},{id:`rumahmelaka`,title:`Rumah Melaka`,from:`Melaka`,glyph:`🏡`}],ap=[J(`narrator`,`Hulu sungai, Sarawak. Bot panjang berhenti di pengkalan rumah panjai.`,`Upriver, Sarawak. The longboat stops at the longhouse landing.`),tp(`usop`,`Sampai dah! Tok lah rumah panjai Iban.`,`Sudah sampai! Inilah rumah panjang Iban.`,`We're here! This is an Iban longhouse.`,[`tok`,`panjai`]),tp(`jimbai`,`Nama berita? Aku Jimbai. Nuan cucu Tok Ali, kah?`,`Apa khabar? Saya Jimbai. Kamu cucu Tok Ali, ya?`,`How are you? I'm Jimbai. Are you Tok Ali's grandkid?`,[`namaberita`,`nuan`]),tp(`jimbai`,`Esok Hari Gawai! Aram, kitai jumpa Tuai Rumah.`,`Esok Hari Gawai! Jom, kita jumpa Ketua Rumah Panjang.`,`Tomorrow is Gawai! Let's go meet the headman.`,[`aram`]),J(`jimbai`,`Tuai Rumah ialah ketua rumah panjai. Naik tangga kayu tu, dia ada di ruai.`,`The Tuai Rumah is the headman. Climb that log ladder, he is on the ruai.`)],op=[J(`long`,`Hah! Aku dah tanya AI. Jawapan teka-teki Sarawak ialah... PATUNG KUCING! Sebab Kuching tu kucing!`,`Ha! I asked AI. The Sarawak answer is... THE CAT STATUE! Because Kuching means cat!`),J(`narrator`,`*Ting!* Mesej suara daripada Atuk: "Salah lagi, Long."`,`*Ding!* Voice note from Atuk: "Wrong again, Long."`),J(`long`,`Atuk ni ada CCTV ke?! Takpe, aku pergi Sabah!`,`Does Atuk have CCTV?! Fine, I am off to Sabah!`),tp(`jimbai`,`Sepupu nuan tu lucu.`,`Sepupu kamu tu kelakar.`,`Your cousin is funny.`)],sp=[tp(`tuai`,`Selamat datai! Nama berita, cucu Tok Ali? Tok Ali kawan lama aku.`,`Selamat datang! Apa khabar, cucu Tok Ali? Tok Ali kawan lama saya.`,`Welcome! How are you, Tok Ali's grandchild? Tok Ali is an old friend.`,[`datai`]),J(`tuai`,`Rumah panjai ini ada tiga puluh pintu. Satu pintu, satu keluarga, satu bilik.`,`This longhouse has thirty doors. One door, one family, one bilik.`),J(`tuai`,`Galeri panjang di depan bilik ini namanya ruai: tempat kami berkumpul dan menyambut tetamu. Di luar ada tanju untuk menjemur padi.`,`The long gallery in front of the bilik is the ruai, where we gather and welcome guests. Outside is the tanju for drying padi.`),J(`tuai`,`Esok Gawai, pesta menuai. Sebelum tolong kami, jawab soalan aku dulu!`,`Tomorrow is Gawai, the harvest festival. Before you help, answer my questions!`)],cp=[J(`tuai`,`Pandai! Sekarang tolong Inik tenun pua kumbu, Indai Rinda masak manok pansoh, dan Jalong berlatih ngajat.`,`Clever! Now help Inik weave pua kumbu, Indai Rinda cook manok pansoh, and Jalong practise the ngajat.`),J(`jimbai`,`Abang Usop di pengkalan pun boleh ajar bahasa Sarawak. Tuai Rumah mahu semua siap sebelum Gawai!`,`Abang Usop at the landing can teach you Sarawak Malay too. The headman wants everything ready before Gawai!`)],lp=[J(`tuai`,`Lagi sikit! Bantu Inik, Indai Rinda dan Jalong. Jangan lupa belajar bahasa dengan Abang Usop.`,`Almost there! Help Inik, Indai Rinda and Jalong. And learn some Sarawak Malay with Abang Usop.`)],up=[J(`tuai`,`Semua dah siap. Selamat Hari Gawai! Gayu guru, gerai nyamai!`,`Everything is ready. Happy Gawai! Long life, good health, well-being!`),J(`narrator`,`Gong berbunyi. Jalong menari ngajat di ruai. Manok pansoh dihidang. Pua kumbu baru digantung.`,`The gongs sound. Jalong dances the ngajat on the ruai. Manok pansoh is served. The new pua kumbu is hung.`),J(`jimbai`,`Tok Ali pesan: jawapan teka-teki Sarawak ada depan mata nuan. Buka Buku Atuk!`,`Tok Ali said the Sarawak answer is right in front of you. Open Atuk's journal!`)],dp=[tp(`usop`,`Kitak mok belajar bahasa Sarawak? Kamek ajar sikit-sikit.`,`Kamu nak belajar bahasa Sarawak? Saya ajar sikit-sikit.`,`Want to learn Sarawak Malay? I will teach you a little.`,[`kitak`,`kamek`,`mok`])],fp=[tp(`usop`,`Pandai kitak! Macam orang Kuching dah.`,`Pandai kamu! Macam orang Kuching dah.`,`Clever! You sound like someone from Kuching already.`)],pp=[J(`inik`,`Inik tenun pua kumbu untuk Gawai. Benangnya diikat dan dicelup dulu, baru ditenun.`,`I am weaving pua kumbu for Gawai. The threads are tied and dyed first, then woven.`),J(`inik`,`Ini motif buaya. Kiri dan kanan mesti sama. Cuba!`,`This is a crocodile motif. Left and right must match. Try it!`)],mp=[J(`inik`,`Bagus, cucu. Pua kumbu ni akan digantung di ruai masa Gawai.`,`Well done, child. This pua kumbu will hang on the ruai at Gawai.`)],hp=[J(`rinda`,`Gawai mesti ada manok pansoh! Ayam dimasak dalam buluh atas api.`,`Gawai needs manok pansoh! Chicken cooked in bamboo over the fire.`),tp(`rinda`,`Nyaman bah... eh, itu orang Sabah cakap. Kami cakap "nyaman" saja!`,`Sedap... eh, "bah" itu orang Sabah cakap. Kami cakap "nyaman" saja!`,`Delicious... oops, "bah" is what Sabahans say. We just say "nyaman"!`,[`nyaman`])],gp=[J(`rinda`,`Bau serai dan buluh terbakar, itu bau Gawai!`,`Lemongrass and toasted bamboo: that is the smell of Gawai!`)],_p=[J(`jalong`,`Aku Jalong. Malam Gawai aku menari ngajat, tarian pahlawan Iban.`,`I'm Jalong. On Gawai night I dance the ngajat, the Iban warrior dance.`),J(`jalong`,`Ikut rentak: gong untuk LANGKAH, gendang untuk PUSING. Jom berlatih!`,`Follow the beat: gong to STEP, drum to TURN. Let us practise!`)],vp=[J(`jalong`,`Nuan ada semangat pahlawan!`,`You have a warrior spirit!`)],yp=[J(`lian`,`Saya Lian, orang Ulu dari suku Kenyah. Saya datang main sape untuk Gawai.`,`I'm Lian, an Orang Ulu from the Kenyah people. I came to play the sape for Gawai.`),J(`lian`,`Sape ialah alat muzik bertali seperti gitar, diukir daripada sebatang kayu. Bunyinya lembut macam air sungai.`,`The sape is a stringed instrument like a guitar, carved from a single piece of wood. It sounds soft, like river water.`),J(`jimbai`,`Di Sarawak, banyak kaum duduk dan raya sama-sama. Iban, Orang Ulu, Melayu, Cina, Bidayuh, Melanau...`,`In Sarawak many peoples live and celebrate together. Iban, Orang Ulu, Malay, Chinese, Bidayuh, Melanau...`)],bp=[J(`nyala`,`Padi kami ditanam di bukit, bukan di sawah. Namanya padi bukit.`,`We grow rice on the hills, not in flooded fields. It is called hill padi.`),J(`nyala`,`Gawai ialah tanda terima kasih selepas musim menuai. Ambil beras baru ni untuk Atuk kamu.`,`Gawai is a thank-you after the harvest. Take this new rice for your Atuk.`)],xp=[J(`misteri`,`Eh! Saya... pelancong dari Semenanjung. Datang tengok Gawai. Bukan Atuk!`,`Oh! I am... a tourist from the Peninsula. Here for Gawai. Not Atuk!`),tp(`jimbai`,`Pakcik tu sama macam yang nuan cerita di Terengganu, kan?`,`Pakcik tu sama macam yang kamu cerita di Terengganu, kan?`,`Is that the same uncle you told me about from Terengganu?`)],Sp=[J(`atuk`,`*Mesej suara* Gayu guru, gerai nyamai, cucu! Satu lagi kepingan geran untuk kamu.`,`*Voice note* Long life and good health, grandchild! Another deed piece for you.`),tp(`jimbai`,`Datai agi taun depan, ya! Kitai Gawai sama-sama.`,`Datang lagi tahun depan, ya! Kita sambut Gawai sama-sama.`,`Come again next year! We'll celebrate Gawai together.`,[`kitai`])],Cp={jimbai:{skin:`#B98257`,shirt:`#FFB224`,pants:`#2D2852`,hat:`none`,height:.86},usop:{skin:`#B07A55`,shirt:`#4F7BEA`,pants:`#3A3466`,hat:`songkok`,hatColor:`#160F2B`},tuai:{skin:`#A86C45`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`none`},inik:{skin:`#9E6A48`,shirt:`#7A2A1C`,pants:`#1E120C`,hat:`bun`,hatColor:`#D6D0F5`,height:.92},rinda:{skin:`#B07A55`,shirt:`#25C773`,pants:`#3A3466`,hat:`bun`,hatColor:`#2A1A10`},jalong:{skin:`#A86C45`,shirt:`#8E1F3A`,pants:`#1E120C`,hat:`feather`,hatColor:`#FFD24A`},lian:{skin:`#C08A60`,shirt:`#ECE9FA`,pants:`#3B3566`,hat:`cap`,hatColor:`#3D93F0`},nyala:{skin:`#9E6A48`,shirt:`#B06B00`,pants:`#5A2A10`,hat:`straw`,hatColor:`#E8C77A`},misteri:{skin:`#B07A55`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`,shades:!0}},wp=(e,t,n)=>({if:{notFlags:[`tuaiStart`]},lines:[J(e,t,n)]}),Tp={id:`sarawak`,name:`Sarawak`,tagline:`Bumi Kenyalang`,region:`Borneo`,travel:`✈️ Terbang ke Kuching, kemudian naik bot panjang ke hulu sungai...`,about:`Negeri terbesar di Malaysia, di Pulau Borneo. Rumah kepada puluhan kaum seperti Iban, Bidayuh, Melayu, Melanau, Cina dan Orang Ulu. Ibu negerinya Kuching dan lambangnya burung kenyalang.`,aboutEn:`Malaysia's largest state, on Borneo. Home to dozens of peoples including Iban, Bidayuh, Malay, Melanau, Chinese and Orang Ulu. Its capital is Kuching and its symbol is the hornbill.`,funFact:`Sarawak ialah negeri terbesar di Malaysia, hampir sama besar dengan seluruh Semenanjung!`,speakers:{jimbai:{name:`Jimbai`,color:`#FFB224`,initial:`J`,role:`Kawan Iban`},usop:{name:`Abang Usop`,color:`#4F7BEA`,initial:`U`,role:`Tekong Bot`},tuai:{name:`Tuai Rumah`,color:`#9257F2`,initial:`T`,role:`Ketua Rumah Panjai`},inik:{name:`Inik`,color:`#7A2A1C`,initial:`I`,role:`Penenun Pua Kumbu`},rinda:{name:`Indai Rinda`,color:`#25C773`,initial:`R`,role:`Tukang Masak`},jalong:{name:`Jalong`,color:`#8E1F3A`,initial:`J`,role:`Penari Ngajat`},lian:{name:`Lian`,color:`#3D93F0`,initial:`L`,role:`Pemain Sape (Kenyah)`},nyala:{name:`Apai Nyala`,color:`#B06B00`,initial:`N`,role:`Petani Padi Bukit`}},kamus:np,cards:rp,decoys:ip,items:[{id:`sape`,title:`Lagu Sape`,glyph:`🎸`,bm:`Lian main sape, alat muzik bertali Orang Ulu, untuk Gawai.`},{id:`padi`,title:`Beras Baru`,glyph:`🌾`,bm:`Beras padi bukit dari tuaian tahun ini.`},{id:`misteri`,title:`Pakcik Misteri`,glyph:`🕶️`,bm:`Pakcik bersongkok itu lagi. Kenapa dia ada di semua negeri?`},{id:`geran`,title:`Kepingan Geran (Sarawak)`,glyph:`🗺️`,bm:`Kepingan geran tanah Atuk dari Bumi Kenyalang.`}],tasks:[{id:`rumah`,label:`Kenali rumah panjai dengan Tuai Rumah`,main:!0,npc:`tuai`},{id:`bot`,label:`Belajar bahasa Sarawak dengan Abang Usop`,main:!0,npc:`usop`},{id:`pua`,label:`Tenun pua kumbu dengan Inik`,main:!0,npc:`inik`},{id:`pansoh`,label:`Masak manok pansoh dengan Indai Rinda`,main:!0,npc:`rinda`},{id:`ngajat`,label:`Berlatih ngajat dengan Jalong`,main:!0,npc:`jalong`},{id:`gawai`,label:`Sambut Gawai bersama Tuai Rumah`,main:!0,npc:`tuai`},{id:`sape`,label:`Dengar sape Orang Ulu`,main:!1,npc:`lian`},{id:`padi`,label:`Lawat ladang padi bukit`,main:!1,npc:`nyala`},{id:`riddle`,label:`Jawab teka-teki Atuk`,main:!0}],riddle:{pantun:[`Kenyalang terbang di langit biru,`,`Hinggap sebentar di dahan meranti;`,`Satu bumbung tiga puluh pintu,`,`Rumah apakah cucu cari?`],en:`A hornbill flies in the blue sky, / Rests a while on a meranti branch; / One roof, thirty doors, / Which house are you looking for?`,answer:`rumahpanjang`,hint:`Baca pantun sekali lagi: rumah apa yang ada satu bumbung tapi tiga puluh pintu?`,requires:[`gawai`],rewardItem:`geran`},start:{flag:`tuaiStart`,hint:`Naik ke rumah panjai, jumpa Tuai Rumah di ruai`,npc:`tuai`},arrive:ap,ending:Sp,buddy:{id:`jimbai`,speaker:`jimbai`,at:[21.6,-20.5],look:Cp.jimbai,rules:[]},npcs:[{id:`tuai`,speaker:`tuai`,at:[0,.6],look:Cp.tuai,rules:[{if:{notFlags:[`tuaiStart`]},lines:sp,then:[{do:`flag`,id:`tuaiStart`},{do:`minigame`,winLines:cp,game:{kind:`dialect`,title:`Kenali Rumah Panjai`,speakerLabel:`Tuai Rumah bertanya:`,hint:`Ingat apa Tuai Rumah cerita!`,intro:`Jawab soalan Tuai Rumah tentang rumah panjai.`,rounds:[{line:J(`tuai`,`Satu pintu dalam rumah panjai untuk siapa?`,`Who is one door of the longhouse for?`),question:`Pilih jawapan:`,options:[`Seorang tetamu`,`Satu keluarga`,`Haiwan peliharaan`],answer:1,why:`Setiap keluarga ada bilik sendiri di sebalik satu pintu.`},{line:J(`tuai`,`Di mana semua keluarga berkumpul dan menyambut tetamu?`,`Where do all the families gather and welcome guests?`),question:`Pilih jawapan:`,options:[`Di ruai`,`Di dalam bilik`,`Di dalam bot`],answer:0,why:`Ruai ialah galeri panjang berbumbung yang dikongsi semua.`},{line:J(`tuai`,`Tanju digunakan untuk apa?`,`What is the tanju used for?`),question:`Pilih jawapan:`,options:[`Memasak`,`Menyimpan perahu`,`Menjemur padi dan pakaian`],answer:2,why:`Tanju ialah beranda terbuka di luar ruai.`},{line:J(`tuai`,`Kenapa rumah panjai dibina tinggi atas tiang?`,`Why is the longhouse built high on stilts?`),question:`Pilih jawapan:`,options:[`Supaya selamat daripada banjir dan binatang liar`,`Supaya nampak dari kapal terbang`,`Sebab tanah sudah habis`],answer:0,why:`Rumah tinggi lebih selamat dan sejuk di tepi sungai.`}]},win:[{do:`task`,id:`rumah`},{do:`card`,id:`rumahpanjang`}]}]},{if:{notTasks:[`rumah`]},lines:[J(`tuai`,`Cuba jawab soalan aku sekali lagi.`,`Try my questions again.`)],then:[{do:`flag`,id:`tuaiStart`},{do:`minigame`,winLines:cp,game:{kind:`dialect`,title:`Kenali Rumah Panjai`,speakerLabel:`Tuai Rumah bertanya:`,hint:`Ingat apa Tuai Rumah cerita!`,intro:`Jawab soalan Tuai Rumah tentang rumah panjai.`,rounds:[{line:J(`tuai`,`Satu pintu dalam rumah panjai untuk siapa?`,`Who is one door of the longhouse for?`),question:`Pilih jawapan:`,options:[`Seorang tetamu`,`Satu keluarga`,`Haiwan peliharaan`],answer:1,why:`Setiap keluarga ada bilik sendiri di sebalik satu pintu.`},{line:J(`tuai`,`Di mana semua keluarga berkumpul dan menyambut tetamu?`,`Where do all the families gather and welcome guests?`),question:`Pilih jawapan:`,options:[`Di ruai`,`Di dalam bilik`,`Di dalam bot`],answer:0,why:`Ruai ialah galeri panjang berbumbung yang dikongsi semua.`}]},win:[{do:`task`,id:`rumah`},{do:`card`,id:`rumahpanjang`}]}]},{if:{tasks:[`bot`,`pua`,`pansoh`,`ngajat`],notTasks:[`gawai`]},lines:up,then:[{do:`task`,id:`gawai`},{do:`card`,id:`gawai`},{do:`journal`,tab:`riddle`}]},{if:{tasks:[`gawai`]},lines:[tp(`tuai`,`Gayu guru, gerai nyamai!`,`Panjang umur, sihat dan sejahtera!`,`Long life, good health, well-being!`,[`gayu`])]},{lines:lp}]},{id:`usop`,speaker:`usop`,at:[23.4,-24.3],face:-1.2,look:Cp.usop,rules:[{if:{notTasks:[`bot`]},lines:dp,then:[{do:`minigame`,winLines:fp,game:{kind:`dialect`,title:`Kecek Bahasa Sarawak`,speakerLabel:`Abang Usop berkata:`,intro:`Abang Usop cakap bahasa Melayu Sarawak. Pilih maksud yang betul.`,rounds:[{line:tp(`usop`,`Kitak dari mana? Kamek Usop.`,`Kamu dari mana? Saya Usop.`,`Where are you from? I am Usop.`,[`kitak`,`kamek`]),question:`Apa maksud "kitak"?`,options:[`kami`,`kamu`,`kita`],answer:1,why:`"Kitak" = kamu, "kamek" = saya.`},{line:tp(`usop`,`Sungai tok dalam, sik boleh mandi sitok.`,`Sungai ini dalam, tak boleh mandi di sini.`,`This river is deep, no swimming here.`,[`tok`,`sik`,`sitok`]),question:`Apa kata Abang Usop?`,options:[`Sungai ini dalam, tak boleh mandi di sini.`,`Sungai itu cetek, jom mandi.`,`Sungai ini ada banyak ikan.`],answer:0,why:`"Tok" = ini, "sik" = tak, "sitok" = sini.`},{line:tp(`usop`,`Kitak mok makan manok pansoh? Nyaman!`,`Kamu nak makan manok pansoh? Sedap!`,`Want to eat manok pansoh? Tasty!`,[`mok`,`nyaman`]),question:`Dalam bahasa Sarawak, "nyaman" bermaksud...`,options:[`selesa`,`sejuk`,`sedap`],answer:2,why:`Di Sarawak, "nyaman" bermaksud sedap, bukan selesa!`},{line:tp(`usop`,`Kenak kitak datang? Untuk Gawai kah?`,`Kenapa kamu datang? Untuk Gawai ke?`,`Why did you come? For Gawai?`,[`kenak`]),question:`Apa maksud "kenak"?`,options:[`kenapa`,`bila`,`siapa`],answer:0,why:`"Kenak" = kenapa.`},{line:tp(`usop`,`Kinek pegi naik rumah panjai. Polah baik-baik!`,`Sekarang pergi naik rumah panjang. Buat elok-elok!`,`Now go up to the longhouse. Do your best!`,[`kinek`,`polah`]),question:`Apa maksud "kinek" dan "polah"?`,options:[`nanti dan pakai`,`sekarang dan buat`,`tadi dan tolong`],answer:1,why:`"Kinek" = sekarang, "polah" = buat.`}]},win:[{do:`task`,id:`bot`},{do:`card`,id:`loghat`}]}]},{lines:[tp(`usop`,`Bot kamek tunggu sitok. Kitak polah baik-baik di rumah panjai!`,`Bot saya tunggu di sini. Kamu buat elok-elok di rumah panjang!`,`My boat waits here. Do your best at the longhouse!`)]}]},{id:`inik`,speaker:`inik`,at:[-10.7,.6],face:1.57,look:Cp.inik,rules:[wp(`inik`,`Jumpa Tuai Rumah dulu, cucu. Dia di tengah ruai.`,`See the headman first, child. He is in the middle of the ruai.`),{if:{notTasks:[`pua`]},lines:pp,then:[{do:`minigame`,winLines:mp,game:{kind:`pattern`,title:`Tenun Pua Kumbu`,winText:`Motif buaya pada pua kumbu kamu kemas dan seimbang!`,intro:`Tekan petak di sebelah kiri. Sebelah kanan jadi cermin. Padankan motif buaya!`,motif:`Buaya`,target:[`...#...`,`..###..`,`#.###.#`,`..###..`,`#.###.#`,`...#...`,`...#...`]},win:[{do:`task`,id:`pua`},{do:`card`,id:`puakumbu`}]}]},{lines:mp}]},{id:`rinda`,speaker:`rinda`,at:[-12.3,11],face:1.57,look:Cp.rinda,rules:[wp(`rinda`,`Naik jumpa Tuai Rumah dulu, nanti datang tolong aku masak.`,`Go up and see the headman first, then come help me cook.`),{if:{notTasks:[`pansoh`]},lines:hp,then:[{do:`minigame`,winLines:gp,game:{kind:`sequence`,title:`Masak Manok Pansoh`,winText:`Bau buluh dan serai memenuhi ruai. Manok pansoh siap!`,intro:`Susun langkah memasak manok pansoh ikut turutan.`,steps:[`Potong ayam kecil-kecil`,`Masukkan ayam ke dalam buluh bersama serai, halia dan bawang`,`Masukkan daun ubi`,`Tutup mulut buluh dengan daun`,`Bakar buluh atas api`,`Pusing buluh supaya masak rata`,`Tuang ke dalam mangkuk dan hidang`]},win:[{do:`task`,id:`pansoh`},{do:`card`,id:`pansoh`}]}]},{lines:gp}]},{id:`jalong`,speaker:`jalong`,at:[8.4,3.6],look:Cp.jalong,rules:[wp(`jalong`,`Tuai Rumah tengah tunggu kamu di ruai.`,`The headman is waiting for you on the ruai.`),{if:{notTasks:[`ngajat`]},lines:_p,then:[{do:`minigame`,winLines:vp,game:{kind:`rhythm`,title:`Tarian Ngajat`,intro:`Tekan LANGKAH bila bulatan biru sampai ke garis, PUSING bila bulatan kuning sampai.`,bpm:92,keys:[`LANGKAH`,`PUSING`],pass:.65,dancer:`ngajat`,pattern:`L...L...L...P...L...L...P...P...L.L.L...P...L...P...L.L.P...P...L...L.P.P...`},win:[{do:`task`,id:`ngajat`},{do:`card`,id:`ngajat`}]}]},{lines:vp}]},{id:`lian`,speaker:`lian`,at:[-5,3.6],look:Cp.lian,rules:[{if:{notTasks:[`sape`]},lines:yp,then:[{do:`task`,id:`sape`},{do:`item`,id:`sape`}]},{lines:[J(`lian`,`Datang dengar sape masa malam Gawai nanti!`,`Come and hear the sape on Gawai night!`)]}]},{id:`nyala`,speaker:`nyala`,at:[16.8,12.6],face:1.57,look:Cp.nyala,rules:[{if:{notTasks:[`padi`]},lines:bp,then:[{do:`task`,id:`padi`},{do:`item`,id:`padi`}]},{lines:[J(`nyala`,`Musim depan, datang tolong tanam padi bukit!`,`Next season, come help plant hill padi!`)]}]},{id:`misteri`,speaker:`misteri`,at:[-20.2,-6.6],face:.5,look:Cp.misteri,secret:!0,rules:[{if:{notFlags:[`misteri`]},lines:xp,then:[{do:`flag`,id:`misteri`},{do:`item`,id:`misteri`}]},{lines:[J(`misteri`,`Pelancong! Saya pelancong!`,`A tourist! I am a tourist!`)]}]}],triggers:[{id:`long`,at:[20,4],radius:3.6,if:{notFlags:[`longSeen`]},lines:op,then:[{do:`flag`,id:`longSeen`}],actor:{look:ld,at:[17,6.5]}}],world:{half:[36,22],ground:`#6DB04C`,sand:`#B89466`,seaZ:-12,water:[`#8FA36A`,`#46663F`],walkways:[{x:[21,23.1],z:[-23.3,-10]},{x:[20.9,23.9],z:[-24.9,-22.8]}],spawn:[22.2,-23.4],flag:[25.4,-9.4],sky:[`#9BD3E8`,`#FFE8C2`],paths:[[[22,-11],[22,8.6],[0,8.6],[0,7.4]],[[0,8.6],[-10,10.4]],[[22,8.6],[17.5,12]]],props:[{kind:`longhouse`,at:[0,0]},{kind:`loom`,at:[-9.1,.6],y:1.8,color:`#7A2A1C`},{kind:`gong`,at:[10.8,3.7],y:1.7},{kind:`forestBank`,at:[0,-36]},{kind:`jetty`,at:[22,-11],scale:.7},{kind:`boat`,at:[25.6,-23.4],rot:.15,scale:1.1,color:`#7A4B2A`},{kind:`boat`,at:[18.2,-16],rot:-.2,scale:.9,color:`#5A3A20`},{kind:`firepit`,at:[-10.4,11]},{kind:`bamboo`,at:[-16,13]},{kind:`bamboo`,at:[-20.5,9.5]},{kind:`bamboo`,at:[-27,14]},{kind:`padi`,at:[25,14.5]},{kind:`tree`,at:[-30,-4],scale:1.4},{kind:`tree`,at:[30,-5],scale:1.5},{kind:`tree`,at:[-33,9],scale:1.6},{kind:`tree`,at:[33,4],scale:1.3},{kind:`tree`,at:[8,17],scale:1.4},{kind:`tree`,at:[-4,18],scale:1.2},{kind:`tree`,at:[-24,19],scale:1.5},{kind:`tree`,at:[12,-8],scale:1.1},{kind:`palm`,at:[-28,-9.5]},{kind:`palm`,at:[31,-9.6]},{kind:`palm`,at:[-12,-9.8]},{kind:`flowers`,at:[-3,10.5]},{kind:`flowers`,at:[4,10.5]},{kind:`rock`,at:[-6,-11]},{kind:`rock`,at:[8,-11.2]}]}},Ep=(e,t,n,r,i)=>({who:e,text:t,bm:n,en:r,dialect:!0,learn:i}),Dp=(e,t,n)=>({who:e,text:t,en:n}),Op={mung:{word:`mung`,bm:`kamu`,en:`you`},nok:{word:`nok`,bm:`nak / hendak`,en:`want`},gi:{word:`gi`,bm:`pergi`,en:`go`},hok:{word:`hok`,bm:`yang`,en:`which / that`},molek:{word:`molek`,bm:`elok, cantik`,en:`nice, good`},dok:{word:`dok`,bm:`tidak / tak`,en:`not`},sokmo:{word:`sokmo`,bm:`selalu`,en:`always`},ikang:{word:`ikang`,bm:`ikan`,en:`fish`,note:`Bunyi -an jadi -ang`},santang:{word:`santang`,bm:`santan`,en:`coconut milk`,note:`Bunyi -an jadi -ang`},kertah:{word:`kertah`,bm:`kertas`,en:`paper`,note:`Bunyi -as jadi -ah`},bakpe:{word:`bakpe`,bm:`kenapa`,en:`why`},gane:{word:`gane`,bm:`bagaimana`,en:`how`},sedak:{word:`sedak`,bm:`sedap`,en:`tasty`},mane:{word:`mane`,bm:`mana`,en:`where`},ganu:{word:`Ganu`,bm:`Terengganu`,en:`Terengganu (short)`},malang:{word:`malang`,bm:`malam`,en:`night`,note:`Bunyi -am jadi -ang`}},kp=[{id:`nasidagang`,cat:`Makanan`,title:`Nasi Dagang`,color:`#FF7B22`,glyph:`🍛`,bm:`Sarapan kegemaran orang Terengganu. Beras dikukus bersama santan dan halba, dimakan dengan gulai ikan tongkol dan acar timun.`,en:`Terengganu's favourite breakfast: rice steamed with coconut milk and fenugreek, eaten with tuna curry and cucumber pickle.`},{id:`loghat`,cat:`Loghat`,title:`Loghat Ganu`,color:`#18B5C6`,glyph:`💬`,bm:`Dalam loghat Terengganu, bunyi -an jadi -ang (ikan → ikang) dan -as jadi -ah (kertas → kertah). "Mung" bermaksud kamu.`,en:`In Terengganu dialect, -an becomes -ang (ikan → ikang) and -as becomes -ah (kertas → kertah). "Mung" means you.`},{id:`songket`,cat:`Pakaian / Kraf`,title:`Songket Terengganu`,color:`#B06B00`,glyph:`🧵`,bm:`Kain tenunan dengan benang emas atau perak. Motif seperti pucuk rebung ditenun helai demi helai pada kek (alat tenun).`,en:`Cloth woven with gold or silver thread. Motifs like pucuk rebung (bamboo shoot) are woven thread by thread on a loom.`},{id:`candat`,cat:`Seni / Permainan`,title:`Candat Sotong`,color:`#3D93F0`,glyph:`🦑`,bm:`Memancing sotong waktu malam dengan candat (mata kail khas) dan lampu terang. Aktiviti nelayan Terengganu yang kini digemari pelancong.`,en:`Night squid jigging with a candat lure and bright lamps. A Terengganu fishing tradition now loved by visitors.`},{id:`rumah12`,cat:`Seni Bina`,title:`Rumah Tiang Dua Belas`,color:`#9257F2`,glyph:`🏠`,bm:`Rumah tradisional Pantai Timur bertiang dua belas, dibina di atas tiang dengan papan pemeleh berukir di hujung bumbung.`,en:`A traditional East Coast house raised on twelve main pillars, with carved gable boards (papan pemeleh) on the roof.`},{id:`penyu`,cat:`Perayaan / Adat`,title:`Jaga Penyu`,color:`#12804A`,glyph:`🐢`,bm:`Penyu bertelur di pantai Terengganu seperti di Pulau Redang. Kini telur penyu dilindungi dan tidak boleh dijual. Menjaga penyu ialah tradisi baharu kita.`,en:`Turtles nest on Terengganu beaches like Pulau Redang. Their eggs are now protected and can't be sold. Protecting turtles is our new tradition.`}],Ap=[{id:`nasikerabu`,title:`Nasi Kerabu`,from:`Kelantan`,glyph:`💙`},{id:`nasilemak`,title:`Nasi Lemak`,from:`Seluruh Malaysia`,glyph:`🌶️`},{id:`laksakedah`,title:`Laksa Kedah`,from:`Kedah`,glyph:`🍜`}],jp=[Ep(`awang`,`Mung ni cucu Tok Ali ke? Kancil tu aku kenal!`,`Kamu ni cucu Tok Ali ke? Kancil tu aku kenal!`,`Are you Tok Ali's grandkid? I know that Kancil!`,[`mung`]),Ep(`awang`,`Aku Awang, budak Ganu. Tok Ali sokmo singgah Pasar Payang. Mari aku tunjuk!`,`Aku Awang, budak Terengganu. Tok Ali selalu singgah Pasar Payang. Mari aku tunjuk!`,`I am Awang, a Terengganu kid. Tok Ali always stopped at Pasar Payang. Come, I will show you!`,[`ganu`,`sokmo`]),Dp(`awang`,`Kalau dengar loghat Ganu tak faham, tekan butang TERJEMAH. Perkataan baru masuk Kamus dalam Buku Atuk.`,`If you don't understand the Terengganu dialect, press TRANSLATE. New words go into the Kamus in Atuk's journal.`)],Mp=[Dp(`long`,`Hah! Aku sampai dulu. AI kata jawapan teka-teki Terengganu ialah... NASI LEMAK!`,`Ha! I got here first. AI says the answer to the Terengganu riddle is... NASI LEMAK!`),Dp(`narrator`,`*Ting!* Mesej suara daripada Atuk: "Salah, Long."`,`*Ding!* Voice note from Atuk: "Wrong, Long."`),Dp(`long`,`Macam mana Atuk tahu?! ... Takpe. Aku pergi Kelantan dulu!`,`How does Atuk know?! ... Fine. I am going to Kelantan first!`),Ep(`awang`,`Bakpe sepupu mung tu? Pelik.`,`Kenapa sepupu kamu tu? Pelik.`,`What's wrong with your cousin? Weird.`,[`bakpe`])],Np=[Ep(`moknab`,`Aduh, aduh... Resepi nasi dagang aku ilang!`,`Aduh... Resepi nasi dagang aku hilang!`,`Oh no... My nasi dagang recipe is gone!`),Ep(`moknab`,`Tok Ali tulis resepi tu dalang buku die. Kertah tu terbang mase aku gi Redang ari tu.`,`Tok Ali tulis resepi tu dalam buku dia. Kertas tu terbang masa aku pergi Redang hari tu.`,`Tok Ali wrote that recipe in his book. The paper blew away when I went to Redang the other day.`,[`kertah`,`gi`]),Ep(`moknab`,`Mung tolong aku, boleh? Kite kumpul balik bahan dengang langkah die.`,`Kamu tolong aku, boleh? Kita kumpul balik bahan dan langkahnya.`,`Will you help me? Let's gather the ingredients and the steps again.`),Dp(`moknab`,`Beli beras, santan dan halba dengan Pok Li. Ikan tongkol, tanya Pak Mat di jeti. Langkah gulai, Kak Yah di Losong ingat. Kertas resepi, tanya Kak Sofea, renjer di Redang.`,`Buy rice, coconut milk and fenugreek from Pok Li. For tuna, ask Pak Mat at the jetty. Kak Yah in Losong remembers the curry steps. For the recipe paper, ask Kak Sofea, the Redang ranger.`)],Pp=[Ep(`moknab`,`Dah ade semue ke? Belum? Takpe, gi lah dulu.`,`Dah ada semua ke? Belum? Takpe, pergilah dulu.`,`Got everything yet? Not yet? No worries, go on.`)],Fp=[Ep(`moknab`,`Semue dah ade! Mari kite masak same-same.`,`Semua dah ada! Mari kita masak sama-sama.`,`We have everything! Let's cook together.`)],Ip=[Ep(`moknab`,`Sedak! Rase macang mase Tok Ali muda dulu.`,`Sedap! Rasa macam masa Tok Ali muda dulu.`,`Delicious! Tastes like when Tok Ali was young.`,[`sedak`]),Dp(`moknab`,`Nasi dagang ni sarapan orang Ganu. Dulu peniaga (pedagang) makan sebelum berlayar, sebab tu namanya nasi dagang, kata orang tua-tua.`,`Nasi dagang is the Terengganu breakfast. Old folks say traders ate it before sailing, hence the name.`),Dp(`awang`,`Buka Buku Atuk. Teka-teki Terengganu dah boleh dijawab!`,`Open Atuk's journal. The Terengganu riddle can be answered now!`)],Lp=[Ep(`pokli`,`Mari, mari! Hok mane mung nok?`,`Mari, mari! Yang mana kamu nak?`,`Come, come! Which one do you want?`,[`hok`,`nok`]),Dp(`awang`,`Pok Li cakap laju. Cuba faham apa dia kata!`,`Pok Li talks fast. Try to understand what he's saying!`)],Rp=[Ep(`pokli`,`Molek bahase mung! Kirim salang ke Tok Ali.`,`Elok bahasa kamu! Kirim salam pada Tok Ali.`,`Your language is lovely! Send my regards to Tok Ali.`,[`molek`])],zp=[Ep(`kakyah`,`Mung nok tau gane nok masak gulai? Tolong aku gulung keropok lekor dulu. Tangan aku dah lenguh!`,`Kamu nak tahu bagaimana nak masak gulai? Tolong aku gulung keropok lekor dulu. Tangan aku dah lenguh!`,`You want to know how to cook the curry? Help me roll keropok lekor first. My hands are tired!`,[`gane`])],Bp=[Ep(`kakyah`,`Sedak! Pandai mung gulung.`,`Sedap! Pandai kamu gulung.`,`Tasty! You roll well.`),Dp(`kakyah`,`Langkah gulai: ikan tongkol dimasak dengan rempah kari, santan dan asam keping. Bawa ni pada Mok Nab.`,`The curry: tuna cooked with curry spices, coconut milk and dried tamarind slices. Take this to Mok Nab.`)],Vp=[Ep(`kakyah`,`Kekgi datang lagi, aku goreng keropok panas-panas.`,`Nanti datang lagi, aku goreng keropok panas-panas.`,`Come back later, I'll fry some hot keropok.`)],Hp=[Ep(`pakmat`,`Ikang tongkol? Ade. Tapi tolong aku dulu. Malang ni kite candat sotong!`,`Ikan tongkol? Ada. Tapi tolong aku dulu. Malam ni kita candat sotong!`,`Tuna? I have some. But help me first. Tonight we go squid jigging!`,[`ikang`,`malang`]),Dp(`pakmat`,`Candat ni mata kail khas untuk sotong. Lampu terang tarik sotong datang. Bila sotong dekat mata kail, RENTAP!`,`A candat is a special squid lure. Bright lamps draw the squid in. When one is near the lure, JERK the line!`)],Up=[Ep(`pakmat`,`Pandai mung! Ni ikang tongkol segar untuk Mok Nab.`,`Pandai kamu! Ini ikan tongkol segar untuk Mok Nab.`,`Well done! Here is fresh tuna for Mok Nab.`)],Wp=[Dp(`sofea`,`Saya Kak Sofea, renjer penyu Pulau Redang. Semalam ada kertas terapung dekat terumbu karang. Mungkin resepi tu!`,`I am Kak Sofea, the Redang turtle ranger. A paper was floating near the reef yesterday. Maybe the recipe!`),Dp(`sofea`,`Ingat: tengok penyu dan ambil gambar, tapi JANGAN sentuh. Kutip plastik juga. Penyu sangka plastik tu obor-obor!`,`Remember: watch and photograph the turtles, but DO NOT touch. Pick up plastic too. Turtles mistake it for jellyfish!`)],Gp=[Dp(`sofea`,`Terima kasih! Sekarang di Terengganu, telur penyu tak boleh dijual lagi. Kita jaga penyu sama-sama.`,`Thank you! Turtle eggs can no longer be sold in Terengganu. We protect turtles together.`)],Kp=[Ep(`makteh`,`Molek rumoh aku? Ni rumoh tiang dua belas.`,`Cantik rumah aku? Ini rumah tiang dua belas.`,`Like my house? This is a twelve-pillar house.`),Dp(`makteh`,`Rumah ni berdiri atas dua belas tiang utama. Tinggi supaya selamat dari banjir dan angin laut boleh lalu bawah.`,`It stands on twelve main pillars. Raised up to stay safe from floods and to let the sea breeze through.`),Dp(`makteh`,`Papan berukir di hujung bumbung tu namanya papan pemeleh.`,`The carved boards at the roof ends are called papan pemeleh.`)],qp=[Ep(`makteh`,`Mung nok cube tenun songket? Mari, aku ajar.`,`Kamu nak cuba tenun songket? Mari, aku ajar.`,`Want to try weaving songket? Come, I will teach you.`),Dp(`makteh`,`Motif ni pucuk rebung. Kiri dan kanan mesti sama, macam cermin.`,`This motif is pucuk rebung (bamboo shoot). Left and right must match, like a mirror.`)],Jp=[Ep(`makteh`,`Molek sungguh! Mung ade bakat.`,`Cantik sungguh! Kamu ada bakat.`,`Beautiful! You have talent.`)],Yp=[Dp(`misteri`,`Eh! Err... saya cuma pelancong. Bukan Atuk sesiapa. Hehe.`,`Oh! Err... I'm just a tourist. Not anyone's Atuk. Heh.`),Dp(`awang`,`Pakcik tu macam kenal mung je...`,`That uncle looks like he knows you...`)],Xp=[Dp(`atuk`,`*Mesej suara* Tahniah, cucu! Satu kepingan geran dah dapat. Tiga belas lagi!`,`*Voice note* Congratulations! One deed piece found. Thirteen to go!`),Ep(`awang`,`Mung gi Kelantan lepas ni? Kirim salang ke kawan aku kat sane!`,`Kamu pergi Kelantan lepas ni? Kirim salam pada kawan aku di sana!`,`Going to Kelantan next? Say hi to my friend there!`,[`mane`])],Zp={awang:{skin:`#C68B5E`,shirt:`#18B5C6`,pants:`#2D2852`,hat:`cap`,hatColor:`#FF7B22`,height:.86},moknab:{skin:`#B97A52`,shirt:`#F25AA2`,pants:`#6E2A4F`,hat:`tudung`,hatColor:`#FFD24A`},pokli:{skin:`#A86C45`,shirt:`#FF9E3D`,pants:`#3A3466`,hat:`kopiah`,hatColor:`#FFFFFF`},kakyah:{skin:`#C48459`,shirt:`#9257F2`,pants:`#2D2852`,hat:`tudung`,hatColor:`#7CC8FF`},pakmat:{skin:`#8E5A38`,shirt:`#3D93F0`,pants:`#40397A`,hat:`straw`,hatColor:`#E8C77A`},sofea:{skin:`#C99068`,shirt:`#25C773`,pants:`#1F3D2E`,hat:`tudung`,hatColor:`#12804A`},makteh:{skin:`#A97250`,shirt:`#B06B00`,pants:`#5A2A10`,hat:`tudung`,hatColor:`#ECE9FA`},misteri:{skin:`#B07A55`,shirt:`#ECE9FA`,pants:`#2D2852`,hat:`songkok`,hatColor:`#160F2B`,shades:!0}},Qp={id:`terengganu`,name:`Terengganu`,tagline:`Ganu Kite`,region:`Pantai Timur`,travel:`🚗 Memandu Kancil Atuk ke Terengganu...`,about:`Negeri di Pantai Timur Semenanjung, menghadap Laut China Selatan. Terkenal dengan pantai, pulau, penyu, songket, keropok lekor dan nasi dagang. Ibu negerinya Kuala Terengganu.`,aboutEn:`An East Coast state facing the South China Sea, known for beaches, islands, turtles, songket, keropok lekor and nasi dagang. Its capital is Kuala Terengganu.`,funFact:`Pasar Payang di tebing Sungai Terengganu ialah tempat orang tempatan membeli ikan, kuih, batik dan songket.`,speakers:{awang:{name:`Awang`,color:`#18B5C6`,initial:`W`,role:`Kawan Ganu`},moknab:{name:`Mok Nab`,color:`#F25AA2`,initial:`N`,role:`Penjual Nasi Dagang`},pokli:{name:`Pok Li`,color:`#FF7B22`,initial:`P`,role:`Peniaga Pasar Payang`},kakyah:{name:`Kak Yah`,color:`#9257F2`,initial:`Y`,role:`Pembuat Keropok Lekor`},pakmat:{name:`Pak Mat`,color:`#3D93F0`,initial:`M`,role:`Nelayan`},sofea:{name:`Kak Sofea`,color:`#12804A`,initial:`S`,role:`Renjer Penyu Redang`},makteh:{name:`Mak Teh`,color:`#B06B00`,initial:`T`,role:`Penenun Songket`}},kamus:Op,cards:kp,decoys:Ap,items:[{id:`keropok`,title:`Keropok Lekor`,glyph:`🥖`,bm:`Ikan + tepung sagu + garam, digulung panjang, direbus, kemudian digoreng.`},{id:`resepi`,title:`Resepi Mok Nab`,glyph:`📜`,bm:`Kertas resepi nasi dagang tulisan tangan Tok Ali, dijumpai di Redang.`},{id:`misteri`,title:`Pakcik Misteri`,glyph:`🕶️`,bm:`Seorang pakcik berkaca mata hitam dan bersongkok. Macam kenal...`},{id:`geran`,title:`Kepingan Geran 1`,glyph:`🗺️`,bm:`Kepingan pertama geran tanah Atuk.`}],tasks:[{id:`pokli`,label:`Beli bahan dengan Pok Li di Pasar Payang`,main:!0,npc:`pokli`},{id:`kakyah`,label:`Tolong Kak Yah gulung keropok lekor (Losong)`,main:!0,npc:`kakyah`},{id:`pakmat`,label:`Candat sotong dengan Pak Mat di jeti`,main:!0,npc:`pakmat`},{id:`sofea`,label:`Selam di Redang, cari kertas resepi`,main:!0,npc:`sofea`},{id:`masak`,label:`Masak nasi dagang dengan Mok Nab`,main:!0,npc:`moknab`},{id:`rumah12`,label:`Kenali rumah Mak Teh`,main:!1,npc:`makteh`},{id:`songket`,label:`Cuba tenun songket`,main:!1,npc:`makteh`},{id:`riddle`,label:`Jawab teka-teki Atuk`,main:!0}],riddle:{pantun:[`Pulau Redang airnya biru,`,`Penyu bertelur di malam hari;`,`Nasi berlemak gulai tongkol baru,`,`Sarapan Ganu apakah ini?`],en:`Redang Island, its water is blue, / Turtles lay eggs at night; / Rich rice with fresh tuna curry, / What is this Terengganu breakfast?`,answer:`nasidagang`,hint:`Baca pantun sekali lagi: sarapan apa yang dimakan dengan gulai tongkol?`,requires:[`masak`],rewardItem:`geran`},start:{flag:`mokStart`,hint:`Jumpa Mok Nab di Pasar Payang`,npc:`moknab`},arrive:jp,ending:Xp,buddy:{id:`awang`,speaker:`awang`,at:[2.2,12.5],look:Zp.awang,rules:[]},npcs:[{id:`moknab`,speaker:`moknab`,at:[-4.5,-4.4],look:Zp.moknab,rules:[{if:{notFlags:[`mokStart`]},lines:Np,then:[{do:`flag`,id:`mokStart`}]},{if:{tasks:[`masak`]},lines:[Ep(`moknab`,`Dah jawab teka-teki Tok Ali? Buka Buku Atuk!`,`Dah jawab teka-teki Tok Ali? Buka Buku Atuk!`,`Answered Tok Ali's riddle yet? Open the journal!`)],then:[{do:`journal`,tab:`riddle`}]},{if:{tasks:[`pokli`,`kakyah`,`pakmat`,`sofea`]},lines:Fp,then:[{do:`minigame`,winLines:Ip,game:{kind:`sequence`,title:`Masak Nasi Dagang`,winText:`Bau santan dan halba memenuhi dapur. Nasi dagang siap!`,intro:`Susun langkah memasak ikut turutan yang betul.`,steps:[`Rendam beras dan sedikit pulut`,`Kukus beras separuh masak`,`Gaul dengan santan, halba dan bawang merah`,`Kukus sekali lagi sampai masak`,`Masak gulai ikan tongkol`,`Hidang dengan acar timun`]},win:[{do:`task`,id:`masak`},{do:`card`,id:`nasidagang`}]}]},{lines:Pp}]},{id:`pokli`,speaker:`pokli`,at:[4.5,-4.4],look:Zp.pokli,rules:[{if:{notFlags:[`mokStart`]},lines:[Ep(`pokli`,`Mok Nab tu tengah susoh ati. Gi tengok die dulu.`,`Mok Nab tu tengah susah hati. Pergi tengok dia dulu.`,`Mok Nab next door is upset. Go see her first.`,[`gi`])]},{if:{notTasks:[`pokli`]},lines:Lp,then:[{do:`minigame`,winLines:Rp,game:{kind:`dialect`,title:`Kecek Loghat: Pasar Payang`,intro:`Pok Li cakap loghat Ganu. Pilih maksud yang betul untuk beli bahan nasi dagang.`,rounds:[{line:Ep(`pokli`,`Mung nok beli ape?`,`Kamu nak beli apa?`,`What do you want to buy?`,[`mung`,`nok`]),question:`Apa maksud Pok Li?`,options:[`Kamu nak beli apa?`,`Kamu nak pergi mana?`,`Kamu dah makan?`],answer:0,why:`"Mung" = kamu, "nok" = nak.`},{line:Ep(`pokli`,`Beras hok ni molek nok buat nasi dagang.`,`Beras yang ini elok untuk buat nasi dagang.`,`This rice is good for making nasi dagang.`,[`hok`,`molek`]),question:`Apa kata Pok Li tentang beras itu?`,options:[`Beras ini sudah habis.`,`Beras ini elok untuk nasi dagang.`,`Beras ini mahal sangat.`],answer:1,why:`"Hok" = yang, "molek" = elok.`},{line:Ep(`pokli`,`Halba ade, santang pun ade. Mung nok berape?`,`Halba ada, santan pun ada. Kamu nak berapa?`,`There is fenugreek and coconut milk. How much do you want?`,[`santang`]),question:`Apa yang Pok Li tanya?`,options:[`Kamu dari mana?`,`Kamu suka halba?`,`Kamu nak berapa banyak?`],answer:2,why:`Bunyi -an jadi -ang: santan → santang.`},{line:Ep(`pokli`,`Semue sekali dua puluh ringgit.`,`Semua sekali dua puluh ringgit.`,`Twenty ringgit for everything.`,[`dok`]),question:`Cara sopan untuk tawar-menawar?`,options:[`"Mahalnya! Tak nak lah!"`,`"Boleh kurang sikit dok, Pok Li?"`,`"Saya bayar lima puluh!"`],answer:1,why:`"Dok" = tak. Tawar dengan sopan, peniaga pun suka.`}]},win:[{do:`task`,id:`pokli`},{do:`card`,id:`loghat`}]}]},{lines:[Ep(`pokli`,`Kirim salang ke Mok Nab!`,`Kirim salam pada Mok Nab!`,`Say hi to Mok Nab!`)]}]},{id:`kakyah`,speaker:`kakyah`,at:[21,7.8],face:-.4,look:Zp.kakyah,rules:[{if:{notFlags:[`mokStart`]},lines:[Ep(`kakyah`,`Mung dari mane? Gi Pasar Payang dulu, Mok Nab cari orang tolong.`,`Kamu dari mana? Pergi Pasar Payang dulu, Mok Nab cari orang tolong.`,`Where are you from? Go to Pasar Payang first, Mok Nab needs help.`,[`mane`])]},{if:{notTasks:[`kakyah`]},lines:zp,then:[{do:`minigame`,winLines:Bp,game:{kind:`timing`,title:`Gulung Keropok Lekor`,intro:`Pilih 3 bahan yang betul, kemudian gulung adunan bila penanda dalam zon hijau.`,ingredients:[{name:`Ikan`,ok:!0},{name:`Tepung sagu`,ok:!0},{name:`Garam`,ok:!0},{name:`Santan`,ok:!1},{name:`Gula pasir`,ok:!1}],pick:3,reps:5,verb:`GULUNG`,product:`keropok lekor`,cook:`Kak Yah`,winText:`5 batang keropok lekor yang lurus dan cantik! Kak Yah pun puji.`,loseText:`Keropok jadi bengkang-bengkok. Tekan bila penanda betul-betul dalam zon hijau.`},win:[{do:`task`,id:`kakyah`},{do:`item`,id:`keropok`}]}]},{lines:Vp}]},{id:`pakmat`,speaker:`pakmat`,at:[9.6,-17],face:1.6,look:Zp.pakmat,rules:[{if:{notFlags:[`mokStart`]},lines:[Ep(`pakmat`,`Laut tenang ari ni. Mung kenal Mok Nab? Die cari mung.`,`Laut tenang hari ni. Kamu kenal Mok Nab? Dia cari kamu.`,`Calm sea today. Know Mok Nab? She is looking for you.`)]},{if:{notTasks:[`pakmat`]},lines:Hp,then:[{do:`minigame`,winLines:Up,game:{kind:`fishing`,title:`Candat Sotong`,intro:`Gerakkan candat naik turun. Bila sotong dekat mata kail, tekan RENTAP!`,target:5,seconds:60,catchName:`sotong`},win:[{do:`task`,id:`pakmat`},{do:`card`,id:`candat`}]}]},{lines:[Ep(`pakmat`,`Malang esok kite gi lagi!`,`Malam esok kita pergi lagi!`,`Tomorrow night we go again!`)]}]},{id:`sofea`,speaker:`sofea`,at:[12.6,-27.3],face:-.6,look:Zp.sofea,rules:[{if:{notFlags:[`mokStart`]},lines:[Dp(`sofea`,`Bot ke Redang bertolak dari sini. Jumpa Mok Nab dulu, dia ada hal penting.`,`The Redang boat leaves from here. See Mok Nab first, she has something important.`)]},{if:{notTasks:[`sofea`]},lines:Wp,then:[{do:`minigame`,winLines:Gp,game:{kind:`dive`,title:`Selam Pulau Redang`,intro:`Kutip semua plastik, cari kertas resepi, dan ambil gambar 3 penyu. Jangan sentuh penyu!`,litter:6,watch:3,seconds:90,treasure:`kertas resepi`,creature:`penyu`},win:[{do:`task`,id:`sofea`},{do:`card`,id:`penyu`},{do:`item`,id:`resepi`}]}]},{lines:Gp}]},{id:`makteh`,speaker:`makteh`,at:[-17.2,5.4],face:.5,look:Zp.makteh,rules:[{if:{notTasks:[`rumah12`]},lines:Kp,then:[{do:`task`,id:`rumah12`},{do:`card`,id:`rumah12`}]},{if:{notTasks:[`songket`]},lines:qp,then:[{do:`minigame`,winLines:Jp,game:{kind:`pattern`,title:`Tenun Songket`,winText:`Benang emas berkilau. Motif pucuk rebung kamu kemas dan seimbang!`,intro:`Tekan petak di sebelah kiri. Sebelah kanan akan jadi cermin. Padankan motif pucuk rebung!`,motif:`Pucuk Rebung`,target:[`...#...`,`..#.#..`,`.#.#.#.`,`#.###.#`,`#######`]},win:[{do:`task`,id:`songket`},{do:`card`,id:`songket`}]}]},{lines:Jp}]},{id:`misteri`,speaker:`misteri`,at:[-28.5,-7.5],face:.3,look:Zp.misteri,secret:!0,rules:[{if:{notFlags:[`misteri`]},lines:Yp,then:[{do:`flag`,id:`misteri`},{do:`item`,id:`misteri`}]},{lines:[Dp(`misteri`,`Saya pelancong je! Pelancong!`,`I'm just a tourist! A tourist!`)]}]}],triggers:[{id:`long`,at:[0,7],radius:4.5,if:{notFlags:[`longSeen`]},lines:Mp,then:[{do:`flag`,id:`longSeen`}],actor:{look:ld,at:[-2.5,5.5]}}],world:{half:[34,20],ground:`#8CCB5E`,sand:`#F2D99A`,seaZ:-11,walkways:[{x:[9.1,12.1],z:[-26,-9]},{x:[9.1,13.3],z:[-28.3,-25.4]}],paths:[[[0,13],[0,3]],[[0,3],[10.6,-9]],[[6,4],[21,8]],[[-6,4],[-17,8]],[[-17,8],[-25,5]]],spawn:[0,12.5],sky:[`#7CC8FF`,`#FFE8C2`],props:[{kind:`marketHall`,at:[0,-2.5],label:`Pasar Payang`},{kind:`stall`,at:[-4.5,-3.2],color:`#F25AA2`,label:`Nasi Dagang Mok Nab`},{kind:`stall`,at:[4.5,-3.2],color:`#FF9E3D`,label:`Barang Runcit Pok Li`},{kind:`stall`,at:[-4.5,1.2],color:`#18B5C6`},{kind:`stall`,at:[4.5,1.2],color:`#9257F2`},{kind:`umbrella`,at:[-10,4.5],color:`#FF7B22`},{kind:`umbrella`,at:[10,4.5],color:`#25C773`},{kind:`crate`,at:[-8.5,3]},{kind:`crate`,at:[8.4,2.6]},{kind:`crate`,at:[9.2,3.2]},{kind:`car`,at:[-1.8,13.5],rot:.3},{kind:`sign`,at:[-3.6,8],label:`Pasar Payang`},{kind:`jetty`,at:[10.6,-10]},{kind:`boat`,at:[14.5,-18],rot:1.4,color:`#3D93F0`},{kind:`boat`,at:[6.2,-21],rot:-1.2,color:`#EE3D66`},{kind:`boat`,at:[16.2,-27.4],rot:.1,color:`#25C773`,label:`Bot ke Redang`},{kind:`island`,at:[36,-62],scale:2.4},{kind:`island`,at:[-30,-52],scale:1.2},{kind:`mosque`,at:[-14,-34],scale:1.1},{kind:`stiltHouse`,at:[25,2.5],rot:-.4,color:`#C86B3C`},{kind:`stall`,at:[21.5,9],rot:-.4,color:`#9257F2`,label:`Keropok Lekor Kak Yah`},{kind:`drying`,at:[26.5,9]},{kind:`rumah12`,at:[-23,-.5],rot:.15},{kind:`loom`,at:[-17.2,7]},{kind:`flowers`,at:[-19,9.5]},{kind:`flowers`,at:[-26,7.5]},{kind:`fence`,at:[-23,10.5]},{kind:`lamp`,at:[-6,7.5]},{kind:`lamp`,at:[6,7.5]},{kind:`lamp`,at:[14,0]},{kind:`lamp`,at:[-13,0]},{kind:`palm`,at:[-30,-9.5]},{kind:`palm`,at:[-24,-10]},{kind:`palm`,at:[-16,-9.2]},{kind:`palm`,at:[-9,-10.2]},{kind:`palm`,at:[3,-9.6]},{kind:`palm`,at:[17,-9.8]},{kind:`palm`,at:[23,-9.2]},{kind:`palm`,at:[30,-10]},{kind:`palm`,at:[-29,-6.8]},{kind:`palm`,at:[31,12]},{kind:`palm`,at:[-31,14]},{kind:`palm`,at:[15,15]},{kind:`tree`,at:[-12,15]},{kind:`tree`,at:[-20,16]},{kind:`tree`,at:[24,16]},{kind:`tree`,at:[30,-2]},{kind:`tree`,at:[-31,2]},{kind:`tree`,at:[12,12]},{kind:`rock`,at:[-20,-10.6]},{kind:`rock`,at:[27,-10.4]},{kind:`rock`,at:[-5,-10.8]}]}},$p={narrator:{name:``,color:`#6E66B3`,initial:``,role:``},peguam:{name:`Encik Rahman`,color:`#4F7BEA`,initial:`R`,role:`Peguam`},atuk:{name:`Atuk`,color:`#FFB224`,initial:`A`,role:`Tok Ali`},long:{name:`Sepupu Long`,color:`#EE3D66`,initial:`L`,role:`Pesaing`},cucu:{name:`Kamu`,color:`#25C773`,initial:`K`,role:`Cucu`},misteri:{name:`Pakcik Misteri`,color:`#40397A`,initial:`?`,role:`???`}},em=(e,t,n)=>({who:e,text:t,en:n}),tm=[em(`narrator`,`Kuala Lumpur. Pejabat Rahman & Rakan-Rakan.`,`Kuala Lumpur. The office of Rahman & Partners.`),em(`peguam`,`Baik, semua dah ada. Wasiat arwah... eh, maaf. Atuk kamu belum arwah lagi.`,`Right, everyone's here. The will of the late... sorry. Your Atuk isn't late yet.`),em(`peguam`,`Atuk minta wasiat ini dibaca awal. Dia rakam video.`,`Atuk asked for this will to be read early. He recorded a video.`),em(`atuk`,`Assalamualaikum cucu-cucu Atuk! Eh, kamera ni terbalik ke? ... Haa, okey dah.`,`Assalamualaikum, my grandchildren! Wait, is the camera upside down? ... Okay, there.`),em(`atuk`,`Atuk ada sebidang tanah. Atuk nak bagi pada cucu yang betul-betul kenal Malaysia.`,`I own a piece of land. I want to give it to the grandchild who truly knows Malaysia.`),em(`atuk`,`Bukan kenal password Wi-Fi je. Ya, Long, Atuk cakap pasal kamu.`,`Not just the Wi-Fi password. Yes, Long, I'm talking about you.`),em(`long`,`Eh! Kenapa nama saya disebut?!`,`Hey! Why am I being named?!`),em(`atuk`,`Dalam Buku Atuk ni ada 14 teka-teki, satu untuk setiap negeri. Jawab semua, dapat 14 kepingan geran tanah.`,`This journal holds 14 riddles, one for each state. Answer them all to get the 14 pieces of the land deed.`),em(`atuk`,`Jawapan dia tak ada dalam Google. Kena pergi sendiri, jumpa orang, rasa sendiri.`,`The answers aren't on Google. You have to go, meet people, taste it yourself.`),em(`long`,`Senang je. Aku tanya AI. Esok siap.`,`Easy. I will ask AI. Done by tomorrow.`),em(`atuk`,`Mula dengan Terengganu. Kancil Atuk ada kat bawah. Kunci bawah pasu bunga.`,`Start with Terengganu. My Kancil is downstairs. The key is under the flower pot.`),em(`peguam`,`Ini Buku Atuk. Tekan negeri pada peta untuk ke sana.`,`Here is Atuk's journal. Tap a state on the map to go there.`)],nm={terengganu:Qp,sarawak:Tp,kelantan:af,pahang:ep,melaka:kf,johor:Pd},rm=[{id:`perlis`,name:`Perlis`,tagline:`Indera Kayangan`,region:`Utara`,playable:!1,label:[100.25,6.55]},{id:`kedah`,name:`Kedah`,tagline:`Jelapang Padi`,region:`Utara`,playable:!1,label:[100.65,5.95]},{id:`penang`,name:`Pulau Pinang`,tagline:`Pulau Mutiara`,region:`Utara`,playable:!1,label:[99.85,5.42]},{id:`perak`,name:`Perak`,tagline:`Negeri Bertuah`,region:`Utara`,playable:!1,label:[101,4.7]},{id:`kelantan`,name:`Kelantan`,tagline:`Serambi Mekah`,region:`Pantai Timur`,playable:!0,label:[101.85,5.6]},{id:`terengganu`,name:`Terengganu`,tagline:`Ganu Kite`,region:`Pantai Timur`,playable:!0,label:[102.95,4.95]},{id:`pahang`,name:`Pahang`,tagline:`Negeri Hijau`,region:`Pantai Timur`,playable:!0,label:[102.6,3.75]},{id:`selangor`,name:`Selangor`,tagline:`Darul Ehsan`,region:`Tengah`,playable:!1,label:[101.15,3.55]},{id:`kl`,name:`Kuala Lumpur`,tagline:`Kota Rojak`,region:`Tengah`,playable:!1,label:[101.69,3.14]},{id:`n9`,name:`Negeri Sembilan`,tagline:`Adat Perpatih`,region:`Selatan`,playable:!1,label:[102.15,2.78]},{id:`melaka`,name:`Melaka`,tagline:`Negeri Bersejarah`,region:`Selatan`,playable:!0,label:[102.28,2.3]},{id:`johor`,name:`Johor`,tagline:`Darul Takzim`,region:`Selatan`,playable:!0,label:[103.35,2]},{id:`sarawak`,name:`Sarawak`,tagline:`Bumi Kenyalang`,region:`Borneo`,playable:!0,label:[112.6,2.3]},{id:`sabah`,name:`Sabah`,tagline:`Negeri di Bawah Bayu`,region:`Borneo`,playable:!1,label:[116.9,5.4]}],im={P1:[100.13,6.7],P2:[100.13,6.4],K1:[100.33,6.05],K2:[100.36,5.62],K3:[100.37,5.57],PN1:[100.36,5.33],K4:[100.39,5.13],PR1:[100.55,4.85],PR2:[100.6,4.25],PR3:[100.86,3.85],SL1:[101.25,3.35],SL2:[101.36,2.97],SL3:[101.7,2.62],N1:[101.83,2.46],N2:[101.99,2.41],M1:[102.24,2.2],M2:[102.52,2.06],J1:[102.95,1.8],J2:[103.42,1.3],J3:[103.75,1.45],J4:[104.1,1.38],J5:[104.27,1.62],J6:[103.84,2.45],J7:[103.6,2.66],PH1:[103.42,3.48],PH2:[103.34,3.82],T1:[103.44,4.18],T2:[103.42,4.75],T3:[103.13,5.33],T4:[102.52,5.88],KN1:[102.24,6.18],KN2:[102.08,6.24],B1:[101.95,5.98],B2:[101.7,5.76],B3:[101.33,5.8],B4:[100.92,5.95],B5:[100.55,6.45],B6:[100.32,6.62],I1:[100.33,6.38],I2:[100.95,5.45],I3:[100.6,5.12],I4:[100.55,5.45],I5:[101.45,5.3],I6:[101.45,4.65],I7:[101.4,4.2],I8:[101.56,3.72],I9:[102.1,4.62],I10:[102.45,4.8],I11:[102.5,5.35],I12:[102.85,4.4],I13:[103.2,3.98],I14:[101.8,3.25],I15:[101.95,2.98],I16:[102.45,2.95],I17:[102.7,2.72],I18:[103.15,2.62],I19:[101.85,2.75],I20:[102.55,2.45],I21:[102.2,2.55]},am=(...e)=>e.map(e=>im[e]),om=-5.2,sm={perlis:[am(`P1`,`B6`,`I1`,`P2`)],kedah:[am(`P2`,`I1`,`B6`,`B5`,`B4`,`I2`,`I3`,`I4`,`K3`,`K2`,`K1`)],penang:[am(`K3`,`I4`,`I3`,`K4`,`PN1`),[[100.19,5.46],[100.31,5.47],[100.34,5.34],[100.29,5.26],[100.19,5.3]]],perak:[am(`K4`,`I3`,`I2`,`B4`,`B3`,`I5`,`I6`,`I7`,`I8`,`PR3`,`PR2`,`PR1`)],kelantan:[am(`KN2`,`B1`,`B2`,`B3`,`I5`,`I6`,`I9`,`I10`,`I11`,`T4`,`KN1`)],terengganu:[am(`T4`,`I11`,`I10`,`I12`,`I13`,`T1`,`T2`,`T3`)],pahang:[am(`I6`,`I7`,`I8`,`I14`,`I15`,`I16`,`I17`,`I18`,`J7`,`PH1`,`PH2`,`T1`,`I13`,`I12`,`I10`,`I9`)],selangor:[am(`PR3`,`I8`,`I14`,`I15`,`I19`,`SL3`,`SL2`,`SL1`)],n9:[am(`SL3`,`I19`,`I15`,`I16`,`I17`,`I20`,`I21`,`N2`,`N1`)],melaka:[am(`N2`,`I21`,`I20`,`M2`,`M1`)],johor:[am(`M2`,`I20`,`I17`,`I18`,`J7`,`J6`,`J5`,`J4`,`J3`,`J2`,`J1`)],sarawak:[[[109.65,1.95],[110.35,1.72],[111,1.65],[111.4,2.35],[111.9,2.85],[112.6,2.95],[113.03,3.17],[113.6,3.85],[113.99,4.4],[114.1,4.6],[114.3,4.25],[114.75,4.12],[114.85,4.8],[115.3,4.88],[115.55,4.95],[115.65,4.2],[115.2,3.4],[114.6,2.3],[113.7,1.3],[112.6,1.4],[111.8,.95],[110.9,.88],[110.3,1.05],[109.8,1.45]]],sabah:[[[115.55,4.95],[116.07,5.98],[116.55,6.6],[116.85,7],[117.25,6.75],[117.7,6.35],[118.1,5.85],[118.7,5.7],[119.27,5.36],[118.33,5.03],[118.62,4.48],[117.89,4.24],[117.6,4.17],[116.5,4.33],[115.9,4.35],[115.65,4.2]]]},cm=`/wasiat-atuk/`,lm=e=>`${cm}flags/${e}`,um={perlis:{file:lm(`perlis.svg`),hdr:[`#FFE45C`,`#F5BE12`],accent:[`#5C8BE0`,`#1F4FB0`],stripes:[`#FCD116`,`#002B7F`],tile:`#FFD84A`,light:!0},kedah:{file:lm(`kedah.webp`),hdr:[`#FF6B6B`,`#D7141A`],accent:[`#FFF07A`,`#FFD600`],stripes:[`#D7141A`,`#FFE600`,`#3BA12A`],tile:`#F0545A`},penang:{file:lm(`penang.png`),hdr:[`#86B6F2`,`#3A78D0`],accent:[`#FFF57A`,`#EFD900`],stripes:[`#3A78D0`,`#FFFFFF`,`#FFF200`],tile:`#6FA3E8`},perak:{file:lm(`perak.svg`),hdr:[`#FFE55E`,`#F2BF1A`],accent:[`#6A6A78`,`#2A2A33`],stripes:[`#FFFFFF`,`#FCD116`,`#1A1A1A`],tile:`#F7D348`,light:!0},kelantan:{file:lm(`kelantan.png`),hdr:[`#FF5C5C`,`#C90000`],accent:[`#FFFFFF`,`#E2DDF5`],stripes:[`#C90000`,`#FFFFFF`,`#C90000`],tile:`#E84848`},terengganu:{file:lm(`terengganu.png`),hdr:[`#6E6E86`,`#25252F`],accent:[`#FFFFFF`,`#D9D6E8`],stripes:[`#FFFFFF`,`#141414`,`#FFFFFF`],tile:`#55556A`},pahang:{file:lm(`pahang.svg`),hdr:[`#FFFFFF`,`#C4C1D6`],accent:[`#5E5E6C`,`#1F1F27`],stripes:[`#FFFFFF`,`#141414`],tile:`#C9C6D6`,light:!0},selangor:{file:lm(`selangor.webp`),hdr:[`#FF6168`,`#D3222A`],accent:[`#FFD65C`,`#FDB913`],stripes:[`#D3222A`,`#FDB913`,`#D3222A`,`#FDB913`],tile:`#EE5359`},kl:{file:lm(`kl.svg`),hdr:[`#4C82CF`,`#00356A`],accent:[`#FFE45C`,`#FFD100`],stripes:[`#DC241F`,`#FFFFFF`,`#00356A`,`#FFD100`],tile:`#3F72BC`},n9:{file:lm(`n9.svg`),hdr:[`#FFE24D`,`#FFC400`],accent:[`#FF5C57`,`#DC241F`],stripes:[`#FFD100`,`#DC241F`,`#141414`],tile:`#FFD13A`,light:!0},melaka:{file:lm(`melaka.svg`),hdr:[`#FF5A5A`,`#C30000`],accent:[`#4C7BD6`,`#002B7F`],stripes:[`#C30000`,`#FFFFFF`,`#002B7F`,`#FCD116`],tile:`#E34B4B`},johor:{file:lm(`johor.webp`),hdr:[`#4C7AD8`,`#00287F`],accent:[`#FF5A6A`,`#CF1126`],stripes:[`#CF1126`,`#FFFFFF`,`#00287F`],tile:`#3D68C4`},sarawak:{file:lm(`sarawak.webp`),hdr:[`#FFE266`,`#F7C600`],accent:[`#FF5A6A`,`#CE1126`],stripes:[`#FCD116`,`#CE1126`,`#141414`],tile:`#FFD43C`,light:!0},sabah:{file:lm(`sabah.png`),hdr:[`#9AD8FF`,`#3D8FE0`],accent:[`#FF6A63`,`#E8332B`],stripes:[`#7DC9FF`,`#003F87`,`#0081CC`,`#FFFFFF`,`#E8332B`],tile:`#74BDF2`}};function dm(e){let t=e.length;return`linear-gradient(90deg, ${e.map((e,n)=>`${e} ${n/t*100}% ${(n+1)/t*100}%`).join(`, `)})`}function fm(e,t){let n=t?um[t]:void 0,r=[`--theme`,`--accent`,`--stripes`,`--band`,`--flag-url`,`--flag-hdr`];if(!n){for(let t of r)e.style.removeProperty(t);e.classList.remove(`flagged`,`flag-light`);return}e.style.setProperty(`--theme`,`linear-gradient(${n.hdr[0]}, ${n.hdr[1]})`),e.style.setProperty(`--flag-hdr`,n.hdr[1]),e.style.setProperty(`--accent`,`linear-gradient(${n.accent[0]}, ${n.accent[1]})`),e.style.setProperty(`--stripes`,dm(n.stripes)),e.style.setProperty(`--band`,pm(n.hdr[1],.07)),e.style.setProperty(`--flag-url`,`url("${n.file}")`),e.classList.add(`flagged`),e.classList.toggle(`flag-light`,!!n.light)}function pm(e,t){let n=parseInt(e.slice(1),16);return`rgba(${n>>16&255}, ${n>>8&255}, ${n&255}, ${t})`}function mm(e,t){let n=um[e]?.tile??`#D9C79C`;return t?n:hm(n,`#D9C79C`,.55)}function hm(e,t,n){let r=parseInt(e.slice(1),16),i=parseInt(t.slice(1),16),a=e=>Math.round((r>>e&255)*(1-n)+(i>>e&255)*n);return`#${(a(16)<<16|a(8)<<8|a(0)).toString(16).padStart(6,`0`)}`}var gm=document.getElementById(`ui`);function Y(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r}var X=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function _m(e,t=`neutral`,n,r=``){let i=Y(`button`,`slab ${t} ${r}`.trim(),e);return i.type=`button`,n&&i.addEventListener(`click`,()=>{!i.classList.contains(`locked`)&&!i.classList.contains(`done`)&&(xm(`click`),n())}),i}var vm=e=>new Promise(t=>setTimeout(t,e)),ym=()=>{},bm=e=>{ym=e},xm=e=>ym(e),Sm=[],Cm={tangerine:`var(--tangerine)`,lagoon:`var(--lagoon)`,orchid:`var(--orchid)`,denim:`var(--denim)`,bubblegum:`var(--bubblegum)`,lilac:`var(--lilac)`};function wm(e){xm(`open`);let t=Y(`div`,`lf-dim`),n=Y(`div`,`lf-slot`),r=Y(`div`,`lf-window`);e.width&&(r.style.width=`min(${e.width}px, 100%)`),r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,e.title);let i=Y(`div`,`lf-header`),a=e.flag&&um[e.flag]?e.flag:null;a?fm(r,a):r.style.setProperty(`--theme`,Cm[e.theme??`lilac`]),e.icon&&i.append(Y(`div`,`lf-icon`,e.icon)),a&&i.append(Tm(a,`lf-flag`)),i.append(Y(`div`,`lf-title`,X(e.title))),a&&i.append(Y(`i`,`flag-ribbon`)),e.headerAction&&i.append(e.headerAction);let o=Y(`div`,`lf-body`);r.append(i,o),n.append(r),gm.append(t,n);let s,c=new Promise(e=>s=e),l=!1,u=()=>{if(l)return;l=!0,xm(`close`),r.classList.remove(`open`),r.classList.add(`closing`),t.classList.remove(`show`);let e=Sm.indexOf(d);e>=0&&Sm.splice(e,1),setTimeout(()=>{t.remove(),n.remove(),s()},130)};if(e.closable!==!1){let t=_m(`✕`,`danger`,u,`round`);t.setAttribute(`aria-label`,`Tutup`),i.append(t),e.backdropClose!==!1&&n.addEventListener(`pointerdown`,e=>{e.target===n&&u()})}let d={root:r,body:o,header:i,close:u,closed:c};return d.root.dataset.closable=e.closable===!1?`0`:`1`,Sm.push(d),requestAnimationFrame(()=>{t.classList.add(`show`),r.classList.add(`open`)}),d}function Tm(e,t=`flag-chip`){let n=Y(`img`,t);return n.src=um[e]?.file??``,n.alt=``,n.draggable=!1,n}var Em=()=>Sm.length>0;window.addEventListener(`keydown`,e=>{if(e.key!==`Escape`)return;let t=Sm[Sm.length-1];t&&t.root.dataset.closable===`1`&&t.close()});var Dm=null;function Om(e,t,n=!1){Dm||(Dm=Y(`div`),Dm.id=`toasts`,gm.append(Dm));let r=Y(`div`,`toast ${n?`gold`:``}`,`<span class="g">${e}</span><span>${X(t)}</span>`);for(Dm.append(r);Dm.children.length>3;)Dm.firstElementChild?.remove();setTimeout(()=>{r.style.transition=`opacity .3s`,r.style.opacity=`0`},2600),setTimeout(()=>r.remove(),3e3)}var km=document.getElementById(`fade`);async function Am(e,t=``,n){let r=km.querySelector(`.msg`);r.textContent=t,e&&n&&um[n]&&r.prepend(Tm(n,`fade-flag`)),km.classList.toggle(`on`,e),await vm(480)}var jm={sheets:new Map,portraits:new Map};function Mm(e,t){let n=t?`${t}.${e}`:``;return n&&(jm.sheets.has(n)||jm.portraits.has(n))?n:e}var Nm=64,Pm=()=>`/wasiat-atuk/characters/`;function Fm(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e})}function Im(e){let t=document.createElement(`canvas`);t.width=e.naturalWidth,t.height=e.naturalHeight;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0);let r=n.getImageData(0,0,t.width,t.height),i=r.data,a=(e,n)=>{let r=(n*t.width+e)*4;return[i[r],i[r+1],i[r+2],i[r+3]]},o=[a(1,1),a(t.width-2,1),a(1,t.height-2),a(t.width-2,t.height-2)].filter(e=>e[3]>200);if(!o.length)return t;let s=o[0];for(let e=0;e<i.length;e+=4){let t=Math.abs(i[e]-s[0])+Math.abs(i[e+1]-s[1])+Math.abs(i[e+2]-s[2]);t<90?i[e+3]=0:t<170&&(i[e+3]=Math.round((t-90)/80*i[e+3]),s[0]>200&&s[2]>200&&(i[e]=Math.min(i[e],i[e+1]+40),i[e+2]=Math.min(i[e+2],i[e+1]+40)),s[1]>200&&s[0]<80&&(i[e+1]=Math.min(i[e+1],Math.max(i[e],i[e+2])+20)))}return n.putImageData(r,0,0),t}function Lm(e,t,n,r,i){let a=e.getImageData(t,n,r,i).data,o=r,s=i,c=-1,l=-1;for(let e=0;e<i;e++)for(let t=0;t<r;t++)a[(e*r+t)*4+3]>40&&(t<o&&(o=t),t>c&&(c=t),e<s&&(s=e),e>l&&(l=e));return c<0?null:{x:t+o,y:n+s,w:c-o+1,h:l-s+1}}function Rm(e,t,n){let r=e.getContext(`2d`,{willReadFrequently:!0}),i=Math.floor(e.width/t),a=Math.floor(e.height/n),o=[];for(let e=0;e<n;e++)for(let n=0;n<t;n++)o.push(Lm(r,n*i,e*a,i,a));let s=Math.max(1,...o.map(e=>e?.w??0)),c=Nm/(Math.max(1,...o.map(e=>e?.h??0))+2),l=Nm,u=Math.ceil((s+2)*c),d=document.createElement(`canvas`);d.width=u*t,d.height=l*n;let f=d.getContext(`2d`);return f.imageSmoothingEnabled=!0,f.imageSmoothingQuality=`high`,o.forEach((n,r)=>{if(!n)return;let i=r%t,a=Math.floor(r/t),o=n.w*c,s=n.h*c;f.drawImage(e,n.x,n.y,n.w,n.h,i*u+(u-o)/2,a*l+l-1-s,o,s)}),{canvas:d,cellW:u,cellH:l,cols:t,rows:n}}function zm(e){let t=Lm(e.getContext(`2d`,{willReadFrequently:!0}),0,0,e.width,e.height);if(!t)return e.toDataURL();let n=Math.max(t.w,t.h),r=document.createElement(`canvas`);r.width=r.height=Math.min(256,n);let i=r.width/n;return r.getContext(`2d`).drawImage(e,t.x,t.y,t.w,t.h,(r.width-t.w*i)/2,r.height-t.h*i,t.w*i,t.h*i),r.toDataURL()}async function Bm(){let e;try{let t=await fetch(`${Pm()}manifest.json`,{cache:`no-cache`});if(!t.ok)return;e=await t.json()}catch{return}let t=[];for(let n of e.sheets??[])t.push(Fm(`${Pm()}${n}-sheet.png`).then(e=>{jm.sheets.set(n,Rm(Im(e),3,4))}).catch(e=>console.warn(`[art] could not load ${n}-sheet.png`,e)));for(let n of e.fronts??[])t.push(Fm(`${Pm()}${n}-front.png`).then(e=>{jm.sheets.has(n)||jm.sheets.set(n,Rm(Im(e),1,1))}).catch(e=>console.warn(`[art] could not load ${n}-front.png`,e)));for(let n of e.portraits??[])t.push(Fm(`${Pm()}${n}-portrait.png`).then(e=>{jm.portraits.set(n,zm(Im(e)))}).catch(e=>console.warn(`[art] could not load ${n}-portrait.png`,e)));await Promise.all(t)}var Vm=e=>{e.classList.remove(`shake`),e.offsetWidth,e.classList.add(`shake`)},Hm=(e,t=0,n=2)=>e<=t?3:e<=n?2:1;function Um(e,t){return $p[e]??nm[t]?.speakers[e]??{name:``,color:`#6E66B3`,initial:`?`,role:``}}function Wm(e,t,n=`mg-face`){let r=Um(e,t),i=Y(`div`,n);i.style.background=`linear-gradient(${r.color}, ${r.color}cc)`;let a=jm.portraits.get(Mm(e,t));return a?i.innerHTML=`<img src="${a}" alt="">`:i.innerHTML=`<span class="lf-display">${X(r.initial||`?`)}</span>`,i}function Gm(e){let t=Y(`div`,`mg-dots`),n=Array.from({length:e},()=>t.appendChild(Y(`i`)));return{root:t,set:(e,t)=>{n[e].className=t}}}function Km(e,t){let n=0,r=0,i=Gm(e.rounds.length),a=Y(`div`,`quiz`);t.stage.append(a);let o=e=>{let t=Number(e.key);t>=1&&t<=4&&a.querySelectorAll(`.quiz-opt`)[t-1]?.click(),e.key===`Enter`&&a.querySelector(`.quiz-next`)?.click()};window.addEventListener(`keydown`,o),t.win.closed.then(()=>window.removeEventListener(`keydown`,o));let s=()=>{let o=e.rounds[n];i.set(n,`now`),t.hud.innerHTML=``,t.hud.append(i.root,Y(`span`,`lf-pill`,`${n+1} / ${e.rounds.length}`)),a.innerHTML=``;let c=Um(o.line.who,t.stateId),l=Y(`div`,`quiz-talk`),u=Wm(o.line.who,t.stateId),d=Y(`div`,`quiz-bubble`);d.innerHTML=`<div class="who"><span class="ink">${X(c.name||e.speakerLabel||`Orang tempatan`)}</span>${o.line.dialect?`<span class="lf-pill tag-dialect">Loghat</span>`:``}</div>
      <div class="line">“${X(o.line.text)}”</div>`,l.append(u,d);let f=Y(`div`,`quiz-q ink`,X(o.question)),p=Y(`div`,`quiz-opts`),m=Y(`div`,`quiz-fb`),h=0;o.options.forEach((a,c)=>{let l=Y(`button`,`quiz-opt`);l.type=`button`,l.innerHTML=`<b>${`ABCD`[c]}</b><span>${X(a)}</span>`,l.addEventListener(`click`,()=>{if(!(p.dataset.done||l.disabled))if(c===o.answer){xm(`ok`),p.dataset.done=`1`,l.classList.add(`right`),i.set(n,h?`bad`:`ok`),u.classList.add(`happy`),m.className=`quiz-fb ok`,m.innerHTML=`<div class="ink">✔ Betul!</div><div>${X(o.why)}</div>`;let a=Y(`div`,`quiz-words`);for(let e of o.line.learn??[]){let n=nm[t.stateId]?.kamus[e];t.progress.add(t.stateId,`words`,e)&&Om(`📖`,`Kamus: ${n?.word??e}`),n&&a.append(Y(`span`,`lf-pill gold`,`📖 ${X(n.word)} = ${X(n.bm)}`))}a.childElementCount&&m.append(a);let c=n+1>=e.rounds.length,d=_m(c?`SELESAI ▸`:`SETERUSNYA ▸`,`go`,()=>{n++,c?t.finish(!0,r===0?`Sempurna! Kamu faham macam orang tempatan.`:`Bagus! Makin lama, makin faham.`,Hm(r,0,2)):s()},`big quiz-next`);m.append(d),setTimeout(()=>d.focus(),50)}else xm(`bad`),r++,h++,Vm(l),l.classList.add(`wrong`),l.disabled=!0,u.classList.remove(`happy`),Vm(u),m.className=`quiz-fb bad`,m.innerHTML=`<div class="ink">Hah? Bukan tu…</div><div>Petunjuk: ${X(o.why)}</div>`}),p.append(l)}),a.append(l,f,p,m)};s()}var qm=[[/spageti/i,`🍝`],[/telang|bunga/i,`🌸`],[/tempoyak/i,`🟡`],[/patin|ikan|tongkol/i,`🐟`],[/ayam/i,`🍗`],[/telur/i,`🥚`],[/santan|kerisik/i,`🥥`],[/pandan|daun|ulam|kesum|serai/i,`🌿`],[/cili|sambal|budu/i,`🌶️`],[/bawang/i,`🧅`],[/buluh/i,`🎋`],[/bakar|api/i,`🔥`],[/kukus/i,`♨️`],[/rendam/i,`💧`],[/rebus|didih/i,`🫕`],[/tumis|goreng/i,`🍳`],[/kisar|tumbuk|kacau/i,`🥣`],[/potong|hiris|bersihkan/i,`🔪`],[/tuang/i,`🫗`],[/tekan|loyang/i,`🟩`],[/tutup/i,`🍃`],[/pusing/i,`🔄`],[/timun|acar/i,`🥒`],[/limau/i,`🍋`],[/beras|pulut|nasi/i,`🍚`],[/gula/i,`🍬`],[/garam/i,`🧂`],[/hidang|mangkuk/i,`🍽️`]],Jm=e=>{let t=`🥄`,n=1/0;for(let[r,i]of qm){let a=r.exec(e);a&&a.index<n&&(n=a.index,t=i)}return t},Ym=[[/telang|biru/i,`#4C7BE0`],[/pandan|hijau|daun ubi/i,`#4FB06A`],[/kunyit|kari|tempoyak/i,`#F2B33A`],[/cili|sambal|rempah/i,`#D9482B`],[/santan|pulut|beras/i,`#F4EEDC`],[/ikan|ayam/i,`#E8C9A0`]];function Xm(e,t){let n=e.steps.map((e,t)=>({s:e,k:t}));for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}n.every((e,t)=>e.k===t)&&n.reverse();let r=0,i=0,a=0,o=e.steps.length,s=Y(`div`,`cook`),c=Y(`div`,`cook-line`),l=e.steps.map((e,t)=>c.appendChild(Y(`div`,`cook-slot`,`<span>${t+1}</span>`))),u=Y(`div`,`cook-pot`);u.innerHTML=`<div class="steam"><i></i><i></i><i></i></div>
    <svg viewBox="0 0 220 170" aria-hidden="true">
      <ellipse cx="110" cy="160" rx="92" ry="9" fill="rgba(0,0,0,.25)"/>
      <path d="M30 70 Q30 150 110 152 Q190 150 190 70 Z" fill="#3B3566" stroke="#160F2B" stroke-width="5"/>
      <clipPath id="potClip"><path d="M33 72 Q33 147 110 149 Q187 147 187 72 Z"/></clipPath>
      <g clip-path="url(#potClip)"><rect class="soup" x="20" y="150" width="180" height="90" fill="#F4EEDC"/>
        <g class="bubbles"><circle cx="70" cy="0" r="5"/><circle cx="120" cy="0" r="4"/><circle cx="150" cy="0" r="6"/></g></g>
      <rect x="20" y="62" width="180" height="14" rx="7" fill="#6E66B3" stroke="#160F2B" stroke-width="5"/>
      <rect x="6" y="80" width="26" height="12" rx="6" fill="#6E66B3" stroke="#160F2B" stroke-width="4"/>
      <rect x="188" y="80" width="26" height="12" rx="6" fill="#6E66B3" stroke="#160F2B" stroke-width="4"/>
      <path d="M40 70 Q40 120 70 140" stroke="rgba(255,255,255,.25)" stroke-width="8" fill="none" stroke-linecap="round"/>
    </svg>
    <div class="fire"><i></i><i></i><i></i></div>
    <div class="cook-say"></div>`;let d=u.querySelector(`.cook-say`),f=u.querySelector(`.soup`),p=u.querySelector(`.bubbles`),m=Y(`div`,`cook-shelf`),h=[],g=()=>{t.hud.innerHTML=`<span class="lf-pill">🍳 Langkah ${Math.min(r+1,o)} / ${o}</span><span class="lf-pill">${X(e.title)}</span>`},_=(e,t=!1)=>{d.textContent=e,d.className=`cook-say show ${t?`bad`:``}`},v=()=>{let t=r/o,n=150-t*72;f.setAttribute(`y`,String(n)),p.setAttribute(`transform`,`translate(0 ${n+6})`);let i=e.steps.slice(0,r).join(` `),a=[...Ym].reverse().find(([e])=>e.test(i))?.[1];a&&f.setAttribute(`fill`,a),u.style.setProperty(`--heat`,String(.3+t*.7))},y=()=>{u.classList.add(`done`),_(`Siap! Bau sedapnya sampai ke kampung sebelah!`),xm(`win`),setTimeout(()=>t.finish(!0,e.winText??`Semua langkah betul. Masakan siap!`,Hm(i,0,2)),1100)};for(let e of n){let t=Y(`button`,`cook-card`);t.type=`button`,t.innerHTML=`<span class="ic">${Jm(e.s)}</span><span class="tx">${X(e.s)}</span>`,t.addEventListener(`click`,()=>{if(!(t.disabled||u.classList.contains(`done`)))if(e.k===r){xm(`splash`),t.disabled=!0;let n=t.getBoundingClientRect(),i=u.getBoundingClientRect(),s=Y(`div`,`cook-fly`,Jm(e.s));s.style.left=`${n.left+20}px`,s.style.top=`${n.top+10}px`,document.body.append(s),requestAnimationFrame(()=>{s.style.transform=`translate(${i.left+i.width/2-n.left-40}px, ${i.top+i.height*.35-n.top-10}px) scale(.6)`,s.style.opacity=`0.2`}),setTimeout(()=>s.remove(),520),t.classList.add(`used`),l[r].classList.add(`filled`),l[r].innerHTML=`<span>${Jm(e.s)}</span>`,r++,a=0;for(let e of h)e.b.classList.remove(`hint`);setTimeout(()=>{v(),u.classList.remove(`plop`),u.offsetWidth,u.classList.add(`plop`)},380),_(r===o?``:[`Bagus!`,`Ha, macam tu!`,`Sedap baunya!`,`Pandai!`,`Teruskan!`][r%5]),g(),r===o&&setTimeout(y,450)}else xm(`bad`),i++,a++,Vm(t),_(a>=2?`Psst… cuba kad yang bercahaya.`:`Eh, belum lagi! Apa yang perlu dibuat dahulu?`,!0),a>=2&&h.find(e=>e.k===r)?.b.classList.add(`hint`)}),h.push({b:t,k:e.k}),m.append(t)}let b=Y(`div`,`cook-top`);b.append(u,c),s.append(b,Y(`div`,`lf-section`,`<span>Pilih langkah seterusnya</span>`),m),t.stage.append(s),g(),v(),_(`Jom masak! Apa kita buat dulu?`)}var Zm={terengganu:{base:`#7A1530`,base2:`#5E0F25`,thread:[`#FFE07A`,`#F2B829`],frame:`#8A5A33`,label:`benang emas`},sarawak:{base:`#5A2418`,base2:`#43190F`,thread:[`#F6E6C4`,`#E0C894`],frame:`#6B4226`,label:`benang kapas`},kelantan:{base:`#F4E6C8`,base2:`#E6D2A8`,thread:[`#EE3D4F`,`#C81E3A`],frame:`#4A7FC0`,label:`kertas warna`},pahang:{base:`#4B2A6B`,base2:`#3A1F55`,thread:[`#FFE07A`,`#E6B422`],frame:`#8A5A33`,label:`benang sutera emas`},melaka:{base:`#1E1A2E`,base2:`#151223`,thread:[`#FF7AA8`,`#7CC8FF`,`#FFE07A`,`#7BF5A6`],frame:`#8A5A33`,label:`manik`},johor:{base:`#D9B26A`,base2:`#C49A50`,thread:[`#5A3418`,`#3E220E`],frame:`#7A5A2A`,label:`buluh gelap`}};function Qm(e,t){let n=Zm[t.stateId]??Zm.terengganu,r=e.target.length,i=e.target[0].length,a=Math.floor(i/2),o=(t,n)=>e.target[t][n]===`#`,s=Array.from({length:r},()=>Array(i).fill(!1)),c=0,l=!1,u=Y(`div`,`loom`);u.style.setProperty(`--base`,n.base),u.style.setProperty(`--base2`,n.base2),u.style.setProperty(`--t1`,n.thread[0]),u.style.setProperty(`--t2`,n.thread[1]??n.thread[0]),u.style.setProperty(`--frame`,n.frame),u.style.setProperty(`--cols`,String(i)),n.thread.length>2&&u.classList.add(`melaka-beads`);let d=Y(`div`,`loom-board`),f=Y(`div`,`loom-grid`),p=Y(`div`,`loom-checks`),m=[],h=(e,t)=>n.thread[(e+Math.abs(t-a))%n.thread.length];for(let e=0;e<r;e++){m.push([]);for(let t=0;t<i;t++){let r=Y(`div`,`loom-cell ${t>a?`mirror`:``} ${t===a?`axis`:``}`);r.dataset.r=String(e),r.dataset.c=String(t),n.thread.length>2&&r.style.setProperty(`--bead`,h(e,t)),m[e].push(r),f.append(r)}p.append(Y(`i`))}d.append(Y(`div`,`loom-bar`),f,p,Y(`div`,`loom-bar bottom`));let g=()=>{let n=e.target.map((e,t)=>s[t].every((e,n)=>e===o(t,n)));n.forEach((e,t)=>p.children[t].classList.toggle(`ok`,e));let i=n.filter(Boolean).length;t.hud.innerHTML=`<span class="lf-pill">🧵 ${X(e.motif)}</span><span class="lf-pill">Baris betul: ${i} / ${r}</span>`,i===r&&!l&&D()},_=(e,t,n)=>{l||t>a||s[e][t]===n||(s[e][t]=n,s[e][i-1-t]=n,m[e][t].classList.toggle(`on`,n),m[e][i-1-t].classList.toggle(`on`,n),m[e][t].classList.remove(`pop`),m[e][t].offsetWidth,m[e][t].classList.add(`pop`),xm(`click`))},v=null,y=(e,t)=>document.elementFromPoint(e,t)?.closest(`.loom-cell`);f.addEventListener(`pointerdown`,e=>{let t=y(e.clientX,e.clientY);if(!t||t.classList.contains(`mirror`))return;e.preventDefault();let n=+t.dataset.r,r=+t.dataset.c;v=!s[n][r],_(n,r,v),g()});let b=e=>{if(v===null)return;let t=y(e.clientX,e.clientY);!t||t.classList.contains(`mirror`)||(_(+t.dataset.r,+t.dataset.c,v),g())},x=()=>{v=null};window.addEventListener(`pointermove`,b),window.addEventListener(`pointerup`,x),t.win.closed.then(()=>{window.removeEventListener(`pointermove`,b),window.removeEventListener(`pointerup`,x)});let S=Y(`div`,`loom-ref`),C=Y(`div`,`loom-mini`);C.style.setProperty(`--cols`,String(i));for(let e=0;e<r;e++)for(let t=0;t<i;t++){let r=Y(`i`,o(e,t)?`on`:``);n.thread.length>2&&o(e,t)&&(r.style.background=h(e,t)),C.append(r)}let w=_m(`👁 INTIP DI ALAT TENUN`,`info`,()=>{if(!l){c++,f.classList.add(`peek`);for(let e=0;e<r;e++)for(let t=0;t<i;t++)m[e][t].classList.toggle(`ghost`,o(e,t)&&!s[e][t]);setTimeout(()=>f.classList.remove(`peek`),1600)}},`small`);S.append(Y(`div`,`lf-section`,`<span>Contoh motif</span>`),C,Y(`p`,`text-mid`,X(e.note??`Corak tradisional selalunya simetri: kiri sama dengan kanan.`)),w,Y(`p`,`text-low`,`Tekan atau seret di sebelah kiri garis tengah. Sebelah kanan jadi cermin. (${X(n.label)})`));let T=Y(`div`,``,`<div class="lf-section"><span>${X(e.boardLabel??`Alat tenun`)}</span></div>`);T.append(d);let E=Y(`div`,`loom-wrap`);E.append(T,S),u.append(E),t.stage.append(u),g();function D(){l=!0,xm(`win`),f.classList.add(`shine`),setTimeout(()=>{let e=Y(`div`,`loom-cloth`);e.style.setProperty(`--cols`,String(i*3));for(let t=0;t<r*2;t++)for(let a=0;a<i*3;a++){let s=t%r,c=a%i,l=Y(`i`,o(s,c)?`on`:``);n.thread.length>2&&o(s,c)&&(l.style.background=h(s,c)),e.append(l)}E.replaceChildren(e)},900),setTimeout(()=>t.finish(!0,e.winText??`Motif ${e.motif} kamu kemas dan seimbang!`,c===0?3:c<=2?2:1),2600)}}function $m(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new jr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=eh(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=eh(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function eh(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var th=32,nh=7,rh=()=>(nh=nh*16807%2147483647,(nh-1)/2147483646);function ih(t){nh=t.length*977+13;let n=document.createElement(`canvas`);n.width=th,n.height=th;let i=n.getContext(`2d`),a=i.createImageData(th,th),o=(e,t,n)=>{let r=((t+th)%th*th+(e+th)%th)*4,i=Math.max(0,Math.min(255,Math.round(n*255)));a.data[r]=i,a.data[r+1]=i,a.data[r+2]=i,a.data[r+3]=255};for(let e=0;e<th;e++)for(let n=0;n<th;n++){let r=.92+rh()*.08;switch(t){case`planks`:{let t=Math.floor(e/8),i=t*13%th;r=.8+t*37%5*.04+rh()*.06+(Math.sin(n*.9+t)>.85?-.08:0),e%8==0&&(r=.52),e%8==1&&(r+=.08),n===i&&(r=.58);break}case`shingle`:{let t=Math.floor(e/6)%2?4:0,i=(n+t)%8,a=e%6;r=.86+rh()*.06-a*.025,a===5&&(r=.5),i===0&&(r=.62),a===0&&(r+=.1);break}case`thatch`:{let t=Math.floor(e/10);r=.7+(n*7+t*3)%5*.06+rh()*.05,e%10==9&&(r=.5),e%10==0&&(r+=.08);break}case`stone`:{let t=Math.floor(e/8),i=t%2?8:0,a=(n+i)%16,o=e%8;r=.82+(Math.floor((n+i)/16)*7+t*3)%4*.04+rh()*.06,(o===0||a===0)&&(r=.55),o===1&&a>0&&(r+=.06);break}case`grass`:r=.86+rh()*.1,rh()<.08&&(r=.7),rh()<.05&&(r=1.05);break;case`dirt`:r=.85+rh()*.1,rh()<.04&&(r=.68),rh()<.03&&(r=1.04);break;case`sand`:r=.92+rh()*.07,rh()<.03&&(r=.82);break;case`leaf`:{let t=Math.sin(n*.7)*Math.sin(e*.8)+Math.sin(n*.31+e*.45);r=.8+t*.1+rh()*.08,t>1.2&&(r=1.05),t<-1.1&&(r=.6);break}case`bark`:r=.75+n*5%4*.05+rh()*.06+(e%9==0?-.1:0);break;case`cloth`:r=.9+(n+e)%2*.05+rh()*.03;break;case`metal`:r=.85+e/th*.15+rh()*.03;break;default:r=.9+rh()*.08,rh()<.02&&(r=.78)}o(n,e,r)}i.putImageData(a,0,0);let s=new zi(n);return s.colorSpace=ze,s.wrapS=s.wrapT=e,s.magFilter=r,s.minFilter=c,s.anisotropy=4,s}var ah=new Map;function oh(e){let t=ah.get(e);return t||(t=ih(e),ah.set(e,t)),t}function sh(e,t=16){let n=t/th;return e.onBeforeCompile=e=>{e.uniforms.uTri={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTriPos;
varying vec3 vTriN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 triW = modelMatrix * vec4(transformed, 1.0);
#ifdef USE_INSTANCING
triW = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
#endif
vTriPos = triW.xyz;
vTriN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTriPos;
varying vec3 vTriN;
uniform float uTri;`).replace(`#include <map_fragment>`,`
        vec3 tb = pow(abs(vTriN), vec3(6.0)); tb /= (tb.x + tb.y + tb.z + 1e-5);
        vec4 tcx = texture2D(map, vTriPos.zy * uTri);
        vec4 tcy = texture2D(map, vTriPos.xz * uTri);
        vec4 tcz = texture2D(map, vTriPos.xy * uTri);
        diffuseColor *= tcx * tb.x + tcy * tb.y + tcz * tb.z;`)},e.customProgramCacheKey=()=>`tri${n}`,e}var ch=`#1A1226`;function lh(e,t){let n=parseInt(e.slice(1),16),r=e=>Math.max(0,Math.min(255,Math.round(t>=1?e+(255-e)*(t-1):e*t)));return`rgb(${r(n>>16&255)},${r(n>>8&255)},${r(n&255)})`}function uh(e,t,n){let r=document.createElement(`canvas`);r.width=20,r.height=32;let i=r.getContext(`2d`),a=(e,t,n,r,a)=>{i.fillStyle=a,i.fillRect(e,t,n,r)},o=e.skin,s=e.shirt,c=e.pants,l=e.hatColor??`#2A1A10`,u=`#2A1A10`,d=e.hat===`tudung`,f=n===0?0:n===1?1:-1,p=n===0?0:1,m=24+p;if(t===`side`)a(8+f*2,m,3,7-p,lh(c,.85)),a(9-f*2,m,3,7-p,c),a(8+f*2,30,4,2,`#2D2238`),a(9-f*2,30,4,2,`#3A2E48`);else{let e=+(f===1),t=+(f===-1);a(6,m,3,7-p-e,c),a(11,m,3,7-p-t,lh(c,.85)),a(6,30-e,3,2,`#2D2238`),a(11,30-t,3,2,`#2D2238`)}let h=15+p,g=d?27:24,_=d?12:10,v=d?4:5;t===`side`?(a(6,h,8,g-h+p,s),a(12,h,2,g-h+p,lh(s,.78)),a(6,h,1,g-h,lh(s,1.18))):(a(v,h,_,g-h+p,s),a(v+_-2,h,2,g-h+p,lh(s,.78)),a(v,h,1,g-h+p,lh(s,1.15)),d||a(v,g-1+p,_,1,lh(c,.7)));let y=n===0?0:f;t===`side`?(a(9+y*2,h+1,3,7,lh(s,.9)),a(9+y*2,h+8,3,2,o)):(a(3,h+1+Math.max(0,y),2,7,lh(s,.95)),a(15,h+1+Math.max(0,-y),2,7,lh(s,.8)),a(3,h+8+Math.max(0,y),2,2,o),a(15,h+8+Math.max(0,-y),2,2,lh(o,.9)));let b=4+p;a(5,b+1,10,9,o),a(6,b,8,11,o),a(13,b+1,2,9,lh(o,.85)),t===`down`?(a(7,b+6,1,2,ch),a(12,b+6,1,2,ch),a(6,b+8,2,1,lh(o,.88)),a(12,b+8,2,1,lh(o,.88)),a(9,b+9,2,1,lh(o,.6)),e.shades&&a(6,b+5,8,2,ch)):t===`side`&&(a(12,b+6,1,2,ch),a(15,b+6,1,2,o),e.shades&&a(10,b+5,5,2,ch));let x=e.hat??`none`,S=e=>{t===`up`?(a(5,b,10,10,e),a(6,b-1,8,1,e)):t===`side`?(a(5,b-1,9,4,e),a(5,b,4,8,e)):(a(5,b-1,10,4,e),a(5,b,1,6,e),a(14,b,1,6,e))};switch(x){case`songkok`:S(u),a(5,b-3,10,5,l),a(5,b-3,10,1,lh(l,1.4));break;case`kopiah`:S(u),a(5,b-2,10,3,l);break;case`cap`:S(u),a(5,b-2,10,4,l),a(6,b-3,8,1,l),t===`down`&&a(4,b+2,12,1,lh(l,.75)),t===`side`&&a(12,b+1,5,2,lh(l,.75));break;case`straw`:S(u),a(1,b+1,18,2,l),a(5,b-3,10,4,lh(l,1.1)),a(5,b-1,10,1,`#8E1F3A`);break;case`tudung`:{let e=l;a(4,b-1,12,4,e),t===`up`?a(4,b,12,15,e):t===`side`?(a(4,b,7,15,e),a(4,b-1,11,4,e)):(a(4,b,2,12,e),a(14,b,2,12,e),a(4,b+10,12,5,e),a(7,b+10,6,1,lh(e,.8))),a(4,b-1,12,1,lh(e,1.25));break}case`feather`:S(u),a(5,b-1,10,3,l);for(let e=0;e<5;e++)a(5+e*2,b-5+Math.abs(e-2),1,4-Math.abs(e-2)+1,e%2?`#FFFFFF`:ch);break;case`bun`:S(l),t===`up`||t===`side`?a(t===`side`?3:8,b-2,4,4,l):a(8,b-3,4,2,l);break;default:S(u)}let C=i.getImageData(0,0,20,32),w=(e,t)=>e>=0&&t>=0&&e<20&&t<32&&C.data[(t*20+e)*4+3]>0;i.fillStyle=ch;for(let e=0;e<32;e++)for(let t=0;t<20;t++)w(t,e)||(w(t-1,e)||w(t+1,e)||w(t,e-1)||w(t,e+1))&&i.fillRect(t,e,1,1);return r}function dh(e){let t=document.createElement(`canvas`);t.width=60,t.height=128;let n=t.getContext(`2d`);n.imageSmoothingEnabled=!1;for(let t=0;t<3;t++){n.drawImage(uh(e,`down`,t),t*20,0);let r=uh(e,`side`,t);n.save(),n.translate(t*20+20,32),n.scale(-1,1),n.drawImage(r,0,0),n.restore(),n.drawImage(r,t*20,64),n.drawImage(uh(e,`up`,t),t*20,96)}let i=new zi(t);return i.colorSpace=ze,i.magFilter=r,i.minFilter=r,i.generateMipmaps=!1,i.repeat.set(1/3,1/4),i}function fh(e){let t=document.createElement(`canvas`);t.width=16,t.height=16;let n=t.getContext(`2d`);if(nh=e===`grass`?99:199,e===`grass`){let e=[`#3F8F3A`,`#56A846`,`#6FBF52`,`#2F6B2C`];for(let t=0;t<9;t++){let r=1+Math.floor(rh()*14),i=5+Math.floor(rh()*9);n.fillStyle=e[t%4];for(let e=0;e<i;e++)n.fillRect(r+Math.round(e/i*(rh()-.5)*3),15-e,1,1)}}else{let e=[`#E6233F`,`#FFD24A`,`#FFFFFF`,`#FF9ACD`,`#9C94DB`];for(let t=0;t<4;t++){let r=2+Math.floor(rh()*11),i=4+Math.floor(rh()*6);n.fillStyle=`#3F8F3A`,n.fillRect(r,15-i,1,i),n.fillStyle=e[t%e.length],n.fillRect(r-1,14-i,3,2),n.fillRect(r,13-i,1,1)}}let i=new zi(t);return i.colorSpace=ze,i.magFilter=r,i.minFilter=r,i.generateMipmaps=!1,i}var ph=new Map,mh={},hh=(e,t)=>t.forEach(t=>mh[t.toUpperCase()]=e);hh(`planks`,[`#5A3A20`,`#6B4226`,`#8A5A33`,`#9A6A3F`,`#A0673A`,`#B98A5A`,`#A97A4C`,`#C8955E`,`#9C6B3E`,`#7A4B2A`,`#B9773F`,`#C86B3C`,`#8A6A3A`,`#3A2412`,`#2A1A0C`,`#C8553D`,`#FFD9A0`,`#E8C58A`]),hh(`bark`,[`#6B4A2A`,`#8A6A44`,`#9C7A50`,`#6B4A26`]),hh(`shingle`,[`#D9682B`,`#B9461F`,`#7A3B22`,`#6E2F1C`]),hh(`thatch`,[`#6E5A3A`]),hh(`leaf`,[`#4E9F3D`,`#63B54A`,`#3FA34D`,`#56B85A`,`#3F8F3A`,`#4FA348`,`#2F6B2C`,`#3E7A35`,`#8CC85A`,`#7DBA4A`,`#6AA83E`,`#3F8A35`,`#D9B94A`,`#C8A83A`]),hh(`stone`,[`#9A9488`,`#7A746C`,`#E8DCC0`]),hh(`sand`,[`#F2D99A`]),hh(`cloth`,[`#8E1F3A`,`#7A2A1C`,`#FFF4DC`,`#E9C55A`]),hh(`metal`,[`#C9A227`,`#2D2852`,`#DDF2FA`,`#BFE4F2`]);function gh(e,t={},n){let r=n??mh[e.toUpperCase()]??`plaster`,i=e+r+JSON.stringify(t),a=ph.get(i);return a||(a=sh(new Mo({color:e,roughness:.9,flatShading:!0,map:oh(r),...t})),ph.set(i,a)),a}function _h(e,t){return sh(new Mo({color:e,roughness:.9,flatShading:!0,transparent:!0,map:oh(t)}))}function vh(){ph.forEach(e=>e.dispose()),ph.clear()}function Z(e,t,n=0,r=0,i=0,a,o){let s=new G(e,gh(t,a,o));return s.position.set(n,r,i),s.castShadow=!0,s.receiveShadow=!0,s}var Q=(e,t,n,r,i=0,a=0,o=0,s,c)=>Z(new Ui(e,t,n),r,i,a+t/2,o,s,c),$=(e,t,n,r,i=0,a=0,o=0,s=7)=>Z(new Gi(e,t,n,s),r,i,a+n/2,o);function yh(e,t,n,r){let i=new lo(new Ta([new B(-e/2,0),new B(e/2,0),new B(0,t)]),{depth:n,bevelEnabled:!1});return i.translate(0,0,-n/2),Z(i,r)}function bh(e,t=`#FFD24A`,n=`#160F2B`,r=512,i=128){let a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`);o.fillStyle=t,o.fillRect(0,0,r,i),o.strokeStyle=n,o.lineWidth=10,o.strokeRect(5,5,r-10,i-10),o.fillStyle=n,o.font=`600 ${Math.round(i*.5)}px Fredoka, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e,r/2,i/2+4);let s=new zi(a);return s.colorSpace=ze,s}function xh(e,t,n,r){return new G(new ho(t,n),new Hr({map:bh(e,r),toneMapped:!1}))}var Sh={marketHall:e=>{let t=new U,n=10.5;t.add(Q(16,.2,n,`#E8DCC0`));let r=[];for(let e of[-7.6,-2.6,2.6,7.6])for(let n of[-5,5])t.add($(.26,.3,4.2,`#F2EEE2`,e,0,n,8)),r.push({x:e,z:n,r:.45});for(let e of[-5,5])t.add(Q(16.4,.5,.5,`#C8553D`,0,4.1,e));for(let e of[-7.6,7.6])t.add(Q(.5,.5,n+.4,`#C8553D`,e,4.1,0));let i=e=>_h(e,e===`#FFF4DC`?`plaster`:e===`#C8553D`?`planks`:`shingle`),a=new G(new Ki(1,1,4,1),e.color?_h(e.color,`shingle`):i(`#D9682B`));a.scale.set(16*.78,2.4,n*.78),a.rotation.y=Math.PI/4,a.position.y=5.55;let o=new G(new Ki(1,1,4,1),e.color?_h(e.color,`shingle`):i(`#B9461F`));o.scale.set(16*.38,2.2,n*.38),o.rotation.y=Math.PI/4,o.position.y=7.4;let s=new G(new Ui(16*.56,.9,n*.55),i(`#FFF4DC`));s.position.y=6.55;let c=[...t.children.filter(e=>e.position.y>4)];for(let e of[a,o,s])e.castShadow=!0,t.add(e);let l=[a,o,s];for(let e of c)e.material=i(`#C8553D`),l.push(e);if(e.label){let n=xh(e.label,6,1.2);n.position.set(0,4.6,5.32),n.material.transparent=!0,t.add(n),l.push(n)}return{object:t,colliders:r,roofs:l,footprint:[8.6,n/2+.6]}},stall:e=>{let t=new U,n=e.color??`#FF7B22`;t.add(Q(2.8,.95,1.1,`#9A6A3F`)),t.add(Q(2.9,.1,1.2,`#C8955E`,0,.95,0));let r=[`#FFD24A`,`#F25AA2`,`#25C773`,`#FF7B22`,`#ECE9FA`];for(let e=0;e<5;e++){let n=e%2?Z(new vo(.2,6,4),r[e],-1.1+e*.55,1.2,0):Q(.42,.3,.42,r[e],-1.1+e*.55,1.05,0);t.add(n)}for(let e of[-1.35,1.35])for(let n of[-.5,.5])t.add($(.05,.05,2.5,`#5A3A20`,e,0,n,5));let i=e=>_h(e,`cloth`),a=[],o=new G(new Ui(3.1,.12,1.7),i(n));o.position.set(0,2.55,.15),o.rotation.x=.18,o.castShadow=!0,t.add(o),a.push(o);for(let e=0;e<6;e++){let r=new G(new Ui(.5,.25,.06),i(e%2?`#FFFFFF`:n));r.position.set(-1.25+e*.5,2.27,.98),t.add(r),a.push(r)}if(e.label){let n=xh(e.label,2.8,.55,`#FFF4DC`);n.position.set(0,2.95,.72),n.rotation.x=-.25,n.material.transparent=!0,t.add(n),a.push(n)}return{object:t,colliders:[{x:-.8,z:0,r:.8},{x:.8,z:0,r:.8}],roofs:a,footprint:[2.4,3.4]}},stiltHouse:e=>{let t=new U,n=e.color??`#B9773F`;for(let e of[-2.2,0,2.2])for(let n of[-1.6,0,1.6])t.add($(.14,.16,1.3,`#5A3A20`,e,0,n,6));t.add(Q(5,.2,3.8,`#8A5A33`,0,1.3,0)),t.add(Q(4.6,1.9,3.3,n,0,1.5,0));for(let e of[-1.2,1.2])t.add(Q(.8,.8,.05,`#3A2412`,e,2.3,1.67));t.add(Q(.9,1.4,.05,`#5A3A20`,0,1.5,1.67));let r=yh(5.8,2.1,4.6,`#7A3B22`);r.position.y=3.4,r.rotation.y=Math.PI/2,t.add(r);for(let e=0;e<4;e++)t.add(Q(1,.12,.35,`#8A5A33`,0,.3*e+.1,2.2+.32*(3-e)));return{object:t,colliders:[{x:0,z:0,r:2.9}]}},rumah12:()=>{let e=new U;for(let t of[-3,-1,1,3])for(let n of[-2,0,2])e.add($(.18,.2,1.8,`#6B4226`,t,0,n,6));e.add(Q(7.2,.25,5,`#8A5A33`,0,1.8,0)),e.add(Q(6.8,2.2,4.6,`#A0673A`,0,2.05,0));for(let t=0;t<9;t++)e.add(Q(.06,2.1,.06,`#6B4226`,-3.2+t*.8,2.1,2.32));for(let t of[-2.2,.2,2.2])e.add(Q(.9,1,.06,`#2A1A0C`,t,2.6,2.34));e.add(Q(7.4,.25,.6,`#C8955E`,0,2,2.7));let t=yh(5.6,3.2,8.2,`#6E2F1C`);t.position.y=4.2,t.rotation.y=Math.PI/2,e.add(t);for(let t of[-4.1,4.1]){for(let n of[-1,1]){let r=Q(.12,.35,3.6,`#FFD9A0`);r.position.set(t,5.75,n*1.3),r.rotation.x=n*-.86,e.add(r)}let n=Z(new Ki(.18,.7,4),`#FFD9A0`,t,7.6,0);e.add(n)}for(let t=0;t<6;t++)e.add(Q(1.4,.14,.4,`#8A5A33`,0,.3*t+.1,3+.36*(5-t)));return{object:e,colliders:[{x:-2.2,z:0,r:2.5},{x:2.2,z:0,r:2.5}]}},jetty:()=>{let e=new U;for(let t=0;t<16;t++)e.add(Q(3.2,.14,.92,t%2?`#B98A5A`:`#A97A4C`,0,.06,-t-.5));for(let t=0;t<=16;t+=2)for(let n of[-1.55,1.55])e.add($(.12,.12,2,`#5A3A20`,n,-1.4,-t,6));return e.add(Q(4.5,.14,3,`#A97A4C`,.6,.06,-17)),{object:e,colliders:[]}},boat:e=>{let t=new U,n=e.color??`#3D93F0`,r=new lo(new Ta([new B(-2.4,.6),new B(-1.8,-.2),new B(1.8,-.2),new B(2.6,.8),new B(2.2,.7),new B(-2.2,.55)]),{depth:1.5,bevelEnabled:!1});if(r.translate(0,0,-.75),t.add(Z(r,n,0,0,0,void 0,`planks`)),t.add(Q(4.2,.08,1.3,`#FFF4DC`,0,.5,0)),t.add(Q(4.6,.16,.08,`#FFD24A`,0,.55,.78)),e.label){t.add(Q(1.4,1,1.1,`#FFFFFF`,-.6,.55,0)),t.add(Q(1.6,.12,1.3,n,-.6,1.55,0));let r=xh(e.label,2.6,.6);r.position.set(0,2.3,0),t.add(r)}return{object:t,colliders:[],bob:!0}},palm:e=>{let t=new U,n=(e.rot??e.at[0]*.37%1)*.4,r=0,i=0;for(let e=0;e<6;e++){let a=Z(new Gi(.15,.2,.9,6),e%2?`#8A6A44`:`#9C7A50`,i,r+.45,0);a.rotation.z=-n*.4,t.add(a),r+=.85,i+=n*.18*(e+1)*.3}for(let e=0;e<7;e++){let n=Z(new Ki(.4,2.6,4),e%2?`#3FA34D`:`#56B85A`,0,0,0);n.scale.z=.25,n.position.set(i,r,0);let a=e/7*Math.PI*2;n.rotation.set(0,a,0),n.rotateX(Math.PI/2+.55),n.translateY(1.1),t.add(n)}for(let e=0;e<3;e++)t.add(Z(new vo(.17,5,4),`#6B4A26`,i+Math.cos(e*2)*.25,r-.25,Math.sin(e*2)*.25));return{object:t,colliders:[{x:0,z:0,r:.45}]}},tree:()=>{let e=new U;return e.add($(.22,.3,1.6,`#6B4A2A`)),e.add(Z(new po(1.4,0),`#4E9F3D`,0,2.4,0)),e.add(Z(new po(1,0),`#63B54A`,.5,3.1,.3)),{object:e,colliders:[{x:0,z:0,r:.6}]}},rock:e=>{let t=new U,n=Z(new Ji(.8*(e.scale??1),0),`#9A9488`,0,.3,0);return n.scale.y=.6,t.add(n),{object:t,colliders:[{x:0,z:0,r:.8}]}},island:()=>{let e=new U,t=Z(new Gi(7.5,8.5,1,9),`#F2D99A`,0,-.2,0),n=Z(new Ki(6,5,8),`#3F8F3A`,0,2.6,0),r=Z(new Ki(4,3.4,7),`#4FA348`,3,1.8,2);return e.add(t,n,r),{object:e,colliders:[]}},mosque:()=>{let e=new U;e.add(Z(new Gi(4.5,5,.6,10),`#F2D99A`,0,-.1,0)),e.add(Q(4.2,2.4,4.2,`#BFE4F2`,0,.2,0)),e.add(Z(new vo(1.7,10,6,0,Math.PI*2,0,Math.PI/2),`#8FD0EA`,0,2.6,0,{metalness:.5,roughness:.2}));for(let[t,n]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])e.add($(.3,.35,5,`#DDF2FA`,t,.2,n,8)),e.add(Z(new Ki(.42,.9,8),`#8FD0EA`,t,5.6,n));return{object:e,colliders:[]}},loom:e=>{let t=new U;for(let e of[-.9,.9])for(let n of[-.5,.5])t.add($(.07,.07,1.4,`#6B4226`,e,0,n,5));t.add(Q(1.9,.08,1.1,`#8A5A33`,0,.75,0));let n=Q(1.5,.04,.9,e.color??`#8E1F3A`,0,.8,0);t.add(n);for(let e=0;e<5;e++)t.add(Q(1.5,.05,.06,`#FFD24A`,0,.82,-.36+e*.18));return t.add(Q(.9,.45,.6,`#8A5A33`,0,0,1)),{object:t,colliders:[{x:0,z:0,r:1}]}},lamp:()=>{let e=new U;return e.add($(.08,.1,3,`#2D2852`)),e.add(Z(new vo(.28,8,6),`#FFE8A0`,0,3.1,0,{emissive:`#FFD24A`,emissiveIntensity:2.2})),{object:e,colliders:[{x:0,z:0,r:.25}],lights:[{x:0,y:3,z:0,color:`#FFC870`,intensity:6}]}},crate:()=>{let e=new U;return e.add(Q(.8,.7,.8,`#B98A5A`)),e.add(Q(.84,.1,.84,`#8A5A33`,0,.35,0)),{object:e,colliders:[{x:0,z:0,r:.55}]}},umbrella:e=>{let t=new U;t.add($(.05,.05,2.4,`#ECE9FA`)),t.add(Z(new Ki(1.6,.7,8),e.color??`#FF7B22`,0,2.55,0)),t.add($(.7,.7,.08,`#FFFFFF`,0,.8,0,10)),t.add($(.06,.06,.8,`#ECE9FA`));for(let e of[0,2.1,4.2])t.add($(.22,.22,.45,`#9A6A3F`,Math.cos(e)*1.1,0,Math.sin(e)*1.1,8));return{object:t,colliders:[{x:0,z:0,r:1}]}},car:()=>{let e=new U;e.add(Q(2.1,.75,1.3,`#D7263D`,0,.35,0)),e.add(Q(1.25,.6,1.2,`#D7263D`,-.2,1.1,0)),e.add(Q(1.15,.45,1.24,`#A8E0FF`,-.2,1.17,0));for(let t of[-.7,.7])for(let n of[-.66,.66]){let r=Z(new Gi(.3,.3,.22,10),`#222`,t,.3,n);r.rotation.x=Math.PI/2,e.add(r)}return e.add(Q(.1,.18,.3,`#FFF4C2`,1.06,.6,.4),Q(.1,.18,.3,`#FFF4C2`,1.06,.6,-.4)),{object:e,colliders:[{x:-.6,z:0,r:.8},{x:.6,z:0,r:.8}]}},fence:()=>{let e=new U;for(let t=0;t<8;t++)e.add(Q(.14,.9,.14,`#ECE9FA`,-3.5+t,0,0));return e.add(Q(7.2,.1,.08,`#ECE9FA`,0,.65,0)),{object:e,colliders:[-3,-1,1,3].map(e=>({x:e,z:0,r:.5}))}},flowers:()=>{let e=new U;for(let t=0;t<7;t++){let n=t*.9;e.add($(.03,.03,.5,`#3F8F3A`,Math.cos(n)*.6,0,Math.sin(n)*.5,4)),e.add(Z(new po(.17,0),t%3?`#E6233F`:`#FF9ACD`,Math.cos(n)*.6,.55,Math.sin(n)*.5))}return{object:e,colliders:[]}},sign:e=>{let t=new U;t.add($(.08,.08,1.8,`#5A3A20`,-1,0,0),$(.08,.08,1.8,`#5A3A20`,1,0,0));let n=xh(e.label??``,2.8,.75);return n.position.set(0,1.6,.06),t.add(Q(3,.85,.08,`#160F2B`,0,1.18,0),n),{object:t,colliders:[{x:0,z:0,r:.6}]}},drying:()=>{let e=new U;for(let t of[-1.2,1.2])e.add($(.06,.06,1,`#5A3A20`,t,0,0,5));e.add(Q(2.6,.06,1.2,`#C8955E`,0,1,0));for(let t=0;t<12;t++)e.add(Z(new Gi(.13,.13,.03,8),`#E8C58A`,-1+t%6*.4,1.06,-.3+Math.floor(t/6)*.6));return{object:e,colliders:[{x:0,z:0,r:1.2}]}},longhouse:()=>{let e=new U,t=1.8,n=-1.2,r=2.6,i=4.6;for(let a=-16.6;a<=34/2;a+=2.4)for(let o of[-4.8,n,r,i-.2])e.add($(.13,.16,o===i-.2?t-.1:t,`#5A3A20`,a,0,o,6));let a=Q(34,.22,r- -5,`#9C6B3E`,0,t-.22,(-5+r)/2);e.add(a);let o=new G(new Ui(34,.16,i-r),new Mo({map:kh(`#C9A66B`,`#A9864E`,48),roughness:.9}));o.position.set(0,t-.18,(r+i)/2),o.receiveShadow=!0,o.castShadow=!0,e.add(o),e.add(Q(34,2.5,.16,`#8A5A33`,0,t,n)),e.add(Q(34,2.5,.16,`#7A4B2A`,0,t,-5));for(let r of[-34/2,34/2])e.add(Q(.16,2.5,n- -5,`#7A4B2A`,r,t,(-5+n)/2));for(let r=0;r<12;r++){let i=-34/2+(r+.5)*(34/12);if(e.add(Q(.95,1.9,.06,`#3A2412`,i,t,n+.1)),e.add(Q(1.15,.12,.08,`#C8955E`,i,t+1.9,n+.11)),r%3==1){let r=new G(new ho(1.1,1.3),new Mo({map:Nh(),roughness:1}));r.position.set(i+34/12/2,t+1.15,n+.1),e.add(r)}}for(let n of[-12,-6.5,11])e.add(Q(2.4,.05,1.2,`#E9C55A`,n,t-.08,3.6));let s=e=>_h(e,`thatch`),c=new lo(new Ta([new B(-(r- -5+1.4)/2,0),new B((r- -5+1.4)/2,0),new B(0,2.8)]),{depth:35.2,bevelEnabled:!1});c.translate(0,0,-35.2/2);let l=new G(c,s(`#6E5A3A`));l.rotation.y=Math.PI/2,l.position.set(0,t+2.5,(-5+r)/2),l.castShadow=!0,e.add(l);let u=Z(new Gi(.22,.26,3.2,7),`#7A4B2A`);u.rotation.x=Math.atan2(2.6,t),u.position.set(0,t/2-.05,i+1.3),e.add(u);for(let n=0;n<5;n++)e.add(Q(.7,.08,.32,`#9C6B3E`,0,t-.3-n*.36,i+.35+n*.5));return{object:e,colliders:[],roofs:[l],footprint:[17.6,5.2],platforms:[{x:[-34/2,34/2],z:[n+.25,r],y:t},{x:[-34/2,34/2],z:[r,i],y:t-.1}],ramps:[{x:[-.75,.75],z:[i,i+2.7],y0:t-.1,y1:0}],blocks:[{x:[-34/2-.3,17.3],z:[-5.3,n+.25]}]}},forestBank:()=>{let e=new U;e.add(Q(140,1.2,14,`#3E7A35`,0,-.4,0)),e.add(Q(140,.6,2,`#8A6A44`,0,-.6,7.2));for(let t=0;t<26;t++){let n=-66+t*5.2+t*37%5-2,r=-3+t*53%7-3,i=4+t*29%4;e.add($(.3,.45,i,`#6B4A2A`,n,0,r)),e.add(Z(new po(2+t*13%3*.6,0),t%3?`#2F6B2C`:`#3F8A35`,n,i+1,r))}return{object:e,colliders:[]}},bamboo:()=>{let e=new U;for(let t=0;t<9;t++){let n=t*.7,r=.25+t%3*.25,i=$(.1,.12,4+t%4*.8,t%2?`#7DBA4A`:`#6AA83E`,Math.cos(n)*r,0,Math.sin(n)*r,6);i.rotation.z=Math.cos(n)*.12,i.rotation.x=Math.sin(n)*.12,e.add(i)}return e.add(Z(new po(1.4,0),`#8CC85A`,0,4.8,0)),{object:e,colliders:[{x:0,z:0,r:.9}]}},firepit:()=>{let e=new U;for(let t=0;t<7;t++){let n=t/7*Math.PI*2;e.add(Z(new Ji(.22,0),`#7A746C`,Math.cos(n)*.7,.12,Math.sin(n)*.7))}e.add(Z(new Ki(.45,.8,6),`#FF9E3D`,0,.4,0,{emissive:`#FF7B22`,emissiveIntensity:3}));for(let t of[-.35,0,.35]){let n=$(.11,.11,1.5,`#7DBA4A`,t,0,-.3,6);n.rotation.x=.5,e.add(n)}return{object:e,colliders:[{x:0,z:0,r:.9}],lights:[{x:0,y:1,z:0,color:`#FF9A40`,intensity:14,flicker:!0}]}},padi:()=>{let e=new U;e.add(Q(12,.1,7,`#8A6A3A`,0,0,0));for(let t=0;t<6;t++)for(let n=0;n<10;n++)e.add(Z(new Ki(.28,.9,5),(t+n)%3?`#D9B94A`:`#C8A83A`,-5.4+n*1.2,.55,-2.8+t*1.1));return{object:e,colliders:[],blocks:[{x:[-6,6],z:[-3.5,3.5]}]}},bush:e=>{let t=new U,n=e.color??`#3F8A35`,r=.9+Math.abs(e.at[0]*7.3+e.at[1]*3.1)%1*.6;if(t.add(Z(new po(1.2*r,1),n,0,.9*r,0)),t.add(Z(new po(.9*r,1),`#56B85A`,.9*r,.7*r,.3)),t.add(Z(new po(.8*r,1),`#2F6B2C`,-.9*r,.6*r,-.2)),e.label===`flowering`)for(let e=0;e<6;e++)t.add(Z(new po(.16,0),e%2?`#FFD24A`:`#E6233F`,Math.cos(e)*1.1*r,1.2*r+e%3*.2,Math.sin(e)*.9*r+.4));return{object:t,colliders:[{x:0,z:0,r:1.1*r}]}},wau:e=>{let t=new U,n=new G(new go(new Ta(wh().map(([e,t])=>new B(e,t)))),new Mo({map:Eh(e.color??`#E6233F`),side:2,roughness:.8,emissive:`#ffffff`,emissiveMap:Eh(e.color??`#E6233F`),emissiveIntensity:.25}));n.castShadow=!0;let r=new G(new yo(.75,.035,4,16,Math.PI),gh(`#C8955E`));r.position.y=1.05,t.add(n,r);let i=e.label===`flying`;if(i){t.rotation.x=-.35;let n=new G(new Gi(.01,.01,(e.y??8)*1.6,3),new Hr({color:`#FFFFFF`,transparent:!0,opacity:.6}));n.position.set(0,-(e.y??8)*.7,(e.y??8)*.35),n.rotation.x=.45,t.add(n)}else t.add($(.05,.05,1.4,`#5A3A20`,0,-1.9,0,5));return{object:t,colliders:i?[]:[{x:0,z:0,r:.5}],bob:i}},wakaf:()=>{let e=new U,t=.7;e.add(Q(6.4,t,4.6,`#9C6B3E`));for(let n of[-2.9,2.9])for(let r of[-2,2])e.add($(.14,.16,3.2,`#6B4226`,n,t,r,6));let n=new G(new Ki(1,1,4,1),_h(`#7A3B22`,`shingle`));n.scale.set(5.2,2,4),n.rotation.y=Math.PI/4,n.position.y=t+4.1,n.castShadow=!0,e.add(n);for(let n=0;n<3;n++)e.add($(.32,.32,.3,`#8E1F3A`,-1.5+n*1.5,t,-1.6,12));return{object:e,colliders:[],roofs:[n],footprint:[3.6,2.7],platforms:[{x:[-3.2,3.2],z:[-2.3,2.3],y:t}],blocks:[{x:[-3.2,3.2],z:[-2.3,2.3]}]}},bunting:e=>{let t=new U;e.scale;for(let e of[-12/2,12/2])t.add($(.07,.08,3.4,`#ECE9FA`,e,0,0,6));let n=[`#E6233F`,`#FFD24A`,`#18B5C6`,`#25C773`,`#9257F2`,`#FF7B22`];for(let r=0;r<18;r++){let i=(r+.5)/18,a=-12/2+i*12,o=3.2-Math.sin(i*Math.PI)*.7;if(e.label===`lantern`){if(r%3)continue;let e=new G(new vo(.3,10,8),gh(`#E6233F`,{emissive:`#E6233F`,emissiveIntensity:.8},`cloth`));e.position.set(a,o-.4,0),e.scale.y=1.25,t.add(e);continue}let s=new G(new Ki(.22,.45,3),gh(n[r%n.length],{},`cloth`));s.position.set(a,o-.22,0),s.rotation.z=Math.PI,s.scale.z=.15,t.add(s)}return{object:t,colliders:[{x:-12/2,z:0,r:.3},{x:12/2,z:0,r:.3}]}},gasing:()=>{let e=new U;e.add(Q(2.2,.12,2.2,`#C8955E`));for(let[t,n,r]of[[-.5,-.4,`#E6233F`],[.5,.2,`#3D93F0`],[-.2,.6,`#FFD24A`]]){let i=Z(new Ki(.28,.32,10),r,t,.32,n);i.rotation.x=Math.PI,e.add(i,$(.29,.29,.1,r,t,.42,n,10))}return{object:e,colliders:[{x:0,z:0,r:1.3}]}},rakit:e=>{let t=new U;for(let e=0;e<6;e++){let n=$(.35,.35,9,`#7A6A4A`,0,-.35,-2.5+e*1,8);n.rotation.z=Math.PI/2,n.position.x=0,t.add(n)}t.add(Q(9,.14,6,`#B98A5A`,0,.02,0));for(let e of[-4.2,9/2-.3])for(let n of[-2.7,6/2-.3])t.add($(.1,.1,2.6,`#6B4226`,e,.15,n,6));let n=_h(e.color??`#6E2F1C`,`shingle`),r=new lo(new Ta([new B(-6/2-.6,0),new B(3.6,0),new B(0,1.8)]),{depth:10,bevelEnabled:!1});r.translate(0,0,-10/2);let i=new G(r,n);i.rotation.y=Math.PI/2,i.position.y=2.75,i.castShadow=!0,t.add(i);for(let[e,n]of[[-2.6,1],[0,1],[2.6,1]]){t.add($(.6,.6,.08,`#C8955E`,e,.85,n,10),$(.07,.07,.7,`#6B4226`,e,.15,n,5));for(let r of[-.8,.8])t.add(Q(.4,.45,.4,`#9A6A3F`,e+r,.15,n))}let a=[i];if(e.label){let n=xh(e.label,4,.7);n.position.set(0,3.1,3.4),n.material.transparent=!0,t.add(n),a.push(n)}return{object:t,colliders:[-2.6,0,2.6].map(e=>({x:e,z:1,r:1.1})),roofs:a,footprint:[5,3.5],platforms:[{x:[-9/2,9/2],z:[-6/2,6/2],y:.15}]}},tallTree:e=>{let t=new U,n=9+Math.abs(e.at[0]*3.7+e.at[1])%4;t.add($(.45,.7,n,`#B8AE98`,0,0,0,8));for(let e=0;e<4;e++){let n=Q(.18,1.6,1.3,`#A89E88`);n.position.set(Math.cos(e*1.57)*.7,.8,Math.sin(e*1.57)*.7),n.rotation.y=-e*1.57,t.add(n)}return t.add(Z(new po(3.2,1),`#2F6B2C`,0,n+.8,0)),t.add(Z(new po(2.4,1),`#3F8A35`,1.8,n+.3,.8)),t.add(Z(new po(2.2,1),`#4E9F3D`,-1.7,n+.4,-.6)),{object:t,colliders:[{x:0,z:0,r:1.1}]}},canopy:()=>{let e=new U,t=7.5;for(let n of[-12/2,12/2])e.add($(.55,.8,12,`#B8AE98`,n,0,0,8)),e.add(Q(2.2,.15,2.2,`#8A5A33`,n,t-.1,0)),e.add(Z(new po(3,1),`#2F6B2C`,n,12.5,0));for(let n=0;n<24;n++){let r=(n+.5)/24,i=-5+r*10,a=Math.sin(r*Math.PI)*.9;e.add(Q(.36,.06,.8,`#B98A5A`,i,t-a,0))}for(let n of[-.45,.45]){let r=[];for(let e=0;e<=16;e++){let i=e/16;r.push(new V(-5+i*10,t+.9-Math.sin(i*Math.PI)*.9,n))}e.add(new G(new bo(new ia(r),16,.03,4),gh(`#E8C58A`)))}return{object:e,colliders:[{x:-12/2,z:0,r:1.1},{x:12/2,z:0,r:1.1}]}},shophouse:e=>{let t=new U,n=e.color??`#9CD8C8`;t.add(Q(5,3,4,n,0,0,-1)),t.add(Q(4.4,2.2,.08,`#6B4226`,0,0,1.02)),t.add(Q(1.2,2,.1,`#3A2412`,0,0,1.06));let r=[],i=new G(new Ui(5,2.6,5.4),_h(n,`plaster`));i.position.set(0,4.3,-.3),i.castShadow=!0,t.add(i),r.push(i);for(let e of[-1.4,0,1.4]){let n=new G(new Ui(.8,1.3,.1),_h(`#2D7A6A`,`planks`));n.position.set(e,4.4,2.42),t.add(n),r.push(n)}let a=new lo(new Ta([new B(-3.2,0),new B(3.2,0),new B(0,1.6)]),{depth:5.3,bevelEnabled:!1});a.translate(0,0,-5.3/2);let o=new G(a,_h(`#B9461F`,`shingle`));o.rotation.y=Math.PI/2,o.position.set(0,5.6,-.3),o.castShadow=!0,t.add(o),r.push(o);for(let e of[-2.3,5/2-.2])t.add($(.16,.16,3,`#ECE9FA`,e,0,2.3,8));for(let e of[-1.3,1.3]){let n=Z(new vo(.28,10,8),`#E6233F`,e,2.6,2.3,{emissive:`#E6233F`,emissiveIntensity:.6});n.scale.y=1.25,t.add(n)}if(e.label){let n=xh(e.label,3.6,.6,`#160F2B`);n.material.map=bh(e.label,`#160F2B`,`#FFD24A`),n.position.set(0,3.25,2.36),n.material.transparent=!0,t.add(n),r.push(n)}return{object:t,colliders:[{x:-2.3,z:2.3,r:.3},{x:5/2-.2,z:2.3,r:.3}],roofs:r,footprint:[5/2,3.2],blocks:[{x:[-5/2,5/2],z:[-3,1.1]}]}},redBuilding:()=>{let e=new U,t=`#B5442F`,n=`#9A3626`;e.add(Q(14,6,6,t));for(let t=0;t<7;t++)for(let n of[1.2,3.9])e.add(Q(.9,1.4,.1,`#3A2412`,-5.4+t*1.8,n,3.02));e.add(Q(14.4,.3,6.4,n,0,6,0));let r=new lo(new Ta([new B(-3.4,0),new B(3.4,0),new B(0,2.4)]),{depth:14.6,bevelEnabled:!1});r.translate(0,0,-7.3);let i=Z(r,`#7A3B22`,0,0,0,void 0,`shingle`);i.rotation.y=Math.PI/2,i.position.y=6.3,e.add(i),e.add(Q(2.2,8,2.2,t,-9.5,0,4)),e.add(Q(2.6,.4,2.6,n,-9.5,8,4));let a=Z(new Ki(1.5,2,4),`#7A3B22`,-9.5,9.4,4,void 0,`shingle`);a.rotation.y=Math.PI/4,e.add(a);let o=new G(new Wi(.7,20),new Mo({color:`#FFF4DC`,emissive:`#FFF4DC`,emissiveIntensity:.3}));return o.position.set(-9.5,6.6,5.12),e.add(o),e.add(Q(.06,.5,.04,`#160F2B`,-9.5,6.6,5.15),Q(.4,.06,.04,`#160F2B`,-9.3,6.6,5.15)),{object:e,colliders:[{x:-9.5,z:4,r:1.6}],blocks:[{x:[-7.2,7.2],z:[-3.2,3.2]}]}},rumahMelaka:()=>{let e=new U;for(let t of[-3,-1,1,3])for(let n of[-2,0,2])e.add($(.16,.2,1.6,`#6B4226`,t,0,n,6));e.add(Q(7,.25,5,`#8A5A33`,0,1.6,0)),e.add(Q(6.6,2.2,4.6,`#C8955E`,0,1.85,0));for(let t of[-2,.6,2.4])e.add(Q(.9,1.1,.06,`#2D7A6A`,t,2.3,2.33));let t=new lo(new Ta([new B(-3.1,0),new B(3.1,0),new B(0,2.6)]),{depth:7.6,bevelEnabled:!1});t.translate(0,0,-3.8);let n=Z(t,`#6E2F1C`,0,0,0,void 0,`shingle`);n.rotation.y=Math.PI/2,n.position.y=4.05,e.add(n);let r=new Mo({map:Oh(),roughness:.6});for(let t=0;t<5;t++){let n=new G(new Ui(1.8,.32,.5),r);n.position.set(-1.6,.16+t*.32,4.05-t*.5),n.castShadow=!0,n.receiveShadow=!0,e.add(n)}for(let t of[-2.55,-.65])e.add(Q(.15,1.9,2.5,`#ECE9FA`,t,0,3.05));return{object:e,colliders:[{x:-1.6,z:3.4,r:1.1}],blocks:[{x:[-3.6,3.6],z:[-2.6,2.6]}]}},beca:e=>{let t=new U,n=e.color??`#E6233F`;for(let[e,n]of[[-.55,.5],[.55,.5],[0,-1]]){let r=Z(new yo(.38,.05,6,14),`#2D2852`,e,.38,n);r.rotation.y=Math.PI/2,t.add(r)}t.add(Q(1.4,.5,.9,n,0,.55,.5)),t.add(Q(1.4,.7,.15,n,0,1.05,.05));let r=Z(new vo(.85,10,6,0,Math.PI*2,0,Math.PI/2),`#FFD24A`,0,1.55,.4);r.scale.set(1,.6,.8),t.add(r);let i=[`#E6233F`,`#FF9ACD`,`#FFD24A`,`#25C773`,`#3D93F0`,`#FFFFFF`];for(let e=0;e<14;e++){let n=e/14*Math.PI*2;t.add(Z(new po(.13,0),i[e%i.length],Math.cos(n)*.8,1.55+Math.sin(e)*.15,.4+Math.sin(n)*.65,{emissive:i[e%i.length],emissiveIntensity:.35}))}return t.add($(.04,.04,1,`#2D2852`,0,.5,-1)),t.add(Q(.4,.06,.3,`#2D2852`,0,1,-1)),{object:t,colliders:[{x:0,z:0,r:1}]}},fortGate:()=>{let e=new U,t=`#A8705A`;for(let n of[-2.4,2.4])e.add(Q(2,4.5,2.4,t,n,0,0,void 0,`stone`));e.add(Q(6.8,1.4,2.4,t,0,4.5,0,void 0,`stone`)),e.add(Q(2.4,1,.3,`#ECE9FA`,0,4.7,1.25));let n=$(.18,.24,1.6,`#2D2852`,4.6,.3,1.8,10);return n.rotation.x=Math.PI/2-.2,e.add(n),{object:e,colliders:[{x:-2.4,z:0,r:1.5},{x:2.4,z:0,r:1.5}]}},rumahLimas:e=>{let t=new U,n=e.color??`#C8955E`;for(let e of[-3,-1,1,3])for(let n of[-2,0,2])t.add($(.16,.2,1.5,`#6B4226`,e,0,n,6));t.add(Q(7,.25,5,`#8A5A33`,0,1.5,0)),t.add(Q(6.6,2.3,4.6,n,0,1.75,0));for(let e of[-2.2,2.2])t.add(Q(.9,1.1,.06,`#2D7A6A`,e,2.3,2.33));t.add(Q(1,1.7,.06,`#3A2412`,0,1.75,2.33));let r=Z(new Ki(1,1,4,1),`#6E2F1C`,0,0,0,void 0,`shingle`);r.scale.set(5.9,3,4.6),r.rotation.y=Math.PI/4,r.position.y=5.55,t.add(r);for(let e of[-2.75,2.75])for(let n=0;n<14;n++)t.add(Q(.22,.3,.06,`#FFF4DC`,-3.6+n*.55,3.75,e));for(let e of[-3.85,3.85])for(let n=0;n<9;n++)t.add(Q(.06,.3,.22,`#FFF4DC`,e,3.75,-2.2+n*.55));t.add(Q(3.4,.2,1.6,`#8A5A33`,0,1.4,3.25));for(let e of[-1.6,1.6])t.add($(.08,.08,2.2,`#6B4226`,e,1.5,3.95,6));let i=Q(3.9,.12,2,`#7A3B22`,0,3.6,3.3,void 0,`shingle`);i.rotation.x=.3,t.add(i);for(let e=0;e<4;e++)t.add(Q(1.3,.12,.38,`#9A6A3F`,0,.3*e+.1,5.2-.36*e));return{object:t,colliders:[{x:-1.2,z:3.3,r:.5},{x:1.2,z:3.3,r:.5}],blocks:[{x:[-3.6,3.6],z:[-2.6,2.9]}]}},masjidJohor:()=>{let e=new U,t=`#F4F1E8`,n=`#6E8FB8`;e.add(Q(15,.4,9,`#E8DCC0`)),e.add(Q(12,4,6.4,t,0,.4,0));for(let t=0;t<6;t++){let n=-5+t*2;e.add(Q(.9,2,.08,`#2D5A7A`,n,1.2,3.22)),e.add(Z(new Wi(.45,10,0,Math.PI),`#2D5A7A`,n,3.2,3.25))}e.add(Q(12.6,.35,7,`#E0D8C8`,0,4.4,0));let r=Z(new Ki(1,1,4,1),n,0,0,0,void 0,`shingle`);r.scale.set(9.6,1.8,5.4),r.rotation.y=Math.PI/4,r.position.y=5.65,e.add(r),e.add(Q(5.6,1.6,3.4,t,0,5.8,0));let i=Z(new Ki(1,1,4,1),n,0,0,0,void 0,`shingle`);i.scale.set(4.6,1.5,2.9),i.rotation.y=Math.PI/4,i.position.y=8.15,e.add(i);for(let[r,i]of[[-6.6,-3.6],[6.6,-3.6],[-6.6,3.6],[6.6,3.6]])e.add(Q(1.4,7,1.4,t,r,.4,i)),e.add(Q(1.7,.3,1.7,`#E0D8C8`,r,7.4,i)),e.add(Q(1.1,1.2,1.1,t,r,7.7,i)),e.add(Z(new vo(.62,10,6,0,Math.PI*2,0,Math.PI/2),n,r,8.9,i,void 0,`shingle`)),e.add(Z(new Ki(.12,.7,6),`#FFD24A`,r,9.8,i));e.add(Q(2,11,2,t,0,.4,-3.4)),e.add(Q(2.4,.35,2.4,`#E0D8C8`,0,11.4,-3.4));let a=Z(new Ki(1.5,2,4),n,0,12.75,-3.4,void 0,`shingle`);a.rotation.y=Math.PI/4,e.add(a);let o=new G(new Wi(.6,20),new Mo({color:`#FFF4DC`,emissive:`#FFF4DC`,emissiveIntensity:.3}));return o.position.set(0,10,-2.38),e.add(o),{object:e,colliders:[],blocks:[{x:[-7.6,7.6],z:[-4.6,4.6]}]}},nanas:e=>{let t=new U;t.add(Q(10,.1,6,`#8A6A3A`));let n=[],r=[],i=new Ki(.09,.9,3);i.translate(0,.45,0);let a=new en,o=new jt,s=new dn,c=0;for(let e=0;e<5;e++)for(let t=0;t<9;t++){let l=-4.3+t*1.07+e%2*.3,u=-2.3+e*1.15;for(let e=0;e<7;e++)s.set(.75+e%2*.25,e/7*Math.PI*2+c,0,`YXZ`),o.setFromEuler(s),a.compose(new V(l,.08,u),o,new V(1,.8+e%3*.15,1)),n.push(i.clone().applyMatrix4(a));if((e*9+t)%3!=1){let e=new vo(.2,7,5);e.scale(1,1.35,1),e.translate(l,.42,u),r.push(e);let t=new Ki(.12,.3,4);t.translate(l,.8,u),n.push(t)}c+=1.3}let l=new G($m(n),gh(e.color??`#4FA348`,{},`leaf`)),u=new G($m(r),gh(`#E0A030`,{},`stone`));for(let e of[l,u])e.castShadow=!0,e.receiveShadow=!0,t.add(e);return{object:t,colliders:[],blocks:[{x:[-10/2,10/2],z:[-6/2,6/2]}]}},kudaKepang:()=>{let e=new U;for(let t of[-3.2,3.2])e.add($(.07,.08,1.3,`#5A3A20`,t,0,-.4,5));e.add(Q(6.6,.1,.1,`#5A3A20`,0,1.25,-.4));let t=new lo(new Ta([[-1,-.15],[-.85,-.4],[.7,-.35],[.75,.2],[.85,.55],[1.15,.58],[1.15,.78],[.75,.95],[.62,1.08],[.55,.85],[.35,.2],[-.2,.12],[-1,.1]].map(([e,t])=>new B(e,t))),{depth:.06,bevelEnabled:!1});return[`#E6233F`,`#160F2B`,`#FFD24A`].forEach((n,r)=>{let i=new G(t,new Mo({map:Mh(n),roughness:.9,side:2}));i.scale.setScalar(1.15),i.position.set(-2.2+r*2.2,.75+r%2*.15,.5-r%2*.6),i.rotation.set(.3,.3*(r-1),.08*(1-r)),i.castShadow=!0,e.add(i)}),{object:e,colliders:[{x:-2,z:0,r:.9},{x:0,z:0,r:.9},{x:2,z:0,r:.9}]}},grill:()=>{let e=new U;for(let t of[-1,1])for(let n of[-.3,.3])e.add($(.05,.05,.8,`#2D2852`,t,0,n,5));e.add(Q(2.4,.3,.8,`#5A5A62`,0,.8,0,void 0,`metal`));for(let t=0;t<9;t++)e.add(Q(.2,.08,.15,`#FF7B22`,-.95+t*.24,1.02,-.1+t%2*.2,{emissive:`#FF5A1A`,emissiveIntensity:2.4}));for(let t=0;t<8;t++)e.add(Q(.2,.06,.62,t%3?`#7DBA4A`:`#6AA83E`,-.9+t*.26,1.16,0));return{object:e,colliders:[{x:0,z:0,r:1.1}],lights:[{x:0,y:1.4,z:0,color:`#FF9A40`,intensity:8,flicker:!0}]}},gong:()=>{let e=new U;e.add(Q(1.6,.6,.5,`#5A3A20`));for(let t of[-.45,.05,.55]){let n=Z(new Gi(.22,.22,.12,12),`#C9A227`,t,.72,0,{metalness:.6,roughness:.35});e.add(n)}let t=$(.25,.3,.8,`#8E1F3A`,-1.1,0,.2,10);return e.add(t),{object:e,colliders:[{x:0,z:0,r:.8}]}}};function Ch(e){let t=Sh[e.kind];if(!t)throw Error(`No kit piece for "${e.kind}"`);let n=t(e),r=n.object;r.position.set(e.at[0],e.y??0,e.at[1]);let i=e.kind===`palm`?0:e.rot??0;r.rotation.y=i,e.scale&&r.scale.setScalar(e.scale);let a=Math.cos(i),o=Math.sin(i),s=e.scale??1;n.colliders=n.colliders.map(t=>({x:e.at[0]+(t.x*a+t.z*o)*s,z:e.at[1]+(-t.x*o+t.z*a)*s,r:t.r*s}));let c=t=>({x:[t.x[0]+e.at[0],t.x[1]+e.at[0]],z:[t.z[0]+e.at[1],t.z[1]+e.at[1]]});return n.platforms=n.platforms?.map(e=>({...c(e),y:e.y})),n.ramps=n.ramps?.map(e=>({...c(e),y0:e.y0,y1:e.y1})),n.blocks=n.blocks?.map(c),n}function wh(){let e=[[0,1.3],[.25,1],[1.3,.75],[1.05,.45],[.2,.45],[.14,.05],[.55,-.05],[.42,-.25],[.12,-.28],[.1,-.5],[.8,-.6],[.95,-.85],[.55,-.78],[0,-.9]],t=e.slice(1,-1).reverse().map(([e,t])=>[-e,t]);return[...e,...t]}var Th=new Map;function Eh(t){let n=Th.get(t);if(n)return n;let i=document.createElement(`canvas`);i.width=64,i.height=64;let a=i.getContext(`2d`);a.fillStyle=t,a.fillRect(0,0,64,64),a.fillStyle=`#FFD24A`;for(let e=4;e<64;e+=12)for(let t=e/12%2?6:0;t<64;t+=12)a.fillRect(t,e,4,4),a.fillRect(t+1,e-2,2,8),a.fillRect(t-2,e+1,8,2);a.fillStyle=`#1A1226`,a.fillRect(31,0,2,64),a.fillStyle=`#FFFFFF`;for(let e=0;e<64;e+=8)a.fillRect(e,30,4,2);return n=new zi(i),n.colorSpace=ze,n.magFilter=r,n.wrapS=n.wrapT=e,n.repeat.set(.4,.4),Th.set(t,n),n}var Dh=null;function Oh(){if(Dh)return Dh;let e=document.createElement(`canvas`);e.width=64,e.height=16;let t=e.getContext(`2d`),n=[`#3D93F0`,`#25C773`,`#F25AA2`,`#FFB224`];for(let e=0;e<4;e++){let r=e*16;t.fillStyle=`#FFF4DC`,t.fillRect(r,0,16,16),t.fillStyle=n[e],t.fillRect(r+1,1,14,14),t.fillStyle=`#FFF4DC`,t.fillRect(r+6,3,4,10),t.fillRect(r+3,6,10,4),t.fillStyle=`#E6233F`,t.fillRect(r+7,7,2,2)}return Dh=new zi(e),Dh.colorSpace=ze,Dh.magFilter=r,Dh}function kh(e,t,n){let r=document.createElement(`canvas`);r.width=512,r.height=16;let i=r.getContext(`2d`);for(let r=0;r<n;r++)i.fillStyle=r%2?t:e,i.fillRect(r*512/n,0,512/n,16);let a=new zi(r);return a.colorSpace=ze,a}var Ah=null,jh=new Map;function Mh(t){let n=jh.get(t);if(n)return n;let i=document.createElement(`canvas`);i.width=i.height=32;let a=i.getContext(`2d`);for(let e=0;e<32;e+=4)for(let t=0;t<32;t+=4)a.fillStyle=(t+e)/4%2?`#E8D2A6`:`#C8A36A`,a.fillRect(t,e,4,4);a.fillStyle=t,a.fillRect(0,10,32,6),a.fillStyle=`#FFFFFF`;for(let e=2;e<32;e+=8)a.fillRect(e,12,3,2);return n=new zi(i),n.magFilter=r,n.colorSpace=ze,n.wrapS=n.wrapT=e,n.repeat.set(1.5,1.5),jh.set(t,n),n}function Nh(){if(Ah)return Ah;let e=document.createElement(`canvas`);e.width=128,e.height=160;let t=e.getContext(`2d`);t.fillStyle=`#7A2A1C`,t.fillRect(0,0,128,160);for(let e=0;e<5;e++)for(let n=0;n<4;n++){let r=16+n*32,i=16+e*32;t.fillStyle=(n+e)%2?`#F1E2C2`:`#1E120C`,t.beginPath(),t.moveTo(r,i-13),t.lineTo(r+13,i),t.lineTo(r,i+13),t.lineTo(r-13,i),t.closePath(),t.fill(),t.fillStyle=`#C8553D`,t.fillRect(r-3,i-3,6,6)}return t.fillStyle=`#1E120C`,t.fillRect(0,0,128,6),t.fillRect(0,154,128,6),Ah=new zi(e),Ah.colorSpace=ze,Ah}var Ph=new Wi(.42,16);Ph.rotateX(-Math.PI/2);var Fh=new Hr({color:`#000000`,transparent:!0,opacity:.28,depthWrite:!1});function Ih(e,t){let n=e.height??1,i=t?jm.sheets.get(t):void 0,a=(i?2.2:2.05)*n,o=i?a*i.cellW/i.cellH:a*20/32,s=new U,c;i?(c=new zi(i.canvas),c.colorSpace=ze,c.magFilter=r,c.minFilter=r,c.generateMipmaps=!1,c.repeat.set(1/i.cols,1/i.rows)):c=dh(e);let l=i?.cols??3,u=i?.rows??4,d=new ho(o,a);d.translate(0,a/2,0);let f=new G(d,new Mo({map:c,alphaTest:.5,side:2,roughness:1,emissive:`#ffffff`,emissiveMap:c,emissiveIntensity:.22}));f.castShadow=!0,f.customDepthMaterial=new No({depthPacking:Re,map:c,alphaTest:.5});let p=new G(Ph,Fh);p.position.y=.03,p.scale.setScalar(n),s.add(p,f);let m={group:s,sprite:f,tex:c,height:a,cols:l,rows:u};return Lh(m,0,0),m}function Lh(e,t,n){if(e.rows===1){e.tex.offset.set(0,0);return}e.tex.offset.set(Math.min(n,e.cols-1)/e.cols,1-(Math.min(t,e.rows-1)+1)/e.rows)}function Rh(e,t,n){let r=e.group.rotation.y%(Math.PI*2);r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2),e.sprite.rotation.y=-e.group.rotation.y;let i=Math.abs(r),a=i<Math.PI/4?0:i>3*Math.PI/4?3:r>0?2:1;Lh(e,a,t>.6?[1,0,2,0][Math.floor(n*(5+t))%4]:0),e.rows===1&&(e.sprite.scale.x=a===1?-1:1),e.sprite.position.y=t>.6?0:Math.max(0,Math.sin(n*2.4))*.02}var zh=`#160F2B`;function Bh(e){let t=Y(`div`,`mg-stage`),n=Y(`canvas`);n.width=720,n.height=405,t.append(n),e.stage.append(t);let r=n.getContext(`2d`),i={x:720/2,y:405/2,down:!1,active:!1},a=new Set,o=new Map,s=e=>{let t=n.getBoundingClientRect();i.x=(e.clientX-t.left)/t.width*720,i.y=(e.clientY-t.top)/t.height*405};n.addEventListener(`pointerdown`,e=>{i.down=!0,i.active=!0,s(e);try{n.setPointerCapture(e.pointerId)}catch{}}),n.addEventListener(`pointermove`,e=>{s(e),e.pointerType===`mouse`&&(i.active=!0)}),n.addEventListener(`pointerup`,()=>{i.down=!1}),n.addEventListener(`pointercancel`,()=>{i.down=!1});let c=e=>{a.add(e.code);let t=o.get(e.code);t&&!e.repeat&&(e.preventDefault(),t()),[`ArrowUp`,`ArrowDown`,`Space`].includes(e.code)&&e.preventDefault()},l=e=>a.delete(e.code);window.addEventListener(`keydown`,c),window.addEventListener(`keyup`,l),e.win.closed.then(()=>{window.removeEventListener(`keydown`,c),window.removeEventListener(`keyup`,l)});let u=0;return{g:r,canvas:n,pointer:i,keys:a,onKey:(e,t)=>o.set(e,t),loop:t=>{let r=performance.now(),i=r,a=o=>{if(!e.alive()||!n.isConnected)return;let s=Math.min(.05,(o-r)/1e3);r=o,t(s,(o-i)/1e3),u=requestAnimationFrame(a)};u=requestAnimationFrame(a),e.win.closed.then(()=>cancelAnimationFrame(u))}}}function Vh(e,t,n,r,i=22,a=`#fff`,o=`center`){e.font=`600 ${i}px Fredoka, sans-serif`,e.textAlign=o,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=i*.22,e.strokeStyle=zh,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}function Hh(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function Uh(e,t,n,r,i,a,o=`walk`){e.save(),e.translate(t,n),e.scale(r,r),e.lineWidth=3,e.strokeStyle=zh,e.lineJoin=`round`,e.lineCap=`round`;let s=a?Math.sin(i*9)*6:0;e.fillStyle=`#2D3A6B`,Hh(e,-9+s*.6,-26,8,26,3),e.fill(),e.stroke(),Hh(e,1-s*.6,-26,8,26,3),e.fill(),e.stroke(),e.fillStyle=`#FFFFFF`,Hh(e,-11+s*.6,-4,11,6,3),e.fill(),e.stroke(),Hh(e,-1-s*.6,-4,11,6,3),e.fill(),e.stroke(),e.fillStyle=`#FF9E3D`,Hh(e,-19,-52,10,22,4),e.fill(),e.stroke(),e.fillStyle=`#25C773`,Hh(e,-12,-56,24,32,8),e.fill(),e.stroke(),e.fillStyle=`rgba(255,255,255,.25)`,Hh(e,-9,-53,8,12,4),e.fill(),e.strokeStyle=`#C68B5E`,e.lineWidth=6,e.beginPath(),o===`up`?(e.moveTo(4,-50),e.lineTo(14,-66)):(e.moveTo(2,-50),e.lineTo(6-s*.8,-32)),e.stroke(),e.strokeStyle=zh,e.lineWidth=3,e.fillStyle=`#C68B5E`,e.beginPath(),e.arc(2,-70,14,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=zh,e.beginPath(),e.arc(9,-72,2.2,0,Math.PI*2),e.fill(),e.fillStyle=`#EE3D66`,e.beginPath(),e.arc(2,-73,14,Math.PI,0),e.closePath(),e.fill(),e.stroke(),Hh(e,8,-76,14,5,2),e.fill(),e.stroke(),e.restore()}function Wh(e,t,n,r,i,a=1){e.save(),e.translate(t,n),e.scale(a,1),e.strokeStyle=`#6B4226`,e.lineWidth=9,e.lineCap=`round`,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(18,-r*.5,8,-r),e.stroke();let o=Math.sin(i*1.3)*.06;e.fillStyle=`#2F8A3C`,e.strokeStyle=zh,e.lineWidth=2.5;for(let t=0;t<6;t++){let n=-Math.PI/2+(t-2.5)*.55+o;e.save(),e.translate(8,-r),e.rotate(n),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(30,-14,62,10),e.quadraticCurveTo(30,0,0,0),e.fill(),e.stroke(),e.restore()}e.fillStyle=`#7A4B2A`,e.beginPath(),e.arc(10,-r+6,5,0,Math.PI*2),e.arc(3,-r+8,5,0,Math.PI*2),e.fill(),e.restore()}function Gh(e,t,n,r,i,a,o,s,c=!0){if(e.save(),e.translate(n,r),e.rotate(a),c){e.strokeStyle=`#FFD24A`,e.lineWidth=4;for(let t of[-.25,.25]){e.beginPath(),e.moveTo(t*i,i*.85);for(let n=1;n<=8;n++)e.lineTo(t*i+Math.sin(s*5+n*.9)*7,i*.85+n*i*.22);e.stroke()}}let l=n=>{e.beginPath(),t.forEach(([t,r],a)=>a?e.lineTo(t*i*n,-r*i*n):e.moveTo(t*i*n,-r*i*n)),e.closePath()};l(1),e.fillStyle=`#FFFFFF`,e.fill(),e.lineWidth=3.5,e.strokeStyle=zh,e.stroke(),l(.86),e.fillStyle=o,e.fill(),l(.62),e.fillStyle=`#FFD24A`,e.fill(),l(.4),e.fillStyle=`#25A065`,e.fill(),e.fillStyle=zh,e.fillRect(-1.5,-i*1.3,3,i*2.2),e.strokeStyle=`#8A5A33`,e.lineWidth=3,e.beginPath(),e.arc(0,-i*1.05,i*.75,Math.PI*1.12,Math.PI*1.88),e.stroke(),e.restore()}function Kh(e,t){let n=Bh(t),r=Y(`div`,`mg-controls`),i=!1,a=_m(`🪁 TAHAN UNTUK NAIK (SPACE)`,`go`,void 0,`big`);a.addEventListener(`pointerdown`,e=>{e.preventDefault(),i=!0,a.classList.add(`pressed`)});for(let e of[`pointerup`,`pointerleave`,`pointercancel`])a.addEventListener(e,()=>{i=!1,a.classList.remove(`pressed`)});r.append(a),t.stage.append(r);let o=[.42,.78],s=Math.min(e.target,8),c=.18,l=0,u=e.seconds,d=0,f=!1,p=!1,m=5,h=0,g=0,_=``,v=0,y=0,b=wh(),x=[{x:140,y:90,c:`#3D93F0`,s:13,p:0},{x:600,y:70,c:`#F25AA2`,s:11,p:2},{x:520,y:150,c:`#FF9E3D`,s:9,p:4}],S=()=>{t.hud.innerHTML=`<span class="lf-pill">⭐ Dalam zon: ${d.toFixed(1)} / ${s} s</span><span class="lf-pill">⏱ ${Math.ceil(u)} s</span>`};S();let C=e=>267-e*227;n.loop((r,a)=>{let w=n.g;if(f)return;let T=i||n.keys.has(`Space`)||n.keys.has(`ArrowUp`)||n.pointer.down;u-=r,y+=r,v=Math.max(0,v-r),l+=((T?.36:-.2)-l)*Math.min(1,r*3.5),m-=r,m<=0&&(g=Math.random()<.5?-1:1,h=1.4,m=5+Math.random()*3,_=g>0?`🌬️ Angin tolak naik!`:`🌬️ Angin tolak turun!`,v=1.4),h=Math.max(0,h-r),c=Math.max(.05,Math.min(.97,c+(l+g*.1*Math.min(1,h))*r));let E=c>=o[0]&&c<=o[1];if(E&&(d+=r,p||xm(`ok`)),p=E,y>.2&&(y=0,S()),d>=s){f=!0,S(),xm(`win`),setTimeout(()=>t.finish(!0,`Wau bulan kamu terbang tinggi! Busurnya berdengung "ngung-ngung" di langit pantai.`,u>e.seconds*.5?3:u>e.seconds*.25?2:1),300);return}if(u<=0){f=!0,t.finish(!1,`${d.toFixed(1)} saat dalam zon. Tahan untuk naik, lepas untuk turun. Duduk dalam jalur hijau!`);return}let D=w.createLinearGradient(0,0,0,287);D.addColorStop(0,`#5AB8F2`),D.addColorStop(.7,`#BDE7FF`),D.addColorStop(1,`#FFE6B8`),w.fillStyle=D,w.fillRect(0,0,720,287);let O=w.createRadialGradient(610,70,10,610,70,90);O.addColorStop(0,`rgba(255,248,210,1)`),O.addColorStop(.3,`rgba(255,230,150,.8)`),O.addColorStop(1,`rgba(255,230,150,0)`),w.fillStyle=O,w.fillRect(500,0,220,180),w.fillStyle=`rgba(255,255,255,.9)`;for(let e=0;e<5;e++){let t=(e*190+a*(8+e*2))%960-120,n=50+e%3*40;w.beginPath(),w.ellipse(t,n,46,13,0,0,Math.PI*2),w.ellipse(t+26,n-8,26,12,0,0,Math.PI*2),w.ellipse(t-24,n-4,22,10,0,0,Math.PI*2),w.fill()}for(let e of x){let t=e.x+Math.sin(a*.7+e.p)*14,n=e.y+Math.sin(a*1.1+e.p)*8;w.strokeStyle=`rgba(255,255,255,.5)`,w.lineWidth=1,w.beginPath(),w.moveTo(t,n+e.s),w.lineTo(t-60,287),w.stroke(),w.globalAlpha=.75,Gh(w,b,t,n,e.s,Math.sin(a+e.p)*.1,e.c,a,!1),w.globalAlpha=1}let k=C(o[1]),A=C(o[0]);w.fillStyle=E?`rgba(123,245,166,.32)`:`rgba(123,245,166,.18)`,w.fillRect(0,k,720,A-k),w.setLineDash([12,10]),w.strokeStyle=`rgba(255,255,255,.85)`,w.lineWidth=3,w.beginPath(),w.moveTo(0,k),w.lineTo(720,k),w.moveTo(0,A),w.lineTo(720,A),w.stroke(),w.setLineDash([]),Vh(w,`ZON TERBANG`,16,k+16,15,`#FFFFFF`,`left`),w.fillStyle=`#2F96CF`,w.fillRect(0,287,720,50),w.fillStyle=`#56C2E0`,w.fillRect(0,317,720,30),w.strokeStyle=`rgba(255,255,255,.8)`,w.lineWidth=2.5;for(let e=0;e<3;e++){w.beginPath();for(let t=0;t<=720;t+=12)w.lineTo(t,299+e*14+Math.sin(t*.04+a*(1.5+e*.4)+e)*2.5);w.stroke()}w.fillStyle=`#E9C98A`,w.beginPath(),w.moveTo(0,347);for(let e=0;e<=720;e+=20)w.lineTo(e,345+Math.sin(e*.02)*6);w.lineTo(720,405),w.lineTo(0,405),w.fill(),w.fillStyle=`#F6DFA4`,w.beginPath(),w.moveTo(0,357);for(let e=0;e<=720;e+=20)w.lineTo(e,355+Math.sin(e*.03+1)*5);w.lineTo(720,405),w.lineTo(0,405),w.fill(),Wh(w,40,365,150,a),Wh(w,690,369,170,a+1,-1);let ee=420+Math.sin(a*.9)*40*(1-c*.4),j=C(c);if(w.strokeStyle=`rgba(255,255,255,.95)`,w.lineWidth=2,w.beginPath(),w.moveTo(205.4,383-66*1.1),w.quadraticCurveTo((190+ee)/2,Math.max(j,323)+(T?10:50),ee,j+22),w.stroke(),Uh(w,190,383,1.1,a,!1,`up`),E){w.globalAlpha=.5+Math.sin(a*8)*.3,w.strokeStyle=`#FFFFFF`,w.lineWidth=2;for(let e of[44,56])w.beginPath(),w.arc(ee,j-34,e,-2.4,-.7),w.stroke();w.globalAlpha=1}Gh(w,b,ee,j,30,Math.sin(a*2)*.1+l*.4,`#E6233F`,a),E&&Vh(w,`♪ ngung-ngung ♪`,ee+70,Math.max(52,j-40),16,`#FFFFFF`),w.fillStyle=`rgba(22,15,43,.6)`,Hh(w,720/2-150,12,300,22,11),w.fill(),w.fillStyle=`#FFD24A`,Hh(w,720/2-147,15,Math.max(14,d/s*294),16,8),w.fill(),Vh(w,`${Math.floor(d/s*100)}%`,720/2,23,14);let M=c<o[0]?`▲ TAHAN untuk naik`:c>o[1]?`▼ LEPAS sikit`:`Bagus! Kekalkan…`;Vh(w,v>0?_:M,720/2,383,20,v>0?`#FFD24A`:E?`#7BF5A6`:`#FFFFFF`)})}function qh(e,t){let n=Bh(t),r=Y(`div`,`mg-controls`),i=(e,t)=>{e.addEventListener(`pointerdown`,n=>{n.preventDefault(),t(!0),e.classList.add(`pressed`)});for(let n of[`pointerup`,`pointerleave`,`pointercancel`])e.addEventListener(n,()=>{t(!1),e.classList.remove(`pressed`)})},a=!1,o=!1,s=_m(`◀ (A)`,`neutral`,void 0,`big`);i(s,e=>a=e);let c=_m(`📷 GAMBAR (C)`,`info`,()=>D(),`big`),l=_m(`(D) ▶`,`neutral`,void 0,`big`);i(l,e=>o=e),r.append(s,c,l),t.stage.append(r),n.onKey(`KeyC`,()=>D()),n.onKey(`Space`,()=>D());let u=0,d=0,f=0,p=e.seconds,m=0,h=``,g=0,_=!1,v=0,y=0,b=3,x=0,S=0,C=new Set,w=e.spots.map((t,n)=>({name:t,at:(n+1)/(e.spots.length+1)})),T=null,E=()=>{t.hud.innerHTML=`<span class="lf-pill">🌉 ${Math.round(u*100)}%</span><span class="lf-pill">📷 ${C.size} / ${e.need}</span><span class="lf-pill">⏱ ${Math.ceil(p)} s</span>`};E();function D(){_||(T&&!C.has(T.name)?(C.add(T.name),xm(`snap`),h=`📷 ${T.name}!`,g=1.4,O=1,setTimeout(()=>{T=null},500)):(xm(`click`),h=`Belum ada haiwan. Terus berjalan!`,g=.9),E())}let O=0,k=0;n.canvas.addEventListener(`pointerdown`,()=>{T&&D()}),n.loop((r,i)=>{let s=n.g;if(_)return;p-=r,k+=r,g=Math.max(0,g-r),O=Math.max(0,O-r*3);let c=(o||n.keys.has(`KeyD`)||n.keys.has(`ArrowRight`)?1:0)-(a||n.keys.has(`KeyA`)||n.keys.has(`ArrowLeft`)?1:0),l=w.find(e=>!C.has(e.name)&&u>=e.at-.001);l&&!T&&(T={name:l.name,t:0},xm(`ok`)),T&&(T.t+=r);let D=m<=0&&!T;if(b-=r,b<=0&&x<=0&&(S=Math.random()<.5?-1:1,x=1),x>0&&(x-=r,x<=0&&(y=S,b=2.5+Math.random()*2,setTimeout(()=>{y=0},1200))),m>0?(m-=r,d*=.85,f=0):(f+=(y*.55+d*.25+c*1.4)*r,f*=.2**r,d+=f*r*1.3,d*=1-r*.25,D&&(u=Math.min(1,u+r/20)),Math.abs(d)>1&&(m=.8,v++,d=0,h=`Hup! Pegang tali…`,g=1,xm(`bad`))),k>.25&&(k=0,E()),u>=1&&C.size>=Math.min(e.need,w.length)){_=!0,E(),xm(`win`),setTimeout(()=>t.finish(!0,`Kamu melintas jambatan kanopi dan merakam ${C.size} haiwan hutan. Hebat!`,v===0?3:v<=2?2:1),300);return}if(p<=0){_=!0,t.finish(!1,`Masa tamat. Condong ke arah bertentangan angin supaya tak jatuh!`);return}let A=s.createLinearGradient(0,0,0,405);A.addColorStop(0,`#E6F7D8`),A.addColorStop(.5,`#A8D69A`),A.addColorStop(1,`#3C7A3A`),s.fillStyle=A,s.fillRect(0,0,720,405),s.fillStyle=`rgba(255,255,230,.18)`;for(let e=0;e<4;e++)s.beginPath(),s.moveTo(80+e*150,0),s.lineTo(140+e*150,0),s.lineTo(40+e*150+200,405),s.lineTo(e*150+160,405),s.fill();for(let[e,t,n]of[[`#B5DCA0`,120,.15],[`#86C072`,175,.35],[`#5A9E4B`,235,.6]]){s.fillStyle=e,s.beginPath(),s.moveTo(0,405);for(let e=-20;e<=740;e+=34){let r=e-u*300*n%34;s.lineTo(r,t-18-Math.abs(Math.sin(e*.13+t))*26)}s.lineTo(720,405),s.fill(),s.fillStyle=`rgba(230,247,216,.25)`,s.fillRect(0,t,720,30)}for(let[e,t]of[[0,1],[720,-1]]){s.fillStyle=`#6B4A2E`,s.strokeStyle=zh,s.lineWidth=3,s.fillRect(e-(t<0?60:0),0,60,405),s.strokeRect(e-(t<0?60:0),-4,60,413),s.strokeStyle=`rgba(0,0,0,.25)`,s.lineWidth=2;for(let n=20;n<405;n+=46)s.beginPath(),s.moveTo(e+t*12,n),s.lineTo(e+t*34,n+22),s.stroke();s.fillStyle=`#A0743F`,s.strokeStyle=zh,s.lineWidth=3,Hh(s,t>0?0:634,264,86,14,4),s.fill(),s.stroke()}s.strokeStyle=`#2E6B2A`,s.lineWidth=3;for(let e of[150,330,520])s.beginPath(),s.moveTo(e,0),s.quadraticCurveTo(e+Math.sin(i+e)*14,60,e+Math.sin(i*.8+e)*8,110),s.stroke(),s.fillStyle=`#4FA04A`,s.beginPath(),s.ellipse(e+Math.sin(i*.8+e)*8,112,7,4,.5,0,Math.PI*2),s.fill();let ee=Math.sin(i*1.6)*3+d*6,j=e=>268+Math.sin((e-70)/580*Math.PI)*(24+ee);s.strokeStyle=`#D9B57A`,s.lineWidth=3,s.beginPath();for(let e=70;e<=650;e+=8)s.lineTo(e,j(e)-52);s.stroke();for(let e=70;e<=650;e+=18)s.fillStyle=`#B98A5A`,s.strokeStyle=zh,s.lineWidth=2,s.fillRect(e,j(e),15,8),s.strokeRect(e,j(e),15,8);let M=96+u*510,te=j(M);s.save(),s.translate(M,te),s.rotate(d*.55),Uh(s,0,0,.85,i,D),s.restore(),s.strokeStyle=`rgba(232,197,138,.9)`,s.lineWidth=2,s.beginPath();for(let e=70;e<=650;e+=8)s.lineTo(e,j(e)-40);s.stroke();for(let e=70;e<=650;e+=18)s.beginPath(),s.moveTo(e,j(e)),s.lineTo(e+9,j(e)-40),s.moveTo(e+18,j(e)),s.lineTo(e+9,j(e)-40),s.stroke();let ne=s.createLinearGradient(0,315,0,405);if(ne.addColorStop(0,`rgba(230,247,216,0)`),ne.addColorStop(1,`rgba(230,247,216,.75)`),s.fillStyle=ne,s.fillRect(0,315,720,90),x>0||y!==0){let e=x>0?S:y;s.globalAlpha=x>0?.6+Math.sin(i*20)*.3:.9,Vh(s,e>0?`💨 ANGIN DARI KIRI → condong ◀`:`condong ▶ ← ANGIN DARI KANAN 💨`,720/2,92,20,`#FFFFFF`),s.globalAlpha=1}s.lineWidth=14,s.lineCap=`round`,s.strokeStyle=`rgba(22,15,43,.55)`,s.beginPath(),s.arc(360,66,46,Math.PI*1.1,Math.PI*1.9),s.stroke(),s.strokeStyle=`#25C773`,s.beginPath(),s.arc(360,66,46,Math.PI*1.32,Math.PI*1.68),s.stroke(),s.lineCap=`butt`;let N=Math.PI*1.5+d*Math.PI*.4;if(s.strokeStyle=Math.abs(d)>.65?`#FF7A98`:`#FFD24A`,s.lineWidth=5,s.beginPath(),s.moveTo(360,66),s.lineTo(360+Math.cos(N)*50,66+Math.sin(N)*50),s.stroke(),s.fillStyle=zh,s.beginPath(),s.arc(360,66,6,0,Math.PI*2),s.fill(),T){let e=Math.min(1,T.t*3);s.globalAlpha=e;let t=/tenuk|tapir|kuang/i.test(T.name),n=Math.min(580,M+150),r=t?336:150+Math.sin(T.t*2.5)*6;if(t){s.fillStyle=`#4A3A22`,s.beginPath(),s.ellipse(n,r+30,120,22,0,0,Math.PI*2),s.fill(),s.fillStyle=`#3F7F3A`;for(let e of[-96,-70,70,98])s.beginPath(),s.ellipse(n+e,r+18,18,7,e>0?-.5:.5,0,Math.PI*2),s.fill()}else s.strokeStyle=`#5A3A20`,s.lineWidth=8,s.beginPath(),s.moveTo(n-70,r+40),s.lineTo(n+80,r+30),s.stroke();Jh(s,T.name,n,r,T.t),Vh(s,T.name,n,r-52,17,C.has(T.name)?`#7BF5A6`:`#FFFFFF`),C.has(T.name)||(s.globalAlpha=e*(.6+Math.sin(i*8)*.4),Vh(s,`📷 Tekan C atau ketik haiwan!`,n,r+68,16,`#FFD24A`)),s.globalAlpha=1}O>0&&(s.fillStyle=`rgba(255,255,255,${O*.7})`,s.fillRect(0,0,720,405)),g>0&&Vh(s,h,720/2,130,22,`#FFD24A`),Vh(s,`Jalan sendiri · ◀ ▶ untuk seimbang · 📷 bila haiwan muncul`,14,391,13,`#ECE9FA`,`left`)})}function Jh(e,t,n,r,i){if(e.lineWidth=3,e.strokeStyle=zh,/tenuk|tapir/i.test(t)){let t=Math.sin(i*4)*3;e.fillStyle=`#141414`;for(let[i,a]of[[-26,1],[-14,-1],[16,1],[28,-1]])Hh(e,n+i,r+10,8,22+a*t*.3,3),e.fill(),e.stroke();e.fillStyle=`#141414`,e.beginPath(),e.ellipse(n,r,40,20,0,0,Math.PI*2),e.fill(),e.stroke(),e.save(),e.beginPath(),e.ellipse(n,r,39,19,0,0,Math.PI*2),e.clip(),e.fillStyle=`#ECE9F2`,e.fillRect(n-18,r-22,34,44),e.restore(),e.fillStyle=`#141414`,e.beginPath(),e.ellipse(n+40,r-6,15,12,.2,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n+50,r-4),e.quadraticCurveTo(n+64,r-2,n+62,r+10),e.lineTo(n+56,r+8),e.quadraticCurveTo(n+56,r+2,n+48,r+4),e.fill(),e.fillStyle=`#ECE9F2`,e.beginPath(),e.ellipse(n+34,r-18,4,5,-.4,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#FFFFFF`,e.beginPath(),e.arc(n+44,r-9,2,0,Math.PI*2),e.fill()}else if(/kuang/i.test(t)){e.strokeStyle=`#6B4A2E`,e.lineWidth=6,e.lineCap=`round`,e.beginPath(),e.moveTo(n-20,r),e.quadraticCurveTo(n-70,r-10+Math.sin(i*2)*3,n-110,r+6),e.stroke(),e.beginPath(),e.moveTo(n-20,r+4),e.quadraticCurveTo(n-64,r+4,n-100,r+16),e.stroke(),e.lineCap=`butt`,e.lineWidth=3,e.strokeStyle=zh,e.fillStyle=`#7A5A38`,e.beginPath(),e.ellipse(n,r,28,18,-.1,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#E8D2A6`;for(let t=0;t<9;t++)e.beginPath(),e.arc(n-18+t%5*9,r-6+Math.floor(t/5)*9,1.8,0,Math.PI*2),e.fill();e.strokeStyle=`#4A6FC0`,e.lineWidth=6,e.beginPath(),e.moveTo(n+18,r-8),e.quadraticCurveTo(n+26,r-24,n+30,r-32),e.stroke(),e.lineWidth=3,e.strokeStyle=zh,e.fillStyle=`#4A6FC0`,e.beginPath(),e.arc(n+32,r-36,8,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#1E120C`,e.fillRect(n+28,r-44,6,4),e.fillStyle=`#E8C58A`,e.beginPath(),e.moveTo(n+39,r-38),e.lineTo(n+46,r-35),e.lineTo(n+39,r-33),e.fill(),e.fillStyle=`#FFFFFF`,e.beginPath(),e.arc(n+34,r-38,1.8,0,Math.PI*2),e.fill(),e.strokeStyle=`#B07A4A`,e.lineWidth=3;for(let t of[-6,6])e.beginPath(),e.moveTo(n+t,r+16),e.lineTo(n+t,r+30),e.stroke()}else if(/enggang/i.test(t))e.fillStyle=`#1E120C`,e.beginPath(),e.ellipse(n,r+4,34,18,-.15,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#FFFFFF`,Hh(e,n-50,r+6,22,10,4),e.fill(),e.stroke(),e.fillStyle=`#1E120C`,e.beginPath(),e.arc(n+26,r-12,13,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#FFB224`,e.beginPath(),e.moveTo(n+36,r-16),e.quadraticCurveTo(n+70,r-12,n+76,r+2),e.lineTo(n+36,r-4),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#E6233F`,e.beginPath(),e.moveTo(n+32,r-22),e.quadraticCurveTo(n+58,r-34,n+62,r-18),e.lineTo(n+38,r-16),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#FFFFFF`,e.beginPath(),e.arc(n+29,r-14,3,0,Math.PI*2),e.fill();else if(/lotong/i.test(t))e.strokeStyle=`#4A4A52`,e.lineWidth=6,e.beginPath(),e.moveTo(n+14,r+30),e.quadraticCurveTo(n+40,r+50,n+30+Math.sin(i*2)*6,r+80),e.stroke(),e.lineWidth=3,e.strokeStyle=zh,e.fillStyle=`#4A4A52`,e.beginPath(),e.ellipse(n,r+18,20,24,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.arc(n,r-14,18,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#ECE9FA`,e.beginPath(),e.arc(n-7,r-16,6,0,Math.PI*2),e.arc(n+7,r-16,6,0,Math.PI*2),e.fill(),e.fillStyle=zh,e.beginPath(),e.arc(n-7,r-16,2.5,0,Math.PI*2),e.arc(n+7,r-16,2.5,0,Math.PI*2),e.fill(),e.fillStyle=`#B8B4C8`,e.beginPath(),e.ellipse(n,r-6,7,5,0,0,Math.PI*2),e.fill();else{let t=.35+Math.abs(Math.sin(i*10))*.65;for(let i of[-1,1])e.fillStyle=`#141414`,e.beginPath(),e.ellipse(n+i*22*t,r-6,24*t+3,16,i*.3,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#2FD27A`,e.beginPath(),e.ellipse(n+i*22*t,r-6,14*t+2,5,i*.3,0,Math.PI*2),e.fill(),e.fillStyle=`#141414`,e.beginPath(),e.ellipse(n+i*14*t,r+14,12*t+2,10,-i*.4,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle=`#E6233F`,Hh(e,n-3,r-18,6,36,3),e.fill(),e.stroke()}}var Yh=class{c=document.createElement(`canvas`);g;constructor(){this.c.width=240,this.c.height=135,this.g=this.c.getContext(`2d`),this.g.imageSmoothingEnabled=!1}r(e,t,n,r,i){this.g.fillStyle=i,this.g.fillRect(Math.round(e),Math.round(t),Math.max(1,Math.round(n)),Math.max(1,Math.round(r)))}e(e,t,n,r,i){this.g.fillStyle=i;let a=Math.round(t-r),o=Math.round(t+r);for(let i=a;i<=o;i++){let a=(i-t)/r;if(Math.abs(a)>1)continue;let o=Math.round(n*Math.sqrt(1-a*a));this.g.fillRect(Math.round(e-o),i,o*2+1,1)}}bands(e,t,n){let r=t/n.length;n.forEach((t,n)=>this.r(0,e+n*r,240,Math.ceil(r)+1,t))}line(e,t,n,r,i){e=Math.round(e),t=Math.round(t),n=Math.round(n),r=Math.round(r);let a=Math.abs(n-e),o=-Math.abs(r-t),s=e<n?1:-1,c=t<r?1:-1,l=a+o;this.g.fillStyle=i;for(let i=0;i<600&&(this.g.fillRect(e,t,1,1),!(e===n&&t===r));i++){let n=2*l;n>=o&&(l+=o,e+=s),n<=a&&(l+=a,t+=c)}}spr(e,t,n,r,i=!1){let a=e[0].length;e.forEach((e,o)=>{for(let s=0;s<a;s++){let c=e[i?a-1-s:s];c===`.`||c===` `||(this.g.fillStyle=t[c]??`#f0f`,this.g.fillRect(Math.round(n)+s,Math.round(r)+o,1,1))}})}zoom(e,t,n,r){this.g.save(),this.g.translate(e,t),this.g.scale(n,n),this.g.translate(-e,-t),r(),this.g.restore()}diamond(e,t,n,r){for(let i=0;i<=n;i++)this.r(e-n+i,t-i,1,1,r),this.r(e+n-i,t-i,1,1,r),this.r(e-n+i,t+i,1,1,r),this.r(e+n-i,t+i,1,1,r)}present(e){e.imageSmoothingEnabled=!1,e.drawImage(this.c,0,0,720,405)}},Xh=`#160F2B`;function Zh(e,t,n,r,i=`idle`,a=!1){let o=(r,i,o,s,c)=>e.r(a?t-r-o:t+r,n+i,o,s,c),s=i.startsWith(`sit`)||i===`play`,c=i===`crouch`,l=i===`swayL`||i===`sitSwayL`?-1:+(i===`swayR`||i===`sitSwayR`),u=s?-5:c?-4:0,d=l,f=r.feet??`#160F2B`;if(s)o(-8,-4,16,4,r.bottom),o(-8,-4,3,1,r.skirt??r.bottom),o(5,-4,3,1,r.skirt??r.bottom),o(-8,-1,16,1,`rgba(0,0,0,.25)`);else if(c)o(-6,-5,3,5,r.bottom),o(3,-5,3,5,r.bottom),o(-4,-6,8,2,r.bottom),o(-7,-1,3,1,f),o(4,-1,3,1,f);else{let e=0,t=0,n=0;i===`stepL`&&(e=-3,t=2),i===`stepR`&&(e=-2,t=3),i===`back`&&(e=2,t=-1),i===`lift`&&(n=4,t=2),o(-3+e,-9,2,9,r.bottom),o(1+t,-9-n,2,9,r.bottom),o(-4+e,-1,3,1,f),o(1+t,-1-n,3,1,f)}let p=n+u,m=(n,r,i,o,s)=>e.r(a?t-(n+d)-i:t+n+d,p+r,i,o,s);if(r.skirt){let e=+(i===`swayL`||i===`swayR`||i===`stepL`||i===`stepR`);if(m(-5-e,-14,10+e*2,s?5:7,r.skirt),r.skirtStripe)for(let t=0;t<3;t++)m(-5-e,-12+t*2,10+e*2,1,r.skirtStripe)}m(-4,-20,8,8,r.top),r.vest&&(m(-4,-20,2,7,r.vest),m(2,-20,2,7,r.vest)),r.accent&&m(-4,-14,8,1,r.accent),r.sash&&(m(-4,-13,8,2,r.sash),m(3,-12,2,4,r.sash));let h=r.top,g=r.skin,_=(e,t)=>{let n=e<0?-6:4;t===`down`&&(m(n,-19,2,6,h),m(n,-13,2,1,g)),t===`up`&&(m(n,-25,2,6,h),m(n,-26,2,1,g)),t===`out`&&(m(e<0?-9:4,-19,5,2,h),m(e<0?-10:9,-19,1,2,g)),t===`in`&&(m(e<0?-5:2,-17,3,2,h),m(e<0?-2:1,-17,1,2,g)),t===`fwd`&&(m(n,-19,2,3,h),m(e<0?-8:6,-17,3,2,h),m(e<0?-9:9,-17,1,2,g))};i===`up`?(_(-1,`up`),_(1,`up`)):i===`clap`||i===`sitClap`?(_(-1,`in`),_(1,`in`),m(-1,-19,2,2,g)):i===`stepL`||i===`stepR`||i===`lift`||i===`back`?(_(-1,`out`),_(1,i===`lift`?`up`:`out`)):i===`swayL`||i===`sitSwayL`?(_(-1,`out`),_(1,`in`)):i===`swayR`||i===`sitSwayR`?(_(-1,`in`),_(1,`out`)):i===`crouch`||i===`play`?(_(-1,`fwd`),_(1,`fwd`)):(_(-1,`down`),_(1,`down`)),m(-3,-26,6,6,r.skin),m(1,-24,1,1,Xh);let v=r.headCol??`#160F2B`,y=r.hair??`#2A1A10`;switch(r.head){case`songkok`:m(-3,-28,6,2,v),m(-3,-26,1,2,y);break;case`tengkolok`:m(-4,-28,8,2,v),m(-2,-30,4,2,v),m(2,-31,2,1,r.accent??`#FFD24A`),m(-3,-26,1,2,y);break;case`hat`:m(-5,-27,10,1,v),m(-3,-30,6,3,v),m(-3,-28,6,1,r.accent??`#E6233F`);break;case`scarf`:m(-3,-28,6,2,v),m(-4,-26,1,3,v),m(-5,-24,2,2,v),m(-3,-26,1,4,y);break;case`tudung`:m(-4,-28,8,3,v),m(-4,-25,1,6,v),m(-4,-20,8,2,v),m(-3,-26,1,0,v);break;case`hair`:m(-3,-28,6,2,y),m(-4,-27,1,5,y);break;case`silverCrown`:m(-4,-28,8,2,`#D9D9E6`),m(-3,-31,1,3,`#D9D9E6`),m(0,-32,1,4,`#D9D9E6`),m(2,-31,1,3,`#D9D9E6`);break;case`feathers`:m(-4,-28,8,2,r.headCol??`#E6233F`),[[-4,-1],[-2,0],[0,0],[2,0],[4,1]].forEach(([e,t],n)=>{for(let r=0;r<11-Math.abs(n-2)*2;r++)m(e+Math.round(t*r*.4),-29-r,1,1,r%3==2?`#FFFFFF`:Xh)});break}}var Qh=3,$h=(e,t,n,r,i,a,o)=>{e.r(t,n,r,i,a);for(let a=0;a<i;a++)for(let i=a%2;i<r;i+=2)(i+a)%4==0&&e.r(t+i,n+a,1,1,o)};function eg(e,t,n,r,i=`#FFD24A`){e.r(t,n,1,4,Xh),e.e(t,n+6,2,2,Math.sin(r*5+t)>-.6?i:`#C9A227`)}var tg={ngajat:{laneCol:[`#7CC8FF`,`#FFD24A`],win:`langkah ngajat yang gagah! Semua orang di ruai bersorak.`,lose:`Dengar bunyi tawak (gong) dan gendang, tekan tepat bila bulatan sampai ke garis.`,draw:(e,t)=>{e.r(0,0,240,70,`#4A2E1A`);for(let t=0;t<240;t+=9)e.r(t,0,1,70,`#3A2414`);for(let t of[26,120,214]){e.r(t-14,6,28,36,`#7A2A1C`),e.r(t-14,6,28,1,Xh),e.r(t-14,41,28,1,Xh);for(let n=0;n<3;n++){let r=14+n*10;e.diamond(t,r,6,`#F1E2C2`),e.diamond(t,r,4,`#1E120C`),e.diamond(t,r,2,`#F1E2C2`),e.r(t,r,1,1,`#1E120C`),e.r(t-12,r,3,1,`#F1E2C2`),e.r(t+10,r,3,1,`#F1E2C2`)}}eg(e,70,2,t.t),eg(e,170,2,t.t),e.r(0,70,240,22,`#C9A25A`);for(let t=72;t<92;t+=3)e.r(0,t,240,1,`#B08A44`);for(let t=0;t<240;t+=6)e.r(t,70,1,22,`rgba(120,80,30,.25)`);e.r(196,50,2,36,`#5A3A20`),e.r(226,50,2,36,`#5A3A20`),e.r(196,50,32,2,`#5A3A20`);let n=t.key===`L`&&t.on?1:0;e.e(212,64,9+n,9+n,`#C9A227`),e.e(212,64,3,3,`#FFE07A`),Zh(e,200,90,{skin:`#B07A55`,top:`#1E120C`,bottom:`#7A2A1C`,head:`hair`},t.key===`L`&&t.on?`play`:`sit`),e.r(218,80,10,8,`#8A5A33`),e.r(218,80,10,1,`#E8D2A6`),Zh(e,232,90,{skin:`#B07A55`,top:`#1E120C`,bottom:`#7A2A1C`,head:`hair`},t.key===`P`&&t.on?`play`:`sit`,!0);let r={skin:`#B07A55`,top:`#B02A2A`,vest:Xh,accent:`#FFD24A`,bottom:`#E8E0D0`,skirt:`#B02A2A`,skirtStripe:`#F1E2C2`,head:`feathers`,headCol:`#E6233F`},i=t.on?t.key===`L`?`stepR`:`up`:t.beat>0?`crouch`:`stepL`,a=t.key===`P`&&t.on?t.flips%2==1:!1;e.zoom(118,90,2,()=>{Zh(e,118,90,r,i,a);let t=a?106:124,n=i===`crouch`?70:66;e.r(t,n,6,20,`#F1E2C2`),e.r(t,n,6,1,Xh),e.r(t,n+19,6,1,Xh),e.r(t,n,1,20,Xh),e.r(t+5,n,1,20,Xh),e.r(t+2,n+3,2,2,`#B02A2A`),e.r(t+1,n+7,4,1,Xh),e.r(t+2,n+10,2,5,`#B02A2A`),e.r(t+1,n+16,4,1,Xh)})}},dikir:{laneCol:[`#7CC8FF`,`#FFD24A`],win:`tepukan dan lenggok yang serentak! Penonton bersorak "Hoi!"`,lose:`Dengar rebana dan Tok Juara, tepuk tepat bila bulatan sampai ke garis.`,draw:(e,t)=>{e.bands(0,50,[`#160F2B`,`#1F1B3D`,`#2D2852`]);for(let n=0;n<18;n++)e.r(n*53%240,n*17%40,1,1,Math.sin(t.t*2+n)>0?`#FFFFFF`:`#8A80D6`);e.r(0,8,240,4,`#C9A227`),e.r(0,12,14,70,`#8E1F3A`),e.r(226,12,14,70,`#8E1F3A`);for(let t=14;t<226;t+=12)e.e(t+6,12,6,3,`#8E1F3A`);e.g.fillStyle=`rgba(255,240,180,.10)`,e.g.beginPath(),e.g.moveTo(60,12),e.g.lineTo(30,92),e.g.lineTo(110,92),e.g.fill(),e.g.beginPath(),e.g.moveTo(180,12),e.g.lineTo(130,92),e.g.lineTo(210,92),e.g.fill(),e.r(14,76,212,16,`#6B4226`);for(let t=14;t<226;t+=10)e.r(t,76,1,16,`#5A3A20`);let n={skin:`#C68B5E`,top:`#F07A1A`,accent:`#FFD24A`,bottom:`#B0181E`,skirt:`#FFD24A`,skirtStripe:`#C9A227`,head:`tengkolok`,headCol:`#B0181E`},r=t.flips%2?`sitSwayL`:`sitSwayR`,i=t.on?t.key===`L`?`sitClap`:r:t.beat>0?`sitSwayL`:`sitSwayR`;for(let t=0;t<7;t++)Zh(e,60+t*23,70,{...n,top:t%2?`#F07A1A`:`#E8551A`},i);for(let t=0;t<8;t++)Zh(e,50+t*23,90,n,i);e.zoom(30,92,2,()=>{Zh(e,30,92,{skin:`#C68B5E`,top:`#FFD24A`,accent:`#C9A227`,bottom:`#160F2B`,skirt:`#8E1F3A`,head:`tengkolok`,headCol:`#160F2B`},t.on?`up`:`idle`),e.r(37,73,1,3,`#9A9AA6`),e.r(36,71,3,2,Xh)});for(let[t,r]of[[214,90],[228,90]])Zh(e,t,r,{...n,top:`#160F2B`},`play`,!0),e.e(t-6,r-9,4,4,`#E8D2A6`)}},gamelan:{laneCol:[`#FFD24A`,`#7CC8FF`],win:`pukulan gong dan saron yang lembut, macam di istana Pekan!`,lose:`Dengar gong besar dulu, kemudian saron. Tekan tepat bila bulatan sampai ke garis.`,draw:(e,t)=>{e.r(0,0,240,70,`#F2E2C0`),e.r(0,0,240,10,`#8E1F3A`);for(let t=0;t<240;t+=8)e.r(t+2,3,4,4,`#C9A227`),e.r(t+3,4,2,2,`#FFE07A`);for(let t of[4,116,230])e.r(t,10,6,60,`#8E1F3A`),e.r(t+2,10,2,60,`#C9A227`);let n={skin:`#D9A27A`,top:`#E8A0B8`,accent:`#C9A227`,bottom:`#E8A0B8`,skirt:`#C9A227`,skirtStripe:`#8E1F3A`,head:`hair`,hair:`#1E120C`},r=Math.sin(t.t*1.6)>0?`swayL`:`swayR`;Zh(e,186,68,n,r),Zh(e,204,68,n,r,!0),Zh(e,222,68,n,r),e.r(0,70,240,22,`#8E1F3A`),e.r(0,72,240,1,`#C9A227`),e.r(0,89,240,1,`#C9A227`),e.r(8,24,3,48,`#8E1F3A`),e.r(70,24,3,48,`#8E1F3A`),e.r(6,22,70,4,`#8E1F3A`),e.r(8,20,66,2,`#C9A227`);let i=t.key===`L`&&t.on?t.t*40%10:-1;for(let t of[26,54])e.r(t,26,1,8,Xh),e.e(t,44,11,11,`#C9A227`),e.e(t,44,8,8,`#E8C25A`),e.e(t,44,3,3,`#FFE07A`),i>=0&&(e.g.strokeStyle=`rgba(255,224,122,.8)`,e.g.lineWidth=1,e.g.beginPath(),e.g.arc(t,44,12+i,0,Math.PI*2),e.g.stroke());let a={skin:`#C68B5E`,top:`#FFD24A`,accent:`#8E1F3A`,bottom:`#8E1F3A`,skirt:`#8E1F3A`,head:`tengkolok`,headCol:`#8E1F3A`};e.zoom(40,92,2,()=>{Zh(e,40,92,a,t.key===`L`&&t.on?`play`:`sit`),e.r(46,78,6,1,`#8A5A33`),e.e(52,78,2,2,`#E8D2A6`)}),e.zoom(122,92,2,()=>{Zh(e,122,84,{...a,top:`#F2C230`},t.key===`P`&&t.on?`play`:`sit`),e.r(104,82,36,10,`#8E1F3A`),e.r(104,82,36,2,`#C9A227`),e.r(106,86,32,1,`#C9A227`);for(let n=0;n<6;n++)e.r(106+n*5+1,79,4,3,t.key===`P`&&t.on&&n===t.flips%6?`#FFFFFF`:`#E8C25A`);t.key===`P`&&t.on&&e.r(106+t.flips%6*5+2,74,2,4,`#8A5A33`)})}},branyo:{laneCol:[`#7CC8FF`,`#FF9ACD`],win:`langkah branyo yang riang! Aunty Maria dan Uncle Joe bertepuk tangan.`,lose:`Dengar biola, melangkah tepat bila bulatan sampai ke garis.`,draw:(e,t)=>{e.bands(0,46,[`#F7B267`,`#F79D65`,`#F4845F`,`#F27059`]),e.e(188,40,10,10,`#FFE7A0`),e.bands(46,16,[`#2F7FB8`,`#2A6EA2`,`#235E8C`]);for(let n=0;n<240;n+=14)e.r(n+Math.round(Math.sin(t.t+n)*2),50,5,1,`#9CD3F2`);for(let t=0;t<240;t+=10){let n=[`#E6233F`,`#FFD24A`,`#25C773`,`#FFFFFF`][t/10%4];e.r(t,6,10,1,Xh);for(let r=0;r<4;r++)e.r(t+2+r*.5,7+r,6-r,1,n)}e.r(0,62,240,4,`#C8B89A`),e.r(0,66,240,26,`#D9B98A`);for(let t=0;t<240;t+=12)e.r(t,66,1,26,`#C49A60`);Zh(e,206,88,{skin:`#C99068`,top:`#FFFFFF`,vest:Xh,bottom:Xh,sash:`#E6233F`,head:`hat`,headCol:Xh},`play`,!0),e.r(196,70,6,2,`#8A5A33`),e.r(201,68,1,6,`#5A3A20`),Zh(e,226,88,{skin:`#C99068`,top:`#FFFFFF`,vest:Xh,bottom:Xh,sash:`#E6233F`,head:`hat`,headCol:Xh},`play`,!0),e.e(219,76,4,3,`#B98A5A`),e.r(214,74,8,1,`#5A3A20`);let n={skin:`#C99068`,top:`#FFFFFF`,vest:Xh,bottom:`#C99068`,skirt:`#C81E2E`,skirtStripe:`#25A065`,head:`scarf`,headCol:`#C81E2E`,feet:Xh},r={skin:`#B98060`,top:`#FFFFFF`,vest:Xh,bottom:Xh,sash:`#E6233F`,head:`hat`,headCol:Xh},i=t.on?t.key===`L`?-1:1:0,a=t.on?3*i:Math.round(Math.sin(t.t*3)*2),o=t.on?t.key===`L`?`stepL`:`stepR`:t.beat>0?`swayL`:`swayR`;e.zoom(110+a,90,2,()=>{Zh(e,102+a,90,r,o,i<0),Zh(e,118+a,90,n,t.on?`up`:o,i<0)})}},zapin:{laneCol:[`#7BF5A6`,`#FFD24A`],win:`langkah zapin ikut gambus dan marwas. Cikgu Hamid kata kamu boleh masuk pertandingan!`,lose:`Dengar marwas, melangkah tepat bila bulatan sampai ke garis.`,draw:(e,t)=>{e.r(0,0,240,70,`#E8D2A6`),e.r(0,0,240,8,`#6B4226`);for(let t=0;t<240;t+=6)e.r(t,8,3,3,`#FFFFFF`);for(let t of[20,92,164])e.r(t,18,36,30,`#2D7A6A`),e.r(t+2,20,15,26,`#6B4226`),e.r(t+19,20,15,26,`#6B4226`),e.r(t+17,20,2,26,`#2D7A6A`),e.r(t,16,36,2,`#FFD24A`);eg(e,76,10,t.t),eg(e,148,10,t.t),e.r(0,70,240,22,`#B98A5A`);for(let t=72;t<92;t+=4)e.r(0,t,240,1,`#A0743F`);let n={skin:`#C68B5E`,top:`#ECE9FA`,bottom:`#2D2852`,skirt:`#2D7A6A`,head:`songkok`,headCol:Xh};Zh(e,196,72,n,`play`,!0),e.e(188,62,4,3,`#8A5A33`),e.r(180,60,9,1,`#5A3A20`),Zh(e,214,72,n,t.key&&t.on?`play`:`sit`,!0),e.e(206,64,3,3,`#E8C58A`),Zh(e,230,72,n,t.key&&t.on?`sit`:`play`,!0),e.e(222,64,3,3,`#E8C58A`);let r={skin:`#C68B5E`,top:`#1E9E8E`,accent:`#FFD24A`,bottom:`#1E9E8E`,skirt:`#8E1F3A`,skirtStripe:`#FFD24A`,head:`songkok`,headCol:Xh},i={...r,top:`#F2C230`,bottom:`#F2C230`},a=t.on?t.key===`L`?`lift`:`back`:t.beat>0?`stepL`:`idle`,o=t.on?t.key===`L`?3:-3:0;e.zoom(100+o,90,2,()=>{Zh(e,90+o,90,r,a),Zh(e,110+o,90,i,a)})}}};function ng(e,t){let n=Bh(t),r=new Yh,i=Y(`div`,`mg-controls`),a=_m(`◀ ${X(e.keys[0])} (F / ←)`,`info`,()=>E(`L`),`big`),o=_m(`${X(e.keys[1])} ▶ (J / →)`,`premium`,()=>E(`P`),`big`);i.append(a,o),t.stage.append(i);for(let e of[`KeyF`,`ArrowLeft`])n.onKey(e,()=>E(`L`));for(let e of[`KeyJ`,`ArrowRight`])n.onKey(e,()=>E(`P`));let s=tg[e.dancer]??tg.ngajat,c=60/e.bpm/2,l=2.4,u=[];[...e.pattern].forEach((e,t)=>{(e===`L`||e===`P`)&&u.push({t:l+t*c,k:e,state:0,played:!1})});let d=l+e.pattern.length*c+1,f=Math.ceil(e.pass*u.length),p=0,m=0,h=0,g=0,_=``,v=0,y=0,b=``,x=0,S=!1,C=[],w=()=>{t.hud.innerHTML=`<span class="lf-pill">Kena: ${m} / ${u.length}</span><span class="lf-pill">Perlu: ${f}</span>${g>2?`<span class="lf-pill gold">🔥 ${g} berturut</span>`:``}`};w();let T={L:104,P:122};function E(e){if(S)return;_=e,v=.28,y++;let t=u.filter(t=>t.state===0&&t.k===e&&Math.abs(t.t-p)<.22).sort((e,t)=>Math.abs(e.t-p)-Math.abs(t.t-p))[0];if(t){t.state=1,m++,g++;let n=Math.abs(t.t-p)<.08;n&&h++,b=n?`TEPAT!`:`BAGUS`,x=.45;for(let t=0;t<8;t++)C.push({x:22,y:T[e],vx:(Math.random()*2-.5)*40,vy:(Math.random()*2-1)*30,life:.4,c:s.laneCol[e===`L`?0:1]});w()}else b=`AWAL!`,x=.3,g=0,w()}n.loop((i,a)=>{let o=n.g,c=r;p+=i,v=Math.max(0,v-i),x=Math.max(0,x-i);for(let e of u)!e.played&&p>=e.t&&(e.played=!0,xm(e.k===`L`?`gong`:`drum`)),e.state===0&&p-e.t>.24&&(e.state=2,g=0,w());if(!S&&p>d){S=!0;let e=m>=f;t.finish(e,e?`${m} daripada ${u.length}: ${s.win}`:`${m} daripada ${u.length}. ${s.lose}`,e?m>=u.length*.95?3:m>=u.length*.8?2:1:void 0);return}let h=Math.sin(a*Math.PI*e.bpm/60);s.draw(c,{key:_,on:v>0,t:a,beat:h,flips:y}),c.r(0,92,240,43,`#1F1B3D`),c.r(0,92,240,1,Xh);for(let e of[`L`,`P`]){c.r(0,T[e]-6,240,12,`#2D2852`);for(let t=(Math.floor(-p*70)%12+12)%12;t<240;t+=12)c.r(t,T[e],2,1,`#3B3566`)}for(let e of[`L`,`P`]){let t=_===e&&v>0;c.e(22,T[e],6,6,t?s.laneCol[e===`L`?0:1]:`#4A437A`),c.e(22,T[e],4,4,`#1F1B3D`)}for(let e of u){if(e.state===1)continue;let t=22+(e.t-p)*70;if(t<-8||t>248)continue;let n=e.state===2?`#4F4980`:s.laneCol[e.k===`L`?0:1];c.e(t,T[e.k],5,5,Xh),c.e(t,T[e.k],4,4,n),c.r(t-1,T[e.k]-2,2,1,`#FFFFFF`)}for(let e=C.length-1;e>=0;e--){let t=C[e];t.life-=i,t.x+=t.vx*i,t.y+=t.vy*i,t.life<=0?C.splice(e,1):c.r(t.x,t.y,1,1,t.c)}c.present(o),Vh(o,e.keys[0],32*Qh,T.L*Qh,14,s.laneCol[0],`left`),Vh(o,e.keys[1],32*Qh,T.P*Qh,14,s.laneCol[1],`left`),x>0&&Vh(o,b,720/2,36,30,b===`AWAL!`?`#FF7A98`:`#7BF5A6`),p<l&&Vh(o,p<l-1?`Sedia…`:`Mula!`,720/2,150,34,`#FFFFFF`)})}var rg=[[/tenggiri|ikan/i,`🐟`],[/sagu|gandum|tepung/i,`🌾`],[/garam/i,`🧂`],[/santan/i,`🥥`],[/gula/i,`🍬`],[/cili|rempah/i,`🌶️`],[/ayam/i,`🍗`],[/telur/i,`🥚`]],ig=e=>rg.find(([t])=>t.test(e))?.[1]??`🥄`;function ag(e,t){let n=new Set,r=0,i=()=>{t.hud.innerHTML=`<span class="lf-pill">Langkah 1: pilih ${e.pick} bahan</span>`,t.stage.innerHTML=``;let i=Y(`div`,`cook-shelf`),o=Y(`div`,`feedback`);e.ingredients.forEach((t,r)=>{let a=Y(`button`,`cook-card`);a.type=`button`,a.innerHTML=`<span class="ic">${ig(t.name)}</span><span class="tx">${X(t.name)}</span>`,a.addEventListener(`click`,()=>{xm(`click`),n.has(r)?n.delete(r):n.size<e.pick&&n.add(r),a.classList.toggle(`picked`,n.has(r)),s.classList.toggle(`locked`,n.size!==e.pick),s.classList.toggle(`go`,n.size===e.pick)}),i.append(a)});let s=_m(e.mixLabel??`ULI ADUNAN ▸`,`locked`,()=>{if(n.size!==e.pick)return;let t=[...n].filter(t=>!e.ingredients[t].ok);if(t.length){xm(`bad`),r++,o.className=`feedback bad`,o.textContent=`${e.ingredients[t[0]].name} bukan bahan ${e.product}. ${e.cook??`Tukang masak`} geleng kepala. Cuba lagi.`;return}xm(`ok`),a()}),c=Y(`div`,`mg-controls`);c.append(s),t.stage.append(Y(`div`,`lf-section`,`<span>Pilih bahan ${X(e.product)}</span>`),i,o,c)},a=()=>{t.stage.innerHTML=``;let n=Bh(t),i=new Yh,a=e.style===`grill`,o=Y(`div`,`mg-controls`);o.append(_m(`${e.verb}! (SPACE)`,`go`,()=>v(),`big`)),t.stage.append(o),n.onKey(`Space`,()=>v()),n.canvas.addEventListener(`pointerdown`,()=>v());let s=0,c=1,l=0,u=0,d=0,f=!1,p=!1,m=e.reps+4,h=[],g=()=>.26-l*.02,_=()=>{t.hud.innerHTML=`<span class="lf-pill">${X(e.product)}: ${l} / ${e.reps}</span><span class="lf-pill">Cubaan tinggal: ${m-u}</span>`};_();function v(){if(p)return;u++;let n=Math.abs(s-.5)<g()/2;d=.6,f=n,h.push(n),n?(l++,xm(`ok`)):xm(`bad`),_(),l>=e.reps?(p=!0,setTimeout(()=>t.finish(!0,e.winText??`${l} ${e.product} yang cantik!`,u-l+r===0?3:u-l+r<=2?2:1),700)):u>=m&&(p=!0,setTimeout(()=>t.finish(!1,e.loseText??`Tekan bila penanda betul-betul dalam zon hijau.`),700))}n.loop((e,t)=>{let r=n.g,o=i;s+=c*e*(.6+l*.08),s>1&&(s=1,c=-1),s<0&&(s=0,c=1),d=Math.max(0,d-e),a?sg(o,t,s,h):og(o,t,s,h,d>0&&f),o.r(29,117,182,10,Xh),o.r(30,118,180,8,`#2D2852`),a&&(o.r(30,118,180*.33,8,`#4FA04A`),o.r(150.60000000000002,118,180*.33,8,`#3A2A20`)),o.r(30+180*(.5-g()/2),118,180*g(),8,`#25C773`),o.r(30+180*s-1,115,3,14,`#FFD24A`),o.r(30+180*s-1,115,3,1,Xh),o.present(r),a&&Vh(r,`OTAK-OTAK MUAR`,120*Qh,19*Qh,18,`#FFFFFF`),a&&(Vh(r,`MENTAH`,30*Qh,118*Qh-14,13,`#B6F0A0`,`left`),Vh(r,`HANGUS`,210*Qh,118*Qh-14,13,`#FF9A7A`,`right`)),d>0&&Vh(r,f?`CANTIK!`:a?s>.5?`HANGUS!`:`MENTAH!`:`BENGKOK!`,720/2,46,36,f?`#7BF5A6`:`#FF7A98`)})};i()}function og(e,t,n,r,i){e.bands(0,30,[`#7CC8FF`,`#9AD8FF`,`#BDE7FF`]),e.bands(30,8,[`#2F96CF`,`#3BA5D8`]),e.r(0,38,240,6,`#F2D99A`),e.r(170,34,40,5,`#3D93F0`),e.r(172,33,36,1,`#FFD24A`),e.r(168,33,4,2,`#E6233F`),e.r(208,33,4,2,`#E6233F`),e.r(0,0,240,6,`#8E1F3A`);for(let t=0;t<240;t+=8)e.r(t,6,4,3,`#8E1F3A`);e.r(6,9,3,40,`#6B4226`),e.r(230,9,3,40,`#6B4226`),e.zoom(120,86,2,()=>Zh(e,120,86,{skin:`#C68B5E`,top:`#E8A0D8`,accent:`#2D2852`,bottom:`#2D2852`,head:`tudung`,headCol:`#8E5AC8`},`crouch`)),e.r(0,44,240,60,`#B98A5A`);for(let t=48;t<104;t+=7)e.r(0,t,240,1,`#A0743F`);e.r(0,44,240,2,`#8A5A33`),$h(e,18,58,44,18,`#B98A5A`,`#EDE3CF`),e.e(40,66,18,8,`#B8AE9C`),e.e(36,63,9,3,`#C9C0AE`);let a=Math.sin(t*9)*2,o=40+n*50,s=120-o/2;e.e(s+o/2,74,o/2+1,8,Xh),e.e(s+o/2,74,o/2,7,`#B0A592`),e.r(s+4,69,o-8,2,`#C9C0AE`);for(let n=0;n<o;n+=5)e.r(s+n+Math.round(t*20)%5,77,1,1,`#8E8472`);for(let[t,n]of[[s+o*.3,1],[s+o*.7,-1]])e.e(t+a*n,66,7,4,Xh),e.e(t+a*n,66,6,3,`#C68B5E`),e.r(t+a*n-3,56,6,8,`#E8A0D8`);e.r(186,56,40,26,`#4A4A52`),e.r(184,54,44,4,`#6E6E78`),e.r(188,58,36,4,`#9AD8FF`);for(let n=0;n<4;n++)e.e(194+n*9,57-(t*20+n*6)%8,1,1,`#FFFFFF`);if(e.r(18,88,96,12,`#E8D2A6`),e.r(18,88,96,1,`#B98A5A`),r.forEach((t,n)=>{if(n>8)return;let r=22+n*10;t?(e.r(r,90,4,9,`#B0A592`),e.r(r+1,90,1,9,`#C9C0AE`)):(e.r(r,92,4,3,`#8E8472`),e.r(r+3,94,4,3,`#8E8472`))}),e.e(134,94,8,4,`#FFFFFF`),e.e(134,93,6,2,`#D9482B`),i)for(let t=0;t<5;t++)e.r(110+t*6,52-t%2*3,2,2,`#FFD24A`)}function sg(e,t,n,r){e.bands(0,40,[`#0B0A24`,`#160F2B`,`#1F1B3D`]);for(let n=6;n<240;n+=16)e.r(n,6+Math.round(Math.sin(n)*2),1,1,Xh),e.e(n,9+Math.round(Math.sin(n)*2),2,2,Math.sin(t*4+n)>-.5?`#FFD24A`:`#C9A227`);e.r(70,12,100,14,`#E6233F`),e.r(70,12,100,2,`#FFD24A`),e.r(70,24,100,2,`#FFD24A`),e.r(0,40,240,64,`#3A2412`),e.zoom(200,90,2,()=>Zh(e,200,90,{skin:`#C68B5E`,top:`#3F8A4A`,bottom:`#2D2852`,head:`tudung`,headCol:`#FF9E3D`},`crouch`,!0)),e.r(20,56,200,44,`#2A2A30`),e.r(20,56,200,2,`#5A5A62`);for(let n=0;n<60;n++){let r=24+n*37%192,i=82+n*13%14,a=Math.sin(t*6+n*1.7);e.r(r,i,3,2,a>.3?`#FFB224`:a>-.4?`#E8551A`:`#7A2A10`)}for(let t=22;t<218;t+=5)e.r(t,60,1,22,`#9A9AA6`);e.r(20,70,200,1,`#9A9AA6`);for(let n=0;n<6;n++){let r=50-(t*14+n*9)%46;$h(e,60+n*24+Math.sin(t+n)*4,r,8,5,`rgba(0,0,0,0)`,`rgba(220,220,230,.5)`)}r.forEach((t,n)=>{if(n>10)return;let r=26+n*17;e.r(r,62,12,4,t?`#5E7A30`:`#1A1410`),e.r(r,63,12,1,t?`#8E5A20`:`#0A0806`)});let i=n<.35?`#4FA04A`:n<.65?`#6E7A2E`:n<.85?`#3E3A1C`:`#1A1410`,a=Math.round(Math.sin(t*6));e.r(78,70+a,84,12,Xh),e.r(79,71+a,82,10,i);for(let t=0;t<6;t++)e.r(80,72+a+t*2-+(t>3),80,1,n<.65?`rgba(255,255,255,.12)`:`rgba(0,0,0,.3)`);e.r(84,75+a,72,2,`#E8551A`),e.r(76,69+a,2,14,`#E8D2A6`),e.r(162,69+a,2,14,`#E8D2A6`),e.r(150,40,2,30,`#9A9AA6`),e.r(154,40,2,30,`#9A9AA6`)}var cg=[`....aa......`,`..aabbaaaa..`,`.abbcbbbbbad`,`abbbbbbbbbbd`,`.abbcbbbbbad`,`..aabbaaaa..`,`....aa......`];function lg(e,t){let n=Bh(t),r=new Yh,i=Y(`div`,`mg-controls`),a=!1,o=!1,s=(e,t)=>{e.addEventListener(`pointerdown`,e=>{e.preventDefault(),t(!0)});for(let n of[`pointerup`,`pointerleave`,`pointercancel`])e.addEventListener(n,()=>t(!1))},c=_m(`▲ NAIK`,`neutral`);s(c,e=>a=e);let l=_m(`▼ TURUN`,`neutral`);s(l,e=>o=e);let u=_m(`RENTAP! (SPACE)`,`go`,()=>S(),`big`);i.append(c,u,l),t.stage.append(i),n.onKey(`Space`,()=>S());let d=70,f=0,p=0,m=e.seconds,h=0,g=``,_=0,v=!1,y=[],b=()=>{let e=Math.random()<.5;y.push({x:e?-14:254,y:62+Math.random()*60,vx:(e?1:-1)*(12+Math.random()*12),t:Math.random()*6,hooked:0})};for(let e=0;e<5;e++)b();let x=()=>{t.hud.innerHTML=`<span class="lf-pill">🦑 ${X(e.catchName)}: ${f} / ${e.target}</span><span class="lf-pill">⏱ ${Math.ceil(m)} s</span>`};function S(){if(v||h>0)return;h=.35;let n=y.find(e=>!e.hooked&&Math.hypot(e.x-120,e.y-d)<15);n?(n.hooked=1,f++,xm(`catch`),g=`DAPAT!`,_=.8):(xm(`splash`),p++,g=`Terlepas...`,_=.5),x(),f>=e.target&&(v=!0,setTimeout(()=>t.finish(!0,`${f} ekor sotong dalam baldi! Pak Mat gelak besar: "Mung ni nelayan sejati!"`,p<=2?3:p<=5?2:1),700))}x();let C=0;n.loop((e,i)=>{let s=n.g,c=r;if(!v&&(m-=e,C+=e,C>1&&(C=0,x()),m<=0)){v=!0,t.finish(!1,`Dapat ${f} ekor. Sotong datang ke lampu hijau: tunggu dia dekat candat, baru rentap.`);return}(n.keys.has(`ArrowUp`)||n.keys.has(`KeyW`)||a)&&(d-=55*e),(n.keys.has(`ArrowDown`)||n.keys.has(`KeyS`)||o)&&(d+=55*e),n.pointer.down&&(d+=(n.pointer.y/Qh-d)*Math.min(1,e*8)),d=Math.max(48,Math.min(128,d)),h=Math.max(0,h-e),_=Math.max(0,_-e);let l=d-(h>0?Math.sin(h/.35*Math.PI)*9:0);c.bands(0,34,[`#06061A`,`#0B0A24`,`#14123A`,`#1F1B3D`]);for(let e=0;e<22;e++)c.r(e*47%240,e*13%28,1,1,Math.sin(i+e)>-.3?`#FFFFFF`:`#6E66B3`);c.e(206,10,5,5,`#FFF6DE`),c.e(208,9,4,4,`#0B0A24`);for(let e of[24,70,196])c.r(e,32,14,2,`#1F1B3D`),c.r(e+3,30,8,1,Math.sin(i*3+e)>0?`#7BFF8A`:`#4FD060`);c.bands(34,101,[`#10204A`,`#0C1A3E`,`#0A1534`,`#08102A`,`#060C20`]),c.g.fillStyle=`rgba(90,255,120,.22)`,c.g.beginPath(),c.g.moveTo(100,36),c.g.lineTo(140,36),c.g.lineTo(190,135),c.g.lineTo(50,135),c.g.fill(),c.g.fillStyle=`rgba(140,255,150,.18)`,c.g.beginPath(),c.g.ellipse(120,60,50,22,0,0,Math.PI*2),c.g.fill();for(let e=0;e<30;e++)c.r((e*37+i*4)%240,36+e*11%96,1,1,`rgba(200,255,210,.35)`);c.r(70,26,100,8,`#2F6FC0`),c.r(70,26,100,2,`#FFD24A`),c.r(70,28,100,1,`#E6233F`),c.r(64,24,8,6,`#2F6FC0`),c.r(168,22,8,8,`#2F6FC0`),c.r(70,33,100,1,Xh),c.r(140,14,22,12,`#ECE9FA`),c.r(142,16,6,4,`#7CC8FF`),c.r(138,12,26,2,`#E6233F`),c.r(80,8,70,1,`#9A9AA6`);for(let e=0;e<6;e++)c.r(84+e*11,9,1,3,`#9A9AA6`),c.e(84+e*11,13,2,2,Math.sin(i*7+e)>-.8?`#8CFF96`:`#5AD86A`);for(let e=0;e<4;e++)c.r(96+e*6,18,3,5,`#F2E6FF`);Zh(c,112,26,{skin:`#A5704A`,top:`#E8551A`,bottom:`#2D2852`,head:`hat`,headCol:`#C9A25A`,accent:`#C9A25A`},`crouch`),c.r(124,18,10,8,`#7CC8FF`),c.r(124,18,10,1,`#FFFFFF`);for(let e=0;e<Math.min(f,6);e++)c.r(125+e%3*3,16-Math.floor(e/3)*2,2,2,`#F2E6FF`);c.line(118,22,120,l-4,`rgba(255,255,255,.8)`),c.r(119,l-4,3,6,`#FF7A98`),c.r(119,l-4,3,1,`#FFD24A`);for(let e=-2;e<=2;e++)c.r(120+e,l+2+Math.abs(e)%2,1,2,`#FFE07A`);for(let t of y){if(t.t+=e,t.hooked)t.x+=(120-t.x)*e*6,t.y-=60*e,t.hooked+=e;else{let n=Math.max(0,1-Math.hypot(t.x-120,t.y-70)/90);t.x+=t.vx*e+(120-t.x)*n*e*.9,t.y+=Math.sin(t.t*2)*4*e+(l-t.y)*n*e*.7}let n=t.vx<0,r={a:`#C8A0D8`,b:`#F6E7FF`,c:`#B03A6A`,d:`#E8C8F0`},i=Math.round(t.x),a=Math.round(t.y);c.zoom(i,a,2,()=>{c.spr(cg,r,i-6,a-3,n);for(let e=0;e<3;e++)c.r(n?i+6:i-9,a-2+e*2+Math.round(Math.sin(t.t*8+e)),3,1,`#E8C8F0`)})}for(let e=y.length-1;e>=0;e--){let t=y[e];(t.y<30||t.x<-20||t.x>260)&&(y.splice(e,1),b())}let u=y.some(e=>!e.hooked&&Math.hypot(e.x-120,e.y-l)<15);u&&(c.g.strokeStyle=`#7BF5A6`,c.g.lineWidth=1,c.g.strokeRect(112,l-8,16,16)),c.present(s),u&&Vh(s,`RENTAP SEKARANG!`,120*Qh,l*Qh-40,20,`#7BF5A6`),_>0&&Vh(s,g,720/2,150,32,g===`DAPAT!`?`#FFD24A`:`#B0A9DD`),Vh(s,`Seret / ▲▼ untuk gerak candat`,14,389,14,`#D6D0F5`,`left`)})}var ug=[`.....ff.........`,`....fff..ssss...`,`...ff..sSSsSSs..`,`.hh...sSsSSsSSs.`,`hhhh.sSSsSSsSSs.`,`hehh.sSsSSsSSsss`,`hhhh.sSSsSSsSSs.`,`.hh...sSsSSsSSs.`,`...ff..sSSsSSs..`,`....fff..ssss...`,`.....ff.........`];function dg(e,t){let n=Bh(t),r=new Yh,i=Y(`div`,`mg-controls`);i.append(_m(`📷 AMBIL GAMBAR (SPACE)`,`info`,()=>v(),`big`)),t.stage.append(i),n.onKey(`Space`,()=>v());let a={x:30,y:60,vx:0,vy:0},o=Array.from({length:e.litter},(e,t)=>({x:60+t*46%160,y:38+t*30%70,got:!1,t,bottle:t%2==1})),s=Array.from({length:4},(e,t)=>({x:40+t*52,y:46+t%2*44,vx:(t%2?-1:1)*8,t:t*2,shot:!1})),c={x:214,y:112,got:!1},l=Array.from({length:10},(e,t)=>({x:t*29%240,y:30+t*17%60,v:10+t%3*4,c:[`#FFD24A`,`#7CC8FF`,`#FF9E3D`][t%3]})),u=e.seconds,d=0,f=0,p=``,m=0,h=!1,g=0,_=()=>{t.hud.innerHTML=`<span class="lf-pill">🗑️ Plastik ${o.filter(e=>e.got).length}/${e.litter}</span><span class="lf-pill">📷 ${X(e.creature)} ${d}/${e.watch}</span><span class="lf-pill">📜 ${c.got?`✔`:`?`}</span><span class="lf-pill">🫧 ${Math.ceil(u)} s</span>`};function v(){if(h)return;let e=s.find(e=>!e.shot&&Math.hypot(e.x-a.x,e.y-a.y)<48&&Math.hypot(e.x-a.x,e.y-a.y)>12);e?(e.shot=!0,d++,xm(`snap`),p=`Gambar cantik! 📸`,m=1):(xm(`click`),p=`Dekati penyu (bulatan putih), tapi jangan sentuh`,m=1),_(),y()}function y(){!h&&d>=e.watch&&c.got&&o.every(e=>e.got)&&(h=!0,setTimeout(()=>t.finish(!0,`Laut Redang bersih, ${d} penyu diambil gambar tanpa disentuh, dan ${e.treasure} dijumpai!`,f===0?3:f===1?2:1),600))}_();let b=0;n.loop((e,i)=>{let d=n.g,v=r;if(!h&&(u-=e,b+=e,b>.5&&(b=0,_()),u<=0)){h=!0,t.finish(!1,`Oksigen habis! Naik dulu, tarik nafas, dan cuba lagi.`);return}let x=0,S=0;if((n.keys.has(`ArrowLeft`)||n.keys.has(`KeyA`))&&--x,(n.keys.has(`ArrowRight`)||n.keys.has(`KeyD`))&&(x+=1),(n.keys.has(`ArrowUp`)||n.keys.has(`KeyW`))&&--S,(n.keys.has(`ArrowDown`)||n.keys.has(`KeyS`))&&(S+=1),n.pointer.down){let e=n.pointer.x/Qh-a.x,t=n.pointer.y/Qh-a.y,r=Math.hypot(e,t);r>3&&(x=e/r,S=t/r)}a.vx+=(x*58-a.vx)*Math.min(1,e*4),a.vy+=(S*58-a.vy)*Math.min(1,e*4),a.x=Math.max(10,Math.min(230,a.x+a.vx*e)),a.y=Math.max(20,Math.min(123,a.y+a.vy*e)),g=Math.max(0,g-e),m=Math.max(0,m-e),v.bands(0,135,[`#7FE6E0`,`#5DD6DA`,`#3CC2D4`,`#25AACB`,`#1B92BE`,`#167BAA`,`#126796`]),v.r(0,0,240,2,`#C8FFF8`);for(let e=0;e<240;e+=8)v.r(e+Math.round(Math.sin(i*2+e)*2),2,4,1,`#C8FFF8`);v.g.fillStyle=`rgba(255,255,255,.08)`;for(let e=0;e<5;e++){let t=e*50+Math.sin(i*.5+e)*6;v.g.beginPath(),v.g.moveTo(t,0),v.g.lineTo(t+14,0),v.g.lineTo(t-20,135),v.g.lineTo(t-34,135),v.g.fill()}v.r(0,120,240,15,`#F2D99A`);for(let e=0;e<240;e+=6)v.r(e,120+(e%12==0?0:1),3,1,`#E8C98A`);let C=(e,t)=>{for(let n=0;n<5;n++)v.e(e+(n-2)*4,116-n%2*5-Math.abs(n-2)*2,3,4,t);v.r(e-1,114,2,7,t)};C(22,`#E8403A`),C(150,`#E8403A`),C(206,`#F2705A`);for(let e=0;e<7;e++)v.line(70,120,62+e*3,98+Math.abs(e-3)*3,`#FF9E3D`);v.e(108,117,9,6,`#8CB85A`);for(let e=-7;e<=7;e+=3)v.r(108+e,113,1,7,`#6E9A40`);for(let e of[178,186])v.r(e,104,2,16,`#D9C7A0`),v.r(e-4,108,4,2,`#D9C7A0`),v.r(e+2,111,4,2,`#D9C7A0`);for(let e=0;e<6;e++)v.r(128+e*2,112+Math.round(Math.sin(i*3+e)),1,8,`#CF9BFF`);v.spr([`.wooow.`,`ooowooo`,`.wooow.`],{o:`#FF7B22`,w:`#FFFFFF`},130+Math.round(Math.sin(i*2)*3),108);for(let t of l)t.x=(t.x+t.v*e)%250,v.r(t.x,t.y+Math.sin(i*2+t.y)*2,3,2,t.c),v.r(t.x-1,t.y+Math.sin(i*2+t.y)*2,1,2,t.c);if(!c.got){let e=c.y-4+Math.sin(i*2);v.r(c.x-4,e-5,8,10,`#FFF6DE`),v.r(c.x-4,e-5,8,1,`#B06B00`);for(let t=0;t<3;t++)v.r(c.x-2,e-2+t*2,4,1,`#B06B00`);Math.hypot(c.x-a.x,e-a.y)<16&&(c.got=!0,xm(`card`),p=`Kertas resepi Tok Ali!`,m=1.4,_(),y())}for(let t of o){if(t.got)continue;t.t+=e;let n=t.x+Math.sin(t.t)*3,r=t.y+Math.cos(t.t*.8)*3;t.bottle?(v.r(n-2,r-4,4,8,`rgba(200,240,255,.85)`),v.r(n-1,r-6,2,2,`#3D93F0`)):(v.e(n,r,4,4,`rgba(255,255,255,.75)`),v.r(n-3,r-5,2,2,`rgba(255,255,255,.75)`),v.r(n+1,r-5,2,2,`rgba(255,255,255,.75)`)),Math.hypot(n-a.x,r-a.y)<14&&(t.got=!0,xm(`ok`),_(),y())}for(let t of s){t.t+=e,t.x+=t.vx*e,t.y+=Math.sin(t.t*.7)*3*e,(t.x<14||t.x>226)&&(t.vx*=-1);let n=Math.hypot(t.x-a.x,t.y-a.y);n<12&&g<=0&&(g=1.5,f++,u-=5,xm(`bad`),p=`Jangan sentuh penyu! −5 s`,m=1.2,t.vx=Math.sign(t.x-a.x||1)*18);let r=Math.sin(t.t*3)>0,i=r?ug:ug.map(e=>e.replace(/f/g,`.`));v.spr(i,{f:`#7FA86A`,h:`#8FB87A`,e:Xh,s:`#5E4A2A`,S:`#8A6A3A`},t.x-8,t.y-5,t.vx>0),r||(v.r(t.x-3,t.y-7,4,2,`#7FA86A`),v.r(t.x-3,t.y+5,4,2,`#7FA86A`)),t.shot?v.r(t.x-1,t.y-10,3,3,`#7BF5A6`):n<48&&n>12&&(v.g.strokeStyle=`rgba(255,255,255,.85)`,v.g.lineWidth=1,v.g.beginPath(),v.g.arc(Math.round(t.x),Math.round(t.y),11,0,Math.PI*2),v.g.stroke())}let w=a.vx<-2,T=Math.round(a.x),E=Math.round(a.y),D=Math.round(Math.sin(i*10)*2),O=(e,t,n,r,i)=>v.r(w?T-e-n:T+e,E+t,n,r,i);v.zoom(T,E,2,()=>{O(-12,-2+D,4,2,`#3D93F0`),O(-12,1-D,4,2,`#3D93F0`),O(-9,-2,5,4,`#2D2852`),O(-5,-3,9,6,`#FF7B22`),O(-5,-3,9,1,`#FFD24A`),O(4,-4,5,5,`#C68B5E`),O(6,-4,3,2,`#9AE6FF`),O(4,-5,5,1,`#1E120C`),O(2,-8,1,4,`#FFD24A`)});for(let e=0;e<3;e++)v.r(T+(w?-4:4)+Math.round(Math.sin(i*3+e)*1),E-10-(i*20+e*8)%24,1,1,`#E8FFFF`);v.present(d),m>0&&Vh(d,p,720/2,40,24,`#FFD24A`),Vh(d,`Gerak: anak panah / WASD / seret`,14,391,14,`#ECE9FA`,`left`)})}var fg={balance:`🌉`,kite:`🪁`,rhythm:`🥁`,dialect:`💬`,timing:`🥖`,fishing:`🦑`,dive:`🤿`,sequence:`🍳`,pattern:`🧵`},pg={balance:`lagoon`,kite:`denim`,rhythm:`tangerine`,dialect:`lagoon`,timing:`tangerine`,fishing:`denim`,dive:`lagoon`,sequence:`bubblegum`,pattern:`orchid`};function mg(e,t,n){return new Promise(r=>{let i=!1,a=()=>{let o=wm({title:e.title,icon:fg[e.kind],theme:pg[e.kind],flag:t,width:860,backdropClose:!1}),s=!0;o.closed.then(()=>{s=!1});let c=Y(`div`,`mg-wrap`),l=Y(`div`,`mg-intro`,X(e.intro)),u=Y(`div`,`mg-hud`),d=Y(`div`);c.append(l,u,d),o.body.append(c);let f=!1,p={win:o,stage:d,hud:u,stateId:t,progress:n,finish:(e,t,n)=>{if(!s)return;xm(e?`win`:`bad`),d.innerHTML=``,u.innerHTML=``;let r=Y(`div`,`lf-card`);r.style.cssText=`text-align:center;padding:28px 18px;display:grid;gap:12px;justify-items:center`,r.innerHTML=`<div style="font-size:56px">${e?`🎉`:`😅`}</div><div class="lf-display" style="font-size:32px">${e?`BERJAYA!`:`HAMPIR!`}</div>${e&&n?`<div class="mg-stars">${[1,2,3].map(e=>`<i class="${e<=n?`on`:``}" style="animation-delay:${e*.15}s">★</i>`).join(``)}</div>`:``}<div class="text-mid" style="font-size:18px;max-width:520px">${X(t)}</div>`;let a=Y(`div`,`mg-controls`);e?a.append(_m(`TERUSKAN ▸`,`go`,()=>{i=!0,o.close()},`big`)):a.append(_m(`↻ CUBA LAGI`,`go`,()=>{f=!0,o.close()},`big`),_m(`KELUAR`,`neutral`,()=>o.close())),r.append(a),d.append(r),a.querySelector(`.slab`)?.focus()},alive:()=>s,reduced:n.data.settings.reducedMotion};switch(e.kind){case`dialect`:Km(e,p);break;case`sequence`:Xm(e,p);break;case`pattern`:Qm(e,p);break;case`timing`:ag(e,p);break;case`fishing`:lg(e,p);break;case`dive`:dg(e,p);break;case`rhythm`:ng(e,p);break;case`kite`:Kh(e,p);break;case`balance`:qh(e,p);break}o.closed.then(()=>{f?a():r(i)})};a()})}var hg=class{ctx=null;master=null;waves=null;enabled=!0;constructor(){let e=()=>{this.unlock(),window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)};window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e)}async unlock(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),await this.ctx.resume())}setEnabled(e){this.enabled=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?.9:0,this.ctx.currentTime,.05)}tone(e,t,n=`triangle`,r=.08,i=0,a){if(!this.ctx||!this.master)return;let o=this.ctx.currentTime+i,s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=n,s.frequency.setValueAtTime(e,o),a&&s.frequency.exponentialRampToValueAtTime(a,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(this.master),s.start(o),s.stop(o+t+.02)}noise(e,t=.1,n=1200,r=0){if(!this.ctx||!this.master)return;let i=this.ctx.currentTime+r,a=this.ctx.createBuffer(1,Math.ceil(this.ctx.sampleRate*e),this.ctx.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=(Math.random()*2-1)*(1-e/o.length);let s=this.ctx.createBufferSource();s.buffer=a;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.frequency.value=n,c.Q.value=.8;let l=this.ctx.createGain();l.gain.value=t,s.connect(c).connect(l).connect(this.master),s.start(i)}play(e){switch(e){case`click`:this.tone(660,.05,`square`,.03);break;case`ok`:this.tone(660,.1),this.tone(990,.14,`triangle`,.08,.08);break;case`bad`:this.tone(200,.2,`sawtooth`,.05,0,140);break;case`card`:[523,659,784,1047].forEach((e,t)=>this.tone(e,.18,`triangle`,.07,t*.07));break;case`open`:this.tone(380,.14,`sine`,.06,0,720);break;case`close`:this.tone(620,.1,`sine`,.05,0,340);break;case`splash`:this.noise(.3,.12,900);break;case`catch`:this.noise(.15,.1,1600),this.tone(880,.12,`triangle`,.07,.05,1320);break;case`snap`:this.noise(.06,.18,3e3),this.tone(1400,.05,`square`,.03,.03);break;case`gong`:this.tone(196,.9,`sine`,.12,0,190),this.tone(392,.6,`sine`,.04),this.tone(523,.4,`triangle`,.02);break;case`drum`:this.noise(.12,.22,180),this.tone(110,.14,`sine`,.12,0,70);break;case`win`:[523,659,784,1047,1319].forEach((e,t)=>this.tone(e,.26,`triangle`,.08,t*.09));break}}setWaves(e){if(!(!this.ctx||!this.master)){if(e&&!this.waves){let e=this.ctx.sampleRate*4,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0),r=0;for(let t=0;t<e;t++)r=r*.985+(Math.random()*2-1)*.015,n[t]=r*6;let i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0;let a=this.ctx.createGain();a.gain.value=0;let o=this.ctx.createOscillator(),s=this.ctx.createGain();o.frequency.value=.12,s.gain.value=.05,o.connect(s).connect(a.gain),i.connect(a).connect(this.master),a.gain.setTargetAtTime(.07,this.ctx.currentTime,1),i.start(),o.start(),this.waves=a}else if(!e&&this.waves){let e=this.waves;e.gain.setTargetAtTime(0,this.ctx.currentTime,.3),setTimeout(()=>e.disconnect(),1500),this.waves=null}}}dispose(){this.ctx?.close(),this.ctx=null}},gg=class{progress;speaker;word;active=!1;root=Y(`div`);portrait=Y(`div`,`portrait lf-display`);who=Y(`div`,`who`);say=Y(`div`,`say`);sub=Y(`div`,`sub`);translateBtn;nextBtn;advance=null;typing=0;full=``;current=null;constructor(e,t,n){this.progress=e,this.speaker=t,this.word=n,this.root.id=`dialogue`;let r=Y(`div`,`box`),i=Y(`div`,`row`);this.translateBtn=_m(``,`info`,()=>this.toggleTranslate(),`small`),this.nextBtn=_m(`TERUS ▸`,`go`,()=>this.next(),`small`),i.append(this.translateBtn,this.nextBtn),r.append(this.portrait,this.who,this.say,this.sub,i),this.root.append(r),gm.append(this.root),r.addEventListener(`click`,e=>{e.target.closest(`button`)||this.next()}),window.addEventListener(`keydown`,e=>{this.active&&((e.code===`Space`||e.code===`Enter`||e.code===`KeyE`)&&(e.preventDefault(),this.next()),e.code===`KeyT`&&this.toggleTranslate())}),this.syncTranslate()}async run(e,t){if(e.length){this.active=!0,this.root.classList.add(`show`);for(let n of e)await this.show(n,t);this.root.classList.remove(`show`),this.active=!1}}show(e,t){this.current=e;let n=this.speaker(e.who);this.portrait.style.display=n.initial?`grid`:`none`,this.portrait.style.background=`linear-gradient(${n.color}, ${_g(n.color)})`;let r=jm.portraits.get(Mm(e.who,t));if(r?(this.portrait.innerHTML=`<img src="${r}" alt="">`,this.portrait.style.display=`grid`):this.portrait.textContent=n.initial,this.root.querySelector(`.box`).setAttribute(`style`,n.initial?``:`padding-left:22px`),this.who.innerHTML=n.name?`<span class="ink">${X(n.name)}</span><span class="lf-pill role">${X(n.role)}</span>${e.dialect?`<span class="lf-pill tag-dialect">Loghat</span>`:``}`:``,this.full=e.text,this.renderSub(),this.startTyping(e),e.learn){for(let n of e.learn)if(this.progress.add(t,`words`,n)){let e=this.word(n);e&&Om(`📖`,`Kamus: ${e.word} = ${e.bm}`)}}return new Promise(e=>{this.advance=e})}startTyping(e){cancelAnimationFrame(this.typing);let t=this.progress.data.settings.reducedMotion,n=t?this.full.length:0,r=performance.now(),i=()=>{n=Math.min(this.full.length,Math.floor((performance.now()-r)/18)),this.say.innerHTML=this.decorate(this.full.slice(0,n),e),n<this.full.length&&(this.typing=requestAnimationFrame(i))};t?this.say.innerHTML=this.decorate(this.full,e):i()}decorate(e,t){let n=X(e);if(t.learn&&e.length===this.full.length)for(let e of t.learn){let t=this.word(e);t&&(n=n.replace(RegExp(`\\b(${t.word})\\b`,`i`),`<span class="w">$1</span>`))}return n}renderSub(){let e=this.current;if(!e)return;if(!this.progress.data.settings.translate){this.sub.innerHTML=``;return}let t=e.dialect&&e.bm?`<span>BM: ${X(e.bm)}</span>`:``;this.sub.innerHTML=`${t}<span class="en">EN: ${X(e.en)}</span>`}next(){if(!this.current)return;if((this.say.textContent?.length??0)<this.full.length){cancelAnimationFrame(this.typing),this.say.innerHTML=this.decorate(this.full,this.current);return}xm(`click`);let e=this.advance;this.advance=null,e?.()}toggleTranslate(){let e=this.progress.data.settings;e.translate=!e.translate,this.progress.save(),this.syncTranslate(),this.renderSub()}syncTranslate(){this.translateBtn.textContent=this.progress.data.settings.translate?`TERJEMAH: ON`:`TERJEMAH: OFF`}};function _g(e){let t=parseInt(e.slice(1),16);return`rgb(${Math.round((t>>16&255)*.72)},${Math.round((t>>8&255)*.72)},${Math.round((t&255)*.72)})`}var vg=[{id:`map`,label:`Peta`,icon:`🧭`},{id:`page`,label:`Jurnal`,icon:`📖`},{id:`quests`,label:`Misi`,icon:`✅`},{id:`kamus`,label:`Kamus`,icon:`💬`},{id:`koleksi`,label:`Koleksi`,icon:`🎴`},{id:`riddle`,label:`Teka-Teki`,icon:`❓`},{id:`settings`,label:`Tetapan`,icon:`⚙️`}];function yg(e,t){return e.state(t.id).tasks.filter(e=>t.tasks.some(t=>t.id===e)).length/t.tasks.length}function bg(e,t=`map`){let n=wm({title:`Buku Atuk`,icon:`📔`,theme:`tangerine`,flag:e.state.id,width:1060}),r=Y(`div`,`journal`),i=Y(`div`,`tabs`),a=Y(`div`,`page`);r.append(i,a),n.body.append(r);let o=r=>{t=r,i.querySelectorAll(`.slab`).forEach(e=>e.classList.toggle(`active`,e.dataset.tab===r)),a.innerHTML=``,a.append(Cg[r](e,n,o))};for(let t of vg){let n=_m(`${t.icon} ${t.label}`,`neutral`,()=>o(t.id),`small`);n.dataset.tab=t.id,t.id===`riddle`&&xg(e)&&n.append(Y(`span`,`badge`,`!`)),i.append(n)}return o(t),n}function xg(e){let t=e.progress.state(e.state.id);return e.state.riddle.requires.every(e=>t.tasks.includes(e))&&!t.tasks.includes(`riddle`)}function Sg(e,t){let n=e=>(e-99.8)*60,r=e=>(7.5-e)*60,i=``;for(let[e,a]of Object.entries(sm)){let o=rm.find(t=>t.id===e),s=o.region===`Borneo`?om:0,c=mm(e,o.playable),l=a.map(e=>`M`+e.map(([e,t])=>`${n(e+s).toFixed(1)},${r(t).toFixed(1)}`).join(`L`)+`Z`).join(``);i+=`<path d="${l}" fill="${c}" stroke="${e===t?`#FF7B22`:`#4A2E12`}" stroke-width="${e===t?4:2}" stroke-linejoin="round"/>`}let a=``;for(let t of rm){let i=t.region===`Borneo`?om:0,o=n(t.label[0]+i),s=r(t.label[1]),c=e.state(t.id).tasks.includes(`riddle`),l=t.playable?34:26,u=l/2,d=um[t.id]?`<rect x="${-l/2-2}" y="${-u-4}" width="${l+4}" height="${u+4}" rx="3" fill="#160F2B"/><image href="${um[t.id].file}" x="${-l/2}" y="${-u-2}" width="${l}" height="${u}" preserveAspectRatio="none"${t.playable?``:` opacity=".7"`}/>`:``,f=c?`<text x="${l/2+2}" y="${-u}" font-size="18" fill="#FFB224" stroke="#4A2E12" stroke-width="3" paint-order="stroke">★</text>`:t.playable?``:`<text x="${l/2-4}" y="0" font-size="12">🔒</text>`;a+=`<g transform="translate(${o.toFixed(1)},${s.toFixed(1)})">${d}${f}<text text-anchor="middle" y="18" font-family="Fredoka, sans-serif" font-weight="600" font-size="15" fill="#4A2E12" stroke="#F6E7C8" stroke-width="4" paint-order="stroke">${X(t.name)}</text></g>`}return`<svg viewBox="0 0 930 420" preserveAspectRatio="xMidYMid meet">${i}${a}</svg>`}var Cg={map:e=>{let t=Y(`div`),n=Y(`div`,`parchment mini-map`);n.innerHTML=Sg(e.progress,e.state.id);let r=e.progress.deedPieces(),i=Y(`div`);i.style.cssText=`display:flex;gap:14px;align-items:center;margin-top:14px;flex-wrap:wrap`;let a=Y(`div`,`lf-progress`);return a.style.flex=`1`,a.style.minWidth=`200px`,a.innerHTML=`<i style="width:${r/14*100}%"></i><b class="ink">Geran Atuk: ${r} / 14</b>`,i.append(a),e.inState&&i.append(_m(`🗺️ KEMBALI KE PETA`,`go`,()=>e.onBackToMap())),t.append(n,i),t},page:e=>{let t=e.state,n=e.progress.state(t.id),r=Math.round(yg(e.progress,t)*100),i=Y(`div`,`parchment`);return i.style.cssText=`position:relative;padding:22px 24px;display:grid;gap:14px`,i.innerHTML=`
    ${r===100?`<div class="stamp">100%<br><small style="font-size:14px">SELESAI ✔</small></div>`:``}
    <div><div style="font-family:var(--display);font-size:38px;line-height:1">${X(t.name)}</div>
      <div style="font-family:var(--display);font-size:20px;color:#9A1838">"${X(t.tagline)}" · ${X(t.region)}</div></div>
    <div><b style="font-family:var(--display);font-size:19px">Tentang negeri ini</b><p style="margin:4px 0;font-size:16px;line-height:1.45">${X(t.about)}</p>
      <p style="margin:0;font-size:14px;opacity:.7">${X(t.aboutEn)}</p></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px">
      <div><b style="font-family:var(--display);font-size:19px">Aktiviti</b>
        ${t.tasks.map(e=>`<div class="task ${n.tasks.includes(e.id)?`done`:``}"><div class="tick">${n.tasks.includes(e.id)?`✔`:``}</div><span>${X(e.label)}${e.main?``:` <i>(pilihan)</i>`}</span></div>`).join(``)}
      </div>
      <div><b style="font-family:var(--display);font-size:19px">Ganjaran</b>
        ${t.items.map(e=>`<div class="task ${n.items.includes(e.id)?`done`:``}"><div class="tick">${n.items.includes(e.id)?e.glyph:`?`}</div><span>${n.items.includes(e.id)?X(e.title):`???`}</span></div>`).join(``)}
        <div style="margin-top:12px;padding:12px;border-radius:12px;background:rgba(255,210,74,.35);border:2.5px solid #4A2E12">
          <b style="font-family:var(--display)">💡 Fakta Menarik!</b><div style="font-size:15px;margin-top:4px;line-height:1.4">${X(t.funFact)}</div></div>
      </div>
    </div>
    <div class="lf-progress"><i style="width:${r}%"></i><b class="ink">${r}% selesai</b></div>`,i},quests:e=>{let t=e.state,n=e.progress.state(t.id),r=Y(`div`,`parchment`);r.style.padding=`18px 22px`;let i=t.tasks.find(e=>!n.tasks.includes(e.id)&&e.main);return r.innerHTML=`<div style="font-family:var(--display);font-size:26px">Misi: ${X(t.name)}</div>
    <p style="margin:4px 0 10px">${n.flags.includes(t.start.flag)?i?`Seterusnya: <b>${X(i.label)}</b>`:`Semua misi utama selesai!`:`<b>${X(t.start.hint)}</b> dahulu.`}</p>
    ${t.tasks.map(e=>`<div class="task ${n.tasks.includes(e.id)?`done`:``}"><div class="tick">${n.tasks.includes(e.id)?`✔`:``}</div><span>${X(e.label)} ${e.main?``:`<i>(pilihan)</i>`}</span></div>`).join(``)}`,r},kamus:e=>{let t=e.state,n=e.progress.state(t.id),r=Y(`div`,`parchment`);r.style.padding=`18px 22px`;let i=Object.entries(t.kamus).filter(([e])=>n.words.includes(e)),a=Object.keys(t.kamus).length-i.length;return r.innerHTML=`<div style="font-family:var(--display);font-size:26px">Kamus Loghat ${X(t.name)}</div>
    <p style="margin:4px 0 12px">Perkataan baru masuk sini bila kamu dengar dalam perbualan. <b>${i.length}</b> dijumpai, <b>${a}</b> lagi tersembunyi.</p>
    <div class="kamus-row" style="font-family:var(--display)"><span>Loghat</span><span>Bahasa Melayu</span><span>English</span></div>
    ${i.map(([,e])=>`<div class="kamus-row"><b>${X(e.word)}</b><span>${X(e.bm)}${e.note?`<br><small style="opacity:.7">${X(e.note)}</small>`:``}</span><span>${X(e.en)}</span></div>`).join(``)}
    ${i.length===0?`<p style="opacity:.7">Belum ada. Pergi berbual dengan orang tempatan!</p>`:``}`,r},koleksi:e=>{let t=e.state,n=e.progress.state(t.id),r=Y(`div`),i=Y(`div`,`lf-card`);i.style.cssText=`margin-bottom:14px;display:none`,r.append(Y(`div`,`lf-section`,`<span>Kad Ilmu ${X(t.name)} (${n.cards.length}/${t.cards.length})</span>`)),r.append(i);let a=Y(`div`,`grid-cards`);for(let e of t.cards){let t=n.cards.includes(e.id),r=Y(`div`,`lf-card kcard ${t?``:`locked`}`);r.innerHTML=`<div class="glyph" style="background:${t?e.color:`var(--dusk-sunken)`}">${t?e.glyph:`🔒`}</div>
      <span class="lf-pill">${X(e.cat)}</span><div class="t">${t?X(e.title):`???`}</div>`,t&&r.addEventListener(`click`,()=>{xm(`click`),i.style.display=`block`,i.innerHTML=`<div style="display:flex;gap:14px;align-items:flex-start"><div class="glyph" style="width:64px;height:64px;font-size:38px;display:grid;place-items:center;border-radius:16px;border:3px solid var(--ink);background:${e.color}">${e.glyph}</div>
        <div><div class="ink" style="font-size:24px">${X(e.title)}</div><div style="font-size:16px;margin-top:4px;line-height:1.45">${X(e.bm)}</div>
        <div class="text-low" style="font-size:14px;margin-top:6px">${X(e.en)}</div></div></div>`}),a.append(r)}r.append(a),r.append(Y(`div`,`lf-section`,`<span>Barang</span>`));let o=Y(`div`,`grid-cards`);for(let e of t.items){let t=n.items.includes(e.id);o.append(Y(`div`,`lf-card kcard ${t?``:`locked`}`,`<div class="glyph" style="background:var(--dusk-sunken)">${t?e.glyph:`🔒`}</div><div class="t">${t?X(e.title):`???`}</div><div class="text-low" style="font-size:14px">${t?X(e.bm):``}</div>`))}return r.append(o),r},riddle:(e,t)=>{let n=e.state,r=e.progress.state(n.id),i=Y(`div`),a=r.tasks.includes(`riddle`),o=n.riddle.requires.every(e=>r.tasks.includes(e)),s=Y(`div`,`parchment pantun`);s.innerHTML=`<div style="font-size:15px;font-family:var(--body);opacity:.75;margin-bottom:6px">Teka-teki Atuk untuk ${X(n.name)}:</div>
    ${n.riddle.pantun.map(e=>X(e)).join(`<br>`)}
    <div style="font-size:14px;font-family:var(--body);opacity:.65;margin-top:8px">${X(n.riddle.en)}</div>`,i.append(s);let c=Y(`div`,`lf-card`);c.style.marginTop=`14px`;let l=e.progress.deedPieces();if(c.innerHTML=`<div class="ink" style="font-size:19px;margin-bottom:8px">Kepingan Geran Tanah: ${l} / 14</div><div class="deed">${Array.from({length:14},(e,t)=>`<i class="${t<l?`got`:``}"></i>`).join(``)}</div>`,a)i.append(Y(`div`,`feedback ok`,`Dah dijawab! Jawapan: ${X(n.cards.find(e=>e.id===n.riddle.answer)?.title??``)}`));else if(!o)i.append(Y(`p`,`text-mid`,`🔒 Belum boleh jawab. Selesaikan misi utama dahulu, jawapannya ada pada kad yang kamu kumpul.`));else{i.append(Y(`p`,`text-mid`,`Pilih kad yang menjawab teka-teki ini:`));let a=Y(`div`,`feedback`),o=Y(`div`,`answers`),s=[...n.cards.map(e=>({id:e.id,title:e.title,glyph:e.glyph,has:r.cards.includes(e.id)})),...n.decoys.map(e=>({id:e.id,title:`${e.title} (${e.from})`,glyph:e.glyph,has:!0}))].sort((e,t)=>e.title.localeCompare(t.title));for(let r of s){let i=_m(`${r.has?r.glyph:`🔒`} ${r.has?X(r.title):`???`}`,r.has?`neutral`:`locked`,async()=>{if(r.id===n.riddle.answer)xm(`win`),i.classList.replace(`neutral`,`go`),a.className=`feedback ok`,a.textContent=`BETUL! Kepingan geran ditemui!`,setTimeout(async()=>{t.close(),await t.closed,await e.onRiddleSolved()},700);else{xm(`bad`),i.classList.add(`shake`),setTimeout(()=>i.classList.remove(`shake`),260),a.className=`feedback bad`;let e=n.decoys.find(e=>e.id===r.id);a.textContent=e?`Bukan ${e.title}! Itu dari ${e.from}. Baca pantun sekali lagi.`:`Bukan yang ini. ${n.riddle.hint}`}});o.append(i)}i.append(o,a)}return i.append(c),i},settings:e=>{let t=Y(`div`),n=e.progress.data.settings,r=(t,r,i,a)=>{let o=Y(`div`,`lf-card setting-row`),s=Y(`button`,`lf-toggle ${n[a]?`on`:``}`);return s.setAttribute(`aria-label`,r),o.innerHTML=`<div style="font-size:28px">${t}</div><div class="lbl"><b class="ink">${X(r)}</b><span class="text-mid" style="font-size:15px">${X(i)}</span></div>`,o.append(s),o.addEventListener(`click`,()=>{n[a]=!n[a],s.classList.toggle(`on`,n[a]),xm(`click`),e.progress.save(),e.onSettingsChanged()}),o};t.append(r(`💬`,`Terjemah`,`Tunjuk sari kata BM baku dan English di bawah loghat.`,`translate`),r(`🔊`,`Bunyi`,`Kesan bunyi dan ombak.`,`sound`),r(`🌀`,`Kurangkan Gerakan`,`Matikan animasi pop dan goyang.`,`reducedMotion`));let i=_m(`🗑️ MULA SEMULA`,`danger`,()=>{if(i.dataset.armed){e.progress.reset(),location.reload();return}i.dataset.armed=`1`,i.textContent=`TEKAN LAGI UNTUK PADAM`,setTimeout(()=>{delete i.dataset.armed,i.textContent=`🗑️ MULA SEMULA`},3e3)},`small`),a=Y(`div`);return a.style.marginTop=`10px`,a.append(i),t.append(a),t}},wg=new ts,Tg=new Map;function Eg(e){let t=um[e];if(!t)return null;let n=Tg.get(e);return n||(n=wg.load(t.file),n.colorSpace=ze,n.anisotropy=4,Tg.set(e,n)),n}function Dg(e,t={}){let n=Eg(e);if(!n)return null;let r=t.height??4.2,i=t.width??1.8,a=i/2,o=t.seed??Math.random()*10,s=new U,c=[],l=e=>(c.push(e),e),u=l(new Mo({color:`#E9E6F2`,metalness:.55,roughness:.35})),d=new G(l(new Gi(i*.028,i*.04,r,8)),u);d.position.y=r/2,d.castShadow=!0;let f=new G(l(new vo(i*.07,10,8)),l(new Mo({color:`#FFD24A`,metalness:.6,roughness:.3,emissive:`#B06B00`,emissiveIntensity:.15})));if(f.position.y=r+i*.05,s.add(d,f),t.base!==!1){let e=l(new Mo({color:`#CFC6B4`,roughness:.9,flatShading:!0})),t=new G(l(new Gi(i*.34,i*.42,i*.16,8)),e);t.position.y=i*.08;let n=new G(l(new Gi(i*.2,i*.26,i*.14,8)),e);n.position.y=i*.23,t.castShadow=t.receiveShadow=n.castShadow=!0,s.add(t,n)}let p=l(new ho(i,a,16,6));p.translate(i/2,0,0);let m=Float32Array.from(p.attributes.position.array),h=new G(p,l(new Mo({map:n,side:2,roughness:.8})));h.position.set(i*.03,r-a/2-i*.04,0),h.castShadow=!0,s.add(h);let g=p.attributes.position,_=e=>{for(let t=0;t<g.count;t++){let n=m[t*3],r=m[t*3+1],s=n/i,c=Math.sin(n*3.2/i*Math.PI-e*4.2+o)*.11*i*s+Math.sin(r*4/a-e*2.6+o)*.03*i*s;g.setZ(t,c),g.setY(t,r-s*s*.06*i)}g.needsUpdate=!0,p.computeVertexNormals()};return _(0),{group:s,update:_,dispose:()=>c.forEach(e=>e.dispose())}}var Og=2.1,kg=106.9,Ag=4,jg=.42,Mg=(e,t,n)=>new B((e+(n===`Borneo`?om:0)-kg)*Og,-(t-Ag)*Og),Ng=class{canvas;progress;onEnter;onJournal;scene=new Ln;camera=new hs(34,1,.1,400);states=[];pins=[];ray=new Bs;ndc=new B(9,9);hover=null;selected=null;ui=Y(`div`);card=Y(`div`);sea;clouds=[];marker=new U;camBase=new V;camLook=new V(0,0,.6);diving=null;time=0;panX=0;panMin=0;panMax=0;drag=null;constructor(e,t,n,r){this.canvas=e,this.progress=t,this.onEnter=n,this.onJournal=r,this.scene.background=new W(`#9FD8F5`),this.scene.fog=new In(`#9FD8F5`,70,140);let i=new rs(`#FFF4DC`,`#3D6E8F`,1.5),a=new bs(`#FFF1D0`,2.2);a.position.set(-14,26,12),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-26,right:26,top:16,bottom:-16,near:1,far:70}),a.shadow.bias=-8e-4,this.scene.add(i,a),this.sea=new Ao({uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uTime; varying vec2 vUv; varying vec3 vW;
        void main(){ float d=length(vW.xz)/60.; vec3 deep=vec3(.16,.47,.72); vec3 shallow=vec3(.36,.78,.86);
        vec3 c=mix(shallow,deep,smoothstep(.05,.9,d));
        float w=sin(vW.x*1.3+uTime*1.1)*sin(vW.z*1.1-uTime*.8); c+=smoothstep(.82,1.,w)*.08;
        gl_FragColor=vec4(c,1.); }`});let o=new G(new ho(260,160),this.sea);o.rotation.x=-Math.PI/2,o.position.y=-.02,this.scene.add(o);let s=new G(new ho(80,50),new xo({opacity:.18}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,this.scene.add(s),this.buildStates(),this.buildClouds(),this.buildMarker(),this.buildUi(),e.addEventListener(`pointermove`,this.onMove),e.addEventListener(`pointerdown`,this.onDown),window.addEventListener(`pointerup`,this.onUp),e.addEventListener(`pointerleave`,this.onLeave)}buildStates(){for(let e of rm){let t=sm[e.id],n=new U,r=this.progress.state(e.id).tasks.includes(`riddle`),i=new W(mm(e.id,e.playable)),a=new Mo({color:i.clone(),roughness:.85,flatShading:!0}),o=new Mo({color:i.clone().multiplyScalar(.62),roughness:.9}),s=new V,c=0;if(t)for(let r of t){let t=r.map(([t,n])=>{let r=Mg(t,n,e.region);return new B(r.x,-r.y)}),i=new lo(new Ta(t),{depth:jg,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:1});i.rotateX(-Math.PI/2);let l=new G(i,[a,o]);l.castShadow=!0,l.receiveShadow=!0,l.userData.stateId=e.id,n.add(l);for(let e of t)s.x+=e.x,s.z+=-e.y,c++;let u=new Ai(new jr().setFromPoints(t.map(e=>new V(e.x,jg+.075,-e.y))),new bi({color:`#160F2B`,transparent:!0,opacity:.55}));n.add(u)}c&&s.divideScalar(c);let l=Mg(e.label[0],e.label[1],e.region);s.set(l.x,jg,l.y);let u=Dg(e.id,{height:e.playable?2:1.7,width:e.playable?1.05:.85,base:!1,seed:s.x*3});u&&(u.group.position.set(s.x-(e.id===`kl`?-.3:.1),jg,s.z-.55),n.add(u.group),this.pins.push(u)),this.scene.add(n);let d=Y(`div`,`map-label st-${e.id} ${e.playable?`playable`:``} ${r?`done`:``}`,`<span class="n">${e.playable?``:`🔒 `}${X(e.name)}</span>`);this.ui.append(d),this.states.push({entry:e,group:n,top:a,base:i,lift:0,label:d,center:s})}let e=this.states.find(e=>e.entry.id===`kl`),t=new G(new Gi(.28,.32,.3,10),[e.top,e.top,e.top]);t.position.set(e.center.x,jg+.12,e.center.z),t.userData.stateId=`kl`,t.castShadow=!0,e.group.add(t);let n=new U;for(let t of[-.08,.08]){let r=new G(new Gi(.035,.05,.7,6),new Mo({color:`#E6EEF5`,metalness:.4,roughness:.3}));r.position.set(e.center.x+t,jg+.6,e.center.z),r.userData.stateId=`kl`,n.add(r)}e.group.add(n)}buildClouds(){let e=new Mo({color:`#FFFFFF`,roughness:1,flatShading:!0,transparent:!0,opacity:.92});for(let t=0;t<9;t++){let n=new U;for(let t=0;t<4;t++){let r=new G(new po(.6+Math.random()*.5,0),e);r.position.set(t*.75-1.1,Math.random()*.3,Math.random()*.5),n.add(r)}n.position.set(-34+t*8.5,4+Math.random()*2,-12+Math.random()*22),n.userData.speed=.25+Math.random()*.3,n.castShadow=!0,n.traverse(e=>{e.castShadow=!0}),this.clouds.push(n),this.scene.add(n)}}buildMarker(){let e=new Mo({color:`#FFD24A`,emissive:`#FFB224`,emissiveIntensity:.35,flatShading:!0}),t=new G(new mo(.42,0),e);t.scale.y=1.4,this.marker.add(t);let n=this.states.find(e=>e.entry.playable&&!this.progress.state(e.entry.id).tasks.includes(`riddle`));n?this.marker.position.set(n.center.x,2.4,n.center.z):this.marker.visible=!1,this.scene.add(this.marker)}buildUi(){this.ui.id=`map-ui`;let e=this.progress.deedPieces(),t=Y(`div`,`map-title passthru`,`<div class="lf-display">Peta Malaysia</div><div class="text-mid">Tekan negeri untuk pergi. Kumpul 14 kepingan geran Atuk.</div>`),n=Y(`div`);n.style.cssText=`position:fixed;top:max(14px,env(safe-area-inset-top));right:max(14px,env(safe-area-inset-right))`,n.append(_m(`📔 BUKU ATUK`,`premium`,()=>this.onJournal(this.selected?.entry.playable?this.selected.entry.id:rm.find(e=>e.playable).id)));let r=Y(`div`);r.id=`map-deed`,r.innerHTML=`<div class="lf-card" style="box-shadow:0 6px 0 0 var(--dusk-sunken),0 6px 0 3px var(--ink)"><div class="ink" style="font-size:17px;margin-bottom:8px">Geran Tanah Atuk</div>
      <div class="lf-progress"><i style="width:${e/14*100}%"></i><b class="ink">${e} / 14</b></div></div>`,this.card.id=`map-card`,this.ui.append(t,n,r,this.card),gm.append(this.ui);let i=this.states.find(e=>e.entry.playable&&!this.progress.state(e.entry.id).tasks.includes(`riddle`))??this.states.find(e=>e.entry.playable);this.select(i,!1)}select(e,t=!0){t&&xm(`click`),this.selected=e;let n=e.entry,r=this.progress.state(n.id),i=r.tasks.includes(`riddle`),a=n.playable;this.card.innerHTML=``;let o=Y(`div`,`lf-card`);o.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="lf-pill">${X(n.region)}</span>${i?`<span class="lf-pill gold">★ SELESAI</span>`:``}</div>
      <h3 class="ink"><img class="flag-chip" src="${um[n.id]?.file??``}" alt="">${X(n.name)}</h3><div class="text-mid" style="font-size:16px;margin-bottom:10px">"${X(n.tagline)}"</div>`;let s=a?_m(r.visited?`SAMBUNG ▸`:`PERGI ▸`,`go`,()=>this.dive(e),`big`):_m(`🔒 AKAN DATANG`,`locked`,void 0,`big`);s.style.width=`100%`,o.append(s),this.card.append(o)}pick(){this.ray.setFromCamera(this.ndc,this.camera);let e=this.ray.intersectObjects(this.states.map(e=>e.group),!0).find(e=>e.object.userData.stateId);return e?this.states.find(t=>t.entry.id===e.object.userData.stateId)??null:null}setNdc(e){let t=this.canvas.getBoundingClientRect();this.ndc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}onMove=e=>{if(this.drag&&!this.diving){let t=e.clientX-this.drag.x;if(Math.abs(t)>6&&(this.drag.moved=!0),this.drag.moved){let e=this.camera.position.distanceTo(this.camLook)*Math.tan(At.degToRad(this.camera.fov/2))*2/this.canvas.clientHeight;this.panX=At.clamp(this.drag.pan-t*e,this.panMin,this.panMax),this.applyCam()}return}e.pointerType!==`mouse`||this.diving||(this.setNdc(e),this.hover=this.pick(),this.canvas.style.cursor=this.hover?`pointer`:`default`)};onLeave=()=>{this.hover=null};onDown=e=>{this.diving||(this.drag={x:e.clientX,pan:this.panX,moved:!1})};onUp=e=>{let t=this.drag;if(this.drag=null,!t||t.moved||this.diving)return;this.setNdc(e);let n=this.pick();if(n){if(this.selected===n&&n.entry.playable){this.dive(n);return}this.select(n),n.entry.playable||Om(`🔒`,`${n.entry.name}: akan datang!`)}};dive(e){this.diving||=(xm(`ok`),this.ui.style.transition=`opacity .3s`,this.ui.style.opacity=`0`,{t:0,from:this.camera.position.clone(),to:new V(e.center.x,3.2,e.center.z+3.4),look0:this.camLook.clone(),look1:e.center.clone(),done:()=>this.onEnter(e.entry.id)})}resize(e,t){let n=e/t;this.camera.aspect=n,this.camera.updateProjectionMatrix();let r=At.degToRad(this.camera.fov/2),i=n<1.05,a=(i?13.5:31)/2/(Math.tan(r)*n),o=(i?13:19)/2/Math.tan(r),s=Math.max(a,o),c=At.degToRad(56);this.camBase.set(0,Math.sin(c)*s,Math.cos(c)*s+.6);let l=Math.tan(r)*n*s,u=15.5;if(this.panMin=Math.min(0,-u+l),this.panMax=Math.max(0,u-l),i){let e=this.states.find(e=>e.entry.id===`pahang`).center.x;this.panX=At.clamp(this.selected?.entry.region===`Borneo`?this.selected.center.x:e,this.panMin,this.panMax)}else this.panX=0;this.diving||this.applyCam()}applyCam(){this.camera.position.copy(this.camBase).add(new V(this.panX,0,0)),this.camLook.set(this.panX,0,.6),this.camera.lookAt(this.camLook)}update(e){this.time+=e,this.sea.uniforms.uTime.value=this.time;for(let t of this.clouds)t.position.x+=t.userData.speed*e,t.position.x>38&&(t.position.x=-38);for(let e of this.pins)e.update(this.time);this.marker.position.y=2.2+Math.sin(this.time*2.4)*.25,this.marker.rotation.y+=e*1.4;for(let t of this.states){let n=t===this.hover||t===this.selected?.32:0;t.lift+=(n-t.lift)*Math.min(1,e*12),t.group.position.y=t.lift,t.top.emissive.copy(t.base).multiplyScalar(t===this.hover?.22:t===this.selected?.12:0)}if(this.diving){let t=this.diving;t.t=Math.min(1,t.t+e/1.25);let n=t.t<.5?4*t.t**3:1-(-2*t.t+2)**3/2;if(this.camera.position.lerpVectors(t.from,t.to,n),this.camLook.lerpVectors(t.look0,t.look1,n),this.camera.lookAt(this.camLook),t.t>=1){let e=t.done;t.done=()=>{},e()}}this.placeLabels()}v=new V;placeLabels(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;for(let n of this.states)this.v.set(n.center.x,jg+n.lift+.15,n.center.z).project(this.camera),n.label.style.left=`${(this.v.x*.5+.5)*e}px`,n.label.style.top=`${(-this.v.y*.5+.5)*t}px`,n.label.classList.toggle(`hover`,n===this.hover||n===this.selected),n.label.style.display=this.diving?`none`:``}dispose(){this.canvas.removeEventListener(`pointermove`,this.onMove),this.canvas.removeEventListener(`pointerdown`,this.onDown),window.removeEventListener(`pointerup`,this.onUp),this.canvas.removeEventListener(`pointerleave`,this.onLeave),this.canvas.style.cursor=`default`,this.ui.remove(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n?.dispose()})}},Pg=class{stick;knob;keys=new Set;stickVec=new B;pointerId=null;cx=0;cy=0;radius=1;onKeyDown=e=>{this.keys.add(e.code)};onKeyUp=e=>{this.keys.delete(e.code)};onBlur=()=>{this.keys.clear()};onStickDown=e=>{e.preventDefault();let t=this.stick.getBoundingClientRect();this.pointerId=e.pointerId,this.cx=t.left+t.width/2,this.cy=t.top+t.height/2,this.radius=t.width*.42;try{this.stick.setPointerCapture(e.pointerId)}catch{}this.move(e.clientX,e.clientY)};onStickMove=e=>{e.pointerId===this.pointerId&&(e.preventDefault(),this.move(e.clientX,e.clientY))};onStickUp=e=>{e.pointerId===this.pointerId&&(this.pointerId=null,this.stickVec.set(0,0),this.knob.style.transform=`translate(-50%,-50%)`)};constructor(e,t){this.stick=e,this.knob=t,window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur),e.addEventListener(`pointerdown`,this.onStickDown),e.addEventListener(`pointermove`,this.onStickMove),e.addEventListener(`pointerup`,this.onStickUp),e.addEventListener(`pointercancel`,this.onStickUp)}move(e,t){this.stickVec.set((e-this.cx)/this.radius,(t-this.cy)/this.radius),this.stickVec.lengthSq()>1&&this.stickVec.normalize(),this.knob.style.transform=`translate(calc(-50% + ${this.stickVec.x*38}px), calc(-50% + ${this.stickVec.y*38}px))`}read(e){return e.set(0,0),(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--e.x,(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(e.x+=1),(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&--e.y,(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&(e.y+=1),e.add(this.stickVec),e.lengthSq()>1&&e.normalize(),e}clear(){this.keys.clear()}dispose(){window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.onBlur),this.stick.removeEventListener(`pointerdown`,this.onStickDown),this.stick.removeEventListener(`pointermove`,this.onStickMove),this.stick.removeEventListener(`pointerup`,this.onStickUp),this.stick.removeEventListener(`pointercancel`,this.onStickUp)}},Fg={skin:`#C68B5E`,shirt:`#25C773`,pants:`#3B3566`,hat:`none`,height:.95},Ig=new V(0,15.5,21),Lg=class{canvas;def;progress;hooks;scene=new Ln;camera=new hs(30,1,.5,260);input;player;vel=new V;buddy;npcs=[];colliders=[];bobbers=[];roofs=[];cameo=null;platforms=[];ramps=[];blocks=[];sea=null;sun;arrow;ui=Y(`div`);questBox=Y(`div`);journalBtn;interactBtn;near=null;busy=!1;flagpole=null;time=0;camTarget=new V;camK=1;lights=[];sway={value:0};dust=null;tmp=new B;v3=new V;constructor(e,t,n,r){this.canvas=e,this.def=t,this.progress=n,this.hooks=r;let i=t.world;this.scene.background=new W(i.sky[0]),this.scene.fog=new In(i.sky[1]??i.sky[0],38,95),this.scene.add(new rs(`#FFF1D6`,`#4E6E5A`,1.15)),this.sun=new bs(`#FFE2B0`,2.9),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:120}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.02,this.scene.add(this.sun,this.sun.target),this.buildGround();for(let e of i.props){let t=Ch(e);this.scene.add(t.object),this.colliders.push(...t.colliders),t.bob&&this.bobbers.push(t.object),this.platforms.push(...t.platforms??[]),this.ramps.push(...t.ramps??[]),this.blocks.push(...t.blocks??[]);for(let n of t.lights??[]){let t=new _s(n.color,n.intensity,11,1.6);t.position.set(e.at[0]+n.x,(e.y??0)+n.y,e.at[1]+n.z),this.scene.add(t),this.lights.push({l:t,base:n.intensity,flicker:!!n.flicker})}t.roofs&&t.footprint&&this.roofs.push({x:e.at[0],z:e.at[1],hw:t.footprint[0],hd:t.footprint[1],meshes:t.roofs,o:1})}let a=i.flag??[i.spawn[0]+2.6,i.spawn[1]-1.6];this.flagpole=Dg(t.id,{height:4.4,width:1.9}),this.flagpole&&(this.flagpole.group.position.set(a[0],this.height(a[0],a[1]),a[1]),this.scene.add(this.flagpole.group),this.colliders.push({x:a[0],z:a[1],r:.7})),this.player=Ih(Fg,`cucu`),this.player.group.position.set(i.spawn[0],this.height(i.spawn[0],i.spawn[1]),i.spawn[1]),this.player.group.rotation.y=Math.PI,this.scene.add(this.player.group),this.buddy=this.makeNpc(t.buddy);for(let e of t.npcs)this.npcs.push(this.makeNpc(e));let o=new Ki(.32,.8,3);o.rotateX(Math.PI/2),this.arrow=new G(o,new Hr({color:`#FFD24A`,transparent:!0,opacity:.95})),this.scene.add(this.arrow),this.buildDecor(),this.buildUi(),this.input=new Pg(this.ui.querySelector(`#touch-stick`),this.ui.querySelector(`#touch-knob`)),window.addEventListener(`keydown`,this.onKey),this.camTarget.copy(this.player.group.position),this.refresh()}buildGround(){let e=this.def.world,t=e.seaZ??-999,n=e.half[1]+30-t,r=new G(new ho(e.half[0]*2+60,n),gh(e.ground,{flatShading:!1},`grass`));if(r.rotation.x=-Math.PI/2,r.position.set(0,0,t+3+n/2),r.receiveShadow=!0,this.scene.add(r),e.seaZ!==void 0){let n=e.beach??0,r=new G(new ho(e.half[0]*2+60,8+n),gh(e.sand,{flatShading:!1},`sand`));r.rotation.x=-Math.PI/2+(n?0:.05),r.position.set(0,n?.015:-.08,t-.6+n/2),r.receiveShadow=!0,this.scene.add(r),this.sea=new Ao({uniforms:{uTime:{value:0},uShore:{value:t},uShallow:{value:new W(e.water?.[0]??`#54D1DB`)},uDeep:{value:new W(e.water?.[1]??`#1F73B8`)}},transparent:!0,vertexShader:`uniform float uTime; varying vec3 vW;
          void main(){ vec4 w=modelMatrix*vec4(position,1.);
          w.y+=sin(w.x*.45+uTime*1.2)*.12+sin(w.z*.6+uTime*.9)*.1; vW=w.xyz;
          gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uTime; uniform float uShore; uniform vec3 uShallow; uniform vec3 uDeep; varying vec3 vW;
          void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); float l=clamp(dot(n,normalize(vec3(-.3,1.,.4))),0.,1.);
          float d=clamp((uShore-vW.z)/40.,0.,1.);
          vec3 c=mix(uShallow,uDeep,d)*(.75+.35*l);
          float foam=smoothstep(1.6,.2,uShore-vW.z)*(.6+.4*sin(vW.x*1.7+uTime*2.));
          c=mix(c,vec3(1.),foam*.55);
          float spark=step(.985,sin(vW.x*3.1+uTime)*sin(vW.z*2.7-uTime*1.3)); c+=spark*.25;
          gl_FragColor=vec4(c,.94); }`});let i=new G(new ho(260,150,130,75),this.sea);i.rotation.x=-Math.PI/2,i.position.set(0,-.22,t-75+.6),this.scene.add(i)}for(let t of e.paths??[])for(let e=0;e<t.length-1;e++){let[n,r]=t[e],[i,a]=t[e+1],o=new G(new ho(2.2,Math.hypot(i-n,a-r)+2.2),gh(`#D9BD86`,{flatShading:!1},`dirt`));o.rotation.x=-Math.PI/2,o.rotation.z=Math.atan2(i-n,a-r),o.position.set((n+i)/2,.012+e*.001,(r+a)/2),o.receiveShadow=!0,this.scene.add(o)}}makeNpc(e){let t=Ih(e.look,Mm(e.speaker,this.def.id));t.group.position.set(e.at[0],this.height(e.at[0],e.at[1]),e.at[1]),t.group.rotation.y=e.face??0,this.scene.add(t.group);let n=Y(`div`,`nametag`,X(this.def.speakers[e.speaker]?.name??(e.speaker===`misteri`?`???`:e.speaker)));return this.ui.append(n),{def:e,ch:t,tag:n,face:e.face??0}}buildDecor(){let e=this.def.world,t=(t,n,r=.6)=>{if(!this.walkable(t,n)||this.height(t,n)>.05||e.seaZ!==void 0&&n<e.seaZ+(e.beach??0)+.8)return!1;for(let e of this.blocks)if(t>=e.x[0]-r&&t<=e.x[1]+r&&n>=e.z[0]-r&&n<=e.z[1]+r)return!1;for(let e of this.colliders)if(Math.hypot(t-e.x,n-e.z)<e.r+r)return!1;for(let e of this.roofs)if(Math.abs(t-e.x)<e.hw&&Math.abs(n-e.z)<e.hd)return!1;for(let r of e.paths??[])for(let e=0;e<r.length-1;e++){let[i,a]=r[e],[o,s]=r[e+1],c=o-i,l=s-a,u=c*c+l*l||1,d=Math.max(0,Math.min(1,((t-i)*c+(n-a)*l)/u));if(Math.hypot(t-(i+c*d),n-(a+l*d))<1.6)return!1}return!0},n=1234,r=()=>(n=n*16807%2147483647,(n-1)/2147483646),i=(n,i,a)=>{let o=new ho(a,a);o.translate(0,a/2,0);let s=o.clone();s.rotateY(Math.PI/2);let c=zg(o,s),l=new Mo({map:fh(n),alphaTest:.5,side:2,roughness:1}),u=this.sway;l.onBeforeCompile=e=>{e.uniforms.uSway=u,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uSway;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 swW = instanceMatrix * vec4(0.,0.,0.,1.);
transformed.x += sin(uSway * 1.6 + swW.x * 0.5 + swW.z * 0.3) * 0.12 * position.y;`)};let d=new di(c,l,i),f=new en,p=new jt,m=new V,h=new V,g=0;for(let n=0;n<i*6&&g<i;n++){let n=(r()*2-1)*(e.half[0]+4),i=(e.seaZ??-e.half[1])+1+r()*(e.half[1]+5-(e.seaZ??-e.half[1]));if(!t(n,i,.4))continue;p.setFromAxisAngle(h.set(0,1,0),r()*Math.PI);let a=.7+r()*.7;f.compose(h.set(n,0,i),p,m.set(a,a,a)),d.setMatrixAt(g++,f)}d.count=g,d.receiveShadow=!0,this.scene.add(d)};i(`grass`,1400,.75),i(`flower`,260,.6);for(let t=-e.half[0]-6;t<=e.half[0]+6;t+=3.6+r()*2){let n=Ch({kind:`bush`,at:[t,e.half[1]+3+r()*2.5],label:r()<.3?`flowering`:void 0});this.scene.add(n.object)}for(let t=(e.seaZ??-e.half[1])+3;t<e.half[1];t+=4+r()*3)for(let n of[-1,1]){let i=Ch({kind:`bush`,at:[n*(e.half[0]+2.5+r()*2),t]});this.scene.add(i.object)}let a=new Float32Array(210);for(let e=0;e<70;e++)a[e*3]=(r()*2-1)*16,a[e*3+1]=r()*6,a[e*3+2]=(r()*2-1)*12;let o=new jr;o.setAttribute(`position`,new gr(a,3)),this.dust=new Ii(o,new ji({color:`#FFE9B0`,size:.09,transparent:!0,opacity:.85,blending:2,depthWrite:!1})),this.scene.add(this.dust)}buildUi(){this.ui.className=`state-ui`,this.questBox.id=`hud-quest`;let e=Y(`div`);e.id=`hud-right`,this.journalBtn=_m(`📔 BUKU ATUK`,`premium`,()=>this.hooks.openJournal(xg({progress:this.progress,state:this.def})?`riddle`:`quests`)),e.append(this.journalBtn,_m(`🗺️ PETA`,`neutral`,()=>this.hooks.openJournal(`map`),`small`));let t=Y(`div`);t.id=`hud-interact`,t.className=`hidden`,this.interactBtn=_m(``,`go`,()=>this.interact(),`big`),t.append(this.interactBtn);let n=Y(`div`,``,`<div id="touch-knob"></div>`);n.id=`touch-stick`,this.ui.append(this.questBox,e,t,n),gm.append(this.ui)}refresh(){let e=this.progress.state(this.def.id),t=Math.round(yg(this.progress,this.def)*100),n=this.nextTarget(),r;r=e.flags.includes(this.def.start.flag)?xg({progress:this.progress,state:this.def})?`Buka Buku Atuk dan jawab teka-teki!`:e.tasks.includes(`riddle`)?t===100?`Negeri ini 100% selesai! Kembali ke peta.`:`Teka-teki dijawab! Ada aktiviti pilihan lagi.`:this.def.tasks.find(t=>t.npc===n&&!e.tasks.includes(t.id))?.label??`Terokai dan berbual dengan orang tempatan.`:this.def.start.hint,this.questBox.innerHTML=`<div class="q-state ink"><img class="flag-chip" src="${um[this.def.id]?.file??``}" alt=""> ${X(this.def.name)} <span class="lf-pill" style="font-size:12px">${X(this.def.tagline)}</span></div>
      <div class="q-line">${X(r)}</div>
      <div class="lf-progress q-bar"><i style="width:${t}%"></i><b class="ink">${t}%</b></div>`;let i=this.journalBtn.querySelector(`.badge`);xg({progress:this.progress,state:this.def})?(i||this.journalBtn.append(Y(`span`,`badge`,`!`)),this.journalBtn.classList.add(`claimable`)):(i?.remove(),this.journalBtn.classList.remove(`claimable`));for(let e of this.npcs){let t=this.activeRule(e.def);e.tag.classList.toggle(`quest`,!e.def.secret&&!!t?.then?.length),e.ch.group.visible=!e.def.hiddenUntil||this.progress.check(this.def.id,e.def.hiddenUntil)}}nextTarget(){let e=this.progress.state(this.def.id);return e.flags.includes(this.def.start.flag)?this.def.tasks.find(t=>t.main&&t.npc&&!e.tasks.includes(t.id)&&this.progress.check(this.def.id,this.activeRule(this.npcs.find(e=>e.def.id===t.npc)?.def)?.if)&&this.activeRule(this.npcs.find(e=>e.def.id===t.npc)?.def)?.then?.length)?.npc??null:this.def.start.npc}activeRule(e){if(e)return e.rules.find(e=>this.progress.check(this.def.id,e.if))}onKey=e=>{this.busy||Em()||this.hooks.dialogue.active||((e.code===`KeyE`||e.code===`Space`||e.code===`Enter`)&&this.near&&(e.preventDefault(),this.interact()),(e.code===`KeyJ`||e.code===`KeyB`||e.code===`Tab`)&&(e.preventDefault(),this.hooks.openJournal(`quests`)))};async interact(){let e=this.near;if(!e||this.busy)return;let t=this.activeRule(e.def);t&&(this.busy=!0,this.input.clear(),xm(`click`),await this.say(t.lines),await this.run(t.then??[]),this.busy=!1,this.refresh())}async say(e){this.busy=!0,await this.hooks.dialogue.run(e,this.def.id)}async run(e){for(let t of e)switch(t.do){case`flag`:this.progress.add(this.def.id,`flags`,t.id);break;case`task`:this.progress.add(this.def.id,`tasks`,t.id)&&Om(`✅`,`Misi selesai: ${this.def.tasks.find(e=>e.id===t.id)?.label??t.id}`);break;case`card`:if(this.progress.add(this.def.id,`cards`,t.id)){let e=this.def.cards.find(e=>e.id===t.id);xm(`card`),Om(e.glyph,`Kad Ilmu baru: ${e.title}`,!0)}break;case`item`:if(this.progress.add(this.def.id,`items`,t.id)){let e=this.def.items.find(e=>e.id===t.id);Om(e.glyph,`Dapat: ${e.title}`)}break;case`journal`:this.hooks.openJournal(t.tab);break;case`minigame`:await this.hooks.runMinigame(t.game)?(t.winLines&&await this.say(t.winLines),await this.run(t.win)):await this.say([{who:this.def.buddy.speaker,text:`Takpe, cuba lagi bila dah sedia!`,en:`No worries, try again when you're ready!`}]);break}this.refresh()}async cutscene(e){this.busy=!0,this.input.clear(),await this.hooks.dialogue.run(e,this.def.id),this.busy=!1,this.refresh()}async arrive(){let e=this.progress.state(this.def.id);e.visited||(e.visited=!0,this.progress.save(),await this.say(this.def.arrive),this.busy=!1,this.refresh())}resize(e,t){let n=e/t;this.camera.aspect=n,this.camK=At.clamp(n<1?.62/n:1,1,1.9),this.camera.updateProjectionMatrix()}height(e,t){let n=0;for(let r of this.platforms)e>=r.x[0]&&e<=r.x[1]&&t>=r.z[0]&&t<=r.z[1]&&(n=Math.max(n,r.y));for(let r of this.ramps)e>=r.x[0]&&e<=r.x[1]&&t>=r.z[0]&&t<=r.z[1]&&(n=Math.max(n,r.y0+(t-r.z[0])/(r.z[1]-r.z[0])*(r.y1-r.y0)));return n}canStep(e,t,n){if(!this.walkable(e,t))return!1;for(let n of this.blocks)if(e>=n.x[0]&&e<=n.x[1]&&t>=n.z[0]&&t<=n.z[1])return!1;return Math.abs(this.height(e,t)-n)<.45}walkable(e,t){let n=this.def.world;for(let r of n.walkways)if(e>=r.x[0]&&e<=r.x[1]&&t>=r.z[0]&&t<=r.z[1])return!0;return!(Math.abs(e)>n.half[0]||t>n.half[1]||n.seaZ!==void 0&&t<n.seaZ+.5)}update(e,t){this.time+=e,this.sea&&(this.sea.uniforms.uTime.value=this.time);for(let e of this.bobbers){let t=e.userData.baseY??=e.position.y,n=t>2;e.position.y=t+Math.sin(this.time*(n?.9:1.6)+e.position.x)*(n?.6:.12)-(n?0:.05),e.rotation.z=Math.sin(this.time*(n?.7:1.3)+e.position.z)*(n?.18:.04)}let n=this.busy||Em()||this.hooks.dialogue.active,r=this.player.group.position,i=n?this.tmp.set(0,0):this.input.read(this.tmp),a=6.4,o=this.v3.set(i.x*a,0,i.y*a);this.vel.lerp(o,1-Math.exp(-e*14));let s=r.x+this.vel.x*e,c=r.z+this.vel.z*e,l=r.y;this.canStep(s,c,l)?r.set(s,l,c):this.canStep(s,r.z,l)?r.x=s:this.canStep(r.x,c,l)&&(r.z=c);let u=r.x,d=r.z;this.pushOut(r,.38),this.canStep(r.x,r.z,l)||(r.x=u,r.z=d),r.y=this.height(r.x,r.z);let f=Math.hypot(this.vel.x,this.vel.z);if(f>.4){let t=Math.atan2(this.vel.x,this.vel.z);this.player.group.rotation.y=Rg(this.player.group.rotation.y,t,1-Math.exp(-e*14))}Rh(this.player,f,t);let p=this.buddy.ch.group.position,m=this.v3.set(r.x-Math.sin(this.player.group.rotation.y)*1.6+.9,0,r.z-Math.cos(this.player.group.rotation.y)*1.6),h=m.x-p.x,g=m.z-p.z,_=Math.hypot(h,g),v=0;if(_>.6){v=Math.min(_*3,7);let t=Math.min(_,v*e);p.x+=h/_*t,p.z+=g/_*t,this.buddy.ch.group.rotation.y=Rg(this.buddy.ch.group.rotation.y,Math.atan2(h,g),1-Math.exp(-e*10))}_>14&&p.set(r.x+1,0,r.z+1),p.y+=(this.height(p.x,p.z)-p.y)*Math.min(1,e*12),Rh(this.buddy.ch,v,t+.3);let y=null,b=2.7;for(let n of this.npcs){if(!n.ch.group.visible)continue;let i=n.ch.group.position,a=Math.hypot(i.x-r.x,i.z-r.z),o=a<4?Math.atan2(r.x-i.x,r.z-i.z):n.face;if(n.ch.group.rotation.y=Rg(n.ch.group.rotation.y,o,1-Math.exp(-e*6)),Rh(n.ch,0,t+i.x),a<.9){let e=(.9-a)/Math.max(a,.01);r.x+=(r.x-i.x)*e,r.z+=(r.z-i.z)*e}a<b&&(b=a,y=n)}if(this.near=n?null:y,this.interactBtn.parentElement.classList.toggle(`hidden`,!this.near),this.near){let e=`💬 CAKAP: ${(this.def.speakers[this.near.def.speaker]?.name??`???`).toUpperCase()} <span class="key">E</span>`;this.interactBtn.dataset.l!==e&&(this.interactBtn.innerHTML=e,this.interactBtn.dataset.l=e)}if(!n){for(let e of this.def.triggers)if(Math.hypot(e.at[0]-r.x,e.at[1]-r.z)<e.radius&&this.progress.check(this.def.id,e.if)){this.busy=!0,(async()=>{e.actor&&this.spawnCameo(e.actor.look,e.actor.at),await this.say(e.lines),await this.run(e.then??[]),this.cameo&&this.exitCameo(),this.busy=!1,this.refresh()})();break}}let x=this.nextTarget(),S=x?this.npcs.find(e=>e.def.id===x):null;if(S&&!n){let e=S.ch.group.position.x-r.x,t=S.ch.group.position.z-r.z,n=Math.hypot(e,t);this.arrow.visible=n>3.5,this.arrow.position.set(r.x+e/n*1.5,r.y+.15+Math.sin(this.time*5)*.05,r.z+t/n*1.5),this.arrow.rotation.y=Math.atan2(e,t)}else this.arrow.visible=!1;for(let t of this.roofs){let n=Math.abs(r.x-t.x)<t.hw&&Math.abs(r.z-t.z)<t.hd,i=Math.abs(r.x-t.x)<t.hw+.4&&t.z+t.hd>r.z+.5&&t.z-t.hd<r.z+12*this.camK;t.o+=((n||i?.14:1)-t.o)*Math.min(1,e*8);for(let e of t.meshes){let n=e.material;n.opacity=t.o,n.depthWrite=t.o>.9,e.castShadow=t.o>.5}}let C=this.def.world,w=At.clamp(r.x,-C.half[0]+6,C.half[0]-6),T=At.clamp(r.z,(C.seaZ??-C.half[1])-12,C.half[1]-4);this.camTarget.lerp(this.v3.set(w,r.y*.6,T),1-Math.exp(-e*5)),this.camera.position.copy(this.camTarget).addScaledVector(Ig,this.camK),this.camera.lookAt(this.camTarget),this.sun.position.set(this.camTarget.x-18,40,this.camTarget.z+14),this.sun.target.position.copy(this.camTarget),this.sway.value=this.time,this.flagpole?.update(this.time);for(let e of this.lights)e.flicker&&(e.l.intensity=e.base*(.82+Math.sin(this.time*13)*.08+Math.sin(this.time*7.3)*.1));if(this.dust){this.dust.position.set(this.camTarget.x,0,this.camTarget.z);let t=this.dust.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getY(n)+e*.25;r>6&&(r=.2),t.setY(n,r),t.setX(n,t.getX(n)+Math.sin(this.time*.7+n)*e*.15)}t.needsUpdate=!0}this.updateCameo(e,t),this.placeTags()}pushOut(e,t){for(let n of this.colliders){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=n.r+t;a<o&&a>1e-4&&(e.x=n.x+r/a*o,e.z=n.z+i/a*o)}}placeTags(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=[...this.npcs,this.buddy];for(let r of n){let n=r.ch.group;if(!n.visible){r.tag.style.display=`none`;continue}this.v3.set(n.position.x,n.position.y+r.ch.height+.45,n.position.z).project(this.camera);let i=Math.abs(this.v3.x)>1.1||Math.abs(this.v3.y)>1.1;r.tag.style.display=i?`none`:``,r.tag.style.left=`${(this.v3.x*.5+.5)*e}px`,r.tag.style.top=`${(-this.v3.y*.5+.5)*t}px`}}cameoRun=0;spawnCameo(e,t){let n=Ih(e,`long`);n.group.position.set(t[0],this.height(t[0],t[1]),t[1]);let r=this.player.group.position;n.group.rotation.y=Math.atan2(r.x-t[0],r.z-t[1]),this.scene.add(n.group),this.cameo=n,this.cameoRun=0}exitCameo(){this.cameoRun=1}updateCameo(e,t){let n=this.cameo;n&&(this.cameoRun>0?(this.cameoRun+=e,n.group.rotation.y=-Math.PI/2,n.group.position.x-=e*9,Rh(n,9,t*1.4),this.cameoRun>3&&(this.scene.remove(n.group),this.cameo=null)):Rh(n,0,t))}debugPos(){let e=this.player.group.position;return{x:+e.x.toFixed(2),y:+e.y.toFixed(2),z:+e.z.toFixed(2),h:this.height(e.x,e.z),busy:this.busy,W:this.canStep(e.x-.3,e.z,e.y),E:this.canStep(e.x+.3,e.z,e.y),N:this.canStep(e.x,e.z-.3,e.y),S:this.canStep(e.x,e.z+.3,e.y)}}warpTo(e){let t=this.npcs.find(t=>t.def.id===e);if(!t)return;let n=t.ch.group.position,r=t.face,i=n.x+Math.sin(r)*1.6,a=n.z+Math.cos(r)*1.6;this.player.group.position.set(i,this.height(i,a),a),this.camTarget.copy(this.player.group.position)}teleport(e,t){this.player.group.position.set(e,this.height(e,t),t),this.camTarget.copy(this.player.group.position)}dispose(){window.removeEventListener(`keydown`,this.onKey),this.input.dispose(),this.ui.remove(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;n&&!Array.isArray(n)&&n.map&&n.map.dispose()}),this.sea?.dispose(),this.flagpole?.dispose(),vh()}};function Rg(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*n}function zg(e,t){let n=new jr;for(let r of[`position`,`normal`,`uv`]){let i=e.getAttribute(r),a=t.getAttribute(r),o=new Float32Array(i.array.length+a.array.length);o.set(i.array),o.set(a.array,i.array.length),n.setAttribute(r,new gr(o,i.itemSize))}let r=e.getIndex().array,i=t.getIndex().array,a=e.getAttribute(`position`).count;return n.setIndex([...Array.from(r),...Array.from(i,e=>e+a)]),n}var Bg={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Vg=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Hg=new vs(-1,1,1,-1,0,1),Ug=new class extends jr{constructor(){super(),this.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new yr([0,2,0,0,2,0],2))}},Wg=class{constructor(e){this._mesh=new G(Ug,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Hg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Gg=class extends Vg{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ao?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Do.clone(e.uniforms),this.material=new Ao({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wg(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Kg=class extends Vg{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},qg=class extends Vg{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Jg=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gg(Bg),this.copyPass.material.blending=0,this.timer=new Ts}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Kg!==void 0&&(r instanceof Kg?n=!0:r instanceof qg&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Yg={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Xg=class extends Vg{constructor(){super(),this.isOutputPass=!0,this.uniforms=Do.clone(Yg.uniforms),this.material=new jo({name:Yg.name,uniforms:this.uniforms,vertexShader:Yg.vertexShader,fragmentShader:Yg.fragmentShader}),this._fsQuad=new Wg(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Zg=class extends Vg{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Qg={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},$g=class e extends Vg{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(i,a,{type:g}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Zt(i,a,{type:g});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Zt(i,a,{type:g});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Qg;this.highPassUniforms=Do.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ao({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Do.clone(Bg.uniforms),this.blendMaterial=new Ao({uniforms:this.copyUniforms,vertexShader:Bg.vertexShader,fragmentShader:Bg.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new Hr,this._fsQuad=new Wg(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);return new Ao({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ao({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};$g.BlurDirectionX=new B(1,0),$g.BlurDirectionY=new B(0,1);var e_={name:`HorizontalTiltShiftShader`,uniforms:{tDiffuse:{value:null},h:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float hh = h * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * hh, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * hh, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},t_={name:`VerticalTiltShiftShader`,uniforms:{tDiffuse:{value:null},v:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float vv = v * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * vv ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * vv ) ) * 0.051;

			gl_FragColor = sum;

		}`},n_={uniforms:{tDiffuse:{value:null},uVignette:{value:.42},uWarm:{value:.06},uSat:{value:1.12}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uVignette; uniform float uWarm; uniform float uSat; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, uSat);
      c.rgb = (c.rgb - 0.5) * 1.06 + 0.5;
      c.rgb += vec3(uWarm, uWarm * 0.45, -uWarm * 0.6) * (1.0 - l);
      vec2 d = vUv - 0.5; d.x *= 1.25;
      c.rgb *= 1.0 - uVignette * smoothstep(0.25, 0.85, length(d));
      gl_FragColor = c;
    }`},r_=class{composer;render;bloom;tiltH;tiltV;grade;look={tilt:2.4,focus:.5,bloom:.4,threshold:.82,vignette:.42};size=new B(1,1);constructor(e){this.composer=new Jg(e),this.render=new Zg(new Ln,new hs),this.bloom=new $g(new B(256,256),.4,.55,.82),this.tiltH=new Gg(e_),this.tiltV=new Gg(t_),this.grade=new Gg(n_),this.composer.addPass(this.render),this.composer.addPass(this.bloom),this.composer.addPass(this.tiltH),this.composer.addPass(this.tiltV),this.composer.addPass(new Xg),this.composer.addPass(this.grade)}setScene(e,t,n){this.render.scene=e,this.render.camera=t,this.look={...this.look,...n},this.apply()}setSize(e,t,n){this.size.set(e,t),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.apply()}apply(){let e=this.look;this.bloom.strength=e.bloom,this.bloom.threshold=e.threshold,this.tiltH.uniforms.h.value=e.tilt/this.size.x,this.tiltH.uniforms.r.value=e.focus,this.tiltV.uniforms.v.value=e.tilt/this.size.y,this.tiltV.uniforms.r.value=e.focus,this.tiltH.enabled=this.tiltV.enabled=e.tilt>0,this.grade.uniforms.uVignette.value=e.vignette}draw(){this.composer.render()}},i_=`wasiat-atuk-save-v1`,a_=()=>({v:1,introDone:!1,settings:{translate:!0,sound:!0,reducedMotion:!1},states:{}}),o_=class{data;listeners=new Set;constructor(){this.data=a_();try{let e=localStorage.getItem(i_);if(e){let t=JSON.parse(e);t.v===1&&(this.data={...a_(),...t,settings:{...a_().settings,...t.settings}})}}catch{}}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}save(){try{localStorage.setItem(i_,JSON.stringify(this.data))}catch{}for(let e of this.listeners)e()}reset(){this.data=a_(),this.save()}state(e){let t=this.data.states[e];return t||(t={flags:[],tasks:[],cards:[],items:[],words:[],visited:!1},this.data.states[e]=t),t}add(e,t,n){let r=this.state(e)[t];return r.includes(n)?!1:(r.push(n),this.save(),!0)}check(e,t){if(!t)return!0;let n=this.state(e);return!(t.flags&&!t.flags.every(e=>n.flags.includes(e))||t.notFlags&&t.notFlags.some(e=>n.flags.includes(e))||t.tasks&&!t.tasks.every(e=>n.tasks.includes(e))||t.notTasks&&t.notTasks.some(e=>n.tasks.includes(e)))}deedPieces(){return Object.values(this.data.states).filter(e=>e.tasks.includes(`riddle`)).length}},s_=class{canvas;renderer;loop=new sd((e,t)=>this.update(e,t),()=>this.render());progress=new o_;audio=new hg;dialogue;current=null;lastSize=``;overlay=null;perf={update:0,render:0};post;constructor(e){this.canvas=e,this.renderer=cd(e),this.renderer.toneMappingExposure=1,this.renderer.shadowMap.type=2,this.post=new r_(this.renderer),bm(e=>this.audio.play(e)),this.audio.setEnabled(this.progress.data.settings.sound),this.dialogue=new gg(this.progress,e=>$p[e]??this.stateScene()?.def.speakers[e]??this.firstState().speakers[e]??{name:e,color:`#6E66B3`,initial:`?`,role:``},e=>(this.stateScene()?.def??this.firstState()).kamus[e]),matchMedia(`(pointer: coarse)`).matches&&document.body.classList.add(`touch`),this.applySettings(),this.installHooks()}start(){this.loop.start(),Bm().finally(()=>this.showTitle())}dispose(){this.loop.stop(),this.current?.dispose(),this.audio.dispose(),this.renderer.dispose()}firstState(){return nm[rm.find(e=>e.playable).id]}stateScene(){return this.current instanceof Lg?this.current:null}setScene(e){this.current?.dispose(),this.current=e,this.lastSize=``;let t=e instanceof Lg;fm(document.body,t?e.def.id:null),this.post.setScene(e.scene,e.camera,t?{tilt:2.1,focus:.52,bloom:.38,threshold:.8,vignette:.45}:{tilt:1.4,focus:.5,bloom:.25,threshold:.86,vignette:.3})}showTitle(){let e=new Ng(this.canvas,this.progress,()=>{},()=>{});this.setScene(e);let t=document.getElementById(`map-ui`);t&&(t.style.display=`none`);let n=Y(`div`,`screen`);n.style.background=`radial-gradient(circle at 50% 45%, rgba(45,40,82,.35), rgba(22,15,43,.82))`;let r=Y(`div`,`title-wrap`);r.innerHTML=`<div class="title-logo lf-display">Wasiat Atuk<small class="lf-display">Teka-Teki Pusaka Malaysia</small></div>
      <div class="title-sub">Atuk nak wariskan tanahnya kepada cucu yang betul-betul kenal Malaysia. Jelajah negeri, kenali budaya, jawab teka-teki.</div>`;let i=_m(this.progress.data.introDone?`SAMBUNG ▸`:`MULA ▸`,`go`,()=>{n.remove(),this.progress.data.introDone?this.showMap():this.playIntro()},`big claimable`);r.append(i,Y(`div`,`text-low`,`WASD / anak panah untuk jalan · E untuk cakap · J untuk Buku Atuk`)),n.append(r),gm.append(n),this.overlay=n,i.focus()}async playIntro(){let e=Y(`div`,`office`,`<div class="window"></div><div class="tv"><span class="rec">● REC</span><div class="atuk flip"><div class="eyes"><i></i><i></i></div><div class="beard"></div></div></div><div class="desk"></div>`);gm.prepend(e);let t=jm.portraits.get(`atuk`);t&&(e.querySelector(`.atuk`).outerHTML=`<img class="atuk atuk-art flip" src="${t}" alt="Atuk">`);let n=e.querySelector(`.atuk`);await vm(300);for(let e=0;e<tm.length;e++)e===4&&n.classList.remove(`flip`),await this.dialogue.run([tm[e]],`intro`);this.progress.data.introDone=!0,this.progress.save(),await Am(!0,`📔 Buku Atuk diterima!`),e.remove(),await this.showMap(!1),await vm(200),await Am(!1),Om(`📔`,`Buku Atuk diterima! Tekan Terengganu untuk mula.`,!0)}async showMap(e=!0){e&&await Am(!0),this.audio.setWaves(!1);let t=new Ng(this.canvas,this.progress,e=>void this.enterState(e),e=>this.openJournalFor(nm[e]??this.firstState(),!1,`map`));this.setScene(t),e&&await Am(!1)}async enterState(e){let t=nm[e];if(!t)return;await Am(!0,t.travel,t.id),await vm(700);let n=new Lg(this.canvas,t,this.progress,{dialogue:this.dialogue,runMinigame:e=>mg(e,t.id,this.progress),openJournal:e=>this.openJournalFor(t,!0,e)});this.setScene(n),this.audio.setWaves(this.progress.data.settings.sound&&t.world.seaZ!==void 0),await Am(!1),await n.arrive()}openJournalFor(e,t,n=`map`){let r=bg({progress:this.progress,state:e,inState:t,onBackToMap:()=>{r.close(),this.showMap()},onRiddleSolved:()=>this.riddleSolved(e),onSettingsChanged:()=>this.applySettings()},n)}async riddleSolved(e){this.progress.add(e.id,`tasks`,`riddle`),this.progress.add(e.id,`items`,e.riddle.rewardItem),this.audio.play(`card`),Om(`🗺️`,`Kepingan Geran ${this.progress.deedPieces()} / 14 ditemui!`,!0);let t=this.stateScene();t?await t.cutscene(e.ending):await this.dialogue.run(e.ending,e.id),yg(this.progress,e)<1&&Om(`⭐`,`Ada aktiviti pilihan lagi untuk capai 100%!`),this.openJournalFor(e,!!t,`page`)}applySettings(){let e=this.progress.data.settings;this.audio.setEnabled(e.sound),document.body.classList.toggle(`reduce-motion`,e.reducedMotion);let t=this.stateScene();this.audio.setWaves(!!t&&e.sound&&t.def.world.seaZ!==void 0)}update(e,t){let n=this.canvas.clientWidth,r=this.canvas.clientHeight,i=Math.min(window.devicePixelRatio||1,2),a=`${n}x${r}@${i}`;a!==this.lastSize&&this.current&&(this.lastSize=a,this.renderer.setPixelRatio(i),this.renderer.setSize(n,r,!1),this.post.setSize(n,r,Math.min(i,document.body.classList.contains(`touch`)?1.25:1.75)),this.current.resize(n,r));let o=performance.now();this.current?.update(e,t),this.perf.update=this.perf.update*.9+(performance.now()-o)*.1}render(){let e=performance.now();this.current&&this.post.draw(),this.perf.render=this.perf.render*.9+(performance.now()-e)*.1}installHooks(){window.__WA__={progress:this.progress,info:()=>({scene:this.current?.constructor.name,calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,state:this.stateScene()?.def.id??null,ms:{update:+this.perf.update.toFixed(2),render:+this.perf.render.toFixed(2)},px:[this.renderer.domElement.width,this.renderer.domElement.height],progress:this.progress.data}),enter:e=>this.enterState(e),map:()=>this.showMap(),warp:e=>this.stateScene()?.warpTo(e),mg:(e,t)=>{let n=nm[e];for(let r of n?.npcs??[])for(let n of r.rules)for(let r of n.then??[])if(r.do===`minigame`&&r.game.title.toLowerCase().includes(t.toLowerCase()))return mg(r.game,e,this.progress);return null},tp:(e,t)=>this.stateScene()?.teleport(e,t),pos:()=>this.stateScene()?.debugPos(),skipIntro:()=>(this.overlay?.remove(),this.progress.data.introDone=!0,this.progress.save(),this.showMap(!1))}}},c_=document.querySelector(`#game-canvas`);if(!c_)throw Error(`Missing #game-canvas element.`);new s_(c_).start();
//# sourceMappingURL=index-BgwppGso.js.map