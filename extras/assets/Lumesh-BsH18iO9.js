const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WebGLRenderer-CrRnyLgR.js","./RenderGraph-1uHGINox.js","./NodeFrame-CEZKeNWw.js","./MaterialProgram-CK71-3iw.js","./StandardLighting-C02qaNW3.js"])))=>i.map(i=>d[i]);
import{M as Te,C as tt,T as Zt,a as Xs,b as Re,c as St,V as Mi,d as Jt,e as Jf,v as Od,h as _r,S as is,m as Ur,p as Tt,i as Ws,f as kn,r as Si,g as Fo,j as jo,t as Yi,k as Fd,L as jd,l as Nd,n as Vd,o as qd,q as Qf,s as Wd}from"./NodeFrame-CEZKeNWw.js";import{D as cx,u as lx,w as fx,x as ux,y as hx,z as dx,A as px,B as gx}from"./NodeFrame-CEZKeNWw.js";import{O as He,M as Me,V as fe,Q as Xt,a as ve,i as eu,L as ns,H as vt,D as Ss,I as Le,C as qn,b as Ai,P as ur,S as hr,R as dr,c as Ha,B as wt,F as De,d as Hc,g as tu,e as gi,f as zn,h as cs,j as jr,k as Ne,l as ki,m as No,n as Wn,o as $n,p as ls,q as qt,r as su,s as ru,t as iu,u as nu,v as un,w as $d,x as _d,y as au,z as kt,A as ou,E as Yc,G as Hd,J as Ya,K as cu,N as Xc,T as Yd,U as Xd,W as lu,X as Kd,Y as Xi,Z as ii,_ as Zd,$ as Kc,a0 as Jd,a1 as Qd,a2 as hn,a3 as ep,a4 as Xa,a5 as tp,a6 as sp,a7 as rp,a8 as ip,a9 as np,aa as ap,ab as zi,ac as En,ad as pr,ae as op,af as fu,ag as mi,ah as cp,ai as lp,aj as Rn,ak as fp,al as uu,am as up,an as Ii,ao as Zc,ap as hp,aq as hu,ar as dp,as as pp,at as gp,au as mp,av as vp,aw as Jc,ax as yp,ay as wp,az as Qc}from"./RenderGraph-1uHGINox.js";import{aA as vx,aB as yx,aC as wx,aD as bx,aE as xx,aF as Mx,aG as Sx,aH as kx,aI as zx,aJ as Ex,aK as Rx,aL as Bx,aM as Px,aN as Ax,aO as Ix,aP as Tx}from"./RenderGraph-1uHGINox.js";import{_ as Bn}from"./runner-BLpky0HH.js";import{c as ma,C as el,v as tl,p as du,e as bp,V as xp}from"./ComputeTask-CK6eoVSN.js";import{a as Ux}from"./ComputeTask-CK6eoVSN.js";class pu{constructor(e=0,t=0,s=0,i=1){this.x=e,this.y=t,this.z=s,this.w=i}x;y;z;w;set(e,t,s,i){return this.x=e,this.y=t,this.z=s,this.w=i,this}setScalar(e){return this.set(e,e,e,e)}copy(e){return this.set(e.x,e.y,e.z,e.w)}clone(){return new pu(this.x,this.y,this.z,this.w)}equals(e){return this.x===e.x&&this.y===e.y&&this.z===e.z&&this.w===e.w}add(e){return this.addVectors(this,e)}sub(e){return this.subVectors(this,e)}addVectors(e,t){return this.set(e.x+t.x,e.y+t.y,e.z+t.z,e.w+t.w)}subVectors(e,t){return this.set(e.x-t.x,e.y-t.y,e.z-t.z,e.w-t.w)}multiplyScalar(e){return this.set(this.x*e,this.y*e,this.z*e,this.w*e)}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.dot(this)}length(){return Math.hypot(this.x,this.y,this.z,this.w)}normalize(){return this.multiplyScalar(1/(this.length()||1))}fromArray(e,t=0){return this.set(e[t+0],e[t+1],e[t+2],e[t+3])}toArray(){return[this.x,this.y,this.z,this.w]}applyMatrix4(e){const{x:t,y:s,z:i,w:n}=this,a=e.elements;return this.set(a[0]*t+a[4]*s+a[8]*i+a[12]*n,a[1]*t+a[5]*s+a[9]*i+a[13]*n,a[2]*t+a[6]*s+a[10]*i+a[14]*n,a[3]*t+a[7]*s+a[11]*i+a[15]*n)}}const Mp={clamp:(r,e,t)=>Math.max(e,Math.min(r,t)),degToRad:r=>r*(Math.PI/180),radToDeg:r=>r*(180/Math.PI),lerp:(r,e,t)=>(1-t)*r+t*e};class w0{constructor(e,t){if(this.root=e,this.sceneId=t,!t)throw new TypeError("Expected scene instance ID")}root;sceneId;entries=new Map;ids=new Map;version=-1;seconds=0;rootWorld;publishing=!1;identityRevision=0;get revision(){return this.version}get time(){return this.seconds}sync(e){return this.publish(e)}patch(e){if(this.publishing)throw new Error("Reentrant external frame");const{revision:t,time:s}=e;if(!Number.isSafeInteger(t)||t<0||!Number.isFinite(s))throw RangeError("Invalid external frame");if(t<=this.version)return{applied:!1,reason:t===this.version?"repeat":"stale",written:0,removed:0};if(this.root.updateWorldMatrix(!0,!1),!this.rootWorld||t!==this.version+1||s<this.seconds||this.rootWorld.elements.some((c,l)=>c!==this.root.matrixWorld.elements[l]))return{applied:!1,reason:"full-sync-required",written:0,removed:0};if(!e.nodes.length&&!e.remove?.length)return this.version=t,this.seconds=s,{applied:!0,reason:null,written:0,removed:0};const i=new Set,n=new Map,a=[];for(const c of e.remove??[]){if(!this.entries.has(c))throw RangeError("Unknown external node "+c);a.push(c)}const o=c=>{for(const l of c.children){const f=this.ids.get(l);f!==void 0&&a.push(f)}};for(;a.length;){const c=a.pop();i.has(c)||(i.add(c),o(this.entries.get(c).object))}for(const c of e.nodes){const l=this.entries.get(c.id);if(n.has(c.id)||i.has(c.id)||l&&l.object!==c.object||!l&&(this.ids.has(c.object)||c.object.parent))throw Error("Duplicate or replaced external node "+c.id);n.set(c.id,c),l&&o(l.object)}for(;a.length;){const c=a.pop();if(i.has(c)||n.has(c))continue;const{parent:l,object:f,world:u,local:h,space:p,transform:d,sources:m}=this.entries.get(c);n.set(c,{id:c,parent:l,object:f,space:p,transform:d,sources:m,matrix:p==="world"?u:h}),o(f)}for(const c of n.values())if(c.parent!==void 0&&i.has(c.parent))throw Error("Removed external parent "+c.parent);return this.publish({revision:t,time:s,nodes:[...n.values()],changed:[...n.keys()]},i)}publish(e,t){if(this.publishing)throw new Error("Reentrant external frame");const{revision:s,time:i,nodes:n,changed:a}=e;if(!Number.isSafeInteger(s)||s<0||!Number.isFinite(i))throw new RangeError("Invalid external frame");if(s<=this.version)return{applied:!1,reason:s===this.version?"repeat":"stale",written:0,removed:0};const o=new Map,c=new Map;for(const m of n){const{id:g,object:v}=m;if(!g||o.has(g)||c.has(v)||!(v instanceof He)||m.space!=="local"&&m.space!=="world"||m.transform!==void 0&&m.transform!=="trs"&&m.transform!=="affine")throw new TypeError("Invalid or duplicate external node "+g);o.set(g,m),c.set(v,g)}for(let m=this.root;m;m=m.parent)if(c.has(m))throw new Error("External root cycle");this.root.updateWorldMatrix(!0,!1);const l=new Set(a),f=this.rootWorld?e.seek||i<this.seconds?"seek":a?s!==this.version+1?"revision-gap":a.some(m=>!o.has(m)&&!this.entries.has(m))?"unknown-range":this.rootWorld.elements.some((m,g)=>m!==this.root.matrixWorld.elements[g])?"root-change":null:"missing-range":"initial",u=new Map,h=new Map;let p=!!t?.size||!t&&n.length!==this.entries.size||f==="seek";for(const m of n){const g=[],v=new Set;let y=m;for(;y&&!u.has(y.id);){if(v.has(y.id))throw new Error("External parent cycle "+y.id);if(v.add(y.id),g.push(y),y.parent===void 0)break;if(!o.has(y.parent)){if(t&&this.entries.has(y.parent))break;throw new Error("Unknown parent "+y.parent)}y=o.get(y.parent)}for(const w of g.reverse()){const{id:x,object:b,parent:S,matrix:M,space:k,morph:E,geometry:z,material:R,sources:B}=w,P=this.entries.get(x),L=S===void 0?void 0:u.get(S)??this.entries.get(S);if(!(f||l.has(x)||!P||P.object!==b||P.parent!==S||P.space!==k||P.transform!==w.transform||S&&h.has(S)||b.parent!==(L?.object??this.root))&&P){u.set(x,P);continue}const j=L?.world??this.root.matrixWorld,I=k==="local"?new Me().multiplyMatrices(j,M):M.clone();let G=M;if(k==="world"){if(G=j.clone(),!G.tryInvert())throw new RangeError("Singular external parent "+x);G.multiply(M)}if(w.transform==="affine"){if(!G.isAffine()||!G.elements.every(Number.isFinite)||!G.determinant())throw RangeError("Invalid external affine matrix "+x);h.set(x,null)}else{const $=new fe,_=new Xt,K=new fe;G.decompose($,_,K,b.pivot),h.set(x,{position:$,rotation:_,scale:K})}if(!I.elements.every(Number.isFinite))throw RangeError("Invalid external world matrix "+x);if(z||R||w.materials||E){if(!(b instanceof ve))throw new TypeError("Expected external mesh "+x);if(z&&z.validate(),b.grouped&&(z||R||w.materials)&&b.groupState(z),R&&!(R instanceof Te))throw new TypeError("Invalid external material "+x);if(w.materials){if(R)throw TypeError("Conflicting external material slots "+x);for(const[$,_]of w.materials)if(b.getMaterialAt($),!(_ instanceof Te))throw TypeError("Invalid external material slot "+x)}if(E&&(E.length!==(z??b.geometry).morphTargetCount||!Array.from(E).every($=>Number.isFinite(Math.fround($)))))throw new RangeError("Invalid external weights "+x)}(!P||P.object!==b||P.parent!==S||w.visible!==void 0&&w.visible!==b.visible||B||P.sources||b instanceof ve&&(z&&b.geometry!==z||R&&b.material!==R||w.materials?.size))&&(p=!0),u.set(x,{object:b,parent:S,world:I,space:k,local:k==="world"?G:G.clone(),transform:w.transform,sources:B&&new Map(B)})}}let d=0;this.publishing=!0;try{if(t)for(const m of t){const{object:g}=this.entries.get(m);g.removeFromParent(),this.ids.delete(g),this.entries.delete(m),d++}else for(const{object:m}of this.entries.values())c.has(m)||(m.parent?.remove(m),d++);for(const[m,g]of h){const{object:v,parent:y,geometry:w,material:x,materials:b,morph:S,visible:M}=o.get(m),k=y===void 0?this.root:(u.get(y)??this.entries.get(y)).object;if(v.parent!==k&&k.add(v),g?(v.position.copy(g.position),v.quaternion.copy(g.rotation),v.scale.copy(g.scale),v.usesLocalMatrix&&v.setLocalMatrix(null)):v.setLocalMatrix(u.get(m).local),M!==void 0&&(v.visible=M),v instanceof ve){if(w&&v.geometry!==w&&(v.geometry=w,v.updateMorphTargets()),x&&(v.material=x),b)for(const[E,z]of b)v.setMaterialAt(E,z);S&&(v.morphTargetInfluences=Array.from(S))}v.updateWorldMatrix(!1,!1)}if(f==="seek"&&eu(this.root),this.rootWorld=this.root.matrixWorld.clone(),t)for(const[m,g]of u)this.entries.set(m,g),this.ids.set(g.object,m);else this.entries=u,this.ids=c;return p&&this.identityRevision++,this.version=s,this.seconds=i,{applied:!0,reason:f,written:h.size,removed:d}}finally{this.publishing=!1}}capture(e="frame"){const t=this.version,s=this.identityRevision,i=this.root.hierarchyVersion;return n=>{if(this.publishing||!this.root.visible||t!==this.version&&(e!=="identity"||s!==this.identityRevision||i!==this.root.hierarchyVersion))return null;const a=n.object,o=a.parent instanceof ns||a.parent instanceof vt?a.parent:a,c=this.ids.get(o);if(!c)return null;for(let w=a;w!==this.root;w=w.parent)if(!w?.visible)return null;const l=n.instanceHandle,f=a instanceof Ss&&l?a.slotOf(l):n.instanceId;if(f===void 0||a instanceof Le&&(f===null||f>=a.count))return null;const u="faceIndex"in n?n.faceIndex:void 0,h=o instanceof vt&&o.proxy.mesh===a?o.proxy:void 0,p=h&&u!==void 0?h.sourceOf(u):void 0,d="hlod"in n?n.hlod?.source:void 0,m=p?.objectId??d?.objectId??a.id,g=this.entries.get(c).sources?.get(m)??c,v=p?.instanceId??d?.instanceId??f,y=!!(h?.approximate||d?.approximate||o instanceof ns&&o.levels.some(w=>w.mesh===a&&w.error>0));return{sceneId:this.sceneId,sourceId:g,sourceObject:m,revision:t,drawObject:a.id,instanceId:l?.id??v,slot:f,faceIndex:p?.faceIndex??u,materialIndex:p?.materialIndex??n.materialIndex,groupIndex:n.groupIndex,approximate:y}}}clear(){if(this.publishing)throw new Error("Reentrant external frame");this.sync({revision:this.version+1,time:this.seconds,nodes:[]})}}class yr extends Te{emissive=new tt(0);constructor(e={}){super(e),e.emissive!==void 0&&this.emissive.set(e.emissive)}state(){return[...super.state(),this.emissive.r,this.emissive.g,this.emissive.b]}copy(e){return super.copy(e),this.emissive.copy(e.emissive),this}clone(){return new yr().copy(this)}}class wr extends Te{specular=new tt(3355443);exponent=30;get shininess(){return this.exponent}set shininess(e){if(!Number.isFinite(Math.fround(e))||e<1)throw new RangeError("Invalid shininess");this.exponent=e}constructor(e={}){super(e),e.specular!==void 0&&this.specular.set(e.specular),e.shininess!==void 0&&(this.shininess=e.shininess)}state(){return[...super.state(),this.shininess,this.specular.r,this.specular.g,this.specular.b]}copy(e){return super.copy(e),this.shininess=e.shininess,this.specular.copy(e.specular),this}clone(){return new wr().copy(this)}}class br extends Te{steps=4;get bands(){return this.steps}set bands(e){if(!Number.isInteger(e)||e<2||e>256)throw new RangeError("Invalid toon bands");this.steps=e}constructor(e={}){super(e),e.bands!==void 0&&(this.bands=e.bands)}state(){return[...super.state(),this.bands]}copy(e){return super.copy(e),this.bands=e.bands,this}clone(){return new br().copy(this)}}class ks extends Te{matcap;constructor(e={}){super(e),this.matcap=e.matcap??null}state(){return[...super.state(),this.matcap,this.matcap?.version]}copy(e){return super.copy(e),this.matcap=e.matcap,this}clone(){return new ks().copy(this)}}class gr extends qn{constructor(e=50,t=1,s=.1,i=2e3){super(),this.fov=e,this.aspect=t,this.near=s,this.far=i,this.updateProjectionMatrix()}fov;aspect;near;far;isPerspectiveCamera=!0;filmGauge=35;checkFilm(){if(!(this.filmGauge>0&&this.aspect>0)||!Number.isFinite(this.filmGauge)||!Number.isFinite(this.aspect))throw new RangeError("Invalid film gauge or aspect")}getFilmWidth(){return this.checkFilm(),this.filmGauge*Math.min(1,this.aspect)}getFilmHeight(){return this.checkFilm(),this.filmGauge/Math.max(1,this.aspect)}getFocalLength(){return .5*this.getFilmHeight()/Math.tan(this.fov*Math.PI/360)}setFocalLength(e){if(!Number.isFinite(e)||e<=0)throw new RangeError("Invalid focal length");const t=Math.atan(.5*this.getFilmHeight()/e)*360/Math.PI;if(!(t>0&&t<180))throw new RangeError("Focal length out of range");this.fov=t,this.updateProjectionMatrix()}getEffectiveFOV(){return Math.atan(Math.tan(this.fov*Math.PI/360)/this.zoom)*360/Math.PI}updateProjectionMatrix(){const{fov:e,aspect:t,near:s,far:i,zoom:n}=this;if(![e,t,s,i,n].every(Number.isFinite)||e<=0||e>=180||t<=0||s<=0||i<=s||n<=0)throw new RangeError("Invalid perspective camera parameters");const a=n/Math.tan(e*Math.PI/360),o=i/(s-i);this.setProjection(new Me().set(a/t,0,0,0,0,a,0,0,0,0,o,s*o,0,0,-1,0))}}class Ks extends Zt{isCubeTexture=!0;constructor(e){if(super(e instanceof Xs?e:new Xs(e)),this.source.images.length!==6)throw new RangeError("Expected six cube faces")}clone(){const e=new Ks(this.source);return this.copyView(e),e}}const Ka=new WeakSet,Vs=new WeakMap,dn=new WeakSet;function Sp(r){if(r.some(e=>dn.has(e)||Vs.has(e)))throw new Error("Cube capture already in progress");for(const e of r)dn.add(e);return()=>{for(const e of r)dn.delete(e)}}function sl(r){return r.probe.position.equals(r.position)&&r.probe.map===r.previous&&r.previous?.version===r.previousVersion&&r.renderer.deviceGeneration===r.generation}function kp(r,e,t){const{renderer:s,scene:i,exclude:n,position:a,previous:o}=r,{reflectionProbes:c,debugView:l,environment:f}=i,u=n?.visible??!1;e.position.copy(a),Ka.add(i);try{return i.reflectionProbes=[],i.debugView="color",o&&f?.source===o.source&&(i.environment=null),n&&(n.visible=!1),s.captureHDR(i,e,t,t)}finally{Ka.delete(i),n&&(n.visible=u),i.reflectionProbes=c,i.debugView=l,i.environment=f}}function zp(r,e){const{width:t,height:s,data:i}=r;if(t!==e||s!==e||!(i instanceof Float32Array)||i.length!==e*e*4||!i.every(Number.isFinite))throw new RangeError("Invalid HDR cube face");const n=e*4,a=new Float32Array(n);for(let o=0;o<Math.floor(e/2);o++){const c=o*n,l=(e-1-o)*n;a.set(i.subarray(c,c+n)),i.copyWithin(c,l,l+n),i.set(a,l)}}class Ep{constructor(e=.1,t=100,s=32){if(this.near=e,this.far=t,this.size=s,!Number.isSafeInteger(s)||s<=0)throw new RangeError("Invalid cube face size");this.views=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(([i,n,a])=>{const o=new gr(90,1,e,t);return o.up.set(0,n?0:-1,n),o.lookAt(i,n,a)})}near;far;size;views;capture;get completedFaces(){return this.capture?.faces.length??0}cancel(){const e=this.capture;e&&(this.capture=void 0,e.faces.length=0,Vs.get(e.probe)===e&&Vs.delete(e.probe))}async update(e,t,s,{facesPerUpdate:i=1,exclude:n}={}){if(!Number.isInteger(i)||i<1||i>6)throw new RangeError("Expected facesPerUpdate from 1 to 6");if(Ka.has(t)||dn.has(s)||Vs.has(s)||this.capture&&Vs.get(this.capture.probe)===this.capture)throw new Error("Cube capture already in progress");s.validate();let a=this.capture;(!a||a.renderer!==e||a.scene!==t||a.probe!==s||a.exclude!==n||!sl(a))&&(this.capture=a={renderer:e,generation:e.deviceGeneration,scene:t,probe:s,position:s.position.clone(),previous:s.map,previousVersion:s.map?.version,exclude:n,faces:[]}),Vs.set(s,a);try{const o=a.faces,c=Math.min(6,o.length+i);for(;o.length<c;){const l=await kp(a,this.views[o.length],this.size);if(this.capture!==a)return!1;if(!sl(a))return this.cancel(),!1;s.validate(),zp(l,this.size),o.push(l)}return o.length<6?!1:(s.map=new Ks(o),this.capture=void 0,!0)}catch(o){if(this.capture!==a)return!1;throw this.cancel(),o}finally{Vs.get(s)===a&&Vs.delete(s)}}}class _n{position;min;max;map;priority;blendDistance;intensity;boxProjection;constructor({position:e,min:t,max:s,map:i=null,priority:n=0,blendDistance:a=0,intensity:o=1,boxProjection:c=!0}){this.position=e.clone(),this.min=t.clone(),this.max=s.clone(),this.map=i,this.priority=n,this.blendDistance=a,this.intensity=o,this.boxProjection=c,this.validate()}validate(){if(this.map!==null&&!(this.map instanceof Ks))throw new TypeError("ReflectionProbe requires a CubeTexture");for(const e of["x","y","z"]){const t=Math.fround(this.min[e]),s=Math.fround(this.max[e]),i=this.position[e];if(!Number.isFinite(Math.fround(s-t))||s-t<2**-126||!(i>=this.min[e]&&i<=this.max[e]))throw new RangeError("Invalid ReflectionProbe bounds or capture position")}if(!Number.isSafeInteger(this.priority)||typeof this.boxProjection!="boolean"||![this.intensity,this.blendDistance].every(e=>e>=0&&Number.isFinite(Math.fround(e))&&(e===0||Math.fround(e)>=2**-126)))throw new RangeError("Invalid ReflectionProbe settings")}weightAt(e){if(this.validate(),!e.toArray().every(Number.isFinite))throw new RangeError("Invalid reflection sample point");if(!this.map)return 0;const t=this.min,s=this.max,i=Math.min(e.x-t.x,e.y-t.y,e.z-t.z,s.x-e.x,s.y-e.y,s.z-e.z);return i<0?0:this.blendDistance?Math.min(1,i/this.blendDistance):1}}class Gt extends He{isBone=!0}let Rp=-2;function rl(r,e=!1){return{position:r.position.clone(),rotation:r.rotation.clone(),quaternion:r.quaternion.clone(),scale:r.scale.clone(),up:r.up.clone(),visible:r.visible,mask:r.layers.mask,pivot:e?r.pivot?.clone()??null:r.pivot,local:r.matrix.clone(),world:r.matrixWorld.clone(),localVersion:r.matrixVersion,worldVersion:r.worldVersion,inverse:r instanceof qn?r.matrixWorldInverse.clone():void 0,shadowDirty:r instanceof Ai&&r.shadow.needsUpdate}}function il(r,e,t=!1){const{rotation:s,quaternion:i}=e;r.position.copy(e.position),r.pivot=t?e.pivot?.clone()??null:e.pivot,r.rotation.set(s.x,s.y,s.z,s.order,!1),r.quaternion.set(i.x,i.y,i.z,i.w,!1),r.scale.copy(e.scale),r.up.copy(e.up),r.visible=e.visible,r.layers.mask=e.mask,r.matrix.copy(e.local),r.matrixWorld.copy(e.world),r.matrixVersion=e.localVersion,r.worldVersion=e.worldVersion,r instanceof qn&&e.inverse&&r.matrixWorldInverse.copy(e.inverse),r instanceof Ai&&(r.shadow.needsUpdate=e.shadowDirty)}function Bp(r){const{color:e,shadow:t}=r,s=[r.intensity,e.r,e.g,e.b,t.mapSize,t.filter,t.angularRadius,t.sourceRadius,t.areaAngle,t.maxFilterRadius,t.pcssSamples,t.contactLength,t.contactSteps,t.bias,t.normalBias,t.near,t.maxDistance,t.cascades,t.splitLambda,t.casterMargin,t.cache];return r instanceof ur&&s.push(r.distance),r instanceof hr&&s.push(r.angle,r.penumbra,r.ies,r.iesRotation),r instanceof dr&&s.push(r.width,r.height,r.samples,r.integration,r.distance),r instanceof Ha&&s.push(r.groundColor.r,r.groundColor.g,r.groundColor.b),s}function Pp(r){const e=[r.version,r.drawRange.start,r.drawRange.count,r.index,r.index?.version,r.morphTargetCount];for(const[t,s]of Object.entries(r.attributes))e.push(t,s,s.version);for(const t of r.groups)e.push(t.start,t.count,t.materialIndex);return e}class Ap{frozen=new Map;checks=[];submitting=!1;constructor(e){const t=Rp--,s=new Set,i=new Set,n=new Set,a=(c,l)=>{const f=l();this.checks.push(()=>{const u=l();if(u.length!==f.length||f.some((h,p)=>h!==u[p]))throw new Error("Probe snapshot "+c+" changed")})},o=c=>{const l=this.frozen.get(c);if(l)return l;const f=c.parent&&o(c.parent),u=rl(c,!0);if(c.getLocalMatrix(u.local),f?u.world.multiplyMatrices(f.world,u.local):u.world.copy(u.local),u.inverse&&!u.inverse.copy(u.world).tryInvert())throw new RangeError("Singular camera in probe snapshot");return u.localVersion=u.worldVersion=t,this.frozen.set(c,u),a("topology",()=>[c.parent,c.topologyVersion,c.usesLocalMatrix]),u};e.traverse(c=>{if(c instanceof ns||c instanceof vt||c instanceof Gt)throw new TypeError("Unsupported probe snapshot node "+c.constructor.name);if(o(c),a("lighting",()=>[c.castShadow,c.receiveShadow]),c instanceof Ai&&a("lighting",()=>Bp(c)),!(c instanceof ve))return;if(c.constructor!==ve||c.hasDeformation||c.directLightMap)throw new TypeError("Unsupported probe snapshot mesh "+c.constructor.name+" "+c.id);const{geometry:l,material:f}=c;if(a("geometry",()=>[c.geometry,c.hasDeformation,c.directLightMap]),a("material",()=>[c.material]),s.has(l)||(s.add(l),a("geometry",()=>Pp(l))),!i.has(f)){if(![Te,Re,St].some(u=>f.constructor===u)||f.vertexExtension||f instanceof Re&&f.extension)throw new TypeError("Unsupported probe snapshot material "+f.id);i.add(f),a("material",()=>[f.version]);for(const u of Object.values(f))u instanceof Zt&&n.add(u)}}),a("environment",()=>[e.environment,e.environmentIntensity,e.environmentRotation,e.backgroundIntensity,e.lightProbeGrid,e.shadowBudgetBytes,e.exposure,JSON.stringify([e.background,e.sky,e.fog])]),e.environment&&n.add(e.environment);for(const c of n)a("texture",()=>[c.allocationKey,c.samplerKey,c.offset.x,c.offset.y,c.repeat.x,c.repeat.y,c.center.x,c.center.y,c.rotation,c.channel,c.uvTransformMode,c.preserveAlphaCoverage])}validate(){for(const e of this.checks)e()}submit(e){if(this.submitting)throw new Error("Probe snapshot submission already in progress");this.validate();const t=[];this.submitting=!0;try{for(const[s,i]of this.frozen)t.push([s,rl(s)]),il(s,i,!0);return e()}finally{for(const[s,i]of t)il(s,i);this.submitting=!1}}}function gu(r){if(!Object.getOwnPropertyDescriptor(r,"map")?.writable)throw new TypeError("Expected writable reflection probe map")}function Ip(r,e){r.validate(),gu(r);const t=r.map,s=new _n(r);return{probe:r,camera:e,staged:s,previous:t,revision:t?.version}}function nl(r){if(r.renderer.deviceGeneration!==r.generation)throw new Error("Probe capture device changed");for(const{probe:e,staged:t,previous:s,revision:i}of r.slots)if(e.validate(),!e.position.equals(t.position)||e.map!==s||s?.version!==i)throw new Error("Reflection probe changed during capture")}class b0{constructor(e=.1,t=100,s=32,i=64*1024*1024){if(this.near=e,this.far=t,this.size=s,this.maxStagingBytes=i,!(e>0&&t>e&&Number.isFinite(t))||!Number.isSafeInteger(s)||s<=0||!Number.isSafeInteger(i)||i<0)throw new RangeError("Invalid probe capture projection, face size or staging budget")}near;far;size;maxStagingBytes;batch;count=0;total=0;published=0;get active(){return!!this.batch}get version(){return this.published}get completedFaces(){return this.count}get totalFaces(){return this.total}get stagingBytes(){return this.batch?this.count*this.size*this.size*16:0}begin(e,t,s,{exclude:i}={}){if(this.batch)throw new Error("Probe capture already in progress");const n=[...s];if(!n.length||new Set(n).size!==n.length||n.some(f=>!(f instanceof _n)))throw new TypeError("Expected distinct reflection probes");if(n.length*6*this.size*this.size*16>this.maxStagingBytes)throw new RangeError("Probe capture exceeds staging budget");const a=n.map(f=>Ip(f,new Ep(this.near,this.far,this.size))),o=new Ap(t),c=e.deviceGeneration,l=Sp(n);this.batch={renderer:e,generation:c,scene:t,snapshot:o,exclude:i,slots:a,stepping:!1,release:l},this.count=0,this.total=n.length*6}async step(e=1){const t=this.batch;if(!t)throw new Error("No active probe capture");if(t.stepping)throw new Error("Probe step already in progress");if(!Number.isInteger(e)||e<1||e>6)throw new RangeError("Expected facesPerStep from 1 to 6");t.stepping=!0;const{slots:s,snapshot:i,renderer:n,scene:a,exclude:o}=t;try{const c=Math.min(this.total,this.count+e);for(nl(t);this.count<c;){const{camera:l,staged:f}=s[this.count%s.length],u=await i.submit(()=>l.update(n,a,f,{exclude:o}));if(this.batch!==t)return!1;nl(t);const h=Math.floor(this.count/s.length)+1;if(u?h!==6:l.completedFaces!==h)throw new Error("Interrupted cube capture");this.count++}if(i.validate(),this.count!==this.total)return!1;for(const{probe:l}of s)gu(l);for(const{probe:l,staged:f}of s)l.map=f.map;return this.published++,this.batch=void 0,t.release(),!0}catch(c){if(this.batch!==t)return!1;throw this.cancel(),c}finally{t.stepping=!1}}cancel(){const e=this.batch;if(this.batch=void 0,this.count=this.total=0,!!e){e.release();for(const{camera:t,staged:s,previous:i}of e.slots)t.cancel(),s.map!==i&&s.map?.dispose()}}dispose(){this.cancel()}}class $s extends He{deferredDecals=[];isScene=!0;environment=null;lightProbeGrid=null;reflectionProbes=[];environmentRotation=0;environmentIntensity=1;backgroundIntensity=1;exposure=1;shadowBudgetBytes=128*1024*1024;debugView="color";background=null;sky=null;fog=null}const Za=["x","y","z"],vi=64;class xr{constructor(e,t=1,s=1e3){this.near=t,this.far=s,this.color=mu(e),Ti(this)}near;far;color;clone(){return new xr(this.color,this.near,this.far)}}class fs{constructor(e,t=.01,s=0,i=.1){this.density=t,this.height=s,this.falloff=i,this.color=mu(e),Ti(this)}density;height;falloff;volume=null;color;bounds=null;scattering=0;localScattering=0;clone(){const e=new fs(this.color,this.density,this.height,this.falloff);return e.volume=this.volume&&{...this.volume},e.bounds=this.bounds?.clone()??null,e.scattering=this.scattering,e.localScattering=this.localScattering,e}}function ot(r){return Number.isFinite(r)&&Number.isFinite(Math.fround(r))&&(r===0||Math.fround(r)!==0)}function mu(r){if(!(r instanceof tt)&&!ot(r))throw new RangeError("Invalid fog color");return new tt(r)}function Ti(r){const{r:e,g:t,b:s}=r.color;if(!ot(e)||!ot(t)||!ot(s))throw new RangeError("Invalid fog color");if(r instanceof xr){const{near:i,far:n}=r;if(!ot(i)||!ot(n)||i<0||Math.fround(n)-Math.fround(i)<2**-126)throw new RangeError("Invalid linear fog range")}else if(r instanceof fs){const{density:i,height:n,falloff:a,scattering:o}=r;if(r.bounds!==null){const{min:l,max:f}=r.bounds;for(const u of Za)if(!ot(l[u])||!ot(f[u])||Math.fround(f[u])-Math.fround(l[u])<2**-126)throw new RangeError("Invalid fog bounds")}if(!ot(o)||o<0||o>1)throw new RangeError("Fog scattering must be in [0, 1]");const c=r.localScattering;if(!ot(c)||c<0||c>1||c>0&&Math.fround(c)<2**-126)throw new RangeError("Local fog scattering must be zero or a normal float in (0, 1]");if(!ot(i)||i<0||!ot(n)||!ot(a)||a<0)throw new RangeError("Invalid exponential height fog parameters")}else throw new TypeError("Unknown fog type")}function Vo(r,e,t=0,s=t){if(!ot(e)||e<0||!ot(t)||!ot(s))throw new RangeError("Invalid fog segment");if(r===null)return 1;if(Ti(r),r instanceof fs&&r.bounds&&r.density&&e)throw new RangeError("Bounded fog requires world endpoints. Use fogSegmentTransmittance");return vu(r,e,t,s)}function x0(r,e,t){for(const o of Za)if(!ot(e[o])||!ot(t[o]))throw new RangeError("Invalid fog segment");const s=e.distanceTo(t);if(!ot(s))throw new RangeError("Invalid fog segment");if(r===null)return 1;Ti(r);let i=0,n=1;if(r instanceof fs&&r.bounds){const{min:o,max:c}=r.bounds;for(const l of Za){const f=e[l],u=t[l]-f;if(u===0){if(f<o[l]||f>c[l])return 1;continue}const h=(o[l]-f)/u,p=(c[l]-f)/u;if(i=Math.max(i,Math.min(h,p)),n=Math.min(n,Math.max(h,p)),n<=i)return 1}}const a=t.y-e.y;return vu(r,s*(n-i),e.y+a*i,e.y+a*n)}function vu(r,e,t,s){if(r instanceof xr)return Math.min(1,Math.max(0,(r.far-e)/(r.far-r.near)));const{density:i,height:n,falloff:a}=r;if(!i||!e)return 1;if(!a)return Math.exp(-i*e);const o=a*Math.abs(s-t),c=o===0?1:-Math.expm1(-o)/o,l=Math.log(i*e*c)-a*(Math.min(t,s)-n);return Math.exp(-Math.exp(l))}function Tp(r,e){if(e.length<8)throw new RangeError("Fog uniforms require eight floats");r!==null&&Ti(r);const t=r instanceof fs&&r.density?r.bounds:null;if(t&&e.length<16)throw new RangeError("Bounded fog uniforms require sixteen floats");if(e.fill(0,0,e.length<16?8:16),r===null||r instanceof fs&&!r.density)return e;if(e[0]=r.color.r,e[1]=r.color.g,e[2]=r.color.b,r instanceof xr)e[3]=1,e[4]=r.near,e[5]=r.far;else if(e[3]=r.localScattering>0?-r.localScattering:2,e[4]=r.density,e[5]=r.height,e[6]=r.falloff,e[7]=r.scattering,t){const{min:s,max:i}=t;e.set([s.x,s.y,s.z,1,i.x,i.y,i.z],8)}return e}class bs extends He{isGroup=!0}class M0 extends wt{constructor(e=1,t=1,s=1){if(super(),![e,t,s].every(u=>Number.isFinite(u)&&u>0))throw new RangeError("Box dimensions must be positive and finite");const i=e/2,n=t/2,a=s/2,o=[[i,-n,a,i,-n,-a,i,n,-a,i,n,a],[-i,-n,-a,-i,-n,a,-i,n,a,-i,n,-a],[-i,n,a,i,n,a,i,n,-a,-i,n,-a],[-i,-n,-a,i,-n,-a,i,-n,a,-i,-n,a],[-i,-n,a,i,-n,a,i,n,a,-i,n,a],[i,-n,-a,-i,-n,-a,-i,n,-a,i,n,-a]],c=[],l=[],f=[];for(let u=0;u<6;u++){const h=[0,0,0];h[u>>1]=u%2?-1:1;for(let d=0;d<4;d++)c.push(...h);l.push(0,0,1,0,1,1,0,1);const p=u*4;f.push(p,p+1,p+2,p,p+2,p+3),this.addGroup(u*6,6,u)}this.setAttribute("position",new De(o.flat(),3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2)),this.setIndex(f)}}const Ms=2*Math.PI;function Li(r,e,t=1){if(!Number.isInteger(r)||!Number.isInteger(e)||r<3||e<t||6*r*e>4294967295)throw new RangeError("Invalid geometry segments")}function mr(r){return Math.fround(r)>0&&Number.isFinite(Math.fround(r))}function Nr(r,e,t){if(!Number.isFinite(e)||!(t>0&&t<=Ms))throw new RangeError("Invalid geometry arc");const s=[];e%=Ms;for(let i=0;i<=r;i++){const n=e+t*(i/r);s.push(i===r&&t===Ms?s[0]:{cos:Math.cos(n),sin:Math.sin(n)})}return s}class Lp extends wt{constructor(e=1,t=1,s=1,i=32,n=1,a=!1,o=0,c=Ms){if(super(),![e,t].every(v=>v===0||mr(v))||!(e||t)||!mr(s/2))throw new RangeError("Invalid cylinder dimensions");Li(i,n);const l=Nr(i,o,c),f=[],u=[],h=[],p=[],d=t-e,m=Math.hypot(s,d);for(let v=0;v<=n;v++){const y=v/n,w=(1-y)*e+y*t;for(let x=0;x<=i;x++){const{sin:b,cos:S}=l[x];if(f.push(w*b,(.5-y)*s,w*S),u.push(b*s/m,d/m,S*s/m),h.push(x/i,1-y),v===n||x===i)continue;const M=v*l.length+x,k=M+l.length;(v>0||e>0)&&p.push(M,k,M+1),(v+1<n||t>0)&&p.push(k,k+1,M+1)}}this.addGroup(0,p.length,0);const g=(v,y,w)=>{if(!v)return;const x=p.length,b=f.length/3,S=y*s/2;f.push(0,S,0),u.push(0,y,0),h.push(.5,.5);for(const{sin:M,cos:k}of l)f.push(v*M,S,v*k),u.push(0,y,0),h.push(.5+.5*k,.5+.5*y*M);for(let M=b+1;M<=b+i;M++)y>0?p.push(b,M,M+1):p.push(b,M+1,M);this.addGroup(x,p.length-x,w)};a||(g(e,1,1),g(t,-1,2)),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2)),this.setIndex(p)}}class S0 extends Lp{constructor(e=1,t=1,s=32,i=1,n=!1,a=0,o=Ms){super(0,e,t,s,i,n,a,o)}}class k0{position;sourceFaces;bounds=new wt;constructor(e,t=1){if(!(t>=0&&t<=180))throw new RangeError("Invalid edge angle in degrees");const s=Math.cos(Mp.degToRad(t)),i=e.validate().getAttribute("position"),n=e.index?.array,a=[],o=new Map,c=v=>{const y=n?n[v]:v,w=Math.fround(i.getX(y)),x=Math.fround(i.getY(y)),b=Math.fround(i.getZ(y));if(!Number.isFinite(w+x+b))throw new RangeError("Non-finite edge position");const S=w+","+x+","+b;let M=o.get(S);return M===void 0&&(M=a.length,o.set(S,M),a.push(new fe(w,x,b))),M},l=new Map,f=(v,y,w,x)=>{const b=v<y?v+","+y:y+","+v,S=l.get(b);S?(S.faces.push(w),S.normal.dot(x)<=s+4*Number.EPSILON&&(S.crease=!0)):l.set(b,{a:v,b:y,normal:x,faces:[w],crease:!1})},{start:u,count:h}=e.drawRange,p=h===1/0?n?.length??i.count:u+h,d=new fe;for(let v=u;v<p;v+=3){const y=c(v),w=c(v+1),x=c(v+2),b=new fe().subVectors(a[w],a[y]).cross(d.subVectors(a[x],a[y]));b.lengthSq()&&(b.normalize(),f(y,w,v/3,b),f(w,x,v/3,b),f(x,y,v/3,b))}const m=[],g=[];for(const v of l.values()){if(v.faces.length===2&&!v.crease)continue;const y=a[v.a],w=a[v.b];m.push(y.x,y.y,y.z,w.x,w.y,w.z),g.push(v.faces)}this.position=new De(m,3),this.sourceFaces=g,this.bounds.setAttribute("position",this.position),this.bounds.computeBoundingSphere()}get segmentCount(){return this.position.count/2}getAttribute(e){return e==="position"?this.position:void 0}get boundingBox(){return this.bounds.boundingBox}get boundingSphere(){return this.bounds.boundingSphere}}const al=(r,e)=>r.x===e.x&&r.y===e.y,It=(r,e,t)=>(e.x-r.x)*(t.y-r.y)-(e.y-r.y)*(t.x-r.x),Cr=(r,e,t)=>(e.x-r.x)*(e.x-t.x)<=0&&(e.y-r.y)*(e.y-t.y)<=0;function yu(r,e,t,s){const i=It(r,e,t),n=It(r,e,s),a=It(t,s,r),o=It(t,s,e);return i===0&&Cr(r,t,e)||n===0&&Cr(r,s,e)||a===0&&Cr(t,r,s)||o===0&&Cr(t,e,s)||i*n<0&&a*o<0}function Pn(r,e){let t=!1;for(let s=0,i=e.length-1;s<e.length;i=s++){const n=e[i],a=e[s];n.y>r.y!=a.y>r.y&&It(n,a,r)>0==a.y>n.y&&(t=!t)}return t}function ol(r,e){const t=[];for(const[i,{x:n,y:a}]of r.entries()){const o={x:Math.fround(n),y:Math.fround(a),contour:e,point:i};if(!Number.isFinite(o.x)||!Number.isFinite(o.y))throw new RangeError("Invalid extrusion point");(!t.length||!al(t.at(-1),o))&&t.push(o)}t.length&&al(t[0],t.at(-1))&&t.pop();for(let i=t.length-1;i>=0&&t.length>=3;i--){const n=t[(i+t.length-1)%t.length],a=t[i],o=t[(i+1)%t.length];if(It(n,a,o)===0){if(!Cr(n,a,o))throw new RangeError("Reversed extrusion edge");t.splice(i,1)}}const s=t.reduce((i,n,a)=>i+It(t[0],n,t[(a+1)%t.length]),0);if(!s)throw new RangeError("Empty extrusion contour");return s<0!=e>0&&t.reverse(),t}const Up=r=>r.map((e,t)=>[e,r[(t+1)%r.length]]);function Cp(r,e,t){const s=e[0];let i=-1,n=1/0;for(let a=0;a<r.length;a++){const o=r[a];if(o.x<s.x)continue;const c=Math.hypot(o.x-s.x,o.y-s.y);if(c>=n)continue;const l=r[(a+r.length-1)%r.length],f=r[(a+1)%r.length],u=It(l,o,s),h=It(o,f,s);(It(l,o,f)>0?Math.min(u,h)<=0:Math.max(u,h)<=0)||t.some(([p,d])=>{if(p===s||d===s||p===o||d===o){const m=p===s||p===o?d:p;return It(s,o,m)===0&&Cr(s,m,o)}return yu(s,o,p,d)})||(i=a,n=c)}if(i<0)throw new RangeError("No valid extrusion bridge");return t.push([r[i],s]),[...r.slice(0,i+1),...e,s,...r.slice(i)]}function Dp(r){const e=[];let t=0,s=0;for(;r.length>2;){const i=r.length,n=r[(t+i-1)%i],a=r[t],o=r[(t+1)%i];if(It(n,a,o)>0&&!r.some(c=>c!==n&&c!==a&&c!==o&&It(n,a,c)>=0&&It(a,o,c)>=0&&It(o,n,c)>=0))e.push(n,a,o),r.splice(t,1),t%=i-1,s=0;else if(t=(t+1)%i,++s===i)throw new RangeError("Degenerate extrusion triangulation")}return e}function wu(r,e){const t=ol(r,0),s=e.map((o,c)=>{const l=ol(o,c+1),f=l.reduce((u,h,p)=>h.x>l[u].x||h.x===l[u].x&&h.y<l[u].y?p:u,0);return[...l.slice(f),...l.slice(0,f)]}).sort((o,c)=>c[0].x-o[0].x||o[0].y-c[0].y),i=[t,...s],n=i.flatMap(Up);for(let o=0;o<n.length;o++){const[c,l]=n[o];for(let f=0;f<o;f++){const[u,h]=n[f];if(c!==h&&l!==u&&yu(c,l,u,h))throw new RangeError("Intersecting extrusion contours")}}for(const o of s)if(!Pn(o[0],t)||s.some(c=>o!==c&&Pn(o[0],c)))throw new RangeError("Extrusion holes must be inside the outline and not nested");let a=t.slice();for(const o of s)a=Cp(a,o,n);return{rings:i,faces:Dp(a)}}function Gp(r,e){const{tangents:t,normals:s,binormals:i}=r.computeFrenetFrames(e),n=t.map((a,o)=>({origin:r.getPointAt(o/e).clone(),tangent:a,x:i[o].clone().multiplyScalar(-1),y:s[o]}));if(n[0].origin.distanceTo(n[e].origin)<=r.getLength()*1e-7)throw new RangeError("Extrusion requires an open path");return n}class z0 extends wt{sources;getVertexSource(e){if(!Number.isInteger(e)||e<0||e>=this.sources.length/3)throw new RangeError("Invalid extrusion vertex");const t=3*e;return{contour:this.sources[t],point:this.sources[t+1],step:this.sources[t+2]}}constructor(e,{depth:t,holes:s=[],extrudePath:i,steps:n=i?32:1}={}){if(super(),i&&t!==void 0)throw new RangeError("Choose either extrusion depth or path");const a=Math.fround(t===void 0?1:t);if(!(a>0&&Number.isFinite(a)))throw new RangeError("Invalid extrusion depth");const{rings:o,faces:c}=wu(e,s),l=o.reduce((z,R)=>z+R.length,0),f=l*(2+2*(n+1));if(!Number.isSafeInteger(n)||n<1||f*3>4294967295||c.length*2+6*l*n>4294967295)throw new RangeError("Invalid extrusion steps");const u=i&&Gp(i,n),h=this.sources=new Uint32Array(f*3),p=[],d=[],m=[],g=[],v=new fe,y=new fe;function w(z,R,B,P,L){const C=u?.[R];C?(v.copy(C.origin).addScaledVector(C.x,z.x).addScaledVector(C.y,z.y),y.copy(C.x).multiplyScalar(B).addScaledVector(C.y,P).addScaledVector(C.tangent,L)):(v.set(z.x,z.y,a*R/n),y.set(B,P,L));const j=p.length;h[j]=z.contour,h[j+1]=z.point,h[j+2]=R,p.push(Math.fround(v.x),Math.fround(v.y),Math.fround(v.z)),d.push(y.x,y.y,y.z)}let x=1/0,b=-1/0,S=1/0,M=-1/0;for(const z of o[0])x=Math.min(x,z.x),S=Math.min(S,z.y),b=Math.max(b,z.x),M=Math.max(M,z.y);const k=new Map;for(const z of o)for(const R of z){k.set(R,p.length/3),w(R,0,0,0,-1),w(R,n,0,0,1);const B=(R.x-x)/(b-x),P=(R.y-S)/(M-S);m.push(B,P,B,P)}for(let z=0;z<c.length;z+=3){const R=k.get(c[z]),B=k.get(c[z+1]),P=k.get(c[z+2]);g.push(R,P,B,R+1,B+1,P+1)}const E=g.length;for(const z of o){const R=z.map((L,C)=>{const j=z[(C+1)%z.length];return Math.hypot(j.x-L.x,j.y-L.y)}),B=R.reduce((L,C)=>L+C,0);let P=0;for(let L=0;L<z.length;L++){const C=z[L],j=z[(L+1)%z.length],I=(j.y-C.y)/R[L],G=(C.x-j.x)/R[L],$=P/B;P+=R[L];const _=P/B;let K=p.length/3,re=K+1;w(C,0,I,G,0),w(j,0,I,G,0),m.push($,0,_,0);for(let X=1;X<=n;X++){const J=p.length/3;w(j,X,I,G,0),w(C,X,I,G,0),m.push(_,X/n,$,X/n),g.push(K,re,J,K,J,J+1),K=J+1,re=J}}}if(u||n>1){const z=new fe,R=new fe,B=new fe;for(let P=0;P<g.length;P+=3){z.fromArray(p,3*g[P]),R.fromArray(p,3*g[P+1]),B.fromArray(p,3*g[P+2]);const L=R.sub(z).cross(B.sub(z));for(let C=0;C<3;C++){const j=L.dot(y.fromArray(d,3*g[P+C]));if(!(j>0&&Number.isFinite(j)))throw new RangeError("Collapsed or folded extrusion triangle")}}}this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(m,2)),this.setIndex(g),this.addGroup(0,E,0),this.addGroup(E,g.length-E,1)}}function bu(r,e){return r<e?r+":"+e:e+":"+r}function cl(r,e,t){const s=bu(e,t),i=r.get(s);i?(i.count++,i.balance+=i.a===e?1:-1):r.set(s,{a:e,b:t,count:1,balance:1})}function Op(r,e){const{x:t,y:s,z:i}=r.normal,n=r.constant;if(!Number.isFinite(n))throw new RangeError("Invalid plane constant");if(!e)return new Hc().setComponents(t,s,i,n);const a=e.elements;if(!a.every(Number.isFinite)||a[3]||a[7]||a[11]||a[15]!==1||!e.determinant())throw new RangeError("Section requires an invertible affine transform");return new Hc().setComponents(a[0]*t+a[1]*s+a[2]*i,a[4]*t+a[5]*s+a[6]*i,a[8]*t+a[9]*s+a[10]*i,a[12]*t+a[13]*s+a[14]*i+n)}function Fp(r,e,t,s){const i=new Map,n=r[e[0].a],a=(Math.abs(t.x)<.9?new fe(1,0,0):new fe(0,1,0)).cross(t).normalize(),o=new fe().crossVectors(t,a),c=({x:v,y})=>v+","+y,l=new Map,f=[];for(const{a:v,b:y,count:w}of e){if(w!==1||i.has(v))return null;i.set(v,y)}for(const v of i.keys()){const y=[];let w=v;do{const x=i.get(w);if(x===void 0)return null;i.delete(w);const b=r[w].clone().sub(n),S={x:Math.fround(b.dot(a)),y:Math.fround(b.dot(o))};if(y.length===0||c(y.at(-1))!==c(S))if(l.has(c(S))){if(x!==v||!y.length||c(S)!==c(y[0]))return null}else l.set(c(S),r[w]),y.push(S);w=x}while(w!==v);f.push(y)}const u=f.map(v=>f.filter(y=>y!==v&&Pn(v[0],y)).length),h=[],p=[],d=[];let m=0;for(const[v,y]of f.entries()){if(u[v]%2)continue;const w=f.filter((b,S)=>u[S]===u[v]+1&&Pn(b[0],y)),{faces:x}=wu(y,w);for(let b=0;b<x.length;b+=3){const S=[];for(const z of x.slice(b,b+3)){const R=l.get(c(z));h.push(R.x,R.y,R.z),p.push(t.x,t.y,t.z),d.push(z.x,z.y),S.push(s?R.clone().applyMatrix4(s):R)}const[M,k,E]=S;m+=k.clone().sub(M).cross(E.clone().sub(M)).length()/2}}return{cap:new wt().setAttribute("position",new De(h,3)).setAttribute("normal",new De(p,3)).setAttribute("uv",new De(d,2)),area:m}}function E0(r,e,t){if(r.validate(),r.morphTargetCount||r.attributes.skinIndex||r.attributes.skinWeight)throw new TypeError("Section requires static geometry");const s=Op(e,t),i=r.attributes.position,n=Object.entries(r.attributes).filter(([z])=>z!=="position").map(([z,R])=>({name:z,source:R,values:[]})),a=[],o=new Map,c=new Map,l=new Map,f=new Map,u=new Map,h=[],p=[],d=new wt,{start:m,count:g}=r.drawRange,v=Math.min(m+g,r.index?.count??i.count),y=[];function w(z){const R=r.index?.array[z]??z,B=u.get(R);if(B)return B;const P=new fe(i.getX(R),i.getY(R),i.getZ(R));if(![P.x,P.y,P.z].every($=>Number.isFinite(Math.fround($))))throw new RangeError("Invalid section position");const L=s.distanceToPoint(P);if(!Number.isFinite(L))throw new RangeError("Invalid section distance");const C=Math.abs(L)<=16*Number.EPSILON*(P.length()+Math.abs(s.constant)),j=P.x+","+P.y+","+P.z;let I=o.get(j);I===void 0&&(I=a.length,o.set(j,I),a.push(P));const G={id:I,p:P,d:C?0:L,a:R,b:R,t:0};return u.set(R,G),G}function x(z,R){const B=bu(z.id,R.id),P=z.d/(z.d-R.d);let L=c.get(B);return L===void 0&&(L=a.length,c.set(B,L),a.push(z.p.clone().addScaledVector(R.p.clone().sub(z.p),P))),{id:L,p:a[L],d:0,a:z.a,b:R.a,t:P}}function b({p:z,a:R,b:B,t:P}){h.push(z.x,z.y,z.z);for(const{source:L,values:C}of n)for(let j=0;j<L.itemSize;j++){const I=L.getComponent(R,j);C.push(I+(L.getComponent(B,j)-I)*P)}}let S=!1;for(let z=m;z<v;z+=3){y.push(h.length/3);const R=[w(z),w(z+1),w(z+2)];if(new Set(R.map(P=>P.id)).size!==3)continue;const B=[];for(let P=0;P<3;P++){const L=R[P],C=R[(P+1)%3];cl(l,L.id,C.id),L.d<0&&(S=!0),L.d<=0&&B.push(L),(L.d<0&&C.d>0||L.d>0&&C.d<0)&&B.push(x(L,C))}if(!(B.length<3)){for(let P=0;P<B.length;P++){const L=B[P],C=B[(P+1)%B.length];!L.d&&!C.d&&cl(f,L.id,C.id)}for(let P=1;P+1<B.length;P++)b(B[0]),b(B[P]),b(B[P+1]),p.push(z/3)}}if(!S||!p.length)return{surface:null,cap:null,area:0,status:"empty",segments:new Float32Array,sourceFaces:new Uint32Array};y.push(h.length/3),d.setAttribute("position",new De(h,3));for(const{name:z,source:R,values:B}of n)d.setAttribute(z,new De(B,R.itemSize));for(const z of r.groups){const R=Math.max(m,z.start),B=Math.min(v,z.start+z.count);if(R>=B)continue;const P=y[(R-m)/3],L=y[(B-m)/3];L>P&&d.addGroup(P,L-P,z.materialIndex)}const M=[...f.values()].filter(z=>z.balance),k=new Float32Array(M.length*6);for(const[z,{a:R,b:B}]of M.entries())k.set(a[R].toArray(),z*6),k.set(a[B].toArray(),z*6+3);const E={surface:d,sourceFaces:new Uint32Array(p),segments:k,cap:null,area:0};if(!M.length)return{...E,status:"uncut"};for(const z of l.values())if(z.count!==2||z.balance)return{...E,status:"open"};try{const z=Fp(a,M,s.normal,t);if(z)return{...E,...z,status:"capped"}}catch(z){if(!(z instanceof RangeError))throw z}return{...E,status:"ambiguous"}}function Ki(r){if(!Number.isSafeInteger(r)||r<1||r>=4294967295)throw new RangeError("Invalid curve divisions")}class R0{arcLengthDivisions=200;lengths;getPointAt(e,t=new fe){return this.getPoint(this.getUtoTmapping(e),t)}getPoints(e=5){return Ki(e),Array.from({length:e+1},(t,s)=>this.getPoint(s/e))}getSpacedPoints(e=5){return Ki(e),Array.from({length:e+1},(t,s)=>this.getPointAt(s/e))}getLengths(e=this.arcLengthDivisions){if(Ki(e),this.lengths?.length===e+1)return this.lengths;const t=[0],s=this.getPoint(0).clone(),i=new fe;for(let n=1;n<=e;n++){const a=this.getPoint(n/e,i),o=t[n-1]+s.distanceTo(a);if(!Number.isFinite(o))throw new RangeError("Non-finite curve length");t.push(o),s.copy(a)}return this.lengths=t,t}getLength(){const e=this.getLengths();return e[e.length-1]}updateArcLengths(){this.lengths=void 0,this.getLengths()}getUtoTmapping(e,t){const s=this.getLengths(),i=s.length-1,n=s[i],a=t??e*n;if(!Number.isFinite(a))throw new RangeError("Invalid curve distance");if(a<=0)return 0;if(a>=n)return 1;let o=0,c=i;for(;c-o>1;){const l=Math.floor((o+c)/2);s[l]<=a?o=l:c=l}return(o+(a-s[o])/(s[c]-s[o]))/i}getTangent(e,t=new fe){const s=this.getPoint(Math.max(0,e-1e-4));return t.subVectors(this.getPoint(Math.min(1,e+1e-4)),s).normalize()}getTangentAt(e,t=new fe){const s=this.getTangent(this.getUtoTmapping(e),t);return s.lengthSq()?s:t.subVectors(this.getPointAt(e+1e-4),this.getPointAt(e-1e-4)).normalize()}computeFrenetFrames(e,t=!1){Ki(e);const s=this.getLength();if(!s)throw new RangeError("Zero-length curve cannot define tube frames");const i=Array.from({length:e+1},(f,u)=>this.getTangentAt(u/e).clone().normalize());if(t){if(e<3||this.getPoint(0).distanceTo(this.getPoint(1))>s*1e-7)throw new RangeError("Closed curve requires at least three segments and coincident endpoints");i[0].add(i[e]).normalize(),i[e].copy(i[0])}if(i.some(f=>!Number.isFinite(f.lengthSq())||!f.lengthSq()))throw new RangeError("Invalid curve tangent");const n=i[0],a=Math.abs(n.x)<.9?new fe(1,0,0):new fe(0,1,0),o=[new fe().crossVectors(n,a).normalize()],c=new Xt;for(let f=1;f<=e;f++){const u=i[f],h=i[f-1],p=o[f-1].clone();a.crossVectors(h,u);const d=a.length();d>1e-12&&(c.setFromAxisAngle(a.normalize(),Math.atan2(d,h.dot(u))),p.applyQuaternion(c)),o.push(p.addScaledVector(u,-p.dot(u)).normalize())}if(t){const f=o[e],u=Math.atan2(n.dot(a.crossVectors(f,o[0])),f.dot(o[0]));for(let h=1;h<e;h++)o[h].applyQuaternion(c.setFromAxisAngle(i[h],u*h/e));f.copy(o[0])}const l=i.map((f,u)=>new fe().crossVectors(f,o[u]).normalize());return{tangents:i,normals:o,binormals:l}}}class B0 extends wt{constructor(e=[{x:0,y:-.5},{x:.5,y:0},{x:0,y:.5}],t=12,s=0,i=Ms){super();const n=[],a=[0],o=[];for(const{x:m,y:g}of e){const v=new Mi(Math.fround(m),Math.fround(g));if(m<0||!Number.isFinite(v.x)||!Number.isFinite(v.y))throw new RangeError("Invalid lathe profile");const y=n[n.length-1];if(y){if(y.equals(v))continue;const w=new Mi(v.y-y.y,y.x-v.x);a.push(a[a.length-1]+w.length()),o.push(w.normalize())}n.push(v)}const c=n.length-1;if(c<1||!n.some(m=>m.x>0))throw new RangeError("Empty lathe surface");Li(t,c);const l=Nr(t,s,i),f=n[0].equals(n[c]),u=[],h=[],p=[],d=[];for(let m=0;m<=c;m++){const g=n[m],v=o[m-1]??(f?o[c-1]:void 0),y=o[m]??(f?o[0]:void 0),w=v&&y?v.clone().add(y).normalize():v??y;if(!w.lengthSq())throw new RangeError("Reversed lathe profile segment");for(let x=0;x<=t;x++){const{cos:b,sin:S}=l[x];if(u.push(g.x*S,g.y,g.x*b),h.push(w.x*S,w.y,w.x*b),p.push(x/t,a[m]/a[c]),m===c||x===t)continue;const M=m*l.length+x,k=M+l.length;g.x>0&&d.push(M,M+1,k),n[m+1].x>0&&d.push(k,M+1,k+1)}}this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(p,2)),this.setIndex(d)}}class P0 extends wt{tangents;normals;binormals;constructor(e,t=64,s=1,i=8,n=!1){if(super(),Li(i,t,n?3:1),!mr(s))throw new RangeError("Invalid tube radius");const a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=Nr(i,0,Ms),c=[],l=[],f=[],u=[],h=new fe,p=new fe;for(let d=0;d<=t;d++){const m=d/t,g=e.getPointAt(n&&d===t?0:m),v=Math.max(Math.abs(g.x),Math.abs(g.y),Math.abs(g.z))+s;if(!Number.isFinite(Math.fround(v)))throw new RangeError("Tube exceeds Float32 coordinate range");for(let y=0;y<=i;y++){const{cos:w,sin:x}=o[y];if(h.copy(this.normals[d]).multiplyScalar(w).addScaledVector(this.binormals[d],x),p.copy(g).addScaledVector(h,s),c.push(p.x,p.y,p.z),l.push(h.x,h.y,h.z),f.push(m,y/i),d===t||y===i)continue;const b=d*o.length+y,S=b+o.length;u.push(b,b+1,S,S,b+1,S+1)}}this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(f,2)),this.setIndex(u)}}class A0 extends wt{constructor(e=.5,t=1,s=32,i=1,n=0,a=Ms){if(super(),!(e===0||mr(e))||!mr(t)||Math.fround(e)>=Math.fround(t))throw new RangeError("Invalid ring radii");Li(s,i);const o=Nr(s,n,a),c=[],l=[],f=[],u=[];for(let h=0;h<=i;h++){const p=h/i,d=(1-p)*e+p*t;for(let m=0;m<=s;m++){const{cos:g,sin:v}=o[m],y=d*g,w=d*v;if(c.push(y,w,0),l.push(0,0,1),f.push(.5+.5*y/t,.5+.5*w/t),h===i||m===s)continue;const x=h*o.length+m,b=x+o.length;d>0&&u.push(x,b,x+1),u.push(b,b+1,x+1)}}this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(f,2)),this.setIndex(u)}}class I0 extends wt{constructor(e=1,t=.4,s=12,i=48,n=Ms,a=0,o=Ms){if(super(),!mr(t)||!mr(e+t)||Math.fround(t)>=Math.fround(e))throw new RangeError("Invalid torus radii");Li(i,s,3);const c=Nr(i,0,n),l=Nr(s,a,o),f=[],u=[],h=[],p=[];for(let d=0;d<=s;d++){const{cos:m,sin:g}=l[d],v=e+t*m;for(let y=0;y<=i;y++){const w=c[y];if(f.push(v*w.cos,v*w.sin,t*g),u.push(m*w.cos,m*w.sin,g),h.push(y/i,d/s),d===s||y===i)continue;const x=d*c.length+y,b=x+c.length;p.push(x,x+1,b,b,x+1,b+1)}}this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2)),this.setIndex(p)}}class Hr{constructor(e,t,s,i=[]){if(this.name=e,this.duration=t,!Number.isFinite(t)||t<0||!s.length||s.some(n=>n.times[n.times.length-1]>t))throw new RangeError("动画时长必须非负且覆盖所有轨道");if(i.some(n=>!n.name||!Number.isFinite(n.time)||n.time<0||n.time>t))throw new RangeError("动画标记无效");this.tracks=[...s],this.markers=i.map(n=>({...n})).sort((n,a)=>n.time-a.time)}name;duration;tracks;markers}class Ui{constructor(e,t,s,i,n,a=!1){if(this.name=e,this.size=i,this.interpolation=n,this.quaternion=a,this.times=Float64Array.from(t),this.values=Float64Array.from(s),!["STEP","LINEAR","CUBICSPLINE"].includes(n))throw new RangeError("未知插值方式");const o=n==="CUBICSPLINE";if(!Number.isSafeInteger(i)||i<=0||!t.length||t.length*i*(o?3:1)!==s.length||!this.values.every(Number.isFinite))throw new RangeError("关键帧数量或数值无效");if(!this.times.every((c,l,f)=>Number.isFinite(c)&&c>=0&&(!l||c>f[l-1])))throw new RangeError("关键帧时间必须非负且严格递增");if(a)for(let c=o?i:0;c<s.length;c+=o?3*i:i){const l=Math.hypot(s[c],s[c+1],s[c+2],s[c+3]);if(!l||!Number.isFinite(l))throw new RangeError("四元数无效");if(!o)for(let f=c;f<c+i;f++)this.values[f]/=l}}name;size;interpolation;quaternion;times;values;sample(e,t=new Float64Array(this.size),s){if(!Number.isFinite(e)||t.length<this.size)throw new RangeError("采样参数无效");const{times:i,values:n,size:a,interpolation:o}=this;let c=s?.index??0;if(i[c]>e||i[c+1]<=e){let u=i.length;for(c=0;c+1<u;){const h=c+u>>>1;i[h]<=e?c=h:u=h}}s&&(s.index=c);const l=o==="CUBICSPLINE",f=(l?3*c+1:c)*a;if(o==="STEP"||c===i.length-1||e<=i[c])for(let u=0;u<a;u++)t[u]=n[f+u];else{const u=i[c+1]-i[c],h=(e-i[c])/u,p=f+(l?3:1)*a;if(l){const d=1-h,m=h*h*(3-2*h);for(let g=0;g<a;g++)t[g]=(1-m)*n[f+g]+m*n[p+g]+u*h*d*(d*n[f+a+g]-h*n[p-a+g])}else{let d=1-h,m=h;if(this.quaternion){let g=0;for(let v=0;v<4;v++)g+=n[f+v]*n[p+v];if(Math.abs(g)<.999999){const v=Math.acos(Math.abs(g));d=Math.sin(d*v)/Math.sin(v),m=Math.sin(m*v)/Math.sin(v)}g<0&&(m=-m)}for(let g=0;g<a;g++)t[g]=d*n[f+g]+m*n[p+g]}}if(this.quaternion){const u=Math.hypot(t[0],t[1],t[2],t[3]);if(!u||!Number.isFinite(u))throw new RangeError("四元数插值退化");for(let h=0;h<4;h++)t[h]/=u}return t}}class Vr extends Ui{constructor(e,t,s,i="LINEAR",n=3){super(e,t,s,n,i)}}class Ci extends Ui{constructor(e,t,s,i="LINEAR"){super(e,t,s,1,i)}}class Es extends Ui{constructor(e,t,s,i="LINEAR"){super(e,t,s,4,i,!0)}}class xu extends Ui{constructor(e,t,s,i="LINEAR"){super(e,t,s,3,i)}}class Hn extends Ui{constructor(e,t,s){super(e,t,Array.from(s,Number),1,"STEP")}}function ll(r){const e=Math.hypot(r[0],r[1],r[2],r[3]);if(!e)throw new RangeError("四元数混合退化");for(let t=0;t<4;t++)r[t]/=e}function va(r,e){return r[0]*e[0]+r[1]*e[1]+r[2]*e[2]+r[3]*e[3]}function jp(r,e,t,s){const i=new Xt(t[0],t[1],t[2],t[3]).invert().multiply(new Xt(e[0],e[1],e[2],e[3])).normalize(),n=Math.hypot(i.x,i.y,i.z);if(!n)return;const a=s*Math.atan2(n,Math.abs(i.w)),o=(i.w<0?-1:1)*Math.sin(a)/n;i.set(i.x*o,i.y*o,i.z*o,Math.cos(a));const c=new Xt(r[0],r[1],r[2],r[3]).multiply(i).normalize();r.set([c.x,c.y,c.z,c.w])}class Np{constructor(e,t,s){this.layer=e,this.mask=t,this.value=new Float64Array(s)}layer;mask;inputs=[];value;mix(e,t){const s=this.value,i=this.layer?this.layer.enabled?this.layer.weight*this.mask:0:1;if(!i){s.set(e);return}const n=this.inputs[0].binding.track,a=n instanceof Es,o=n instanceof Hn,c=t==="scale"||t.startsWith("scale.");let l=1,f=0;for(const m of this.inputs){const g=m.weight=m.action.getEffectiveWeight();if(m.action.blendMode==="additive"){if(o)throw new Error("离散轨道不支持叠加");continue}g>l&&(f*=l/g,l=g),f+=g/l}const u=l>1?0:Math.max(0,1-f);let h=0,p;s.fill(0);for(const{action:m,binding:g,weight:v}of this.inputs){if(!v||m.blendMode==="additive")continue;const y=g.buffer;if(o)v>h&&(s[0]=y[0]),h=Math.max(v,h);else{const w=a&&va(p??=y,y)<0?-1:1,x=v/l/Math.max(1,f);for(let b=0;b<s.length;b++)s[b]+=y[b]*x*w}}if(o){(u>h||i<.5)&&(s[0]=e[0]);return}const d=a&&p&&va(p,e)<0?-1:1;for(let m=0;m<s.length;m++)s[m]+=e[m]*u*d;if(a&&ll(s),i<1){const m=(1-i)*(a&&va(s,e)<0?-1:1);for(let g=0;g<s.length;g++)s[g]=s[g]*i+e[g]*m;a&&ll(s)}for(const{action:m,binding:g,weight:v}of this.inputs){if(m.blendMode!=="additive")continue;const y=v*i,w=g.referenceAt(m.referenceTime);if(a)jp(s,g.buffer,w,y);else for(let x=0;x<s.length;x++)if(c){if(w[x]===0)throw new RangeError("叠加缩放的参考尺度不能为零");s[x]*=1+y*(g.buffer[x]/w[x]-1)}else s[x]+=y*(g.buffer[x]-w[x])}for(let m=0;m<s.length;m++)if(!Number.isFinite(s[m]))throw new RangeError("动画混合结果超出范围")}}class Vp{constructor(e){this.target=e}target;poses=[];add(e,t){if(this.target.initial.length!==t.track.size)throw new Error("动画轨道写入冲突");const{layer:s}=e;let i=this.poses.find(n=>n.layer===s);if(!i)i=new Np(s,t.maskWeight,t.track.size),this.poses.push(i);else if(i.mask!==t.maskWeight||i.inputs.some(n=>n.action===e))throw new Error("动画轨道写入冲突");t.target=this.target,i.inputs.push({action:e,binding:t,weight:0})}mix(){let e=this.target.initial;for(const t of this.poses)t.mix(e,this.target.key),e=t.value}get value(){return this.poses[this.poses.length-1].value}}class qp{groups=new Map;bind(e){const t=new Map,s=new Map;for(const[n,a]of e){if(a.muted)continue;let o=s.get(n.layer);o||s.set(n.layer,o=[]),o.push(n)}const i=[...s].sort(([n],[a])=>(n?.order??-1/0)-(a?.order??-1/0));for(const[,n]of i)for(const a of n){const o=e.get(a);for(const c of o.bindings){if(!c.maskWeight)continue;const{owner:l,key:f}=c.target;let u=t.get(l);u||t.set(l,u=new Map);let h=u.get(f);if(!h){for(const d of u.keys())if(f.startsWith(d+".")||d.startsWith(f+"."))throw new Error("动画轨道分量冲突");const p=this.groups.get(l)?.get(f);h=new Vp(p?.target??c.target),u.set(f,h)}h.add(a,c)}}for(const[n,a]of this.groups)for(const[o,c]of a)if(!t.get(n)?.has(o)){const{target:l}=c;l.restore?l.restore():l.write(l.initial)}this.groups=t}apply(){for(const e of this.groups.values())for(const t of e.values())t.mix();for(const e of this.groups.values())for(const t of e.values())t.target.write(t.value)}}function Ja(r,e,t){if(!e)return r;if(e.startsWith("/")){let n=r;for(const a of e.slice(1).split("/")){if(!a)throw new Error("动画节点路径无效 "+e);const o=n.children.filter(c=>c.name===a);if(o.length>1)throw new Error("动画节点重名，请指定稳定标识 "+e);if(!o.length)return;n=o[0]}return n}const s=/^nodes\[(\d+)\]$/.exec(e);if(s)return t[Number(s[1])];let i;return r.traverse(n=>{if(!(e.startsWith("#")?"#"+n.id!==e:n.name!==e)){if(i)throw new Error("动画节点重名，请指定稳定标识 "+e);i=n}}),i}function fl(r,e){let t=r;for(;t&&t!==e;)t=t.parent;return t===e}const ul=new WeakMap;function Wp(r,e,t,s){if(!r.mask)return 1;let i=ul.get(r);i||ul.set(r,i=new WeakMap);let n=i.get(e);const a=tu();if(!n||n.revision!==a||n.nodes!==t){const o=new Map;for(const c of r.mask){const l=Ja(e,c.path,t);if(!l)throw new Error("动画遮罩节点不存在 "+c.path);const f=c.weight??1;c.recursive?l.traverse(u=>o.set(u,f)):o.set(l,f)}i.set(e,n={revision:a,nodes:t,weights:o})}return n.weights.get(s)??0}function ya(r,e){const t=r[e];if(typeof t=="number")return{owner:r,key:e,initial:[t],write:s=>{r[e]=s[0]}}}function hl(r,e,t,s){return s==="x"||s==="y"?{owner:r,key:e+"."+s,initial:[t[s]],write:i=>{t[s]=i[0]}}:{owner:r,key:e,initial:[t.x,t.y],write:i=>{t.set(i[0],i[1])}}}const dl=new WeakSet;function $p(r,e,t){if(t instanceof Hn)return e!=="visible"?void 0:{owner:r,key:e,initial:[+r.visible],write:d=>{r.visible=!!d[0]}};if(t instanceof Es){if(e!=="quaternion")return;const d=r.quaternion;return{owner:r,key:"rotation",initial:[d.x,d.y,d.z,d.w],write:m=>{d.set(m[0],m[1],m[2],m[3])}}}const s=/^morphTargetInfluences(?:\[(\d+)\])?$/.exec(e);if(s&&r instanceof ve){const d=r.morphTargetInfluences;if(!d.length)return;const m="morphTargetInfluences";if(s[1]!==void 0){const g=Number(s[1]);return g>=d.length?void 0:{owner:d,key:m+"."+g,initial:[d[g]],write:v=>{d[g]=v[0]}}}return{owner:d,key:m,initial:[...d],write:g=>{for(let v=0;v<t.size;v++)d[v]=g[v]}}}const i=/^pivot(?:\.([xyz]))?$/.exec(e);if(i){const d=i[1],m=d?[r.pivot?.[d]??0]:r.pivot?.toArray()??[0,0,0],g=v=>{r.pivot||(r.pivot=new fe,dl.add(r.pivot)),d?r.pivot[d]=v[0]:r.pivot.fromArray(v)};return{owner:r,key:e,initial:m,write:g,restore(){g(m);const v=r.pivot;v&&dl.has(v)&&v.x===0&&v.y===0&&v.z===0&&(r.pivot=null)}}}const n=/^(position|rotation|scale)(?:\.([xyz]))?$/.exec(e);if(n){const d=r[n[1]],m=n[2];return m?{owner:r,key:e,initial:[d[m]],write:g=>{d[m]=g[0]}}:{owner:r,key:e,initial:[d.x,d.y,d.z],write:g=>{d.set(g[0],g[1],g[2])}}}if(e==="fov"&&r instanceof gr||e==="zoom"&&r instanceof qn){const d=r;return{owner:r,key:e,initial:[d[e]],write:m=>{if(m[0]<=0||!Number.isFinite(m[0])||e==="fov"&&m[0]>=180)throw new RangeError("相机动画参数无效");d[e]=m[0],d.updateProjectionMatrix()}}}if(e==="intensity")return ya(r,e);const a=/^material(?:\[(\d+)\])?\.(.+)$/.exec(e);if(!a||!(r instanceof ve))return;const o=Number(a[1]??0);if(o>=r.materialCount)return;const c=r.getMaterialAt(o),l=c,f=a[2];if(/^(opacity|alphaTest|roughness|metalness|emissiveIntensity|uvRotation)$/.test(f))return ya(l,f);const u=/^(uvOffset|uvTiling|uvCenter)(?:\.([xy]))?$/.exec(f);if(u)return hl(c,u[1],c[u[1]],u[2]);const h=/^(map|[a-zA-Z]+Map)\.(offset|repeat|center|rotation)(?:\.([xy]))?$/.exec(f);if(h){const d=l[h[1]];return d instanceof Zt?h[2]==="rotation"?h[3]?void 0:{owner:d,key:"rotation",initial:[d.rotation],write:m=>{d.rotation=m[0]}}:hl(d,h[2],d[h[2]],h[3]):void 0}if(f==="color"||f==="emissive"){const d=l[f];return d instanceof tt?{owner:c,key:f,initial:[d.r,d.g,d.b],write:m=>{d.setRGB(m[0],m[1],m[2])}}:void 0}const p=/^(extension\.)?uniforms\.([a-zA-Z_]\w*)\.value$/.exec(f);if(p){const m=(p[1]?l.extension:l)?.uniforms;if(m&&Object.hasOwn(m,p[2])){const g=m[p[2]];if(g.type==="f32")return ya(g,"value")}}}class pl{constructor(e,t,s){this.root=e,this.track=t,this.nodes=s;const i=t.name.indexOf(".");this.prefix=t.name.slice(0,i);const n=i<0?void 0:Ja(e,this.prefix,s);if(!n)throw new Error("动画节点不存在 "+t.name);this.node=n,this.path=t.name.slice(i+1),this.isTransform=/^(position|rotation|scale|pivot|quaternion)(?:\.|$)/.test(this.path),this.buffer=new Float64Array(t.size),this.target=this.resolve()}root;track;nodes;target;node;prefix;revision=-1;layer;maskWeight=1;path;isTransform;buffer;cursor={index:0};resolve(e=this.node){const t=$p(e,this.path,this.track);if(!t||t.initial.length!==this.track.size)throw new Error("无法绑定动画轨道 "+this.track.name);return t}prepare(e){let t=this.node,s=this.maskWeight;const i=tu();if(e!==this.layer||i!==this.revision){if(i!==this.revision&&(this.revision>=0&&this.prefix.startsWith("/")||!fl(t,this.root))&&(t=Ja(this.root,this.prefix,this.nodes)),!t||!fl(t,this.root))throw new Error("动画节点已脱离根对象 "+this.track.name);s=e?Wp(e,this.root,this.nodes,t):1,e&&(!e.morph&&this.path.startsWith("morphTargetInfluences")||!e.material&&this.path.startsWith("material"))&&(s=0)}else if(this.isTransform||!s)return!1;const n=this.path.startsWith("morphTargetInfluences")&&t instanceof ve?t:void 0;if(s&&n&&n.morphTargetInfluences.length!==n.geometry.morphTargetCount)throw new Error("形变权重数量与目标不符 "+this.track.name);let a=this.target;if(t!==this.node||s&&(!this.maskWeight||this.path.startsWith("material")||n&&n.morphTargetInfluences!==a.owner)){const c=this.resolve(t);(t!==this.node||!this.maskWeight||c.owner!==a.owner)&&(a=c)}const o=t!==this.node||e!==this.layer||s!==this.maskWeight||a!==this.target;return this.node=t,this.maskWeight=s,this.layer=e,this.revision=i,this.target=a,o}sample(e){this.track.sample(e,this.buffer,this.cursor)}referenceTime;reference;referenceAt(e){return(!this.reference||e!==this.referenceTime)&&(this.reference=this.track.sample(e),this.referenceTime=e),this.reference}}function qs(r,e){const{x:t,z:s}=e.translation,i=Math.cos(r.yaw),n=Math.sin(r.yaw);return{translation:new fe(r.translation.x+i*t+n*s,0,r.translation.z+i*s-n*t),yaw:r.yaw+e.yaw}}function pn(r){return qs({translation:new fe,yaw:-r.yaw},{translation:r.translation.clone().multiplyScalar(-1),yaw:0})}function _p(r,e){if(!Number.isSafeInteger(e))throw new RangeError("根运动跨越循环过多");e<0&&(r=pn(r));let t=Ts.identity();for(let s=Math.abs(e);s;s=Math.floor(s/2))s%2&&(t=qs(t,r)),r=qs(r,r);return t}function Qa(r){return Math.hypot(r[1],r[3])<1e-12?0:2*Math.atan2(r[1],r[3])}function Hp(r,e,t){const s=Ts.identity();for(const{target:i,track:n}of r)if(i.owner===e)switch(i.key){case"position":s.translation.fromArray(n.sample(t)).y=0;break;case"position.x":s.translation.x=n.sample(t)[0];break;case"position.z":s.translation.z=n.sample(t)[0];break;case"rotation.y":s.yaw=n.sample(t)[0];break;case"rotation":{const a=n.sample(t);s.yaw=n instanceof Es?Qa(a):a[1]}}return s}class Ts{constructor(e){this.node=e}node;pending=Ts.identity();step=Ts.identity();total=0;largest=1;static identity(){return{translation:new fe,yaw:0}}clear(){this.pending=Ts.identity()}consume(){const e=this.pending;return this.clear(),e}sample(e,t,s,i){if(!Number.isFinite(s)||!Number.isFinite(i))throw new RangeError("根运动区间必须为有限秒数");const n=e.limit;return n!==1/0&&(s=Math.max(0,Math.min(n,s)),i=Math.max(0,Math.min(n,i))),this.interval(e,t,s,i)}interval(e,t,s,i){const n=e.clip.duration;if(s===i||!n)return Ts.identity();const a=Math.floor(s/n),o=Math.floor(i/n);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(o))throw new RangeError("根运动跨越循环过多");const c=f=>Hp(t,this.node,f);let l;if(e.reflected(1))l=qs(pn(c(e.localTime(s))),c(e.localTime(i)));else{const f=c(s-a*n),u=c(i-o*n);if(l=pn(f),o!==a){const h=qs(c(n),pn(c(0)));l=qs(l,_p(h,o-a))}l=qs(l,u)}if(l.yaw=Math.atan2(Math.sin(l.yaw),Math.cos(l.yaw)),![l.translation.x,l.translation.z,l.yaw].every(Number.isFinite))throw new RangeError("根运动区间计算溢出");return l}strip(e){const{target:t,buffer:s,track:i}=e;if(t.owner===this.node)switch(t.key){case"position":s[0]=e.referenceAt(0)[0],s[2]=e.referenceAt(0)[2];break;case"position.x":case"position.z":case"rotation.y":s[0]=e.referenceAt(0)[0];break;case"rotation":if(i instanceof Es){const n=(Qa(e.referenceAt(0))-Qa(s))/2,a=Math.cos(n),o=Math.sin(n),[c,l,f,u]=s;s.set([a*c+o*f,a*l+o*u,a*f-o*c,a*u-o*l])}else s[1]=e.referenceAt(0)[1]}}begin(){this.largest=1,this.total=this.step.yaw=0,this.step.translation.setScalar(0)}add(e,t,s,i,n){if(!n||!t.some(({target:o})=>o.owner===this.node&&["position","position.x","position.z","rotation","rotation.y"].includes(o.key)))return;if(n>this.largest){const o=this.largest/n;this.total*=o,this.step.translation.multiplyScalar(o),this.step.yaw*=o,this.largest=n}if(n/=this.largest,this.total+=n,s===i||!e.clip.duration)return;const a=this.interval(e,t,s,i);this.step.translation.addScaledVector(a.translation,n),this.step.yaw+=a.yaw*n}commit(){if(!this.total)return;const e=1/Math.max(1,this.total);this.step.translation.multiplyScalar(e),this.step.yaw*=e,this.pending=qs(this.pending,this.step)}}const gl="once",Yp="repeat",Xp="pingpong";class Kp{constructor(e,t){this.clip=e,this.mixer=t}clip;mixer;paused=!1;time=0;timeScale=1;clampWhenFinished=!1;weight=1;blendMode="normal";referenceTime=0;currentLayer;get layer(){return this.currentLayer}setLayer(e){return this.mixer.defer(()=>this.setLayer(e))?this:(this.currentLayer=e,this)}transition;mode=Yp;repetitions=1/0;setLoop(e,t=1/0){if(e!==gl&&t!==1/0&&(!Number.isSafeInteger(t)||t<1))throw new RangeError("重复次数无效");return this.mixer.defer(()=>this.setLoop(e,t))?this:(this.mode=e,this.repetitions=e===gl?1:t,this.mixer.refreshLoop(this),this)}setEffectiveWeight(e){if(!Number.isFinite(e)||e<0)throw new RangeError("动画权重无效");return this.mixer.defer(()=>this.setEffectiveWeight(e))?this:(this.weight=e,this.transition=void 0,this)}setAdditive(e=0){if(!Number.isFinite(e)||e<0||e>this.clip.duration)throw new RangeError("叠加参考时间无效");return this.mixer.defer(()=>this.setAdditive(e))?this:(this.referenceTime=e,this.blendMode="additive",this)}factor(e=this.mixer.time){const t=this.transition;return t?e>=t.end?t.to:e<=t.start?t.from:t.from+(t.to-t.from)*(e-t.start)/(t.end-t.start):1}getEffectiveWeight(e=this.mixer.time){if(!Number.isFinite(this.weight)||this.weight<0)throw new RangeError("动画权重无效");return this.factor(e)*this.weight}get fadeEnd(){return this.transition?.to===0?this.transition.end:1/0}fade(e,t,s){if(!Number.isFinite(e)||e<0)throw new RangeError("淡化时长无效");if(this.mixer.defer(()=>this.fade(e,t,s)))return this;const i=this.mixer.time;return this.transition={start:i,end:i+e,from:t,to:s},this.mixer.refresh(this),this}fadeIn(e){return this.fade(e,0,1)}fadeOut(e){return this.fade(e,this.factor(),0)}crossFadeTo(e,t){if(e===this||e.mixer!==this.mixer)throw new Error("交叉过渡要求同一混合器的两个动作");return this.mixer.defer(()=>this.crossFadeTo(e,t))?this:(e.fade(t,e.transition?e.factor():0,1).play(),this.fadeOut(t))}crossFadeFrom(e,t){return e.crossFadeTo(this,t),this}get limit(){return this.clip.duration?this.clip.duration*this.repetitions:0}play(){return this.mixer.activate(this),this}stop(){return this.mixer.deactivate(this),this}reset(){return this.mixer.defer(()=>this.reset())?this:(this.time=0,this.transition=void 0,this.paused=!1,this.mixer.rewindIfActive(this),this)}reflected(e){return this.mode===Xp&&e%2!==0}localTime(e){const t=this.clip.duration;if(!t)return 0;if(e>=this.limit)return this.reflected(this.repetitions-1)?0:t;const s=Math.floor(e/t),i=e-s*t;return this.reflected(s)?t-i:i}}function Zp(r,e,t,s,i,n){const{duration:a,markers:o}=r.clip;if(!o.length||!a||t===s)return;const c=s>t,l=e.segments[e.segments.length-1],f=Math.max(Math.abs(l.time*l.speed),Math.abs(l.cursor)),u=m=>{const g=2*Number.EPSILON*Math.max(f,Math.abs(m));return m===0?0:m+(c?g:-g)};t=u(t),s=u(s);const h=c?Math.floor(t/a):Math.ceil(s/a)-1,p=Math.floor(Math.max(t,s)/a);if(!Number.isSafeInteger(h)||!Number.isSafeInteger(p))throw new RangeError("标记跨越循环过多，请使用 seek 定位");const d=new Set;for(let m=0;m<=p-h;m++){const g=c?h+m:p-m;if(g*a>=e.upper||g*a<e.lower)continue;const v=r.reflected(g),y=c!==v?1:-1;for(let w=0;w<o.length;w++){const x=o[y>0?w:o.length-1-w],b=v?a-x.time:x.time,S=b===a?(g+1)*a:g*a+b;if(c?S<=t||S>s:S<s||S>=t)continue;const M=S+":"+x.name;d.has(M)||(d.add(M),n.push({elapsed:i(S),event:{type:"marker",marker:x,action:r,direction:y}}))}}}function wa(r,e,t){if(!Number.isFinite(t))throw new RangeError("动画速度无效");const s=r.segments;if(!r.resume&&s[s.length-1].speed===t)return;for(;s.length&&s[s.length-1].time>=e;)s.pop();const i=s[s.length-1];(!i||i.speed!==t||i.cursor+(e-i.time)*t!==r.cursor)&&s.push({time:e,cursor:r.cursor,speed:t}),r.resume=!1}function Jp(r,e){let t=0,s=r.length;for(;t+1<s;){const n=t+s>>>1;r[n].time<=e?t=n:s=n}const i=r[t];return i.cursor+(e-i.time)*i.speed}function Zi(r,e,t){r.cursor=Math.max(r.lower,Math.min(r.upper,t)),e.time=r.cursor===e.clip.duration&&r.origin===e.clip.duration?r.origin:e.localTime(r.cursor)}class Qp{constructor(e,t=[]){this.root=e,this.nodes=t}root;nodes;actions=new Map;active=new Map;properties=new qp;motion;poseLOD;listeners=new Map;dispatching=!1;flushing=!1;pending=[];dirty=!1;correction=0;historyVersion=0;time=0;timeScale=1;invalidateHistory(){this.historyVersion++,eu(this.root)}setPoseLOD(e){return this.defer(()=>this.setPoseLOD(e))||this.poseLOD===e?this:(e?.attach(this),this.poseLOD?.attach(void 0),this.poseLOD=e,this.invalidateHistory(),(!e||e.stride)&&this.evaluate(!0),this)}checkPoseError(e){if(this.dispatching)throw new Error("请在动画更新后检查姿态误差");return this.poseLOD?.reject(e)?(this.invalidateHistory(),this.evaluate(!0),!0):!1}setRootMotion(e){if(this.defer(()=>this.setRootMotion(e)))return this;if(e){let t=e;for(;t&&t!==this.root;)t=t.parent;if(!t)throw new Error("根运动节点必须属于混合器的对象树")}return this.motion=e&&new Ts(e),this.invalidateHistory(),this.evaluate(),this}consumeRootMotion(){return this.motion?.consume()??Ts.identity()}sampleRootMotion(e,t,s){if(!this.motion)throw new Error("未设置根运动节点");if(this.actions.get(e.clip)!==e)throw new Error("动作未绑定到此混合器");if(e.layer||e.blendMode!=="normal")throw new Error("仅支持普通基础动作");const i=e.clip.tracks.map(n=>new pl(this.root,n,this.nodes));return this.motion.sample(e,i,t,s)}addEventListener(e,t){this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t)}removeEventListener(e,t){this.listeners.get(e)?.delete(t)}clipAction(e){let t=this.actions.get(e);return t||(t=new Kp(e,this),this.actions.set(e,t)),t}defer(e){return this.dispatching?(this.pending.push(e),!0):!1}activate(e){if(this.dispatching){this.pending.push(()=>this.activate(e));return}if(this.active.has(e))return;if(this.actions.get(e.clip)!==e)throw new Error("动作未绑定到此混合器");if(!Number.isFinite(e.timeScale))throw new RangeError("动画速度无效");if(!Number.isFinite(e.time)||e.time<0)throw new RangeError("时间必须为非负秒数");const t=e.clip.tracks.map(l=>new pl(this.root,l,this.nodes)),{time:s,clip:i,limit:n}=e,a=this.time;this.active.size||(this.time=s);const o=s===i.duration&&e.timeScale*this.timeScale<0,c={bindings:t,origin:s,cursor:s,finished:!1,muted:!1,resume:!1,segments:[{time:this.time,cursor:s,speed:e.paused?0:e.timeScale}],lower:n===1/0?-1/0:o?i.duration-n:0,upper:n===1/0?1/0:o?i.duration:n};Zi(c,e,s),this.active.set(e,c),this.dirty=!0;try{this.evaluate()}catch(l){throw this.active.delete(e),this.time=a,this.dirty=!0,this.evaluate(),l}}refreshLoop(e){const t=this.active.get(e);if(!t)return;const{clip:s,limit:i}=e,n=t.origin===s.duration&&e.timeScale*this.timeScale<0;t.lower=i===1/0?-1/0:n?s.duration-i:0,t.upper=i===1/0?1/0:n?s.duration:i,t.finished=!1,t.resume=!0,Zi(t,e,t.cursor),this.evaluate()}refresh(e){this.active.has(e)&&!this.dispatching&&this.evaluate()}rewindIfActive(e){const t=this.active.get(e);t&&(this.active.size===1&&(this.time=this.correction=0),t.segments=[{time:this.time,cursor:0,speed:e.timeScale}],t.resume=!1,t.origin=t.cursor=0,t.lower=e.limit===1/0?-1/0:0,t.upper=e.limit,t.finished=!1,this.motion?.clear(),this.invalidateHistory(),this.evaluate())}deactivate(e){if(this.dispatching){this.pending.push(()=>this.deactivate(e));return}this.active.delete(e)&&(e.reset(),this.active.size||(this.time=this.correction=0),this.dirty=!0,this.evaluate())}evaluate(e=!1,t=!1){const s=this.poseLOD;t&&s?.consumeChange()&&(this.invalidateHistory(),e=!0);const i=s?.stride===0&&this.active.size>0,n=s?.timing&&!i,a=n?performance.now():0;for(const[c,l]of this.active){const f=this.time>=c.fadeEnd;if(l.muted!==f&&(f&&!l.resume&&wa(l,c.fadeEnd,0),l.muted=f,this.dirty=!0),!(f||i))for(const u of l.bindings)u.prepare(c.layer)&&(this.dirty=!0),u.maskWeight&&(s?s.sample(u,c.time,c.clip.duration,c.timeScale*this.timeScale,e):u.sample(c.time),this.motion&&!c.layer&&c.blendMode==="normal"&&this.motion.strip(u))}if(i)return;const o=n?performance.now():0;this.dirty&&(this.properties.bind(this.active),this.dirty=!1),this.properties.apply(),n&&s.recordTiming(a,o,performance.now())}seek(e){if(!Number.isFinite(e)||e<0)throw new RangeError("时间必须为非负秒数");if(this.dispatching)return this.pending.push(()=>this.seek(e)),this;for(const[t,s]of this.active){!s.resume&&!s.finished&&wa(s,this.time,t.paused||s.muted?0:t.timeScale);const i=Jp(s.segments,Math.min(e,t.fadeEnd));if(!Number.isFinite(i))throw new RangeError("动画速度无效");s.finished=!1,Zi(s,t,i),s.resume=!0}return this.correction=0,this.time=e,this.motion?.clear(),this.invalidateHistory(),this.evaluate(!0),this}advance(e,t,s,i){if(t.finished||!s)return;const n=Math.min(this.time,e.fadeEnd),a=Math.min(this.time+s,e.fadeEnd);if(n===a)return;const o=e.paused?0:e.timeScale;if(wa(t,n,o),o===0)return;const c=t.segments[t.segments.length-1],l=t.cursor,f=c.cursor+(a-c.time)*o;if(!Number.isFinite(f))throw new RangeError("动画速度无效");if(f===l)return;const u=Math.sign(f-l),h=Math.max(t.lower,Math.min(f,t.upper)),p=u>0?f>=t.upper:f<=t.lower,d=g=>Math.abs(n-this.time)+Math.abs((g-l)/o);this.listeners.get("marker")?.size&&Zp(e,t,l,h,d,i);const m=e.clip.duration;if(m){const v=(u>0?Math.floor(h/m)-Math.floor(l/m):Math.ceil(h/m)-Math.ceil(l/m))-(p&&l!==h?u:0);if(v){const y=u>0?Math.floor(l/m):Math.ceil(l/m);i.push({elapsed:d((y+v)*m),event:{type:"loop",action:e,loopDelta:v}})}}Zi(t,e,h),p&&(t.finished=!0,(l!==h||!m)&&i.push({elapsed:d(h),event:{type:"finished",action:e,direction:u}}),e.clampWhenFinished||(this.active.delete(e),e.reset(),this.dirty=!0))}update(e){if(!Number.isFinite(e)||e<0)throw new RangeError("时间步长无效");if(this.dispatching)throw new Error("动画更新不可重入");if(this.pending.length){this.flushing=!0;try{for(const a of this.pending)a()}finally{this.flushing=!1,this.pending.length=0}}if(!this.active.size)return this;const t=e*this.timeScale;if(!Number.isFinite(t))throw new RangeError("动画速度无效");const s=t===0?0:t-this.correction,i=this.time+s;if(!Number.isFinite(i))throw new RangeError("动画时间溢出");const n=[];this.motion?.begin();for(const[a,o]of this.active)if(this.motion&&!a.layer&&a.blendMode==="normal"){const c=o.cursor,l=a.getEffectiveWeight(i);if(l&&this.poseLOD?.stride===0)for(const f of o.bindings)f.isTransform&&f.prepare(void 0)&&(this.dirty=!0);this.advance(a,o,s,n),this.motion.add(a,o.bindings,c,o.cursor,l)}else this.advance(a,o,s,n);t!==0&&(this.correction=i-this.time-s),this.time=i,this.evaluate(!1,!0),this.motion?.commit(),this.dispatching=!0;try{n.length>1&&n.sort((a,o)=>a.elapsed-o.elapsed);for(const{event:a}of n){const o=this.listeners.get(a.type);if(o)for(const c of[...o])c(a)}}finally{this.dispatching=!1}return this}stopAllAction(){if(this.dispatching)return this.pending.push(()=>this.stopAllAction()),this;this.flushing||(this.pending.length=0);const e=[...this.active.keys()];this.active.clear(),this.motion?.clear();for(const t of e)t.reset();return this.time=this.correction=0,this.properties.bind(this.active),this.dirty=!1,this}uncacheRoot(e){if(e===this.root){if(this.dispatching){this.pending.push(()=>this.uncacheRoot(e));return}this.stopAllAction(),this.motion=void 0,this.poseLOD?.attach(void 0),this.poseLOD=void 0,this.actions.clear(),this.pending.length=0}}}function ba(r){if(!(r instanceof Hr)||r.duration<=0)throw new Error("控制器需要正时长动画片段");return r}function eg(r,e){if(r instanceof Hr)return ba(r),(c,l)=>c(r,l);if(r.type==="1d"){const c=e(r.parameter),l=r.samples.map(({at:f,clip:u})=>({at:f,clip:ba(u)})).sort((f,u)=>f.at-u.at);if(l.length<2||l.some(({at:f},u)=>!Number.isFinite(f)||u>0&&(l[u-1].at===f||!Number.isFinite(f-l[u-1].at))))throw new Error("一维混合树需要至少两个不同的有限采样点");return(f,u)=>{let h=1;const p=c();for(;h<l.length-1&&p>l[h].at;)h++;const d=l[h-1].at,m=l[h].at,g=Math.max(0,Math.min(1,(p-d)/(m-d)));for(let v=0;v<l.length;v++)f(l[v].clip,u*(v===h?g:v===h-1?1-g:0))}}if(r.type!=="2d"||!r.triangles.length||r.parameters.length!==2||r.parameters[0]===r.parameters[1])throw new Error("二维混合树需要两个参数和三角形");const t=e(r.parameters[0]),s=e(r.parameters[1]),i=r.samples.map(({at:c,clip:l},f)=>{const[u,h]=c;if(c.length!==2||!Number.isFinite(u)||!Number.isFinite(h))throw new Error("二维混合树坐标无效");return{x:u,y:h,clip:ba(l),index:f}}),n=r.triangles.map(c=>{if(c.length!==3||!c.every(Number.isSafeInteger))throw new Error("二维混合树三角形索引无效");const[l,f,u]=c,h=i[l],p=i[f],d=i[u];if(!h||!p||!d)throw new Error("二维混合树三角形索引越界");const m=p.x-h.x,g=p.y-h.y,v=d.x-h.x,y=d.y-h.y,w=m*y-g*v;if(!Number.isFinite(w)||!w)throw new Error("二维混合树三角形退化");return{a:h,b:p,c:d,bx:m,by:g,cx:v,cy:y,det:w}}),a=n.flatMap(({a:c,b:l,c:f})=>[[c,l],[l,f],[f,c]]),o=new Float64Array(i.length);return(c,l)=>{const f=t(),u=s();o.fill(0);let h=!1;for(const{a:p,b:d,c:m,bx:g,by:v,cx:y,cy:w,det:x}of n){const b=f-p.x,S=u-p.y,M=(b*w-S*y)/x,k=(S*g-b*v)/x;if(M>=0&&k>=0&&M+k<=1){o[p.index]=1-(M+k),o[d.index]=M,o[m.index]=k,h=!0;break}}if(!h){let p=1/0;for(const[d,m]of a){const g=m.x-d.x,v=m.y-d.y,y=Math.max(0,Math.min(1,((f-d.x)*g+(u-d.y)*v)/(g*g+v*v))),w=Math.hypot(f-d.x-y*g,u-d.y-y*v);w<p&&(p=w,o.fill(0),o[d.index]=1-y,o[m.index]=y)}if(!Number.isFinite(p))throw new RangeError("二维混合树投影超出范围")}for(const p of i)c(p.clip,l*o[p.index])}}function tg(r){const e=new Set,t=new Set;function s(i){if(!t.has(i)){if(e.has(i))throw new Error("动画图包含零时长环 "+i);e.add(i);for(const n of r.get(i)??[])!n.duration&&!n.exitTime&&s(n.to);e.delete(i),t.add(i)}}for(const i of r.keys())s(i)}function sg(r,e,t){if(r==="trigger")return t.has(e.parameter);const s=e.value;switch(e.op){case"<":return r<s;case">":return r>s;case"<=":return r<=s;case">=":return r>=s;case"!=":return r!==s;default:return r===s}}class Mu{mixer;fixedStep;initial;parameters;triggers=new Set;motions=new Map;edges=new Map;weights=new Map;clips=new Map;active=new Set;outgoing=new Set;current;ticks=0;entered=0;fraction=0;fade;updating=!1;events;constructor(e,t,s=[]){if(this.mixer=new Qp(e,s),this.fixedStep=t.fixedStep??1/60,!Number.isFinite(this.fixedStep)||this.fixedStep<=0)throw new RangeError("动画固定步长无效");this.initial=this.current=t.initial,this.parameters=new Map(Object.entries(t.parameters??{}));for(const[n,a]of this.parameters)if(!n||a!=="trigger"&&typeof a!="boolean"&&!Number.isFinite(a))throw new Error("动画图参数无效 "+n);for(const[n,a]of Object.entries(t.states)){if(!n)throw new Error("动画状态名为空");this.motions.set(n,eg(a,o=>{if(typeof this.parameters.get(o)!="number")throw new Error("混合树缺少数值参数 "+o);return()=>this.parameters.get(o)}))}if(!this.motions.has(this.initial))throw new Error("动画初始状态不存在");for(const n of t.transitions)this.register(n);tg(this.edges);for(const n of this.edges.values())n.sort((a,o)=>(o.priority??0)-(a.priority??0));const i=n=>{const a=n.action.clip;this.active.has(a)&&(this.getClipWeight(a)>0||this.outgoing.has(a))&&this.events?.push(n)};this.mixer.addEventListener("marker",i),this.mixer.addEventListener("loop",i),this.mixer.addEventListener("finished",i);try{this.sample(0)}catch(n){throw this.mixer.stopAllAction(),n}}register(e){if(!this.motions.has(e.from)||!this.motions.has(e.to))throw new Error("转场状态不存在");if(e.interruptible!==void 0&&typeof e.interruptible!="boolean")throw new Error("转场中断策略无效");if(!Number.isFinite(e.duration)||e.duration<0||!Number.isFinite(e.exitTime??0)||(e.exitTime??0)<0||!Number.isFinite(e.priority??0))throw new RangeError("转场时长、退出时间或优先级无效");const t=(e.conditions??[]).map(i=>{const{parameter:n,op:a,value:o}=i,c=this.parameters.get(n);if(c===void 0||(c==="trigger"?o!==void 0||a!==void 0:typeof o!=typeof c||typeof c=="number"&&!Number.isFinite(o)||!["==","!=","<",">","<=",">="].includes(a??"==")||typeof c=="boolean"&&a&&a!=="=="&&a!=="!="))throw new Error("动画转场条件无效 "+n);return Object.freeze({...i})}),s=this.edges.get(e.from)??[];s.push(Object.freeze({...e,conditions:Object.freeze(t)})),this.edges.set(e.from,s)}get state(){return this.current}get time(){return this.ticks*this.fixedStep}getWeight(e){return this.weights.get(e)??0}getClipWeight(e){return this.clips.get(e)??0}setParameter(e,t){const s=this.parameters.get(e);if(s===void 0||s==="trigger"||typeof s!=typeof t||typeof t=="number"&&!Number.isFinite(t))throw new Error("动画参数无效 "+e);return this.parameters.set(e,t),this}setTrigger(e){if(this.parameters.get(e)!=="trigger")throw new Error("未声明触发器 "+e);return this.triggers.add(e),this}select(){if(this.fade?.transition.interruptible===!1)return;const e=(this.ticks-this.entered)*this.fixedStep;for(const t of this.edges.get(this.current)??[])if(!(e+this.fixedStep*1e-10<(t.exitTime??0))&&t.conditions.every(s=>sg(this.parameters.get(s.parameter),s,this.triggers))){for(const s of t.conditions)this.triggers.delete(s.parameter);return this.fade=t.duration?{transition:t,source:new Map(this.weights)}:void 0,this.current=t.to,this.entered=this.ticks,t}}addWeight=(e,t)=>{this.clips.set(e,this.getClipWeight(e)+t)};sample(e){this.weights.clear();let t=!1;if(this.fade){const s=(this.ticks-this.entered)*this.fixedStep,i=this.fade.transition.duration;if(s+this.fixedStep*1e-10>=i)t=!0,this.fade=void 0;else{const n=s/i;for(const[a,o]of this.fade.source)this.weights.set(a,o*(1-n));this.weights.set(this.current,this.getWeight(this.current)+n)}}if(this.fade||this.weights.set(this.current,1),this.outgoing.clear(),t&&this.events)for(const[s,i]of this.clips)i>0&&this.outgoing.add(s);this.clips.clear();for(const[s,i]of this.weights)this.motions.get(s)(this.addWeight,i);for(const[s,i]of this.clips){const n=this.mixer.clipAction(s).setEffectiveWeight(i);this.active.has(s)||(n.play(),this.active.add(s))}for(const s of this.active){if(this.clips.has(s))continue;const i=this.mixer.clipAction(s);t&&i.weight>0?i.setEffectiveWeight(0):(i.stop(),this.active.delete(s))}if(this.mixer.update(e),t)for(const s of this.active)this.clips.has(s)||(this.mixer.clipAction(s).stop(),this.active.delete(s))}update(e,t){if(this.updating)throw new Error("动画控制器不可重入");const s=this.fraction+e/this.fixedStep,i=Math.floor(s+1e-10);if(e<0||!Number.isSafeInteger(i+this.ticks)||!Number.isFinite((i+this.ticks)*this.fixedStep))throw new RangeError("动画步长无效");this.fraction=s-i,this.updating=!0;try{for(let n=0;n<i;n++){this.active.size||this.sample(0);const a=this.select();this.ticks++,this.events=t?[]:void 0,this.sample(this.fixedStep),t&&t({time:this.time,state:this.current,transition:a,events:this.events})}}finally{this.events=void 0,this.updating=!1}return this}stop(){if(this.updating)throw new Error("动画控制器不可重入");return this.mixer.stopAllAction(),this.current=this.initial,this.ticks=this.entered=this.fraction=0,this.fade=void 0,this.active.clear(),this.outgoing.clear(),this.weights.clear(),this.clips.clear(),this.triggers.clear(),this}}function xa(r){if(!Number.isFinite(r)||r<0||r>1)throw new RangeError("动画层权重必须在 0 到 1 之间");return r}class T0{order;mask;morph;material;enabled=!0;opacity;constructor(e={}){if(this.order=e.order??0,!Number.isFinite(this.order))throw new RangeError("动画层顺序无效");this.opacity=xa(e.weight??1);for(const t of["morph","material"])if(e[t]!==void 0&&typeof e[t]!="boolean")throw new TypeError("动画层 "+t+" 过滤选项必须是布尔值");if(this.morph=e.morph??!0,this.material=e.material??!0,e.mask!==void 0){if(!Array.isArray(e.mask))throw new TypeError("动画遮罩必须是数组");this.mask=Object.freeze(e.mask.map(t=>{if(typeof t?.path!="string")throw new TypeError("动画遮罩路径必须是字符串");if(t.recursive!==void 0&&typeof t.recursive!="boolean")throw new TypeError("动画遮罩递归选项必须是布尔值");return Object.freeze({...t,weight:xa(t.weight??1)})}))}}get weight(){return this.opacity}set weight(e){this.opacity=xa(e)}}function eo(r,e){return Math.abs(e.x)>Math.abs(e.z)?r.set(-e.y,e.x,0):r.set(0,-e.z,e.y),r.normalize()}function ml(r,e,t,s){t.normalize(),s.normalize();const i=1+t.dot(s);return i<1e-14?(eo(s,t),r.set(s.x,s.y,s.z,0)):(t.cross(s),r.set(t.x,t.y,t.z,i).normalize()),r.multiply(e).normalize()}function vl(r,e,t,s=!1){const{x:i,y:n,z:a}=e.scale;if(s&&t.pivot){const o=t.pivot,c=t.scale;r.set(-o.x*c.x,-o.y*c.y,-o.z*c.z).applyQuaternion(t.quaternion).add(t.position)}else r.copy(t.position);return t.pivot&&r.add(t.pivot),e.pivot&&r.sub(e.pivot),r.set(i*r.x,n*r.y,a*r.z)}class L0{constructor(e,t,s){this.upper=e,this.middle=t,this.tip=s,this.checkChain()}upper;middle;tip;inverse=new Me;plane=new fe;direction=new fe;bend=new fe;elbow=new fe;forearm=new fe;upperOffset=new fe;lowerOffset=new fe;first=new Xt;second=new Xt;alignment=new Xt;frame=new Me;checkChain(){if(this.middle.parent!==this.upper||this.tip.parent!==this.middle)throw new Error("双骨 IK 需要连续的父子节点")}reset(){return this.plane.setScalar(0),this}solve(e,t){return this.evaluate(e,t)}solveContact(e,t,s){return this.evaluate(e,s,t)}align({normal:e,forward:t,offset:s}){const{upper:i,middle:n,tip:a,inverse:o,alignment:c,direction:l}=this;if(!Number.isFinite(e.length())||!Number.isFinite(t.length())||s&&!Number.isFinite(s.length()))throw new RangeError("接触法线、朝向和偏移必须为有限坐标");const f=i.scale,u=n.scale,h=a.scale;if(!h.x||!h.y||!h.z)return"singular";if(f.x!==f.y||f.x!==f.z||u.x!==u.y||u.x!==u.z||Math.min(f.x,u.x,h.x,h.y,h.z)<0||!Number.isFinite(f.x+u.x+h.x+h.y+h.z))return"unsupported-scale";const p=this.elbow.copy(e).normalize(),d=this.forearm.copy(t).normalize();if(d.addScaledVector(p,-d.dot(p)),!p.lengthSq()||d.lengthSq()<1e-16)return"degenerate";if(i.parent){const g=i.parent.matrixWorld.elements,{x:v,y,z:w}=p;p.set(g[0]*v+g[1]*y+g[2]*w,g[4]*v+g[5]*y+g[6]*w,g[8]*v+g[9]*y+g[10]*w).normalize(),d.transformDirection(o)}const m=this.bend.crossVectors(p,d).normalize();return m.lengthSq()>0?(d.crossVectors(m,p),c.setFromRotationMatrix(this.frame.set(m.x,p.x,d.x,0,m.y,p.y,d.y,0,m.z,p.z,d.z,0,0,0,0,1)).normalize(),(s||a.pivot)&&(s?m.copy(s):m.setScalar(0),a.pivot&&m.sub(a.pivot),m.set(h.x*m.x,h.y*m.y,h.z*m.z).applyQuaternion(c),l.addScaledVector(m,-f.x*u.x)),"solved"):"degenerate"}evaluate(e,t,s){this.checkChain();const{upper:i,middle:n,tip:a,inverse:o,direction:c,bend:l,elbow:f,plane:u,first:h,second:p}=this;if(!Number.isFinite(e.length())||t&&!Number.isFinite(t.length()))throw new RangeError("双骨 IK 目标与提示必须为有限坐标");if(i.parent){if(i.parent.updateWorldMatrix(!0,!1),!o.copy(i.parent.matrixWorld).tryInvert())return"singular"}else o.identity();const{x:d,y:m,z:g}=i.scale;if(!d||!m||!g||!n.scale.x||!n.scale.y||!n.scale.z)return"singular";const v=Math.abs(d);if(Math.max(Math.abs(v-Math.abs(m)),Math.abs(v-Math.abs(g)))>v*1e-10)return"unsupported-scale";const y=vl(this.upperOffset,i,n),w=vl(this.lowerOffset,n,a,!s),x=y.length(),b=w.length()*v;if(y.applyQuaternion(i.quaternion),w.applyQuaternion(n.quaternion),c.copy(e).applyMatrix4(o).sub(i.position),i.pivot&&c.sub(i.pivot),s){const C=this.align(s);if(C!=="solved")return C}const S=c.length();if(!x||!b||!Number.isFinite(x+b+S)||!Number.isFinite(y.length()+w.length()))return"degenerate";const M=Math.abs(x-b),k=x+b,E=64*Number.EPSILON*k,z=S<=M+E?M:S>=k-E?k:S;t?(l.copy(t).applyMatrix4(o).sub(i.position),i.pivot&&l.sub(i.pivot),l.normalize()):l.setScalar(0),S<=E?z?c.copy(y).normalize().multiplyScalar(x>b?1:-1):(l.lengthSq()||l.copy(y).normalize(),eo(c,l)):c.normalize(),l.addScaledVector(c,-l.dot(c)),l.lengthSq()<1e-16&&l.crossVectors(u,c),l.lengthSq()<1e-16&&(l.copy(y).normalize(),l.addScaledVector(c,-l.dot(c))),l.lengthSq()<1e-16&&eo(l,c),l.normalize();const R=z?(z+(x-b)/z*(x+b))/2:0,P=z===k||z>0&&z===M?0:Math.sqrt(Math.max(0,(x-R)*(x+R)));f.copy(c).multiplyScalar(R).addScaledVector(l,P);const L=this.forearm.copy(c).multiplyScalar(z).sub(f);return Number.isFinite(f.length()+L.length())?(ml(h,i.quaternion,y,f),L.applyQuaternion(p.copy(h).invert()),L.set(L.x/d,L.y/m,L.z/g),ml(p,n.quaternion,w,L),u.crossVectors(c,l),i.quaternion.copy(h),n.quaternion.copy(p),s&&a.quaternion.copy(h.multiply(p).invert().multiply(this.alignment).normalize()),i.updateWorldMatrix(!1,!0),Math.abs(S-z)<=E?"solved":"clamped"):"degenerate"}}function to(r){const e=r.dot(r);if(!Number.isFinite(e)||Math.abs(e-1)>1e-5)throw new RangeError("重定向需要有效的单位四元数")}function Su(r){if(!Number.isFinite(r.length()))throw new RangeError("重定向位移无效")}function yl({actor:r,skeleton:e,bones:t},s,i){const n=new Map([[r,{rotation:new Xt,scale:1}]]);function a(f){const u=n.get(f);if(u)return u;if(!f.parent)throw new Error("骨骼必须位于角色节点下");const h=a(f.parent);s.set(f,f.parent),to(f.quaternion);const p=i?.get(f)??f.quaternion;Su(f.position);const{x:d,y:m,z:g}=f.scale,v=h.scale*d;if(!(v>0)||!Number.isFinite(v)||d!==m||d!==g)throw new RangeError("角色内部绑定姿态须使用正等幅缩放");const y={rotation:h.rotation.clone().multiply(p).normalize(),scale:v};return n.set(f,y),y}const o=new Set(e.bones);for(const f of o){if(!(f instanceof Gt)||f===r)throw new Error("角色节点不能充当骨架关节");a(f)}const c=new Map(Object.entries(t)),l=new Set;for(const[f,u]of c){if(!f.trim()||!o.has(u))throw new Error("无效语义或骨骼不属于此骨架 "+f);if(l.has(u))throw new Error("骨骼语义重复 "+f);l.add(u)}return{semantics:c,frames:n}}class U0{missingSource;missingTarget;joints=[];parents=new Map;releases=[];constructor(e,t,s={}){const{pelvis:i,translationScale:n=1}=s;if(!Number.isFinite(n)||n<=0)throw new RangeError("骨盆长度比无效");const a=yl(e,this.parents),o=new Map;for(const[u,h]of Object.entries(s.targetPose??{})){if(!a.semantics.has(u)||!Object.hasOwn(t.bones,u))throw new Error("校准姿态需要源和目标共有的语义 "+u);to(h),o.set(t.bones[u],h)}const c=yl(t,this.parents,o);if(e.skeleton.bones.some(u=>c.frames.has(u))||t.skeleton.bones.some(u=>a.frames.has(u)))throw new Error("源与目标骨架不能共享关节");if(this.missingSource=Object.freeze([...c.semantics.keys()].filter(u=>!a.semantics.has(u))),this.missingTarget=Object.freeze([...a.semantics.keys()].filter(u=>!c.semantics.has(u))),i!==void 0&&(!a.semantics.has(i)||!c.semantics.has(i)))throw new Error("骨盆语义必须同时存在于源与目标骨架 "+i);if(this.missingTarget.length===a.semantics.size)throw new Error("骨架缺少共同语义");const l=new Map([...c.semantics].map(([u,h])=>[h,u]));for(const u of t.skeleton.bones){const h={bone:u,position:u.position.clone(),rotation:u.quaternion.clone(),scale:u.scale.clone()};this.joints.push(h);const p=l.get(u);if(p===void 0)continue;const d=a.semantics.get(p);if(!d)continue;const m=a.frames.get(d.parent),g=c.frames.get(u.parent),v=g.rotation.clone().invert().multiply(m.rotation),y=a.frames.get(d).rotation.clone().invert().multiply(c.frames.get(u).rotation);if(h.mapped={source:d,left:v,right:y,result:new Xt},p===i){const w=n*(m.scale/g.scale);if(!Number.isFinite(w)||w<=0)throw new RangeError("骨盆长度比超出范围");h.pelvis={sourceRest:d.position.clone(),scale:w,result:new fe}}}const f=()=>this.dispose();this.releases.push(e.skeleton.onDispose(f),t.skeleton.onDispose(f))}checkBinding(){if(!this.joints.length)throw new Error("骨架重定向已释放");for(const[e,t]of this.parents)if(e.parent!==t)throw new Error("骨架层级已改变，请重新绑定")}apply(){this.checkBinding();for(const{mapped:e,pelvis:t,position:s}of this.joints){if(!e)continue;const{source:i,left:n,right:a,result:o}=e;to(i.quaternion),o.multiplyQuaternions(n,i.quaternion).multiply(a).normalize(),t&&(t.result.subVectors(i.position,t.sourceRest).applyQuaternion(n).multiplyScalar(t.scale).add(s),Su(t.result))}return this.write(!0)}reset(){return this.checkBinding(),this.write(!1)}write(e){for(const{bone:t,position:s,rotation:i,scale:n,mapped:a,pelvis:o}of this.joints)t.position.copy(e&&o?o.result:s),t.quaternion.copy(e&&a?a.result:i),t.scale.copy(n);return this}dispose(){for(const e of this.releases)e();this.releases.length=this.joints.length=0,this.parents.clear()}}class C0{constructor(e=4096){if(this.capacity=e,!Number.isSafeInteger(e)||e<=0)throw new RangeError("姿态缓存容量必须为正安全整数")}capacity;tracks=new Map;oldest;latest;count=0;retained=0;peak=0;reused=0;sampled=0;released=!1;get size(){return this.count}get bytes(){return this.retained}get peakBytes(){return this.peak}get hits(){return this.reused}get misses(){return this.sampled}get disposed(){return this.released}unlink(e){e.older?e.older.newer=e.newer:this.oldest=e.newer,e.newer?e.newer.older=e.older:this.latest=e.older}append(e){e.older=this.latest,e.newer=void 0,this.latest?this.latest.newer=e:this.oldest=e,this.latest=e}sample(e,t,s){if(this.released){e.sample(t,s);return}const i=this.tracks.get(e)?.get(t);if(i){s.set(i.value),i!==this.latest&&(this.unlink(i),this.append(i)),this.reused++;return}e.sample(t,s);let n;if(this.count===this.capacity){n=this.oldest,this.unlink(n);const o=this.tracks.get(n.track);o.delete(n.time),!o.size&&n.track!==e&&this.tracks.delete(n.track),this.retained-=n.value.byteLength,n.track=e,n.time=t,n.value.length!==e.size&&(n.value=new Float64Array(e.size))}else n={track:e,time:t,value:new Float64Array(e.size)},this.count++;for(let o=0;o<e.size;o++)n.value[o]=s[o];let a=this.tracks.get(e);a||this.tracks.set(e,a=new Map),a.set(t,n),this.append(n),this.retained+=n.value.byteLength,this.peak=Math.max(this.peak,this.retained),this.sampled++}clear(){this.tracks.clear(),this.oldest=this.latest=void 0,this.count=this.retained=0}dispose(){this.clear(),this.released=!0}}function rg(r,e,t,s,i){if(r.interpolation==="STEP")throw new Error("STEP 轨道需要按当前时刻直接采样");const n=r.size;if(!(s>=0&&s<=1)||e.length<n||t.length<n||i.length<n)throw new RangeError("姿态插值参数无效");let a=1-s,o=s;const c=r instanceof Es;if(c){const l=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3];if(Math.abs(l)<.999999){const f=Math.acos(Math.abs(l)),u=Math.sin(f);a=Math.sin(a*f)/u,o=Math.sin(o*f)/u}l<0&&(o=-o)}for(let l=0;l<n;l++)i[l]=a*e[l]+o*t[l];if(c){const l=Math.hypot(i[0],i[1],i[2],i[3]);if(!l||!Number.isFinite(l))throw new RangeError("四元数姿态插值退化");for(let f=0;f<4;f++)i[f]/=l}}class D0{fixedStep;maxError;cache;timing;requested=1;failed=!1;changed=!1;windows=new WeakMap;owner;count=0;rejected=0;samplingTime=0;writebackTime=0;constructor(e={}){if(this.fixedStep=e.fixedStep??1/60,this.maxError=e.maxError??2,this.cache=e.cache,this.timing=e.timing??!1,!(this.fixedStep>0&&Number.isFinite(this.fixedStep)))throw new RangeError("姿态采样步长无效");if(!(this.maxError>=0&&Number.isFinite(this.maxError)))throw new RangeError("姿态屏幕误差预算无效")}get stride(){return this.failed&&this.requested?1:this.requested}get samples(){return this.count}get fallbacks(){return this.rejected}get samplingMs(){return this.samplingTime}get writebackMs(){return this.writebackTime}recordTiming(e,t,s){this.samplingTime+=t-e,this.writebackTime+=s-t}setStride(e){if(e!==0&&e!==1&&e!==2&&e!==4)throw new RangeError("姿态采样档位无效");const t=this.stride;return this.requested=e,t!==this.stride&&(this.changed=!0),this}select(e,t){const s=e.levels;let i=1/0;for(const n of t)for(const a of n){if(a.lod?.sourceId!==e.id)continue;const o=s.findIndex(c=>c.mesh===a.object);i=Math.min(i,Math.max(0,o))}return this.setStride(i===1/0?0:i===0?1:i===1?2:4),this.stride}reset(){return this.failed=!1,this.changed=!0,this.count=this.rejected=0,this.samplingTime=this.writebackTime=0,this.windows=new WeakMap,this}attach(e){if(e&&this.owner&&e!==this.owner)throw new Error("姿态策略不能在混合器之间共享，请只共享 PoseCache");this.owner=e,this.windows=new WeakMap,this.changed=!0}consumeChange(){const e=this.changed;return this.changed=!1,e}reject(e){if(e<0)throw new RangeError("屏幕误差不能为负");return this.stride<2||e<=this.maxError?!1:(this.failed=!0,this.rejected++,this.windows=new WeakMap,!0)}read(e,t,s){const i=this.cache;if(i&&!i.disposed){const n=i.misses;i.sample(e.track,t,s),this.count+=i.misses-n}else e.track.sample(t,s),this.count++}sample(e,t,s,i,n){const{track:a,buffer:o}=e,c=this.fixedStep*this.stride*Math.abs(i);if(n||this.stride<2||!s||!c||!Number.isFinite(c)||a.interpolation==="STEP"||!e.isTransform)return this.read(e,t,o);const l=Math.floor(t/c);if(!Number.isSafeInteger(l))return this.read(e,t,o);const f=l*c,u=Math.min(s,(l+1)*c);if(u<=f)return this.read(e,t,o);let h=this.windows.get(e);if(h||(h={start:NaN,end:NaN,a:new Float64Array(a.size),b:new Float64Array(a.size)},this.windows.set(e,h)),f!==h.start||u!==h.end){const p=h.end===f,d=h.start===u;if(h.start=h.end=NaN,p||d){const m=h.a;h.a=h.b,h.b=m}p||this.read(e,f,h.a),d||this.read(e,u,h.b),h.start=f,h.end=u}rg(a,h.a,h.b,Math.max(0,Math.min(1,(t-f)/(u-f))),o)}}class ig{min;max;size;#e;#t;constructor({min:e,max:t,size:s,coefficients:i,valid:n}){if(s.length!==3||!s.every(l=>Number.isInteger(l)&&l>=1&&l<=2**24))throw new RangeError("Invalid light probe grid size");const a=s[0]*s[1]*s[2];if(!(i instanceof Float32Array)||i.length!==27*a||!i.every(Number.isFinite))throw new RangeError("Invalid light probe SH coefficients");if(n!==void 0&&(!(n instanceof Uint8Array)||n.length!==a||!n.every(l=>l<=1)))throw new RangeError("Invalid light probe validity mask");const o=e.toArray().map(Math.fround),c=t.toArray().map(Math.fround);for(let l=0;l<3;l++){const f=Math.fround(c[l]-o[l]);if(!Number.isFinite(f)||f<2**-126)throw new RangeError("Invalid light probe bounds")}this.min=Object.freeze(new fe().fromArray(o)),this.max=Object.freeze(new fe().fromArray(c)),this.size=Object.freeze([s[0],s[1],s[2]]),this.#e=new Float32Array(i),n&&(this.#t=new Uint8Array(n)),Object.freeze(this)}snapshot(){return{coefficients:this.#e.slice(),valid:this.#t?.slice()}}get byteLength(){return 48+this.#e.length/27*112}pack(){const e=new Float32Array(this.byteLength/4);e.set([...this.min.toArray(),1,...this.max.toArray(),0,...this.size]);for(let t=0,s=12;s<e.length;t++,s+=28){const i=t*27;for(let n=0;n<8;n++){const a=s+(n>>2)*12+(n&3);for(let o=0;o<3;o++)e[a+4*o]=this.#e[i+3*n+o]}for(let n=0;n<3;n++)e[s+24+n]=this.#e[i+24+n];e[s+27]=this.#t?.[t]??1}return e}get preferBaked(){return!1}sample(e,t,s=new fe){return this.sampleWeighted(e,t,s)}sampleWeighted(e,t,s,i){const n=t.length();if(!Number.isFinite(n)||!n)throw new RangeError("Invalid light probe normal");const a=e.toArray().map(Math.fround);if(!a.every(Number.isFinite))throw new RangeError("Invalid light probe position");const o=this.min.toArray(),c=this.max.toArray();if(a.some((S,M)=>S<o[M]||S>c[M]))return null;const l=a.map((S,M)=>{const k=Math.fround(Math.fround(S-o[M])/Math.fround(c[M]-o[M]));return Math.fround(k*(this.size[M]-1))}),f=l.map(Math.floor),u=l.map((S,M)=>S-f[M]),h=t.x/n,p=t.y/n,d=t.z/n,m=Math.sqrt(3/(4*Math.PI))*(2/3),g=Math.sqrt(15/(4*Math.PI))/4,v=[1/Math.sqrt(4*Math.PI),m*p,m*d,m*h,g*h*p,g*p*d,Math.sqrt(5/(16*Math.PI))/4*(3*d*d-1),g*h*d,g/2*(h*h-p*p)];let y=0,w=0,x=0,b=0;for(let S=0;S<8;S++){let M=1,k=0;for(let E=2;E>=0;E--){const z=S>>E&1;M*=z?u[E]:1-u[E],k=k*this.size[E]+f[E]+z}if(!(!M||this.#t?.[k]===0)){if(i){const E=R=>o[R]+(c[R]-o[R])*(this.size[R]===1?.5:(f[R]+(S>>R&1))/(this.size[R]-1)),z=i(E(0),E(1),E(2),k);if(!(z>=0&&z<=1))throw RangeError("Invalid probe weight");if(M*=z,!M)continue}y+=M;for(let E=0;E<9;E++){const z=k*27+E*3,R=v[E]*M;w+=R*this.#e[z],x+=R*this.#e[z+1],b+=R*this.#e[z+2]}}}return y?s.set(Math.max(0,w/y),Math.max(0,x/y),Math.max(0,b/y)):null}}class G0 extends wt{constructor(e=1,t=48,s=32){if(super(),!(e>0&&Number.isFinite(e))||!Number.isInteger(t)||t<3||!Number.isInteger(s)||s<2)throw new RangeError("无效球体参数");const i=[],n=[],a=[],o=[];for(let c=0;c<=s;c++){const l=c/s,f=Math.sin(Math.PI*l),u=Math.cos(Math.PI*l);for(let h=0;h<=t;h++){const p=h/t,d=f*Math.cos(p*2*Math.PI),m=f*Math.sin(p*2*Math.PI);if(n.push(d,u,m),i.push(d*e,u*e,m*e),a.push(p,l),h===t||c===s)continue;const g=c*(t+1)+h,v=g+t+1;c&&o.push(g,g+1,v),c!==s-1&&o.push(g+1,v+1,v)}}this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(n,3)),this.setAttribute("uv",new De(a,2)),this.setIndex(o)}}function O0(r,e,t=.25){if(r.width!==e.width||r.height!==e.height||![r,e].every(({width:o,height:c,data:l})=>Number.isSafeInteger(o)&&o>0&&Number.isSafeInteger(c)&&c>0&&(l instanceof Uint8Array||l instanceof Uint8ClampedArray)&&l.length===o*c*4)||!(t>=0&&t<=1))throw RangeError("需要同尺寸 RGBA8 法线与 ORM 以及 0～1 的强度");let{width:s,height:i}=e;const n=[{width:s,height:i,data:new Uint8Array(e.data)}];let a;for(;s>1||i>1;){const o=Math.max(1,s>>1),c=Math.max(1,i>>1),l=new Float32Array(o*c*4),f=new Uint8Array(l.length),u=n[n.length-1].data;for(let h=0;h<c;h++)for(let p=0;p<o;p++){const d=p*s/o,m=(p+1)*s/o,g=h*i/c,v=(h+1)*i/c,y=4*(h*o+p);let w=0,x=0,b=0;for(let k=Math.floor(g);k<v;k++)for(let E=Math.floor(d);E<m;E++){const z=4*(k*s+E),R=(Math.min(E+1,m)-Math.max(E,d))*(Math.min(k+1,v)-Math.max(k,g))/((m-d)*(v-g));if(w+=R*u[z],x+=R*u[z+2],b+=R*u[z+3],a)for(let B=0;B<4;B++)l[y+B]+=R*a[z+B];else{const B=r.data[z]-127.5,P=r.data[z+1]-127.5,L=r.data[z+2]-127.5,C=R/Math.sqrt(B*B+P*P+L*L);l[y]+=C*B,l[y+1]+=C*P,l[y+2]+=C*L,l[y+3]+=R*(u[z+1]/255)**4}}const S=Math.hypot(l[y],l[y+1],l[y+2]),M=Math.max(0,1-S-1e-6);f[y]=Math.round(w),f[y+1]=Math.round(255*Math.min(1,l[y+3]+t*M)**.25),f[y+2]=Math.round(x),f[y+3]=Math.round(b)}n.push({width:o,height:c,data:f}),a=l,s=o,i=c}return{levels:n}}class so{entries=new Map;get size(){return this.entries.size}acquire(e,t,s){if(s?.aborted)return Promise.reject(s.reason);let i=this.entries.get(e);if(!i){const c=new AbortController,l=Promise.resolve().then(()=>(c.signal.throwIfAborted(),t(c.signal)));i={control:c,pending:l,users:0},this.entries.set(e,i)}const n=i,a=()=>{--n.users||(this.entries.delete(e),n.control.abort(),n.resolved?n.resolved.dispose():n.pending.then(c=>c.dispose(),()=>{}))};function o(c){let l=!0;return{value:c,retain(){if(!l)throw new Error("Released asset");return n.users++,o(c)},release(){l&&(l=!1,a())}}}return n.users++,new Promise((c,l)=>{let f=!0;function u(p){f&&(f=!1,s?.removeEventListener("abort",h),a(),l(p))}function h(){u(s?.reason)}s?.addEventListener("abort",h,{once:!0}),n.pending.then(p=>{f&&(f=!1,s?.removeEventListener("abort",h),n.resolved=p,c(o(p)))},u)})}}function wl(r){const e=new URL(r,globalThis.location?.href);if(!["http:","https:"].includes(e.protocol)||e.username||e.password)throw new TypeError("Invalid resource URL");return({signal:t,range:s})=>fetch(e,{signal:t,redirect:"error",headers:s?{Range:`bytes=${s.offset}-${s.offset+s.length-1}`}:void 0})}function bl(r){if(!(r instanceof Blob))throw new TypeError("Expected resource Blob");return({range:e,maxBytes:t})=>{if(!e){if(r.size>t)throw new RangeError("Resource exceeds byte budget");return new Response(r)}const s=e.offset+e.length;if(s>r.size)throw new RangeError("Resource range out of bounds");return new Response(r.slice(e.offset,s),{status:206,headers:{"Content-Range":`bytes ${e.offset}-${s-1}/${r.size}`}})}}function ng(r,e,t){const s=r.get("content-encoding");if(s&&s.toLowerCase()!=="identity")throw new Error("Encoded resource range");const i=/^bytes (\d+)-(\d+)\/(\d+)$/i.exec(r.get("content-range")??""),n=e.offset+e.length;if(!i||Number(i[1])!==e.offset||Number(i[2])!==n-1||!Number.isSafeInteger(Number(i[3]))||Number(i[3])<n||t!==void 0&&Number(i[3])!==t)throw new RangeError("Invalid resource Content-Range")}async function _s(r,e){const{maxBytes:t,signal:s,expectedBytes:i,onProgress:n,totalBytes:a}=e;s?.throwIfAborted();const o=e.range===void 0?void 0:{...e.range};if(!Number.isSafeInteger(t)||t<0)throw new RangeError("Invalid resource byte budget");if(o&&(!Number.isSafeInteger(o.offset)||o.offset<0||!Number.isSafeInteger(o.length)||o.length<=0||!Number.isSafeInteger(o.offset+o.length)))throw new RangeError("Invalid resource range");const c=o?.length??i;if(c!==void 0&&(!Number.isSafeInteger(c)||c<0||c>t||i!==void 0&&i!==c))throw new RangeError("Invalid resource length or budget");const l=c??t;let f;try{f=await r({maxBytes:l,range:o&&{...o},signal:s})}catch(d){throw s?.throwIfAborted(),d}const u=f.body?.getReader(),h=()=>{u?.cancel().catch(()=>{})};s?.addEventListener("abort",h,{once:!0});let p=!1;try{let d=function(x){if(x>l)throw new RangeError("Resource exceeds byte budget");if(c!==void 0&&x!==c)throw new RangeError("Resource length mismatch")};if(s?.throwIfAborted(),f.status!==(o?206:200)||!u)throw new Error("Resource HTTP "+f.status);o&&ng(f.headers,o,a);const m=f.headers.get("content-length");if(m!==null&&!f.headers.has("content-encoding")){if(!/^\d+$/.test(m))throw new RangeError("Invalid resource length");d(Number(m))}let g=0;const v=[];for(;;){const x=await u.read();if(s?.throwIfAborted(),x.done){p=!0;break}if(x.value.byteLength){if(g+=x.value.byteLength,g>l)throw new RangeError("Resource exceeds byte budget");v.push(x.value),n?.(g),s?.throwIfAborted()}}d(g);const y=new Uint8Array(g);let w=0;for(const x of v)y.set(x,w),w+=x.byteLength;return y}catch(d){throw s?.throwIfAborted(),d}finally{s?.removeEventListener("abort",h),u&&(p||await u.cancel().catch(()=>{}),u.releaseLock())}}function ag(){const r=new URL("data:video/mp2t;base64,aW1wb3J0IHsgZW5jb2RlUGFnZXMgfSBmcm9tICcuL1NjZW5lRW5jb2RpbmcuanMnCmltcG9ydCB7IHdyaXRlU2NlbmVQYWNrYWdlIH0gZnJvbSAnLi9TY2VuZVBhY2thZ2UuanMnCmltcG9ydCB0eXBlIHsgU2NlbmVXb3JrZXJKb2IgfSBmcm9tICcuL1NjZW5lV29ya2VyLmpzJwoKLy8gT25seSBwbGFpbiBzbmFwc2hvdHMgZW50ZXIgdGhpcyBtb2R1bGUuIE5vIGFwcGxpY2F0aW9uIHJlZ2lzdHJ5IG9yIHNjZW5lIGNhbGxiYWNrcy4Kc2VsZi5vbm1lc3NhZ2UgPSBhc3luYyAoe2RhdGF9Ok1lc3NhZ2VFdmVudDxTY2VuZVdvcmtlckpvYj4pPT57CiAgdHJ5IHsKICAgIGNvbnN0IHZhbHVlID0gZGF0YS5raW5kPT09J3BhZ2VzJyA/IGF3YWl0IGVuY29kZVBhZ2VzKGRhdGEucGFnZXMpIDogYXdhaXQgd3JpdGVTY2VuZVBhY2thZ2UoZGF0YS5hcmNoaXZlLGRhdGEub3B0aW9ucykKICAgIHNlbGYucG9zdE1lc3NhZ2Uoe29rOnRydWUsdmFsdWV9KQogIH0gY2F0Y2ggKGVycm9yKSB7CiAgICBzZWxmLnBvc3RNZXNzYWdlKHtvazpmYWxzZSxtZXNzYWdlOmVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogU3RyaW5nKGVycm9yKX0pCiAgfQp9Cg==",import.meta.url);return new Worker(r,{type:"module",name:"Lumesh scene encoder"})}async function ku(r,e,t){const{signal:s,worker:i,onWorkerFallback:n}=r;if(s?.throwIfAborted(),!i)return t();let a,o;try{const c=a=typeof i=="function"?i():ag();return await new Promise((l,f)=>{o=()=>f(s?.reason),s?.addEventListener("abort",o,{once:!0}),s?.throwIfAborted(),c.onmessage=({data:u})=>{u?.ok===!0?l(u.value):f(new Error(u?.message??"Scene worker returned invalid data"))},c.onerror=u=>{u.preventDefault(),f(new Error(u.message||"Scene worker failed"))},c.onmessageerror=()=>f(new Error("Scene worker message error")),c.postMessage(e)})}catch(c){return s?.throwIfAborted(),n?.(c),s?.throwIfAborted(),t()}finally{o&&s?.removeEventListener("abort",o),a?.terminate()}}const ro=new WeakMap;function og(r,e,t){const s=ro.get(t);if(!s||r.geometry!==e||r.material!==t||s.geometry!==e||s.revision!==e.version||e.index?.version!==0||e.getAttribute("position")?.version!==0||e.getAttribute("uv")?.version!==0||e.getAttribute("normal")?.version!==0)return!1;const{map:i}=t;return!t.hasUVTransform&&i===s.map&&i.version===s.version&&i.image.data===s.pixels&&i.image.width===s.side&&i.image.height===s.side&&i.semantic==="color"&&!i.generateMipmaps&&i.samplerKey===s.sampler&&i.channel===0&&i.uvTransformMode==="default"&&i.rotation===0&&i.offset.x===0&&i.offset.y===0&&i.center.x===0&&i.center.y===0&&i.repeat.x===1&&i.repeat.y===1}const Tr=16;function qo(r,e,t){const s=e*2+t*t*4;return{vertices:r,indices:e,side:t,bytes:Tr+r*32+s,gpuBytes:r*72+s}}const Ei=qo(24,36,8),An=qo(48,72,16),Yn=qo(96,144,32);function Ls(r,e=r?.bytes===Ei.bytes?Ei:r?.bytes===An.bytes?An:Yn){if(!r||typeof r.url!="string"||!r.url.trim()||typeof r.hash!="string"||!/^[0-9a-f]{64}$/.test(r.hash)||r.bytes!==e.bytes||r.decodeBytes!==e.bytes||r.gpuBytes!==e.gpuBytes)throw new TypeError("Invalid cell packet descriptor");return e}function Ma(r,e,t){return Ls(r,t),Object.freeze({...r,url:new URL(r.url,e).href})}function cg(r){Ls(r.proxy,Ei),Ls(r.detail,Yn),Wo(r)}function Wo(r){if(r.coarse===void 0)return;const{dependencies:e,proxy:t,coarse:s,detail:i}=r;if(Ls(t,Ei),Ls(s,An),Ls(i,Yn),!Array.isArray(e)||e.length!==2||e[0]!==t.url||e[1]!==s.url||new Set([t.url,s.url,i.url]).size!==3)throw new TypeError("Invalid cell dependencies "+r.id)}async function zu(r,e){e?.throwIfAborted();const t=await fetch(r,{signal:e,headers:{Accept:"application/octet-stream, application/json"}});if(e?.throwIfAborted(),!t.ok)throw new Error("HTTP "+t.status+" loading "+r);return t}async function F0(r,e){const t=await zu(r,e),s=new URL(t.url||r,globalThis.location?.href),i=await t.json();if(e?.throwIfAborted(),i?.version!==1&&i?.version!==2||!Array.isArray(i.cells)||!i.cells.length)throw new TypeError("Invalid cell manifest");const n=new Set;return i.cells.map(a=>{const{id:o,bounds:c,error:l,dependencies:f}=a;if(typeof o!="string"||!o.trim()||n.has(o)||!Array.isArray(c)||c.length!==6||!c.every(Number.isFinite)||c.some((p,d)=>d<3&&p>c[d+3])||!Number.isFinite(l)||l<0||!Array.isArray(f)||!f.every(p=>typeof p=="string"&&p.trim()))throw new TypeError("Invalid manifest cell "+o);n.add(o);const u=i.version===2;if(u?!a.coarse:a.coarse!==void 0)throw new TypeError("Invalid coarse packet "+o);const h=Object.freeze({id:o,bounds:Object.freeze(c),error:l,dependencies:Object.freeze(u?f.map(p=>new URL(p,s).href):f),...a.coarse?{coarse:Ma(a.coarse,s,An)}:{},proxy:Ma(a.proxy,s,Ei),detail:Ma(a.detail,s,Yn)});return Wo(h),h})}async function lg(r,e,t){if(t?.throwIfAborted(),r.byteLength!==Ls(e).bytes)throw new RangeError("Invalid cell byte length");return Eu(r.slice(0),{...e},t)}async function Eu(r,e,t){const{vertices:s,indices:i,side:n}=Ls(e);if(!globalThis.crypto?.subtle)throw new Error("SHA-256 requires a secure context");const a=await crypto.subtle.digest("SHA-256",r);if(t?.throwIfAborted(),Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,"0")).join("")!==e.hash)throw new Error("Cell SHA-256 mismatch for "+e.url);const c=new Uint32Array(r,0,4);if(c[0]!==825246540||c[1]!==s||c[2]!==i||c[3]!==n)throw new RangeError("Invalid cell header");const l=new Float32Array(r,Tr,s*3),f=new Float32Array(r,Tr+s*12,s*3),u=new Float32Array(r,Tr+s*24,s*2),h=new Uint16Array(r,Tr+s*32,i),p=new Uint8Array(r,Tr+s*32+i*2);if(!l.every(Number.isFinite)||!f.every(Number.isFinite)||!u.every(Number.isFinite)||h.some(v=>v>=s))throw new RangeError("Invalid cell geometry");const d=new wt().setAttribute("position",new gi(l,3)).setAttribute("normal",new gi(f,3)).setAttribute("uv",new gi(u,2)).setIndex(h),m=new zn(p,n,n);m.semantic="color",m.generateMipmaps=!1;const g=new Te({map:m});if(p.every((v,y)=>y%4!==3||v===255)){ro.set(g,{geometry:d,revision:d.version,map:m,pixels:p,side:n,sampler:m.samplerKey,version:m.version});const v=()=>{ro.delete(g)};d.onDispose(v),g.onDispose(v),m.onDispose(v)}return{geometry:d,material:g,dispose(){try{d.dispose()}finally{try{g.dispose()}finally{m.dispose()}}}}}async function Ru(r,e){r={...r};const{bytes:t}=Ls(r),i=(await zu(r.url,e)).body?.getReader();if(!i)throw new RangeError("Missing cell bytes");const n=new Uint8Array(t);let a=0;try{for(;;){e?.throwIfAborted();const{done:o,value:c}=await i.read();if(e?.throwIfAborted(),o)break;if(a+c.byteLength>t)throw new RangeError("Excess cell bytes");n.set(c,a),a+=c.byteLength}}catch(o){throw await i.cancel().catch(()=>{}),o}finally{i.releaseLock()}if(a!==t)throw new RangeError("Incomplete cell bytes");return Eu(n.buffer,r,e)}function Hs(r,e=0){if(!Number.isSafeInteger(r)||r<e)throw new RangeError("Invalid cell budget or byte size")}function xl(r,e){if(Hs(r.maxRequests,1),Hs(r.maxDecodeBytes),Hs(r.uploadBytesPerFrame,1),Hs(r.maxResidentBytes),r.maxResidentBytes<e)throw new RangeError(`Cell proxies require ${e} bytes`);return{...r}}class fg{constructor(e,t,s,i){this.load=s,this.upload=i;for(const n of e){if(!n.id||this.cells.has(n.id))throw new RangeError(`Invalid or duplicate cell: ${n.id}`);if(n.parentId!==void 0&&!this.cells.has(n.parentId))throw new RangeError("Cell parent must be declared first: "+n.parentId);Hs(n.proxyBytes),Hs(n.detailBytes,1),n.atomicUploadBytes!==void 0&&Hs(n.atomicUploadBytes,1),Hs(n.decodeBytes),this.cells.set(n.id,Object.freeze({...n})),this.reserved+=n.proxyBytes}this.minimum=this.peak=this.reserved,this.budget=xl(t,this.minimum)}load;upload;cells=new Map;jobs=new Map;retired=new Set;failures=new Map;waiting=new Map;arrival=0;minimum;budget;frame=0;completed=0;pending=0;decoding=0;reserved=0;peak=0;uploaded=0;targetPackets=0;disposed=!1;get stats(){let e=0,t=0;for(const s of this.retired)e+=s.cell.detailBytes,s.lease||(t+=s.cell.detailBytes);return{budgetBytes:this.budget.maxResidentBytes,targetPackets:this.targetPackets,frame:this.frame,pendingRequests:this.pending,decodeBytes:this.decoding,uploadBytes:this.uploaded,reservedBytes:this.reserved,peakBytes:this.peak,retiring:this.retired.size,retiringBytes:e,cancelledBytes:t,failed:this.failures.size,excessBytes:Math.max(0,this.reserved-this.budget.maxResidentBytes)}}get(e){if(this.disposed)throw new Error("Cell residency disposed");const t=this.cells.get(e);if(!t)throw new RangeError(`Unknown cell: ${e}`);for(let s=t;s;s=this.parent(s))if(this.ready(s))return this.jobs.get(s.id).lease.value;return t.proxy}parent(e){return e.parentId===void 0?void 0:this.cells.get(e.parentId)}ready(e){return this.jobs.get(e.id)?.uploaded===(e.atomicUploadBytes??e.detailBytes)}getError(e){return this.failures.get(e)}retry(e){return this.failures.delete(e)}update(e,t=this.budget){if(this.disposed)throw new Error("Cell residency disposed");const s=xl(t,this.minimum),i=new Set;for(const{id:l,error:f,distance:u}of e){if(!this.cells.has(l)||i.has(l)||!Number.isFinite(f)||f<0||!Number.isFinite(u)||u<0)throw new RangeError(`Invalid cell demand: ${l}`);i.add(l)}for(const l of i){const f=this.parent(this.cells.get(l));f&&i.add(f.id)}this.budget=s,this.frame++,this.uploaded=0;for(const l of this.waiting.keys())i.has(l)||this.waiting.delete(l);for(const l of this.failures.keys())i.has(l)||this.failures.delete(l);for(const l of i)this.waiting.has(l)||this.waiting.set(l,this.arrival++);const n=[...e].sort((l,f)=>+f.visible-+l.visible||f.error-l.error||l.distance-f.distance||this.waiting.get(l.id)-this.waiting.get(f.id));let a=s.maxResidentBytes-this.minimum;const o=new Set,c=[];for(const l of n){c.length=0;for(let f=this.cells.get(l.id);f&&!o.has(f.id);f=this.parent(f))c.push(f);for(;c.length;){const f=c.pop();if(this.failures.has(f.id)||f.detailBytes>a||!this.ready(f)&&(f.decodeBytes>s.maxDecodeBytes||(f.atomicUploadBytes??0)>s.uploadBytesPerFrame))break;o.add(f.id),a-=f.detailBytes}}this.targetPackets=o.size;for(const l of this.jobs.values())o.has(l.cell.id)||this.retire(l);for(const l of o){const f=this.cells.get(l),u=this.parent(f);if(u&&!this.ready(u))continue;const h=this.jobs.get(l);if(!h){this.pending<s.maxRequests&&f.decodeBytes<=s.maxDecodeBytes-this.decoding&&f.detailBytes<=s.maxResidentBytes-this.reserved&&this.start(f);continue}if(!h.lease)continue;const p=f.atomicUploadBytes??f.detailBytes;if(this.reserved>s.maxResidentBytes&&h.uploaded<p)continue;const d=Math.min(s.uploadBytesPerFrame-this.uploaded,p-h.uploaded);if(!(f.atomicUploadBytes&&d&&d<p))if(d){h.lastUse=this.frame,this.uploaded+=d;try{this.upload(h.lease.value,h.uploaded,d),h.uploaded+=d,h.uploaded===p&&(this.decoding-=f.decodeBytes)}catch(m){this.failures.set(l,m),this.retire(h)}}else h.uploaded===p&&(h.lastUse=this.frame)}return this.frame}async start(e){const t={cell:e,control:new AbortController,uploaded:0,lastUse:0};this.jobs.set(e.id,t),this.pending++,this.decoding+=e.decodeBytes,this.reserved+=e.detailBytes,this.peak=Math.max(this.peak,this.reserved);try{t.lease=await this.load(e,t.control.signal)}catch(s){this.jobs.get(e.id)===t&&(this.jobs.delete(e.id),this.failures.set(e.id,s))}finally{this.pending--,this.jobs.get(e.id)!==t&&this.release(t)}}retire(e){if(this.jobs.delete(e.cell.id),e.lease&&e.lastUse<=this.completed)return this.release(e);this.retired.add(e),e.lease||e.control.abort()}release(e){this.retired.delete(e),this.reserved-=e.cell.detailBytes,e.uploaded!==(e.cell.atomicUploadBytes??e.cell.detailBytes)&&(this.decoding-=e.cell.decodeBytes),e.lease?.release()}complete(e){if(!Number.isSafeInteger(e)||e<0||e>this.frame)throw new RangeError("Invalid completed frame");this.completed=Math.max(e,this.completed);for(const t of this.retired)t.lease&&t.lastUse<=this.completed&&this.release(t)}dispose(){if(!this.disposed){this.disposed=!0,this.targetPackets=0;for(const e of this.jobs.values())this.retire(e);this.cells.clear(),this.waiting.clear(),this.failures.clear(),this.reserved-=this.minimum}}}const ug=(r,e)=>Ru(r.detail,e);class $o{constructor(e,t,s,i,n){this.device=e,this.proxyLease=i,this.loader=n,this.generation=e.deviceGeneration;const a=t[0].proxy;this.pinnedBytes=a.bytes+a.gpuBytes;const o=[],c=(l,f,u)=>{this.sources.set(l,f);const{detail:h}=f;o.push({id:l,parentId:u,proxy:i.value,proxyBytes:o.length?0:this.pinnedBytes,detailBytes:h.bytes+h.gpuBytes,decodeBytes:h.decodeBytes,atomicUploadBytes:h.gpuBytes})};for(const l of t){if(!l.id||this.branches.has(l.id))throw new RangeError("Invalid or duplicate cell: "+l.id);const f={detail:"detail:"+l.id};l.coarse&&(f.coarse="coarse:"+l.id,c(f.coarse,Object.freeze({...l,coarse:void 0,detail:l.coarse,dependencies:Object.freeze(l.dependencies.slice(0,1))}))),c(f.detail,l,f.coarse),this.branches.set(l.id,f)}this.scheduler=new fg(o,s,({id:l},f)=>{const u=this.acquire(this.sources.get(l),f);this.loads.add(u);const h=()=>this.loads.delete(u);return u.then(h,h),u},(l,f,u)=>{const h=e.prepareCellAsset(l);if(h>u)throw new RangeError("Cell upload exceeded its reservation");this.actual+=h,this.uploads++})}device;proxyLease;loader;cache=new so;scheduler;sources=new Map;branches=new Map;loads=new Set;seen=new Set;generation;pinnedBytes;closing;requests=0;repeats=0;cancelled=0;released=0;uploads=0;actual=0;active=0;static async open(e,t,s,i={}){for(const f of t)Wo(f);const n=t[0]?.proxy;if(!n||t.some(f=>f.proxy.hash!==n.hash||f.proxy.url!==n.url))throw new Error("Cell stream requires a shared proxy");const a=n.bytes+n.gpuBytes;if(a>s.maxResidentBytes)throw new RangeError("Cell proxies require "+a+" bytes");if(n.decodeBytes>s.maxDecodeBytes||n.gpuBytes>s.uploadBytesPerFrame)throw new RangeError("Proxy requires "+n.decodeBytes+" decode and "+n.gpuBytes+" upload bytes");const o=e.deviceGeneration,l=await new so().acquire(n.hash,f=>(i.loadProxy??Ru)(n,f),i.signal);try{if(i.signal?.throwIfAborted(),o!==e.deviceGeneration)throw new DOMException("Cell device changed","AbortError");const f=new $o(e,t,s,l,i.loadDetail??ug);if(e.prepareCellAsset(l.value),await e.whenSubmittedWorkDone(),i.signal?.throwIfAborted(),o!==e.deviceGeneration)throw new DOMException("Cell device changed","AbortError");return f}catch(f){throw l.release(),f}}async acquire(e,t){const s=e.detail.url+"#"+e.detail.hash;let i;try{return await this.cache.acquire(s,n=>(this.requests++,this.seen.has(s)&&this.repeats++,this.seen.add(s),this.active++,i=Promise.resolve().then(()=>this.loader(e,n)).then(a=>({geometry:a.geometry,material:a.material,dispose:()=>{this.released++,a.dispose()}})).finally(()=>{this.active--}),i),t)}catch(n){throw t.aborted&&(this.cancelled++,i&&await i.catch(()=>{})),n}}get proxy(){return this.proxyLease.value}branch(e){const t=this.branches.get(e);if(!t)throw new RangeError("Unknown cell: "+e);return t}get(e){return this.scheduler.get(this.branch(e).detail)}getLevel(e){const{coarse:t,detail:s}=this.branch(e),i=this.scheduler.get(s);return i===this.proxy?0:t&&this.scheduler.get(t)!==i?2:1}getError(e){const t=this.branches.get(e);return t&&((t.coarse&&this.scheduler.getError(t.coarse))??this.scheduler.getError(t.detail))}retry(e){const t=this.branches.get(e);return!!t&&(!!t.coarse&&this.scheduler.retry(t.coarse)||this.scheduler.retry(t.detail))}get stats(){const e=this.scheduler.stats;return this.closing&&(e.reservedBytes+=this.pinnedBytes,e.excessBytes=Math.max(0,e.reservedBytes-e.budgetBytes)),{...e,cacheSize:this.cache.size,requests:this.requests,repeats:this.repeats,activeRequests:this.active,cancelled:this.cancelled,released:this.released,uploads:this.uploads,actualUploadBytes:this.actual}}update(e,t){if(this.device.deviceGeneration!==this.generation)throw new DOMException("Cell device changed","AbortError");this.actual=0;const s=new Set,i=e.map(n=>{const{id:a,level:o}=n,c=this.branch(a);if(s.has(a)||o!==void 0&&o!==1&&!(o===2&&c.coarse))throw new RangeError("Invalid cell demand: "+a);return s.add(a),{...n,id:o===1&&c.coarse?c.coarse:c.detail}});return this.scheduler.update(i,t)}async complete(e){if(!Number.isSafeInteger(e)||e<0||e>this.scheduler.stats.frame)throw new RangeError("Invalid cell frame");if(this.device.deviceGeneration!==this.generation)throw new DOMException("Cell device changed","AbortError");await this.device.whenSubmittedWorkDone(),this.scheduler.complete(e)}dispose(){return this.closing??=this.drain()}async drain(){this.scheduler.dispose();try{this.device.deviceGeneration===this.generation&&await this.device.whenSubmittedWorkDone()}catch(e){if(this.device.deviceGeneration===this.generation&&this.device.deviceState!=="lost"&&this.device.deviceState!=="disposed")throw e}finally{await Promise.allSettled(this.loads),this.scheduler.complete(this.scheduler.stats.frame),this.proxyLease.release(),this.pinnedBytes=0}}}function hg(r){const e=new Uint8Array(r.length+Math.ceil(r.length/255)+16),t=new Int32Array(65536).fill(-1),s=new DataView(r.buffer,r.byteOffset,r.byteLength);let i=0,n=0,a=0;function o(l){if(!(l<15)){for(l-=15;l>=255;)e[i++]=255,l-=255;e[i++]=l}}function c(l){const f=a-n;e[i++]=Math.min(15,f)*16+Math.min(15,l),o(f),e.set(r.subarray(n,a),i),i+=f}for(;a<=r.length-12;){const l=s.getUint32(a,!0),f=Math.imul(l,2654435761)>>>16,u=t[f];if(t[f]=a,u<0||a-u>65535||s.getUint32(u,!0)!==l){a++;continue}let h=4;for(;a+h<r.length-5&&r[a+h]===r[u+h];)h++;c(h-4);const p=a-u;e[i++]=p&255,e[i++]=p>>>8,o(h-4),n=a+=h}return a=r.length,c(0),e.slice(0,i)}function Ml(r,e){const t=new Uint8Array(e);let s=0,i=0;function n(a){if(a!==15)return a;let o=15,c;do{if(s===r.length)throw new RangeError("Truncated LZ4 length");c=r[s++],o+=c}while(c===255);return o}for(;s<r.length;){const a=r[s++],o=n(a>>>4);if(o>r.length-s||o>e-i)throw new RangeError("Invalid LZ4 literals");if(t.set(r.subarray(s,s+o),i),i+=o,s+=o,s===r.length&&i===e)return t;if(s+2>r.length)throw new RangeError("Truncated LZ4 block");const c=r[s]+256*r[s+1];s+=2;const l=4+n(a&15);if(!c||c>i||l>e-i)throw new RangeError("Invalid LZ4 back reference");for(let f=0;f<l;f++,i++)t[i]=t[i-c]}throw new RangeError("Invalid LZ4 block ending")}function je(r){throw new TypeError("Invalid scene field "+r)}function te(r){const e=Object.keys(r);return(t,s)=>{(!t||typeof t!="object"||Array.isArray(t)||Object.keys(t).length!==e.length)&&je(s);for(const i of e)Object.hasOwn(t,i)||je(s+"."+i),r[i](t[i],s+"."+i);return t}}function Xn(r){return(e,t)=>{(!e||typeof e!="object"||Array.isArray(e))&&je(t);for(const s of Object.keys(e))Object.hasOwn(r,s)||je(t+"."+s),r[s](e[s],t+"."+s);return e}}function oe(r,e){return(t,s)=>{(!Array.isArray(t)||t.length>1e5||e!==void 0&&t.length!==e)&&je(s);for(let i=0;i<t.length;i++)r(t[i],s+"["+i+"]");return t}}function xe(r){return(e,t)=>e===null?null:r(e,t)}function we(...r){return(e,t)=>r.includes(e)?e:je(t)}const ht=(r,e)=>typeof r=="string"?r:je(e),ae=(r,e)=>typeof r=="string"&&/^[0-9a-f]{32}$/.test(r)?r:je(e),We=(r,e)=>typeof r=="boolean"?r:je(e),H=(r,e)=>typeof r=="number"&&Number.isFinite(r)?r:je(e),Ie=(r,e)=>typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<=4294967295?r:je(e),Us=oe(H,2),qe=oe(H,3),dg=te({tiling:Us,offset:Us,center:Us,rotation:H,affectsUV1:We}),Sa=we("nearest","linear"),Sl=we("clamp-to-edge","mirror-repeat","repeat"),qr={Float32Array,Float64Array,Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Uint8ClampedArray},Ht=te({type:we(...Object.keys(qr)),offset:Ie,length:Ie}),kl={id:ae,name:ht,children:oe(ae),visible:We,layers:Ie,castShadow:We,receiveShadow:We,position:qe,scale:qe,quaternion:oe(H,4),up:qe,order:we("XYZ","XZY","YXZ","YZX","ZXY","ZYX"),geometry:xe(ae),material:xe(ae)};function Bu(r){const e=te({...kl,type:r}),t=te({...kl,type:r,pivot:qe});return(i,n)=>i&&typeof i=="object"&&Object.hasOwn(i,"pivot")?t(i,n):e(i,n)}const Pu={id:ae,name:ht,visible:We,side:we("front","back","double"),transparent:We,depthTest:We,depthWrite:xe(We),colorWrite:We,opacity:H,alphaTest:H,color:qe,vertexColors:We,map:xe(ae),alphaMap:xe(ae),alphaMapChannel:we("r","g","b","a"),displacementMap:xe(ae),displacementScale:H,displacementBias:H,standard:xe(te({roughness:H,metalness:H,emissive:qe,emissiveIntensity:H,aoMapIntensity:H,normalScale:Us,roughnessMap:xe(ae),metalnessMap:xe(ae),normalMap:xe(ae),emissiveMap:xe(ae),aoMap:xe(ae),lightMap:xe(ae),lightMapIntensity:H}))},pg=te(Pu),gg=te({...Pu,uv:dg}),mg=(r,e)=>r&&typeof r=="object"&&Object.hasOwn(r,"uv")?gg(r,e):pg(r,e),_o={format:we("Lumesh"),checksum:Ie,scene:te({root:ae,background:xe(qe),environmentRotation:H,environmentIntensity:H,backgroundIntensity:H,exposure:H,shadowBudgetBytes:Ie,debugView:we("color","normal","roughness","direct","indirect","depth","metalness","shadow","cascade","albedo","geometryNormal","emissive","ao","reprojectionError","shadowSamples","shadowRadius","indirectSpecular","indirectDiffuse","specularVisibility")}),nodes:oe(Bu(we("Scene","Object3D","Group","Mesh"))),geometries:oe(te({id:ae,attributes:oe(te({name:ht,normalized:We,itemSize:Ie,data:Ht})),index:xe(Ht),groups:oe(te({start:Ie,count:Ie,materialIndex:Ie})),drawRange:te({start:Ie,count:xe(Ie)})})),materials:oe(mg),textures:oe(te({id:ae,source:ae,dataTexture:We,offset:Us,repeat:Us,center:Us,rotation:H,channel:Ie,uvTransformMode:we("default","gltf"),semantic:we("hdr","color","data","normal"),wrapS:Sl,wrapT:Sl,minFilter:Sa,magFilter:Sa,mipmapFilter:Sa,anisotropy:Ie,generateMipmaps:We,alphaWeightedMipmaps:We,preserveAlphaCoverage:We})),images:oe(te({id:ae,width:Ie,height:Ie,data:Ht}))},vg=te({name:ht,duration:H,markers:oe(te({name:ht,time:H})),tracks:oe(te({type:we("vector","number","quaternion"),name:ht,size:Ie,interpolation:we("STEP","LINEAR","CUBICSPLINE"),times:oe(H),values:oe(H)}))}),yg={vector:/^[^.#/\[\]]*\.(position|rotation|scale|pivot)$/,number:/^[^.#/\[\]]*\.(position|scale|pivot)\.[xyz]$/,quaternion:/^[^.#/\[\]]*\.quaternion$/},wg={vector:3,number:1,quaternion:4},Kn=(r,e)=>{const t=vg(r,e);(t.duration<0||!t.tracks.length)&&je(e);for(const s of t.markers)(!s.name||s.time<0||s.time>t.duration)&&je(e+".markers");for(const[s,i]of t.tracks.entries()){const n=e+".tracks["+s+"]",{type:a,name:o,size:c,interpolation:l,times:f,values:u}=i,h=a==="vector"&&/^[^.#/\[\]]*\.morphTargetInfluences$/.test(o);!h&&!yg[a].test(o)&&je(n+".name"),(h?!c:c!==wg[a])&&je(n+".size");const p=l==="CUBICSPLINE",d=c*(p?3:1);if((!f.length||f.some((m,g)=>m<0||m>t.duration||g&&m<=f[g-1]))&&je(n+".times"),u.length!==d*f.length&&je(n+".values"),a==="quaternion")for(let m=p?c:0;m<u.length;m+=d){const g=Math.hypot(u[m],u[m+1],u[m+2],u[m+3]);(!g||!Number.isFinite(g)||!p&&Math.abs(g-1)>1e-5)&&je(n+".values")}}return t},bg=(r,e)=>{const t=oe(H,4)(r,e);return Math.abs(Math.hypot(...t)-1)<=1e-5?t:je(e)},Au={name:ht,visible:We,position:qe,quaternion:bg,scale:qe,pivot:xe(qe)},xg=Xn(Au),Ho=(r,e)=>{const t=H(r,e);return t>=0?t:je(e)},Mg=te({..._o,version:we(1)}),Sg=te({..._o,version:we(2),prefabs:oe(te({id:ae,root:ae,clips:oe((r,e)=>{const t=Kn(r,e);return t.tracks.some(s=>s.name.endsWith(".morphTargetInfluences"))&&je(e+".tracks"),t})})),instances:oe(te({root:ae,prefab:ae,clipIndex:xe(Ie),time:Ho,nodes:oe(te({source:ae,id:ae,override:xg}))}))}),io=oe(H,16),ka=oe(xe(te({normalized:We,data:Ht}))),kg=te({skeletons:oe(te({id:ae,bones:oe(ae),inverses:oe(io)})),bindings:oe(te({node:ae,skeleton:ae,mode:we("attached","detached"),matrix:io})),morphs:oe(te({geometry:ae,relative:We,channels:Xn({position:ka,normal:ka,tangent:ka})})),weights:oe(te({node:ae,values:oe(H)}))}),Iu={..._o,rig:kg,extensions:oe(te({name:ht,data:ht})),nodes:oe(Bu(we("Scene","Object3D","Group","Mesh","Bone","SkinnedMesh"))),prefabs:oe(te({id:ae,root:ae,clips:oe(Kn)})),instances:oe(te({root:ae,prefab:ae,clipIndex:xe(Ie),time:Ho,nodes:oe(te({source:ae,id:ae,override:Xn({...Au,morphTargetInfluences:oe(H)})}))}))},zg=te({...Iu,version:we(3)}),Yo={...Iu,variants:oe(te({prefab:ae,name:ht,bindings:oe(te({source:ae,material:ae}))})),playback:oe(te({root:ae,variant:xe(ht),blend:xe(te({clipIndex:Ie,time:Ho,weight:H}))}))},Eg=te({...Yo,version:we(4)}),zl={node:ae,near:H,far:H,zoom:H},Xo={mapSize:Ie,filter:we("hard","pcf","pcss"),angularRadius:H,maxFilterRadius:Ie,pcssSamples:we(16,32,64),contactLength:H,contactSteps:Ie,bias:H,normalBias:H,near:H,maxDistance:H,cascades:Ie,splitLambda:H,casterMargin:H,cache:We},Rg=te(Xo),Bg=te({...Xo,sourceRadius:H}),Pg=te({...Xo,areaAngle:H}),Ag=(r,e)=>{if(r&&typeof r=="object"){if(Object.hasOwn(r,"sourceRadius"))return Bg(r,e);if(Object.hasOwn(r,"areaAngle"))return Pg(r,e)}return Rg(r,e)},ni={node:ae,color:qe,intensity:H,shadow:Ag},El={perspective:te({...zl,kind:we("perspective"),fov:H,aspect:H,filmGauge:H}),orthographic:te({...zl,kind:we("orthographic"),left:H,right:H,top:H,bottom:H}),directional:te({...ni,kind:we("directional")}),hemisphere:te({...ni,kind:we("hemisphere"),ground:qe}),point:te({...ni,kind:we("point"),distance:H}),spot:te({...ni,kind:we("spot"),distance:H,angle:H,penumbra:H,iesRotation:H}),area:te({...ni,kind:we("area"),distance:H,width:H,height:H,samples:we(16,64,256),integration:we("gauss","stratified","ltc")}),slots:te({node:ae,kind:we("slots"),materials:oe(ae)})},Tu=(r,e)=>((!r||typeof r!="object"||!("kind"in r)||typeof r.kind!="string"||!Object.hasOwn(El,r.kind))&&je(e+".kind"),El[r.kind](r,e)),Ig=te({...Yo,version:we(5),components:oe(Tu)}),Tg=te({material:ae,diffuseRoughness:H,clearcoat:H,clearcoatRoughness:H,clearcoatNormalScale:Us,ior:H,specularIntensity:H,specularColor:qe,sheen:H,sheenColor:qe,sheenRoughness:H,anisotropy:H,anisotropyRotation:H,iridescence:H,iridescenceIOR:H,iridescenceThicknessMinimum:H,iridescenceThicknessMaximum:H,transmission:H,dispersion:H,thickness:H,attenuationColor:qe,attenuationDistance:xe(H),maps:oe(xe(ae),13)}),za={min:qe,max:qe},Lg=te({environment:xe(ae),sky:xe(te({zenith:qe,horizon:qe,ground:qe,sun:qe,direction:qe,intensity:H,radius:H,clouds:xe(te({bottom:H,top:H,scale:H,coverage:H,offset:xe(Us)}))})),linear:xe(te({color:qe,near:H,far:H})),height:xe(te({color:qe,density:H,height:H,falloff:H,scattering:H,localScattering:H,bounds:xe(te(za)),volume:xe(te({tileSize:Ie,slices:Ie,distance:H,maxBytes:Ie,temporal:xe(We)}))})),probes:oe(te({...za,position:qe,map:xe(ae),priority:H,blendDistance:H,boxProjection:We,intensity:H})),grid:xe(te({...za,size:oe(Ie,3),coefficients:Ht,valid:xe(Ht)}))}),Ug=te({name:ht,version:Ie,required:We,dependencies:oe(ae),data:ht}),Lu=we("never","less","less-equal","equal","not-equal","greater","greater-equal","always"),Ea=we("keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"),Ra=(r,e)=>Ie(r,e)<=255?Number(r):je(e),Cg=Xn({ref:Ra,compare:Lu,passOp:Ea,failOp:Ea,depthFailOp:Ea,readMask:Ra,writeMask:Ra}),Dg=te({material:ae,blending:we("alpha","additive"),blendEquation:we("add","subtract","reverse-subtract"),premultipliedAlpha:We,depthFunc:Lu,colorWriteMask:Ie,polygonOffsetUnits:H,polygonOffsetFactor:H,stencil:xe((r,e)=>{const t=Cg(r,e);return t.ref===void 0&&je(e+".ref"),{...t,ref:t.ref}})}),Ko={...Yo,components:oe(Tu),world:Lg,plugins:oe(Ug),affine:oe(te({node:ae,matrix:io})),raster:oe(Dg),physical:oe(Tg),cubes:oe(te({source:ae,faces:oe(Ht,5)})),profiles:oe(te({node:ae,photometry:ht}))},Gg=te({...Ko,version:we(6)});function Uu(r){return/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(r)&&!Object.hasOwn(Object.prototype,r)&&r!=="prototype"}const Og=te({ref:ae}),Fg=te({block:Ht}),Rl=(r,e)=>{(!r||typeof r!="object"||Array.isArray(r)||Object.getPrototypeOf(r)!==Object.prototype||Object.keys(r).length>1024)&&je(e);for(const[t,s]of Object.entries(r)){const i=e+"."+t;Uu(t)||je(i),!(s===null||typeof s=="string"||typeof s=="boolean")&&(Array.isArray(s)?oe(H)(s,i):typeof s=="object"?Object.hasOwn(s,"ref")?Og(s,i):Fg(s,i):H(s,i))}return r},Cu=te({id:ae,owner:ae,kind:we("node","component"),type:ht,version:Ie,required:We,fields:Rl,runtime:xe(Rl)});function Zn(r){return[...Object.values(r.fields),...Object.values(r.runtime??{})]}const jg=te({...Ko,version:we(7),features:oe(Cu)}),Du=oe(te({owner:ae,type:ht,version:Ie,kind:we("node","material"),data:ht,resources:oe(te({name:ht,id:ae}))})),Ng=te({draws:oe(te({node:ae,kind:we("line","segments","points","sprite","instances","pool","billboard"),count:Ie,records:xe(Ht),facing:xe(Ht)})),surfaces:oe(te({material:ae,kind:we("line","dash","point","sprite","billboard","depth","distance","normal","shadow","lambert","phong","toon","matcap","leaf"),params:oe(H),map:xe(ae)})),billboardGeometries:oe(ae),chains:oe(te({source:ae,format:xe(we("bc3-rgba-unorm","bc7-rgba-unorm","etc2-rgba8unorm","astc-4x4-unorm")),views:oe(ae),levels:oe(Ht)})),lods:oe(te({node:ae,levels:oe(te({mesh:ae,error:H}))})),trees:oe(te({node:ae,proxy:ae,sources:oe(ae),error:H,approximate:We,faces:Ht})),factories:Du});function Gu(r){const e=[];for(const t of r.chains)for(const s of t.levels)e.push({owner:t.source,data:s});for(const t of r.draws)t.records&&e.push({owner:t.node,data:t.records}),t.facing&&e.push({owner:t.node,data:t.facing});for(const t of r.trees)e.push({owner:t.node,data:t.faces});return e}const Vg=te({...Ko,version:we(8),features:oe(Cu),special:Ng});function qg(r,e){if(r&&typeof r=="object"&&"version"in r){if(r.version===8)return Vg(r,e);if(r.version===7)return jg(r,e);if(r.version===6)return Gg(r,e);if(r.version===5)return Ig(r,e);if(r.version===4)return Eg(r,e);if(r.version===3&&Object.hasOwn(r,"rig"))return zg(r,e);if(r.version===2)return Sg(r,e);if(r.version===1)return{...Mg(r,e),version:2,prefabs:[],instances:[]}}return je(e+".version")}function Cs(r,e=2166136261){const t=new Uint8Array(r);for(let s=0;s<t.length;s++)e=Math.imul(e^t[s],16777619);return e>>>0}function Ou(r,e){return Math.ceil(r/e)*e}function Fu(r){if(r instanceof Float32Array||r instanceof Float64Array){for(let e=0;e<r.length;e++)if(!Number.isFinite(r[e]))throw new RangeError("Non-finite scene binary value")}}class Wg{constructor(e){this.maxBytes=e}maxBytes;writes=[];size=0;add(e,t=1,s=0,i=1){const n=e.constructor.name;if(!Object.hasOwn(qr,n))throw new TypeError("Unsupported scene array type");const a=Ou(this.size,e.BYTES_PER_ELEMENT),o=e.length/t*i;if(this.size=a+o*e.BYTES_PER_ELEMENT,this.size>this.maxBytes)throw new RangeError("Scene exceeds byte budget");const c={type:n,offset:a,length:o};return this.writes.push({array:e,stride:t,start:s,width:i,block:c}),c}get largestBlock(){return this.writes.reduce((e,{array:t,block:s})=>Math.max(e,s.length*t.BYTES_PER_ELEMENT),0)}*pages(e){for(const{array:t,stride:s,start:i,width:n,block:a}of this.writes){const o=t.BYTES_PER_ELEMENT,c=e/o;for(let l=0;l<a.length||!l;l+=c){const f=Math.min(c,a.length-l),u=n===s?t.subarray(l,l+f):new qr[a.type](f);if(n!==s)for(let h=0;h<f;h++){const p=l+h;u[h]=t[i+Math.floor(p/n)*s+p%n]}Fu(u),yield{offset:a.offset+l*o,bytes:new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}}}}finish(){const e=new Uint8Array(this.size);for(const{offset:t,bytes:s}of this.pages(64*1024))e.set(s,t);return e.buffer}}class no{constructor(e){this.buffer=e}buffer;end=0;read({type:e,offset:t,length:s}){const i=qr[e],n=i.BYTES_PER_ELEMENT;if(t!==Ou(this.end,n)||t+s*n>this.buffer.byteLength)throw new RangeError("Invalid scene binary range at "+t);this.end=t+s*n;const a=new i(this.buffer.slice(t,this.end));return Fu(a),a}finish(){if(this.end!==this.buffer.byteLength)throw new RangeError("Unused scene binary data")}}function ir(r,e,t,s){return{kind:r,ctor:e,write(i,n){return t(i,n)},read(i){const n=s(i);return n instanceof Ai&&"shadow"in i&&Object.assign(n.shadow,i.shadow),n}}}function ai({color:r,intensity:e,shadow:t},s){return{node:s,color:[r.r,r.g,r.b],intensity:e,shadow:{...t.areaAngle===void 0?{}:{areaAngle:t.areaAngle},...t.sourceRadius===void 0?{}:{sourceRadius:t.sourceRadius},mapSize:t.mapSize,filter:t.filter,angularRadius:t.angularRadius,maxFilterRadius:t.maxFilterRadius,pcssSamples:t.pcssSamples,contactLength:t.contactLength,contactSteps:t.contactSteps,bias:t.bias,normalBias:t.normalBias,near:t.near,maxDistance:t.maxDistance,cascades:t.cascades,splitLambda:t.splitLambda,casterMargin:t.casterMargin,cache:t.cache}}}const Pr=([r,e,t])=>new tt().setRGB(r,e,t),ju=[ir("perspective",gr,({near:r,far:e,zoom:t,fov:s,aspect:i,filmGauge:n},a)=>({kind:"perspective",node:a,near:r,far:e,zoom:t,fov:s,aspect:i,filmGauge:n}),r=>{const e=new gr(r.fov,r.aspect,r.near,r.far);return e.filmGauge=r.filmGauge,e.zoom=r.zoom,e.updateProjectionMatrix(),e}),ir("orthographic",cs,({near:r,far:e,zoom:t,left:s,right:i,top:n,bottom:a},o)=>({kind:"orthographic",node:o,near:r,far:e,zoom:t,left:s,right:i,top:n,bottom:a}),r=>{const e=new cs(r.left,r.right,r.top,r.bottom,r.near,r.far);return e.zoom=r.zoom,e.updateProjectionMatrix(),e}),ir("directional",jr,(r,e)=>({...ai(r,e),kind:"directional"}),r=>new jr(Pr(r.color),r.intensity)),ir("hemisphere",Ha,(r,e)=>{const{r:t,g:s,b:i}=r.groundColor;return{...ai(r,e),kind:"hemisphere",ground:[t,s,i]}},r=>new Ha(Pr(r.color),Pr(r.ground),r.intensity)),ir("point",ur,(r,e)=>({...ai(r,e),kind:"point",distance:r.distance}),r=>new ur(Pr(r.color),r.intensity,r.distance)),ir("spot",hr,(r,e)=>({...ai(r,e),kind:"spot",distance:r.distance,angle:r.angle,penumbra:r.penumbra,iesRotation:r.iesRotation}),r=>{const e=new hr(Pr(r.color),r.intensity,r.distance,r.angle,r.penumbra);return e.iesRotation=r.iesRotation,e}),ir("area",dr,(r,e)=>({...ai(r,e),kind:"area",distance:r.distance,width:r.width,height:r.height,samples:r.samples,integration:r.integration}),r=>{const e=new dr(Pr(r.color),r.intensity,r.width,r.height);return e.distance=r.distance,e.samples=r.samples,e.integration=r.integration,e})];function $g(r,e){if(r.kind==="perspective"||r.kind==="orthographic"){if(!(r.kind==="perspective"?r.near>0&&r.fov>0&&r.fov<180&&r.aspect>0&&r.filmGauge>0:r.near>=0&&r.right>r.left&&r.top>r.bottom)||r.far<=r.near||r.zoom<=0)throw new RangeError("Invalid scene camera "+r.node);return}const t=r.shadow;if(r.intensity<0||"distance"in r&&r.distance<0||r.kind==="area"&&(r.width<=0||r.height<=0)||r.kind==="spot"&&(r.angle<=0||r.angle>Math.PI/2||r.penumbra<0||r.penumbra>1)||t.areaAngle!==void 0&&(r.kind!=="area"||t.areaAngle<=0||t.areaAngle>=Math.PI/2)||e&&(r.kind==="area"&&(t.areaAngle===void 0||r.integration==="ltc"||t.filter==="pcss"||t.contactLength!==0)||r.kind==="hemisphere"||r.kind==="spot"&&r.angle>=Math.PI/2||"distance"in r&&r.distance>0&&r.distance<=t.near)||t.sourceRadius!==void 0&&(t.sourceRadius<0||!Number.isFinite(Math.fround(t.sourceRadius))||r.kind!=="point"&&r.kind!=="spot")||t.mapSize<8||t.near<=0||t.maxDistance<=t.near||t.cascades<1||t.cascades>4||t.splitLambda<0||t.splitLambda>1||t.casterMargin<0||t.contactLength<0||t.contactSteps<4||t.contactSteps>64||t.angularRadius<0||t.angularRadius>Math.PI/4||t.maxFilterRadius<1||t.maxFilterRadius>32)throw new RangeError("Invalid scene light "+r.node)}function _g(r){const e=new Map(r.nodes.map(i=>[i.id,i])),t=new Set(r.materials.map(i=>i.id)),s=new Set;for(const i of r.components){const n=e.get(i.node);if(!n||s.has(i.node))throw new Error("Unknown or duplicate scene component "+i.node);if(s.add(i.node),i.kind==="slots"){if(n.type!=="Mesh"&&n.type!=="SkinnedMesh"||!i.materials.length||i.materials[0]!==n.material||i.materials.some(a=>!t.has(a)))throw new Error("Invalid scene material slots "+i.node)}else{if(n.type!=="Object3D")throw new Error("Invalid scene component owner "+i.node);$g(i,n.castShadow)}}}function Ys(r,e,t){if(e<0)throw new RangeError("Scene exceeds byte budget");const s=qg(r,"json"),i=JSON.stringify(r);if(i.length>e||new TextEncoder().encode(i).length>e)throw new RangeError("Scene exceeds byte budget");const n=new Set;function a(c){if(n.has(c))throw new Error("Duplicate scene ID "+c);n.add(c)}for(const c of[s.nodes,s.geometries,s.materials,s.textures,s.images,s.prefabs])for(const{id:l}of c)a(l);if(s.version!==2){for(const{id:f}of s.rig.skeletons)a(f);const c=new Set,l=t&&new Set(t);for(const{name:f}of s.extensions){if(l&&!l.has(f))throw new Error("Disallowed scene extension "+f);if(!f.trim()||c.has(f))throw new Error("Invalid or duplicate scene extension "+f);c.add(f)}}const o=new Set;for(const c of s.instances){if(o.has(c.root))throw new Error("Duplicate scene ID "+c.root);if(o.add(c.root),!c.nodes.some(l=>l.id===c.root))throw new Error("Missing prefab root "+c.root);for(const{id:l}of c.nodes)a(l)}if("components"in s&&_g(s),"features"in s){const c=new Map(s.nodes.map(p=>[p.id,p.type])),l=new Set(s.components.map(p=>p.node)),f=new Set(c.keys());for(const p of s.instances)for(const d of p.nodes)f.add(d.id);const u=new Set([...s.extensions,...s.plugins].map(p=>p.name)),h=new Map;for(const p of s.features){if(!p.type.trim()||u.has(p.type)||!p.version||!f.has(p.owner))throw new Error("Invalid feature owner or type "+p.type);if(p.type==="lumesh.decal"&&(p.kind!=="component"||p.owner!==s.scene.root||!p.required))throw new Error("Invalid scene decal owner");if(t&&!["lumesh.decal","lumesh.animation","lumesh.animationTarget"].includes(p.type)&&!t.includes(p.type))throw new Error("Disallowed scene extension "+p.type);const d=[p.kind,p.version,p.required].join("/");if(h.has(p.type)&&d!==h.get(p.type))throw new Error("Mixed feature versions "+p.type);if(h.set(p.type,d),p.kind==="node"){if(p.id!==p.owner||l.has(p.owner)||c.get(p.owner)!=="Object3D")throw new Error("Invalid custom node "+p.owner);l.add(p.owner)}else a(p.id)}if(s.version===8){let p=function(b,S){if(l.has(b)||(S==="material"?!y.has(b):c.get(b)!==S))throw new Error("Invalid or duplicate special owner "+b);l.add(b)};const d=s.special,m=new Map(s.nodes.map(b=>[b.id,new Set(b.children)])),g=new Set(s.images.map(b=>b.id));for(const b of s.cubes)g.delete(b.source);const v=new Map(s.textures.map(b=>[b.id,b])),y=new Set(s.materials.map(b=>b.id)),w=new Set(s.geometries.map(b=>b.id));for(const b of d.draws)p(b.node,"Mesh");for(const b of d.surfaces)if(p(b.material,"material"),b.map&&!v.has(b.map))throw new Error("Missing material texture");for(const b of d.lods){p(b.node,"Object3D");const S=new Set,M=new Set;for(const{mesh:k,error:E}of b.levels){if(!m.get(b.node)?.has(k)||E<0||S.has(E)||M.has(k)||c.get(k)!=="Mesh")throw new Error("Invalid LOD level");M.add(k),S.add(E)}}for(const b of d.trees)if(p(b.node,"Object3D"),!b.sources.length||new Set(b.sources).size!==b.sources.length||b.error<0||!m.get(b.node)?.has(b.proxy)||c.get(b.proxy)!=="Mesh"||b.sources.some(S=>S===b.proxy||c.get(S)!=="Mesh"))throw new Error("Invalid HLOD source");for(const b of d.chains)if(!g.delete(b.source)||new Set(b.views).size!==b.views.length||b.views.some(S=>!b.format||v.get(S)?.source!==b.source||v.get(S)?.dataTexture))throw new Error("Invalid texture mip chain");const x=new Map;for(const b of d.factories){const S=b.kind+"/"+b.version;if(x.has(b.type)&&x.get(b.type)!==S)throw new Error("Mixed factory versions "+b.type);if(x.set(b.type,S),p(b.owner,b.kind==="material"?"material":"Object3D"),t&&!t.includes(b.type))throw new Error("Disallowed scene factory "+b.type);if(!b.version||!b.type.trim()||h.has(b.type)||u.has(b.type)||new Set(b.resources.map(M=>M.name)).size!==b.resources.length||b.resources.some(M=>!M.name||!(v.has(M.id)||w.has(M.id)||b.kind==="node"&&y.has(M.id))))throw new Error("Invalid scene factory "+b.type)}for(const b of d.billboardGeometries)if(!w.delete(b))throw new Error("Invalid billboard geometry")}for(const p of s.features)for(const d of Zn(p))if(d&&typeof d=="object"&&"ref"in d&&!n.has(d.ref))throw new Error("Broken feature reference "+p.type+" -> "+d.ref)}if("plugins"in s){const c=new Set(s.extensions.map(d=>d.name));for(const d of s.plugins){if(!d.name.trim()||c.has(d.name)||!d.version)throw new Error("Invalid scene plugin "+d.name);if(t&&!t.includes(d.name))throw new Error("Disallowed scene extension "+d.name);if(c.add(d.name),new Set(d.dependencies).size!==d.dependencies.length||d.dependencies.some(m=>!n.has(m)))throw new Error("Invalid scene plugin dependencies "+d.name)}const l=new Set(s.materials.map(d=>d.id));for(const d of s.raster)if(!l.delete(d.material)||d.colorWriteMask>15||(d.polygonOffsetUnits|0)!==d.polygonOffsetUnits||!Number.isFinite(Math.fround(d.polygonOffsetFactor)))throw new Error("Invalid raster state "+d.material);const f=new Set(s.nodes.map(d=>d.id));for(const d of s.affine)if(!f.delete(d.node))throw new Error("Invalid affine node "+d.node);const u=new Set(s.materials.filter(d=>d.standard).map(d=>d.id)),h=new Set(s.components.filter(d=>d.kind==="spot").map(d=>d.node)),p=new Set(s.images.map(d=>d.id));for(const d of s.physical)if(!u.delete(d.material))throw new Error("Invalid physical material "+d.material);for(const d of s.profiles)if(!h.delete(d.node))throw new Error("Invalid spot profile "+d.node);for(const d of s.cubes)if(!p.delete(d.source))throw new Error("Invalid cube source "+d.source)}if("variants"in s){const c=new Set(s.prefabs.map(f=>f.id)),l=new Set;for(const f of s.variants)if(!c.has(f.prefab))throw new Error("Unknown variant prefab "+f.prefab);for(const f of s.playback){if(!o.has(f.root)||l.has(f.root)||f.variant===null&&!f.blend)throw new Error("Invalid or duplicate prefab playback "+f.root);l.add(f.root)}}for(const c of s.nodes)if(Math.abs(Math.hypot(...c.quaternion)-1)>1e-5)throw new Error("Invalid scene quaternion "+c.id);return s}const yi=64*1024;function zs(r,e=1,t,s=!1){const i=[];let n=0;function a(o,c){const l=qr[c.type].BYTES_PER_ELEMENT,f=c.length*l;if(s&&(c.offset=Math.ceil(n/l)*l),c.offset!==Math.ceil(n/l)*l)throw new RangeError("Invalid scene resource offset for "+o);const u=e===2?Math.max(1,Math.ceil(f/yi)):1;if(t!==void 0&&i.length+u>t)throw new Error("Scene resource hash count mismatch");for(let h=0;h<u;h++){const p=h*yi;i.push({owner:o,offset:c.offset+p,size:e===1?f:Math.min(yi,f-p)})}n=c.offset+f}for(const o of r.geometries){for(const c of o.attributes)a(o.id,c.data);o.index&&a(o.id,o.index)}if(r.version!==2)for(const o of r.rig.morphs)for(const c of["position","normal","tangent"])for(const l of o.channels[c]??[])l&&a(o.geometry,l.data);"world"in r&&r.world.grid&&(a(r.scene.root,r.world.grid.coefficients),r.world.grid.valid&&a(r.scene.root,r.world.grid.valid));for(const o of r.images)a(o.id,o.data);if("world"in r)for(const o of r.cubes)for(const c of o.faces)a(o.source,c);if(r.version===8)for(const{owner:o,data:c}of Gu(r.special))a(o,c);if("features"in r)for(const o of r.features)for(const c of Zn(o))c&&typeof c=="object"&&"block"in c&&a(o.id,c.block);return{blocks:i,length:n}}function Zo(r){if(r.format!=="LumeshResources"||r.version!==1&&r.version!==2||Object.keys(r).length!==4||!Array.isArray(r.hashes))throw new TypeError("Invalid scene resource manifest");const e=Ys(r.document,Number.MAX_SAFE_INTEGER);return Nu({...r,document:e},zs(e,r.version,r.hashes.length).blocks)}function Nu(r,e){const{document:t,hashes:s}=r,i=new Map;function n(h,p,d=[]){if(i.has(h))throw new Error("Duplicate scene resource "+h);const m=[...new Set(d.filter(g=>g!==null))];i.set(h,{id:h,kind:p,dependencies:m,hashes:[]})}const a=new Map;if("components"in t)for(const h of t.components)h.kind==="slots"&&a.set(h.node,h.materials);const o=new Map;if(t.version!==2){for(const h of t.rig.skeletons)n(h.id,"skeleton",h.bones);for(const h of t.rig.bindings)o.set(h.node,h.skeleton)}for(const h of t.nodes)n(h.id,"node",[...h.children,h.geometry,h.material,...a.get(h.id)??[],o.get(h.id)??null]);const c=new Map;if("variants"in t)for(const h of t.variants){const p=c.get(h.prefab)??new Set;for(const{material:d}of h.bindings)p.add(d);c.set(h.prefab,p)}for(const h of t.prefabs)n(h.id,"prefab",[h.root,...c.get(h.id)??[]]);for(const h of t.instances)n(h.root,"instance",[h.prefab]);for(const h of t.geometries)n(h.id,"geometry");for(const h of t.materials){const p=h.standard;n(h.id,"material",[h.map,h.alphaMap,h.displacementMap,...p?[p.roughnessMap,p.metalnessMap,p.normalMap,p.emissiveMap,p.aoMap,p.lightMap]:[]])}if("world"in t){const h=new Map,p=(g,v)=>{const y=i.get(g);if(!y)throw new Error("Invalid resource owner "+g);const w=h.get(g)??new Set(y.dependencies);for(const x of v)x&&w.add(x);h.set(g,w)},d=new Map;for(const g of t.instances)for(const v of g.nodes)d.set(v.id,g.root);if("features"in t)for(const g of t.features){g.kind==="component"&&(n(g.id,"component"),p(d.get(g.owner)??g.owner,[g.id]));const v=Zn(g).flatMap(y=>y&&typeof y=="object"&&"ref"in y?[d.get(y.ref)??y.ref]:[]);p(g.id,v)}if(t.version===8){for(const g of t.special.surfaces)p(g.material,[g.map]);for(const g of t.special.factories)p(g.owner,g.resources.map(v=>v.id));for(const g of t.special.trees)p(g.node,g.sources)}const m=t.plugins.flatMap(g=>g.dependencies.map(v=>d.get(v)??v));p(t.scene.root,[t.world.environment,...t.world.probes.map(g=>g.map),...m]);for(const g of t.physical)p(g.material,g.maps);for(const[g,v]of h)i.get(g).dependencies=[...v]}for(const h of t.textures)n(h.id,"texture",[h.source]);for(const h of t.images)n(h.id,"image");for(const h of i.values())for(const p of h.dependencies)if(!i.has(p))throw new Error("Broken scene resource link "+h.id+" -> "+p);const l=new Map(t.nodes.map(h=>[h.id,h.children])),f=new Set;function u(h,p){if(p>256||f.has(h))throw new Error("Cycle or repeated scene child "+h);f.add(h);const d=l.get(h);if(d)for(const m of d)u(m,p+1);else if(i.get(h)?.kind!=="instance")throw new Error("Invalid scene child "+h)}u(t.scene.root,0);for(const h of t.prefabs)u(h.root,0);for(const h of l.keys())if(!f.has(h))throw new Error("Unreachable scene record "+h);if(s.length!==e.length)throw new Error("Scene resource hash count mismatch");return e.forEach(({owner:h},p)=>{if(typeof s[p]!="string"||!/^sha256:[0-9a-f]{64}$/.test(s[p]))throw new TypeError("Invalid scene resource hash "+h);const d=i.get(h);if(!d)throw new Error("Missing scene resource owner "+h);d.hashes.push(s[p])}),i}async function Ds(r,e){e?.throwIfAborted();const t=await crypto.subtle.digest("SHA-256",r);return e?.throwIfAborted(),"sha256:"+Array.from(new Uint8Array(t),s=>s.toString(16).padStart(2,"0")).join("")}function Jo(r,e){if(!Number.isSafeInteger(e)||e<0)throw new RangeError("Invalid scene budget");Zo(r);const{blocks:t,length:s}=zs(r.document,r.version,r.hashes.length);Qo(r,s,e);const i=new Map;return t.forEach(({size:n},a)=>{const o=r.hashes[a];if(i.has(o)&&i.get(o)!==n)throw new Error("Conflicting resource lengths "+o);i.set(o,n)}),i}function Qo(r,e,t){if(e>t||new TextEncoder().encode(JSON.stringify(r)).length>t-e)throw new RangeError("Scene resources exceed byte budget")}async function Hg(r,e,t,s){const{manifest:i,unique:n}=await qu(r,e,t,s);return Vu(i,n)}function Vu(r,e){const{blocks:t,length:s}=zs(r.document,r.version,r.hashes.length);if(tc(r,e)!==r.document.checksum)throw new Error("Scene binary checksum mismatch");const i=new Map;r.hashes.forEach((o,c)=>i.set(o,c));let n=0;const a=new no({byteLength:s,slice(o=0,c=s){const l=new Uint8Array(c-o);let f=o;do{const u=t[n];if(!u||f!==u.offset||f+u.size>c)throw new Error("Invalid scene page range");const h=r.hashes[n];l.set(new Uint8Array(e.get(h)),f-o),i.get(h)===n&&e.delete(h),n++,f+=u.size}while(f<c);return l.buffer}});return{json:r.document,binary:a}}async function qu(r,e,t,s){const{json:i,blocks:n}=r;if(!i||i.format!=="LumeshResources"||i.version!==1&&i.version!==2||Object.keys(i).length!==4||!Array.isArray(i.hashes)||!(n instanceof Map))throw new TypeError("Invalid scene resource archive");const a=t(structuredClone(i.document),e),{blocks:o,length:c}=zs(a,i.version,i.hashes.length);if(i.hashes.length!==o.length)throw new Error("Scene resource hash count mismatch");const l=Array.from(i.hashes),f={...i,document:a,hashes:l};Qo(f,c,e),Nu(f,o);const u=new Map;for(const[h,p]of o.entries()){const d=l[h],m=n.get(d);if(!(m instanceof ArrayBuffer)||m.byteLength!==p.size)throw new Error("Missing or invalid scene resource "+p.owner+" "+d);u.has(d)||u.set(d,m.slice(0))}if(u.size!==n.size)throw new Error("Unreferenced scene resource block");for(const[h,p]of u)if(await Ds(p,s)!==h)throw new Error("Scene resource hash mismatch "+h);return{manifest:f,spans:o,unique:u,length:c}}async function ec(r,e,t){const{manifest:s,unique:i}=await qu(r,e,Ys,t);if(tc(s,i)!==s.document.checksum)throw new Error("Scene revision checksum mismatch");return{manifest:s,blocks:i}}function tc(r,e){const t=zs(r.document,r.version,r.hashes.length).blocks;let s=Cs(new ArrayBuffer(0)),i=0;for(const[n,a]of t.entries())i!==a.offset&&(s=Cs(new ArrayBuffer(a.offset-i),s)),s=Cs(e.get(r.hashes[n]),s),i=a.offset+a.size;return s}function Yg(r,e){const t=r.document,s=Zo(r),i=t.nodes.find(g=>g.id===t.scene.root),n=new Set(i.children);if(!Array.isArray(e)||e.some(g=>!n.has(g))||new Set(e).size!==e.length)throw new Error("Invalid scene branch selection");const a=new Map;for(const g of t.nodes)for(const v of g.children)a.set(v,g.id);const o=new Map;for(const g of t.instances)for(const v of g.nodes)o.set(v.id,g.root);const c=new Set,l=[i.id,...e];if("plugins"in t)for(const g of t.plugins)for(const v of g.dependencies)l.push(o.get(v)??v);for(;l.length;){const g=l.pop();if(c.has(g))continue;c.add(g);const v=a.get(g);v&&l.push(v);for(const y of s.get(g).dependencies)(g!==i.id||!n.has(y))&&l.push(y)}const f=g=>c.has(g),u=g=>f(g.id),h=g=>f(g.node),p=g=>f(g.material),d=g=>f(g.source),m=zs(t,r.version,r.hashes.length).blocks;if(r.hashes=r.hashes.filter((g,v)=>f(m[v].owner)),i.children=i.children.filter(f),t.nodes=t.nodes.filter(u),t.geometries=t.geometries.filter(u),t.materials=t.materials.filter(u),t.images=t.images.filter(u),t.textures=t.textures.filter(u),t.prefabs=t.prefabs.filter(u),t.instances=t.instances.filter(g=>f(g.root)),"rig"in t){const g=t.rig;g.skeletons=g.skeletons.filter(u),g.bindings=g.bindings.filter(h),g.morphs=g.morphs.filter(v=>f(v.geometry)),g.weights=g.weights.filter(h)}if("variants"in t&&(t.variants=t.variants.filter(g=>f(g.prefab)),t.playback=t.playback.filter(g=>f(g.root))),"components"in t&&(t.components=t.components.filter(h)),"world"in t&&(t.physical=t.physical.filter(p),t.profiles=t.profiles.filter(h),t.cubes=t.cubes.filter(d),t.affine=t.affine.filter(h),t.raster=t.raster.filter(p)),"features"in t&&(t.features=t.features.filter(u)),"special"in t){const g=t.special;g.draws=g.draws.filter(h),g.lods=g.lods.filter(h),g.trees=g.trees.filter(h),g.surfaces=g.surfaces.filter(p),g.billboardGeometries=g.billboardGeometries.filter(f),g.factories=g.factories.filter(v=>f(v.owner)),g.chains=g.chains.filter(d);for(const v of g.chains)v.views=v.views.filter(f)}zs(t,r.version,r.hashes.length,!0)}const ys=56,Wu=1213418828,as=1024*1024,Xg=new TextEncoder;function Vt(r,e,t=0){if(!Number.isSafeInteger(r)||r<t)throw new RangeError("Invalid package "+e);return r}function $u(r){return{total:Vt(r.maxPackageBytes??16*1024*as,"size limit",ys),directory:Vt(r.maxDirectoryBytes??32*as,"directory limit",1),scene:Vt(r.maxSceneBytes??256*as,"scene limit"),entry:Vt(r.maxEntryBytes??256*as,"entry limit"),chunk:Vt(r.maxChunkBytes??4*as,"chunk limit",1)}}function _u(r,e,t){const s=Jo(r,t.scene);if(!Array.isArray(e))throw new TypeError("Invalid package cells");const i=new Set;for(const n of e){if(!n||typeof n.id!="string"||!n.id||i.has(n.id)||!Array.isArray(n.bounds)||n.bounds.length!==6||!n.bounds.every(Number.isFinite)||!Number.isFinite(n.error)||n.error<0||!Array.isArray(n.dependencies))throw new Error("Invalid package cell");if(i.add(n.id),cg(n),n.proxy.hash!==e[0].proxy.hash||n.proxy.url!==e[0].proxy.url||n.bounds.some((a,o)=>o<3&&a>n.bounds[o+3]))throw new Error("Invalid package proxy or bounds");for(const a of[n.proxy,n.coarse,n.detail]){if(a===void 0)continue;const o="sha256:"+a.hash;if(s.has(o)&&s.get(o)!==a.bytes)throw new Error("Conflicting cell packet size");s.set(o,a.bytes)}}for(const n of s.values())if(n>t.entry)throw new RangeError("Package entry exceeds budget");return s}function Kg(r){return"sha256:"+Array.from(r,e=>e.toString(16).padStart(2,"0")).join("")}async function Jn(r,e={}){const t=$u(e),{signal:s,compression:i="raw",streaming:n}=e;s?.throwIfAborted();const a=Vt(e.chunkBytes??Math.min(t.chunk,128*1024),"chunk size",1);if(a>t.chunk||a>2147483647||!["raw","lz4"].includes(i))throw new RangeError("Invalid package codec or chunk size");const o={manifest:structuredClone(r.json),entries:[],cells:structuredClone([...n?.cells??[]])},c=_u(o.manifest,o.cells,t);if(e.worker){const m=new Map,g=new Map;for(const[S,M]of c){const k=r.blocks.get(S)??n?.packets.get(S.slice(7));if(!(k instanceof ArrayBuffer)||k.byteLength!==M)throw new Error("Missing package entry "+S);r.blocks.has(S)?m.set(S,k.slice(0)):g.set(S.slice(7),k.slice(0))}const v={json:o.manifest,blocks:m},{signal:y,worker:w,onWorkerFallback:x,...b}=e;return n&&(b.streaming={cells:o.cells,packets:g}),ku(e,{kind:"package",archive:v,options:b},()=>Jn(v,{...b,signal:s}))}const l=[];let f=0,u=0;for(const[m,g]of c){const v=r.blocks.get(m)??n?.packets.get(m.slice(7));if(!(v instanceof ArrayBuffer)||v.byteLength!==g)throw new Error("Missing package entry "+m);const y=v.slice(0);if(await Ds(y,s)!==m)throw new Error("Package entry hash mismatch "+m);const w=[];for(let x=0;x<g;x+=a){if(++u>t.directory/32)throw new RangeError("Package directory exceeds budget");const b=new Uint8Array(y,x,Math.min(a,g-x)),S=i==="lz4"&&b.length>=13?hg(b):b,M=S.length<b.length?S:b;if(w.push({offset:f,stored:M.length,size:b.length,codec:M===b?"raw":"lz4"}),f+=M.length,f>t.total)throw new RangeError("Package exceeds budget");l.push(M)}o.entries.push({hash:m,size:g,chunks:w})}const h=Xg.encode(JSON.stringify(o)),p=ys+h.length+f;if(h.length>t.directory||p>t.total)throw new RangeError("Package or directory exceeds budget");const d=new DataView(new ArrayBuffer(ys));return d.setUint32(0,Wu,!0),d.setUint32(4,1,!0),d.setBigUint64(8,BigInt(p),!0),d.setBigUint64(16,BigInt(h.length),!0),new Uint8Array(d.buffer,24).set(new Uint8Array(await crypto.subtle.digest("SHA-256",h))),s?.throwIfAborted(),new Blob([d.buffer,h,...l],{type:"application/octet-stream"})}function Zg(r,e,t){const s=_u(r.manifest,r.cells,t);if(!Array.isArray(r.entries)||r.entries.length!==s.size)throw new Error("Invalid package directory");let i=0;for(const n of r.entries){if(!s.has(n.hash)||s.get(n.hash)!==n.size||!Array.isArray(n.chunks))throw new Error("Invalid or duplicate package entry");s.delete(n.hash);let a=0;for(const o of n.chunks){if(o.offset!==i||Vt(o.size,"chunk length",1)>t.chunk||Vt(o.stored,"stored length",1)>t.chunk||!(o.codec==="raw"?o.stored===o.size:o.codec==="lz4"&&o.stored<o.size))throw new RangeError("Invalid package chunk or overlap");if(a+=o.size,i+=o.stored,a>n.size||i>e)throw new RangeError("Package chunk overrun")}if(a!==n.size)throw new RangeError("Package entry length mismatch")}if(i!==e)throw new RangeError("Package payload length mismatch")}class Qn{constructor(e,t,s,i,n,a){this.provider=e,this.directory=t,this.start=s,this.total=i,this.cacheLimit=n,this.activeLimit=a;for(const o of t.entries)this.entries.set(o.hash,o);this.transferred=s}provider;directory;start;total;cacheLimit;activeLimit;entries=new Map;cache=new Map;pending=new so;cached=0;active=0;closed=new AbortController;requests=2;transferred;peak=0;static async open(e,t={}){const{signal:s}=t,i=$u(t),n=Vt(t.maxCacheBytes??32*as,"cache limit"),a=Vt(t.maxInFlightBytes??272*as,"in-flight limit"),o=new DataView((await _s(e,{signal:s,maxBytes:ys,range:{offset:0,length:ys}})).buffer);if(o.getUint32(0,!0)!==Wu||o.getUint32(4,!0)!==1)throw new Error("Unknown Lumesh package version");const c=Vt(Number(o.getBigUint64(8,!0)),"length",ys),l=Vt(Number(o.getBigUint64(16,!0)),"directory length",1);if(c>i.total||l>i.directory||l>c-ys)throw new RangeError("Package header exceeds budget");const f=await _s(e,{signal:s,maxBytes:l,totalBytes:c,range:{offset:ys,length:l}});if(await Ds(f.buffer,s)!==Kg(new Uint8Array(o.buffer,24)))throw new Error("Package directory hash mismatch");const u=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(f));return Zg(u,c-ys-l,i),new Qn(e,u,ys+l,c,n,a)}get manifest(){return structuredClone(this.directory.manifest)}get cells(){return structuredClone(this.directory.cells)}get stats(){return{requests:this.requests,transferredBytes:this.transferred,cacheBytes:this.cached,activeBytes:this.active,peakReservedBytes:this.peak,entries:this.entries.size}}cacheEntry(e,t){if(!(!t.byteLength||t.byteLength>this.cacheLimit||this.cache.has(e))){for(;this.cached+t.byteLength>this.cacheLimit;){const s=this.cache.keys().next().value;this.cached-=this.cache.get(s).byteLength,this.cache.delete(s)}this.cache.set(e,t),this.cached+=t.byteLength}}async fetch(e,t){const s=e.chunks.reduce((n,a)=>Math.max(n,a.stored*2+a.size),0),i=e.size+s;if(i>this.activeLimit-this.active)throw new RangeError("Package in-flight budget exceeded");this.active+=i,this.peak=Math.max(this.peak,this.active);try{const n=new Uint8Array(e.size);let a=0;for(const o of e.chunks){t.throwIfAborted(),this.requests++;const c=await _s(this.provider,{signal:t,maxBytes:o.stored,totalBytes:this.total,range:{offset:this.start+o.offset,length:o.stored}});this.transferred+=c.length,n.set(o.codec==="raw"?c:Ml(c,o.size),a),a+=o.size}if(await Ds(n.buffer,t)!==e.hash)throw new Error("Package entry hash mismatch "+e.hash);return this.cacheEntry(e.hash,n.buffer),{bytes:n.buffer,dispose(){}}}finally{this.active-=i}}async read(e,t){this.closed.signal.throwIfAborted(),t?.throwIfAborted();const s=this.entries.get(e);if(!s)throw new Error("Missing package entry "+e);const i=this.cache.get(e);if(i)return this.cache.delete(e),this.cache.set(e,i),i.slice(0);const n=this.closed.signal,a=await this.pending.acquire(e,o=>this.fetch(s,o),t?AbortSignal.any([n,t]):n);try{return n.throwIfAborted(),t?.throwIfAborted(),a.value.bytes.slice(0)}finally{a.release()}}async archive(e){this.closed.signal.throwIfAborted(),e?.throwIfAborted();const t=this.manifest,s=new Map;for(const i of new Set(t.hashes))s.set(i,await this.read(i,e));return{json:t,blocks:s}}async select(e,t,s=256*as,i){this.closed.signal.throwIfAborted(),t?.throwIfAborted();const n=this.manifest;e&&Yg(n,e),Ys(n.document,s,i);const a=Jo(n,s),o=new Map,c=t?AbortSignal.any([t,this.closed.signal]):this.closed.signal,l=Array.from(a.keys(),f=>this.entries.get(f));for(let f=0;f<l.length;){c.throwIfAborted();const u=l[f],h=u.chunks[0]?.offset;let p=f,d=0,m=0;for(;p<l.length&&p-f<128;){const g=l[p],v=g.chunks[0];if(g.chunks.length!==1||this.cache.has(g.hash)||v.offset!==h+d||d+v.stored>as||m+v.stored*2+v.size*3>this.activeLimit-this.active)break;d+=v.stored,m+=v.stored*2+v.size*3,p++}if(p-f<2){o.set(u.hash,await this.read(u.hash,c)),f++;continue}this.active+=m,this.peak=Math.max(this.peak,this.active);try{this.requests++;const g=await _s(this.provider,{signal:c,maxBytes:d,totalBytes:this.total,range:{offset:this.start+h,length:d}});this.transferred+=g.length;const v=l.slice(f,p).map(w=>{const x=w.chunks[0],b=x.offset-h,S=x.codec==="raw"?g.slice(b,b+x.stored):Ml(g.subarray(b,b+x.stored),x.size);return{hash:w.hash,bytes:S.buffer}}),y=await Promise.all(v.map(w=>Ds(w.bytes,c)));c.throwIfAborted();for(const[w,x]of v.entries()){if(x.hash!==y[w])throw new Error("Package entry hash mismatch "+x.hash);this.cacheEntry(x.hash,x.bytes),o.set(x.hash,this.cache.has(x.hash)?x.bytes.slice(0):x.bytes)}}finally{this.active-=m}f=p}return c.throwIfAborted(),e&&(n.document.checksum=tc(n,o)),{json:n,blocks:o}}async repack(e={}){const t=await this.archive(e.signal),s=this.cells,i=new Map;for(const n of s)for(const a of[n.proxy,n.coarse,n.detail])a&&!i.has(a.hash)&&i.set(a.hash,await this.read("sha256:"+a.hash,e.signal));return Jn(t,{...e,streaming:{cells:s,packets:i}})}openCells(e,t,s){const i=async(n,a)=>lg(await this.read("sha256:"+n.hash,a),n,a);return $o.open(e,this.cells,t,{signal:s,loadProxy:i,loadDetail:(n,a)=>i(n.detail,a)})}dispose(){this.closed.abort(),this.cache.clear(),this.cached=0}}async function j0(r,e,t={}){const{maxBytes:s=256*as,maxManifestBytes:i=32*as,signal:n}=t;Vt(s,"loose file budget");const a=await _s(r,{maxBytes:Math.min(i,s),signal:n}),o=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(a)),c=Jo(o,s),l=new Map;let f=s-a.length;for(const[u,h]of c){if(h>f)throw new RangeError("Scene resource budget exceeded");n?.throwIfAborted();const p=await _s(e(u),{maxBytes:h,expectedBytes:h,signal:n});if(await Ds(p.buffer,n)!==u)throw new Error("Loose resource hash mismatch");l.set(u,p.buffer),f-=h}return{json:o,blocks:l}}const Bl=r=>r instanceof Error?r.message:String(r);function Hu(r){const e=new Map;for(const t of r.cells)for(const s of[t.proxy,t.coarse,t.detail])if(s){const i="sha256:"+s.hash;e.has(i)||e.set(i,new Set),e.get(i).add(t.id)}return e}async function N0(r,e={}){const{signal:t}=e,s={ok:!1,checked:0,issues:[]};let i;try{i=await Qn.open(r,e);const n=i.manifest;s.sceneVersion=n.document.version,s.manifestVersion=n.version;const a=Hu(i);for(const p of Zo(n).values())for(const d of p.hashes)a.has(d)||a.set(d,new Set),a.get(d).add(p.id);const o=new Set,c=new Set,l=async p=>{if(!c.has(p)){o.has(p)||(s.checked++,o.add(p));try{return await i.read(p,t)}catch(d){t?.throwIfAborted(),c.add(p),s.issues.push({kind:"resource",hash:p,owners:[...a.get(p)],message:Bl(d)})}}};let f=2166136261,u=0;const h=zs(n.document,n.version,n.hashes.length).blocks;for(const[p,d]of h.entries()){const m=await l(n.hashes[p]);!c.size&&m&&(d.offset!==u&&(f=Cs(new ArrayBuffer(d.offset-u),f)),f=Cs(m,f),u=d.offset+d.size)}!c.size&&f!==n.document.checksum&&s.issues.push({kind:"checksum",message:"Scene binary checksum mismatch"});for(const p of a.keys())o.has(p)||await l(p);s.ok=!s.issues.length}catch(n){t?.throwIfAborted(),s.issues.push({kind:"directory",message:Bl(n)})}finally{i?.dispose()}return s}async function V0(r,e,t={}){const{signal:s}=t,i=await Qn.open(r,t);try{const n=i.manifest,a=new Map,o=new Map,c=[];async function l(u){try{return await i.read(u,s)}catch(h){s?.throwIfAborted();const p=(await e(u,s))?.slice(0);if(s?.throwIfAborted(),!p||await Ds(p,s)!==u)throw new Error("Missing or invalid replacement "+u,{cause:h});return c.push(u),p}}for(const u of new Set(n.hashes))a.set(u,await l(u));for(const u of Hu(i).keys())o.set(u.slice(7),a.get(u)??await l(u));return await ec({json:n,blocks:a},t.maxSceneBytes??256*1024*1024,s),{file:await Jn({json:n,blocks:a},{...t,streaming:{cells:i.cells,packets:o}}),recovered:c}}finally{i.dispose()}}async function q0(r,{maxBytes:e=256*1024*1024,signal:t}={}){const{manifest:s,blocks:i}=await ec(r,e,t);if(s.version===1)return{json:s,blocks:i};const n=new Map,a=[];let o=0;for(const c of zs(s.document).blocks){const l=new Uint8Array(c.size);let f=0;do{const h=i.get(s.hashes[o++]);l.set(new Uint8Array(h),f),f+=h.byteLength}while(f<c.size);const u=await Ds(l.buffer,t);a.push(u),n.has(u)||n.set(u,l.buffer)}return{json:{...s,version:1,hashes:a},blocks:n}}const Pl=new WeakMap;class Jg{codecs=new Map;register(e){const{name:t,version:s}=e;if(typeof t!="string"||!t.trim()||!Number.isInteger(s)||s<1||s>4294967295||typeof e.read!="function"||typeof e.write!="function")throw new TypeError("Invalid scene extension codec");if(this.codecs.has(t))throw new Error("Duplicate scene extension codec "+t);const i={name:t,version:s,required:!!e.required,read:e.read.bind(e),write:e.write.bind(e),migrate:e.migrate?.bind(e)};return this.codecs.set(t,i),()=>{this.codecs.get(t)===i&&this.codecs.delete(t)}}save(e,t,s){const i=new Map((Pl.get(e)??[]).map(a=>[a.name,structuredClone(a)])),n=new Set;for(const a of[...this.codecs.values()]){if(s&&!s.includes(a.name)||i.has(a.name))continue;const o=new Set,c=u=>{const h=t(u);return o.add(h),h},l=new Set,f=a.write(e,{reference:c,captureMaterial(u){if(!a.required||n.has(u))throw new Error("Invalid shader material claim "+a.name);return l.add(u),c(u)}});if(f===void 0){if(l.size)throw new Error("Missing shader material data "+a.name);continue}if(typeof f!="string")throw new TypeError("Expected scene extension text "+a.name);for(const u of l)n.add(u);i.set(a.name,{name:a.name,version:a.version,required:!!a.required,dependencies:[...o],data:f})}return{plugins:[...i.values()],captured:n}}restore(e,t,s,i){const n=new Map(this.codecs),a=[];for(const o of t){const c=n.get(o.name);if(!c||o.version>c.version||o.version<c.version&&!c.migrate){if(o.required)throw new Error("Missing required scene extension or migration "+o.name);a.push(structuredClone(o));continue}const l=new Set(o.dependencies),f=c.version===o.version?o.data:c.migrate(o.data,o.version);if(typeof f!="string")throw new TypeError("Invalid migrated extension "+o.name);c.read(e,f,{resolve(u){const h=s.get(u);if(!l.has(u)||!h)throw new Error("Undeclared scene extension dependency "+u);return h},own(u){if(typeof u?.dispose!="function")throw new TypeError("Invalid extension resource");i.includes(u)||i.push(u)}})}a.length&&Pl.set(e,a)}}const Qg={number:Ci,vector:Vr,quaternion:Es,color:xu,boolean:Hn},em=new Map(Object.entries(Qg).map(([r,e])=>[e,r]));function tm(r){const e=[],t=new Map,s=n=>(t.has(n)||t.set(n,e.push(n)-1),t.get(n)),i=Object.entries(r.states).map(([n,a])=>[n,a instanceof Hr?s(a):{...a,samples:a.samples.map(o=>({at:o.at,clip:s(o.clip)}))}]);return{initial:r.initial,parameters:r.parameters,transitions:r.transitions,fixedStep:r.fixedStep,states:i,clips:e.map(({name:n,duration:a,markers:o,tracks:c})=>({name:n,duration:a,markers:o,tracks:c.map(l=>{const f=em.get(l.constructor);if(!f||l.name.startsWith("#"))throw new Error("Unsupported animation target or track "+l.name);return{kind:f,name:l.name,size:l.size,interpolation:l.interpolation,times:Array.from(l.times),values:Array.from(l.values)}})}))}}function sm(r){const{clips:e,states:t,...s}=JSON.parse(r),i=e.map(c=>new Hr(c.name,c.duration,c.tracks.map(l=>{const{kind:f,name:u,size:h,times:p,values:d,interpolation:m}=l;if(u.startsWith("#")||!Array.isArray(p)||!Array.isArray(d)||!p.every(Number.isFinite)||!d.every(Number.isFinite))throw new Error("Invalid animation samples");if(f==="boolean"&&(m!=="STEP"||d.some(g=>g!==0&&g!==1)))throw new Error("Invalid boolean animation");switch(f){case"number":return new Ci(u,p,d,m);case"vector":return new Vr(u,p,d,m,h);case"color":return new xu(u,p,d,m);case"boolean":return new Hn(u,p,d.map(Boolean));case"quaternion":{const g=new Es(u,p,d,m);return d.every((v,y)=>Math.abs(v-g.values[y])<=4*Number.EPSILON)&&g.values.set(d),g}default:throw new Error("Invalid animation track")}}),c.markers)),n=new Set,a=c=>{if(!Number.isSafeInteger(c)||!i[c])throw new Error("Invalid animation clip index");return i[c]},o=t.map(([c,l])=>{if(!c||typeof c!="string"||n.has(c))throw new Error("Invalid animation state");n.add(c);const f=typeof l=="number"?a(l):{...l,samples:l.samples.map(u=>({at:u.at,clip:a(u.clip)}))};return[c,f]});return{...s,states:Object.fromEntries(o)}}function rm(r){r.define({type:"lumesh.animationTarget",version:1,create:()=>({}),fields:{animation:"reference",target:"reference",index:"uint32"}}),r.define({type:"lumesh.animation",version:1,create:()=>({}),fields:{graph:"string"},transient:{controller:"rebuilt from graph and resolved target bindings"},write:({graph:e})=>({graph:JSON.stringify(tm(e),(t,s)=>{if(typeof s=="number"&&!Number.isFinite(s))throw new Error("Non-finite animation data");return s})}),read:(e,t)=>{e.graph=sm(t.graph)},afterLoad(e,t){const i=r.components(t,"lumesh.animationTarget").filter(n=>n.animation===e).sort((n,a)=>n.index-a.index).map(({target:n,index:a},o)=>{if(!(n instanceof He)||a!==o)throw new Error("Invalid animation binding");return n});e.controller=new Mu(t,e.graph,i)},dispose:e=>e.controller?.stop()})}function W0(r,e,t,s=[]){const i=r.attach(e,"lumesh.animation",{graph:t,controller:new Mu(e,t,s)});return s.forEach((n,a)=>r.attach(e,"lumesh.animationTarget",{animation:i,index:a,target:n})),i}class im{constructor(e){this.reserved=e}reserved;names=new Map;classes=new Map;conflicts(e,t){return this.names.has(e)||!!t&&this.classes.has(t)}register(e){const{type:t,version:s,ctor:i}=e;if(!t?.trim()||!Number.isInteger(s)||s<1||s>4294967295||!(i.prototype instanceof He||i.prototype instanceof Te)||i.prototype instanceof ve||i.prototype===ve.prototype||this.conflicts(t,i)||this.reserved(t,i))throw new TypeError("Invalid or duplicate scene factory "+t);const n={...e,type:t,version:s,ctor:i,write:e.write.bind(e),create:e.create.bind(e),generated:e.generated?.bind(e),dispose:e.dispose?.bind(e)};return this.names.set(t,n),this.classes.set(i,n),()=>{this.names.get(t)===n&&(this.names.delete(t),this.classes.delete(i))}}forValue(e){return this.classes.get(e.constructor)}restore(e,t,s){const i=this.names.get(e.type);if(!i||i.version!==e.version)throw new Error("Missing scene factory or version "+e.type);const n=new Map(e.resources.map(o=>[o.name,t(o.id)])),a=i.create(e.data,o=>{const c=n.get(o);if(!c)throw new Error("Unknown factory dependency "+o);return c});if(!a||a.constructor!==i.ctor||(e.kind==="node"?!(a instanceof He)||a.parent:!(a instanceof Te)))throw new Error("Invalid factory result "+e.type);return e.kind==="node"&&i.dispose&&s.push({dispose:()=>i.dispose(a)}),a}}function Ji(r,e,t,s,i,n,a){const o=new Map,c=r.write(e,(l,f)=>{if(!l||o.has(l))throw new Error("Invalid factory dependency "+l);if(f instanceof wt)i.add(f);else if(f instanceof Zt)a.add(f);else if(f instanceof Te&&e instanceof He)n.add(f);else throw new Error("Invalid factory resource "+l);o.set(l,t(f))},s);if(typeof c!="string")throw new Error("Expected scene factory data "+r.type);return{owner:t(e),type:r.type,version:r.version,kind:e instanceof He?"node":"material",data:c,resources:Array.from(o,([l,f])=>({name:l,id:f}))}}const nm=["boolean","string","number","uint32","float32","vec2","vec3","color","matrix4","binary","resource","reference"];function Al(r){if(!r||typeof r!="object"||Array.isArray(r)||Object.keys(r).length>1024)throw new TypeError("Invalid scene field declarations");for(const[e,t]of Object.entries(r))if(!Uu(e)||!t||!nm.includes(typeof t=="string"?t:t.kind))throw new TypeError("Invalid scene field declaration "+e)}function am(r){return r instanceof Zt||r instanceof Te||r instanceof wt}function In(r,e,t,s){const i=e,n={};if(s){for(const a of Object.keys(i))if(!Object.hasOwn(r,a))throw new Error("Unknown scene field "+a)}for(const[a,o]of Object.entries(r)){const{kind:c,optional:l,nullable:f}=typeof o=="string"?{kind:o}:o,u=i[a];if(l&&u===void 0)continue;if(f&&u===null){n[a]=null;continue}const h=()=>{throw new TypeError("Invalid "+c+" scene field "+a)};switch(c){case"reference":(!u||typeof u!="object"||Array.isArray(u)||ArrayBuffer.isView(u))&&h();break;case"resource":am(u)||h();break;case"binary":(!ArrayBuffer.isView(u)||!Object.hasOwn(qr,u.constructor.name))&&h();break;case"boolean":typeof u!="boolean"&&h();break;case"string":typeof u!="string"&&h();break;case"number":Number.isFinite(u)||h();break;case"float32":if(typeof u!="number"||!Number.isFinite(Math.fround(u)))return h();n[a]=Math.fround(u);continue;case"uint32":(typeof u!="number"||!Number.isInteger(u)||u<0||u>4294967295)&&h();break;default:{const p=c==="matrix4"?16:c==="vec2"?2:3,d=t?u:c==="color"&&u instanceof tt?[u.r,u.g,u.b]:c==="matrix4"&&u instanceof Me?Array.from(u.elements):c==="vec3"&&u instanceof fe||c==="vec2"&&u instanceof Mi?u.toArray():h();if(!Array.isArray(d)||d.length!==p||!d.every(Number.isFinite))return h();if(!t)n[a]=d;else if(c==="matrix4"){const m=new Me;m.elements.set(d),m.elements.every(Number.isFinite)||h(),n[a]=m}else c==="color"?n[a]=new tt().setRGB(d[0],d[1],d[2]):n[a]=c==="vec3"?new fe().fromArray(d):new Mi().fromArray(d);continue}}n[a]=u}return n}const Ba=new Map(ju.map(r=>[r.ctor,r])),om=new Map(ju.map(r=>[r.kind,r])),di={type:"lumesh.decal",version:1,create:()=>({matrix:new Me,color:new tt}),fields:{matrix:"matrix4",color:"color",opacity:{kind:"number",optional:!0},priority:{kind:"number",optional:!0},minDot:{kind:"number",optional:!0},normalStrength:{kind:"number",optional:!0},layersMask:{kind:"uint32",optional:!0},receiver:{kind:"reference",optional:!0}},write(r){const{matrix:e,receiver:t,priority:s=0,opacity:i=1,minDot:n=0,normalStrength:a=0}=r;if(!e.isAffine()||!e.clone().tryInvert()||!Number.isSafeInteger(s)||![i,n,a].every(o=>o>=0&&o<=1)||t!==void 0&&!(t instanceof ve))throw new Error("Invalid deferred decal");return{...r}},afterLoad(r,e,t){if(e!==t)throw new Error("Invalid deferred decal owner");di.write(r),t.deferredDecals.push(r)}},oi=new WeakMap,Qi=new WeakMap;class cm extends Jg{factories=new im((e,t)=>this.types.has(e)||this.codecs.has(e)||this.nodes.has(t)||Ba.has(t)||t===$s||t===bs||t===Gt);types=new Map;baseNode;nodes=new Map;constructor(){super(),this.define(di),rm(this)}register(e){if(this.types.has(e.name)||this.factories.conflicts(e.name))throw new Error("Duplicate scene type "+e.name);return super.register(e)}define(e){const{type:t,version:s,node:i,fields:n,runtime:a={},transient:o={}}=e;if(typeof t!="string"||!t.trim()||!Number.isInteger(s)||s<1||s>4294967295||typeof e.create!="function")throw new TypeError("Invalid scene type");for(const[l,f]of Object.entries(e.migrations??{}))if(!/^[1-9]\d*$/.test(l)||Number(l)>=s||typeof f!="function")throw new Error("Invalid scene migration "+t);if(this.types.has(t)||this.codecs.has(t)||this.factories.conflicts(t,i))throw new Error("Duplicate scene type "+t);if(i&&(!(i.prototype instanceof He)||i.prototype instanceof ve||i===ve||i===bs||i===$s||i===Gt||Ba.has(i)||this.nodes.has(i)))throw new Error("Invalid or duplicate scene node type "+t);Al(n),Al(a);for(const l of Object.keys(n))if(Object.hasOwn(a,l))throw new Error("Duplicate runtime field "+l);for(const[l,f]of Object.entries(o))if(!f.trim()||Object.hasOwn(n,l)||Object.hasOwn(a,l))throw new Error("Invalid transient field "+l);if(i){const l=this.baseNode??=new He;for(const f of[...Object.keys(n),...Object.keys(a)])if(f in l)throw new Error("Reserved node field "+f)}const c={type:t,version:s,node:i,fields:structuredClone(n),runtime:structuredClone(a),transient:{...o},required:e.required??!0,create:e.create.bind(e),migrations:{...e.migrations},read:e.read?.bind(e),write:e.write?.bind(e),afterLoad:e.afterLoad?.bind(e),dispose:e.dispose?.bind(e)};return this.types.set(t,c),i&&this.nodes.set(i,c),()=>{this.types.get(t)===c&&(this.types.delete(t),i&&this.nodes.delete(i))}}assertCoverage(e,t){const s=this.types.get(e);if(!s)throw new Error("Unknown scene type "+e);const i=s.node?this.baseNode:null,n=Object.keys(t).filter(a=>!(i&&Object.hasOwn(i,a))&&![s.fields,s.runtime,s.transient].some(o=>Object.hasOwn(o,a)));if(n.length)throw new Error("Undeclared fields in "+e+": "+n.join(", "))}attach(e,t,s){const i=this.types.get(t);if(!i||i.node||t===di.type)throw new Error("Unknown or reserved component type "+t);return this.bind(e,t,s),s}bind(e,t,s){if(!(e instanceof He)||!s||typeof s!="object"||s instanceof He||Qi.has(s))throw new Error("Invalid or duplicate component owner "+t);const i=oi.get(e)??[];i.push({type:t,value:s}),oi.set(e,i),Qi.set(s,e)}detach(e,t){const s=oi.get(e);return!s||Qi.get(t)!==e?!1:(s.splice(s.findIndex(i=>i.value===t),1),Qi.delete(t),!0)}components(e,t){return t===di.type&&e instanceof $s?[...e.deferredDecals]:(oi.get(e)??[]).filter(s=>s.type===t).map(s=>s.value)}entries(e){const t=[...oi.get(e)??[]];if(e instanceof $s)for(const s of e.deferredDecals)t.push({type:di.type,value:s});return t}lookup(e){return this.types.get(e)}nodeType(e){return this.nodes.get(e.constructor)}writeNative(e,t){return Ba.get(e.constructor)?.write(e,t)}readNative(e){const t=om.get(e.kind);if(!t)throw new Error("Missing native scene adapter");return t.read(e)}}const Pa="revisions",Il=r=>"revision/"+r,en=r=>"block/"+r;function At(r){return new Promise((e,t)=>{r.onsuccess=()=>e(r.result),r.onerror=()=>t(r.error)})}class Tl extends Error{constructor(e,t){super("Scene revision changed since the last read"),this.expected=e,this.actual=t}expected;actual}class Yu{constructor(e){this.database=e}database;static async open(e){if(!e.trim())throw new TypeError("Missing scene project name");const t=indexedDB.open("lumesh:scene:"+e,1);t.onupgradeneeded=()=>t.result.createObjectStore(Pa);const s=await At(t);return s.onversionchange=()=>s.close(),new Yu(s)}close(){this.database.close()}async transaction(e,t,s){s?.throwIfAborted();const i=this.database.transaction(Pa,e),n=()=>{try{i.abort()}catch{}};s?.addEventListener("abort",n,{once:!0});const a=new Promise(o=>{i.oncomplete=()=>o(!0),i.onabort=()=>o(!1)});try{const o=await t(i.objectStore(Pa));if(!await a)throw i.error??new Error("Scene transaction aborted");return o}catch(o){throw n(),await a,s?.throwIfAborted(),o}finally{s?.removeEventListener("abort",n)}}head(){return this.transaction("readonly",async e=>await At(e.get("head"))??null)}async commit(e,t,s={}){const{signal:i,maxBytes:n=256*1024*1024,onWrite:a}=s;i?.throwIfAborted();const{manifest:o,blocks:c}=await ec(e,n,i),l=crypto.randomUUID(),f={id:l,parent:t,manifest:o},u=new TextEncoder().encode(JSON.stringify(f)).length;return this.transaction("readwrite",async h=>{const p=await At(h.get("head"))??null;if(p!==t)throw new Tl(t,p);let d=0,m=0;for(const[g,v]of c)await At(h.getKey(en(g)))===void 0&&(await At(h.add(v,en(g))),m++,d+=v.byteLength,a?.(g,v.byteLength),i?.throwIfAborted());return await At(h.add(f,Il(l))),await At(h.put(l,"head")),{id:l,parent:t,written:m,blockBytes:d,manifestBytes:u}},i)}async read(e,t){return this.transaction("readonly",async s=>{const i=e??await At(s.get("head")),n=i&&await At(s.get(Il(i)));if(!n)throw new Error("Missing scene revision");const a=new Map;for(const o of new Set(n.manifest.hashes)){const c=await At(s.get(en(o)));if(!(c instanceof ArrayBuffer))throw new Error("Missing scene revision block "+o);a.set(o,c)}return{json:n.manifest,blocks:a}},t)}async compact(e,t={}){return Jn(await this.read(e,t.signal),t)}async prune(e,t,s){const i=new Set(e);if(i.has(t))throw new Error("Cannot prune the current scene revision");return this.transaction("readwrite",async n=>{const a=await At(n.get("head"))??null;if(a!==t)throw new Tl(t,a);const o=await At(n.getAllKeys()),c=new Set;let l=0,f=0;for(const u of o){if(typeof u!="string"||!u.startsWith("revision/"))continue;const h=await At(n.get(u));if(i.has(h.id))await At(n.delete(u)),l++;else for(const p of h.manifest.hashes)c.add(en(p))}for(const u of o)typeof u=="string"&&u.startsWith("block/")&&!c.has(u)&&(await At(n.delete(u)),f++);return{revisions:l,blocks:f}},s)}}class ea extends Te{isMeshDepthMaterial=!0;clone(){return new ea().copy(this)}}class Mr extends Te{isMeshDistanceMaterial=!0;referencePosition=new fe;near=0;far=1e3;constructor(e={}){super(e),this.setDistance(e)}get nearDistance(){return this.near}set nearDistance(e){this.setDistance({nearDistance:e})}get farDistance(){return this.far}set farDistance(e){this.setDistance({farDistance:e})}setDistance({nearDistance:e=this.near,farDistance:t=this.far,referencePosition:s}){if(!(e>=0&&t>e&&Number.isFinite(t)))throw new RangeError("Expected 0 <= nearDistance < farDistance");this.near=e,this.far=t,s&&this.referencePosition.copy(s)}setValues(e){return this.setDistance(e),super.setValues(e)}state(){const{x:e,y:t,z:s}=this.referencePosition;return[...super.state(),this.near,this.far,e,t,s]}copy(e){return super.copy(e),this.setDistance(e),this}clone(){return new Mr().copy(this)}}class ta extends Te{isMeshNormalMaterial=!0;clone(){return new ta().copy(this)}}class sa extends Te{isShadowMaterial=!0;constructor(e={}){super({color:0,transparent:!0,depthWrite:!1,...e})}clone(){return new sa().copy(this)}}const sc=`
fn kept(uv:vec2f)->bool {
  if (meshParams.cutout==0u) { return true; }
  let level=meshParams.mip;
  let size=vec2u(64u>>level,128u>>level);
  let xy=min(vec2u(clamp(uv,vec2f(0.),vec2f(1.))*vec2f(size)),size-1u);
  let bit=vec3u(0u,8192u,10240u)[level]+xy.y*size.x+xy.x;
  return ((meshParams.bits[bit>>7u][(bit>>5u)&3u]>>(bit&31u))&1u)!=0u;
}
fn bend(pos:vec3f,uv:vec4f,wind:vec2f)->vec3f {
  if (wind.y==0.) { return pos; }
  return pos + vec3f(0.8*wind.y*sin(uv.w+wind.x)*uv.y*uv.y,0.,0.);
}
`,Ll=`
struct Leaf {
  @builtin(position) clip:vec4f,
  @location(0) uv:vec2f,
  @location(1) tint:vec3f,
  @location(2) @interpolate(flat) candidate:u32,
  @location(3) previous:vec4f,
}
${sc}
@vertex fn vertexMain(@location(0) pos:vec3f,@location(1) tint:vec3f,@location(3) uv:vec4f,
                      @builtin(instance_index) instance:u32)->Leaf {
  let now=meshClip(instance,bend(pos,uv,meshParams.wind));
  var prior=vec4f(0.);
  if (meshParams.readMotion!=0u && meshParams.history!=0u) {
    prior=meshParams.priorMvp*vec4f(bend(pos,uv,meshParams.priorWind),1.);
  }
  return Leaf(now,uv.xy,tint,u32(uv.z),prior);
}`,Ul=`
@fragment fn fragmentMain(i:Leaf)->@location(0) vec4f {
  if (!kept(i.uv)) { discard; }
  if (meshParams.readMotion==0u) {
    return vec4f(i.tint*(0.56+0.44*i.uv.y),1.);
  }
  // Half floats represent all integers through 2048 exactly. Background
  // clears to R=0. Negative R marks a visible pixel with invalid history.
  let low=f32(i.candidate&2047u)+1.;
  let high=f32(i.candidate>>11u);
  if (meshParams.history==0u || i.previous.w<=0.) { return vec4f(-low,high,0.,0.); }
  let old=(i.previous.xy/i.previous.w*vec2f(.5,-.5)+.5)*meshParams.viewport;
  return vec4f(low,high,i.clip.xy-old);
}`,Cl=`@fragment fn fragmentMain(i:Leaf) {
  if (!kept(i.uv)) { discard; }
}`,Xu={wind:"vec2f",priorWind:"vec2f",priorMvp:"mat4x4f",viewport:"vec2f",readMotion:"u32",history:"u32",mip:"u32",cutout:"u32",bits:{array:"vec4u",length:84}},Yt=Jt(Xu,"uniform","Params");class Ot extends Ne{epoch=0;get windEpoch(){return this.epoch}resetWindHistory(){this.epoch++}constructor(e,t=!1){super({id:"lumesh.leafWind",version:1,side:"double",maxDisplacement:.8,attributes:["position","color","uv","uv1"],vertex:Ll,fragment:Ul,passes:{shadow:"depth",depth:Cl},bindings:{schema:Xu,values:{wind:[0,0],priorWind:[0,0],priorMvp:new Me().elements,viewport:[1,1],readMotion:Number(t),history:0,mip:0,cutout:1,bits:e}}})}get supportsLeafVelocity(){const e=this.meshProgram,t=this.bindings;return e.vertex===Ll&&e.passes.depth===Cl&&this.fragmentShader===Ul&&t?.layout.layoutKey===Yt.layoutKey&&t.values.readMotion===0&&[0,1,2].includes(Number(t.values.mip))&&[0,1].includes(Number(t.values.cutout))}copy(e){return super.copy(e),this.resetWindHistory(),this}clone(){return new Ot(Array.from({length:84},()=>new Uint32Array(4))).copy(this)}}const Ku={line:ki,dash:No,point:Wn,sprite:$n,depth:ea,distance:Mr,normal:ta,shadow:sa,lambert:yr,phong:wr,toon:br,matcap:ks,billboard:ls,leaf:Ot},Zu=new Map(Object.entries(Ku).map(([r,e])=>[e,r])),ao=["none","round","bevel"];function Ju(r){return r.constructor===Te||r.constructor===Re||r.constructor===St||Zu.has(r.constructor)}function Dl(r,e,t){const s=Zu.get(r.constructor);if(!s)return;let i=[],n=null;if(r instanceof ki)i=[r.linewidth,ao.indexOf(r.linejoin)],r instanceof No&&i.push(r.dashSize,r.gapSize,r.scale);else if(r instanceof Wn)i=[r.size];else if(r instanceof $n)i=[r.rotation];else if(r instanceof ls)i=[r.stretch,r.softDistance,...r.atlas];else if(r instanceof yr){const{r:a,g:o,b:c}=r.emissive;(a!==0||o!==0||c!==0)&&(i=[a,o,c])}else if(r instanceof wr)i=[r.shininess,r.specular.r,r.specular.g,r.specular.b];else if(r instanceof Mr)i=[r.nearDistance,r.farDistance,...r.referencePosition.toArray()];else if(r instanceof ks)n=t(r.matcap);else if(r instanceof br)i=[r.bands];else if(r instanceof Ot){const a=r.bindings.values;i=[Number(a.readMotion),Number(a.mip),Number(a.cutout),...Array.from(a.wind),...a.bits.flatMap(o=>Array.from(o))]}return{material:e,kind:s,params:i,map:n}}const lm={line:2,dash:5,point:1,sprite:1,billboard:5,phong:4,distance:5,toon:1,depth:0,normal:0,shadow:0,matcap:0,lambert:0,leaf:341};function fm({kind:r,params:e,map:t},s){if(e.length!==lm[r]&&!(r==="lambert"&&e.length===3)||r!=="matcap"&&t!==null)throw new Error("Invalid material parameters "+r);const[i,n,a,o,c]=e;switch(r){case"line":case"dash":{if(!ao[n])throw new Error("Invalid line join");const l={linewidth:i,linejoin:ao[n],dashSize:a,gapSize:o,scale:c};return r==="line"?new ki(l):new No(l)}case"point":return new Wn({size:i});case"sprite":return new $n({rotation:i});case"billboard":return new ls({stretch:i,softDistance:n,atlas:[a,o,c]});case"lambert":return new yr(e.length?{emissive:new tt().setRGB(i,n,a)}:{});case"phong":return new wr({shininess:i,specular:new tt().setRGB(n,a,o)});case"distance":return new Mr({nearDistance:i,farDistance:n,referencePosition:new fe(a,o,c)});case"toon":return new br({bands:i});case"matcap":return new ks({matcap:s(t)});case"leaf":{if(![0,1].includes(i)||![0,1,2].includes(n)||![0,1].includes(a)||e.slice(5).some(f=>!Number.isInteger(f)||f<0||f>4294967295))throw new Error("Invalid wind material");const l=new Ot(Array.from({length:84},(f,u)=>new Uint32Array(e.slice(5+u*4,9+u*4))),!!i);return Object.assign(l.bindings.values,{mip:n,cutout:a,wind:[o,c]}),l}default:return new Ku[r]}}const um={line:su,segments:ru,points:iu,sprite:nu,instances:Le,pool:Ss,billboard:qt},hm=new Map(Object.entries(um).map(([r,e])=>[e,r])),gn=r=>hm.get(r.constructor);function Gl(){return{draws:[],surfaces:[],lods:[],trees:[],chains:[],factories:[],billboardGeometries:[]}}function dm(r,e,t,s){const i=new Map,n=[];for(const a of e){if(a instanceof ns&&r.lods.push({node:t(a),levels:a.levels.map(f=>({mesh:t(f.mesh),error:f.error}))}),a instanceof vt&&n.push(a),!(a instanceof ve))continue;i.set(a.id,a);const o=gn(a);if(!o)continue;if(a.grouped)throw new Error("Unsupported grouped draw "+a.name);const c=a instanceof Le?a:null,l=c instanceof Ss?c.records.slice().fill(0,c.count*16):c?.records;r.draws.push({node:t(a),kind:o,count:c?.count??0,records:l?s.add(l):null,facing:a instanceof qt?s.add(a.billboardData()):null})}for(const a of n){if(!a.complete||!a.proxyValid)throw new Error("Incomplete or invalid HLOD "+a.name);const{mesh:o,sourceIds:c,approximate:l,error:f,sourceOf:u}=a.proxy,h=c.map(m=>{const g=i.get(m);if(!g)throw new Error("Missing HLOD source");return t(g)}),p=new Map(c.map((m,g)=>[m,g])),d=new Uint32Array((o.geometry.index?.count??o.geometry.attributes.position.count)/3*4);for(let m=0;m<d.length;m+=4){const g=u(m/4);d.set([p.get(g.objectId),g.faceIndex,g.instanceId===null?0:g.instanceId+1,g.materialIndex],m)}r.trees.push({node:t(a),proxy:t(o),sources:h,error:f,approximate:l,faces:s.add(d)})}}function pm(r,e,t,s){if(Array.isArray(t))throw new Error("Unexpected draw slots");const{kind:i,count:n}=r;if(!r.records&&!r.facing&&!n){if(i==="line"&&t instanceof ki)return new su(e,t);if(i==="segments"&&t instanceof ki)return new ru(e,t);if(i==="points"&&t instanceof Wn)return new iu(e,t);if(i==="sprite"&&t instanceof $n){const u=new nu(t);return u.geometry.dispose(),u.geometry=e,u}}const a=r.records&&s.get(r.records),o=r.facing&&s.get(r.facing);if(!(a instanceof Float32Array)||a.length%16||n>a.length/16||i!=="pool"&&n!==a.length/16||(i==="billboard"?!(o instanceof Float64Array)||o.length!==n*8:o))throw new Error("Invalid instance records "+r.node);let c;if(i==="pool")c=new Ss(e,t,a.length/16);else if(i==="instances")c=new Le(e,t,n);else if(i==="billboard"&&e instanceof un&&t instanceof ls)c=new qt(e,t,n);else throw new Error("Invalid draw resources "+r.node);const l=new Me,f=new tt;for(let u=0;u<n;u++){const h=u*16,p=u*8;l.set(a[h],a[h+1],a[h+2],a[h+3],a[h+4],a[h+5],a[h+6],a[h+7],a[h+8],a[h+9],a[h+10],a[h+11],0,0,0,1),f.setRGB(a[h+12],a[h+13],a[h+14]),c instanceof Ss?c.addInstance(l,f):(c instanceof qt&&o&&c.setBillboardAt(u,new fe(a[h+3],a[h+7],a[h+11]),new fe(o[p+4],o[p+5],o[p+6]),o[p],o[p+1],o[p+2],o[p+3]),c.setMatrixAt(u,l),c.setColorAt(u,f))}return c}function gm(r,e,t){const s=i=>{const n=e.get(i);if(!(n instanceof ve))throw new Error("Missing HLOD mesh "+i);return n};for(const i of r.trees){const n=t.get(i.faces);if(!(n instanceof Uint32Array))throw new Error("Invalid HLOD faces");const a=new vt($d(s(i.proxy),i.error,i.approximate,i.sources.map(s),n)),o=e.get(i.node);a.name=o.name,a.visible=o.visible,a.layers.mask=o.layers.mask,a.castShadow=o.castShadow,a.receiveShadow=o.receiveShadow,a.position.copy(o.position),a.pivot=o.pivot?.clone()??null,a.scale.copy(o.scale),a.up.copy(o.up),a.rotation.order=o.rotation.order,a.quaternion.copy(o.quaternion),o.usesLocalMatrix&&a.setLocalMatrix(o.matrix),e.set(i.node,a)}}class oo extends Zt{constructor(e,t){if(e instanceof Xs&&!e.blocks)throw new TypeError("Expected compressed texture source");super(e instanceof Xs?e:new Xs({blocks:e,levels:t}))}}async function mm(r,e){let t=2166136261,s=0;const i=[];for(const n of r)e?.throwIfAborted(),n.offset!==s&&(t=Cs(new ArrayBuffer(n.offset-s),t)),t=Cs(n.bytes,t),i.push(n.hash??await Ds(n.bytes,e)),s=n.offset+n.bytes.byteLength;return{checksum:t,hashes:i}}function vm(r,e){if(r.byteLength!==e.byteLength)return!1;const t=new Uint8Array(r),s=e;for(let i=0;i<t.length;i++)if(t[i]!==s[i])return!1;return!0}function Ol(r){const e={...r};for(const[t,s]of Object.entries(e))ArrayBuffer.isView(s)&&(e[t]=s.slice());return e}function Fl(r,e){if(!r||!e)return r===e;if(Object.keys(r).length!==Object.keys(e).length)return!1;for(const[t,s]of Object.entries(e)){const i=r[t];if(!Object.is(s,i)&&!(Array.isArray(s)&&Array.isArray(i)&&s.length===i.length&&s.every((n,a)=>Object.is(n,i[a])))){if(ArrayBuffer.isView(s)&&ArrayBuffer.isView(i)&&s.constructor===i.constructor&&s.byteLength===i.byteLength){const n=new Uint8Array(s.buffer,s.byteOffset,s.byteLength),a=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);if(n.every((o,c)=>o===a[c]))continue}return!1}}return!0}function Aa(){return{encoded:0,reused:0,hashed:0,reusedHashes:0,cachedBytes:0,binaryBytes:0,encodedBytes:0,reusedBytes:0,largestPage:0}}class ym{constructor(e,t=32*1024*1024){if(this.encode=e,this.maxCacheBytes=t,!Number.isSafeInteger(t)||t<0)throw new RangeError("Invalid session cache limit")}encode;maxCacheBytes;revisions=new WeakMap;features=new WeakMap;blocks=new Map;busy=!1;last=Aa();revision=0;get stats(){return{...this.last}}track(e){return this.revisions.set(e,++this.revision),this}untrack(e){return this.revisions.delete(e),this.features.delete(e),this}markDirty(e){return this.revisions.has(e)&&this.revisions.set(e,++this.revision),this}reset(){if(this.busy)throw new Error("Scene save in progress");this.features=new WeakMap,this.blocks.clear(),this.last=Aa()}async save(e={}){if(this.busy)throw new Error("Scene save in progress");this.busy=!0;try{const{full:t,signal:s,maxBytes:i=256*1024*1024}=e,n=new WeakMap,a=new Map,o=new Map,c=Aa(),l=this.encode(e,{lookup:(x,b,S,M)=>{const k=this.revisions.get(x),E=!t&&this.features.get(x),z=M();if(E&&E.revision===k&&E.spec===b&&E.snapshot===S&&Fl(E.fields.fields,z.fields)&&Fl(E.fields.runtime,z.runtime))return c.reused++,n.set(x,E),E.fields;if(c.encoded++,k===void 0)return z;const R={fields:Ol(z.fields),runtime:z.runtime&&Ol(z.runtime)};return n.set(x,{spec:b,snapshot:S,revision:k,fields:R}),R}}),{writer:f,json:u}=l,h=e.chunked!==!1&&f.largestBlock>yi?2:1,p=zs(u,h).blocks,d=[],m=[];c.binaryBytes=f.size;for(const{offset:x,bytes:b}of f.pages(h===2?yi:1/0)){const{owner:S}=p[d.length],M=o.get(S)??0;o.set(S,M+1);const k=S+"/"+M;m.push(k);const E=!t&&this.blocks.get(k);c.largestPage=Math.max(c.largestPage,b.byteLength),E&&vm(E.bytes,b)?(c.reusedHashes++,c.reusedBytes+=b.byteLength,d.push({offset:x,...E})):(c.hashed++,c.encodedBytes+=b.byteLength,d.push({offset:x,bytes:b.slice().buffer}))}const g=await ku(e,{kind:"pages",pages:d},()=>mm(d,s));s?.throwIfAborted(),u.checksum=g.checksum,Ys(u,i-f.size,e.allowedExtensions);const v={format:"LumeshResources",version:h,document:u,hashes:g.hashes};Qo(v,f.size,i);const y=new Map;d.forEach(({bytes:x,hash:b},S)=>{const M=g.hashes[S];y.has(M)||y.set(M,b?x.slice(0):x),x.byteLength<=this.maxCacheBytes-c.cachedBytes&&(c.cachedBytes+=x.byteLength,a.set(m[S],{hash:M,bytes:b?x:x.slice(0)}))});const w={json:v,blocks:y};return this.features=n,this.blocks=a,this.last=c,w}finally{this.busy=!1}}}const co=new WeakMap;function jl(r,e){for(const t of Object.values(r))t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)&&e(t)}class Nl{constructor(e,t,s,i){this.registry=e,this.id=t,this.snapshot=s,this.cache=i}registry;id;snapshot;cache;entries=[];visit(e){const t=co.get(e)?.type??this.registry.nodeType(e)?.type;t&&this.add(e,e,t,"node");for(const s of this.registry.entries(e))this.add(e,s.value,s.type,"component");return!!t}add(e,t,s,i){const n={owner:this.id(e),id:this.id(t),kind:i},a=co.get(t);if(a){this.entries.push({...a,...n});return}const o=this.registry.lookup(s);if(!o||!!o.node!=(i==="node"))throw new Error("Missing scene type "+s);o.write||this.registry.assertCoverage(s,t);const c=()=>({fields:In(o.fields,o.write?o.write(t):t,!1,!!o.write),runtime:this.snapshot&&Object.keys(o.runtime).length?In(o.runtime,t,!1,!1):null}),l=this.cache?this.cache.lookup(t,o,this.snapshot,c):c();this.entries.push({...n,type:s,version:o.version,required:o.required,...l})}inspectTargets(e){for(const t of this.entries)for(const s of[t.fields,t.runtime])if(s)for(const[i,n]of Object.entries(s))n instanceof He&&e(t.type,i,n)}collect(e,t,s){const i=n=>{n instanceof wt?e.add(n):n instanceof Zt?s.add(n):n instanceof Te&&t.add(n)};for(const n of this.entries)jl(n.fields,i),n.runtime&&jl(n.runtime,i)}finish(e){const t=s=>{const i={};for(const[n,a]of Object.entries(s))ArrayBuffer.isView(a)?i[n]={block:e.add(a)}:Array.isArray(a)?i[n]=a.slice():a&&typeof a=="object"?i[n]={ref:this.id(a)}:i[n]=a;return i};return this.entries.map(s=>({...s,fields:t(s.fields),runtime:s.runtime&&t(s.runtime)}))}}class wm{constructor(e,t,s,i,n,a){this.registry=e;for(const c of t)for(const l of Zn(c))!l||typeof l!="object"||("block"in l&&this.buffers.set(l,s.read(l.block)),"ref"in l&&a.has(l.ref)&&n.add(l.ref));s.finish();const o=new Set;for(const c of t){let l=e.lookup(c.type);if(l&&!!l.node!=(c.kind==="node"))throw new Error("Scene type kind mismatch "+c.type);l&&(c.version>l.version||l.version-c.version>Object.keys(l.migrations).length)&&(l=void 0);for(let u=c.version;l&&u<l.version;u++)l.migrations[u]||(l=void 0);if(!l&&(c.required||c.type==="lumesh.decal"))throw new Error("Missing required scene type or migration "+c.type);const f=l?l.create():c.kind==="node"?new He:{};if(!f||typeof f!="object"||o.has(f))throw new Error("Invalid scene factory "+c.type);if(o.add(f),l?.dispose){const u=l.dispose;i.push({dispose:()=>u(f)})}if(l&&!l.write&&e.assertCoverage(c.type,f),c.kind==="node"){if(!(f instanceof He)||l&&f.constructor!==l.node||f.parent||f.children.length)throw new Error("Invalid scene node factory "+c.type);this.nodes.set(c.id,f)}else if(f instanceof He)throw new Error("Expected component "+c.type);this.pending.push({record:c,spec:l,value:f})}}registry;pending=[];buffers=new Map;nodes=new Map;restore(e,t,s){const i=a=>{const o=t.get(a);if(!o)throw new Error("Unresolved feature object "+a);return o};for(const{record:a,value:o}of this.pending)t.set(a.id,o),s.set(o,a.id);const n=a=>{const o={};for(const[c,l]of Object.entries(a))l&&typeof l=="object"&&"ref"in l?o[c]=i(l.ref):l&&typeof l=="object"&&"block"in l?o[c]=this.buffers.get(l):o[c]=Array.isArray(l)?l.slice():l;return o};for(const{record:a,spec:o,value:c}of this.pending){const l=i(a.owner);if(!(l instanceof He))throw new Error("Invalid scene component owner");a.kind==="component"&&a.type!=="lumesh.decal"&&this.registry.bind(l,a.type,c);let f=n(a.fields);const u=a.runtime&&n(a.runtime);if(!o){const{type:p,version:d,required:m}=a;co.set(c,{type:p,version:d,required:m,fields:f,runtime:u});continue}for(let p=a.version;p<o.version;p++)if(f=o.migrations[p](f,u),!f||typeof f!="object"||Array.isArray(f))throw new Error("Invalid migration "+o.type);const h=In(o.fields,f,!0,!0);o.read?o.read(c,h):Object.assign(c,h),u&&Object.assign(c,In(o.runtime,u,!0,!0))}for(const{record:a,spec:o,value:c}of this.pending)o?.afterLoad?.(c,i(a.owner),e)}}const As=r=>[r.r,r.g,r.b],Is=([r,e,t])=>new tt().setRGB(r,e,t),or=r=>new fe().fromArray(r),Qu=["clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","specularIntensityMap","specularColorMap","sheenColorMap","sheenRoughnessMap","anisotropyMap","transmissionMap","thicknessMap","iridescenceMap","iridescenceThicknessMap","diffuseRoughnessMap"];function Vl(r,e,t){return{material:e,maps:Qu.map(s=>t(r[s])),diffuseRoughness:r.diffuseRoughness,clearcoat:r.clearcoat,clearcoatRoughness:r.clearcoatRoughness,clearcoatNormalScale:r.clearcoatNormalScale.toArray(),ior:r.ior,specularIntensity:r.specularIntensity,specularColor:As(r.specularColor),sheen:r.sheen,sheenColor:As(r.sheenColor),sheenRoughness:r.sheenRoughness,anisotropy:r.anisotropy,anisotropyRotation:r.anisotropyRotation,iridescence:r.iridescence,iridescenceIOR:r.iridescenceIOR,iridescenceThicknessMinimum:r.iridescenceThicknessMinimum,iridescenceThicknessMaximum:r.iridescenceThicknessMaximum,transmission:r.transmission,dispersion:r.dispersion,thickness:r.thickness,attenuationColor:As(r.attenuationColor),attenuationDistance:r.attenuationDistance===1/0?null:r.attenuationDistance}}function bm(r,e,t){r.setValues({...e,clearcoatNormalScale:new Mi().fromArray(e.clearcoatNormalScale),specularColor:Is(e.specularColor),sheenColor:Is(e.sheenColor),attenuationColor:Is(e.attenuationColor),attenuationDistance:e.attenuationDistance??1/0}),Qu.forEach((s,i)=>{r[s]=t(e.maps[i])})}function xm(r){return["IESNA:LM-63-2002","TILT=NONE",[1,-1,r.peakCandela||1,r.verticalAngles.length,r.horizontalAngles.length,1,2,0,0,0,1,1,0].join(" "),r.verticalAngles.join(" "),r.horizontalAngles.join(" "),r.values.join(" ")].join(`
`)}function Mm(r,e,t,s=r.environment,i=r.sky){const{fog:n,lightProbeGrid:a}=r,o=i?.clouds,c=a?.snapshot();return n&&Vo(n,0),{environment:e(s),sky:i&&{zenith:As(i.zenithColor),horizon:As(i.horizonColor),ground:As(i.groundColor),sun:As(i.sunColor),direction:i.sunDirection.toArray(),intensity:i.sunIntensity,radius:i.sunAngularRadius,clouds:o?{...o,offset:o.offset?[...o.offset]:null}:null},linear:n instanceof xr?{color:As(n.color),near:n.near,far:n.far}:null,height:n instanceof fs?{color:As(n.color),density:n.density,height:n.height,falloff:n.falloff,scattering:n.scattering,localScattering:n.localScattering,volume:n.volume&&{...n.volume,temporal:n.volume.temporal??null},bounds:n.bounds&&{min:n.bounds.min.toArray(),max:n.bounds.max.toArray()}}:null,probes:r.reflectionProbes.map(l=>(l.validate(),{position:l.position.toArray(),min:l.min.toArray(),max:l.max.toArray(),map:e(l.map),priority:l.priority,blendDistance:l.blendDistance,boxProjection:l.boxProjection,intensity:l.intensity})),grid:a&&c?{min:a.min.toArray(),max:a.max.toArray(),size:[...a.size],coefficients:t.add(c.coefficients),valid:c.valid?t.add(c.valid):null}:null}}function Sm(r,e){if(!r)return null;const t=e.read(r.coefficients),s=r.valid?e.read(r.valid):void 0;if(!(t instanceof Float32Array)||s&&!(s instanceof Uint8Array))throw new TypeError("Invalid probe grid array");const[i,n,a]=r.size;return new ig({min:or(r.min),max:or(r.max),size:[i,n,a],coefficients:t,valid:s})}function km(r,e,t){const{sky:s,linear:i,height:n}=e;if(r.environment=t(e.environment),s){const a=new _d;a.zenithColor.copy(Is(s.zenith)),a.horizonColor.copy(Is(s.horizon)),a.groundColor.copy(Is(s.ground)),a.sunColor.copy(Is(s.sun)),a.sunDirection.fromArray(s.direction),a.sunIntensity=s.intensity,a.sunAngularRadius=s.radius;const o=s.clouds;o&&(a.clouds={...o,offset:o.offset?[o.offset[0],o.offset[1]]:void 0}),r.sky=a}if(i&&n)throw new Error("Multiple fog models");if(i&&(r.fog=new xr(Is(i.color),i.near,i.far)),n){const a=new fs(Is(n.color),n.density,n.height,n.falloff);a.bounds=n.bounds&&new au(or(n.bounds.min),or(n.bounds.max)),a.scattering=n.scattering,a.localScattering=n.localScattering,a.volume=n.volume&&{...n.volume,temporal:n.volume.temporal??void 0},Vo(a,0),r.fog=a}r.reflectionProbes=e.probes.map(a=>{const o=t(a.map);if(o&&!(o instanceof Ks))throw new TypeError("Expected cube probe texture");return new _n({...a,map:o,min:or(a.min),max:or(a.max),position:or(a.position)})})}function rc(r){if(typeof r!="string"||/[\u0000-\u001f\u007f\\:%?#]/.test(r))throw new TypeError("Invalid scene binary path");return r.split("/").map(e=>{if(!e||e.trim()!==e||e==="."||e==="..")throw new TypeError("Invalid scene binary path");return encodeURIComponent(e)}).join("/")}function zm(r){if(typeof r=="string"||r instanceof URL){const s=new URL(r,globalThis.location?.href);return{manifest:wl(s),resolve:i=>wl(new URL(rc(i),s))}}if("providers"in r){const{manifest:s,resolve:i}=r.providers;if(typeof s!="function"||typeof i!="function")throw new TypeError("Invalid scene resource providers");return{manifest:s,resolve:i}}const{manifest:e,resolve:t}=r;if(!(e instanceof Blob)||typeof t!="function")throw new TypeError("Invalid scene files");return{manifest:bl(e),resolve:s=>bl(t(s))}}async function Em(r,e,t,s){const{manifest:i,resolve:n}=zm(r),{signal:a,onProgress:o}=e,c=await _s(i,{maxBytes:t,signal:a,onProgress:p=>o?.("manifest",p)}),l=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(c));if(!l||typeof l!="object"||Object.keys(l).length!==4||!("format"in l)||l.format!=="LumeshExternal"||!("version"in l)||l.version!==1||!("document"in l)||!("binary"in l))throw new TypeError("Invalid scene manifest");const f=l.binary;if(!f||typeof f!="object"||Object.keys(f).length!==2||!("path"in f)||typeof f.path!="string"||!("byteLength"in f)||typeof f.byteLength!="number"||!Number.isSafeInteger(f.byteLength)||f.byteLength<0)throw new TypeError("Invalid scene binary entry");if(c.byteLength+f.byteLength>t)throw new RangeError("Scene exceeds byte budget");rc(f.path);const u=s(l.document,t-f.byteLength);a?.throwIfAborted();const h=await _s(n(f.path),{maxBytes:f.byteLength,expectedBytes:f.byteLength,signal:a,onProgress:p=>o?.("binary",p)});return{document:u,binary:h.buffer}}function Rm(r){switch(r.constructor){case Es:return"quaternion";case Vr:return"vector";case Ci:return"number";default:throw new TypeError("Unsupported scene track "+r.name)}}function Bm(r){const e=r.tracks.map(s=>({type:Rm(s),name:s.name,size:s.size,interpolation:s.interpolation,times:Array.from(s.times),values:Array.from(s.values)})),t=r.markers.map(({name:s,time:i})=>({name:s,time:i}));return Kn({name:r.name,duration:r.duration,tracks:e,markers:t},"clip")}function Pm({type:r,name:e,times:t,values:s,interpolation:i,size:n}){switch(r){case"number":return new Ci(e,t,s,i);case"vector":return new Vr(e,t,s,i,n);case"quaternion":{const a=new Es(e,t,s,i);return s.every((o,c)=>Math.abs(a.values[c]-o)<=Number.EPSILON*4)&&a.values.set(s),a}}}function Am(r){const e=Kn(r,"clip");return new Hr(e.name,e.duration,e.tracks.map(Pm),e.markers)}function Im(r,e){if(r.usesLocalMatrix!==e.usesLocalMatrix||r.usesLocalMatrix&&r.matrix.elements.some((c,l)=>c!==e.matrix.elements[l])||r.rotation.order!==e.rotation.order||r.layers.mask!==e.layers.mask||r.castShadow!==e.castShadow||r.receiveShadow!==e.receiveShadow||!r.up.equals(e.up)||r instanceof ve&&(!(e instanceof ve)||e.geometry!==r.geometry||e.material!==r.material))throw new Error("Unsupported prefab override on "+e.name);const t={};e.name!==r.name&&(t.name=e.name),e.visible!==r.visible&&(t.visible=e.visible),e.position.equals(r.position)||(t.position=e.position.toArray()),e.scale.equals(r.scale)||(t.scale=e.scale.toArray()),(e.pivot?!r.pivot||!e.pivot.equals(r.pivot):r.pivot)&&(t.pivot=e.pivot?.toArray()??null);const{x:s,y:i,z:n,w:a}=e.quaternion,o=r.quaternion;if((s!==o.x||i!==o.y||n!==o.z||a!==o.w)&&(t.quaternion=[s,i,n,a]),r instanceof ve&&e instanceof ve){if(r.grouped!==e.grouped||r.materialCount!==e.materialCount)throw new Error("Unsupported prefab material slots on "+e.name);for(let l=1;l<r.materialCount;l++)if(r.getMaterialAt(l)!==e.getMaterialAt(l))throw new Error("Unsupported prefab material slot "+l);const c=e.morphTargetInfluences;eh(e,c),c.some((l,f)=>l!==r.morphTargetInfluences[f])&&(t.morphTargetInfluences=c.slice())}return t}function eh(r,e){if(e.length!==r.geometry.morphTargetCount)throw new Error("Invalid prefab Morph count");for(const t of e)if(!Number.isFinite(t)||!Number.isFinite(Math.fround(t)))throw new Error("Invalid prefab Morph weight")}function Tm(r,e,t){const{root:s,prefab:i,clipIndex:n,time:a}=r;r.checkBindings();const o=n===null&&r.variant===null?null:i.instantiate(),c=[];function l(f,u,h){if(h<0)throw new RangeError("Scene hierarchy too deep");if(r.nodes.get(f)!==u||f.children.length!==u.children.length)throw new Error("Prefab hierarchy changed");c.push({source:e(f),id:e(u),override:Im(o?.getNode(f)??f,u)}),f.children.forEach((p,d)=>l(p,u.children[d],h-1))}try{if(r.variant!==null&&o.selectVariant(r.variant),n!==null&&o.sample(n,a,r.blend),l(i.root,s,t),r.nodes.size!==c.length)throw new Error("Prefab hierarchy changed");return{root:e(s),prefab:e(i),clipIndex:n,time:a,nodes:c}}finally{o?.dispose()}}function Lm(r,e,t,s,i){const n=e.instantiate();try{if(i&&(n.selectVariant(i.variant),r.clipIndex===null&&i.blend))throw new Error("Inactive prefab cannot blend");return Um(n,r,t,s,i?.blend),n.updatePose(),n}catch(a){throw n.dispose(),a}}function Um(r,e,t,s,i){if(e.clipIndex!==null)r.sample(e.clipIndex,e.time,i);else if(e.time!==0)throw new Error("Inactive prefab time must be zero");const n=new Set;for(const{id:a,source:o,override:c}of e.nodes){const l=t.get(o),f=l&&r.nodes.get(l);if(!f||n.has(f)||f===r.root!=(a===e.root))throw new Error("Invalid prefab mapping "+o);if(n.add(f),s.set(f,a),c.name!==void 0&&(f.name=c.name),c.visible!==void 0&&(f.visible=c.visible),c.position&&f.position.fromArray(c.position),c.scale&&f.scale.fromArray(c.scale),c.pivot!==void 0&&(f.pivot=c.pivot?new fe().fromArray(c.pivot):null),c.morphTargetInfluences!==void 0){if(!(f instanceof ve)||!f.geometry.morphTargetCount)throw new Error("Invalid prefab Morph target");eh(f,c.morphTargetInfluences),f.morphTargetInfluences=c.morphTargetInfluences.slice()}if(c.quaternion){const[u,h,p,d]=c.quaternion;f.quaternion.set(u,h,p,d)}}if(n.size!==r.nodes.size)throw new Error("Incomplete prefab mapping")}class ic{bones;boneInverses;boneMatrices;joints;pending;releases=new Set;version=0;constructor(e,t){if(!e.length||new Set(e).size!==e.length||t&&t.length!==e.length)throw new RangeError("骨架为空、骨骼重复或逆绑定矩阵数量不匹配");this.bones=[...e],this.boneInverses=e.map((s,i)=>{const n=t?.[i];if(n){if(!n.isAffine()||!n.clone().tryInvert())throw new RangeError("无效逆绑定矩阵 "+i);return n.clone()}s.updateWorldMatrix(!0,!1);const a=s.matrixWorld.clone();if(!a.tryInvert())throw new RangeError("无法计算逆绑定矩阵 "+i);return a}),this.joints=e.map(()=>new Me),this.pending=e.map(()=>new Me),this.boneMatrices=new Float32Array(e.length*16)}update(){let e=!this.version;for(let t=0;t<this.bones.length;t++){const s=this.pending[t].multiplyMatrices(this.bones[t].matrixWorld,this.boneInverses[t]);if(!s.isAffine()||!s.elements.every(n=>Number.isFinite(Math.fround(n))))throw new RangeError("非有限或非仿射骨骼姿态 "+t);const i=this.joints[t];e||=s.elements.some((n,a)=>n!==i.elements[a])}if(e){for(let t=0;t<this.bones.length;t++)this.joints[t].copy(this.pending[t]),this.boneMatrices.set(this.pending[t].elements,16*t);this.version++}}onDispose(e){return this.releases.add(e),()=>{this.releases.delete(e)}}dispose(){for(const e of[...this.releases])e();this.releases.clear()}}const lo=new WeakMap,fo=new WeakMap;function nc(r,e){if(r.constructor!==bs||r.parent)throw new Error("Prefab requires a detached Group root");function t(s,i){if(i>256)throw new RangeError("Prefab hierarchy too deep");if(lo.has(s)||s.constructor!==bs&&s.constructor!==He&&s.constructor!==ve&&s.constructor!==Gt&&s.constructor!==kt)throw new Error("Unsupported prefab node "+s.name);if(s instanceof ve){const n=s.morphTargetInfluences;if(n.length!==s.geometry.morphTargetCount)throw new Error("Invalid prefab Morph count "+s.name);for(const a of n)if(!Number.isFinite(a)||!Number.isFinite(Math.fround(a)))throw new Error("Invalid prefab Morph weight")}e(s);for(const n of s.children)t(n,i+1)}t(r,0)}function Cm(r,e){const t=new Map,s=new Set,i=new Set;nc(r,n=>{n.name&&t.set(n.name,t.has(n.name)?null:n),n instanceof Gt&&s.add(n),n instanceof kt&&i.add(n.skeleton)});for(const n of i)if(!(n instanceof ic)||n.bones.some(a=>!s.has(a)))throw new Error("Invalid prefab skeleton or external bone");return e.map(n=>{if(!(n instanceof Hr))throw new TypeError("Expected a prefab animation clip");const a=new Map;return n.tracks.map(o=>{const c=/^([^.#/\[\]]*)\.(position|rotation|scale|pivot|quaternion|morphTargetInfluences)(?:\.([xyz]))?$/.exec(o.name);if(!c)throw new Error("Unsupported prefab track "+o.name);const l=c[1]?t.get(c[1]):r;if(!l)throw new Error("Missing or ambiguous prefab target "+o.name);const f=c[2],u=c[3];if(!(f==="morphTargetInfluences"?!u&&l instanceof ve&&o.size===l.geometry.morphTargetCount&&o.constructor===Vr:f==="quaternion"?!u&&o.constructor===Es:u?f!=="rotation"&&o.constructor===Ci:o.size===3&&o.constructor===Vr))throw new Error("Invalid prefab track type "+o.name);let p=a.get(l);p||a.set(l,p=new Set);for(const d of u??(f==="morphTargetInfluences"?"*":"xyz")){const m=(f==="quaternion"?"rotation":f)+"."+d;if(p.has(m))throw new Error("Overlapping prefab tracks "+o.name);p.add(m)}return{template:l,track:o,property:f,axis:u}})})}function Dm(r){let e;if(r instanceof ve){const a=r.grouped?Array.from({length:r.materialCount},(o,c)=>r.getMaterialAt(c)):r.material;e=r instanceof kt?new kt(r.geometry,a):new ve(r.geometry,a)}else e=r instanceof Gt?new Gt:r instanceof bs?new bs:new He;e instanceof ve&&r instanceof ve&&(e.morphTargetInfluences=r.morphTargetInfluences.slice()),e.name=r.name,e.visible=r.visible,e.layers.mask=r.layers.mask,e.castShadow=r.castShadow,e.receiveShadow=r.receiveShadow,r.usesLocalMatrix&&e.setLocalMatrix(r.matrix),e.position.copy(r.position),e.pivot=r.pivot?.clone()??null,e.scale.copy(r.scale),e.up.copy(r.up),e.quaternion.copy(r.quaternion);const{x:t,y:s,z:i,order:n}=r.rotation;return e.rotation.set(t,s,i,n,!1),e}function Gm(r,e){const t=new Set,s=new Set;return e.length&&nc(r,i=>{i instanceof ve&&s.add(i)}),Object.freeze(e.map(({name:i,bindings:n})=>{if(typeof i!="string"||!i.trim()||t.has(i)||!n.length)throw new Error("Invalid or duplicate prefab variant");t.add(i);const a=new Set,o=n.map(({mesh:c,material:l})=>{if(!s.has(c)||a.has(c)||!(l instanceof Te))throw new Error("Invalid prefab variant binding");return a.add(c),Object.freeze({mesh:c,material:l})});return Object.freeze({name:i,bindings:Object.freeze(o)})}))}class Om{constructor(e,t=[],s=[]){this.root=e,this.clips=Object.freeze([...t]),fo.set(this,Cm(e,this.clips)),this.variants=Gm(e,s)}root;clips;variants;instantiate(){return new th(this)}}function Fm({template:r,node:e,property:t,axis:s}){if(t==="morphTargetInfluences"){const i=r.morphTargetInfluences,n=e.morphTargetInfluences;for(let a=0;a<i.length;a++)n[a]=i[a]}else if(t==="pivot")if(s){const i=e.pivot??=new fe;i[s]=r.pivot?.[s]??0,!r.pivot&&i.x===0&&i.y===0&&i.z===0&&(e.pivot=null)}else r.pivot?(e.pivot??=new fe).copy(r.pivot):e.pivot=null;else if(s&&t!=="quaternion")e[t][s]=r[t][s];else if(t==="quaternion"||t==="rotation"){e.quaternion.copy(r.quaternion);const{x:i,y:n,z:a,order:o}=r.rotation;e.rotation.order===o&&e.rotation.set(i,n,a,o,!1)}else e[t].copy(r[t])}function jm({node:r,property:e,axis:t,buffer:s}){if(e==="morphTargetInfluences"){const i=r.morphTargetInfluences;for(let n=0;n<s.length;n++)i[n]=s[n]}else if(e==="quaternion")r.quaternion.set(s[0],s[1],s[2],s[3]);else if(e==="pivot"){const i=r.pivot??=new fe;t?i[t]=s[0]:i.fromArray(s)}else t?r[e][t]=s[0]:r[e].set(s[0],s[1],s[2])}function Nm({node:r,property:e}){if(e==="morphTargetInfluences"){const s=r.morphTargetInfluences,i=s.slice();return()=>{for(let n=0;n<i.length;n++)s[n]=i[n]}}if(e==="quaternion"||e==="rotation"){const s=r.quaternion.clone(),{x:i,y:n,z:a,order:o}=r.rotation;return()=>{r.quaternion.copy(s),r.rotation.set(i,n,a,o,!1)}}if(e==="pivot"){const s=r.pivot,i=s?.clone();return()=>{r.pivot=s&&i?s.copy(i):null}}const t=r[e].clone();return()=>{r[e].copy(t)}}function Vm(r,e,t){const s=new Map(e[t.clipIndex].map(i=>[i.track.name,i.track]));if(s.size!==r.length)throw new Error("Incompatible prefab blend tracks");for(const{track:i,buffer:n,property:a}of r){const o=s.get(i.name);if(!o||o.size!==n.length)throw new Error("Incompatible prefab blend tracks");const c=new Float64Array(n.length);o.sample(t.time,c);let l=1-t.weight,f=t.weight;if(a==="quaternion"){const u=n[0]*c[0]+n[1]*c[1]+n[2]*c[2]+n[3]*c[3];if(Math.abs(u)<.999999){const h=Math.acos(Math.abs(u));l=Math.sin(h*l)/Math.sin(h),f=Math.sin(h*f)/Math.sin(h)}u<0&&(f=-f)}for(let u=0;u<n.length;u++)n[u]=l*n[u]+f*c[u];if(a==="quaternion"){const u=Math.hypot(n[0],n[1],n[2],n[3]);for(let h=0;h<4;h++)n[h]/=u}if(!n.every(Number.isFinite))throw new RangeError("Non-finite prefab blend "+i.name)}}class th{constructor(e){this.prefab=e;const t=new Map;nc(e.root,s=>{const i=Dm(s);t.set(s,i),i instanceof ve&&i.hasDeformation&&this.deformed.push(i),s.parent&&t.get(s.parent).add(i)});for(const s of e.variants)for(const{mesh:i}of s.bindings)if(!t.has(i))throw new Error("Detached prefab variant binding");this.nodes=t,this.root=this.getNode(e.root);try{for(const[s,i]of t){if(!(s instanceof kt&&i instanceof kt))continue;const n=s.skeleton;let a=this.rigs.get(n);if(!a){const o=n.bones.map(c=>{const l=t.get(c);if(!(l instanceof Gt))throw new Error("Invalid prefab bone mapping");return l});a=new ic(o,n.boneInverses),this.rigs.set(n,a)}i.bindMode=s.bindMode,i.bind(a,s.bindMatrix)}this.updatePose()}catch(s){throw this.dispose(),s}lo.set(this.root,this)}prefab;root;nodes;active=[];index=null;seconds=0;selected;secondary=null;rigs=new Map;deformed=[];disposed=!1;static fromRoot(e){return lo.get(e)}get clipIndex(){return this.index}get time(){return this.seconds}get variant(){return this.selected?.name??null}get blend(){return this.secondary}selectVariant(e){this.checkBindings();const t=e===null?void 0:this.prefab.variants.find(s=>s.name===e);if(e!==null&&!t)throw new Error("Unknown prefab variant "+e);for(const{mesh:s}of this.selected?.bindings??[])this.getNode(s).material=s.material;for(const{mesh:s,material:i}of t?.bindings??[])this.getNode(s).material=i;return this.selected=t,this}dispose(){if(this.disposed)return;this.disposed=!0;const e=[];for(const t of this.rigs.values())try{t.dispose()}catch(s){e.push(s)}if(this.rigs.clear(),e.length)throw new AggregateError(e,"Failed to release prefab skeletons")}checkBindings(){if(this.disposed)throw new Error("Disposed prefab instance");if(this.deformed.length){for(const[e,t]of this.rigs)if(e.bones.length!==t.bones.length||e.bones.some((s,i)=>this.nodes.get(s)!==t.bones[i]||e.boneInverses[i].elements.some((n,a)=>n!==t.boneInverses[i].elements[a])))throw new Error("Invalid prefab bone mapping");for(const[e,t]of this.nodes){if(e instanceof kt&&(!(t instanceof kt)||this.rigs.get(e.skeleton)!==t.skeleton||e.bindMode!==t.bindMode||e.bindMatrix.elements.some((s,i)=>s!==t.bindMatrix.elements[i])))throw new Error("Unsupported prefab skeleton override on "+t.name);if(e instanceof ve&&t instanceof ve&&e.geometry.morphTargetCount&&(e.morphTargetInfluences===t.morphTargetInfluences||e.geometry.morphTargetCount!==t.morphTargetInfluences.length))throw new Error("Invalid prefab Morph override on "+t.name)}}}updatePose(){this.root.updateWorldMatrix(!0,!0);for(const e of this.rigs.values())e.update();for(const e of this.deformed)e.updatePose()}getNode(e){const t=this.nodes.get(e);if(!t)throw new Error("Unknown prefab template node");return t}checkTargets(e){for(const{node:t,template:s}of e){let i=t,n=s;for(;i!==this.root;){if(!n.parent||!i.parent||this.nodes.get(n.parent)!==i.parent)throw new Error("Detached or reparented prefab target");i=i.parent,n=n.parent}}}sample(e,t,s=null){this.checkBindings();const i=this.prefab.clips[e];if(!Number.isInteger(e)||!i||!Number.isFinite(t)||t<0||t>i.duration)throw new RangeError("Invalid prefab clip index or sample time");const n=this.index===e?this.active:fo.get(this.prefab)[e].map(l=>({...l,node:this.getNode(l.template),buffer:new Float64Array(l.track.size)}));this.checkTargets(n);for(const{track:l,buffer:f}of n)if(l.sample(t,f),!f.every(Number.isFinite))throw new RangeError("Non-finite prefab sample "+l.name);let a=null;if(s!==null){const{clipIndex:l,time:f,weight:u}=s,h=this.prefab.clips[l];if(!Number.isInteger(l)||!h||!Number.isFinite(f)||f<0||f>h.duration||!Number.isFinite(u)||u<0||u>1)throw new RangeError("Invalid prefab blend");a=Object.freeze({clipIndex:l,time:f,weight:u}),Vm(n,fo.get(this.prefab),a)}const o=n!==this.active;o&&this.checkTargets(this.active);const c=this.deformed.length?(o?this.active.concat(n):n).map(Nm):null;try{if(o)for(const l of this.active)Fm(l);for(const l of n)jm(l);this.updatePose()}catch(l){if(c){for(const f of c)f();this.updatePose()}throw l}return this.active=n,this.index=e,this.seconds=t,this.secondary=a,this}}const Tn=["position","normal","tangent"];function ql(r){for(;r.parent;)r=r.parent;return r}function sh(r,e){if(!e.length||e.length!==r.geometry.morphTargetCount||e.some(t=>!Number.isFinite(Math.fround(t))))throw new Error("Invalid scene morph weights")}function rh(r){const e=r.skeleton;if(!e||!e.bones.length||e.boneInverses.length!==e.bones.length||new Set(e.bones).size!==e.bones.length||e.bones.some(s=>!(s instanceof Gt)||ql(s)!==ql(r)))throw new Error("Broken scene skeleton hierarchy");const{maxJoint:t}=ou(r.geometry,r.id);if(t<0||t>=e.bones.length)throw new Error("Invalid scene joint index")}function uo(r){if(!r.isAffine()||!r.elements.every(e=>Number.isFinite(Math.fround(e)))||!r.clone().tryInvert())throw new Error("Invalid scene binding matrix");return r}function Wl(r){const e=new Me;return e.elements.set(r),uo(e)}function ih(r){if(Object.keys(r.morphAttributes).some(e=>!Tn.some(t=>t===e)))throw new Error("Unknown scene morph channel");for(let e=0;e<r.morphTargetCount;e++)if(!Tn.some(t=>r.morphAttributes[t]?.[e]))throw new Error("Empty scene morph target")}function qm(r,e,t,s){const i={skeletons:[],bindings:[],morphs:[],weights:[]},n=new Set;for(const a of r){if(!(a instanceof ve)||((a.geometry.morphTargetCount||a.morphTargetInfluences.length)&&(sh(a,a.morphTargetInfluences),i.weights.push({node:t(a),values:a.morphTargetInfluences.slice()})),!(a instanceof kt)))continue;rh(a);const o=a.skeleton;if(!n.has(o)){if(n.add(o),o.bones.some(c=>!r.has(c)))throw new Error("Broken scene bone reference");i.skeletons.push({id:t(o),bones:o.bones.map(t),inverses:o.boneInverses.map(c=>Array.from(uo(c).elements))})}i.bindings.push({node:t(a),skeleton:t(o),mode:a.bindMode,matrix:Array.from(uo(a.bindMatrix).elements)})}for(const a of e){if(ih(a),!a.morphTargetCount)continue;const o={};for(const c of Tn){const l=a.morphAttributes[c];l&&(o[c]=Array.from(l,f=>f?{normalized:f.normalized,data:s.add(f.array,f.data.stride,f.offset,f.itemSize)}:null))}i.morphs.push({geometry:t(a),relative:a.morphTargetsRelative,channels:o})}return i}function Wm(r,e,t){const s=new Set;for(const i of r.morphs){const n=e.get(i.geometry);if(!n||s.has(i.geometry))throw new Error("Invalid scene morph geometry reference");s.add(i.geometry),n.morphTargetsRelative=i.relative;for(const a of Tn){const o=i.channels[a];o&&(n.morphAttributes[a]=o.map(c=>{if(!c)return;const l=t.read(c.data);if(l instanceof Uint8ClampedArray)throw new Error("Invalid scene morph array");return new gi(l,3,c.normalized)}))}if(!n.morphTargetCount)throw new Error("Empty scene morph geometry");ih(n),n.validateAttributes()}}function $m(r,e,t){for(const a of r.skeletons){const o=a.bones.map(c=>{const l=e.get(c);if(!(l instanceof Gt))throw new Error("Broken scene bone reference "+c);return l});t.set(a.id,new ic(o,a.inverses.map(Wl)))}const s=new Set,i=new Set,n=new Set;for(const a of r.bindings){const o=e.get(a.node),c=t.get(a.skeleton);if(!(o instanceof kt)||!c||s.has(o))throw new Error("Invalid scene skin binding");o.bindMode=a.mode,o.bind(c,Wl(a.matrix)),s.add(o),n.add(c)}if(n.size!==t.size)throw new Error("Unreachable scene skeleton");for(const a of r.weights){const o=e.get(a.node);if(!(o instanceof ve)||i.has(o))throw new Error("Invalid scene weight reference");sh(o,a.values),o.morphTargetInfluences=a.values.slice(),i.add(o)}for(const a of e.values()){if(a instanceof kt&&!s.has(a))throw new Error("Missing scene skin binding");if(a instanceof ve&&a.geometry.morphTargetCount&&!i.has(a))throw new Error("Missing scene weights")}}function $l(r){r.updateMatrixWorld(!0);const e=new Set;r.traverse(t=>{!(t instanceof ve)||!t.hasDeformation||(t instanceof kt&&(rh(t),e.has(t.skeleton)||(t.skeleton.update(),e.add(t.skeleton))),t.updatePose())})}const Dr=new WeakMap,ci="lumesh.materialFactories.v1",_l=new WeakMap,Ia=new WeakMap,li=256;function Hl(r){const e=[];for(const t of r)try{t.dispose()}catch(s){e.push(s)}return e}function me(r){let e=Dr.get(r);if(!e){const t=crypto.getRandomValues(new Uint8Array(16));e=Array.from(t,s=>s.toString(16).padStart(2,"0")).join(""),Dr.set(r,e)}return e}function nr({maxBytes:r=256*1024*1024,signal:e,allowedExtensions:t}){if(e?.throwIfAborted(),t!==void 0&&(!Array.isArray(t)||!t.every(s=>typeof s=="string"&&s.trim())||new Set(t).size!==t.length))throw new TypeError("Invalid scene extension allowlist");if(!Number.isSafeInteger(r)||r<0)throw new RangeError("Invalid scene byte budget");if(new Uint8Array(new Uint16Array([1]).buffer)[0]!==1)throw new Error("Scene archive requires little-endian storage");return r}function ho(r){return[r.r,r.g,r.b]}function Ta([r,e,t]){return new tt().setRGB(r,e,t)}function _m(r,e,t){t?r.validateAttributes():r.validate();const{drawRange:s,index:i}=r,n=Object.entries(r.attributes).map(([a,o])=>({name:a,itemSize:o.itemSize,normalized:o.normalized,data:e.add(o.array,o.data.stride,o.offset,o.itemSize)}));return{id:me(r),attributes:n,index:i&&e.add(i.array),groups:r.groups.map(a=>({...a})),drawRange:{start:s.start,count:s.count===1/0?null:s.count}}}function Yl(r,e,t,s){if(!s&&(!Ju(r)||!t&&(r.vertexExtension||r instanceof Re&&r.extension)))throw new Error("Unsupported scene material "+r.name);function i(n){return n?(e.add(n),me(n)):null}return{id:me(r),name:r.name,visible:r.visible,side:r.side,transparent:r.transparent,depthTest:r.depthTest,depthWrite:r.depthWriteOverride??null,colorWrite:r.colorWrite,opacity:r.opacity,alphaTest:r.alphaTest,color:ho(r.color),vertexColors:r.vertexColors,...r.hasUVTransform||r.uvCenter.x!==.5||r.uvCenter.y!==.5||!r.uvAffectsUV1?{uv:{tiling:r.uvTiling.toArray(),offset:r.uvOffset.toArray(),center:r.uvCenter.toArray(),rotation:r.uvRotation,affectsUV1:r.uvAffectsUV1}}:{},map:i(r.map),alphaMap:i(r.alphaMap),alphaMapChannel:r.alphaMapChannel,displacementMap:i(r.displacementMap),displacementScale:r.displacementScale,displacementBias:r.displacementBias,standard:r instanceof Re?{roughness:r.roughness,metalness:r.metalness,emissive:ho(r.emissive),emissiveIntensity:r.emissiveIntensity,normalScale:r.normalScale.toArray(),aoMapIntensity:r.aoMapIntensity,roughnessMap:i(r.roughnessMap),metalnessMap:i(r.metalnessMap),normalMap:i(r.normalMap),emissiveMap:i(r.emissiveMap),aoMap:i(r.aoMap),lightMap:i(r.lightMap),lightMapIntensity:r.lightMapIntensity}:null}}function Xl(r,e){if(!(r.constructor===Zt||r.constructor===zn||r.constructor===Ks||r.constructor===oo)||r.source.images.length!==(r instanceof Ks?6:1))throw new Error("Unsupported scene texture");return e.add(r.source),{id:me(r),source:me(r.source),dataTexture:r instanceof zn,offset:r.offset.toArray(),repeat:r.repeat.toArray(),center:r.center.toArray(),rotation:r.rotation,channel:r.channel,uvTransformMode:r.uvTransformMode,semantic:r.semantic,wrapS:r.wrapS,wrapT:r.wrapT,minFilter:r.minFilter,magFilter:r.magFilter,mipmapFilter:r.mipmapFilter,anisotropy:r.anisotropy,generateMipmaps:r.generateMipmaps,alphaWeightedMipmaps:r.alphaWeightedMipmaps,preserveAlphaCoverage:r.preserveAlphaCoverage}}class $0{registry=new cm;save(e,t={}){return this.serializeResourcesAsync(e,t)}load(e,t={}){return this.parseResourcesAsync(e,t)}inspect(e,t={}){const s=[],i=this.registry,n=o=>o instanceof Error?o.message:String(o),a=(o,c,l)=>{try{l()}catch(f){s.push({path:o,code:c,message:n(f)})}};try{const{json:o,binary:c}=this.serialize(e,t);return{ok:!0,nodes:o.nodes.length+o.instances.reduce((l,f)=>l+f.nodes.length,0),bytes:new TextEncoder().encode(JSON.stringify(o)).length+c.byteLength,issues:s}}catch(o){let c=function(h,p,d){if(d>li||l.has(h)){s.push({path:p,code:"node",message:"Repeated or too deep scene node"});return}l.add(h);const m=i.factories.forValue(h);if(a(p,"node",()=>{if(h!==e&&![He,bs,Gt,ve,kt,ns,vt].some(g=>h.constructor===g)&&!gn(h)&&!m&&!i.nodeType(h)&&!i.writeNative(h,me(h)))throw new Error("Unsupported scene node "+h.constructor.name)}),m&&a(p,"dependency",()=>Ji(m,h,me,!!t.snapshot,new Set,new Set,new Set)),h instanceof vt&&(!h.complete||!h.proxyValid)&&s.push({path:p,code:"dependency",message:"Incomplete or invalid HLOD"}),h instanceof ve){for(const g of["clipping","directLightMap"])h[g]&&s.push({path:p+"."+g,code:"dependency",message:"Detach runtime mesh."+g});a(p+".geometry","geometry",()=>h instanceof Ya?h.geometry.validateAttributes():h.geometry.validate());for(let g=0;g<h.materialCount;g++)a(p+".material["+g+"]","material",()=>{const v=h.getMaterialAt(g),y=i.factories.forValue(v);if(!Ju(v)&&!y)throw new Error("Unsupported scene material "+v.constructor.name);const w=new Set;y&&Ji(y,v,me,!!t.snapshot,new Set,new Set,w),Yl(v,w,!0,!!y);const x=b=>(b&&w.add(b),b&&me(b));y||Dl(v,me(v),x),v instanceof St&&Vl(v,me(v),x);for(const b of w)Xl(b,new Set)})}a(p,"component",()=>{const g=new Nl(i,me,!!t.snapshot);g.visit(h),g.inspectTargets((v,y,w)=>f.push({path:p+"."+v+"."+y,target:w}))}),h.children.forEach((g,v)=>{m?.generated?.(h,g)||c(g,p+"/"+(g.name||g.constructor.name)+"["+v+"]",d+1)})};t.signal?.throwIfAborted();const l=new Set,f=[];a("/","archive",()=>c(e,"/Scene",0));for(const{path:h,target:p}of f)l.has(p)||s.push({path:h,code:"dependency",message:"Missing scene target "+(p.name||p.constructor.name)});const u=n(o);return s.some(h=>h.message===u)||s.push({path:"/Scene",code:u.includes("budget")?"budget":"archive",message:u}),{ok:!1,nodes:l.size,bytes:null,issues:s}}}createSession(e,t){return new ym((s,i)=>this.encode(e,s,i),t)}getExtensions(e){return(_l.get(e)??[]).map(t=>({...t}))}dispose(e){const t=Ia.get(e);if(!t)return;Ia.delete(e);const s=Hl(t);if(s.length)throw new AggregateError(s,"Failed to release scene resources")}serialize(e,t={}){const{json:s,writer:i}=this.encode(e,t),n=i.finish();return s.checksum=Cs(n),Ys(s,nr(t)-n.byteLength,t.allowedExtensions),{json:s,binary:n}}encode(e,t,s){const i=nr(t),n=this.registry,a=Gl(),o=new Set,c=new Set,l=new Nl(n,me,!!t.snapshot,s);if(e.constructor!==$s)throw new Error("Unsupported scene root");const f=new Wg(i),u=new Set,h=new Set,p=new Set,d=new Set,m=[],g=new Set,v=[],y=[],w=[],x=new Set,b=[],S=n.components(e,Yc.type).map(T=>T instanceof Yc?T.archiveEnvironment(e):void 0).find(T=>T!==void 0);function M(T,V,N=!1){if(V>li)throw new RangeError("Scene hierarchy too deep");const q=th.fromRoot(T);if(q){if(N)throw new Error("Nested prefabs are unsupported");for(const ze of q.nodes.values())l.visit(ze);x.add(q.prefab),v.push(Tm(q,me,li-V)),(q.variant!==null||q.blend)&&w.push({root:me(q.root),variant:q.variant,blend:q.blend&&{...q.blend}});return}g.add(T);const ee=l.visit(T),ne=n.factories.forValue(T),ce=gn(T)||T.constructor===ns||T.constructor===vt;if((ee||ne||ce)&&N)throw new Error("Custom nodes in prefab templates are unsupported");ne&&a.factories.push(Ji(ne,T,me,!!t.snapshot,u,h,p));const ie=ne?.generated?T.children.filter(ze=>!ne.generated(T,ze)):T.children,se=n.writeNative(T,me(T)),he=T===S?.sun?S.light:void 0;if(he&&se?.kind==="directional"){const{color:ze,intensity:Z,radius:pe}=he;se.color=[ze.r,ze.g,ze.b],se.intensity=Z,se.shadow.angularRadius=pe}se&&b.push(se);const Se=T===e?"Scene":ee||se||ne||T.constructor===ns||T.constructor===vt||T.constructor===He?"Object3D":T.constructor===Gt?"Bone":T.constructor===kt?"SkinnedMesh":T.constructor===ve||gn(T)?"Mesh":T.constructor===bs?"Group":null;if(!Se)throw new Error("Unsupported scene node "+T.name+" ("+T.constructor.name+")");if(T instanceof ve){if(T.clipping)throw new Error("Detach runtime mesh.clipping before serialization");if(T.directLightMap)throw new Error("Unsupported mesh.directLightMap, detach the runtime atlas before serialization");if(u.add(T.geometry),T instanceof Ya?o.add(T.geometry):c.add(T.geometry),T.grouped){T.groupState();const ze=Array.from({length:T.materialCount},(Z,pe)=>T.getMaterialAt(pe));for(const Z of ze)h.add(Z);b.push({kind:"slots",node:me(T),materials:ze.map(me)})}else h.add(T.material)}const de=he?.quaternion??T.quaternion;m.push({id:me(T),type:Se,name:T.name,children:ie.map(me),visible:T.visible,layers:T.layers.mask,castShadow:T.castShadow,receiveShadow:T.receiveShadow,position:T.position.toArray(),scale:T.scale.toArray(),quaternion:[de.x,de.y,de.z,de.w],...T.pivot&&{pivot:T.pivot.toArray()},up:T.up.toArray(),order:T.rotation.order,geometry:T instanceof ve?me(T.geometry):null,material:T instanceof ve?me(T.material):null});for(const ze of ie)M(ze,V+1,N)}M(e,0);const k=Array.from(x,T=>{M(T.root,0,!0);for(const{name:V,bindings:N}of T.variants)y.push({prefab:me(T),name:V,bindings:N.map(({mesh:q,material:ee})=>(h.add(ee),{source:me(q),material:me(ee)}))});return{id:me(T),root:me(T.root),clips:T.clips.map(Bm)}});l.collect(u,h,p);for(const T of h){const V=n.factories.forValue(T);V&&a.factories.push(Ji(V,T,me,!!t.snapshot,u,h,p))}const E=Array.from(u,T=>(T instanceof un&&a.billboardGeometries.push(me(T)),_m(T,f,o.has(T)&&!c.has(T)))),z=qm(g,u,me,f),R=t.extensions?.map(T=>({...T}))??this.getExtensions(e);if(R.some(T=>T.name===ci))throw new Error("Reserved scene extension "+ci);const B=R.length||z.morphs.length||m.some(T=>T.type==="SkinnedMesh"||T.type==="Bone"),{plugins:P,captured:L}=this.registry.save(e,me,t.allowedExtensions),C=Array.from(h,T=>Yl(T,p,L.has(T),!!n.factories.forValue(T))),j=T=>T?(p.add(T),me(T)):null;for(const T of h)if(!n.factories.forValue(T)){const V=Dl(T,me(T),j);V&&a.surfaces.push(V)}const I=Array.from(g).filter(T=>T.usesLocalMatrix).map(T=>({node:me(T),matrix:Array.from(T.matrix.elements)})),G=Array.from(h).filter(T=>T.customRasterState||T.blending!=="alpha"||T.blendEquation!=="add"||T.premultipliedAlpha).map(T=>({material:me(T),blending:T.blending,blendEquation:T.blendEquation,premultipliedAlpha:T.premultipliedAlpha,depthFunc:T.depthFunc,colorWriteMask:T.colorWriteMask,polygonOffsetUnits:T.polygonOffsetUnits,polygonOffsetFactor:T.polygonOffsetFactor,stencil:T.stencil&&{...T.stencil}})),$=Array.from(h).filter(T=>T instanceof St).map(T=>Vl(T,me(T),j)),_=Array.from(g).filter(T=>T instanceof hr&&T.ies).map(T=>({node:me(T),photometry:xm(T.ies)})),K=Mm(e,j,f,S?.env,S?.sky),re=Array.from(p,T=>Xl(T,d)),X=Array.from(d,T=>({id:me(T),width:T.width,height:T.height,data:f.add(T.images[0].data)})),J=Array.from(d).filter(T=>T.images.length===6).map(T=>({source:me(T),faces:T.images.slice(1).map(V=>f.add(V.data))})),Q=new Map;for(const T of p)T instanceof oo&&(Q.has(T.source)||Q.set(T.source,[]),Q.get(T.source).push(me(T)));for(const T of d)T.levels&&a.chains.push({source:me(T),format:T.blocks??null,views:Q.get(T)??[],levels:T.levels.slice(1).map(V=>f.add(V.data))});dm(a,g,me,f);const ue=l.finish(f),A={rig:z,extensions:R,variants:y,playback:w,components:b,physical:$,profiles:_,world:K,cubes:J,plugins:P,affine:I,raster:G},D=I.length||G.length||P.length||$.length||_.length||J.length||K.environment||K.sky||K.linear||K.height||K.probes.length||K.grid;return{json:{format:"Lumesh",...Object.values(a).some(T=>T.length)?{version:8,...A,features:ue,special:a}:ue.length?{version:7,...A,features:ue}:D?{version:6,...A}:b.length?{version:5,rig:z,extensions:R,variants:y,playback:w,components:b}:y.length||w.length?{version:4,rig:z,extensions:R,variants:y,playback:w}:B?{version:3,rig:z,extensions:R}:{version:2},checksum:0,prefabs:k,instances:v,scene:{root:me(e),background:e.background&&ho(e.background),environmentRotation:S?.rotation??e.environmentRotation,environmentIntensity:S?.intensity??e.environmentIntensity,backgroundIntensity:e.backgroundIntensity,exposure:e.exposure,shadowBudgetBytes:e.shadowBudgetBytes,debugView:e.debugView},nodes:m,geometries:E,materials:C,textures:re,images:X},writer:f}}async serializeResourcesAsync(e,t={}){return this.createSession(e,0).save({...t,chunked:t.chunked??!1})}async loadPackage(e,t={}){const s=nr(t),i=await e.select(t.roots,t.signal,s,t.allowedExtensions);t.signal?.throwIfAborted();const{json:n,binary:a}=Vu(i.json,i.blocks);return this.restore(n,a)}async parseResourcesAsync(e,t={}){const s=nr(t),{signal:i,allowedExtensions:n}=t,{json:a,binary:o}=await Hg(e,s,(c,l)=>Ys(c,l,n),i);return i?.throwIfAborted(),this.restore(a,o)}serializeExternal(e,t,s={}){rc(t);const{json:i,binary:n}=this.serialize(e,s),a={format:"LumeshExternal",version:1,document:i,binary:{path:t,byteLength:n.byteLength}};if(new TextEncoder().encode(JSON.stringify(a)).length+n.byteLength>nr(s))throw new RangeError("Scene exceeds byte budget");return{json:a,binary:n}}loadAsync(e,t={}){return this.read(e,t)}parseExternalAsync(e,t,s={}){return this.read({manifest:e,resolve:t},s)}loadFromProviderAsync(e,t={}){return this.read({providers:e},t)}async read(e,t){const s={...t},i=nr(s),n=s.allowedExtensions?.slice(),{document:a,binary:o}=await Em(e,s,i,(c,l)=>Ys(c,l,n));return s.signal?.throwIfAborted(),this.restore(a,o)}parse({json:e,binary:t},s={}){const i=nr(s);if(!(t instanceof ArrayBuffer))throw new TypeError("Expected scene binary ArrayBuffer");const n=Ys(e,i-t.byteLength,s.allowedExtensions);return this.restore(n,t)}restore(e,t){if(t instanceof ArrayBuffer&&Cs(t)!==e.checksum)throw new Error("Scene binary checksum mismatch");const s=t instanceof no?t:new no(t),i=e.version===8?e.special:Gl(),n=e.version===2?void 0:e.extensions.find(z=>z.name===ci);if(n){if(e.version!==3&&e.version!==4)throw new Error("Invalid material factory table version");const z=Du(JSON.parse(n.data),ci),R=new Set(e.materials.map(B=>B.id));if(z.some(B=>B.kind!=="material"||!R.delete(B.owner)||new Set(B.resources.map(P=>P.name)).size!==B.resources.length))throw new TypeError("Invalid material factory table");i.factories.push(...z)}const a=new Map(i.draws.map(z=>[z.node,z])),o=new Map(i.factories.map(z=>[z.owner,z])),c=new Map(i.surfaces.map(z=>[z.material,z])),l=new Map(i.lods.map(z=>[z.node,new Map(z.levels.map(R=>[R.mesh,R.error]))])),f=new Set(i.billboardGeometries),u=new Set(i.chains.map(z=>z.source)),h=new Set(i.chains.flatMap(z=>z.views)),p=new Map,d=new Set,m=new Set;for(const z of e.nodes)if(z.geometry){const R=a.get(z.id);R&&!R.records?m.add(z.geometry):d.add(z.geometry)}const g=new Map,v=new Map,y=new Map,w=new Map,x=new Map,b=[],S=[],M=()=>[...new Set([...S.slice().reverse(),...b,...x.values(),...g.values(),...v.values(),...y.values()])],k=new Set;function E(z,R){const B=R&&z.get(R);if(!R||!B)throw new Error("Broken scene reference "+R);return k.add(R),B}try{let z=function(A,D,O,T){if(O>li)throw new RangeError("Scene hierarchy too deep");if(T&&(T.count++,T.depth=Math.max(T.depth,O)),A instanceof vt){const V=K.get(D).map(N=>I.get(N)).filter(N=>N instanceof vt);V.length&&A.restoreBranches(V)}for(const V of K.get(D)){if(k.has(V))throw new Error("Cycle or repeated scene child "+V);if(!T&&J.has(V)){const ee=E(J,V),ne=E(re,ee.prefab),ce=X.get(ne);if(ee.nodes.length!==ce.count)throw new Error("Incomplete prefab mapping");if(O+1+ce.depth>li)throw new RangeError("Scene hierarchy too deep");const ie=Lm(ee,ne,I,Dr,ue.get(ee.root));b.push(ie),A.add(ie.root);continue}const N=E(I,V);if(N instanceof $s)throw new Error("Nested scene "+V);const q=l.get(D)?.get(V);A instanceof ns&&N instanceof ve&&q!==void 0?A.addLevel(N,q):N.parent!==A&&A.add(N),z(N,V,O+1,T)}};for(const A of e.geometries){const D=f.has(A.id)?new un:new wt;if(D instanceof un){for(const O of Object.keys(D.attributes))delete D.attributes[O];D.setIndex(null)}g.set(A.id,D);for(const O of A.attributes){const T=s.read(O.data);if(T instanceof Uint8ClampedArray||D.getAttribute(O.name))throw new TypeError("Invalid scene attribute "+O.name);D.setAttribute(O.name,new gi(T,O.itemSize,O.normalized))}if(A.index){const O=s.read(A.index);if(!(O instanceof Uint16Array||O instanceof Uint32Array))throw new TypeError("Invalid scene index");D.setIndex(O)}for(const O of A.groups)D.addGroup(O.start,O.count,O.materialIndex);D.setDrawRange(A.drawRange.start,A.drawRange.count??1/0),m.has(A.id)&&!d.has(A.id)?D.validateAttributes():D.validate()}e.version!==2&&Wm(e.rig,g,s);const R="world"in e?Sm(e.world.grid,s):null;for(const A of e.images){const D=s.read(A.data);if(!(D instanceof Uint8Array||D instanceof Uint8ClampedArray||D instanceof Float32Array))throw new TypeError("Invalid scene image "+A.id);if(u.has(A.id)){if(!(D instanceof Uint8Array))throw new Error("Expected mip bytes");p.set(A.id,{width:A.width,height:A.height,data:D});continue}w.set(A.id,new Xs({width:A.width,height:A.height,data:D}))}if("world"in e)for(const A of e.cubes){const D=w.get(A.source).images[0],O=A.faces.map(T=>{const V=s.read(T);if(!(V instanceof Uint8Array||V instanceof Uint8ClampedArray||V instanceof Float32Array))throw new Error("Invalid cube pixels");return{width:D.width,height:D.height,data:V}});w.set(A.source,new Xs([D,...O]))}const B=new Map(Gu(i).map(({data:A})=>[A,s.read(A)]));for(const A of i.chains){const D=p.get(A.source);let{width:O,height:T}=D;const V=[D,...A.levels.map(N=>{const q=B.get(N);if(!(q instanceof Uint8Array))throw new Error("Expected mip bytes");return O=Math.max(1,Math.floor(O/2)),T=Math.max(1,Math.floor(T/2)),{width:O,height:T,data:q}})];w.set(A.source,new Xs({blocks:A.format??void 0,levels:V}))}const P=new wm(this.registry,"features"in e?e.features:[],s,S,k,new Set([...g.keys(),...e.materials.map(A=>A.id),...e.textures.map(A=>A.id)]));for(const A of e.textures){const D=E(w,A.source);if(D.images.length===6&&A.dataTexture)throw new Error("Invalid cube view");const O=h.has(A.id)?new oo(D):D.images.length===6?new Ks(D):A.dataTexture?new zn(D):new Zt(D);y.set(A.id,O),O.offset.fromArray(A.offset),O.repeat.fromArray(A.repeat),O.center.fromArray(A.center),O.rotation=A.rotation,O.channel=A.channel,O.uvTransformMode=A.uvTransformMode,O.semantic=A.semantic,O.wrapS=A.wrapS,O.wrapT=A.wrapT,O.minFilter=A.minFilter,O.magFilter=A.magFilter,O.mipmapFilter=A.mipmapFilter,O.anisotropy=A.anisotropy,O.generateMipmaps=A.generateMipmaps,O.alphaWeightedMipmaps=A.alphaWeightedMipmaps,O.preserveAlphaCoverage=A.preserveAlphaCoverage}const L=A=>A===null?null:E(y,A),C=A=>{const D=g.get(A)??y.get(A)??v.get(A);if(!D)throw new Error("Missing factory resource "+A);return k.add(A),D},j=new Map(("world"in e?e.physical:[]).map(A=>[A.material,A]));for(const A of e.materials){const D=A.standard,O=j.get(A.id),T=o.get(A.id),V=c.get(A.id),N=T?this.registry.factories.restore(T,C,S):V?fm(V,L):O?new St:D?new Re:new Te;if(!(N instanceof Te))throw new Error("Invalid material factory");if(v.set(A.id,N),!!D!=N instanceof Re)throw new Error("Invalid standard material data");O&&N instanceof St&&bm(N,O,L),N.name=A.name,A.uv&&(N.uvTiling.fromArray(A.uv.tiling),N.uvOffset.fromArray(A.uv.offset),N.uvCenter.fromArray(A.uv.center),N.uvRotation=A.uv.rotation,N.uvAffectsUV1=A.uv.affectsUV1),N.setValues({visible:A.visible,side:A.side,transparent:A.transparent,depthTest:A.depthTest,depthWrite:A.depthWrite??void 0,colorWrite:A.colorWrite,opacity:A.opacity,alphaTest:A.alphaTest,color:Ta(A.color),vertexColors:A.vertexColors,map:L(A.map),alphaMap:L(A.alphaMap),alphaMapChannel:A.alphaMapChannel,displacementMap:L(A.displacementMap),displacementScale:A.displacementScale,displacementBias:A.displacementBias}),D&&N instanceof Re&&(N.normalScale.fromArray(D.normalScale),N.setValues({roughness:D.roughness,metalness:D.metalness,emissive:Ta(D.emissive),emissiveIntensity:D.emissiveIntensity,aoMapIntensity:D.aoMapIntensity,roughnessMap:L(D.roughnessMap),metalnessMap:L(D.metalnessMap),normalMap:L(D.normalMap),emissiveMap:L(D.emissiveMap),aoMap:L(D.aoMap),lightMap:L(D.lightMap),lightMapIntensity:D.lightMapIntensity}))}if("world"in e)for(const A of e.raster)E(v,A.material).setValues(A);const I=new Map,G=new Map;if("components"in e)for(const A of e.components)G.set(A.node,A);for(const A of e.nodes){const D=A.type==="SkinnedMesh"?kt:A.type==="Mesh"?ve:null;if(!D&&(A.geometry||A.material))throw new Error("Unexpected mesh reference "+A.id);const O=G.get(A.id);let T;if(D){const ne=O?.kind==="slots"?O.materials.map(he=>E(v,he)):E(v,A.material),ce=a.get(A.id),ie=E(g,A.geometry),se=ce?pm(ce,ie,ne,B):new D(ie,ne);se.grouped&&se.groupState(),T=se}else if(o.has(A.id)){const ne=this.registry.factories.restore(o.get(A.id),C,S);if(!(ne instanceof He))throw new Error("Invalid node factory");T=ne}else l.has(A.id)?T=new ns:O&&O.kind!=="slots"?T=this.registry.readNative(O):P.nodes.has(A.id)?T=P.nodes.get(A.id):T=A.type==="Scene"?new $s:A.type==="Group"?new bs:A.type==="Bone"?new Gt:new He;I.set(A.id,T),T.name=A.name,T.layers.mask=A.layers,T.visible=A.visible,T.castShadow=A.castShadow,T.receiveShadow=A.receiveShadow,T.position.fromArray(A.position),T.scale.fromArray(A.scale),T.pivot=A.pivot?new fe().fromArray(A.pivot):null,T.up.fromArray(A.up),T.rotation.order=A.order;const[V,N,q,ee]=A.quaternion;T.quaternion.set(V,N,q,ee)}const $=e.scene,_=E(I,$.root);if(!(_ instanceof $s))throw new Error("Invalid scene root");if("world"in e){for(const A of e.affine){const D=new Me;D.elements.set(A.matrix),I.get(A.node).setLocalMatrix(D)}for(const A of e.profiles){const D=I.get(A.node);if(!(D instanceof hr))throw new Error("Invalid profile owner");D.ies=Hd.parse(A.photometry)}_.lightProbeGrid=R,km(_,e.world,L)}if(e.version!==2){gm(i,I,B),$m(e.rig,I,x);for(const[A,D]of x)Dr.set(D,A);_l.set(_,e.extensions.filter(A=>A.name!==ci).map(A=>({...A})))}const K=new Map(e.nodes.map(A=>[A.id,A.children])),re=new Map,X=new Map,J=new Map(e.instances.map(A=>[A.root,A])),Q=new Map,ue=new Map;if("variants"in e){for(const A of e.variants){const D=Q.get(A.prefab)??[];D.push(A),Q.set(A.prefab,D)}for(const A of e.playback)ue.set(A.root,A)}for(const A of e.prefabs){if(k.has(A.root))throw new Error("Repeated prefab root "+A.root);const D=E(I,A.root);if(!(D instanceof bs))throw new Error("Invalid prefab root "+A.root);const O={count:0,depth:0};z(D,A.root,0,O),e.version!==2&&$l(D);const T=Q.get(A.id)?.map(({name:N,bindings:q})=>({name:N,bindings:q.map(({source:ee,material:ne})=>{const ce=I.get(ee);if(!(ce instanceof ve))throw new Error("Invalid variant mesh "+ee);return{mesh:ce,material:E(v,ne)}})})),V=new Om(D,A.clips.map(Am),T);re.set(A.id,V),X.set(V,O)}z(_,$.root,0);for(const{node:A}of i.trees){const D=I.get(A);if(!D.complete||!D.proxyValid)throw new Error("Invalid HLOD hierarchy")}for(const A of J.keys())if(!k.has(A))throw new Error("Unreachable scene record "+A);for(const A of[g,v,y,w,I,re])for(const[D,O]of A){if(!k.has(D))throw new Error("Unreachable scene record "+D);Dr.set(O,D)}if(_.background=$.background&&Ta($.background),_.environmentRotation=$.environmentRotation,_.environmentIntensity=$.environmentIntensity,_.backgroundIntensity=$.backgroundIntensity,_.exposure=$.exposure,_.shadowBudgetBytes=$.shadowBudgetBytes,_.debugView=$.debugView,e.version!==2?$l(_):_.updateMatrixWorld(),"world"in e&&(e.plugins.length||"features"in e)){const A=new Map;for(const D of[g,v,y,w,I,re,x])for(const[O,T]of D)A.set(O,T);for(const D of b)for(const O of D.nodes.values())A.set(me(O),O);P.restore(_,A,Dr),this.registry.restore(_,e.plugins,A,S)}return Ia.set(_,M()),_}catch(z){const R=Hl(M());throw R.length?new AggregateError([z,...R],"Scene assembly and cleanup failed",{cause:z}):z}}}const Hm=[[1,"vertex"],[2,"fragment"],[4,"compute"]];function ac(r,e,t=0){function s(a,o,c){const l=r[o];if(l!==void 0&&(!Number.isSafeInteger(l)||l<0||c>l))throw new RangeError(a+" 超出 "+o+"，需要 "+c+"，上限 "+l)}s("绑定组 "+e.map(a=>a.frequency).join("/"),"maxBindGroups",e.length),s("绑定组与顶点流","maxBindGroupsPlusVertexBuffers",e.length+t);const i=new Map;function n(a,o,c){const l=o+c,f=(i.get(l)??0)+1;s(a+" "+o+" 绑定数",c,f),i.set(l,f)}for(const[a,o]of e.entries()){const c=new Set;for(const{binding:l,visibility:f,buffer:u,texture:h,sampler:p}of o.entries){const m=(o.frequencies?.[l]??(o.objectTable===l?"object":o.frequency))+"."+(o.names?.[l]??"bindings["+l+"]")+" @group("+a+") @binding("+l+")";if(c.has(l))throw new Error(m+" 重复绑定");c.add(l),s(m+" 绑定数","maxBindingsPerBindGroup",l+1);const g=u?.type==="storage"||u?.type==="read-only-storage";u&&(u.hasDynamicOffset&&n(m,"pipeline",g?"maxDynamicStorageBuffersPerPipelineLayout":"maxDynamicUniformBuffersPerPipelineLayout"),u.minBindingSize&&s(m,g?"maxStorageBufferBindingSize":"maxUniformBufferBindingSize",u.minBindingSize));for(const[v,y]of Hm)f&v&&(h&&n(m,y,"maxSampledTexturesPerShaderStage"),p&&n(m,y,"maxSamplersPerShaderStage"),u&&(n(m,y,g?"maxStorageBuffersPerShaderStage":"maxUniformBuffersPerShaderStage"),g&&y==="vertex"&&n(m,y,"maxStorageBuffersInVertexStage"),g&&y==="fragment"&&n(m,y,"maxStorageBuffersInFragmentStage")))}}}const Kl=["view","material","object","task"],Ym=["2d","2d-array","3d","cube","cube-array"],nh=r=>Number.isSafeInteger(r)&&r>=0&&r%4===0;function Xm(r,e){const{name:t,kind:s,visibility:i,dimension:n="2d",dynamic:a=!1,minBindingSize:o=0}=r,c=r.frequency+"."+t,l={binding:e,visibility:i};if(!Number.isInteger(i)||i<1||i>7||s==="read_write"&&i&1)throw new RangeError(c+" 无效 visibility "+i);if(r.dimension!==void 0&&s!=="texture"&&s!=="depth")throw new TypeError(c+" 不支持 dimension");if(s==="uniform"||s==="read"||s==="read_write"){if(typeof a!="boolean"||!nh(o))throw new RangeError(c+" 无效 dynamic 或 minBindingSize");const h=s==="uniform",p=r.wgslType??(h?"u32":"array<u32>"),d=typeof p=="string"&&/^array<([A-Za-z][A-Za-z0-9_]*)(?:,\s*[1-9][0-9]*)?>$/.exec(p);if(d&&h)throw new TypeError(c+" uniform 数组请使用已对齐的结构体");const m=d?d[1]:p;if(Jf(m,c+".wgslType"),m==="bool"||m==="array")throw new TypeError(c+" 无效缓冲类型 "+p);const g=Object.freeze({type:h?"uniform":s==="read"?"read-only-storage":"storage",hasDynamicOffset:a,...o?{minBindingSize:o}:{}}),v=h?"uniform":"storage, "+s;return{entry:{...l,buffer:g},declaration:"var<"+v+"> "+t+": "+p+";"}}if(r.dynamic!==void 0||r.minBindingSize!==void 0||r.wgslType!==void 0)throw new TypeError(c+" 不是缓冲区，不能指定 dynamic、minBindingSize 或 wgslType");if(s==="texture"||s==="depth"){if(!Ym.includes(n)||s==="depth"&&n==="3d")throw new TypeError(c+" 无效纹理维度 "+n);const h=s==="depth",p=Object.freeze({sampleType:h?"depth":"float",viewDimension:n}),d=n.replace("-","_");return{entry:{...l,texture:p},declaration:"var "+t+": texture_"+(h?"depth_"+d:d+"<f32>")+";"}}if(s!=="sampler"&&s!=="comparison")throw new TypeError(c+" 无效资源 kind "+s);const f=s==="comparison",u=Object.freeze({type:f?"comparison":"filtering"});return{entry:{...l,sampler:u},declaration:"var "+t+": "+(f?"sampler_comparison":"sampler")+";"}}function Km(r,e){const t=e.maxBindingsPerBindGroup??1e3,s=Math.min(e.maxBindGroups??4,e.maxBindGroupsPlusVertexBuffers??1/0);if(![s,t].every(u=>Number.isSafeInteger(u)&&u>=0&&u<=4294967295))throw new RangeError("无效 maxBindGroups 或 maxBindingsPerBindGroup");const i=new Set,n=Kl.filter(u=>r.some(h=>h?.frequency===u)),a=r.map(u=>{if(!u||!Kl.includes(u.frequency))throw new TypeError("无效资源 frequency "+u?.name);if(Jf(u.name,u.name),i.has(u.name))throw new Error("重复资源名 "+u.name);i.add(u.name);const h=u.frequency+"."+u.name;if(!s||u.group!==void 0&&(!Number.isInteger(u.group)||u.group<0||u.group>=s))throw new RangeError(h+" 超出 maxBindGroups，组索引 "+(u.group??0)+"，上限 "+s);if(!t||u.binding!==void 0&&(!Number.isInteger(u.binding)||u.binding<0||u.binding>=t))throw new RangeError(h+" 超出 maxBindingsPerBindGroup，绑定 "+(u.binding??0)+"，上限 "+t);return{d:u,group:u.group,binding:u.binding}}),o=new Map,c=new Map;function l(u,h){const{d:p,binding:d}=u,m=o.get(h)??new Set,g=c.get(h)??0;if(d!==void 0&&m.has(d))throw new Error(p.frequency+"."+p.name+" 重复绑定 @group("+h+") @binding("+d+")");if(g>=t)throw new RangeError(p.name+" 超出 maxBindingsPerBindGroup，上限 "+t);d!==void 0&&m.add(d),o.set(h,m),c.set(h,g+1),u.group=h}for(const u of a)u.group!==void 0&&l(u,u.group);function f(u,h=new Set){const p=n.indexOf(u.d.frequency)%s,d=[];for(let m=0;m<s;m++){const g=(p+m)%s;if(!(h.has(g)||u.binding!==void 0&&o.get(g)?.has(u.binding))){if((c.get(g)??0)<t)return l(u,g),!0;d.push(g)}}for(const m of d)if(!h.has(m)){h.add(m);for(const g of a)if(!(g.group!==m||g.d.group!==void 0||!f(g,h)))return g.binding!==void 0&&o.get(m).delete(g.binding),c.set(m,t-1),l(u,m),!0}return!1}for(const u of[!0,!1])for(const h of a)if(!(h.group!==void 0||h.binding!==void 0!==u)&&!f(h))throw new RangeError(h.d.name+" 无空闲绑定，maxBindGroups "+s+"，maxBindingsPerBindGroup "+t);return a.map(({d:u,group:h,binding:p})=>{if(p===void 0){const d=o.get(h);for(p=0;d.has(p);)p++;d.add(p)}return{d:u,group:h,binding:p}}).sort((u,h)=>u.group-h.group||u.binding-h.binding)}function Yr(r,e){if(!Array.isArray(r))throw new TypeError("资源描述需要数组");const t=Km(r,e),s=[],i=Object.create(null),n=[],a=e.maxBufferSize??Number.MAX_SAFE_INTEGER,o=e.maxUniformBufferBindingSize??a,c=e.maxStorageBufferBindingSize??a;let l=0;for(let p=0;l<t.length;p++){const d={},m={},g=[];for(;t[l]?.group===p;){const{d:v,binding:y}=t[l++],{name:w,frequency:x,kind:b,dynamic:S=!1,minBindingSize:M=0}=v,{entry:k,declaration:E}=Xm(v,y),z=S?b==="uniform"?e.minUniformBufferOffsetAlignment:e.minStorageBufferOffsetAlignment:1;if(!z||!Number.isSafeInteger(z)||z<1||z>4294967295||z&z-1)throw new RangeError(w+" 动态偏移对齐无效 "+z);if(M>a)throw new RangeError(w+" 超出 maxBufferSize，上限 "+a);d[y]=w,m[y]=x,i[w]=Object.freeze({group:p,binding:y,frequency:x,kind:b,dynamic:S,alignment:z,minBindingSize:M}),g.push(Object.freeze(k)),n.push("@group("+p+") @binding("+y+") "+E)}s.push(Object.freeze({frequency:m[g[0]?.binding]??"view",entries:Object.freeze(g),names:Object.freeze(d),frequencies:Object.freeze(m)}))}ac(e,s);const f=n.join(`
`)+(n.length?`
`:""),u=JSON.stringify([s,f]);function h(p,d){const m=i[p];if(!m?.dynamic)throw new TypeError(p+" 不是动态缓冲绑定");const g=d??m.minBindingSize,v=m.kind==="uniform"?o:c;if(!nh(g)||!g||g<m.minBindingSize||g>v||g>a)throw new RangeError(p+" 无效绑定大小 "+g+"，下限 "+m.minBindingSize+"，上限 "+Math.min(v,a));return g}return Object.freeze({groups:Object.freeze(s),slots:Object.freeze(i),wgsl:f,layoutKey:u,dynamicStride(p,d){const m=h(p,d),{alignment:g}=i[p];return Math.ceil(m/g)*g},dynamicOffsets(p,d){if(!Number.isInteger(p)||!s[p])throw new RangeError("无效动态偏移绑定组 "+p);const m=[];for(const{binding:g,buffer:v}of s[p].entries){if(!v?.hasDynamicOffset)continue;const y=s[p].names[g];if(!d||!Object.hasOwn(d,y)||!d[y])throw new Error(y+" 缺少动态偏移");const{baseOffset:w=0,offset:x,bufferSize:b,size:S}=d[y],M=h(y,S),{alignment:k}=i[y];if(![w,x].every(E=>Number.isSafeInteger(E)&&E>=0&&E%k===0)||x>4294967295)throw new RangeError(y+" 动态偏移无效，需要对齐 "+k);if(!Number.isSafeInteger(b)||b>a||w+x+M>b)throw new RangeError(y+" 动态偏移越界，缓冲大小 "+b);m.push(x)}for(const g of Object.keys(d))if(i[g]?.group!==p||!i[g].dynamic)throw new TypeError(g+" 不属于该组的动态绑定");return m}})}let Zm=0;class _0{id="raw-"+Zm++;parameters;constructor(e){if(!e.code.trim()||!e.vertexEntry||!e.fragmentEntry||e.depthTest||e.depthWrite||e.vertexBuffers?.length||!Od(e.bindings))throw new TypeError("全屏通道只支持无顶点缓冲、关闭深度测试和最多两个不同的场景或离屏输入");this.parameters=Object.freeze({...e,bindings:Object.freeze([...e.bindings])})}}function Ri(r){return Number.isSafeInteger(r)&&r>0}function Zl(r,e,t){if(![r.x,r.y,r.width,r.height].every(s=>Number.isSafeInteger(s)&&s>=0))throw new RangeError("Invalid pick rectangle");return e>=r.x&&t>=r.y&&e<r.x+r.width&&t<r.y+r.height}function Jm(r,e){const{width:t,height:s,cssWidth:i,cssHeight:n,viewport:a,scissor:o}=r,c=e.x+e.width,l=e.y+e.height;if(![e.x,e.y,c,l,i,n].every(Number.isFinite)||i<=0||n<=0||!Ri(t)||!Ri(s))throw new RangeError("Invalid pick coordinates");if(e.x===c||e.y===l)return null;let f=Math.max(0,Math.floor(Math.min(e.x,c)*t/i)),u=Math.max(0,Math.floor(Math.min(e.y,l)*s/n)),h=Math.min(t,Math.ceil(Math.max(e.x,c)*t/i)),p=Math.min(s,Math.ceil(Math.max(e.y,l)*s/n));for(const d of[a,o])if(d){if(![d.x,d.y,d.width,d.height].every(m=>Number.isSafeInteger(m)&&m>=0))throw new RangeError("Invalid pick rectangle");f=Math.max(f,d.x),u=Math.max(u,d.y),h=Math.min(h,d.x+d.width),p=Math.min(p,d.y+d.height)}return h>f&&p>u?{x:f,y:u,width:h-f,height:p-u}:null}function oc(r,e,t){const{width:s,height:i,cssWidth:n,cssHeight:a,scissor:o}=r;if(![e,t,n,a].every(Number.isFinite)||n<=0||a<=0||!Ri(s)||!Ri(i))throw new RangeError("Invalid pick coordinates");if(e<0||t<0||e>=n||t>=a)return null;const c=Math.min(s-1,Math.floor(e*s/n)),l=Math.min(i-1,Math.floor(t*i/a)),f=r.viewport??{x:0,y:0,width:s,height:i};return!Zl(f,c,l)||o&&!Zl(o,c,l)?null:{x:c,y:l,width:1,height:1}}function Qm(r,e,t){const s=oc(r,e,t);if(!s)return null;const{x:i,y:n}=s,{camera:a}=r,o=r.viewport??{x:0,y:0,width:r.width,height:r.height},c=new fe(i+.5,n+.5,0),l=a.unprojectFromViewport(c,o);c.z=1;const f=a.unprojectFromViewport(c,o);if(!l||!f)throw new RangeError("Invalid pick projection");const u=f.sub(l),h=u.length();if(!(h>0&&Number.isFinite(h)))throw new RangeError("Invalid pick depth");return{x:i,y:n,ray:new cu(l,u.normalize()),far:h}}function H0(r,e,t,s,i=!0){const n=Qm(e,t,s);if(!n)return null;const{width:a,height:o}=e.viewport??e;return r.raycast(n.ray,{indexed:i,far:n.far,layersMask:e.camera.layers.mask,camera:e.camera,width:a,height:o})[0]??null}function ev(r,e){const t=e.parent;if(t instanceof ns){const s=t.levels.find(i=>i.mesh===e);if(s)return{lod:Object.freeze({sourceId:t.id,entity:r.entityOf(t),error:s.error})}}if(t instanceof vt){const s=t.proxy.mesh===e?"proxy":"detail";return{hlod:Object.freeze({cellId:t.id,entity:r.entityOf(t),status:s})}}return{}}class tv{constructor(e,t,s,i="frame"){if(this.world=e,this.frame=t,this.consistency=i,!Number.isSafeInteger(t)||t<0||!e.isReady)throw new RangeError("Invalid pick frame");this.sceneVersion=e.sceneVersion,this.identityVersion=e.pickIdentityVersion;const n=new Set,a=new Map,o=new Map;for(const{object:c,instanceId:l,instanceHandle:f,proxyFaceIndex:u,groupIndex:h,materialIndex:p}of s){const d=e.entityOf(c);if(!d)throw new Error("Pick object outside world");const m=c instanceof Le?c:null;if(m?l===null||!Number.isSafeInteger(l)||l<0||l>=m.count:l!==null)throw new RangeError("Invalid pick instance");const g=c instanceof Ss?c.handleAt(l):void 0;if(f!==void 0&&g!==f)throw new Error("Mismatched instance handle");let v=a.get(c);v||(a.set(c,v=new Set),(c.parent instanceof ns||c.parent instanceof vt)&&(o.set(c,ev(e,c)),c.parent instanceof vt&&!this.proxies.has(c.parent)&&this.proxies.set(c.parent,c.parent.proxyValid)));let y=h===void 0?l:"group:"+h,w=o.get(c);if(u!==void 0){const E=c.parent;if(!(E instanceof vt)||w?.hlod?.status!=="proxy"||!this.proxies.get(E))throw new Error("Expected a valid HLOD proxy");const{objectId:z,instanceId:R}=E.proxy.sourceOf(u),B=Object.freeze({objectId:z,instanceId:R,approximate:E.proxy.approximate});w={hlod:Object.freeze({...w.hlod,source:B})},y=z+":"+R}if(v.has(y))throw new Error("Duplicate pick identity");v.add(y);const{geometry:x,topologyVersion:b,clipping:S}=c,M=c.getMaterialAt(p??0);n.add(x),n.add(M);const k=m?.instanceVersion;this.rows.push({identity:Object.freeze({object:c,instanceId:l,...h!==void 0&&{groupIndex:h,materialIndex:p},...w,...g&&{instanceHandle:g}}),valid:()=>{if(e.objectOf(d)!==c||c.topologyVersion!==b||c.geometry!==x||c.getMaterialAt(p??0)!==M||c.clipping!==S)return!1;if(!m||m.instanceVersion===k)return!0;const E=m.editsSince(k);return!!E&&!E.includes(l)}})}for(const c of n)this.releases.push(c.onDispose(()=>this.dispose()))}world;frame;consistency;identityVersion;sceneVersion;rows=[];proxies=new Map;cancelled=!1;releases=[];get stale(){return this.cancelled||!this.world.isReady||(this.consistency==="identity"?this.identityVersion!==this.world.pickIdentityVersion:this.sceneVersion!==this.world.sceneVersion)}resolve(e,t=e.length,s=1,i=t){if(![t,s,i].every(Ri)||t>i||(s-1)*i+t>e.length)throw new RangeError("Invalid pick readback layout");const n=[],a={status:"stale",frame:this.frame,items:[]};if(this.stale||this.world.pickVisibilityChanged(this.consistency==="identity"))return a;for(const[c,l]of this.proxies)if(c.proxyValid!==l)return a;const o=new Set;for(let c=0;c<s;c++)for(let l=c*i;l<c*i+t;l++){const f=e[l];if(!f||o.has(f))continue;const u=this.rows[f-1];if(!u)throw new RangeError("Unknown pick ID "+f);if(!u.valid())return a;o.add(f),n.push(u.identity)}return{status:"ok",frame:this.frame,items:n}}dispose(){this.cancelled=!0,this.rows.length=0,this.proxies.clear();for(const e of this.releases)e();this.releases.length=0}}class Jl{weights;geometry;index;indexVersion;vertices;matrix=new Me;scratch=new fe;point=new fe;object;slot;instanceHandle;get instanceId(){if(this.object instanceof Ss){const e=this.instanceHandle&&this.object.slotOf(this.instanceHandle);if(e===void 0)throw new Error("Anchor instance retired");return e}return this.slot}faceIndex;constructor(e){const{object:t,instanceId:s,faceIndex:i}=e;this.object=t,this.slot=s,this.instanceHandle=e.instanceHandle,this.faceIndex=i,this.geometry=t.geometry,this.index=t.geometry.index,this.indexVersion=this.index?.version;const n=this.index?.count??this.geometry.getAttribute("position")?.count??0;if(!Number.isSafeInteger(i)||i<0||i*3+2>=n||t instanceof Le!=(s!==null))throw new RangeError("Invalid anchor hit");this.vertices=[0,1,2].map(f=>this.index?.getX(i*3+f)??i*3+f);const a=this.worldMatrix();if(!a.tryInvert())throw new RangeError("Singular anchor transform");if(e.barycentric)this.weights=e.barycentric.clone();else{const[f,u,h]=this.vertices.map(x=>t.getVertexPosition(x,new fe)),p=u.sub(f),d=h.sub(f),m=e.point.clone().applyMatrix4(a).sub(f),g=new fe().crossVectors(p,d),v=g.lengthSq(),y=this.scratch.crossVectors(m,d).dot(g)/v,w=this.scratch.crossVectors(p,m).dot(g)/v;this.weights=new fe(1-y-w,y,w)}const{x:o,y:c,z:l}=this.weights;if(Math.abs(o+c+l-1)>1e-6||!this.weights.toArray().every(f=>Number.isFinite(f)&&f>=-1e-6&&f<=1+1e-6))throw new RangeError("Degenerate or mismatched anchor triangle")}worldMatrix(){return this.object instanceof Le?this.object.getMatrixAt(this.instanceId,this.matrix).premultiply(this.object.matrixWorld):this.matrix.copy(this.object.matrixWorld)}localPosition(e){const{object:t,geometry:s,index:i,vertices:n,weights:a,scratch:o}=this,c=s.getAttribute("position")?.count??0;if(t.geometry!==s||s.index!==i||i?.version!==this.indexVersion||n.some(l=>l>=c))throw new Error("Anchor topology changed");return e.copy(t.getVertexPosition(n[0],o)).multiplyScalar(a.x),e.addScaledVector(t.getVertexPosition(n[1],o),a.y),e.addScaledVector(t.getVertexPosition(n[2],o),a.z),e}getUnclippedWorldPosition(e=new fe){const t=this.object.clipping,s=this.localPosition(this.point),i=this.worldMatrix();return t?.space==="local"&&!t.containsPoint(s)||(s.applyMatrix4(i),t?.space==="world"&&!t.containsPoint(s))?null:e.copy(s)}isClipped(){return!!this.object.clipping&&!this.getUnclippedWorldPosition(this.point)}projectToViewport(e,t,s=new fe){if(!this.object.layers.test(e.layers))return null;for(let l=this.object;l;l=l.parent)if(!l.visible)return null;const i=this.getUnclippedWorldPosition(this.point);if(!i||!e.projectToViewport(i,t,i))return null;const{x:n,y:a,width:o,height:c}=t;return i.z<0||i.z>1||i.x<n||i.x>n+o||i.y<a||i.y>a+c?null:s.copy(i)}getWorldPosition(e=new fe){return this.localPosition(e).applyMatrix4(this.worldMatrix())}}function Y0(r,e,t={}){const{camera:s,width:i,height:n,cssWidth:a,cssHeight:o}=r,{size:c=1,transparentThreshold:l,occluders:f}=t,u=r.viewport??{x:0,y:0,width:i,height:n};if(!(c>0&&Number.isFinite(c))||l!==void 0&&!(l>=0&&l<=1))throw RangeError("Invalid anchor size or opacity threshold");if(e instanceof Jl){if(!e.object.layers.test(s.layers))return{reason:"layer"};for(let y=e.object;y;y=y.parent)if(!y.visible)return{reason:"hidden"}}const h=e instanceof Jl?e.getUnclippedWorldPosition():e.clone();if(!h)return{reason:"clipped"};const p=s.projectToViewport(h,u);if(!p)return{reason:"behind"};if(p.z<0||p.z>1)return{reason:"depth"};const d={x:p.x*a/i,y:p.y*o/n};if(!oc(r,d.x,d.y))return{reason:"outside"};if(f){const y=s.unprojectFromViewport(new fe(p.x,p.y,0),u),w=h.clone().sub(y),x=w.length(),b=x-Math.max(1e-6,x*1e-5);if(b>0){const[S]=f.raycast(new cu(y,w.normalize()),{far:b,camera:s,layersMask:s.layers.mask,nearestOnly:!0,acceptMaterial:M=>!M.transparent||l!==void 0&&M.opacity>l,width:u.width,height:u.height});if(S)return{reason:"occluded",blocked:S}}}const m=t.faceCamera?s.getWorldQuaternion(new Xt):t.rotation??new Xt;let g=c;if(t.fixedScreenSize){const y=new fe(2*(p.x-u.x)/u.width-1,1-2*(p.y-u.y)/u.height,p.z);y.y+=2*n/(o*u.height);const w=s.unproject(y);if(!w)return{reason:"depth"};g*=w.distanceTo(h)}const v=new Me().compose(h,m,new fe(g,g,g));return{reason:null,world:h,pixel:p,css:d,matrix:v,scale:g}}class X0{texture;tiles;waste;constructor(e,t=Math.ceil(Math.sqrt(e.length)),s=1){if(!e.length||!Number.isInteger(t)||t<1||t>e.length||!Number.isInteger(s)||s<1)throw new RangeError("Invalid atlas layout");const i=e[0],{width:n,height:a}=i.image,o=n+2*s,c=a+2*s,l=o*t,f=c*Math.ceil(e.length/t),u=new Uint8Array(l*f*4);this.waste=1-e.length*n*a/(l*f),this.texture=new Zt({width:l,height:f,data:u}),this.texture.semantic=i.semantic,this.texture.generateMipmaps=!1,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter,this.tiles=e.map((h,p)=>{if(h.source.blocks||h.source.images.length!==1||h.semantic==="hdr"||h.semantic!==i.semantic||h.image.width!==n||h.image.height!==a||h.wrapS!=="clamp-to-edge"||h.wrapT!=="clamp-to-edge"||h.samplerKey!==i.samplerKey||h.anisotropy!==1||h.offset.x||h.offset.y||h.repeat.x!==1||h.repeat.y!==1||h.rotation)throw new TypeError("Atlas expects matching clamp-only 2D byte textures without UV transforms");const d=p%t*o+s,m=Math.floor(p/t)*c+s;for(let v=-s;v<a+s;v++){const y=Math.max(0,Math.min(a-1,v))*n;for(let w=-s;w<n+s;w++){const x=(y+Math.max(0,Math.min(n-1,w)))*4;u.set(h.image.data.subarray(x,x+4),((m+v)*l+d+w)*4)}}const g=this.texture.clone();return g.channel=h.channel,g.offset.set(d/l,m/f),g.repeat.set(n/l,a/f),g})}dispose(){for(const e of this.tiles)e.dispose();this.texture.dispose()}}function Ql(r,e){const t=e.capabilities;if(!t||e.deviceState!=="ready")throw new Error("设备初始化后已不可用");return Object.freeze({...r,format:t.format,features:Object.freeze([...t.features]),maxTextureDimension2D:t.maxTextureDimension2D,maxDirectLights:r.backend==="webgl2"?Yd:null})}async function cc(r){const{canvas:e,canvasFactory:t,onError:s,onDeviceLost:i}=r;if(!e||typeof e.getContext!="function")throw new TypeError("请提供渲染画布");const n={webgpu:{available:!0},webgl2:{available:!0}};let a=Xc(r,n),o=!1;for(;;){const{backend:c}=a;let l;try{if(c==="webgpu"){if(!globalThis.navigator?.gpu)throw new Error("navigator.gpu 不可用");const{WebGPURenderer:h}=await Bn(async()=>{const{WebGPURenderer:p}=await Promise.resolve().then(()=>u0);return{WebGPURenderer:p}},void 0,import.meta.url);return l=new h({alpha:r.alpha,canvas:e,onError:s,onDeviceLost:i}),await l.init(),{backend:c,renderer:l,capabilities:Ql(a,l)}}const f=o?t?.():e;if(!f||typeof f.getContext!="function"||o&&f===e)throw new Error("WebGPU 已占用原画布，请通过 canvasFactory 提供新画布");const{WebGLRenderer:u}=await Bn(async()=>{const{WebGLRenderer:h}=await import("./WebGLRenderer-CrRnyLgR.js");return{WebGLRenderer:h}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);return l=new u({alpha:r.alpha,canvas:f,onError:s,onDeviceLost:i}),await l.init(),{backend:c,renderer:l,capabilities:Ql(a,l)}}catch(f){o=!!l&&"hasCanvasContext"in l&&l.hasCanvasContext,l?.dispose(),n[c]={available:!1,reason:f instanceof Error?f.message:String(f)};const{requested:u,required:h,preferred:p}=a;a=Xc({backend:u,required:h,preferred:p},n)}}}const Ln=["none","reinhard","aces","neutral","agx"];function ef(r){return r.ev100!=null||r.whiteBalance!=null||!!r.exposureCompensation}function tf(r,e){const{ev100:t,exposureCompensation:s=0,whiteBalance:i}=r;if(t!=null&&(e||!Number.isFinite(t)||Math.abs(t)>32))throw RangeError("Invalid EV100 or auto exposure enabled");if(!Number.isFinite(s)||Math.abs(s)>16)throw RangeError("Invalid exposure compensation");if(i!=null&&(!Number.isFinite(i)||i<2e3||i>25e3))throw RangeError("White balance requires 2000–25000 K")}function sv(r,e){return(e.ev100==null?r:2**-e.ev100/1.2)*2**(e.exposureCompensation??0)}function rv(r){if(r==null||r===6500)return[1,0,0,0,0,1,0,0,0,0,1,0];const e=1e3/r,t=r<4e3?-.2661239*e**3-.2343589*e*e+.8776956*e+.17991:r<7e3?-4.607*e**3+2.9678*e*e+.09911*e+.244063:-2.0064*e**3+1.9018*e*e+.24748*e+.23704,s=r<2222?-1.1063814*t**3-1.3481102*t*t+2.18555832*t-.20219683:r<4e3?-.9549476*t**3-1.37418593*t*t+2.09137015*t-.16748867:-3*t*t+2.87*t-.275,i=[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],n=(f,u)=>f[0]*u[0]+f[1]*u[1]+f[2]*u[2],a=(f,u)=>f.map(h=>n(h,u)),o=i.map(f=>n(f,[.95047,1,1.08883])/n(f,[t/s,1,(1-t-s)/s])),c=[[.9869929,-.1470543,.1599627],[.4323053,.5183603,.0492912],[-.0085287,.0400428,.9684867]],l=[[3.2404542,-1.5371385,-.4985314],[-.969266,1.8760108,.041556],[.0556434,-.2040259,1.0572252]];return[[.4124564,.2126729,.0193339],[.3575761,.7151522,.119192],[.1804375,.072175,.9503041]].flatMap(f=>{const u=a(i,f).map((h,p)=>h*o[p]);return[...a(l,a(c,u)),0]})}function yt(r){return _r(r)||r instanceof is&&r.opaqueSnapshot}async function ah(r,e,t,{antialias:s="none",toneMapping:i="none",readback:n="rgba8",allowDisable:a=[],bloom:o=!1}){const{backend:c,renderer:l}=r,f=l.deviceGeneration,u=c==="webgl2";if(typeof o!="boolean"||!["none","fxaa","msaa4","taa","smaa","ssaa"].includes(s)||!Ln.includes(i)||!["rgba8","hdr"].includes(n)||!Array.isArray(a)||a.some(M=>M!=="antialias"&&M!=="toneMapping"))throw TypeError("Invalid scene requirements");const h=new Set(a),p=u?await Bn(()=>import("./MaterialProgram-CK71-3iw.js").then(M=>M.g),__vite__mapDeps([3,1,2,4]),import.meta.url):null,d=u?await Bn(()=>import("./StandardLighting-C02qaNW3.js").then(M=>M.S),__vite__mapDeps([4,1,2]),import.meta.url):null,m=[],g=(M,k,E,z,R)=>{const B=(M==="antialias"||M==="toneMapping")&&h.has(M);return m.push({feature:M,reason:k,objectId:E,materialId:z,textureId:R,status:k?B?"disabled":"rejected":"supported"}),!!k&&B},v=l.capabilities;if(!v||l.deviceState!=="ready"||f!==l.deviceGeneration)return g("device","Device unavailable or replaced"),{backend:c,generation:f,checks:m,accepted:!1,antialias:s,toneMapping:i};const y=t&&!e.background&&!e.sky,w=M=>{try{M()}catch(k){return k instanceof Error?k.message:String(k)}};g("background",d?w(()=>{if(d.checkAtmosphere(e),e.debugView!=="color")throw Error("Debug view requires WebGPU")}):y&&e.debugView!=="color"?"Transparent debug view is unsupported":void 0,e.id),o&&g("bloom",u?"Bloom requires WebGPU":void 0);const x=y&&(u&&s==="fxaa"||s==="taa"||s==="ssaa"||s==="smaa")?"Transparent canvas conflicts with "+s:u&&s!=="none"&&s!=="fxaa"?"WebGL2 supports only FXAA":void 0;g("antialias",x)&&(s="none"),g("toneMapping",u&&i!=="none"?"Tone mapping requires WebGPU":void 0)&&(i="none"),g("readback",u&&n==="hdr"?"HDR readback requires WebGPU":void 0);const b=[];let S=!1;if(e.traverseVisible(M=>{if(M instanceof Ai&&b.push(M),M instanceof ve)for(let k=0;k<M.materialCount;k++){const E=M.getMaterialAt(k);S||=E instanceof Re;const z=w(()=>{if(p){if(M instanceof Ya||M instanceof qt)throw Error("Primitive or billboard requires WebGPU");p.checkMaterial({mesh:M,material:E,geometry:M.geometry},v.maxTextureDimension2D)}if(y&&(yt(E)||E instanceof Ne||E.transparent&&(u&&E.blending!=="alpha"||E.blendEquation!=="add")))throw Error("Material incompatible with transparent background");if(yt(E)&&M.castShadow)throw Error("Snapshot consumers cannot cast shadows")});g("material",z,M.id,E.id);for(const R of Object.values(E)){if(!(R instanceof Zt))continue;const B=R.source,P=B.blocks,L=P?.startsWith("bc")?"bc":P?.startsWith("etc")?"etc2":"astc",C=Math.max(B.width,B.height)>v.maxTextureDimension2D?"Texture exceeds device dimensions":P&&(u||!v.features.includes("texture-compression-"+L))?"Unsupported texture "+P:u&&R.effectiveAnisotropy>1?"WebGL2 anisotropy unavailable":void 0;g("texture",C,M.id,E.id,R.id)}}}),S){for(const M of b)if(M.castShadow&&M.intensity>0){const k=d?w(()=>d.directLights(e,[M])):M.shadow.areaAngle!==void 0&&!(M instanceof dr)?"Area projection requires a panel":M instanceof dr?w(()=>Xd(M))||(M.shadow.mapSize>v.maxTextureDimension2D?"Area shadow exceeds device dimensions":M.samples*M.shadow.mapSize**2*4>e.shadowBudgetBytes?"Area shadow exceeds scene budget":void 0):M instanceof jr||M instanceof ur?M.shadow.sourceRadius!==void 0&&(!(M instanceof ur)||!(M.shadow.sourceRadius>=0)||!Number.isFinite(Math.fround(M.shadow.sourceRadius)))?"Invalid local shadow radius":M.shadow.contactLength&&!(M instanceof jr)&&!(M.shadow.sourceRadius!==void 0&&M.shadow.filter==="pcss")?"Contact shadows require a directional light or explicit local PCSS":M.shadow.mapSize>v.maxTextureDimension2D?"Shadow map exceeds device dimensions":void 0:"Unsupported shadow light";g("shadow",k,M.id)}g("lighting",d?w(()=>d.directLights(e,b)):void 0,e.id)}return{backend:c,generation:f,antialias:s,toneMapping:i,checks:m,accepted:m.every(M=>M.status!=="rejected")}}class K0{users=new Map;retain(e){const t=new Set(e);for(const s of t)this.users.set(s,(this.users.get(s)??0)+1);return()=>{for(const s of t){t.delete(s);const i=this.users.get(s)-1;i?this.users.set(s,i):(this.users.delete(s),s.dispose())}}}readMemory(){const e=new Set;for(const s of this.users.keys())if(s instanceof wt){s.index&&e.add(s.index.array.buffer);for(const i of Object.values(s.attributes))e.add(i.array.buffer);for(const i of Object.values(s.morphAttributes))for(const n of i)n&&e.add(n.array.buffer)}else for(const i of s.source.levels??s.source.images)e.add(i.data.buffer);let t=0;for(const s of e)t+=s.byteLength;return{assets:this.users.size,buffers:e.size,bytes:t}}}class oh{constructor(e,t){this.output=e,this.alpha=t}output;alpha;releases=[];request;prepared;generation=-1;revision=0;submitted=-1;toneMapping="none";bloom=!1;time=0;suspended=!1;closed=!1;static async create(e){const t=e.alpha??!1;return new oh(await cc({...e,alpha:t}),t)}get renderer(){return this.output.renderer}get seconds(){return this.time}get paused(){return this.suspended}get hasFrame(){return this.renderer.deviceState==="ready"&&this.submitted===this.renderer.deviceGeneration}active(){if(this.closed)throw Error("Viewport disposed")}hold(e,t){return this.active(),this.releases.push(e.retain(t)),this}async prepare(e,t={}){this.active();const s=++this.revision;this.prepared=void 0,this.submitted=-1;const i=await ah(this.output,e,this.alpha,t);if(this.active(),s!==this.revision||i.generation!==this.renderer.deviceGeneration)throw Error("Superseded viewport preparation");if(!i.accepted)return i;if(this.output.backend==="webgpu"){this.output.renderer.setAntialias(i.antialias);const n=t.bloom??!1;(i.toneMapping!==this.toneMapping||n!==this.bloom)&&(this.output.renderer.setPostProcessing({toneMapping:i.toneMapping,bloom:n}),this.bloom=n,this.toneMapping=i.toneMapping)}else this.output.renderer.setAntialias(i.antialias==="fxaa"?"fxaa":"none");return this.prepared=e,this.generation=i.generation,i}pause(){this.active(),this.suspended=!0}resume(){this.active(),this.suspended=!1}render(e,t,s){if(this.active(),this.suspended)return!1;if(!Number.isFinite(t))throw RangeError("Invalid viewport time");const i=this.renderer;if(!this.prepared||this.generation!==i.deviceGeneration||i.deviceState!=="ready"||i.renderTargetId!==null)throw Error("Viewport requires a prepared scene and a ready canvas");if(i.render(this.prepared,e,this),s){s.save();try{s.resetTransform(),s.globalCompositeOperation="copy",s.globalAlpha=1,s.drawImage(i.domElement,0,0,s.canvas.width,s.canvas.height)}finally{s.restore()}}return this.time=t,this.submitted=this.generation,!0}cancelLoad(){const e=this.request;this.request=void 0,e?.abort()}async load(e,t,s){this.active(),this.cancelLoad(),this.active();const i=this.request=new AbortController,n=this.renderer.deviceGeneration;try{let a;try{a=await e(i.signal)}catch(o){if(i.signal.aborted&&o instanceof Error&&o.name==="AbortError")return!1;throw o}return i.signal.aborted||this.request!==i||this.closed||n!==this.renderer.deviceGeneration||this.renderer.deviceState!=="ready"?(s?.(a),!1):(t(a),!0)}finally{this.request===i&&(this.request=void 0)}}dispose(){if(!this.closed){this.closed=!0,this.cancelLoad(),this.prepared=void 0,this.renderer.dispose();for(const e of this.releases.splice(0))e()}}}const La=()=>new DOMException("Frame export cancelled","AbortError");class ch{constructor(e,t,s,i){this.output=e,this.alpha=t,this.maxPending=s,this.maxPixels=i}output;alpha;maxPending;maxPixels;queue=[];active;closed=!1;static async create({maxPending:e=3,maxPixels:t=3840*2160,alpha:s=!1,...i}={}){if(![e,t].every(o=>Number.isSafeInteger(o)&&o>0))throw RangeError("Invalid export limits");const n=()=>document.createElement("canvas"),a=await cc({...i,alpha:s,canvas:n(),canvasFactory:n});return new ch(a,s,e,t)}get backend(){return this.output.backend}get pending(){return this.queue.length+ +!!this.active}async inspect(e){if(this.closed)throw Error("Frame exporter disposed");const t=await ah(this.output,e,this.alpha,{});if(this.closed)throw Error("Frame exporter disposed");return t}async capture(e){const t={...e},{width:s,height:i,frame:n,seconds:a,signal:o}=t;if(this.closed)throw Error("Frame exporter disposed");if(o?.aborted)throw La();if(this.pending>=this.maxPending)throw RangeError("Frame queue full");const c=this.output.capabilities.maxTextureDimension2D;if(![s,i].every(l=>Number.isSafeInteger(l)&&l>0&&l<=c)||s*i>this.maxPixels)throw RangeError("Frame exceeds size budget");if(!Number.isSafeInteger(n)||n<0||!Number.isFinite(a))throw RangeError("Invalid frame time");return new Promise((l,f)=>{const u={request:t,resolve:l,reject:f,cancel:()=>{const h=this.queue.indexOf(u);h>=0&&this.queue.splice(h,1),o?.removeEventListener("abort",u.cancel),f(La())}};o?.addEventListener("abort",u.cancel,{once:!0}),this.queue.push(u),this.next()})}next(){if(this.active||this.closed)return;const e=this.queue.shift();e&&(this.active=e,this.submit(e.request).finally(()=>{e.request.signal?.removeEventListener("abort",e.cancel),this.active=void 0,this.closed?this.output.renderer.dispose():this.next()}).then(e.resolve,e.reject))}async submit({frame:e,seconds:t,width:s,height:i,scene:n,camera:a,sample:o,signal:c}){const l=this.output.renderer,f=l.deviceGeneration,u=Object.freeze({frame:e,seconds:t,width:s,height:i}),h=[],p=[];let d;try{if(l.deviceState!=="ready")throw Error("Export device unavailable");if(o(u,g=>h.push(g))!==void 0)throw TypeError("Frame sampling must be synchronous");if(this.closed||c?.aborted)throw La();d=l.capture(n,a,s,i)}catch(g){p.push(g)}finally{for(const g of h.reverse())try{g()}catch(v){p.push(v)}if(h.length)try{a.updateWorldMatrix(!0,!1)}catch(g){p.push(g)}}let m;try{m=await d}catch(g){p.push(g)}if(p.length===1)throw p[0];if(p.length)throw new AggregateError(p,"Frame export failed");if(!m||m.width!==s||m.height!==i||f!==l.deviceGeneration||l.deviceState!=="ready")throw Error("Invalid frame readback");return{...u,image:m,alpha:this.alpha}}dispose(){if(!this.closed){this.closed=!0;for(const e of[...this.queue])e.cancel();this.active?this.active.cancel():this.output.renderer.dispose()}}}function Bs(r){if(!Number.isFinite(r)||!Number.isFinite(Math.fround(r)))throw RangeError("Expected a finite f32 material parameter");return r}function sf(r,e){if(r instanceof Ss){if(typeof e=="number")throw TypeError("Use a stable instance handle for dynamic meshes");const t=r.slotOf(e);if(t!==void 0)return t}else if(typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<r.count)return e;throw RangeError("Invalid or retired instance")}function iv(r,e){switch(r.target){case"uvOffset":case"uvTiling":case"uvCenter":case"repeat":case"center":case"offset":{const t="texture"in r?r.texture[r.target]:r.material[r.target],{x:s,y:i}=t,[n,a]=r.sample(e);return Bs(n),Bs(a),o=>{t.set(o?s:n,o?i:a)}}case"rotation":{const{texture:t}=r,s=t.rotation,i=Bs(r.sample(e));return n=>{t.rotation=n?s:i}}case"uvRotation":{const{material:t}=r,s=t.uvRotation,i=Bs(r.sample(e));return n=>{t.uvRotation=n?s:i}}case"color":case"instanceColor":{const{r:t,g:s,b:i}=r.sample(e),n=new tt().setRGB(Bs(t),Bs(s),Bs(i));if(r.target==="color"){const{color:l}=r.material,f=l.clone();return u=>{l.copy(u?f:n)}}const{mesh:a,instance:o}=r,c=a.getColorAt(sf(a,o),new tt);return l=>{a.setColorAt(sf(a,o),l?c:n)}}case"opacity":{const{material:t}=r,s=t.opacity,i=Bs(r.sample(e));if(i<0||i>1)throw RangeError("Opacity outside [0,1]");return n=>{t.opacity=n?s:i}}case"vertex":case"surface":case"fragment":{const t=r.target==="vertex"?r.material.vertexExtension?.uniforms:r.target==="surface"?r.material.extension?.uniforms:r.material.uniforms;if(!t||!Object.hasOwn(t,r.name)||t[r.name].type!=="f32")throw TypeError("Missing "+r.target+" f32 uniform: "+r.name);const s=t[r.name],i=s.value,n=Bs(r.sample(e));return a=>{s.value=a?i:n}}default:throw TypeError("Unknown material track")}}function Z0(r,e){if(!Number.isFinite(e))throw RangeError("Invalid material time");const t=r.map(n=>iv(n,e));let s=0;function i(){const n=[];for(;s;)try{t[--s](!0)}catch(a){n.push(a)}if(n.length)throw new AggregateError(n,"Material restoration failed")}try{for(;s<t.length;)t[s](!1),s++}catch(n){throw i(),n}return i}function J0(r){return cc(r)}async function Q0(r,e){if(e.attachment!==0||e.format!=="rgba8unorm")throw new TypeError("场景回读仅支持 RGBA8 颜色版本");if(r.getTargetVersion(e)!==e)throw new Error("请使用当前渲染器的离屏写版本");const t=await r.readRenderTargetPixels(e.target);return r.getTargetVersion(e),t}const lh={performance:256,standard:512,high:1024,ultra:2048};function nv(r){if(!Object.hasOwn(lh,r.preset)||r.maxBytes!==void 0&&(!Number.isSafeInteger(r.maxBytes)||r.maxBytes<1)||[r.multiscattering,r.specularOcclusion].some(e=>e!==void 0&&typeof e!="boolean"))throw new RangeError("Invalid environment lighting policy");return Object.freeze({...r})}function rf(r,e){if(!Number.isInteger(Math.log2(r))||r<128||r>2048)throw RangeError("Invalid reflection width");const t=r===128?4:Math.log2(r)-4,s=[];let i=0;for(let n=0;n<=t+ +!e;n++){const a=r>>n,o=a/2;s.push({width:a,height:o,offset:i,roughness:r===128?n/t:(n/t)**2,diffuse:n>t}),i+=a*o}return{width:r,last:t,levels:s,texels:i,bytes:i*(e?16:8)}}function lc(r,e,t){const s=e?lh[e.preset]/(t?2:1):128,i=r.source.width*(r.source.images.length===6?4:1);let n=s;for(;n>128&&n>i;)n/=2;const a=n;for(;n>128&&rf(n,t).bytes>(e?.maxBytes??1/0);)n/=2;const o=rf(n,t);if(o.bytes>(e?.maxBytes??1/0))throw RangeError("Environment budget below minimum");return{...o,requested:s,reason:n<a?"budget":n<s?"source":null}}const av=10912,nf=new WeakMap;function po(r){return r.source.id+"/"+r.version+"/"+r.semantic}function af(r){const e=po(r),t=nf.get(r);if(t?.key===e)return t.pixels;const s=lu(r).levels,i=new Float32Array(av*4);let n=0;for(const a of s.slice(0,5))i.set(a.data,n),n+=a.data.length;if(n!==i.length||!i.every(Number.isFinite))throw new RangeError("Invalid reflection mip chain");return nf.set(r,{key:e,pixels:i}),i}function fh(r,e,t,s){const i=r.filter(h=>{if(!(h instanceof _n))throw new TypeError("Invalid reflection probe");return h.validate(),h.map!==null}).sort((h,p)=>p.priority-h.priority);if(!i.length)return null;const n=new Map,a=Math.min(t,2**24*16)-(e+1+i.length*4)*16,o=new Set(i.map(h=>po(h.map))).size,c=s&&{...s,maxBytes:Math.floor(Math.min(s.maxBytes??1/0,a)/o)};let l=e+1+i.length*4;const f=i.map(h=>{const p=h.map,d=lc(p,c,!0),m=po(p)+"/"+d.width;return n.has(m)||(n.set(m,{map:p,offset:l,plan:d}),l+=d.texels),m});if(l>2**24||l*16>t)throw new RangeError("ReflectionProbe 超出设备存储缓冲区上限");const u=new Float32Array(4+i.length*16);u[0]=i.length;for(const[h,p]of i.entries()){const d=i[h+1]?.priority!==p.priority,m=n.get(f[h]);u.set([...p.min.toArray(),p.blendDistance,...p.max.toArray(),p.intensity,...p.position.toArray(),Number(p.boxProjection),m.offset,Number(d),m.plan.width,m.plan.last],4+h*16)}return{size:l*16,key:f.join("|"),header:u,maps:n,pixels:af,pack(h,p=!1){if(h[h[3]?7:0]=e,h.set(u,e*4),!p)for(const{map:d,offset:m,plan:g}of n.values())g.width===128&&h.set(af(d),m*4)}}}const Un=new WeakMap,Kt=new WeakMap,of=new WeakMap;let ov=1;function ra(r){let e=of.get(r);return e||of.set(r,e=ov++),e}const fc=new WeakMap,Cn=new WeakMap;class cv{constructor(e){this.device=e,fc.set(e,this)}device;serial=0;allocations=new Map;live=0;pending=0;peak=0;batch=0;categories={};retiring={};batchCategories={};atPeak={};count=0;peakLive=0;warm;get liveBytes(){return this.live}add(e,t,s){if(this.categories[e]=(this.categories[e]??0)+s,this.live+=s,this.count++,this.peakLive=Math.max(this.live,this.peakLive),this.live+this.pending>this.peak){this.peak=this.live+this.pending;for(const n in this.categories){const a=n;this.atPeak[a]=this.categories[a]+(this.retiring[a]??0)}}const i=++this.serial;this.allocations.set(i,{id:i,category:e,bytes:s}),Cn.set(t,{book:this,id:i,category:e,bytes:s})}warmWorkDone(){if(this.warm)return this.warm.promise;let e,t;const s=new Promise((n,a)=>{e=n,t=a}),i=this.warm={promise:s,resolve:e,reject:t};return queueMicrotask(()=>{this.warm===i&&this.flushWarm()}),s}flushWarm(){const e=this.warm;if(e){this.warm=void 0;try{e.resolve(this.submittedWorkDone())}catch(t){e.reject(t)}}}submittedWorkDone(){const e=this.device.queue.onSubmittedWorkDone();if(this.warm&&(this.warm.resolve(e),this.warm=void 0),this.batch){const t=this.batch,s=this.batchCategories;this.batchCategories={},this.batch=0;const i=()=>{this.pending-=t;for(const n in s){const a=n;this.retiring[a]-=s[a]}};e.then(i,i)}return e}remove(e,t,s,i){if(this.allocations.delete(e),this.categories[t]-=s,this.live-=s,this.count--,i==="mapped")return;if(this.pending+=s,this.retiring[t]=(this.retiring[t]??0)+s,i){const a=()=>{this.pending-=s,this.retiring[t]-=s};i.then(a,a);return}const n=this.batchCategories;n[t]=(n[t]??0)+s,this.batch||queueMicrotask(()=>{n===this.batchCategories&&this.batch&&this.submittedWorkDone()}),this.batch+=s}snapshot(e){const t=Kt.get(this.device);return t&&(t.resources=Array.from(this.allocations.values(),s=>({...s}))),{liveBytes:this.live,retiringBytes:this.pending,peakBytes:this.peak,peakLiveBytes:this.peakLive,allocations:this.count,byCategory:{...this.categories},retiringByCategory:{...this.retiring},atPeakByCategory:{...this.atPeak},overBudgetBytes:Math.max(this.live-e,0)}}}function le(r,e,t){const s=r.createBuffer(t);return fc.get(r)?.add(e,s,s.size),s}function uh(r){const{format:e,depthOrArrayLayers:t,sampleCount:s,mipLevelCount:i}=r,n=/^(bc[37]|etc2|astc)/.test(e)?4:1,a=n===4||e==="rgba32float"?16:e==="rgba16float"?8:e==="r8unorm"?1:e==="r16float"||e==="rg8unorm"?2:4;let o=0;for(let c=0;c<i;c++){const l=Math.max(1,r.width>>c),f=Math.max(1,r.height>>c);o+=Math.ceil(l/n)*Math.ceil(f/n)*a}return o*t*s}function _e(r,e,t){const s=r.createTexture(t),i=fc.get(r);return i&&i.add(e,s,uh(s)),s}function Bi(...r){return r.flatMap(e=>{const t=e&&Cn.get(e);return t?[t.id]:[]})}function F(r,e){if(!r)return;const t=Cn.get(r);if(t){Cn.delete(r);const s=t.category==="readback"&&"mapState"in r&&r.mapState==="mapped";t.book.remove(t.id,t.category,t.bytes,s?"mapped":e)}r.destroy()}const pi=128,mn=new WeakMap;function Ae(r,e){const t=mn.get(r);if(!t)return{};if(t.names.length>=pi/2)return t.truncated=!0,{};const s=t.names.length*2;return t.names.push(e),{timestampWrites:{querySet:t.query,beginningOfPassWriteIndex:s,endOfPassWriteIndex:s+1}}}class hh{constructor(e){this.device=e}device;slots=[];frame=0;disposed=!1;latest=Promise.resolve(null);skipped=0;get bytes(){return this.slots.length*pi*16}begin(e){if(!this.device.features.has("timestamp-query"))return;let t=this.slots.find(s=>!s.busy);if(!t){if(this.slots.length>=3)return;t={query:this.device.createQuerySet({type:"timestamp",count:pi}),resolve:le(this.device,"profiling",{size:pi*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:le(this.device,"profiling",{size:pi*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),busy:!1,names:[],truncated:!1},this.slots.push(t)}t.names.length=0,t.truncated=!1,mn.set(e,t)}submit(e,t){const s=mn.get(e);mn.delete(e);const i=(s?.names.length??0)*2;if(s&&i&&(e.resolveQuerySet(s.query,0,i,s.resolve,0),e.copyBufferToBuffer(s.resolve,0,s.read,0,i*8)),this.device.queue.submit([e.finish()]),t)return;const n=++this.frame;if(!s||!i){this.skipped++,this.latest=Promise.resolve(null);return}s.busy=!0,this.latest=s.read.mapAsync(GPUMapMode.READ).then(()=>{if(this.disposed)return null;const a=new BigUint64Array(s.read.getMappedRange()),o={};for(const[l,f]of s.names.entries()){const u=Number(a[l*2+1]-a[l*2])/1e6;if(u<0)return null;o[f]=(o[f]??0)+u}const c=Number(a[i-1]-a[0])/1e6;return c<0?null:{frame:n,totalMs:c,passMs:o,truncated:s.truncated}}).catch(()=>null).finally(()=>{!this.disposed&&s.read.mapState==="mapped"&&s.read.unmap(),s.busy=!1})}dispose(){this.disposed=!0;for(const e of this.slots)F(e.read),F(e.resolve),e.query.destroy();this.slots=[]}}const lv=`
struct Candidate {
  lo: vec2u, hi: vec2u,
  nearest: f32, count: u32, first: u32, padding: u32,
}
struct Input {
  reversed: u32, count: u32, margin: f32, padding: u32,
  candidates: array<Candidate>,
}
struct Level { size: vec2u, previous: u32, offset: u32 }
struct Command { count: u32, instances: u32, first: u32, base: u32, start: u32 }
@group(0) @binding(0) var depth: texture_depth_2d;
@group(0) @binding(1) var<storage, read_write> pyramid: array<f32>;
@group(0) @binding(2) var<storage, read> params: Input;
@group(0) @binding(3) var<uniform> level: Level;
@group(0) @binding(4) var<storage, read_write> commands: array<Command>;

fn readDepth(xy: vec2u, width: u32, offset: u32, base: bool) -> f32 {
  if (!base) { return pyramid[offset + xy.y * width + xy.x]; }
  let d = textureLoad(depth, vec2i(xy), 0);
  return select(select(1., 0., params.reversed != 0u), d, d >= 0. && d <= 1.);
}

@compute @workgroup_size(8,8)
fn build(@builtin(global_invocation_id) id: vec3u) {
  let size = (level.size + 1u) / 2u;
  if (any(id.xy >= size)) { return; }
  let reversed = params.reversed != 0u;
  var farthest = select(0., 1., reversed);
  for (var y = id.y*2u; y < min(id.y*2u+2u, level.size.y); y++) {
    for (var x = id.x*2u; x < min(id.x*2u+2u, level.size.x); x++) {
      let d = readDepth(vec2u(x,y), level.size.x, level.previous, level.offset == 0u);
      farthest = select(max(farthest,d), min(farthest,d), reversed);
    }
  }
  pyramid[level.offset + id.y * size.x + id.x] = farthest;
}

fn hidden(c: Candidate) -> bool {
  if (any(c.lo >= c.hi)) { return false; }
  let extent = c.hi - c.lo;
  var size = textureDimensions(depth,0);
  var offset = 0u;
  var scale = 1u;
  // ceil(log2(max(width,height)/2)), clamped to level zero.
  while (max(extent.x,extent.y) > 2u * scale) {
    if (scale > 1u) { offset += size.x * size.y; }
    size = (size + 1u) / 2u;
    scale *= 2u;
  }
  let lo = c.lo / scale;
  let hi = (c.hi - 1u) / scale;
  for (var y = lo.y; y <= hi.y; y++) {
    for (var x = lo.x; x <= hi.x; x++) {
      let d = readDepth(vec2u(x,y), size.x, offset, scale == 1u);
      if (!select(c.nearest > d + params.margin, c.nearest < d - params.margin, params.reversed != 0u)) {
        return false;
      }
    }
  }
  return true;
}

@compute @workgroup_size(64)
fn test(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.count) { return; }
  let c = params.candidates[id.x];
  commands[id.x] = Command(c.count, select(1u,0u,hidden(c)), c.first, 0u, 0u);
}
`;function cf(r,e,t){const s=[];let i=0,n=0;for(;r>1||e>1;)s.push({width:r,height:e,previous:i,offset:n}),r=Math.ceil(r/2),e=Math.ceil(e/2),i=n,n+=r*e;return{levels:s,dataBytes:Math.max(4,n*4),uniformBytes:Math.max(16,(s.length-1)*t+16)}}class uc{constructor(e){this.device=e}device;pyramid;constants;input;output;raw=new Uint32Array;floats=new Float32Array;depth;build;test;reductions=[];tests;uploadedBytes=0;builtLevels=0;get bytes(){return(this.pyramid?.size??0)+(this.constants?.size??0)+(this.input?.size??0)+(this.output?.size??0)}capacity(e){const t=Math.max(e,1),s=(this.output?.size??0)/20;return s>=t&&s<=2*t?s:t}supported(e,t,s,i=1/0){const n=this.device.limits;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<=0||t<=0||Math.max(e,t)>n.maxTextureDimension2D||!Number.isSafeInteger(s)||s<0||n.maxStorageBuffersPerShaderStage<3||n.maxComputeWorkgroupSizeX<64||n.maxComputeWorkgroupSizeY<8||n.maxComputeInvocationsPerWorkgroup<64||Math.max(Math.ceil(s/64),Math.ceil(e/16),Math.ceil(t/16))>n.maxComputeWorkgroupsPerDimension)return!1;const a=this.capacity(s),o=Math.min(n.maxStorageBufferBindingSize,n.maxBufferSize);if(16+32*a>o)return!1;let c=this.bytes;if(this.output?.size!==20*a&&(c+=16+52*a),this.depth?.width!==e||this.depth.height!==t){const{dataBytes:l,uniformBytes:f}=cf(e,t,n.minUniformBufferOffsetAlignment);if(l>o||f>n.maxBufferSize)return!1;c+=l+f}return c<=i}prepare(e,t){const s=this.device,{width:i,height:n}=e;if(!this.build){const m=s.createShaderModule({label:"Hi-Z",code:lv});this.build=s.createComputePipeline({label:"Hi-Z build",layout:"auto",compute:{module:m,entryPoint:"build"}}),this.test=s.createComputePipeline({label:"Hi-Z test",layout:"auto",compute:{module:m,entryPoint:"test"}})}const a=this.capacity(t),o=this.depth?.width!==i||this.depth.height!==n,c=this.output?.size!==20*a;if(this.depth===e&&!c)return;const l=s.limits.minUniformBufferOffsetAlignment,{levels:f,dataBytes:u,uniformBytes:h}=cf(i,n,l);if(o){F(this.pyramid),F(this.constants),this.pyramid=le(s,"compute",{label:"Hi-Z pyramid",size:u,usage:GPUBufferUsage.STORAGE}),this.constants=le(s,"compute",{label:"Hi-Z levels",size:h,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const m=new Uint32Array(this.constants.getMappedRange());f.forEach((g,v)=>m.set([g.width,g.height,g.previous,g.offset],v*l/4)),this.constants.unmap(),this.uploadedBytes+=f.length*16}c&&(F(this.input),F(this.output),this.raw=new Uint32Array(4+8*a),this.floats=new Float32Array(this.raw.buffer),this.input=le(s,"compute",{label:"Hi-Z input",size:this.raw.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.output=le(s,"compute",{label:"Hi-Z indirect",size:20*a,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC})),this.depth=e;const p=[{binding:0,resource:e.createView({mipLevelCount:1})},{binding:1,resource:{buffer:this.pyramid}},{binding:2,resource:{buffer:this.input}}],d=this.build.getBindGroupLayout(0);this.reductions=f.map((m,g)=>({x:Math.ceil(m.width/16),y:Math.ceil(m.height/16),group:s.createBindGroup({layout:d,entries:[...p,{binding:3,resource:{buffer:this.constants,offset:g*l,size:16}}]})})),this.tests=s.createBindGroup({layout:this.test.getBindGroupLayout(0),entries:[...p,{binding:4,resource:{buffer:this.output}}]})}encode(e,t,s,i=!1,n=1e-5){const{width:a,height:o}=t;if(t.format!=="depth32float"||t.sampleCount!==1||t.dimension!=="2d"||t.depthOrArrayLayers!==1||!(t.usage&GPUTextureUsage.TEXTURE_BINDING)||!this.supported(a,o,s.length))throw new RangeError("Unsupported Hi-Z input");if(this.uploadedBytes=0,this.builtLevels=0,this.prepare(t,s.length),!s.length)return this.output;const{raw:c,floats:l}=this;c[0]=Number(i),c[1]=s.length,l[2]=Number.isFinite(n)&&n>=0?Math.min(1,n):1,l[2]<n&&l[2]<1&&c[2]++;let f=0;for(let p=0;p<s.length;p++){const{rect:d,first:m,count:g}=s[p],v=4+8*p;if(m!==m>>>0||g!==g>>>0)throw new RangeError("Invalid Hi-Z draw range");d&&Number.isInteger(d.left)&&Number.isInteger(d.top)&&Number.isInteger(d.right)&&Number.isInteger(d.bottom)&&d.left>=0&&d.top>=0&&d.right<=a&&d.bottom<=o&&d.left<d.right&&d.top<d.bottom&&d.nearest>=0&&d.nearest<=1?(f=Math.max(f,d.right-d.left,d.bottom-d.top),c[v]=d.left,c[v+1]=d.top,c[v+2]=d.right,c[v+3]=d.bottom,l[v+4]=d.nearest,i&&l[v+4]<d.nearest&&c[v+4]++,!i&&l[v+4]>d.nearest&&c[v+4]--):c.fill(0,v,v+5),c[v+5]=g,c[v+6]=m}const u=16+32*s.length;for(this.device.queue.writeBuffer(this.input,0,c.buffer,0,u),this.uploadedBytes+=u;f>2*2**this.builtLevels;)this.builtLevels++;this.reduce(e);const h=e.beginComputePass({label:"Hi-Z test",...Ae(e,"hizTest")});return h.setPipeline(this.test),h.setBindGroup(0,this.tests),h.dispatchWorkgroups(Math.ceil(s.length/64)),h.end(),this.output}encodeLevels(e,t){return this.uploadedBytes=0,this.prepare(t,1),this.device.queue.writeBuffer(this.input,0,new Uint32Array(4)),this.uploadedBytes+=16,this.builtLevels=Math.min(5,this.reductions.length),this.reduce(e),{buffer:this.pyramid,width:t.width,height:t.height}}reduce(e){if(this.builtLevels){const t=e.beginComputePass({label:"Hi-Z build",...Ae(e,"hizBuild")});t.setPipeline(this.build);for(let s=0;s<this.builtLevels;s++){const{group:i,x:n,y:a}=this.reductions[s];t.setBindGroup(0,i),t.dispatchWorkgroups(n,a)}t.end()}}dispose(){F(this.pyramid),F(this.constants),F(this.input),F(this.output),this.input=this.output=this.constants=this.pyramid=void 0,this.depth=this.tests=this.build=this.test=void 0,this.reductions=[],this.raw=new Uint32Array,this.floats=new Float32Array,this.uploadedBytes=0,this.builtLevels=0}}class wi{constructor(e,t,{capacity:s=e.count,readback:i=!1,enabled:n=!0},a=!1,o=!1,c){if(this.mesh=e,this.occluder=a,this.requestInstances=o,this.cellAsset=c,!Number.isSafeInteger(s)||s<0||s>4294967295)throw new RangeError("可见表容量须为非负 32 位整数");this.enabled=n,this.readBytes=i?32+4*Math.min(e.count,s):0,this.report={indirect:!1,reason:n?"empty":"disabled",sourceId:e.id,version:e.instanceVersion,deviceGeneration:t,candidates:0,capacity:s,bytes:0,visible:null,drawn:null,overflow:null,ids:null,commands:null}}mesh;occluder;requestInstances;cellAsset;computed;report;enabled;readBytes;read;length=0;first=0;commandOffset=null;idOffset=null;ordered=!1;hiZ=!1;perInstance=!1;occluded=null;record(e,t,s,i,n,a,o,c=0,l=0){this.commandOffset=c,this.idOffset=l,Object.assign(this.report,{indirect:!0,reason:null,bytes:o+this.readBytes}),this.readBytes&&(this.length=a,this.first=n,this.read=le(e,"readback",{size:this.readBytes,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),t.copyBufferToBuffer(s,c,this.read,0,32),this.readBytes>32&&t.copyBufferToBuffer(i,l,this.read,32,this.readBytes-32))}async result(){const e=this.report;if(!this.read)return e;await this.read.mapAsync(GPUMapMode.READ);const t=new Uint32Array(this.read.getMappedRange()),[s,i,n,a,o,c,l,f]=t;if(s!==this.length||n!==this.first||a||o||!this.perInstance&&f||c+f>e.candidates||l!==+(c>e.capacity)||i!==(l?e.candidates:c))throw Error("无效的间接绘制命令");const u=Array.from(t.subarray(8,8+Math.min(c,e.capacity)));if(this.ordered&&new Set(u).size!==u.length)throw Error("重复的透明源槽");for(let h=0;h<u.length;h++)if(u[h]>=e.candidates||!this.ordered&&h&&u[h]<=u[h-1])throw Error("可见表源槽越界或乱序");return this.perInstance&&(this.occluded=f),Object.assign(e,{drawn:i,visible:c,overflow:!!l,ids:u,commands:Array.from(t.subarray(0,8))}),e}dispose(){F(this.read)}}const dh=Jt({base:"vec4f",emission:"vec4f",factors:"vec4f"},"storage","BuiltinSurface"),fv=dh.fields.map(r=>r.name+": "+r.wgslType+",").join(" "),cr=48,Ua=new WeakMap;function ph(r){let e=Ua.get(r);return e||(e={},Ua.set(r,e),r.onDispose(()=>{Ua.delete(r)})),e}const uv=Jt({tint:"vec4f"},"storage","BasicTint");class gh{records=new WeakMap;write(e,t,s,i){const{r:n,g:a,b:o}=e.color,c=Number(e.vertexColors),l=ph(e),f=this.records.get(e),u=f?.values;if(u&&f.token===l&&u[0]===Math.fround(n)&&u[1]===Math.fround(a)&&u[2]===Math.fround(o)&&u[3]===c){t.set(u,s),i.builtinMaterialReuses++;return}const h=new Float32Array(uv.write({tint:[n,a,o,c]}).buffer);t.set(h,s),this.records.set(e,{token:l,values:h}),i.builtinMaterialPacks++}}class hv{records=new WeakMap;write(e,t,s,i){const{r:n,g:a,b:o}=e.color,c=t?.emissiveIntensity??0,l=t?t.emissive.r*c:0,f=t?t.emissive.g*c:0,u=t?t.emissive.b*c:0,h=t?.roughness??1,p=t?.metalness??0,d=t?.aoMapIntensity??1,m=ph(e),g=this.records.get(e),v=g?.values;if(v&&g.token===m&&v[0]===Math.fround(n)&&v[1]===Math.fround(a)&&v[2]===Math.fround(o)&&v[3]===Math.fround(e.opacity)&&v[4]===Math.fround(l)&&v[5]===Math.fround(f)&&v[6]===Math.fround(u)&&v[8]===Math.fround(h)&&v[9]===Math.fround(p)&&v[10]===Math.fround(e.alphaTest)&&v[11]===Math.fround(d)){s.set(v,cr),i.builtinMaterialReuses++;return}const y=dh.write({base:[n,a,o,e.opacity],emission:[l,f,u,0],factors:[h,p,e.alphaTest,d]}),w=new Float32Array(y.buffer);s.set(w,cr),this.records.set(e,{token:m,values:w}),i.builtinMaterialPacks++}}const hc=Jt({mvp:"mat4x4f",tint:"vec4f"},"uniform","ObjectData"),go=hc.size,dv=hc.fields[1].offset/4;function pv(r){return Yr([{name:"params",kind:"uniform",frequency:"object",visibility:1,group:0,binding:0,dynamic:!0,minBindingSize:go,wgslType:"ObjectData"}],r)}const Wr=64,mo=`
@group(0) @binding(0) var<uniform> viewProjection: mat4x4f;

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) rgb: vec3f,
}

@vertex fn vertexMain(@location(0) position: vec3f, @location(1) color: vec3f,
    @location(2) x: vec4f, @location(3) y: vec4f, @location(4) z: vec4f,
    @location(5) tint: vec4f) -> VertexOutput {
  let p = vec4f(position, 1.);
  let world = vec4f(dot(x,p), dot(y,p), dot(z,p), 1.);
  return VertexOutput(viewProjection * world, tint.rgb * mix(vec3f(1.), color, tint.a));
}

@fragment fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  return vec4f(input.rgb, 1.);
}
`,gv=r=>`
${hc.wgsl}
${r}
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) rgb: vec3f,
}

@vertex fn vertexMain(@location(0) position: vec3f, @location(1) color: vec3f) -> VertexOutput {
  var out: VertexOutput;
  out.position = params.mvp * vec4f(position, 1.0);
  out.rgb = params.tint.rgb * mix(vec3f(1.0), color, params.tint.a);
  return out;
}

@fragment fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  let c = clamp(input.rgb, vec3f(0.0), vec3f(1.0));
  let srgb = select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, 12.92 * c, c <= vec3f(0.0031308));
  return vec4f(srgb, 1.0);
}
`,mv=["float32","float32x2","float32x3","float32x4"];function vv(r){const{stride:e,offsets:t}=Kd(r);return{arrayStride:e,attributes:r.map(({size:s},i)=>({shaderLocation:6+i,offset:t[i],format:mv[s-1]}))}}class mh{constructor(e){this.split=e,this.positionStride=e?12:24,this.buffers=e?[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]},{arrayStride:12,attributes:[{shaderLocation:1,offset:0,format:"float32x3"}]}]:[{arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]}],this.nextSlot=this.buffers.length}split;buffers;positionStride;nextSlot;bind(e,t,s=t.size){if(this.split){const i=s===4?0:s/2;e.setVertexBuffer(0,t,0,i),e.setVertexBuffer(1,t,i,i)}else e.setVertexBuffer(0,t,0,s)}}const vh=new mh(!1),yv=new mh(!0);function $r({limits:r}){return r.maxVertexBuffers>=4&&r.maxBindGroupsPlusVertexBuffers>=8?yv:vh}function _t(r,e){return Math.ceil(r/e)*e}function Ca(r,e,t,s=new Float32Array((t-e)*3)){if(!r)return s.fill(1);if(r.array instanceof Float32Array&&r.data.stride===3)s.set(r.array.subarray(e*3,t*3));else for(let i=e,n=0;i<t;i++)s[n++]=r.getX(i),s[n++]=r.getY(i),s[n++]=r.getZ(i);return s}function lf(r,e,t=0,s=r.count){const i=new Float32Array((s-t)*6);for(let n=t;n<s;n++){const a=(n-t)*6;i[a]=r.getX(n),i[a+1]=r.getY(n),i[a+2]=r.getZ(n),i[a+3]=e?.getX(n)??1,i[a+4]=e?.getY(n)??1,i[a+5]=e?.getZ(n)??1}return i}class wv{constructor(e){this.device=e,this.layout=$r(e)}device;entries=new Map;bytes=0;uploaded=0;layout;get(e,t=!1){const s=e.getAttribute("position"),i=e.getAttribute("color"),n=e.index;if(!s||s.itemSize!==3)throw new Error("需要三分量 position 属性");if(i&&(i.itemSize<3||i.count!==s.count))throw new Error("color 必须提供每个顶点的 RGB 分量");const a=this.entries.get(e);if(a&&a.position.count===s.count&&a.index?.count===n?.count&&a.index?.array.BYTES_PER_ELEMENT===n?.array.BYTES_PER_ELEMENT){const h=a.position!==s||a.color!==i||a.base.versions[0]!==s.version||a.base.versions[1]!==i?.version,p=a.index!==n||a.indexVersion!==n?.version;if(!h&&!p&&a.revision===e.version&&(t||a.trianglesValidated))return a;if(t?e.validateAttributes():e.validate(),a.trianglesValidated=!t,h){const d=[s,i];let m=!1;if(this.layout.split)for(let g=0;g<2;g++){const v=d[g],y=Xi(a.base,d,s.count,1,g,g+1);for(const{start:w,end:x}of y){const b=v?.array instanceof Float32Array&&v.data.stride===3?v.array.subarray(w*3,x*3):Ca(v,w,x);this.write(a.vertices,b,g*a.colorOffset+w*12),m=!0}}else for(const{start:g,end:v}of Xi(a.base,d,s.count))this.write(a.vertices,lf(s,i,g,v),g*24),m=!0;a.position=s,a.color=i,a.base=ii(d),m&&a.contentRevision++}if(p&&n){const d=n.array.BYTES_PER_ELEMENT;for(const{start:m,end:g}of Zd(n,a.index,a.indexVersion,4/d))this.write(a.indices,n.array.subarray(m,g),m*d);a.index=n,a.indexVersion=n.version,a.indexRevision++}return a.revision=e.version,a}t?e.validateAttributes():e.validate();const o=this.layout.split?s.count*12:0,c=o?new Float32Array(s.count*6):lf(s,i);o&&(Ca(s,0,s.count,c.subarray(0,s.count*3)),Ca(i,0,s.count,c.subarray(s.count*3)));const l=this.upload(c,GPUBufferUsage.VERTEX);let f;try{n&&(f=this.upload(n.array,GPUBufferUsage.INDEX))}catch(h){throw F(l),h}this.release(e);const u={position:s,color:i,index:n,vertices:l,indices:f,colorOffset:o,revision:e.version,trianglesValidated:!t,contentRevision:0,indexRevision:0,base:ii([s,i]),indexVersion:n?.version,bytes:l.size+(f?.size??0),count:n?.count??s.count,unsubscribe:e.onDispose(()=>this.release(e))};return this.bytes+=u.bytes,this.entries.set(e,u),u}surface(e,t){const{normal:s,uv:i,uv1:n,tangent:a,color:o}=e.attributes,c=[s,i,n,a,o?.itemSize===4?o:void 0];if(t.surface&&Kc(t.surfaceState,c))return t.surface;function l(f,u){const h=new Float32Array((u-f)*12);for(let p=f;p<u;p++)h.set([s?.getX(p)??0,s?.getY(p)??0,s?.getZ(p)??0,o?.itemSize===4?o.getW(p):1,i?.getX(p)??0,i?.getY(p)??0,n?.getX(p)??0,n?.getY(p)??0,a?.getX(p)??0,a?.getY(p)??0,a?.getZ(p)??0,a?.getW(p)??1],(p-f)*12);return h}if(t.surface){const f=Xi(t.surfaceState,c,t.position.count);for(const{start:u,end:h}of f)this.write(t.surface,l(u,h),u*48);f.length&&t.contentRevision++}else t.surface=this.upload(l(0,t.position.count),GPUBufferUsage.VERTEX),t.bytes+=t.surface.size,this.bytes+=t.surface.size;return t.surfaceState=ii(c),t.surface}custom(e,t,s){const i=Jd(e,s),n=t.custom??=new Map,a=n.get(i.key);if(a){if(!Kc(a.state,i.views)){for(const{start:c,end:l}of Xi(a.state,i.views,t.position.count))this.write(a.buffer,i.pack(c,l),c*i.stride);a.state=ii(i.views)}return a.buffer}const o=this.upload(i.pack(),GPUBufferUsage.VERTEX);return n.set(i.key,{buffer:o,state:ii(i.views)}),t.bytes+=o.size,this.bytes+=o.size,o}write(e,t,s){if(t.byteLength)if(t.byteLength%4){const i=new Uint8Array(_t(t.byteLength,4));i.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),this.device.queue.writeBuffer(e,s,i),this.uploaded+=i.byteLength}else this.device.queue.writeBuffer(e,s,t.buffer,t.byteOffset,t.byteLength),this.uploaded+=t.byteLength}upload(e,t){const s=Math.max(4,_t(e.byteLength,4));if(s>this.device.limits.maxBufferSize)throw new RangeError("几何缓冲超过设备上限");const i=le(this.device,"geometry",{size:s,usage:t|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return new Uint8Array(i.getMappedRange()).set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),i.unmap(),this.uploaded+=e.byteLength,i}release(e){const t=this.entries.get(e);t&&(this.entries.delete(e),t.unsubscribe(),F(t.surface),t.custom?.forEach(({buffer:s})=>F(s)),F(t.vertices),F(t.indices),this.bytes-=t.bytes)}dispose(){for(const e of this.entries.keys())this.release(e)}}const ff=r=>r.material.transparent,vo=(r,e)=>r.sortDepth-e.sortDepth;function bv(r,e){r.sort((t,s)=>t.material.transparent!==s.material.transparent?t.material.transparent?1:-1:t.material.transparent?vo(t,s):e?Number(yt(t.material))-Number(yt(s.material)):0)}class xv{snapshots=[];blended=[];busy=!1;reference=!1;sort(e,t,s){const i=t?0:e.findIndex(ff);if(i<0||e.length<2)return;if(this.reference||!s||this.busy)return bv(e,t);if(!t&&i===e.length-1)return;if(!t&&i===0&&e.every(ff)){e.sort(vo);return}const{snapshots:n,blended:a}=this;this.busy=!0;try{let o=i;for(let c=i;c<e.length;c++){const l=e[c];l.material.transparent?a.push(l):t&&yt(l.material)?n.push(l):e[o++]=l}a.length>1&&a.sort(vo);for(let c=0;c<n.length;c++)e[o++]=n[c];for(let c=0;c<a.length;c++)e[o++]=a[c]}finally{n.length=a.length=0,this.busy=!1}}}function yh(r,e,t,s){return r+":"+e.rasterKey+":"+e.blendEquation+":"+t+":"+s}function uf(r){const e=r.stencil;for(const t of[e?.readMask??255,e?.writeMask??255,e?e.ref:0])if(!Number.isInteger(t)||t<0||t>255)throw new RangeError("Stencil values must fit 8 bits");if(!Number.isInteger(r.colorWriteMask)||r.colorWriteMask<0||r.colorWriteMask>15)throw new RangeError("Invalid colorWriteMask");if((r.polygonOffsetUnits|0)!==r.polygonOffsetUnits||!Number.isFinite(Math.fround(r.polygonOffsetFactor)))throw new RangeError("Invalid polygon offset")}function Mv(r,e,t,s){const i={format:s?"depth24plus-stencil8":"depth32float",depthCompare:e?"less":r.depthTest?r.depthFunc:"always",depthWriteEnabled:t};if(e||(i.depthBias=r.polygonOffsetUnits,i.depthBiasSlopeScale=r.polygonOffsetFactor),s&&r.stencil){const{readMask:n,writeMask:a,compare:o,passOp:c,failOp:l,depthFailOp:f}=r.stencil;i.stencilReadMask=n??255,i.stencilWriteMask=a??255,i.stencilFront=i.stencilBack={compare:o,passOp:c,failOp:l,depthFailOp:f}}return i}function Sv(r){if(r instanceof yr)return"lambert";if(r instanceof wr)return"phong";if(r instanceof br)return"toon";if(r instanceof ks)return"matcap"}function kv(r,e){r instanceof yr&&e.set([r.emissive.r,r.emissive.g,r.emissive.b],80),r instanceof wr&&e.set([r.shininess,r.specular.r,r.specular.g,r.specular.b],80),r instanceof br&&(e[80]=r.bands),r instanceof ks&&(e[80]=+!!r.matcap)}function zv(r){if(!r)return"";const e="let view = unit(select(u.eye.xyz-input.world,u.viewDir.xyz,u.eye.w>0.));";return r==="matcap"?`
  ${e}
  let tangentAxis = vec3f(view.z,0.,-view.x);
  let right = select(vec3f(1.,0.,0.),unit(tangentAxis),length(tangentAxis)>1e-6);
  let capUV = vec2f(dot(right,n),dot(cross(view,right),n))*.495+.5;
  let cap = textureSampleLevel(t4,s4,capUV,0.).rgb;
  rgb *= select(vec3f(.2 + .8*capUV.y),cap,u.user[0].x>0.);`:`
  ${e}
  for (var j=0u; j<u32(u.flags.y); j++) {
    let lamp=lights[j];
    if (lamp.origin.w==3.) {
      light.indirect+=rgb*mix(lamp.origin.xyz,lamp.energy.rgb,saturate(.5+.5*dot(n,lamp.axis.xyz)))/PI;
      continue;
    }
    if (lamp.origin.w==4.) { continue; }
    var l=-lamp.axis.xyz;
    var power=lamp.energy.rgb;
    if (lamp.origin.w>0.) {
      let delta=lamp.origin.xyz-input.world;
      let d2=max(dot(delta,delta),.000001);
      l=unit(delta);
      power/=d2;
      if (lamp.energy.w>0.) {
        let ratio=d2/(lamp.energy.w*lamp.energy.w);
        power*=max(1.-ratio*ratio,0.);
      }
      if (lamp.origin.w==2.) { power*=spotIntensity(lamp,-l); }
    }
    let cosine=saturate(dot(n,l));
    let visibility=getShadow(lamp,input.world,planeNormal,u.viewDir.w>0.).x;
    var response=rgb*cosine/PI;
    ${r==="phong"?"response+=u.user[0].yzw*pow(saturate(dot(view,reflect(-l,n))),u.user[0].x)*cosine;":""}
    ${r==="toon"?"let bands=u.user[0].x-1.; response=rgb*round(cosine*bands)/(bands*PI);":""}
    light.direct+=power*response*visibility;
  }
  rgb=light.direct+light.indirect${r==="lambert"?" + u.user[0].xyz":""};`}const Gr=128;function hf(r,e,t){return r[t]===e[t]&&r[t+1]===e[t+1]&&r[t+2]===e[t+2]&&r[t+4]===e[t+4]&&r[t+5]===e[t+5]&&r[t+6]===e[t+6]&&r[t+8]===e[t+8]&&r[t+9]===e[t+9]&&r[t+10]===e[t+10]&&r[t+12]===e[t+12]&&r[t+13]===e[t+13]&&r[t+14]===e[t+14]&&r[t+15]===e[t+15]}const Ev=`
@group(0) @binding(0) var<storage, read> edits: array<vec2u>;
@group(0) @binding(1) var<storage, read_write> destination: array<u32>;
@compute @workgroup_size(64)
fn scatter(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&edits)) {
    let edit = edits[id.x];
    destination[edit.x] = edit.y;
  }
}`,Rv=`
@group(0) @binding(0) var<storage, read> positions: array<u32>;
@group(0) @binding(1) var<storage, read_write> records: array<u32>;
@compute @workgroup_size(64)
fn updatePositions(@builtin(global_invocation_id) id: vec3u) {
  let mask=positions[0]&7u;
  let sparseCount=positions[0]>>3u;
  var src=1u+id.x*countOneBits(mask);
  var base=id.x*16u;
  if (sparseCount!=0u) {
    if (id.x>=sparseCount) { return; }
    src+=id.x;
    base=positions[src]*16u;
    src++;
  } else if (src>=arrayLength(&positions)) { return; }
  if ((mask&1u)!=0u) { records[base+3u]=positions[src]; src++; }
  if ((mask&2u)!=0u) { records[base+7u]=positions[src]; src++; }
  if ((mask&4u)!=0u) { records[base+11u]=positions[src]; }
}`,Bv=`
@group(0) @binding(0) var<storage, read> edits: array<u32>;
@group(0) @binding(1) var<storage, read_write> destination: array<u32>;
@compute @workgroup_size(64)
fn translate(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < 16u) { destination[id.x] = edits[id.x]; }
  let n = edits[16];
  let start = 17u + n + id.x * n;
  if (start >= arrayLength(&edits)) { return; }
  for (var k=0u; k<n; k++) {
    destination[28u + id.x * 16u + edits[17u+k]] = edits[start+k];
  }
}`,Pv=`
@group(0) @binding(0) var<storage, read> edits: array<u32>;
@group(0) @binding(1) var<storage, read_write> destination: array<u32>;
@compute @workgroup_size(64)
fn rotateView(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < 16u) { destination[id.x] = edits[id.x]; }
  let n = edits[16];
  let count = edits[17];
  if (id.x >= count) { return; }
  var run = 18u + n + count * n;
  while (id.x >= edits[run]) { run += 1u + 3u * n; }
  let base = 16u + id.x * 16u;
  let last = 18u + n + id.x*n;
  writeRow(base + edits[18],run + 1u,last);
  if (n > 1u) { writeRow(base + edits[19],run + 4u,last+1u); }
  if (n > 2u) { writeRow(base + edits[20],run + 7u,last+2u); }
}
fn writeRow(base:u32, src:u32, last:u32) {
  destination[base] = edits[src];
  destination[base+4u] = edits[src+1u];
  destination[base+8u] = edits[src+2u];
  destination[base+12u] = edits[last];
}`;class wh{pipeline;positions;translation;rotation;buffers=[];groups=[];scratch=new Uint32Array(0);limit=0;passes=[];get count(){return+!!this.pipeline+ +!!this.translation+ +!!this.rotation+ +!!this.positions}get bytes(){return(this.buffers[0]?.size??0)+(this.buffers[1]?.size??0)}begin(e){this.passes.length=0,this.limit=Math.min(1024*1024,Math.floor(e/2)),this.buffers.some(t=>t&&t.size>this.limit)&&this.release()}scatterLimit(e){return Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize,e.limits.maxComputeWorkgroupsPerDimension*64*8)}encodeCandidates(e,t,s,i,n,a){const o=this.scatterLimit(e),c=i.length/16;if(o<1024||s.size>e.limits.maxStorageBufferBindingSize||a.length*8>o||a.length*2>c/4||a[a.length-1]-a[0]<(Gr-1)*3)return;const l=Math.min(Math.floor(o/8),a.length*4)*2;this.scratch.length<l&&(this.scratch=new Uint32Array(l));const f=this.scratch,u=this.packSparsePositions(i,n,a,o);if(u){const v=f[0]>>>3,y=f[0]&7,w=this.dispatch(e,t,s,0,o,this.positionPipeline(e),u,v,!0);for(let x=1;x<u;){const b=f[x++]*16;y&1&&(n[b+3]=f[x++]),y&2&&(n[b+7]=f[x++]),y&4&&(n[b+11]=f[x++])}return w}let h=0,p=0,d=0,m=-3;for(let v=0;v<a.length;v++){const y=a[v],w=y*16,x=h;for(let b=w;b<w+16;b++)if(i[b]!==n[b]){if(h>=l)return;f[h++]=b,f[h++]=i[b]}h!==x&&(p++,y-m>2&&d++,m=y)}if(!h)return{bytes:0,writes:0};const g=p+(p-d);if(!(d<Gr||h/2>p*4||g*8>o))return this.scatter(e,t,s,n,0,o,h)}packSparsePositions(e,t,s,i){const n=this.scratch,a=Math.min(n.length,Math.floor(i/4));let o=0,c=1,l=0,f=-3,u=0;for(let h=0;h<s.length;h++){const p=s[h],d=p*16,m=+(e[d+3]!==t[d+3])|+(e[d+7]!==t[d+7])<<1|+(e[d+11]!==t[d+11])<<2;if(!hf(e,t,d))return 0;if(m){if(!o){if((m&m-1)===0)return 0;o=m}if(m!==o||c+(o===7?4:3)>a)return 0;p-f>2&&u++,f=p,l++,n[c++]=p,o&1&&(n[c++]=e[d+3]),o&2&&(n[c++]=e[d+7]),o&4&&(n[c++]=e[d+11])}}return u<Gr||(2*l-u)*8>i?0:(n[0]=l<<3|o,c)}encode(e,t,s,i,n,a,o,c=!1){const l=a===16&&(s.usage&GPUBufferUsage.VERTEX)===0?1:0,f=this.scatterLimit(e);if(!c&&o.length<Gr*2||f<1024||s.size>e.limits.maxStorageBufferBindingSize)return;let u=0;for(let m=0;m<o.length;m+=2)u+=o[m+1]-o[m];if(!c&&u*a*4>i.length||u*8>f)return;const h=Math.min(Math.floor(f/8),u*a/4);this.scratch.length<2*h&&(this.scratch=new Uint32Array(2*h));const p=this.scratch;let d=0;for(let m=0;m<o.length;m+=2)for(let g=o[m];g<o[m+1];g++){const v=g*a+(c?12:0),y=v+(c?3:a);for(let w=v;w<y;w++)if(i[w]!==n[w]){if(d>=2*h)return;p[d++]=w,p[d++]=i[w]}}return d?this.scatter(e,t,s,n,l,f,d):c?{bytes:0,writes:0}:void 0}scatter(e,t,s,i,n,a,o){const c=this.scratch,l=this.pipeline??=e.createComputePipeline({label:"Forward sparse updates",layout:"auto",compute:{module:e.createShaderModule({code:Ev}),entryPoint:"scatter"}}),f=this.dispatch(e,t,s,n,a,l,o,o/2);for(let u=0;u<o;u+=2)i[c[u]]=c[u+1];return f}moveInstances(e,t,s,i,n){const a=i.length/16,o=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize);if(a<16384||(a+1)*4>o||s.size>e.limits.maxStorageBufferBindingSize||a>e.limits.maxComputeWorkgroupsPerDimension*64)return;let c=0,l=1,f=this.scratch;for(let h=0;h<i.length;h+=16){const p=+(i[h+3]!==n[h+3])|+(i[h+7]!==n[h+7])<<1|+(i[h+11]!==n[h+11])<<2;if(!p||!hf(i,n,h))return;if(p&~c){c|=p;const d=1+a*((c&1)+(c>>1&1)+(c>>2));if(d*4>o)return;f.length<d&&(f=this.scratch=new Uint32Array(d)),f[0]=c,l=1;for(let m=0;m<h;m+=16)c&1&&(f[l++]=i[m+3]),c&2&&(f[l++]=i[m+7]),c&4&&(f[l++]=i[m+11])}c&1&&(f[l++]=i[h+3]),c&2&&(f[l++]=i[h+7]),c&4&&(f[l++]=i[h+11])}const u=this.dispatch(e,t,s,0,o,this.positionPipeline(e),l,a);return n.set(i),u}positionPipeline(e){return this.positions??=e.createComputePipeline({label:"Basic instance positions",layout:"auto",compute:{module:e.createShaderModule({code:Rv}),entryPoint:"updatePositions"}})}translate(e,t,s,i,n,a){const o=i.length/16-1,c=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize),l=17+a.length*(o+1);if(o<1024||l*4>c||s.size>e.limits.maxStorageBufferBindingSize||o>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<l&&(this.scratch=new Uint32Array(l));const f=this.scratch;f.set(i.subarray(0,16)),f[16]=a.length,f.set(a,17);let u=17+a.length,h=!1;for(let m=28;m<i.length;m+=16)for(let g=0;g<a.length;g++){const v=m+a[g];h||=i[v]!==n[v],f[u++]=i[v]}if(!h)return;const p=this.translation??=e.createComputePipeline({label:"Forward view translation",layout:"auto",compute:{module:e.createShaderModule({code:Bv}),entryPoint:"translate"}}),d=this.dispatch(e,t,s,1,c,p,l,o);return n.set(i),d}rotate(e,t,s,i,n,a){const o=i.length/16-1,c=a.length,l=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize),f=18+c*(o+1),u=1+3*c,h=Math.min(f+16*u,Math.floor(l/4));if(!c||c>3||o<1024||f+u>h||s.size>e.limits.maxStorageBufferBindingSize||o>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<h&&(this.scratch=new Uint32Array(h));const p=this.scratch;p.set(i.subarray(0,16)),p[16]=c,p[17]=o,p.set(a,18);let d=18+c,m=f,g=-1,v=!1;for(let x=0;x<o;x++){const b=16+x*16;let S=g>=0;for(let M=0;M<c;M++){const k=b+a[M],E=g+1+3*M;S&&=i[k]===p[E]&&i[k+4]===p[E+1]&&i[k+8]===p[E+2],v||=i[k]!==n[k]||i[k+4]!==n[k+4]||i[k+8]!==n[k+8]||i[k+12]!==n[k+12],p[d++]=i[k+12]}if(!S){if(m+u>h)return;g>=0&&(p[g]=x),g=m++;for(const M of a){const k=b+M;p[m++]=i[k],p[m++]=i[k+4],p[m++]=i[k+8]}}}if(!v)return;p[g]=o;const y=this.rotation??=e.createComputePipeline({label:"Forward view rotation",layout:"auto",compute:{module:e.createShaderModule({code:Pv}),entryPoint:"rotateView"}}),w=this.dispatch(e,t,s,1,l,y,m,o);return n.set(i),w}dispatch(e,t,s,i,n,a,o,c,l=!1){const f=o*4;let u=this.buffers[i];const h=i?"viewPatches":"objectPatches";if(!u||u.size<f){const g=Math.min(Math.floor(n/4)*4,2**Math.ceil(Math.log2(f))),v=le(e,"objects",{label:h,size:g,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});F(u),this.buffers[i]=u=v}e.queue.writeBuffer(u,0,this.scratch,0,o);const p=l?u.size:f;let d=this.groups[i];if(!d||d.buffer!==u||d.target!==s||d.pipeline!==a||d.size!==p){const g=e.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:u,size:p}},{binding:1,resource:{buffer:s}}]});this.groups[i]=d={buffer:u,target:s,pipeline:a,size:p,group:g}}const m=t.beginComputePass({...Ae(t,h),label:h});return m.setPipeline(a),m.setBindGroup(0,d.group),m.dispatchWorkgroups(Math.ceil(c/64)),m.end(),this.passes.push(h),{bytes:f,writes:1}}clearProgram(){this.pipeline=void 0,this.translation=void 0,this.rotation=void 0,this.positions=void 0}release(){this.groups.length=0;for(const e of this.buffers)F(e);this.buffers.length=0,this.scratch=new Uint32Array(0)}}function df(r){return!!r?.data&&!!r.surface}function Av(r,e){const{first:t,count:s,start:i,length:n}=r;if(s<=Math.max(32,n)||n>16384)return;const a=e.slice(i,i+n).sort(),o=[];for(let p=1;p<n;p++){const d=a[p-1]+1,m=a[p];m-d>=8&&o.push({from:d,to:m})}if(!o.length)return;o.length>15&&(o.sort((p,d)=>d.to-d.from-(p.to-p.from)),o.length=15,o.sort((p,d)=>p.from-d.from));let c=t,l=0;const f=[];for(const p of o)f.push({first:c,count:p.from-c,offset:l}),l+=p.from-c,c=p.to;f.push({first:c,count:t+s-c,offset:l});const u=l+t+s-c;if(u*2>s)return;const h=new Uint32Array(n);for(let p=0;p<n;p++){const d=e[i+p];for(const m of f)if(d<m.first+m.count){h[p]=m.offset+d-m.first;break}}r.count=u,r.compact={runs:f,indices:h}}function pf(r,e,t,s,i){const{span:n,data:a,surface:o}=i;function c(l,f,u){a.colorOffset?(r.copyBufferToBuffer(a.vertices,l*12,e,f*12,u*12),r.copyBufferToBuffer(a.vertices,a.colorOffset+l*12,e,t/2+f*12,u*12)):r.copyBufferToBuffer(a.vertices,l*24,e,f*24,u*24),r.copyBufferToBuffer(o,l*48,e,t+f*48,u*48)}if(n?.compact)for(const l of n.compact.runs)c(l.first,s+l.offset,l.count);else c(n?.first??0,s,n?.count??a.position.count)}function gf(r,e,t,s){const i=s.span?.compact,n=i?.indices??s.data.index?.array,a=i?0:s.start,o=i?0:s.span?.first??0;for(let c=0;c<s.length;c++)r[e+c]=t+(n?.[a+c]??a+c)-o}function Da(r,e,t,s){const i=r[t].material,n=r[s].material,a=e[t],o=e[s];return a&&o&&!o.separate&&i.transparent===n.transparent&&!r[s].mesh.hasDeformation&&o.length>=3&&a.specularAA===o.specularAA&&a.mirror===o.mirror&&a.pose===o.pose&&a.mod.key===o.mod.key&&i.side===n.side&&i.depthTest===n.depthTest&&i.depthWrite===n.depthWrite&&i.colorWrite===n.colorWrite&&(a.textures===o.textures||a.entries.every((c,l)=>c.resource===o.entries[l].resource))}function Iv(r,e){for(let t=12;t<=14;t++)if(Math.floor(r.matrixWorld.elements[t]/32)!==Math.floor(e.matrixWorld.elements[t]/32))return!1;return!0}function mf(r){return(r.span?.count??r.data.position.count)*76+r.length*4}function vf(r){return{vertices:r.data.vertices,surface:r.surface,start:r.start,length:r.length,contentRevision:r.data.contentRevision,indexRevision:r.data.indexRevision,count:r.span?.count??r.data.position.count,span:r.span}}function Ga(r,e){return r.vertices===e.data.vertices&&r.surface===e.surface&&r.contentRevision===e.data.contentRevision&&r.indexRevision===e.data.indexRevision&&r.start===e.start&&r.length===e.length&&r.span===e.span}class Tv{constructor(e){this.device=e}device;spans=new WeakMap;chunks=new Map;order;slots=new Uint32Array(0);orderedCount=0;validSlots=0;next=new Map;anchors=new Map;spares=new Map;spareBytes=0;recycled=0;bytes=0;rebuilt=0;patched=0;relocated=0;fallback=0;uploaded=0;groupSpan(e,t,s,i){let n=this.spans.get(e);(!n||n.revision!==e.indexRevision)&&this.spans.set(e,n={revision:e.indexRevision,ranges:new Map});const{ranges:a}=n,o=a.get(t);if(o&&o.start===s&&o.length===i)return o;let c=s,l=i;if(e.index){const u=e.index.array;let h=u[s],p=h;for(let d=s+1;d<s+i;d++)h=Math.min(h,u[d]),p=Math.max(p,u[d]);c=h,l=p-h+1}const f={start:s,length:i,first:c,count:l};return e.index&&Av(f,e.index.array),a.set(t,f),f}begin(){this.anchors.clear();for(const[e,t]of this.chunks){if(!t.submitted||t.members.length<64)continue;const s=t.members[0].vertices;this.anchors.set(s,this.anchors.has(s)?-1:e)}this.orderedCount=0,this.recycled=this.rebuilt=this.patched=this.relocated=this.fallback=this.uploaded=0}anchor(e){const t=this.anchors.get(e.data.vertices);if(t===void 0||t<0)return;const s=this.chunks.get(t);if(s&&Ga(s.members[0],e))return t}plan(e,t,s,i,n,a=0,o=0){const c=[],l=o>1&&(i==="instance"||i==="auto")&&this.device.limits.maxBindGroupsPlusVertexBuffers>=7&&o*4<=this.device.limits.maxBufferSize;for(let f=0;f<s.length;){const u=s[f],h=e[u],p=t[u];if(!p){f++;continue}if(!df(p)){c.push({first:u,count:1}),f++;continue}let d=1,m,g;if(h.billboard&&p.length>=3)for(;f+d<s.length;){const v=s[f+d],y=e[v],w=t[v];if(v!==u+d||!w||!y.billboard||y.mesh!==h.mesh&&(y.material!==h.material||y.geometry!==h.geometry||w.start!==p.start||w.length!==p.length||w.slot!==p.slot+d||!Da(e,t,u,v)))break;d++}else if(l&&h.material.transparent&&!h.material.depthWrite&&p.mod.splitView&&p.mod.solidAlpha&&p.length>=3&&!h.mesh.hasDeformation&&!p.separate){for(;f+d<s.length;){const v=s[f+d],y=t[v];if(v!==u+d||!y||y.data!==p.data||y.surface!==p.surface||y.start!==p.start||y.length!==p.length||!Da(e,t,u,v))break;d++}if(d>1&&(g=this.orderedRun(u,d,t,o,a),!g)){this.fallback++;for(let v=0;v<d;v++)c.push({first:u+v,count:1});f+=d;continue}}else if(i!=="none"&&!p.separate&&p.length>=3&&!h.material.transparent&&!h.mesh.hasDeformation&&!(h.material instanceof Ne)){const v=i==="instance"||i==="auto"&&!p.span&&s[f+1]===u+1&&t[u+1]?.data===p.data&&!t[u+1]?.span,y=i==="auto"&&!v,w=!v&&this.anchors.size?this.anchor(p)??u:u;let x=y?mf(p):0;const b=v?1/0:x>64*1024?1:128,S=y?Math.min(this.device.limits.maxBufferSize,a-this.bytes+this.spareBytes+(this.chunks.get(w)?.buffer.size??0)):0;for(;f+d<s.length&&d<b;){const M=s[f+d];if(M!==u+d||!!p.span!=!!t[M]?.span||v&&p.span)break;if(v&&t[M]===p&&e[M].material===h.material){d++;continue}const k=t[M];if(!df(k)||!Da(e,t,u,M)||(v?k.data!==p.data:!Iv(h,e[M])))break;if(!v&&this.anchors.size&&p.data!==k.data){const E=this.anchor(k);if(E!==void 0&&E!==w)break}if(y){const E=mf(k);if(E>64*1024||!p.span&&s[f+d+1]===M+1&&!t[M+1]?.span&&t[M+1]?.data===k.data||x+E>S&&d>1)break;x+=E}d++}if(!v&&d>1&&n&&(m=this.merge(u,w,d,t,n,a),!m)){this.fallback++;for(let M=0;M<d;M++)c.push({first:u+M,count:1});f+=d;continue}}c.push({first:u,count:d,merged:m,ordered:g}),f+=d}return c}orderedRun(e,t,s,i,n){this.spareBytes&&this.trim();const a=i*4;if(this.order&&this.order.size!==a&&this.releaseOrder(),!this.order){if(this.bytes+a>n)return;this.order=le(this.device,"batches",{size:a,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.bytes+=a,this.slots=new Uint32Array(i),this.rebuilt++}if(this.bytes>n)return;const o=this.orderedCount*4;for(let c=e;c<e+t;c++){const l=this.orderedCount++,f=s[c].slot;this.slots[l]!==f&&(this.validSlots=Math.min(this.validSlots,l),this.slots[l]=f)}return{buffer:this.order,offset:o}}releaseOrder(){this.order&&(this.bytes-=this.order.size,F(this.order),this.order=void 0,this.validSlots=0,this.slots=new Uint32Array(0))}release(e,t=!1){const s=this.chunks.get(e);if(s){if(this.chunks.delete(e),t&&s.submitted){const i=s.buffer.size;let n=this.spares.get(i);n||this.spares.set(i,n=[]),n.push(s.buffer),this.spareBytes+=i;return}this.bytes-=s.buffer.size,F(s.buffer)}}trim(){for(const e of this.spares.values())for(const t of e)F(t);this.spares.clear(),this.bytes-=this.spareBytes,this.spareBytes=0}reuse(e,t,s,i){const n=e.members;let a=0;for(let l=0;l<n.length;l++){const f=s[t+l],u=n[l];if(!Ga(u,f)&&(u.length!==f.length||u.count!==(f.span?.count??f.data.position.count)||++a>Math.min(8,Math.ceil(n.length/4))))return!1}if(!a)return!0;e.submitted=!1;let o=0,c=0;for(let l=0;l<n.length;l++){const f=s[t+l],u=n[l];if(!Ga(u,f)){if(pf(i,e.buffer,e.surfaceOffset,o,f),f.data.vertices!==u.vertices||f.data.indexRevision!==u.indexRevision||f.start!==u.start||f.span!==u.span){const h=new Uint32Array(f.length);gf(h,0,o,f),this.device.queue.writeBuffer(e.buffer,e.indexOffset+c*4,h),this.uploaded+=h.byteLength}n[l]=vf(f),this.patched++}o+=u.count,c+=u.length}return!0}merge(e,t,s,i,n,a){const o=this.chunks.get(t);if(o?.submitted&&this.bytes-this.spareBytes<=a&&o.members.length===s&&this.reuse(o,e,i,n))return this.chunks.delete(t),this.next.set(e,o),t!==e&&this.relocated++,o;this.release(t,!0);const c=i.slice(e,e+s),l=c.reduce((x,b)=>x+(b.span?.count??b.data.position.count),0),f=c.reduce((x,b)=>x+b.length,0),u=l*24,h=u+l*48,p=h+l*4,d=p+f*4;if(d>this.device.limits.maxBufferSize||d+this.bytes-this.spareBytes>a)return;let m=this.spares.get(d)?.pop();m?(this.spareBytes-=d,this.recycled++):(d+this.bytes>a&&this.trim(),m=le(this.device,"batches",{size:d,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),this.bytes+=d);const g={buffer:m,surfaceOffset:u,slotOffset:h,indexOffset:p,indices:f,submitted:!1,members:c.map(vf)};this.next.set(e,g);const v=new Uint32Array(l+f);let y=0,w=l;for(const[x,b]of c.entries()){const S=g.members[x].count;pf(n,m,u,y,b),v.fill(x,y,y+S),gf(v,w,y,b),w+=b.length,y+=S}return this.device.queue.writeBuffer(m,h,v),this.uploaded+=v.byteLength,this.rebuilt++,g}commit(){for(const e of this.chunks.values())e.submitted=!0}finish(){this.trim();for(const t of this.chunks.keys())this.release(t);const e=this.chunks;if(this.chunks=this.next,this.next=e,this.anchors.clear(),this.orderedCount||this.releaseOrder(),this.order&&this.orderedCount>this.validSlots){const t=this.validSlots,s=this.orderedCount-t;this.device.queue.writeBuffer(this.order,t*4,this.slots,t,s),this.uploaded+=s*4,this.validSlots=this.orderedCount}}dispose(){this.trim(),this.releaseOrder();for(const e of this.chunks.keys())this.release(e);for(const e of this.next.values())F(e.buffer);this.next.clear(),this.anchors.clear(),this.bytes=0}}function Or(r,e,t,s,i,n,a,o,c,l,f="auto"){const u=i*n;if(!Number.isInteger(i)||i<1||!Number.isInteger(n)||n<0||!Number.isInteger(a)||a<0||u>t.length||u>s.length||u*4>e.size)throw new RangeError("Invalid object upload range");const h=new Uint32Array(t.buffer,t.byteOffset,u);let p=0,d=0;const m=(b,S)=>{const M=b*i*4,k=(S-b)*i*4;r.writeBuffer(e,M,t.buffer,t.byteOffset+M,k),c?.push({offset:M,size:k}),s.set(h.subarray(b*i,S*i),b*i),p+=k,d++};if(o){let b=!0;for(let S=0;S<o.length;S++){const M=o[S];if(!Number.isInteger(M)||M<0||M>=n)throw new RangeError("Invalid object slot");S&&M<=o[S-1]&&(b=!1)}if(b||(o=Array.from(new Set(o)).sort((S,M)=>S-M)),l&&f==="auto"&&!c&&a===n&&i===16&&o.length>=Gr&&(e.usage&GPUBufferUsage.VERTEX)!==0){const S=l.patches.encodeCandidates(l.device,l.encoder,e,h,s,o);if(S)return S}}if(!a&&n)return m(0,n),{bytes:p,writes:d};const g=i===16&&f==="auto"?1:0,v=(b,S)=>{if(o){for(let M=b*i;M<S*i;M++)if(h[M]!==s[M])return!1}return!0},y=[],w=Math.min(a,n),x=o?.length??w;for(let b=0;b<x;b++){const S=o?o[b]:b;if(S>=w)break;const M=(S+1)*i;for(let k=S*i;k<M;k++){if(h[k]===s[k])continue;const E=y[y.length-1];y.length&&S<=E+g&&v(E,S)?y[y.length-1]=S+1:y.push(S,S+1);break}}if(w<n){const b=y[y.length-1];y.length&&w<=b+g&&v(b,w)?y[y.length-1]=n:y.push(w,n)}if(f==="auto"&&l&&a===n&&!c&&y.length>=Gr*2){const b=l.patches.encode(l.device,l.encoder,e,h,s,i,y);if(b)return b}if(f==="full"&&y.length>0||f==="auto"&&i===16&&y.length>128){let b=n;for(let M=0;M<y.length;M+=2)b-=y[M+1]-y[M];if(f==="full"||b*i*4<=(y.length/2-1)*1024){let M=0,k=!0;for(let E=0;E<y.length&&k;E+=2)k=v(M,y[E]),M=y[E+1];if(k&&v(M,n))return m(0,n),{bytes:p,writes:d}}let S=2;for(let M=2;M<y.length;M+=2){const k=y[M],E=y[S-1];(k-E)*i*4<=1024&&v(E,k)?y[S-1]=y[M+1]:(y[S++]=k,y[S++]=y[M+1])}y.length=S}for(let b=0;b<y.length;b+=2)m(y[b],y[b+1]);return{bytes:p,writes:d}}const yf=`
struct Vertex {
  @builtin(position) position: vec4f,
  @location(0) @interpolate(linear) coord: vec2f,
  @location(1) pattern: vec3f,
  @location(2) color: vec4f,
}
@vertex fn vs(@builtin(vertex_index) i:u32, @location(0) a:vec4f, @location(1) b:vec4f,
              @location(2) axes:vec4f, @location(3) lengths:vec4f, @location(4) color:vec4f) -> Vertex {
  let uv = vec2f(f32(i & 1u), f32(i >> 1u))*2. - 1.;
  let end = uv.x > 0.;
  let p = select(a,b,end);
  // Join records collapse the last triangle of the strip.
  let q = select(uv,select((uv+1.)*.5,vec2f(0.,1.),i==3u),lengths.w == -2.);
  let offset = axes.xy*q.x + axes.zw*q.y;
  return Vertex(vec4f((p.xy+offset)*p.w,p.z*p.w,p.w),uv,
    vec3f(select(lengths.x,lengths.y,end),lengths.zw),color);
}
fn clipShape(v:Vertex) {
  if (v.pattern.z == -1. && dot(v.coord,v.coord)>1.) { discard; }
  if (v.pattern.y > 0. && v.pattern.x % (v.pattern.y + v.pattern.z) >= v.pattern.y) { discard; }
}
@fragment fn depth(v:Vertex) { clipShape(v); }
@fragment fn fs(v:Vertex) -> @location(0) vec4f {
  clipShape(v);
  if (v.pattern.z == -3.) {
    let radius=v.pattern.x;
    let coverage=min(min(1.,2.*radius),(1.-abs(v.coord.y))*(radius+.5));
    return vec4f(v.color.rgb,v.color.a*coverage);
  }
  return v.color;
}
`,tn=20;function Lv(r,e,t,s,i,n,a,o){const{a:c,b:l,radius:f,rotation:u,halfWidth:h,halfHeight:p}=t,d=2/i,m=2/n,g=s.material,v=o&&t.kind==="line"&&!t.join&&!t.dash;let y=f,w=0,x=0,b=f;if(t.join)[y,w,x,b]=t.join;else if(t.kind==="line"){const S=l.x-c.x,M=l.y-c.y,k=(v?f+.5:f)/Math.hypot(S,M);y=0,x=-M*k,b=S*k}else if(t.kind==="sprite"){const S=Math.sin(u),M=Math.cos(u);y=M*h,w=-S*h,x=S*p,b=M*p}r.set([c.x*d-1,1-c.y*m,c.z,t.wa,l.x*d-1,1-l.y*m,l.z,t.wb,y*d,-w*m,x*d,-b*m,v?f:t.start,v?f:t.end,t.dash,v?-3:t.join?-2:t.kind==="point"?-1:t.gap,g.color.r*a,g.color.g*a,g.color.b*a,g.transparent?g.opacity:1],e)}class Uv{constructor(e){this.device=e}device;buffer;module;programs=new Map;ranges=new Map;uploaded=0;get bytes(){return this.buffer?.size??0}get count(){return this.programs.size}get modules(){return this.module?1:0}prepare(e,t,s,i,n,a=!1){this.ranges.clear(),this.uploaded=0;const o=[];let c=0;if(e.forEach((h,p)=>{if(!h.primitive||h.culled)return;const d=Qd(h.primitive,h.matrixWorld,t,s,i);if(!d.length)return;const m=a&&d[0].kind==="line"&&!d[0].dash;this.ranges.set(p,{first:c,count:d.length,analytic:m}),c+=d.length,o.push({item:h,parts:d})}),!c)return this.release();const l=c*tn*4;if(l>this.device.limits.maxBufferSize)throw new RangeError("图元数据超出设备缓冲区限制");const f=new Float32Array(c*tn);let u=0;for(const{item:h,parts:p}of o)for(const d of p)Lv(f,u,d,h,s,i,n,a),u+=tn;if(!f.every(Number.isFinite))throw new RangeError("图元投影超出 Float32 范围");(!this.buffer||this.buffer.size<l||this.buffer.size>Math.max(l*4,65536))&&(F(this.buffer),this.buffer=le(this.device,"objects",{size:l,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})),this.device.queue.writeBuffer(this.buffer,0,f),this.uploaded=l}draw(e,t,s,i,n,a,o,c){const l=this.ranges.get(t);if(!l||!this.buffer)return 0;const{first:f,count:u}=l,h=s.material,p=h.transparent||l.analytic,d=[i,n,a,h.depthTest,h.depthWrite,h.colorWrite,p].join("/");let m=this.programs.get(d);if(m)c.pipelineHits++;else{this.module?c.moduleHits++:c.moduleCreates++,c.pipelineCreates++;const v=this.module??=this.device.createShaderModule({label:"Lumesh screen primitives",code:yf});m=this.device.createRenderPipeline({label:"Lumesh primitive "+d,layout:"auto",vertex:{module:v,entryPoint:"vs",buffers:[{arrayStride:tn*4,stepMode:"instance",attributes:[0,1,2,3,4].map(y=>({shaderLocation:y,offset:y*16,format:"float32x4"}))}]},fragment:{module:v,entryPoint:n?"depth":"fs",targets:n?[]:[{format:i,writeMask:h.colorWrite?GPUColorWrite.ALL:0,blend:p?{color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}:void 0}]},primitive:{topology:"triangle-strip"},multisample:{count:a},depthStencil:{format:"depth32float",depthCompare:h.depthTest?"less":"always",depthWriteEnabled:h.depthWrite}}),this.programs.size>=o&&(this.programs.delete(this.programs.keys().next().value),c.pipelineEvictions++),this.programs.set(d,m)}e.setPipeline(m),e.setVertexBuffer(0,this.buffer),e.draw(4,u,0,f);const g=Kt.get(this.device);if(g){const v=n?"depth":g.deferred?"overlay":"forward";if(!g.filter||g.filter===v){const y=ra(m);g.shaders&&(g.shaders[y]=yf),g.draws.push({pass:v,pipeline:y,shader:"primitive",objects:[s.id],materials:[h.id],geometries:[s.geometry.id],buffers:Bi(this.buffer),first:0,count:4,indexed:!1,instances:u,depthTest:h.depthTest,depthWrite:h.depthWrite,transparent:h.transparent,mirrored:!1,side:h.side})}}return u}release(){F(this.buffer),this.buffer=void 0,this.uploaded=0,this.ranges.clear()}clearPrograms(){this.programs.clear(),this.module=void 0}dispose(){this.release(),this.clearPrograms()}}const bh=`
struct ClusterTable {
  grid: vec4u,     // x tiles, y tiles, slices, tile width in pixels
  counts: vec4u,   // lights, local capacity, cell header base, index base
  slicing: vec4f,  // near, far, orthographic, padding
  pixel: vec4f,    // pixel to camera slope (perspective) or position (ortho)
  eye: vec4f,
  axisX: vec4f, axisY: vec4f, axisZ: vec4f,
  entries: array<u32>,
}
`,Cv=`
${bh}
struct Lamp { origin: vec4f, energy: vec4f, axis: vec4f, cone: vec4f }
@group(0) @binding(0) var<storage,read_write> clusters: ClusterTable;
@group(0) @binding(1) var<storage,read> lamps: array<Lamp>;

fn sliceDepth(fraction: f32) -> f32 {
  let z = clusters.slicing;
  if (z.z > 0.) { return mix(z.x,z.y,fraction); }
  return z.x * pow(z.y / z.x,fraction);
}

// One workgroup covers up to 256 cells of a single depth slice. Each lane
// projects one lamp per block. Only the two local membership masks use atomics.
// Boxes store (maxX,maxY,minX,minY). An inverted Y range marks a global light.
var<workgroup> total: u32;
var<workgroup> masks: array<atomic<u32>,2>;
var<workgroup> boxes: array<vec4f,64>;
@compute @workgroup_size(64)
fn build(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) lane: u32) {
  let grid = clusters.grid;
  // Four adjacent cells share the same Y/Z bounds and light transform.
  let groupsX = (grid.x+3u)/4u;
  let row = id.x/groupsX;
  let col = (id.x%groupsX)*4u;
  let slice = id.y;
  let cell = col + (row+slice*grid.y)*grid.x;
  let start = sliceDepth(f32(slice) / f32(grid.z));
  let end = sliceDepth(f32(slice+1u) / f32(grid.z));
  let p = clusters.pixel;
  let corners = vec4f((vec4u(col)+vec4u(0,1,2,3))*grid.w)*p.x+p.z;
  let otherX = corners + f32(grid.w)*p.x;
  let cornerY = f32(row*grid.w)*p.y+p.w;
  let otherY = cornerY + f32(grid.w)*p.y;
  let ortho = clusters.slicing.z > 0.;
  let a = min(corners,otherX);
  let b = max(corners,otherX);
  let c = min(cornerY,otherY);
  let d = max(cornerY,otherY);
  let loX = select(min(a*start,a*end),a,ortho);
  let hiX = select(max(b*start,b*end),b,ortho);
  let loY = select(min(c*start,c*end),c,ortho);
  let hiY = select(max(d*start,d*end),d,ortho);
  let x = clusters.axisX;
  let y = clusters.axisY;
  let z = clusters.axisZ;
  let radii = vec3f(x.w,y.w,z.w);
  let eye = clusters.eye.xyz;
  // Limit false negatives at a tile, slice or radius boundary after f32
  // transformation and interpolation, including a large world-space offset.
  let pad = (abs(eye.x)+abs(eye.y)+abs(eye.z)+end+1.)*2e-6*radii;
  let n = clusters.counts;
  let base = n.w + cell*n.y;
  let valid = vec4u(0,1,2,3) < vec4u(grid.x-col);
  var count = vec4u(0u);
  var globals = 0u;
  // Storage is writable. Broadcast the loop count to give all lanes uniform
  // barrier control flow, including padding lanes beyond the last row.
  if (lane==0u) { total = n.x; }
  let lights = workgroupUniformLoad(&total);
  for (var first=0u; first<lights; first+=64u) {
    if (lane<2u) { atomicStore(&masks[lane],0u); }
    workgroupBarrier();
    let index = first+lane;
    if (index<lights) {
      let lamp = lamps[index];
      let range = lamp.energy.w;
      let global = range<=0. || lamp.origin.w==0.;
      let delta = lamp.origin.xyz-eye;
      let center = vec3f(dot(delta,x.xyz),dot(delta,y.xyz),dot(delta,z.xyz));
      let radius = range*radii+pad;
      if (global || !(center.z+radius.z < -end || center.z-radius.z > -start)) {
        boxes[lane] = select(vec4f(center.xy+radius.xy,center.xy-radius.xy),vec4f(0.,-1.,0.,1.),global);
        atomicOr(&masks[lane/32u],1u<<(lane%32u));
      }
    }
    workgroupBarrier();
    if (row<grid.y) {
      for (var word=0u; word<2u; word++) {
        var bits=atomicLoad(&masks[word]);
        // Visit set bits in source order, even across 32/64-light boundaries.
        while (bits!=0u) {
          let bit = firstTrailingBit(bits)+32u*word;
          bits &= bits-1u;
          let i = first+bit;
          let box = boxes[bit];
          if (box.y<box.w) {
            if (cell==0u) {
              clusters.entries[1u+globals] = i;
              globals++;
            }
            continue;
          }
          if (box.y < loY || box.w > hiY) { continue; }
          let hit = valid & !(vec4f(box.x) < loX) & !(vec4f(box.z) > hiX);
          let store = hit & (count < vec4u(n.y));
          if (store.x) { clusters.entries[base+count.x] = i; }
          if (store.y) { clusters.entries[base+n.y+count.y] = i; }
          if (store.z) { clusters.entries[base+2u*n.y+count.z] = i; }
          if (store.w) { clusters.entries[base+3u*n.y+count.w] = i; }
          count += select(vec4u(0u),vec4u(1u),hit);
        }
      }
    }
    workgroupBarrier();
  }
  // Count every hit beyond capacity so the fragment can fall back to all lamps.
  if (row>=grid.y) { return; }
  if (cell == 0u) { clusters.entries[0] = globals; }
  for (var j=0u; j<min(4u,grid.x-col); j++) {
    let header = n.z+(cell+j)*2u;
    clusters.entries[header] = base+j*n.y;
    clusters.entries[header+1u] = count[j];
  }
}
`,xh=`
${bh}
@group(0) @binding(12) var<storage,read> clusters: ClusterTable;

// x = local start, y = local count, z = global count. A zero start selects
// the unfiltered original light list, including on a single-cell overflow.
fn clusterSpan(pixel: vec2f, toEye: vec3f) -> vec3u {
  let grid = clusters.grid;
  let full = vec3u(0u,u32(u.flags.y),0u);
  // Shadow and cascade visualizers inspect every atlas layer, independent of attenuation.
  if (grid.x == 0u || u.flags.z == 7. || u.flags.z == 8.) { return full; }
  let z = clusters.slicing;
  let depth = clamp(dot(clusters.axisZ.xyz,toEye),z.x,z.y);
  var fraction = (depth-z.x)/(z.y-z.x);
  if (z.z == 0.) { fraction = log(depth/z.x)/log(z.y/z.x); }
  let slice = min(u32(saturate(fraction)*f32(grid.z)),grid.z-1u);
  let tile = min(vec2u(pixel)/grid.w,grid.xy-vec2u(1u));
  let header = clusters.counts.z + 2u*(tile.x+grid.x*(tile.y+grid.y*slice));
  let count = clusters.entries[header+1u];
  if (count > clusters.counts.y) { return full; }
  return vec3u(clusters.entries[header],count,clusters.entries[0]);
}
`;function yo(r,e,t,s,i,n,a,o){const c=r.createBindGroup({layout:t.getBindGroupLayout(0),entries:s.map((f,u)=>({binding:u,resource:{buffer:f,...o?.[u]}}))}),l=e.beginComputePass({label:n,...Ae(e,a)});l.setPipeline(t),l.setBindGroup(0,c),l.dispatchWorkgroups(...i),l.end()}const wo=32,vn=16,Lr=128,Mh=r=>r.tilesX*r.tilesY*r.slices,Sh=(r,e)=>Math.ceil(Math.ceil(r/4)*e/64);function Dv(r,e,t,s,i,n,a){const o={...hn(),requested:i,lights:s};if(i==="none")return o;const c=w=>({...o,fallbackReason:w});if(!(r instanceof gr||r instanceof cs))return c("分簇目前只支持透视和正交投影");const l=Math.fround(r.near),f=Math.fround(r.far);if(!(f>l&&Number.isFinite(f))||r instanceof gr&&!Number.isFinite(Math.fround(f/l)))return c("相机裁剪范围超出分簇浮点精度");const u=r.projectionMatrix.elements,h=r instanceof cs,p=(h?1:r.far)/(r.near-r.far);if(!u.every(Number.isFinite)||u[0]===0||u[5]===0||u[1]!==0||u[2]!==0||u[3]!==0||u[4]!==0||u[6]!==0||u[7]!==0||Math.fround(u[10])!==Math.fround(p)||Math.fround(u[14])!==Math.fround(r.near*p)||(h?u[8]!==0||u[9]!==0||u[11]!==0||u[15]!==1||l<0:u[12]!==0||u[13]!==0||u[11]!==-1||u[15]!==0||l<=0))return c("非标准投影矩阵无法保证分簇覆盖，已回退到逐灯计算");if(![e,t,n].every(w=>Number.isSafeInteger(w)&&w>0)||!Number.isSafeInteger(s)||s<0)return c("无效的分簇容量或尺寸");const d=Math.ceil(e/wo),m=Math.ceil(t/wo),g=d*m*vn;n=Math.min(n,s);const v=4*(s+g*n),y=Math.ceil((Lr+4+8*g+v)/16)*16;return y>Math.min(a.maxBufferSize,a.maxStorageBufferBindingSize,4294967295)?c("分簇索引超出设备缓冲区上限"):Math.max(Sh(d,m),vn)>a.maxComputeWorkgroupsPerDimension?c("分簇数量超出设备计算调度上限"):{...o,mode:"clustered",tilesX:d,tilesY:m,slices:vn,capacity:n,bytes:y,indexBytes:v}}function Gv(r,e,t){let s=1/0,i=-1/0;const n=r[31];for(let l=0;l<t*16;l+=16){if(e[l+7]<=0)continue;const f=(e[l]-r[16])*r[28]+(e[l+1]-r[17])*r[29]+(e[l+2]-r[18])*r[30],u=e[l+7]*n;s=Math.min(s,-f-u),i=Math.max(i,-f+u)}if(s===1/0)return;const a=(Math.abs(r[16])+Math.abs(r[17])+Math.abs(r[18])+1)*n*1e-5+Math.max(1,Math.abs(i),Math.abs(s))*1e-4,o=Math.fround(Math.max(r[8],s-a)),c=Math.fround(Math.min(r[9],i+a));c>o&&c-o>Math.max(Math.abs(c),Math.abs(o))*1e-5&&(r[8]=o,r[9]=c)}function Ov(r,e,t,s,i,n){const{lights:a,capacity:o,tilesX:c,tilesY:l,slices:f}=i,u=1+a,h=new Float32Array(r);new Uint32Array(r).set([c,l,f,wo,a,o,u,u+2*Mh(i)]);const p=e instanceof cs,d=e.projectionMatrix.elements;h.set([e.near,e.far,Number(p),0],8);const m=p?d[12]:-d[8],g=p?d[13]:-d[9];h.set([2/(t*d[0]),-2/(s*d[5]),(-1-m)/d[0],(1-g)/d[5]],12),h.set(e.matrixWorld.elements.subarray(12,15),16);const v=e.matrixWorldInverse.elements;for(let y=0;y<3;y++){const w=v[y],x=v[y+4],b=v[y+8];h.set([w,x,b,Math.hypot(w,x,b)],20+4*y)}return h.subarray(8).every(Number.isFinite)?(n&&Gv(h,n,a),!0):!1}function Fv(r,e){const t=e[0],s=1+r.lights,i=Mh(r),n=s+2*i,a={};if(!i||e.length<n+i*r.capacity||t>r.lights)throw new RangeError("无效分簇灯表长度");const o=new Set;function c(d,m,g){let v=-1;for(let y=d;y<d+m;y++){const w=e[y];if(w<=v||w>=r.lights||o.has(w))throw new RangeError("分簇灯光索引重复或越界");g&&o.add(w),v=w}}c(1,t,!0);let l=0,f=0,u=0,h=t;for(let d=0;d<i;d++){const m=e[s+2*d],g=e[s+2*d+1],v=g+t;if(m!==n+d*r.capacity||v>r.lights)throw new RangeError("分簇偏移或灯数越界");const y=Math.min(g,r.capacity);c(m,y,!1),h+=y,g>r.capacity&&u++,l=Math.max(l,v),a[v]=(a[v]??0)+1,f+=v}const p={...r,globalLights:t,overflowClusters:u,maxLights:l,meanLights:f/i,usedIndices:h,histogram:a};return u&&(p.overflowReason=u+" 个分簇超出局部灯容量 "+r.capacity+"，这些分簇回退到逐灯计算"),p}class dc{constructor(e,t={}){this.device=e,this.program=t,this.buffer=this.empty=le(e,"clusters",{label:"Full light list",size:Lr+16,usage:GPUBufferUsage.STORAGE})}device;program;empty;header=new ArrayBuffer(Lr);buffer;stats=hn();get bytes(){return this.empty.size+(this.buffer===this.empty?0:this.buffer.size)}get count(){return+!!this.program.pipeline}get uploaded(){return this.stats.mode==="clustered"?Lr:0}createView(){return new dc(this.device,this.program)}prepare(e,t,s,i,n,a=64,o){const c=performance.now(),l=this.stats=Dv(e,t,s,i,n,a,this.device.limits);l.mode==="clustered"&&!Ov(this.header,e,t,s,l,o)&&(this.stats={...hn(),requested:n,lights:i,fallbackReason:"分簇相机矩阵超出浮点范围"});const f=this.buffer;return this.stats.mode==="none"?this.buffer=this.empty:((f===this.empty||f.size<l.bytes||f.size>2*l.bytes)&&(this.buffer=le(this.device,"clusters",{label:"Cluster light lists",size:l.bytes,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})),this.device.queue.writeBuffer(this.buffer,0,this.header),l.buildCpuMs=performance.now()-c),f!==this.buffer&&f!==this.empty&&F(f),f!==this.buffer}encode(e,t){if(this.stats.mode!=="clustered")return;const s=performance.now(),i=this.program.pipeline??=this.device.createComputePipeline({label:"Build cluster light lists",layout:"auto",compute:{module:this.device.createShaderModule({label:"Cluster lights",code:Cv}),entryPoint:"build"}});yo(this.device,e,i,[this.buffer,t],[Sh(this.stats.tilesX,this.stats.tilesY),vn,1],"Build cluster light lists","cluster"),this.stats.buildCpuMs+=performance.now()-s}async read(){const e=this.stats;if(e.mode!=="clustered")return null;const t=e.bytes-Lr,s=le(this.device,"readback",{label:"Cluster statistics",size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const i=this.device.createCommandEncoder();return i.copyBufferToBuffer(this.buffer,Lr,s,0,t),this.device.queue.submit([i.finish()]),await s.mapAsync(GPUMapMode.READ),Fv(e,new Uint32Array(s.getMappedRange()))}finally{F(s)}}reset(){return this.stats=hn(),this.buffer===this.empty?!1:(F(this.buffer),this.buffer=this.empty,!0)}dispose(){this.reset(),F(this.empty)}}const wf=new WeakMap;function jv(r){const e=new Float32Array(6144),t=Xa(r,64).data,s=new Float64Array(2048);let i=0;for(let n=0;n<2048;n++){const a=n>>6,o=n*4,c=Math.PI/32*(Math.cos(a*Math.PI/32)-Math.cos((a+1)*Math.PI/32));e[n]=Math.max(0,t[o]*.2126+t[o+1]*.7152+t[o+2]*.0722),i+=e[n]*c,s[n]=i}if(!i)return e;for(let n=0;n<2048;n++)e[n]/=i;for(let n=0;n<1024;n++){let a=n,o=0;for(let v=.5;a;v*=.5,a>>=1)o+=v*(a&1);let c=0,l=2047;const f=(o+.5/1024)*i;for(;c<l;){const v=c+l>>1;s[v]<=f?c=v+1:l=v}const u=c>>6,h=Math.cos(u*Math.PI/32),p=Math.cos((u+1)*Math.PI/32),d=h+(p-h)*((n*.754877666+.5)%1),m=((c%64+(n*.569840296+.5)%1)/64-.5)*2*Math.PI,g=Math.sqrt(1-d*d);e.set([g*Math.cos(m),d,g*Math.sin(m),e[c]],2048+4*n)}return e}function Nv(r,e){return`
@group(0) @binding(0) var src:texture_${r?"cube":"2d"}<f32>;
@group(0) @binding(1) var linearSampler:sampler;
@group(0) @binding(2) var<uniform> params:vec4f;
${e?"@group(0) @binding(3) var<storage,read_write> dst:array<vec4f>;":"@group(0) @binding(3) var dst:texture_storage_2d<rgba16float,write>;"}
${r?"":"@group(0) @binding(4) var<storage,read> importance:array<vec4f>;"}
const pi=3.14159265359;
fn uvOf(d:vec3f)->vec2f {
  return vec2f(select(0.,atan2(d.z,d.x),dot(d.xz,d.xz)>1e-12)*(.5/pi)+.5,acos(clamp(d.y,-1.,1.))/pi);
}
fn sampleLight(d:vec3f,lod:f32)->vec3f {
  return textureSampleLevel(src,linearSampler,${r?"d":"uvOf(d)"},lod).rgb;
}
@compute @workgroup_size(8,8)
fn filterEnv(@builtin(global_invocation_id) id:vec3u) {
  let w=u32(params.x);
  if (id.x>=w || id.y>=w/2u) { return; }
  let uv=(vec2f(id.xy)+.5)/vec2f(f32(w),f32(w/2u));
  let t=pi*uv.y;
  let p=2.*pi*(uv.x-.5);
  let n=vec3f(sin(t)*cos(p),cos(t),sin(t)*sin(p));
  let tangent=vec3f(-sin(p),0.,cos(p));
  let bitangent=cross(n,tangent);
  let rough=params.y;
  var color=sampleLight(n,0.);
  if (rough>0.) {
    let diffuse=rough<0. || rough>1.;
    let aa=rough*rough*rough*rough;
    let count=u32(params.z);
    let mis=${r?"false":"rough>=.25 && importance[512].w>0."};
    let sourceSize=vec2f(textureDimensions(src));
    let pixels=sourceSize.x*sourceSize.y*${r?"6.":"1."};
    var sum=vec4f(0);
    for(var i=0u;i<select(count,2u*count,mis);i++) {
      var d:vec3f;
      var q=0.;
      ${r?"":`if(i>=count) {
        let entry=importance[512u+i-count];
        d=entry.xyz;
        q=entry.w;
      } else`} {
        let v=f32(reverseBits(i))*2.3283064365386963e-10;
        let phi=2.*pi*(f32(i)+.5)/f32(count);
        let z=select(2.*(1.-v)/(1.+(aa-1.)*v)-1.,sqrt(1.-v),diffuse);
        if(z<=0.) { continue; }
        d=z*n+sqrt(max(0.,1.-z*z))*(cos(phi)*tangent+sin(phi)*bitangent);
        ${r?"":`if(mis) {
          let xy=uvOf(d);
          let idx=min(31u,u32(xy.y*32.))*64u+(u32(fract(xy.x)*64.)%64u);
          q=importance[idx/4u][idx%4u];
        }`}
      }
      let z=saturate(dot(n,d));
      if(z<=0.) { continue; }
      let denom=(1.-z)*.5+aa*(1.+z)*.5;
      let pdf=select(aa/(4.*pi*denom*denom),z/pi,diffuse);
      let weight=select(z,1.,diffuse)*pdf/(pdf+q);
      let lod=max(0.,.5*log2(pixels/(4.*pi*f32(count)*(pdf+q))));
      sum+=weight*vec4f(sampleLight(d,lod),1.);
    }
    color=sum.rgb/max(sum.w,1e-8);
  }
  ${e?"dst[u32(params.w)+id.y*w+id.x]=vec4f(color,1.);":"textureStore(dst,id.xy,vec4f(color,1.));"}
}
`}function kh(r,e,t,s,i){const n=ep(e),a=n.length===6,o=i!==void 0,c=String(a)+"/"+o;let l=wf.get(r);l||wf.set(r,l=new Map);let f=l.get(c);if(!f){const g=r.createShaderModule({label:"GGX environment",code:Nv(a,o)});f=r.createComputePipeline({layout:"auto",compute:{module:g,entryPoint:"filterEnv"}}),l.set(c,f)}const u=a?n[0]:Xa(n[0],t.width),{width:h,height:p}=u;if(h>r.limits.maxTextureDimension2D)throw RangeError("Environment source exceeds device limits");const d=[];let m=0;try{const g=Math.floor(Math.log2(h))+Number(a),v=_e(r,"textures",{size:[h,p,n.length],format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST,mipLevelCount:g});d.push(v);for(let M=0;M<n.length;M++){const k=a?Ur(n[M],"hdr",!0,!1):null;let E=u;for(let z=0;z<g;z++){!a&&z>0&&(E=Xa(E,h>>z));const R=k?.[z]??Ur(E,"hdr",!1)[0];r.queue.writeTexture({texture:v,mipLevel:z,origin:[0,0,M]},R.data,{bytesPerRow:R.width*8},[R.width,R.height]),m+=R.data.byteLength}}const y=[{binding:0,resource:v.createView({dimension:a?"cube":"2d"})},{binding:1,resource:r.createSampler({addressModeU:"repeat",minFilter:"linear",magFilter:"linear",mipmapFilter:"linear"})}];if(!a){const M=jv(u),k=le(r,"textures",{size:M.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});d.push(k),r.queue.writeBuffer(k,0,M),y.push({binding:4,resource:{buffer:k}}),m+=M.byteLength}const w=r.limits.minUniformBufferOffsetAlignment,x=new Float32Array(w*t.levels.length/4),b=le(r,"textures",{size:x.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});d.push(b);const S=r.createCommandEncoder();for(const[M,k]of t.levels.entries()){const E=k.diffuse?1024:k.width>=512?64:k.width>=128?128:512;x.set([k.width,k.diffuse?2:k.roughness,E,(i??0)+k.offset],M*w/4);const z=o?{buffer:s}:s.createView({baseMipLevel:M,mipLevelCount:1}),R=r.createBindGroup({layout:f.getBindGroupLayout(0),entries:[...y,{binding:2,resource:{buffer:b,offset:M*w,size:16}},{binding:3,resource:z}]}),B=S.beginComputePass();B.setPipeline(f),B.setBindGroup(0,R),B.dispatchWorkgroups(Math.ceil(k.width/8),Math.ceil(k.height/8)),B.end()}return r.queue.writeBuffer(b,0,x),r.queue.submit([S.finish()]),m+x.byteLength}finally{for(const g of d)F(g)}}class bf{constructor(e){this.device=e}device;source=null;key="";header;get hasReflections(){return!!this.header}allocation;get buffer(){return this.allocation}uploaded=0;prepare(e,t=[],s){this.uploaded=0;const i=e?.byteLength??16,{maxStorageBufferBindingSize:n,maxBufferSize:a}=this.device.limits,o=Math.min(n,a);if(i>o)throw new RangeError("LightProbeGrid 超出设备存储缓冲区上限");const c=t.length?fh(t,i/16,o,s):null,l=c?.size??i,f=c?.key??"";if(this.source===e&&this.key===f&&this.allocation?.size===l&&this.allocation)return c&&!c.header.every((g,v)=>this.header?.[v]===g)&&(this.device.queue.writeBuffer(this.allocation,i,c.header),this.uploaded=c.header.byteLength,this.header=c.header),this.allocation;const h=c&&[...c.maps.values()].some(g=>g.plan.width>128),p=h?i+c.header.byteLength:l,d=c?new Float32Array(p/4):e?.pack();c&&d&&(e&&d.set(e.pack()),c.pack(d,!!h));const m=!h&&this.allocation?.size===l?this.allocation:le(this.device,"probes",{label:"Light probes",size:l,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});try{if(d&&(this.device.queue.writeBuffer(m,0,d.buffer,0,p),this.uploaded=p),h)for(const{map:g,offset:v,plan:y}of c.maps.values())y.width>128?this.uploaded+=kh(this.device,g,y,m,v):(this.device.queue.writeBuffer(m,v*16,c.pixels(g)),this.uploaded+=y.bytes)}catch(g){throw m!==this.allocation&&F(m),g}return m!==this.allocation&&F(this.allocation),this.allocation=m,this.source=e,this.key=f,this.header=c?.header,this.allocation}dispose(){F(this.allocation),this.allocation=void 0,this.source=null,this.key="",this.header=void 0}}function Vv(r,e,t,s,i){const{zenithColor:n,horizonColor:a,groundColor:o,sunColor:c,sunDirection:l}=r,f=Math.hypot(l.x,l.y,l.z),u=r.sunAngularRadius;if(!(f>0&&Number.isFinite(f)&&Math.fround(u)>0&&u<=Math.PI/2))throw new RangeError("Invalid sky sun direction or angular radius");s.copy(t.matrixWorld).elements.fill(0,12,15),i.set(s.multiply(t.projectionMatrixInverse).elements),i.set([n.r,n.g,n.b,e,a.r,a.g,a.b,0,o.r,o.g,o.b,0,c.r,c.g,c.b,r.sunIntensity,l.x/f,l.y/f,l.z/f,2*Math.sin(u/2)],16);for(let h=16;h<36;h++)if(!Number.isFinite(i[h])||h<32&&i[h]<0)throw new RangeError("Invalid sky color or intensity");return i}function xf(r,e=!1){const t=e?["vec2f(0)"]:[],s=(r-t.length)/2;for(let i=0;i<s;i++){const n=(i+.5)*Math.PI*(Math.sqrt(5)-1),a=(i+.5)/s,o=e?a:Math.sqrt(a),c="vec2f("+(o*Math.cos(n)).toFixed(7)+","+(o*Math.sin(n)).toFixed(7)+")";t.push(c,"-"+c)}return t}const Mf=tp.flatMap(r=>[...xf(r.blockerSamples,!0),...xf(r.filterSamples)]),qv=`
const pcssDisk = array<vec2f,${Mf.length}>(${Mf.join(",")});

fn directionalPCSS(layer: u32, uv: vec2f, z: f32, slope: vec2f) -> f32 {
  let s = shadows[layer];
  let last = vec2f(s.sizes.x - 1.);
  let searchRadius = min(s.pcss.y, z*s.pcss.x);
  let searchCount = u32(s.taps.x);
  let filterCount = u32(s.taps.y);
  let start = u32(s.taps.w);
  var distanceSum = 0.;
  var blockers = 0u;
  for (var i=0u; i<searchCount; i++) {
    let texel = clamp(floor(uv + pcssDisk[start+i]*searchRadius), vec2f(0), last);
    let depth = shadowRead(layer,vec2i(texel));
    shadowTaps.x += 1.;
    let separation = z + dot(texel + 0.5 - uv,slope) - depth;
    if (depth < 1. && separation > s.split.z) {
      distanceSum += separation;
      blockers++;
    }
  }
  if (blockers == 0u) { return 1.; }
  // Bias only affects visibility, not the geometric penumbra width.
  let radius = min(s.pcss.y, (distanceSum/f32(blockers))*s.pcss.x);
  shadowRadius = max(shadowRadius,radius);
  var visible = 0.;
  for (var i=0u; i<filterCount; i++) {
    let texel = clamp(floor(uv + pcssDisk[start+searchCount+i]*radius), vec2f(0), last);
    let depth = shadowRead(layer,vec2i(texel));
    shadowTaps.y += 1.;
    let reference = z + dot(texel + 0.5 - uv,slope) - s.split.z;
    visible += select(0.,1.,depth >= reference || depth == 1.);
  }
  return visible / f32(filterCount);
}
`,Wv=`
var<private> shadowPixel: vec3f;

fn contactDepth(z: f32, proj: vec4f) -> f32 {
  return (proj.y - z*proj.w) / (proj.x - z*proj.z);
}

fn edgeConfidence(uv: vec2f) -> f32 {
  let edge = min(uv,1.-uv);
  return smoothstep(0.,0.08,min(edge.x,edge.y));
}

fn screenContact(config: vec2f, steps: f32, p: vec3f, towardLight: vec3f, n: vec3f) -> f32 {
  let index = i32(config.y);
  let view = shadows[index];
  let stepSize = config.x / steps;
  // Start at the rasterized pixel center, avoiding a second XY projection
  // whose rounding can choose opposite texels in forward and deferred views.
  let w = (view.matrix * vec4f(p,1)).w;
  let delta = view.matrix * vec4f(towardLight * stepSize,0);
  let pixelDelta = (delta.xy * vec2f(0.5,-0.5) + 0.5 * delta.w) * view.sizes.xy;
  let start = shadowPixel.xy / view.sizes.xy;
  let confidence = edgeConfidence(start);
  if (confidence <= 0. || dot(n,towardLight) <= 0.) { return 1.; }
  let towardEye = dot(towardLight,u.viewDir.xyz);
  let axial = abs(towardEye);
  let thickness = stepSize * (1.3*axial + 0.04);
  let epsilon = max(stepSize*0.01,abs(contactDepth(shadowPixel.z,view.split))*0.000002);
  var refinements = 0u;
  for (var i=1u; i+refinements<=u32(steps); i++) {
    let h = vec4f(shadowPixel.xy,shadowPixel.z,1.)*w + f32(i)*vec4f(pixelDelta,delta.zw);
    if (h.w <= 0. || h.z < 0. || h.z >= h.w) { break; }
    let pos = h.xy/h.w;
    if (any(pos < vec2f(0.)) || any(pos >= view.sizes.xy)) { break; }
    let pixel = vec2i(pos);
    let z = shadowRead(u32(index),pixel);
    shadowTaps.z += 1.;
    if (z >= 1.) { continue; }
    let behind = contactDepth(h.z/h.w,view.split) - contactDepth(z,view.split);
    if (behind > epsilon && behind <= thickness) {
      // The depth belongs to the texel center, not the continuous ray.
      // Reject hits on or below the receiver plane, notably at grazing angles.
      let ndc = (vec2f(pixel)+0.5)/view.sizes.xy*vec2f(2,-2)+vec2f(-1,1);
      let hit = view.clipToRelative * vec4f(ndc,z,1);
      if (dot(hit.xyz/hit.w - (p-u.eye.xyz),n) <= epsilon) { continue; }
      let falloff = 1.-smoothstep(0.8,1.,f32(i)/steps);
      // A coarse ray can jump over whole texels. Spend a remaining tap
      // confirming the projected intersection at the candidate's depth.
      // A missing texel here often means we just crossed a hole in a leaf.
      let previous = (h.xy-pixelDelta)/max(h.w-delta.w,1e-8);
      let stride = abs(pos-previous);
      if (max(stride.x,stride.y)>1. && axial>0.0001 && i+refinements<u32(steps)) {
        let dt = behind/(stepSize*towardEye);
        let predicted = h+dt*vec4f(pixelDelta,delta.zw);
        if (predicted.w<=0. || f32(i)+dt<0. || f32(i)+dt>steps) { continue; }
        let at = predicted.xy/predicted.w;
        if (any(at<vec2f(0.)) || any(at>=view.sizes.xy)) { continue; }
        let neighbor = vec2i(at);
        if (any(neighbor!=pixel)) {
          let depth = shadowRead(u32(index),neighbor);
          shadowTaps.z += 1.;
          refinements++;
          if (depth>=1. || abs(contactDepth(z,view.split)-contactDepth(depth,view.split))>thickness) { continue; }
          let center = (vec2f(neighbor)+0.5)/view.sizes.xy*vec2f(2,-2)+vec2f(-1,1);
          let point = view.clipToRelative * vec4f(center,depth,1);
          if (dot(point.xyz/point.w-(p-u.eye.xyz),n)<=epsilon) { continue; }
        }
      }
      return 1.-min(confidence,edgeConfidence(pos/view.sizes.xy))*falloff;
    }
  }
  return 1.;
}
`,Sf=`
// Per-fragment counters include both cascades in the blend interval.
var<private> shadowTaps: vec3f;
var<private> shadowRadius: f32;
`,$v=`
  let coord = base/vec2f(textureDimensions(shadowAtlas));
  let a = textureGather(shadowAtlas,nearestDepth,coord,i32(layer));
  let b = textureGather(shadowAtlas,nearestDepth,coord,i32(layer),vec2i(1,0));
  let c = textureGather(shadowAtlas,nearestDepth,coord,i32(layer),vec2i(0,1));
  let d = textureGather(shadowAtlas,nearestDepth,coord,i32(layer),vec2i(1,1));
  let z = v.z - s.split.z;
  let refX = (vec3f(c0.x,c1.x,c2.x)-uv.x)*slope.x;
  let refY = (vec3f(c0.y,c1.y,c2.y)-uv.y)*slope.y;
  let top = select(vec3f(0),vec3f(1),z+(refX+refY.x)<=vec3f(a.wz,b.z));
  let mid = select(vec3f(0),vec3f(1),z+(refX+refY.y)<=vec3f(a.xy,b.y));
  let bottom = select(vec3f(0),vec3f(1),z+(refX+refY.z)<=vec3f(c.xy,d.y));
  let rowsPCF = vec3f(top.y,mid.y,bottom.y) + mix(vec3f(top.x,mid.x,bottom.x),vec3f(top.z,mid.z,bottom.z),phase.x);
`,_v=r=>`${Array.from({length:9},(e,t)=>`let center${t} = vec2f(c${t%3}.x,c${Math.floor(t/3)}.y);
  let ref${t} = v.z - s.split.z + dot(center${t}-uv,slope);
  let t${t} = ${r?`shadowCompare(layer,center${t},ref${t})`:`textureSampleCompareLevel(shadowAtlas,compareDepth,center${t}/vec2f(textureDimensions(shadowAtlas)),i32(layer),ref${t})`};`).join(`
  `)}
  let rowsPCF = vec3f(t1,t4,t7) + mix(vec3f(t0,t3,t6),vec3f(t2,t5,t8),phase.x);`;function Hv(r,e){return`
  let lo = vec2f(0.5);
  let hi = vec2f(s.sizes.x-0.5);
  let base = floor(uv);
  let phase = uv-base;
  let c0 = clamp(base-0.5,lo,hi);
  let c1 = clamp(base+0.5,lo,hi);
  let c2 = clamp(base+1.5,lo,hi);
  ${r?$v:_v(e)}
  shadowTaps.y += 9.;
  return (rowsPCF.y + mix(rowsPCF.x,rowsPCF.z,phase.y))*0.25;
`}const kf=`
  let center = clamp(floor(uv)+0.5,vec2f(0.5),vec2f(s.sizes.x-0.5));
  let reference = v.z - s.split.z + dot(center-uv,slope);
  shadowTaps.y += 1.;
  return shadowCompare(layer,center,reference);
`;function zh(r,e="full"){if(e==="environment"||e==="sun"||e==="points")return Sf;const t=e==="full",s=e==="pcfSingle"||e==="hardSingle",i=e==="hard"||e==="hardSingle";return`
${Rh(r,t||i)}
${s?"@group("+r+") @binding(3) var<uniform> sunShadow: Shadow;":""}
${e==="pcfSingle"?"@group("+r+") @binding(4) var nearestDepth: sampler;":""}
${Sf}
${t?Wv+qv:""}

fn sampleShadow(layer: u32, p: vec3f, n: vec3f) -> f32 {
  let s = ${s?"sunShadow":"shadows[layer]"};
  // Only directional lights call sampleShadow. ShadowViews fixes the last
  // row to (0,0,0,1), including for cascades. Local lamps still divide by w.
  let v = (s.matrix * vec4f(p + s.split.w*n,1)).xyz;
  if (any(abs(v.xy)>vec2f(1.00001)) || v.z<0. || v.z>1.) { return 1.; }
  let uv = (vec2f(0.5,-0.5)*v.xy+0.5)*s.sizes.x;
  // Orthographic receiver-plane depth at each texel center. Comparing every
  // tap to the center depth causes a lit tilted plane to shadow itself.
  let rows = transpose(s.matrix);
  let normalZ = dot(normalize(rows[2].xyz),n);
  let localN = vec2f(dot(normalize(rows[0].xyz),n),-dot(normalize(rows[1].xyz),n));
  let valid = abs(normalZ) > 0.0001;
  let scale = s.sizes.w*length(rows[2].xyz);
  let slope = -localN * (select(0.,scale,valid)/select(1.,normalZ,valid));
  ${t?"if (s.pcss.x > 0.) { return directionalPCSS(layer,uv,v.z,slope); }":""}
  ${t?`if (s.sizes.z == 0.) { ${kf} }`:""}
  ${i?kf:Hv(s,t)}
}

${t?`${Bh}
// Invert the perspective x/y rows to obtain a ray with unit axial depth.
fn localRay(m: mat4x4f, uv: vec2f, size: f32) -> vec3f {
  let rows = transpose(m);
  let xy = (uv / size - 0.5) * vec2f(2,-2);
  let x = rows[0].xyz;
  let y = rows[1].xyz;
  return rows[3].xyz + x*(xy.x/dot(x,x)) + y*(xy.y/dot(y,y));
}

// A neighboring tap can land beyond the edge of the receiver. At grazing
// incidence the extrapolated receiver plane may run far behind the corner,
// turning the adjoining floor into a false blocker. Cap the comparison at
// the plane through the receiver perpendicular to its light ray. Both
// intersections use the actual tap ray, including across cube faces.
fn boundedReceiverDepth(ray:vec3f,delta:vec3f,planeDepth:f32)->f32 {
  let along=dot(ray,delta);
  if(along<=0.) { return planeDepth; }
  return min(planeDepth,dot(delta,delta)/along);
}

// A depth texel may straddle two adjoining planes. Estimate the sampled
// plane's depth at the receiver's unsnapped coordinate, using a one-sided
// derivative away from it. Two matching intervals are required: a depth
// discontinuity at a thin caster must not be treated as a plane slope.
fn cornerSlope(layer:u32,pixel:vec2i,step:vec2i,depth:f32,size:i32)->f32 {
  let far=pixel+2*step;
  if(any(far<vec2i(0)) || any(far>=vec2i(size))) { return 0.; }
  let mid=shadowRead(layer,pixel+step);
  let slope=depth-mid;
  if(slope<=0.) { return 0.; }
  let next=mid-shadowRead(layer,far);
  return select(0.,slope,abs(next-slope)<=max(1e-6,slope*.01));
}

fn adjacentPlane(layer:u32,center:vec2f,uv:vec2f,depth:f32,z:f32)->bool {
  let s=shadows[layer];
  let gap=z-depth-s.split.z;
  if(gap<=0.) { return true; }
  // Perspective depth is k - k*near/d. Keep real foreground silhouettes:
  // a caster closer than half the receiver depth is not a contact candidate.
  let rows=transpose(s.matrix);
  let k=dot(rows[2].xyz,rows[3].xyz);
  if(gap>k-z) { return false; }
  let offset=uv-center;
  let step=select(vec2i(1),vec2i(-1),offset>vec2f(0.));
  let pixel=vec2i(center);
  let dx=cornerSlope(layer,pixel,vec2i(step.x,0),depth,i32(s.sizes.x));
  let dy=cornerSlope(layer,pixel,vec2i(0,step.y),depth,i32(s.sizes.x));
  return dot(abs(offset),vec2f(dx,dy))>=gap;
}

// Reproject taps across cube faces before comparing receiver-plane depths.
// Perspective separation is proportional to the difference of reciprocal depths.
fn localSeparation(first:u32,face:u32,cube:bool,origin:vec3f,receiver:vec3f,n:vec3f,
                   uv:vec2f,basis:mat3x3f,offset:vec2f,centerDepth:f32,search:bool)->f32 {
  var layer=first+face;
  let size=shadows[layer].sizes.x;
  var center=floor(uv+offset)+.5;
  if(cube) {
    // A disk in the direction's tangent plane stays continuous at face boundaries.
    let d=basis*vec3f(offset*(2./size),1.);
    layer=first+cubeFace(d);
    let clip=shadows[layer].matrix*vec4f(d,0);
    center=floor((vec2f(.5,-.5)*clip.xy/clip.w+.5)*size)+.5;
  }
  if(!cube && (any(center<vec2f(0)) || any(center>=vec2f(size)))) { return 0.; }
  center=clamp(center,vec2f(.5),vec2f(size-.5));
  let m=shadows[layer].matrix;
  let ray=localRay(m,center,size);
  let denom=dot(ray,n);
  let plane=dot(receiver-origin,n);
  if(abs(denom)<1e-6 || plane*denom<=0.) { return 0.; }
  let t=boundedReceiverDepth(ray,receiver-origin,plane/denom);
  let projected=m*vec4f(origin+ray*t,1);
  let depth=shadowRead(layer,vec2i(center));
  if(depth>=1.) { return 0.; }
  let separation=projected.z/projected.w-depth;
  // Test bias in map depth. Convert reciprocal axial distance to reciprocal
  // radial distance for a point source using this tap's non-unit cube ray.
  if(separation<=shadows[layer].split.z) { return 0.; }
  let delta=select(separation,separation/length(ray),cube);
  // Refine the blocker estimate only. The filter disk must still measure
  // visibility at its own taps to preserve partial coverage at a shadow edge.
  if(search && layer==first+face) {
    let reach=delta*shadows[layer].pcss.x;
    if(dot(offset,offset)>2.*reach*reach || adjacentPlane(layer,center,uv,depth,centerDepth)) { return 0.; }
  }
  return delta;
}

fn localPCSS(first:u32,face:u32,cube:bool,origin:vec3f,receiver:vec3f,n:vec3f,uv:vec2f,z:f32)->f32 {
  let s=shadows[first+face];
  let start=u32(s.taps.w);
  let searchCount=u32(s.taps.x);
  let count=u32(s.taps.y);
  let search=min(s.pcss.y,z*s.pcss.x);
  var basis:mat3x3f;
  if(cube) {
    let d=normalize(receiver-origin);
    let axis=select(vec3f(0,1,0),vec3f(1,0,0),abs(d.y)>.999);
    let x=normalize(cross(d,axis));
    basis=mat3x3f(x,cross(x,d),d);
  }
  var blockerWeight=0.;
  var separation=0.;
  for(var i=0u;i<searchCount;i++) {
    let tap=pcssDisk[start+i]*search;
    let delta=localSeparation(first,face,cube,origin,receiver,n,uv,basis,tap,z,true);
    if(delta>0.) {
      // Reject distant taps on the adjoining surface. Taper at the edge of
      // the projected disk so sparse search samples do not clip soft edges.
      let reach=delta*s.pcss.x;
      let weight=1.-smoothstep(1.,2.,dot(tap,tap)/max(reach*reach,1e-12));
      blockerWeight+=weight;
      separation+=delta*weight;
    }
  }
  shadowTaps.x+=f32(searchCount);
  if(blockerWeight==0.) { return 1.; }
  let radius=min(s.pcss.y,(separation/max(1.,blockerWeight))*s.pcss.x);
  shadowRadius=max(shadowRadius,radius);
  var visible=0.;
  for(var i=0u;i<count;i++) {
    let tap=pcssDisk[start+searchCount+i]*radius;
    let delta=localSeparation(first,face,cube,origin,receiver,n,uv,basis,tap,z,false);
    visible+=select(0.,1.,delta<=0.);
  }
  shadowTaps.y+=f32(count);
  return visible/f32(count);
}

fn localShadow(first: u32, face: u32, cube: bool, origin: vec3f, p: vec3f, n: vec3f) -> f32 {
  let s = shadows[first+face];
  let receiver = p + s.split.w*n;
  let q = s.matrix * vec4f(receiver,1);
  if (q.w <= 0.) { return 1.; }
  let v = q.xyz/q.w;
  if (any(abs(v.xy)>vec2f(1.00001)) || v.z<0. || v.z>1.) { return 1.; }
  let size = s.sizes.x;
  let uv = (vec2f(0.5,-0.5)*v.xy+0.5)*size;
  if(s.pcss.x>0.) { return localPCSS(first,face,cube,origin,receiver,n,uv,v.z); }
  let r = i32(s.sizes.z);
  let plane = dot(receiver-origin,n);
  var total = 0.;
  for (var y = -r; y<=r; y++) {
    for (var x = -r; x<=r; x++) {
      var center = floor(uv)+vec2f(f32(x),f32(y))+0.5;
      var layer = first+face;
      if (cube && (any(center<vec2f(0)) || any(center>=vec2f(size)))) {
        // Continue the PCF kernel on the adjacent face, including cube corners.
        let d = localRay(s.matrix,center,size);
        layer = first + cubeFace(d);
        let clip = shadows[layer].matrix * vec4f(d,0);
        center = floor((vec2f(0.5,-0.5)*clip.xy/clip.w+0.5)*size)+0.5;
      }
      center = clamp(center,vec2f(0.5),vec2f(size-0.5));
      let m = shadows[layer].matrix;
      let ray = localRay(m,center,size);
      let denom = dot(ray,n);
      var reference = v.z;
      if (abs(denom)>0.000001 && plane*denom>0.) {
        var t=plane/denom;
        if (x!=0 || y!=0) { t=boundedReceiverDepth(ray,receiver-origin,t); }
        let point = m * vec4f(origin + ray*t,1);
        reference = point.z/point.w;
      }
      let depth=shadowRead(layer,vec2i(center));
      let visible=reference-s.split.z<=depth ||
        (layer==first+face && adjacentPlane(layer,center,uv,depth,v.z));
      total+=select(0.,1.,visible);
      shadowTaps.y += 1.;
    }
  }
  return total/f32((2*r+1)*(2*r+1));
}

`:""}
// x: visibility, y: cascade or cube face
fn getShadow(lamp: Light, p: vec3f, n: vec3f, receive: bool) -> vec2f {
  let first = u32(lamp.cone.z);
  let count = u32(lamp.cone.w);
  if (count == 0u || !receive) { return vec2f(1,0); }
  ${t?`if(lamp.origin.w==4.) {
    let shape=lights[u32(lamp.axis.w)];
    let cells=u32(shape.energy.w);
    var sum=vec2f(0);
    for(var k=0u;k<count;k++) {
      let uv=panelSample(k,cells,shape.axis.zw);
      let source=lamp.origin.xyz+shape.origin.xyz*uv.x+shape.energy.xyz*uv.y;
      let delta=source-p;
      let d2=max(1e-12,dot(delta,delta));
      let range=shape.axis.x;
      let falloff=select(1.,saturate(1.-(d2/max(range,1e-12))*(d2/max(range,1e-12))),range>0.);
      let weight=uv.z*falloff*max(dot(n,delta),0.)/(d2*d2);
      let visibility=localShadow(first+k,0u,false,source,p,n);
      sum+=vec2f(visibility*weight,weight);
    }
    return vec2f(select(1.,sum.x/max(1e-30,sum.y),sum.y>0.),0.);
  }`:""}
  ${s?`let depth = dot(u.eye.xyz-p,u.viewDir.xyz);
  let bounds = sunShadow.split;
  if (depth>bounds.x) { return vec2f(1,0); }
  var value = sampleShadow(0u,p,n);
  if (depth>bounds.y) { value = mix(value,1.,smoothstep(bounds.y,bounds.x,depth)); }
  return vec2f(value,0.);`:`if (lamp.origin.w == 0.) {
    let depth = dot(u.eye.xyz-p,u.viewDir.xyz);
    for (var i = 0u; i<count; i++) {
      let index = first+i;
      let bounds = shadows[index].split;
      if (depth <= bounds.x) {
        var value = sampleShadow(index,p,n);
        if (depth > bounds.y) {
          var next = 1.;
          if (i+1u<count) { next = sampleShadow(index+1u,p,n); }
          value = mix(value,next,smoothstep(bounds.y,bounds.x,depth));
        }
        ${t?`let contact = shadows[index].pcss.zw;
        if (contact.x > 0.) {
          var proximity = screenContact(contact,shadows[index].taps.z,p,-lamp.axis.xyz,n);
          if (i+1u == count && depth > bounds.y) {
            proximity = mix(proximity,1.,smoothstep(bounds.y,bounds.x,depth));
          }
          value = min(value,proximity);
        }`:""}
        return vec2f(value,f32(i));
      }
    }
    return vec2f(1,0);
  }
  ${t?`let cube = lamp.origin.w == 1.;
  let delta = p-lamp.origin.xyz;
  if (length(delta) > shadows[first].split.x) { return vec2f(1,0); }
  if (!cube && dot(unit(delta),lamp.axis.xyz)<lamp.cone.x) { return vec2f(1,0); }
  let face = select(0u,cubeFace(delta+shadows[first].split.w*n),cube);
  var visibility=localShadow(first,face,cube,lamp.origin.xyz,p,n);
  let contact=shadows[first].pcss.zw;
  if(contact.x>0. && length(delta)>0.) {
    let config=vec2f(min(contact.x,length(delta)),contact.y);
    visibility=min(visibility,screenContact(config,shadows[first].taps.z,p,-unit(delta),n));
  }
  return vec2f(visibility,f32(face));`:"return vec2f(1,0);"}`}
}
`}const Eh=new WeakSet;function pc(r,e){return Eh.has(e)?r.replace(/\/\/ shadow-group-(\d+)/,(t,s)=>`
@group(${s}) @binding(5) var smallShadowAtlas:texture_depth_2d_array;
@group(${s}) @binding(6) var contactAtlas:texture_depth_2d_array;`).replace("// grouped-compare",`
  let address=shadows[layer].padding[0].xy;
  slot=i32(address.y);
  if(address.x==1.) {
    return textureSampleCompareLevel(smallShadowAtlas,compareDepth,center/vec2f(textureDimensions(smallShadowAtlas)),slot,threshold);
  }`).replace("// grouped-read",`
  let address=shadows[layer].padding[0].xy;
  slot=i32(address.y);
  if(address.x==1.) { return textureLoad(smallShadowAtlas,pixel,slot,0); }
  if(address.x==2.) { return textureLoad(contactAtlas,pixel,0,0); }`):r}function Rh(r,e=!0){return`struct Shadow {
  matrix: mat4x4f, split: vec4f, sizes: vec4f, pcss: vec4f,
  clipToRelative: mat4x4f, taps: vec4f, padding: array<vec4f,4>
}
@group(${r}) @binding(0) var shadowAtlas: texture_depth_2d_array;
@group(${r}) @binding(1) var compareDepth: sampler_comparison;
@group(${r}) @binding(2) var<storage,read> shadows: array<Shadow>;
${e?`// shadow-group-${r}
fn shadowCompare(layer:u32,center:vec2f,threshold:f32)->f32 {
  var slot=i32(layer);
  // grouped-compare
  return textureSampleCompareLevel(shadowAtlas,compareDepth,center/vec2f(textureDimensions(shadowAtlas)),slot,threshold);
}
fn shadowRead(layer:u32,pixel:vec2i)->f32 {
  var slot=i32(layer);
  // grouped-read
  return textureLoad(shadowAtlas,pixel,slot,0);
}
`:""}
`}const Bh=`fn cubeFace(d: vec3f) -> u32 {
  let a = abs(d);
  let axis = select(select(2u,1u,a.y>=a.z),0u,a.x>=max(a.y,a.z));
  return 2u*axis + select(0u,1u,d[axis]<0.);
}

`,bo=`
// rows[0] holds upper bounds and an opt-in flag. Remaining rows are
// the world-to-clip transform, dimensions and integrated voxel columns.
struct FogData { colorMode: vec4f, params: vec4f, lower: vec4f, rows: array<vec4f> }

// Clip a finite segment, never an infinite ray. Parallel axes on the
// boundary belong to the medium and must not produce a zero over zero.
fn fogInterval(start: vec3f, ray: vec3f) -> vec2f {
  var enter = 0.;
  var exit = 1.;
  for (var i=0u; i<3u; i++) {
    let lo = fogData.lower[i] - start[i];
    let hi = fogData.rows[0][i] - start[i];
    if (ray[i] == 0.) {
      if (lo > 0. || hi < 0.) { return vec2f(0.); }
    } else {
      let a = lo / ray[i];
      let b = hi / ray[i];
      enter = max(enter,min(a,b));
      exit = min(exit,max(a,b));
      if (exit <= enter) { return vec2f(0.); }
    }
  }
  return vec2f(enter,exit);
}

fn heightTransmittance(d: f32, startY: f32, endY: f32) -> f32 {
  let density = fogData.params.x;
  let height = fogData.params.y;
  let falloff = fogData.params.z;
  if (falloff == 0.) { return exp(-density * d); }
  // The mean density is the denser endpoint times (1 - exp(-span))/span.
  // Use the horizontal limit for short segments and log space for steep ones.
  let dy = abs(endY - startY);
  var logDepth = log(density) + log(d) - falloff * (min(startY, endY) - height);
  if (dy > 20. / falloff) {
    logDepth -= log(dy) + log(falloff);
  } else {
    let span = falloff * dy;
    if (span < 0.01) {
      logDepth += span * (-0.5 + span / 24.);
    } else {
      logDepth += log((1. - exp(-span)) / span);
    }
  }
  return exp(-exp(clamp(logDepth, -20., 5.)));
}

// Medium samples have no surface normal. Use one shadow comparison per
// cascade, without surface slope bias, PCSS filtering or contact shadows.
fn fogShadow(layer: u32, p: vec3f) -> f32 {
  let s = shadows[layer];
  let q = s.matrix * vec4f(p,1.);
  if (q.w <= 0.) { return 1.; }
  let v = q.xyz / q.w;
  if (any(abs(v.xy) > vec2f(1.)) || v.z < 0. || v.z > 1.) { return 1.; }
  let uv = (vec2f(0.5,-0.5)*v.xy+0.5)*s.sizes.x;
  let center = clamp(floor(uv)+0.5,vec2f(0.5),vec2f(s.sizes.x-0.5));
  return shadowCompare(layer,center,v.z-s.split.z);
}

fn fogVisibility(first: u32, end: u32, p: vec3f, depth: f32) -> f32 {
  for (var i=first; i<end; i++) {
    let split = shadows[i].split.xy;
    if (depth > split.x) { continue; }
    let visibility = fogShadow(i,p);
    if (depth <= split.y) { return visibility; }
    var next = 1.;
    if (i+1u < end) { next = fogShadow(i+1u,p); }
    return mix(visibility,next,smoothstep(split.y,split.x,depth));
  }
  return 1.;
}

fn fogSun(start: vec3f, ray: vec3f, d: f32, transmission: f32, depthOffset: f32) -> vec3f {
  // Directional lights are global even when local cluster lists overflow.
  let clustered = clusters.grid.x != 0u;
  var count = u32(u.flags.y);
  if (clustered) { count = clusters.entries[0]; }
  for (var i=0u; i<count; i++) {
    var index = i;
    if (clustered) { index = clusters.entries[1u+i]; }
    let lamp = lights[index];
    if (lamp.origin.w != 0.) { continue; }
    var weight = 1. - transmission;
    let first = u32(lamp.cone.z);
    let end = first + u32(lamp.cone.w);
    if (end > first) {
      // Integrate only the shadowed deficit. The tail beyond the last
      // cascade and the unoccluded reference are both analytic.
      let depth = max(0.,-dot(ray,u.viewDir.xyz));
      let fraction = saturate((shadows[end-1u].split.x-depthOffset) / max(depth,1e-8));
      var previous = 1.;
      for (var j=0u; j<16u; j++) {
        if (fraction == 0.) { break; }
        let t = fraction * (f32(j)+1.) / 16.;
        let mid = fraction * (f32(j)+0.5) / 16.;
        let current = heightTransmittance(d*t,start.y,start.y+ray.y*t);
        let visible = fogVisibility(first,end,start+ray*mid,depthOffset+depth*mid);
        weight -= (previous-current)*(1.-visible);
        previous = current;
      }
    }
    return lamp.energy.rgb * cloudSun(lamp,start+ray*.5)*panelTransmission(lamp,start+ray*.5) * (fogData.params.w * max(weight,0.) / (4.*PI));
  }
  return vec3f(0.);
}

fn fogIncident(lamp: Light, p: vec3f) -> f32 {
  let delta = p - lamp.origin.xyz;
  let d2 = dot(delta,delta);
  // A 0.1 world-unit core regularizes rays passing through the emitter.
  var weight = 1. / max(d2,0.01);
  if (lamp.energy.w > 0.) {
    let ratio = d2 / (lamp.energy.w * lamp.energy.w);
    weight *= max(1. - ratio*ratio, 0.);
  }
  if (lamp.origin.w == 2.) { weight *= spotIntensity(lamp,unit(delta)); }
  if (weight == 0.) { return 0.; }
  let dist = sqrt(d2);
  let first = u32(lamp.cone.z);
  if (lamp.cone.w > 0. && dist <= shadows[first].split.x) {
    let face = select(0u,cubeFace(delta),lamp.origin.w == 1.);
    weight *= fogShadow(first+face,p);
  }
  if (dist > 0.) {
    // Geometric falloff still uses the full source distance. Only extinction
    // is shortened when the emitter is outside the volume.
    if (fogData.lower.w > 0.) {
      let hit = fogInterval(lamp.origin.xyz,delta);
      if (hit.y > hit.x) {
        weight *= heightTransmittance(dist*(hit.y-hit.x),lamp.origin.y+hit.x*delta.y,lamp.origin.y+hit.y*delta.y);
      }
    } else {
      weight *= heightTransmittance(dist,lamp.origin.y,p.y);
    }
  }
  return weight;
}

`;function Ph(r){return`
${r?bo:bo.replace("rows: array<vec4f>","rows: array<vec4f,1>")}
@group(0) @binding(14) var<${r?"storage,read":"uniform"}> fogData: FogData;
${r?`

fn volumeColumn(xy:vec2u,z:u32,stride:u32,slices:u32) -> vec4f {
  if (z==0u) { return vec4f(0,0,0,1); }
  return fogData.rows[6u+(xy.x+xy.y*stride)*slices+z-1u];
}
fn volumeLayer(xy:vec2f,z:u32,size:vec3u) -> vec4f {
  let p=vec2u(xy);
  let q=min(p+1u,size.xy-1u);
  let f=fract(xy);
  return mix(mix(volumeColumn(p,z,size.x,size.z),volumeColumn(vec2u(q.x,p.y),z,size.x,size.z),f.x),
             mix(volumeColumn(vec2u(p.x,q.y),z,size.x,size.z),volumeColumn(q,z,size.x,size.z),f.x),f.y);
}
fn volumeSample(pos:vec3f,depth:f32) -> vec4f {
  let dim=fogData.rows[5];
  let vp=mat4x4f(fogData.rows[1],fogData.rows[2],fogData.rows[3],fogData.rows[4]);
  let h=vp*vec4f(pos,1.);
  let uv=h.xy/max(1e-7,h.w)*vec2f(.5,-.5)+.5;
  let xy=clamp(uv*dim.xy-.5,vec2f(0.),dim.xy-1.);
  let z=clamp(depth/dim.w,0.,1.)*dim.z;
  let k=min(u32(z),u32(dim.z)-1u);
  return mix(volumeLayer(xy,k,vec3u(dim.xyz)),volumeLayer(xy,k+1u,vec3u(dim.xyz)),z-f32(k));
}

`:""}
fn fogLocal(start: vec3f, dir: vec3f, d: f32) -> vec3f {
  var total = vec3f(0.);
  // A light can intersect the ray without reaching the surface cluster.
  // Visit only the light headers, never the appended IES records.
  for (var i=0u; i<u32(u.flags.y); i++) {
    let lamp = lights[i];
    if (lamp.origin.w != 1. && lamp.origin.w != 2.) { continue; }
    let offset = lamp.origin.xyz - start;
    let along = dot(offset,dir);
    var enter = 0.;
    var exit = d;
    if (lamp.energy.w > 0.) {
      let radial = offset - along*dir;
      let span2 = lamp.energy.w*lamp.energy.w - dot(radial,radial);
      if (span2 <= 0.) { continue; }
      let span = sqrt(span2);
      enter = max(enter,along-span);
      exit = min(exit,along+span);
      if (exit <= enter) { continue; }
    }
    // Subdivide each half quadratically around the closest point. The
    // endpoint transmission difference integrates extinction per segment.
    let closest = clamp(along,enter,exit);
    var centerT = 1.;
    if (closest > 0.) { centerT = heightTransmittance(closest,start.y,start.y+dir.y*closest); }
    var sum = 0.;
    for (var side=0u; side<2u; side++) {
      let extent = select(enter,exit,side==1u) - closest;
      if (extent == 0.) { continue; }
      var previous = centerT;
      var left = closest;
      for (var j=1u; j<=12u; j++) {
        let t = f32(j)/12.;
        let right = closest + extent*t*t;
        var current = 1.;
        if (right > 0.) { current = heightTransmittance(right,start.y,start.y+dir.y*right); }
        sum += abs(previous-current)*fogIncident(lamp,start+dir*(0.5*(left+right)));
        previous = current;
        left = right;
      }
    }
    total += lamp.energy.rgb * sum;
  }
  return total * (-fogData.colorMode.w / (4.*PI));
}

// RGB is in-scattered radiance. Alpha is transmittance, independent of the surface.
fn fogTransport(relative: vec3f, eye: vec4f, viewDir: vec3f) -> vec4f {
  let mode = fogData.colorMode.w;
  let clear = vec4f(0.,0.,0.,1.);
  if (mode == 0.) { return clear; }
  var d = length(relative);
  if (eye.w > 0.) { d = max(0., -dot(relative, viewDir)); }
  if (d == 0.) { return clear; }
  ${r?`if (fogData.rows[0].w>0.) {
    let depth=max(0.,-dot(relative,viewDir));
    if (depth<=fogData.rows[5].w) { return volumeSample(eye.xyz+relative,depth); }
  }`:""}
  var ray = select(relative,-d*viewDir,eye.w > 0.);
  var start = select(eye.xyz,eye.xyz+relative-ray,eye.w > 0.);
  var depthOffset = 0.;
  var endY = eye.y + relative.y;
  if (fogData.lower.w > 0.) {
    let hit = fogInterval(start,ray);
    if (hit.y <= hit.x) { return clear; }
    endY = start.y + ray.y*hit.y;
    depthOffset = max(0.,-dot(ray,viewDir))*hit.x;
    start += ray*hit.x;
    ray *= hit.y-hit.x;
    d *= hit.y-hit.x;
  }
  var transmission: f32;
  if (mode == 1.) {
    transmission = saturate((fogData.params.y - d) / (fogData.params.y - fogData.params.x));
  } else {
    transmission = heightTransmittance(d, start.y, endY);
  }
  var result = fogData.colorMode.rgb * (1.-transmission);
  if (fogData.params.w > 0.) { result += fogSun(start,ray,d,transmission,depthOffset); }
  if (mode < 0.) { result += fogLocal(start,ray/d,d); }
  return vec4f(result,transmission);
}

fn applyFog(rgb: vec3f, relative: vec3f, eye: vec4f, viewDir: vec3f) -> vec3f {
  let medium = fogTransport(relative,eye,viewDir);
  return rgb*medium.a + medium.rgb;
}
`}const Ah=Ph(!0),Yv=Ph(!1);function Ih(r,e){return e?r:r.replace(Ah,Yv)}const Th=`fn noiseHash(p:vec2f)->f32 {
  var h=fract(vec3f(p.xyx)*vec3f(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
fn cloudNoise(p:vec2f)->f32 {
  let a=floor(p);
  let f=smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(noiseHash(a),noiseHash(a+vec2f(1,0)),f.x),
             mix(noiseHash(a+vec2f(0,1)),noiseHash(a+1.),f.x),f.y);
}
`;function Xv(r,e=!1){return`
struct SkyView {
  inverse: mat4x4f,
  zenith: vec4f, horizon: vec4f, ground: vec4f,
  sun: vec4f, direction: vec4f,
  ${r?"eye:vec4f, layer:vec4f, wind:vec4f,":""}
}
@group(0) @binding(0) var<uniform> sky: SkyView;
${r?`
${Th}
fn cloudLayer(base:vec3f,ray:vec3f,origin:vec3f)->vec3f {
  let layer=sky.layer;
  if (layer.w==0. || abs(ray.y)<1e-5) { return base; }
  let interval=(layer.xy-origin.y)/ray.y;
  let a=max(0.,min(interval.x,interval.y));
  let b=min(100.*layer.z,max(interval.x,interval.y));
  if (a>=b) { return base; }
  let step=(b-a)/6.;
  var mass=0.;
  for(var j=0u;j<6u;j++) {
    let p=origin+ray*(a+(f32(j)+.5)*step);
    let uv=(p.xz+sky.wind.xy)/layer.z;
    let noise=.65*cloudNoise(uv)+.25*cloudNoise(uv*2.17)+.1*cloudNoise(uv*5.3);
    mass+=smoothstep(.85-layer.w,1.15-layer.w,noise);
  }
  let opacity=1.-exp(-mass*step/(layer.y-layer.x)*2.);
  let beam=select(sky.sun.w,sky.wind.z,sky.wind.w>0.);
  let lit=sky.horizon.rgb*.55+sky.sun.rgb*max(0.,sky.direction.y)*beam*.15;
  return mix(base,lit,opacity*(1.-smoothstep(80.,100.,a/layer.z)));
}`:""}
${e?`
@group(0) @binding(1) var<storage,read> skyLUT:array<vec4f>;
fn skyCell(p:vec2i,w:i32)->vec3f {
  return skyLUT[(p.x+w)%w+clamp(p.y,0,w/2-1)*w].rgb;
}
fn skyColor(dir:vec3f)->vec3f {
  let w=i32(sqrt(f32(arrayLength(&skyLUT)*2u)));
  let phi=select(atan2(dir.z,dir.x),0.,dot(dir.xz,dir.xz)<1e-12);
  let uv=vec2f(.5+phi/6.28318531,acos(clamp(dir.y,-1.,1.))/3.14159265)*vec2f(f32(w),f32(w/2))-.5;
  let a=vec2i(floor(uv));
  let t=fract(uv);
  return mix(mix(skyCell(a,w),skyCell(a+vec2i(1,0),w),t.x),
    mix(skyCell(a+vec2i(0,1),w),skyCell(a+vec2i(1),w),t.x),t.y);
}`:""}
@vertex fn fullscreen(@builtin(vertex_index) id: u32) -> @builtin(position) vec4f {
  let ndc = vec2f(select(-1.,3.,id==1u),select(-1.,3.,id==2u));
  return vec4f(ndc,1,1);
}
@fragment fn background(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  // Pixel centers avoid interpolator error at the steep horizon gradient.
  let ndc = pos.xy/vec2f(sky.horizon.w,sky.ground.w)*vec2f(2,-2)+vec2f(-1,1);
  let a = sky.inverse * vec4f(ndc,0,1);
  let b = sky.inverse * vec4f(ndc,1,1);
  let ray = normalize(b.xyz*a.w-a.xyz*b.w);
  let pole = select(sky.ground.rgb,sky.zenith.rgb,ray.y>=0.);
  let gradient = ${e?"skyColor(ray)":"mix(sky.horizon.rgb,pole,sqrt(abs(ray.y)))"};
  let distanceToSun = length(ray-sky.direction.xyz);
  let radius = sky.direction.w;
  let width = max(1e-6,0.5*fwidth(distanceToSun));
  let disk = 1.-smoothstep(radius-width,radius+width,distanceToSun);
  let color=gradient+sky.sun.rgb*sky.sun.w*disk;
  ${r?"let source=sky.eye.xyz+select(vec3f(0.),a.xyz/a.w,sky.eye.w>0.);":""}
  return vec4f(${r?"cloudLayer(color,ray,source)":"color"}*sky.zenith.w,1);
}
`}const Lh=`
${Th}
fn panelTransmission(lamp:Light,p:vec3f)->vec3f {
  if(lamp.origin.w!=0. || lamp.cone.y<=0.) {return vec3f(1.);}
  let f=lights[u32(lamp.cone.y)];
  let l=-lamp.axis.xyz;
  let cosine=dot(f.axis.xyz,l);
  if(abs(cosine)<1e-6) {return vec3f(1.);}
  let t=-dot(f.axis,vec4f(p,1.))/cosine;
  let q=vec4f(p+t*l,1.);
  if(t<=1e-5 || abs(dot(q,f.origin))>1. || abs(dot(q,f.energy))>1.) {return vec3f(1.);}
  return pow(f.cone.rgb,vec3f(f.cone.w/abs(cosine)));
}
fn cloudSun(lamp:Light,origin:vec3f)->f32 {
  if(lamp.origin.w!=0. || lamp.cone.x<=0. || lamp.axis.y>=-1e-5) {return 1.;}
  let cs=lights[u32(lamp.cone.x)];
  let layer=cs.origin;
  if(layer.w<=0.) {return 1.;}
  let ab=(layer.xy-origin.y)/(-lamp.axis.y);
  let a=max(ab.x,0.);
  let b=min(100.*layer.z,ab.y);
  if(a>=b) {return 1.;}
  let step=(b-a)/6.;
  var mass=0.;
  for(var j=0u;j<6u;j++) {
    let uv=(origin.xz-lamp.axis.xz*(a+(f32(j)+.5)*step)+cs.energy.xy)/layer.z;
    let noise=.65*cloudNoise(uv)+.25*cloudNoise(uv*2.17)+.1*cloudNoise(uv*5.3);
    mass+=smoothstep(.85-layer.w,1.15-layer.w,noise);
  }
  return mix(exp(-mass*step/(layer.y-layer.x)*2.),1.,smoothstep(80.,100.,a/layer.z));
}
fn iesValue(i: u32) -> f32 {
  let lightIndex = i >> 4u;
  let field = i & 3u;
  switch ((i >> 2u) & 3u) {
    case 0u: { return lights[lightIndex].origin[field]; }
    case 1u: { return lights[lightIndex].energy[field]; }
    case 2u: { return lights[lightIndex].axis[field]; }
    default: { return lights[lightIndex].cone[field]; }
  }
}
fn iesInterval(base: u32, count: u32, angle: f32) -> u32 {
  var lo = 0u;
  var hi = count-1u;
  while (hi-lo>1u) {
    let mid = (lo+hi)/2u;
    if (iesValue(base+mid) <= angle) { lo=mid; } else { hi=mid; }
  }
  return lo;
}
fn iesFraction(start: u32, angle: f32) -> f32 {
  let a = iesValue(start);
  return saturate((angle-a)/(iesValue(start+1u)-a));
}
fn iesRow(i: u32, t: f32) -> f32 {
  return mix(iesValue(i),iesValue(i+1u),t);
}
fn iesIntensity(profile: Light, ray: vec3f, cosine: f32) -> f32 {
  let nv = u32(profile.energy.w);
  let nh = u32(profile.axis.x);
  let v = u32(profile.origin.w)*16u;
  let h = v+nv;
  let vertical = degrees(acos(clamp(cosine,-1.,1.)));
  if (vertical < iesValue(v) || vertical > iesValue(h-1u)) { return 0.; }
  let col = iesInterval(v,nv,vertical);
  let t = iesFraction(v+col,vertical);
  let base = h+nh+col;
  if (nh == 1u) { return iesRow(base,t); }
  let local = vec2f(dot(ray,profile.origin.xyz), dot(ray,profile.energy.xyz));
  var angle = 0.;
  if (dot(local,local)>1e-14) {
    angle = degrees(atan2(local.y,local.x));
    if (angle<0.) { angle+=360.; }
  }
  let extent = profile.axis.y;
  // C90..C270 files reflect around the C90/C270 plane.
  if (extent==270.) {
    if (angle<90.) { angle=180.-angle; }
    if (angle>270.) { angle=540.-angle; }
  }
  if (extent<=180.) { angle=min(angle,360.-angle); }
  if (extent==90.) { angle=min(angle,180.-angle); }
  let row = iesInterval(h,nh,angle);
  let start = base+row*nv;
  return mix(iesRow(start,t),iesRow(start+nv,t),iesFraction(h+row,angle));
}

// Use the same penumbra and IES orientation on surfaces and in the medium.
fn spotIntensity(lamp: Light, ray: vec3f) -> f32 {
  let c = dot(ray,lamp.axis.xyz);
  if (c < lamp.cone.x) { return 0.; }
  var weight = 1.;
  if (lamp.cone.x != lamp.cone.y) { weight = smoothstep(lamp.cone.x,lamp.cone.y,c); }
  if (lamp.axis.w > 0.) {
    weight *= iesIntensity(lights[u32(lamp.axis.w)],ray,c);
  }
  return weight;
}

// Integral of a normalized cosine over a spherical quadrilateral.
// Only panels entirely above the horizon enter this path.
fn cosineEdge(a:vec3f,b:vec3f) -> vec3f {
  let c=cross(a,b);
  let s=length(c);
  return c*(atan2(s,dot(a,b))/max(s,1e-12));
}
fn cosinePanel(center:vec3f,x:vec3f,y:vec3f,n:vec3f) -> f32 {
  let a=normalize(center-x-y);
  let b=normalize(center+x-y);
  let c=normalize(center+x+y);
  let d=normalize(center-x+y);
  let sum=cosineEdge(a,b)+cosineEdge(b,c)+cosineEdge(c,d)+cosineEdge(d,a);
  return abs(dot(n,sum))*(.5/PI);
}
// Normal-incidence GGX fit. At roughness .3:.1:1 minimize squared
// error at cos(theta)=.01:.01:1 for axial scales .01:.01:2.
// x scales the normal component before projection, y is lobe energy.
fn panelFit(a2:f32) -> vec2f {
  let table=array<vec2f,8>(vec2f(.18,.997249),vec2f(.31,.943924),vec2f(.48,.906961),
    vec2f(.65,.807970),vec2f(.82,.688323),vec2f(.96,.550043),vec2f(1.06,.416582),vec2f(1.12,.303899));
  let t=clamp(sqrt(sqrt(a2))*10.-3.,0.,7.);
  let i=min(u32(t),6u);
  return mix(table[i],table[i+1u],t-f32(i));
}
fn stretchPanel(d:vec3f,n:vec3f,scale:f32) -> vec3f {
  return d+(scale-1.)*dot(n,d)*n;
}
const areaNodes = vec4f(-0.861136312,-0.339981044,0.339981044,0.861136312);
const areaWeights = vec4f(0.347854845,0.652145155,0.652145155,0.347854845);

// XY in the panel's local [-1,1] square, Z relative to one cell's Jacobian.
// Both BRDF evaluation and transparent shadow catchers use these exact nodes.
fn panelSample(k:u32,cells:u32,pattern:vec2f) -> vec3f {
  if(pattern.x>0.) {
    let count=16u*cells*cells;
    let m=u32(pattern.x);
    let rank=(reverseBits(k*m+m/2u)>>(32u-firstLeadingBit(count)))^u32(pattern.y);
    let uv=(vec2f(f32(k),f32(rank))+.5)*(2./f32(count))-1.;
    return vec3f(uv,.25);
  }
  let i=k%4u;
  let j=(k/4u)%4u;
  var uv=vec2f(areaNodes[i],areaNodes[j]);
  if(cells>1u) {
    let tile=k/16u;
    uv=(uv+2.*vec2f(f32(tile%cells),f32(tile/cells))+1.)/f32(cells)-1.;
  }
  return vec3f(uv,areaWeights[i]*areaWeights[j]);
}
`,Uh=`
@group(0) @binding(13) var<storage,read> probeGrid: array<vec4f>;

// Segment/slab test includes probes and receivers inside a solid.
fn probeBlocked(origin:vec3f, delta:vec3f, count:u32) -> bool {
  for(var j=0u;j<count;j++) {
    let offset=2u+5u*j;
    let lo=probeGrid[offset].xyz;
    let hi=probeGrid[offset+1u].xyz;
    if(probeGrid[offset].w>0.) {
      let a=probeGrid[offset+2u].xyz;
      let ab=probeGrid[offset+3u].xyz-a;
      let ac=probeGrid[offset+4u].xyz-a;
      let h=cross(delta,ac);
      let det=dot(ab,h);
      if(abs(det)<1e-8) { continue; }
      let s=origin-a;
      let q=cross(s,ab);
      let u=dot(s,h)/det;
      let v=dot(delta,q)/det;
      let t=dot(ac,q)/det;
      if(u>=0. && v>=0. && u+v<=1. && t>=0. && t<=1.) { return true; }
      continue;
    }
    let parallel=abs(delta)<vec3f(1e-8);
    if(any(parallel & ((origin<lo) | (origin>hi)))) { continue; }
    let d=select(delta,vec3f(1.),parallel);
    let a=(lo-origin)/d;
    let b=(hi-origin)/d;
    let enter=select(min(a,b),vec3f(0.),parallel);
    let exitT=select(max(a,b),vec3f(1.),parallel);
    if(max(0.,max(enter.x,max(enter.y,enter.z)))<=min(1.,min(exitT.x,min(exitT.y,exitT.z)))) { return true; }
  }
  return false;
}

// The fourth lane distinguishes a valid black probe from a missing sample.
fn probeBlock(world:vec3f,n:vec3f,base:u32,walls:u32) -> vec4f {
  let lower = probeGrid[base];
  let upper = probeGrid[base+1u].xyz;
  if (any(world < lower.xyz) || any(world > upper)) { return vec4f(0); }
  let size = vec3u(probeGrid[base+2u].xyz);
  let last = size - vec3u(1);
  let p = saturate((world - lower.xyz)/(upper - lower.xyz)) * vec3f(last);
  let low = vec3u(p);
  let f = fract(p);

  // Real SH basis including the Lambert convolution and 1/π normalization.
  let a = vec4f(0.282094792, 0.325735008 * n.yzx);
  let b = vec4f(0.273137108 * n.x * n.y, 0.273137108 * n.y * n.z,
                0.078847891 * (3. * n.z * n.z - 1.), 0.273137108 * n.x * n.z);
  let c = 0.136568554 * (n.x * n.x - n.y * n.y);
  var sum = vec3f(0);
  var total = 0.;
  for (var corner = 0u; corner < 8u; corner++) {
    let high = (vec3u(corner) & vec3u(1u, 2u, 4u)) != vec3u(0);
    let weights = select(1. - f, f, high);
    var weight = weights.x * weights.y * weights.z;
    if (weight == 0.) { continue; }
    let q = min(low + select(vec3u(0), vec3u(1), high), last);
    if(base!=0u) {
      let t=select(vec3f(q)/max(vec3f(last),vec3f(1.)),vec3f(.5),last==vec3u(0));
      var delta=lower.xyz+(upper-lower.xyz)*t-world;
      if(lower.w==2.) {
        let start=base+3u+7u*size.x*size.y*size.z;
        delta+=probeGrid[start+q.x+size.x*(q.y+size.y*q.z)].xyz;
      }
      if(probeBlocked(world,delta,walls)) { continue; }
      weight*=clamp(1.+dot(n,delta)/max(length(delta),1e-6),.05,1.);
    }
    let i = base + 3u + 7u * (q.x + size.x * (q.y + size.y * q.z));
    let tail = probeGrid[i + 6u];
    if (tail.w == 0.) { continue; }
    let l01 = vec3f(dot(a, probeGrid[i]), dot(a, probeGrid[i+1u]), dot(a, probeGrid[i+2u]));
    let l2 = vec3f(dot(b, probeGrid[i+3u]), dot(b, probeGrid[i+4u]), dot(b, probeGrid[i+5u])) + c * tail.rgb;
    sum += weight * (l01 + l2);
    total += weight;
  }
  if (total == 0.) { return vec4f(0); }
  return vec4f(max(sum / total, vec3f(0)), 1.);
}

fn probeDiffuse(world:vec3f,n:vec3f) -> vec4f {
  let header=probeGrid[0];
  if(header.w==0.) { return vec4f(0); }
  if(header.w==1.) { return probeBlock(world,n,0u,0u); }
  let walls=u32(header.y);
  var base=2u+5u*walls;
  var result=vec4f(0);
  for(var j=0u;j<u32(header.x);j++) {
    let value=probeBlock(world,n,base,walls);
    let info=probeGrid[base+2u];
    if(value.w>0.) {
      let edge=min(world-probeGrid[base].xyz,probeGrid[base+1u].xyz-world);
      let d=min(edge.x,min(edge.y,edge.z));
      let fade=select(1.,saturate(d/max(info.w,1e-8)),result.w>0. && info.w>0.);
      result=vec4f(mix(result.rgb,value.rgb,fade),1.);
    }
    let dims=vec3u(info.xyz);
    base+=3u+select(7u,8u,probeGrid[base].w==2.)*dims.x*dims.y*dims.z;
  }
  return result;
}
`,Kv=`
fn reflectionBase() -> u32 {
  if (probeGrid[0].w == 0.) { return u32(probeGrid[0].x); }
  return u32(probeGrid[1].w);
}

// The environment prefilter stores wrapped longitude, clamped latitude.
// Each level quarters the number of pixels. The first offset is zero.
fn reflectionMip(start: u32, uv: vec2f, level: u32, width:u32) -> vec3f {
  let w = width >> level;
  let h = w/2u;
  let base = start + (width*width/2u-w*h)*4u/3u;
  let p = uv*vec2f(f32(w),f32(h))-0.5;
  let f = fract(p);
  let x = u32(i32(floor(p.x))+i32(w)) % w;
  let next = (x+1u)%w;
  let y = i32(floor(p.y));
  let a = base + u32(clamp(y,0,i32(h)-1))*w;
  let b = base + u32(clamp(y+1,0,i32(h)-1))*w;
  return mix(mix(probeGrid[a+x].xyz,probeGrid[a+next].xyz,f.x),
             mix(probeGrid[b+x].xyz,probeGrid[b+next].xyz,f.x),f.y);
}

fn reflectionMap(info: vec4f, direction: vec3f, roughness: f32) -> vec3f {
  let d = unit(direction);
  var uCoord = 0.5;
  if (dot(d.xz,d.xz)>1e-14) { uCoord += atan2(d.z,d.x)/(2.*PI); }
  let uv = vec2f(uCoord,acos(clamp(d.y,-1.,1.))/PI);
  let width=u32(info.z);
  let start=u32(info.x);
  let lod=reflectionLOD(roughness,info.w,width);
  let lo = u32(lod);
  return mix(reflectionMip(start,uv,lo,width),reflectionMip(start,uv,min(lo+1u,u32(info.w)),width),fract(lod));
}

fn boxRay(p: vec3f, ray: vec3f, lower: vec3f, upper: vec3f, origin: vec3f) -> vec3f {
  let plane = select(lower,upper,ray>vec3f(0));
  let parallel = abs(ray)<vec3f(1e-9);
  let t = select((plane-p)/select(ray,vec3f(1),parallel),vec3f(3.4e38),parallel);
  let hit = p + ray*min(t.x,min(t.y,t.z)) - origin;
  return select(hit,ray,dot(hit,hit)<1e-18);
}

fn localReflection(base: u32, p: vec3f, ray: vec3f, roughness: f32, fallback: vec3f) -> vec3f {
  if (base==0u) { return fallback; }
  let count = u32(probeGrid[base].x);
  var left = 1.;
  var result = vec3f(0);
  var sum = vec3f(0);
  var weight = 0.;
  for (var index = 0u; index<count; index++) {
    let i = base+1u+4u*index;
    let lower = probeGrid[i];
    let upper = probeGrid[i+1u];
    let eye = probeGrid[i+2u];
    let info = probeGrid[i+3u];
    let margin = min(p-lower.xyz,upper.xyz-p);
    let distanceToEdge = min(margin.x,min(margin.y,margin.z));
    if (distanceToEdge>=0.) {
      var w = 1.;
      if (lower.w>0.) { w = saturate(distanceToEdge/lower.w); }
      var d = ray;
      if (eye.w>0.) { d = boxRay(p,ray,lower.xyz,upper.xyz,eye.xyz); }
      sum += reflectionMap(info,d,roughness)*(upper.w*w);
      weight += w;
    }
    // Equal priority probes share one layer. Lower priorities only
    // contribute where higher ones leave weight for the background.
    if (info.y>0.) {
      result += sum*(left/max(1.,weight));
      left *= 1.-saturate(weight);
      if (left<=0.) { break; }
      sum = vec3f(0);
      weight = 0.;
    }
  }
  return result + left*fallback;
}
`,Zv=[[.3120422,-.5834921,.265632,1.6387884,-2.5950996],[-.5200328,.4485613,-.4049691,-1.0618558,3.8726981],[.099862,-.2632028,.6681204,1.6595008,-.613442],[.1117403,.1921598,.3986485,-.1288532,-3.436179],[158e-6,.235172,.0351309,-2.0530737,-2.1155505]],Jv=Zv.map(([r,e,t,s,i],n)=>`let c${n} = ${r} + y*(${e} + y*(${t} + y*(${s} + y*${i})));`).join(`
  `);function Qv(r){const e=t=>{const s=Tt[r[t]];return`textureSample(${s},${s}Sampler,transformUV(input.uv,physicalParams.maps[${5+t}]))`};return`
  let sheenColor = physicalParams.sheen.rgb${r[0]<0?"":" * "+e(0)+".rgb"};
  let sheenRough = physicalParams.sheen.a${r[1]<0?"":" * "+e(1)+".a"};
  let polar = ${r[2]<0?"vec3f(1.,0.5,1.)":e(2)+".rgb"};
  let fabric = makeFabric(n,input.tangent,dx,dy,dpdx(input.uv.xy),dpdy(input.uv.xy),
    viewDirection(u.eye.xyz-input.world),surface.roughness,sheenColor,sheenRough,polar);`}const ey=`
struct Fabric {
  t: vec3f, b: vec3f, alpha: vec2f,
  color: vec3f, rough: f32, peak: f32, albedo: f32, baseWeight: f32,
}
fn sheenAlbedo(nv: f32, rough: f32) -> f32 {
  let x = nv/(rough + 0.25*nv) - 0.75;
  let y = sqrt(rough) - 0.6;
  ${Jv}
  return saturate(c0 + x*(c1 + x*(c2 + x*(c3 + x*c4))));
}

fn makeFabric(n: vec3f, tangent: vec4f, dx: vec3f, dy: vec3f, du: vec2f, dv: vec2f,
              v: vec3f, roughness: f32, color: vec3f, sheenRough: f32, polar: vec3f) -> Fabric {
  let sheen = saturate(color);
  let peak = max(max(sheen.r,sheen.g),sheen.b);
  let rough = clamp(sheenRough,0.07,1.);
  let albedo = sheenAlbedo(saturate(dot(n,v)),rough);
  let baseRough = clamp(roughness,0.05,1.);
  let alphaB = baseRough*baseRough;
  var f = Fabric(vec3f(0),vec3f(0),vec2f(alphaB),sheen,rough,peak,albedo,1.-peak*albedo);
  let direction = polar.rg*2. - 1.;
  let strength = physicalParams.anisotropy.x*polar.b;
  // An RG8 encoding of zero direction can be off by one quantization step.
  if (strength <= 0. || dot(direction,direction) < 0.0001) { return f; }

  var t = tangent.xyz;
  var handed = sign(tangent.w);
  if (dot(t,t) < 1e-16) {
    let det = du.x*dv.y - dv.x*du.y;
    if (abs(det) <= 1e-6*length(du)*length(dv)) { return f; }
    t = unit((dx*dv.y - dy*du.y)*sign(det));
    let b = unit((dy*du.x - dx*dv.x)*sign(det));
    handed = sign(dot(cross(n,t),b));
  }
  t = unit(t - n*dot(n,t));
  if (handed == 0. || dot(t,t) < 0.99) { return f; }
  let b = cross(n,t)*handed;
  let axis = normalize(direction);
  let sc = physicalParams.anisotropy.yz;
  let rot = vec2f(sc.x*axis.x - sc.y*axis.y,sc.y*axis.x + sc.x*axis.y);
  f.t = t*rot.x + b*rot.y;
  f.b = b*rot.x - t*rot.y;
  f.alpha.x = mix(alphaB,1.,strength*strength);
  return f;
}

fn projectedLength(f: Fabric, w: vec3f, nw: f32) -> f32 {
  return length(vec3f(f.alpha.x*dot(f.t,w),f.alpha.y*dot(f.b,w),nw));
}

fn fabricLight(power: vec3f, l: vec3f, h: vec3f, n: vec3f, v: vec3f, diffuse: vec3f,
               lobe: SpecularLobe, a2: f32, f: Fabric) -> vec3f {
  let nl = saturate(dot(n,l));
  let nv = max(dot(n,v),0.0001);
  let nh = saturate(dot(n,h));
  var base: vec3f;
  if (f.alpha.x > f.alpha.y) {
    let q = vec3f(dot(f.t,h)/f.alpha.x,dot(f.b,h)/f.alpha.y,nh);
    let d = max(dot(q,q),1.);
    let distribution = 1./(PI*f.alpha.x*f.alpha.y*d*d);
    let visibility = 0.5/max(nl*projectedLength(f,v,nv) + nv*projectedLength(f,l,nl),0.00001);
    base = directResponse(power,nl,dot(v,h),diffuse,lobe,distribution,visibility);
  } else {
    base = directGGX(power,l,h,n,v,diffuse,lobe,a2);
  }
  if (f.peak == 0.) { return base; }
  // Charlie distribution. Bound Neubelt visibility to prevent excess
  // grazing-angle energy for narrow lobes at low roughness.
  let p = 1./(f.rough*f.rough);
  let charlie = (2.+p)*pow(max(1.-nh*nh,0.),0.5*p)/(2.*PI);
  let vis = 1./max(4.*(nl+nv-nl*nv),2.);
  let weight = 1.-f.peak*max(f.albedo,sheenAlbedo(nl,f.rough));
  return weight*base + nl*power*f.color*charlie*vis;
}

// Approximate anisotropic reflection with a bent normal and an isotropic
// mip whose GGX alpha is the geometric mean of the two principal widths.
fn fabricReflection(n: vec3f, v: vec3f, rough: f32, f: Fabric) -> vec4f {
  if (f.alpha.x <= f.alpha.y) { return vec4f(reflect(-v,n),rough); }
  // Do not normalize a near-zero projection at grazing incidence.
  let projected = v - f.b*dot(f.b,v);
  let bent = unit(mix(n,projected,(f.alpha.x-f.alpha.y)*(1.-rough)));
  return vec4f(reflect(-v,bent),sqrt(sqrt(f.alpha.x*f.alpha.y)));
}
`;function ty(r){const e="physicalParams.diffuse.row1.w";if(r<0)return`let diffuseRoughness = ${e};`;const t=Tt[r];return`let diffuseRoughness = ${e} * textureSample(${t},${t}Sampler,transformUV(input.uv,physicalParams.diffuse)).r;`}const sy=`
struct RoughDiffuse {
  width: f32, scale: f32, nv: f32, single: vec3f, multiple: vec3f, indirect: vec3f,
}
fn roughAlbedo(mu: f32, width: f32, scale: f32) -> f32 {
  let x = 1. - mu;
  let g = x*(0.0571085289 + x*(0.491881867 + x*(-0.332181442 + x*0.0714429953)));
  return scale*(1. + width*g);
}
fn roughSubstrate(surface: Surface, width: f32, nv: f32, residual: f32) -> RoughDiffuse {
  let weight = (1. - surface.metalness)*residual;
  if (width <= 1e-7) {
    let lambert = surface.color*residual*(1. - surface.metalness);
    return RoughDiffuse(0.,1.,nv,lambert,vec3f(0),lambert);
  }
  let rho = saturate(surface.color);
  let scale = 1./(1. + width*(0.5 - 2./(3.*PI)));
  let mean = scale*(1. + width*(2./3. - 28./(15.*PI)));
  let view = roughAlbedo(nv,width,scale);
  // Metalness blends the completed dielectric response, not its albedo.
  let bounce = weight*rho*rho*mean/(1. - rho*(1.-mean));
  let multi = bounce*max(1. - view,1e-7)/max(1. - mean,1e-7);
  return RoughDiffuse(width,scale,nv,rho*weight*scale,multi,rho*weight*view + bounce*(1.-view));
}
fn roughResponse(f: RoughDiffuse, nl: f32, lv: f32) -> vec3f {
  let s = lv - nl*f.nv;
  let t = select(1.,max(max(nl,f.nv),1e-7),s>0.);
  return f.single*(1. + f.width*(s/t)) + f.multiple*max(1. - roughAlbedo(nl,f.width,f.scale),1e-7);
}
`;function ry(r){const e=t=>{const s=Tt[r[t]];return`textureSample(${s},${s}Sampler,transformUV(input.uv,physicalParams.maps[${8+t}]))`};return`
  let strength = physicalParams.film.x${r[0]<0?"":" * "+e(0)+".r"};
  let thickness = ${r[1]<0?"physicalParams.film.w":"mix(physicalParams.film.z,physicalParams.film.w,"+e(1)+".g)"};
  let film = vec2f(strength*smoothstep(0.,1.,thickness),thickness);`}const Dn=12,iy=[610,550,460],ny=[35,30,25],Ch=Array.from({length:Dn},(r,e)=>{const t=6*(e+.5)/Dn-3;return[...iy.map((i,n)=>4*Math.PI/(i+ny[n]*t)),Math.exp(-.5*t*t)]}),ay=Ch.reduce((r,e)=>r+e[3],0),oy=Ch.map(([r,e,t,s])=>[r,e,t,s/ay]),cy=`
const filmBands = array<vec4f, ${Dn}>(
  ${oy.map(r=>"vec4f("+r.join(",")+")").join(`,
  `)}
);

// Air / lossless film / effective substrate. Invert the substrate's F0
// independently per channel. Use reciprocal indices to handle F0 = 1.
// For metals this real index is an approximation (no extinction spectrum).
fn filmFresnel(f0: vec3f, cosine: f32, thickness: f32) -> vec3f {
  let c0 = clamp(cosine,1e-5,1.);
  let inv1 = 1./filmIndex();
  let root = sqrt(saturate(f0));
  let inv2 = (1.-root)/(1.+root);
  let sin2 = 1.-c0*c0;
  let c1 = sqrt(max(1.-sin2*inv1*inv1,1e-10));
  let c2 = sqrt(max(1.-sin2*inv2*inv2,vec3f(1e-10)));
  let s01 = (c0*inv1-c1)/(c0*inv1+c1);
  let p01 = (c0-inv1*c1)/(c0+inv1*c1);
  let s12 = (c1*inv2-c2*inv1)/max(c1*inv2+c2*inv1,vec3f(1e-30));
  let p12 = (c1*inv1-c2*inv2)/max(c1*inv1+c2*inv2,vec3f(1e-30));
  let s = s01*s12;
  let p = p01*p12;
  let ts = (1.-s01*s01)*(1.-s12*s12);
  let tp = (1.-p01*p01)*(1.-p12*p12);

  // At high optical thickness the finite quadrature would alias. Blend
  // into the analytic phase average of the Airy series (incoherent limit).
  let incoherent = 1.-0.5*(ts/max(1.-s*s,vec3f(1e-8)) + tp/max(1.-p*p,vec3f(1e-8)));
  if (thickness*c1>=3000.*inv1) { return saturate(incoherent); }
  let path = thickness*c1*filmIndex();
  var reflected = vec3f(0.);
  for (var i=0u; i<${Dn}u; i++) {
    let band = filmBands[i];
    let phase = 2.*cos(path*band.xyz);
    let throughS = ts/max(1.+s*(s+phase),vec3f(1e-8));
    let throughP = tp/max(1.+p*(p+phase),vec3f(1e-8));
    reflected += band.w*(1.-0.5*(throughS+throughP));
  }
  return saturate(mix(reflected,incoherent,smoothstep(2200.,3000.,path)));
}
`;function xo(r){return r==="pcf"||r==="pcfSingle"||r==="hard"||r==="hardSingle"}function ly(r,e){if(r.fog||r.lightProbeGrid||r.reflectionProbes.length)return"full";if(!e.length)return"environment";if(e.every(n=>n instanceof ur&&!(n instanceof hr)&&!n.castShadow))return"points";const t=e[0];if(e.length!==1||!(t instanceof jr)||sp.get(t)?.clouds||rp.has(t))return"full";if(!t.castShadow)return"sun";const{filter:s,contactLength:i}=t.shadow;return i||s!=="hard"&&s!=="pcf"?"full":t.shadow.cascades!==1?s:s==="pcf"?"pcfSingle":"hardSingle"}const Dh=["color","normal","roughness","direct","indirect","depth","metalness","shadow","cascade","albedo","geometryNormal","emissive","ao","reprojectionError","shadowSamples","shadowRadius","indirectSpecular","indirectDiffuse","specularVisibility"],Di=`
struct Light { origin: vec4f, energy: vec4f, axis: vec4f, cone: vec4f }
struct Surface { color: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
struct GeometryOutput {
  @location(0) baseMetal: vec4f,
  @location(1) normalRoughAO: vec4f,
  @location(2) emissionFlags: vec4f,
  @location(3) geometric: vec2f,
}
fn unit(v: vec3f) -> vec3f { return v * inverseSqrt(max(dot(v,v),1e-20)); }
fn octFold(p: vec2f) -> vec2f {
  return (1. - abs(p.yx)) * select(vec2f(-1),vec2f(1),p >= vec2f(0));
}
fn encodeNormal(n: vec3f) -> vec2f {
  let p = n.xy / max(dot(abs(n),vec3f(1)),1e-20);
  return select(p,octFold(p),n.z < 0.);
}
fn decodeNormal(p: vec2f) -> vec3f {
  let z = 1. - abs(p.x) - abs(p.y);
  return unit(vec3f(select(p,octFold(p),z < 0.),z));
}
`,Gh=`
@group(0) @binding(2) var aoTexture: texture_2d<f32>;
fn screenAO(pixel: vec2i) -> f32 {
  let hi = vec2i(textureDimensions(aoTexture,0)) - vec2i(1);
  return textureLoad(aoTexture,clamp(pixel,vec2i(0),hi),0).r;
}
`,fy=`
struct Clearcoat {
  normal: vec3f, strength: f32, rough: f32, a2: f32, nv: f32, baseWeight: f32,
}
fn makeClearcoat(n: vec3f, toEye: vec3f, strength: f32, roughness: f32) -> Clearcoat {
  let nv = saturate(dot(n,viewDirection(toEye)));
  let fresnel = 0.04 + 0.96*pow(1.-nv,5.);
  let r = clamp(roughness,0.05,1.);
  return Clearcoat(n,strength,r,r*r*r*r,nv,1.-strength*fresnel);
}
`,Oh=`
const PI = 3.14159265359;
fn reflectionLOD(r:f32,last:f32,width:u32)->f32 {
  let x=saturate(r);
  return select(x,sqrt(x),width>128u)*last;
}
fn envLOD(r:f32)->f32 {
  return reflectionLOD(r,max(0.,f32(textureNumLevels(env))-2.),textureDimensions(env).x);
}
// Single scattering leaves a fraction of the white furnace unaccounted for.
// Recycle the missing energy using the cosine-averaged Schlick Fresnel.
fn multipleScattering(energy:vec3f,dfg:vec4f,f0:vec3f,f90:f32)->vec3f {
  let missing=saturate(1.-dfg.x-dfg.y);
  let average=f0+(f90-f0)*(1./21.);
  let lost=average*missing;
  return min(1.-energy,energy*lost/max(vec3f(1e-5),1.-lost))*dfg.z;
}
fn specularVisibility(nv:f32,rough:f32,ao:f32,legacy:f32)->f32 {
  if(legacy>.5 || ao>=1. || ao<=0.) { return ao; }
  return saturate(pow(nv+ao,exp2(-16.*rough-1.))-1.+ao);
}
fn envUV(d: vec3f) -> vec2f {
  if (dot(d.xz,d.xz) < 1e-14) { return vec2f(0.5, select(1.,0.,d.y>=0.)); }
  return vec2f(0.5 + (atan2(d.z,d.x) - u.environment.y)/(2*PI), acos(clamp(d.y,-1.,1.))/PI);
}
`,Fh=Oh+Kv;function uy(r){if(r==="environment")return"";const e="result.direct = result.visibility * surfaceResponse(lamp.energy.rgb,-lamp.axis.xyz,n,v,diffuse,lobe,rough*rough*rough*rough);";return r==="sun"?`let lamp = sunLight;
  `+e:`
  let lamp = sunLight;
  // GGX multiplies by saturate(N.L). Preserve visibility and tap counters
  // even on the dark side when a diagnostic view requests them.
  if (u.flags.z != 0. || dot(n,-lamp.axis.xyz) > 0.) {
    let shadowInfo = getShadow(lamp,world,geometric,receive);
    result.visibility = shadowInfo.x;
    result.level = shadowInfo.y;
    ${e}
  }`}const jh=(r,e=!1,t=!1,s=!1,i=!1,n=!1,a=!1,o="full")=>`
${o==="full"||o==="points"?xh:""}
${o==="full"?Uh+Ah+Lh+Fh:Oh}
${o==="sun"||xo(o)?"@group(0) @binding(5) var<uniform> sunLight: Light;":""}
struct SpecularLobe {
  f0: vec3f, f90: f32, diffuseF0: vec3f,${i?" film: vec2f,":""} viewLoss: vec3f,
}
fn standardLobe(f0: vec3f) -> SpecularLobe {
  return SpecularLobe(f0,1.,f0${i?",vec2f(0)":""},vec3f(0));
}
fn viewDirection(toEye: vec3f) -> vec3f {
  return unit(select(toEye,u.viewDir.xyz,u.eye.w > 0.));
}
${r?fy:""}
${t?ey:""}
${i?cy:""}
${a?sy:""}
${o==="full"?`var<private> panelVisibility:f32;
fn directLight(lamp: Light, pos: vec3f, n: vec3f, v: vec3f, geometric:vec3f, receive:bool, diffuse: ${a?"RoughDiffuse":"vec3f"}, lobe: SpecularLobe, a2: f32${r?", coat: Clearcoat":""}${t?", fabric: Fabric":""}) -> vec3f {
  if (lamp.origin.w == 4.) {
    panelVisibility=1.;
    var areaCoverage=vec2f(0);
    let center = lamp.origin.xyz-pos;
    let facing = dot(-center,lamp.axis.xyz);
    if (facing<=0.) { return vec3f(0); }
    if (lamp.energy.w>0. && dot(center,center)>lamp.energy.w*lamp.energy.w) { return vec3f(0); }
    let shape = lights[u32(lamp.axis.w)];
    ${!a&&!e&&!r&&!t&&!i?`
    if (shape.axis.y>0. && shape.axis.x==0. && dot(n,v)>.999 && a2>=.0081 &&
        all(lobe.f0<=vec3f(.05)) && all(diffuse>=vec3f(.25))) {
      let x=shape.origin.xyz;
      let y=shape.energy.xyz;
      if (dot(center,n)>abs(dot(x,n))+abs(dot(y,n))+1e-5) {
        let fit=panelFit(a2);
        let spec=cosinePanel(stretchPanel(center,n,fit.x),stretchPanel(x,n,fit.x),stretchPanel(y,n,fit.x),n);
        let base=cosinePanel(center,x,y,n);
        return lamp.energy.rgb*((1.-lobe.f0)*diffuse*base + lobe.f0*spec*fit.y);
      }
    }`:""}
    var total = vec3f(0);
    let cells = u32(shape.energy.w);
    let jacobian = shape.origin.w / f32(cells*cells);
    for (var k=0u; k<16u*cells*cells; k++) {
      let uv = panelSample(k,cells,shape.axis.zw);
      let delta = center + shape.origin.xyz*uv.x + shape.energy.xyz*uv.y;
      let d2 = dot(delta,delta);
      var weight = jacobian*uv.z;
      if (shape.axis.x > 0.) {
        let ratio = d2/shape.axis.x;
        if (ratio>=1.) { continue; }
        weight *= 1. - ratio*ratio;
      }
      let inv = inverseSqrt(max(d2,1e-12));
      // cos(emission) / distance², multiplied by the differential area.
      if(receive && lamp.cone.w>0.) {
        // Evaluate visibility at the same quadrature node as the BRDF and falloff.
        let visible=localShadow(u32(lamp.cone.z)+k,0u,false,pos+delta,pos,geometric);
        let power=weight*max(dot(delta,geometric),0.)*inv*inv*inv*inv;
        areaCoverage+=vec2f(visible*power,power);
        weight*=visible;
      }
      let flux = lamp.energy.rgb*(weight*facing*inv*inv*inv);
      total += surfaceResponse(flux,delta*inv,n,v,diffuse,lobe,a2${r?",coat":""}${t?",fabric":""});
    }
    if(areaCoverage.y>0.) { panelVisibility=areaCoverage.x/areaCoverage.y; }
    return total;
  }
  var l = -lamp.axis.xyz;
  var power = lamp.energy.rgb*cloudSun(lamp,pos)*panelTransmission(lamp,pos);
  if (lamp.origin.w > 0.) {
    let delta = lamp.origin.xyz - pos;
    let d2 = max(dot(delta,delta), 0.000001);
    l = unit(delta);
    power /= d2;
    if (lamp.energy.w > 0.) {
      let r2 = d2 / (lamp.energy.w * lamp.energy.w);
      power *= max(1. - r2*r2, 0.);
    }
    if (lamp.origin.w == 2.) { power *= spotIntensity(lamp,-l); }
  }
  return surfaceResponse(power,l,n,v,diffuse,lobe,a2${r?",coat":""}${t?",fabric":""});
}`:""}
fn surfaceResponse(power: vec3f, l: vec3f, n: vec3f, v: vec3f, ${a?"substrate: RoughDiffuse":"diffuse: vec3f"}, lobe: SpecularLobe, a2: f32${r?", coat: Clearcoat":""}${t?", fabric: Fabric":""}) -> vec3f {
  let h = unit(v+l);
  ${a?"let diffuse = roughResponse(substrate,saturate(dot(n,l)),dot(l,v));":""}
  let base = ${t?"fabricLight(power,l,h,n,v,diffuse,lobe,a2,fabric)":"directGGX(power,l,h,n,v,diffuse,lobe,a2)"};
  ${r?`
  let specular = directGGX(power,l,h,coat.normal,v,vec3f(0),standardLobe(vec3f(0.04)),coat.a2);
  return base*coat.baseWeight + specular*coat.strength;`:"return base;"}
}
fn directGGX(power: vec3f, l: vec3f, h: vec3f, n: vec3f, v: vec3f, diffuse: vec3f, lobe: SpecularLobe, a2: f32) -> vec3f {
  let nl = saturate(dot(n,l));
  let nv = max(dot(n,v),0.0001);
  let nh = saturate(dot(n,h));
  let d = nh*nh*(a2-1.)+1.;
  let distribution = a2 / (PI*d*d);
  let vis = 0.5 / max(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2),0.00001);
  return directResponse(power,nl,dot(v,h),diffuse,lobe,distribution,vis);
}
fn directResponse(power: vec3f, nl: f32, vh: f32, diffuse: vec3f, lobe: SpecularLobe,
                  distribution: f32, vis: f32) -> vec3f {
  let schlick = pow(1. - saturate(vh),5.);
  ${i?"var":"let"} fresnel = lobe.f0 + (lobe.f90 - lobe.f0)*schlick;
  ${i?"var":"let"} reflected = ${e?"lobe.diffuseF0 + (lobe.f90 - lobe.diffuseF0)*schlick":"fresnel"};
  ${i?`
  // Only the substrate carries a film. A separate clearcoat lobe is bare.
  if (lobe.film.x > 0. && nl > 0.) {
    let spectral = filmFresnel(lobe.f0,vh,lobe.film.y);
    fresnel = mix(fresnel,spectral,lobe.film.x);
    reflected = mix(reflected,spectral,lobe.film.x);
  }`:""}
  return nl * power * ((1.-max(reflected,lobe.viewLoss))*diffuse/PI + fresnel*distribution*vis);
}

var<private> indirectSpecular:vec3f;
var<private> specVisibility:f32;
struct Lighting {
  direct: vec3f, indirect: vec3f, visibility: f32, level: f32,
}
fn illuminate(surface: Surface, world: vec3f, toEye: vec3f, n: vec3f, geometric: vec3f,
              receive: bool, occlusion: f32, fragment: vec3f${n?", diffuseAO: f32":""}${r?", coat: Clearcoat":""}${e?", specular: vec4f":""}${t?", fabric: Fabric":""}${i?", film: vec2f":""}${a?", diffuseRoughness: f32, residual: f32":""}) -> Lighting {
  let rough = clamp(surface.roughness,0.05,1.);
  let v = viewDirection(toEye);
  let nv = saturate(dot(n,v));
  var lobe = ${i?"physicalLobe(surface,specular,film)":e?"physicalLobe(surface,specular)":"standardLobe(mix(vec3f(0.04),surface.color,surface.metalness))"};
  // V.H alone underestimates the diffuse loss under a hemisphere of
  // lights at grazing angles. Reserve the view Fresnel once per fragment.
  lobe.viewLoss = lobe.diffuseF0 + (lobe.f90-lobe.diffuseF0)*pow(1.-nv,5.);
  ${i?`var spectral = vec3f(0);
  if (film.x > 0.) {
    spectral = filmFresnel(lobe.f0,nv,film.y);
    lobe.viewLoss = mix(lobe.viewLoss,spectral,film.x);
  }`:""}
  // Only compensate reversed shading normals. At a smooth silhouette
  // N.V alone can become negative through interpolation. Restoring diffuse
  // there produces a bright rim that moves with subpixel rasterization.
  let aligned = smoothstep(0.,.05,dot(n,geometric));
  lobe.viewLoss *= max(smoothstep(-.05,0.,dot(n,v)),aligned);
  ${a?"let substrate = roughSubstrate(surface,diffuseRoughness,nv,residual); let diffuse = substrate.indirect;":"var diffuse = surface.color * (1.-surface.metalness);"}
  var result = Lighting(vec3f(0),vec3f(0),1.,0.);
  var hemisphere = vec3f(0);
  ${o==="full"||o==="points"?`let span = clusterSpan(fragment.xy,toEye);
  var local = 0u;
  var globalIndex = 0u;
  for (var j=0u; j<span.y+span.z; j++) {
    var i = j;
    ${o==="points"?`if (span.x != 0u && span.z == 0u) {
      i = clusters.entries[span.x+j];
    } else `:""}if (span.x != 0u) {
      // Merge the two sorted ranges in source order. Filtering never changes
      // which shadow slot a lamp points at or the order of float additions.
      var a = 0xffffffffu;
      var b = 0xffffffffu;
      if (local < span.y) { a = clusters.entries[span.x+local]; }
      if (globalIndex < span.z) { b = clusters.entries[1u+globalIndex]; }
      i = min(a,b);
      if (a < b) { local++; } else { globalIndex++; }
    }
    let lamp = lights[i];
    ${o==="points"?`
    let delta = lamp.origin.xyz - world;
    let d2 = max(dot(delta,delta),0.000001);
    let range = lamp.energy.w;
    var power = lamp.energy.rgb / d2;
    if (range > 0.) {
      let r2 = d2 / (range*range);
      if (r2 >= 1.) { continue; }
      power *= max(1. - r2*r2,0.);
    }
    result.direct += surfaceResponse(power,unit(delta),n,v,diffuse,lobe,rough*rough*rough*rough);`:`
    ${s?"if (lamp.axis.w < 0. && (u32(-lamp.axis.w) & u32(max(u.normal[3].z,0.))) != 0u) { continue; }":""}
    if (lamp.origin.w == 3.) {
      let skyWeight = saturate(0.5 + 0.5*dot(n,lamp.axis.xyz));
      hemisphere += mix(lamp.origin.xyz,lamp.energy.rgb,skyWeight);
      continue;
    }
    let panel=lamp.origin.w==4.;
    let shadowInfo = getShadow(lamp,world,geometric,receive && !panel);
    result.visibility *= shadowInfo.x;
    result.level = max(result.level,shadowInfo.y);
    result.direct += shadowInfo.x * directLight(lamp,world,n,v,geometric,receive,${a?"substrate":"diffuse"},lobe,rough*rough*rough*rough${r?",coat":""}${t?",fabric":""});
    if(panel) { result.visibility*=panelVisibility; }`}
  }`:uy(o)}
  ${n?"diffuse *= diffuseAO;":""}
  ${o==="full"&&s?`// A valid black sample suppresses the probe and global diffuse only.
  var probe=vec4f(0.,0.,0.,1.);
  if (u.normal[3].z >= 0. || probeGrid[0].w != 2.) { probe=probeDiffuse(world,n); }`:o==="full"?"let probe=probeDiffuse(world,n);":"let probe=vec4f(0);"}
  var diffuseLoss = lobe.diffuseF0;
  let localBase = ${o==="full"?"reflectionBase()":"0u"};
  if (u.environment.x > 0. || localBase>0u) {
    // Keep the original scale and order of operations for unprobed scenes.
    let globalGain = select(1.,u.environment.x,localBase>0u);
    let gain = select(u.environment.x,1.,localBase>0u);
    var irradiance = vec3f(0);
    if (probe.w == 0.) { irradiance = textureSampleLevel(env,envSampler,envUV(n),f32(textureNumLevels(env)-1u)).rgb*globalGain; }
    let reflection = ${t?"fabricReflection(n,v,rough,fabric)":"vec4f(reflect(-v,n),rough)"};
    let globalSpec = textureSampleLevel(env,envSampler,envUV(reflection.xyz),envLOD(reflection.w)).rgb*globalGain;
    let radiance = ${o==="full"?"localReflection(localBase,world,reflection.xyz,reflection.w,globalSpec)":"globalSpec"};
    let brdf = textureSampleLevel(lut,lutSampler,vec2f(nv,reflection.w),0.);
    // Reserve the split-sum integral before diffuse and sheen. F0 alone
    // double counts specular energy for smooth grazing-angle surfaces.
    ${i?"var":"let"} specEnergy = saturate(lobe.f0*brdf.x+lobe.f90*brdf.y);
    ${i?`
    if (film.x > 0.) {
      specEnergy = mix(specEnergy,spectral*saturate(brdf.x+brdf.y),film.x);
      diffuseLoss = mix(diffuseLoss,spectral,film.x);
    }`:""}
    diffuseLoss = max(diffuseLoss,specEnergy);
    let specAO=specularVisibility(nv,rough,occlusion,brdf.w);
    specVisibility=specAO;
    if(brdf.z==0. && brdf.w>.5) {
      result.indirect = (irradiance*diffuse*(1.-diffuseLoss) + radiance*specEnergy)*gain*occlusion;
    } else {
      let extra=multipleScattering(specEnergy,brdf,lobe.f0,lobe.f90);
      diffuseLoss=max(diffuseLoss,specEnergy+extra);
      var bounce=select(irradiance*gain,probe.rgb,probe.w>0.);
      ${o==="full"?"if(localBase>0u && probe.w==0. && brdf.z>0.) { bounce=localReflection(localBase,world,n,1.,bounce); }":""}
      result.indirect=irradiance*diffuse*(1.-diffuseLoss)*gain*occlusion +
        radiance*specEnergy*gain*specAO + bounce*extra*occlusion;
    }
    indirectSpecular=radiance*specEnergy*gain*specAO;
    ${t?`
    indirectSpecular*=fabric.baseWeight;
    let sheenIBL = irradiance*fabric.color*fabric.albedo*gain*occlusion;
    result.indirect = result.indirect*fabric.baseWeight + sheenIBL;`:""}
    ${r?`
    let coatRay = reflect(-v,coat.normal);
    let coatRadiance = localReflection(localBase,world,coatRay,coat.rough,
      textureSampleLevel(env,envSampler,envUV(coatRay),envLOD(coat.rough)).rgb*globalGain);
    let coatBRDF = textureSampleLevel(lut,lutSampler,vec2f(coat.nv,coat.rough),0.).rg;
    let coatEnergy = coat.strength*saturate(0.04*coatBRDF.x+coatBRDF.y);
    let coatWeight = min(coat.baseWeight,1.-coatEnergy);
    let coatResult=coatRadiance*coatEnergy*gain*specularVisibility(coat.nv,coat.rough,occlusion,brdf.w);
    result.indirect = result.indirect*coatWeight + coatResult;
    indirectSpecular = indirectSpecular*coatWeight + coatResult;`:""}
  }
  let ambient = (hemisphere/PI + probe.rgb*(1.-diffuseLoss))*diffuse;
  ${t?`
  let sheenAmbient = (hemisphere/PI + probe.rgb)*fabric.color*fabric.albedo;
  result.indirect += (ambient*fabric.baseWeight + sheenAmbient)*occlusion`:"result.indirect += ambient*occlusion"}${r?"*coat.baseWeight":""};
  return result;
}

fn outputColor(color: vec4f, surface: Surface, light: Lighting, n: vec3f, geometric: vec3f,
               depth: f32, occlusion: f32, exposure: f32) -> vec4f {
  var rgb = color.rgb;
  var alpha = color.a;
  switch u32(u.flags.z) {
    case 1u: { rgb = n*0.5 + 0.5; }
    case 2u: { rgb = vec3f(surface.roughness); }
    case 3u: { rgb = light.direct; }
    case 4u: { rgb = light.indirect; }
    case 5u: { rgb = vec3f(depth); }
    case 6u: { rgb = vec3f(surface.metalness); }
    case 7u: { rgb = vec3f(light.visibility); alpha = 1.; }
    case 8u: { rgb = (0.55 + 0.45*cos(vec3f(0,2,4)+light.level*2.))*(0.4+0.6*light.visibility); }
    case 9u: { rgb = surface.color; }
    case 10u: { rgb = geometric*0.5 + 0.5; }
    case 11u: { rgb = surface.emissive; }
    case 12u: { rgb = vec3f(occlusion); }
    case 13u: { rgb = vec3f(0); }
    case 14u: { rgb = shadowTaps; alpha = 1.; }
    case 15u: { rgb = vec3f(shadowRadius); alpha = 1.; }
    case 16u: { rgb = indirectSpecular; }
    case 17u: { rgb = max(light.indirect-indirectSpecular,vec3f(0)); }
    case 18u: { rgb = vec3f(specVisibility); }
    default: { rgb *= exposure; }
  }
  return vec4f(rgb,select(1.,alpha,u.flags.w > 0.));
}
`,Nh=`
${Di}
struct ViewData {
  clipToRelative: mat4x4f, relativeToClip: mat4x4f,
  eye: vec4f, viewDir: vec4f, environment: vec4f, flags: vec4f,
}
@group(0) @binding(0) var<uniform> u: ViewData;
${Gh}
@group(0) @binding(3) var g0: texture_2d<f32>;
@group(0) @binding(4) var g1: texture_2d<f32>;
@group(0) @binding(6) var g3: texture_2d<f32>;
@group(0) @binding(7) var depthTexture: texture_depth_2d;
@group(0) @binding(8) var env: texture_2d<f32>;
@group(0) @binding(9) var lut: texture_2d<f32>;
@group(0) @binding(10) var envSampler: sampler;
@group(0) @binding(11) var lutSampler: sampler;

@vertex fn fullscreen(@builtin(vertex_index) id: u32) -> @builtin(position) vec4f {
  return vec4f(select(-1.,3.,id==1u),select(-1.,3.,id==2u),0.,1.);
}
`,hy=`
${Nh}
@group(0) @binding(1) var<storage,read> lights: array<Light>;
@group(0) @binding(5) var g2: texture_2d<f32>;
${zh(1)}
${jh(!1,!1,!1,!1,!1,!0)}

@fragment fn shadePixel(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(pos.xy);
  let emission = textureLoad(g2,pixel,0);
  if (emission.w < 0.5) { discard; }
  let size = vec2f(textureDimensions(depthTexture,0));
  let depth = textureLoad(depthTexture,pixel,0);
  shadowPixel = vec3f(pos.xy,depth);
  // Pixel centers already include the half-pixel offset. WebGPU NDC depth is 0..1.
  let ndc = vec3f(pos.xy/size*vec2f(2,-2) + vec2f(-1,1),depth);
  let h = u.clipToRelative * vec4f(ndc,1);
  let relative = h.xyz/h.w;
  let world = relative + u.eye.xyz;
  if (u.flags.z == 13.) {
    let clip = u.relativeToClip * vec4f(relative,1);
    let error = abs(clip.xyz/clip.w - ndc);
    return vec4f(error.xy*size*0.5,error.z*10000.,1.);
  }
  let base = textureLoad(g0,pixel,0);
  let params = textureLoad(g1,pixel,0);
  let surface = Surface(base.xyz,params.z,base.w,emission.xyz);
  let n = decodeNormal(params.xy);
  let geometric = decodeNormal(textureLoad(g3,pixel,0).xy);
  let ao = screenAO(pixel);
  let occlusion = params.w * ao;
  let light = illuminate(surface,world,-relative,n,geometric,emission.w > 1.5,
    select(occlusion,params.w,u.environment.w > 0.),pos.xyz,select(1.,ao,u.environment.w > 0.));
  var rgb = light.direct + light.indirect + surface.emissive;
  if (u.flags.z == 0.) { rgb = applyFog(rgb,relative,u.eye,u.viewDir.xyz); }
  return outputColor(vec4f(rgb,1),surface,light,n,geometric,depth,occlusion,1.);
}
`,dy=`
${Di}
const PI=3.14159265359;
${Rh(1)}
${Bh}
struct VolumeView {
  inverse: mat4x4f, eye: vec4f, viewDir: vec4f, flags: vec4f, size: vec4f
}
@group(0) @binding(0) var<uniform> u:VolumeView;
@group(0) @binding(1) var<storage,read> lights:array<Light>;
@group(0) @binding(14) var<storage,read_write> fogData:FogData;
${xh}
${Lh}
${bo}

fn illumination(pixel:vec2f,p:vec3f,depth:f32) -> vec3f {
  let span=clusterSpan(pixel,u.eye.xyz-p);
  var sun=false;
  var incoming=vec3f(0.);
  for (var i=0u;i<span.y+span.z;i++) {
    var index=i;
    if (span.x>0u) {
      if (i<span.z) { index=clusters.entries[1u+i]; }
      else { index=clusters.entries[span.x+i-span.z]; }
    }
    let lamp=lights[index];
    if (!sun && lamp.origin.w==0. && fogData.params.w>0.) {
      sun=true;
      var visibility=1.;
      if (lamp.cone.w>0.) {
        visibility=fogVisibility(u32(lamp.cone.z),u32(lamp.cone.z+lamp.cone.w),p,depth);
      }
      incoming+=lamp.energy.rgb*(fogData.params.w*visibility*cloudSun(lamp,p)*panelTransmission(lamp,p));
    }
    if ((lamp.origin.w==1. || lamp.origin.w==2.) && fogData.colorMode.w<0.) {
      incoming+=lamp.energy.rgb*(-fogData.colorMode.w*fogIncident(lamp,p));
    }
  }
  return fogData.colorMode.rgb+incoming/(4.*PI);
}

// Each invocation owns a whole ray, including all history reads and writes.
@compute @workgroup_size(8,8)
fn integrate(@builtin(global_invocation_id) id:vec3u) {
  let dim=fogData.rows[5];
  if (any(id.xy>=vec2u(dim.xy))) { return; }
  let uv=(vec2f(id.xy)+.5)/dim.xy;
  let ndc=uv*vec2f(2,-2)+vec2f(-1,1);
  let a=u.inverse*vec4f(ndc,0,1);
  let b=u.inverse*vec4f(ndc,1,1);
  let dir=normalize(b.xyz*a.w-a.xyz*b.w);
  let slope=dir/max(1e-6,-dot(dir,u.viewDir.xyz));
  let start=select(u.eye.xyz,a.xyz/a.w+slope*dot(a.xyz/a.w-u.eye.xyz,u.viewDir.xyz),u.eye.w>0.);
  let dz=dim.w/dim.z;
  var radiance=vec3f(0.);
  var prev=1.;
  for (var z=0u;z<u32(dim.z);z++) {
    let end=(f32(z)+1.)*dz;
    let mid=(f32(z)+u.size.z)*dz;
    let t=heightTransmittance(length(slope)*end,start.y,start.y+slope.y*end);
    radiance+=(prev-t)*illumination(uv*u.size.xy,start+slope*mid,mid);
    prev=t;
    let index=6u+(id.x+id.y*u32(dim.x))*u32(dim.z)+z;
    var current=vec4f(radiance,t);
    if (u.size.w>0.) { current=mix(current,fogData.rows[index],u.size.w); }
    fogData.rows[index]=current;
  }
}
`,Oa=144,sn=128,rn=[.5,.25,.75,.125,.875,.375,.625,.5];class vr{constructor(e){this.device=e}device;buffer;uniform;pipeline;signature;samples=0;submitted=!1;commit(){this.submitted=!0}owner;camera;scene;layout;uploaded=0;stats=null;static supported(e){return Math.min(e.maxStorageBuffersPerShaderStage,e.maxStorageBuffersInFragmentStage??1/0)>=7}get bytes(){return(this.uniform?.size??0)+(this.buffer?.size??0)}reset(){this.signature=void 0,this.owner=this.camera=this.scene=void 0,this.samples=0}prepare(e,t,s,i,n,a,o,c,l){this.uploaded=0,this.stats=null;const f=e?.fog;if(!e||!(f instanceof fs)||!f.volume||!f.density){this.dispose();return}const{tileSize:u,slices:h,distance:p,maxBytes:d,temporal:m}=f.volume;if(!Number.isSafeInteger(u)||u<1||!Number.isSafeInteger(h)||h<2||h>256||!Number.isSafeInteger(d)||d<0||!(Math.fround(p)>0&&Number.isFinite(Math.fround(p))))throw RangeError("Invalid fog volume options");const g=Math.ceil(s.width/u),v=Math.ceil(s.height/u),y=Oa+g*v*h*16,w=vr.supported(this.device.limits)?f.bounds?"bounded":t instanceof gr||t instanceof cs?y+sn>d?"budget":y>Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize)?"device":null:"projection":"device";if(w){this.dispose(),this.stats={width:g,height:v,slices:h,bytes:0,samples:0,reason:w};return}this.buffer?.size!==y&&(this.dispose(),this.buffer=le(this.device,"transient",{size:y,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.uniform=le(this.device,"parameters",{size:sn,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));const x=new Float32Array(Oa/4),b=new Me().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);x.set(i),x[15]=1,x.set(b.elements,16),x.set([g,v,h,p],32);const S=new Float32Array(sn/4),M=t.matrixWorld.elements;if(!b.tryInvert())throw RangeError("Invalid fog projection");S.set(b.elements),S.set([M[12],M[13],M[14],+(t instanceof cs),M[8],M[9],M[10],0,0,a,0,0,s.width,s.height],16);const k=m&&!c&&!l;if(this.submitted||this.reset(),this.submitted=!1,k){const z=new Float32Array(x.length+S.length+n.length);z.set(x),z.set(S,x.length),z.set(n,x.length+S.length),(this.owner!==o||this.scene!==e||this.camera!==t||this.signature?.length!==z.length||!z.every((R,B)=>R===this.signature[B]))&&(this.samples=0),this.scene=e,this.owner=o,this.camera=t,this.signature=z}else this.reset();const E=this.samples;S[30]=rn[E%rn.length],S[31]=E===rn.length?1:E/(E+1),this.samples=Math.min(E+1,rn.length),this.device.queue.writeBuffer(this.buffer,0,x),this.device.queue.writeBuffer(this.uniform,0,S),this.uploaded=Oa+sn,this.stats={width:g,height:v,slices:h,bytes:this.bytes,samples:this.samples,reason:w}}encode(e,t,s,i,n){if(!this.buffer)return;const a=this.device;if(!this.pipeline){const l=GPUShaderStage.COMPUTE;this.layout=a.createBindGroupLayout({entries:[{binding:0,visibility:l,buffer:{}},{binding:1,visibility:l,buffer:{type:"read-only-storage"}},{binding:12,visibility:l,buffer:{type:"read-only-storage"}},{binding:14,visibility:l,buffer:{type:"storage"}}]}),this.pipeline=a.createComputePipeline({layout:a.createPipelineLayout({bindGroupLayouts:[this.layout,n]}),compute:{module:a.createShaderModule({code:pc(dy,n),label:"Fog grid"}),entryPoint:"integrate"}})}const o=a.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:this.uniform}},{binding:1,resource:{buffer:t}},{binding:12,resource:{buffer:s}},{binding:14,resource:{buffer:this.buffer}}]}),c=e.beginComputePass({label:"Fog grid"});c.setPipeline(this.pipeline),c.setBindGroup(0,o),c.setBindGroup(1,i),c.dispatchWorkgroups(Math.ceil(this.stats.width/8),Math.ceil(this.stats.height/8)),c.end()}dispose(){this.reset(),F(this.buffer),F(this.uniform),this.buffer=this.uniform=void 0}}class py{constructor(e){this.device=e,this.volume=new vr(e)}device;current=new Float32Array(vi/4);previous=new Float32Array(vi/4);skyData=new Float32Array(48);product=new Me;fogBuffer;skyBuffer;viewBuffer;viewKey="";pipelines=new Map;groups=new Map;uploaded=0;skyDraws=0;volume;allocate(e){return le(this.device,"parameters",{size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}get fog(){return this.volume.buffer??this.uniformFog}get uniformFog(){return this.fogBuffer??=le(this.device,"parameters",{size:vi,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}get count(){return this.pipelines.size}get bytes(){return this.volume.bytes+(this.viewBuffer?.size??0)+(this.skyBuffer?.size??0)+(this.fogBuffer?.size??0)}prepare(e,t,s,i,n,a,o,c){this.uploaded=this.skyDraws=0,Tp(e?.fog??null,this.current),this.volume.prepare(e,t,s,this.current,i,n,a,o,c),this.uploaded+=this.volume.uploaded;const l=e?.sky&&ip.get(e.sky);if((l?.allocationKey??"")!==this.viewKey){if(F(this.viewBuffer),this.viewBuffer=void 0,this.groups.clear(),l){const{data:f}=l.image;this.viewBuffer=le(this.device,"parameters",{size:f.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.viewBuffer,0,f.buffer,f.byteOffset,f.byteLength),this.uploaded+=f.byteLength}this.viewKey=l?.allocationKey??""}if(e?.sky){Vv(e.sky,e.backgroundIntensity,t,this.product,this.skyData),this.skyData[23]=s.width,this.skyData[27]=s.height;const f=e.sky.clouds;if(f){const{bottom:h,top:p,scale:d,coverage:m,offset:g=[0,0]}=f,v=t.matrixWorld.elements,y=np.get(e.sky);if(this.skyData.set([v[12],v[13],v[14],+(t instanceof cs),h,p,d,m,g[0],g[1],y??0,+(y!==void 0)],36),!this.skyData.every(Number.isFinite)||!(this.skyData[41]>this.skyData[40]&&this.skyData[42]>0&&m>=0&&m<=1))throw RangeError("Invalid cloud layer")}const u=f?48:36;this.skyBuffer?.size!==u*4&&(F(this.skyBuffer),this.skyBuffer=this.allocate(u*4),this.groups.clear()),this.device.queue.writeBuffer(this.skyBuffer,0,this.skyData,0,u),this.uploaded+=u*4}else this.skyBuffer&&(F(this.skyBuffer),this.skyBuffer=void 0,this.groups.clear());if(this.current.some((f,u)=>f!==this.previous[u])){const f=this.current[11]||this.previous[11]?16:8;this.device.queue.writeBuffer(this.uniformFog,0,this.current,0,f),this.previous.set(this.current),this.uploaded+=f*4}}drawSky(e,t,s,i=1){if(!this.skyBuffer)return;const n=this.skyBuffer.size===192,a=t+"/"+i+"/"+s+"/"+n+"/"+!!this.viewBuffer;let o=this.pipelines.get(a);if(!o){const l=this.device.createShaderModule({label:"Analytic sky",code:Xv(n,!!this.viewBuffer)});o=this.device.createRenderPipeline({label:"Analytic sky",layout:"auto",vertex:{module:l,entryPoint:"fullscreen"},fragment:{module:l,entryPoint:"background",targets:[{format:t}]},multisample:{count:i},depthStencil:s?{format:"depth32float",depthWriteEnabled:!1,depthCompare:"always"}:void 0}),this.pipelines.set(a,o)}let c=this.groups.get(o);c||(c=this.device.createBindGroup({layout:o.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.skyBuffer}},...this.viewBuffer?[{binding:1,resource:{buffer:this.viewBuffer}}]:[]]}),this.groups.set(o,c)),e.setPipeline(o),e.setBindGroup(0,c),e.draw(3),this.skyDraws++}clearPrograms(){this.pipelines.clear(),this.groups.clear()}dispose(){this.clearPrograms(),this.volume.dispose(),F(this.fogBuffer),F(this.viewBuffer),this.viewBuffer=void 0,this.viewKey="",F(this.skyBuffer),this.fogBuffer=this.skyBuffer=void 0,this.previous.fill(0)}}function Gn(r){return r.debugView==="shadowSamples"||r.debugView==="shadowRadius"}function gy(r,e,t,s,i,n){const a=Math.max(r,t),o=Math.max(r,s),c=a*o*4,l=c*(e+1),f=Math.max(a,o)>n.maxTextureDimension2D?"dimension":e>=n.maxTextureArrayLayers?"layers":l<=i?null:"bytes";return{width:a,height:o,layer:e,bytes:c,requiredBytes:l,limit:f}}const Vh=`
struct PoseData {
  bind: mat4x4f,
  back: mat4x4f,
  vertexCount: u32,
  morphCount: u32,
  skinned: u32,
  morphBase: u32,
  weights: array<f32>,
}
struct PosedVertex {
  position: vec3f,
  normal: vec3f,
  tangent: vec4f,
}
fn poseDirection(v: vec3f) -> vec3f {
  return v * inverseSqrt(max(dot(v,v), 1e-20));
}
`;function Mo(r,e,t){return`
fn ${r}(vertex: u32, position: vec3f, normal: vec3f, tangent: vec4f) -> PosedVertex {
  if (${e}.vertexCount == 0u) { return PosedVertex(position, normal, tangent); }
  var p = position;
  var n = normal;
  var t = tangent.xyz;
  var handedness = tangent.w;
  for (var i = 0u; i < ${e}.morphCount; i++) {
    let w = ${e}.weights[i];
    let offset = ${e}.morphBase + (i * ${e}.vertexCount + vertex) * 3u;
    p += w * deformData[offset].xyz;
    n += w * deformData[offset + 1u].xyz;
    t += w * deformData[offset + 2u].xyz;
  }
  if (${e}.skinned != 0u) {
    let ids = vec4u(deformData[2u * vertex]);
    let weight = deformData[2u * vertex + 1u];
    let blended = ${t}[ids.x] * weight.x + ${t}[ids.y] * weight.y
                + ${t}[ids.z] * weight.z + ${t}[ids.w] * weight.w;
    let local = ${e}.back * blended * ${e}.bind;
    p = (local * vec4f(p, 1)).xyz;
    t = (local * vec4f(t, 0)).xyz;
    let a = local[0].xyz;
    let b = local[1].xyz;
    let c = local[2].xyz;
    let cofactor = mat3x3f(cross(b,c), cross(c,a), cross(a,b));
    let orientation = sign(dot(a, cofactor[0]));
    // Singular blends have no inverse. A zero normal triggers the geometric
    // derivative fallback in the forward fragment shader.
    n = (cofactor * n) * orientation;
    handedness *= orientation;
  }
  n = poseDirection(n);
  t = poseDirection(t - n * dot(n, t));
  return PosedVertex(p, n, vec4f(t, handedness));
}
`}const my=Vh+`
@group(2) @binding(0) var<storage,read> pose: PoseData;
@group(2) @binding(1) var<storage,read> joints: array<mat4x4f>;
@group(2) @binding(2) var<storage,read> deformData: array<vec4f>;
`+Mo("deformVertex","pose","joints");class On{constructor(e){this.device=e,this.layout=e.createBindGroupLayout({entries:On.entries()}),this.empty=this.allocate(160);try{this.rigid=this.bind(this.empty,this.empty,this.empty)}catch(t){throw F(this.empty),t}}device;layout;shapes=new Map;palettes=new Map;instances=new Map;empty;rigid;frame=0;disposed=!1;bytes=0;uploaded=0;poseUploads=0;poseReuses=0;reuse=!1;poses=new Map;resolved=new Map;palette(e){let t=e;if(this.reuse){const s=this.resolved.get(e);if(s)t=s;else{const i=new Uint32Array(e.boneMatrices.buffer);let n=2166136261;for(const o of i)n=Math.imul(n^o,16777619);const a=this.poses.get(n)??[];t=a.find(o=>{const c=new Uint32Array(o.boneMatrices.buffer);return c.length===i.length&&c.every((l,f)=>l===i[f])})??e,t===e?(a.push(t),this.poses.set(n,a)):this.poseReuses++,this.resolved.set(e,t)}}return this.shared(this.palettes,t,t.boneMatrices,t.version)}static entries(){return[0,1,2].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}))}allocate(e){if(e>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("蒙皮或形变缓冲超过设备上限");const t=le(this.device,"deformation",{size:e,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.bytes+=e,t}bind(e,t,s){return this.device.createBindGroup({layout:this.layout,entries:[e,t,s].map((i,n)=>({binding:n,resource:{buffer:i}}))})}upload(e,t){this.device.queue.writeBuffer(e,0,t),this.uploaded+=t.byteLength}release(e,t){const s=e.get(t);s&&(e.delete(t),s.unsubscribe?.(),this.bytes-=s.buffer.size,F(s.buffer))}releaseShared(e,t){const s=e.get(t);if(s){for(const[i,n]of this.instances)(n.shape===s.buffer||n.palette===s.buffer)&&this.release(this.instances,i);this.release(e,t)}}shared(e,t,s,i){let n=e.get(t);if(n&&n.buffer.size!==s.byteLength&&(this.releaseShared(e,t),n=void 0),!n){const a=this.allocate(s.byteLength),o=t.onDispose(()=>this.releaseShared(e,t));n={buffer:a,frame:this.frame,version:void 0,unsubscribe:o},e.set(t,n)}return n.version!==i&&(this.upload(n.buffer,s),e===this.palettes&&this.poseUploads++,n.version=i),n.frame=this.frame,n.buffer}get(e){if(this.disposed)throw new Error("变形缓存已销毁");if(!e.hasDeformation)return this.release(this.instances,e),this.rigid;const t=ou(e.geometry,e.id);if(!t.count)return this.rigid;const s=this.shared(this.shapes,e.geometry,t.vertices,t),i=e instanceof kt?e:null,n=i?this.palette(i.skeleton):this.empty,a=e.morphTargetInfluences.length,o=144+Math.max(a,4)*4;let c=this.instances.get(e);if(!c||c.shape!==s||c.palette!==n||c.buffer.size!==o){this.release(this.instances,e);const l=this.allocate(o);try{c={buffer:l,shape:s,palette:n,version:void 0,frame:this.frame,group:this.bind(l,n,s)},this.instances.set(e,c)}catch(f){throw this.bytes-=l.size,F(l),f}}return e.poseVersion!==c.version&&(this.upload(c.buffer,ap(e,t.count,t.maxJoint)),c.version=e.poseVersion),c.frame=this.frame,c.group}beginFrame(e=!1){this.reuse=e,this.resolved.clear(),this.poses.clear(),this.poseReuses=0,this.frame++,this.uploaded=this.poseUploads=0,this.sweep(this.instances),this.sweep(this.shapes),this.sweep(this.palettes)}sweep(e){for(const[t,s]of e)s.frame<this.frame-1&&this.release(e,t)}dispose(){if(!this.disposed){this.disposed=!0,this.poses.clear(),this.resolved.clear();for(const e of this.instances.keys())this.release(this.instances,e);for(const e of this.shapes.keys())this.release(this.shapes,e);for(const e of this.palettes.keys())this.release(this.palettes,e);F(this.empty),this.bytes=0}}}const Gi=Jt({displacement:"vec4f",displacementUV:pr,vertexUser:{array:"vec4f",length:2}},"storage","Displacement"),So=Gi.size/4,vy=En(Gi),[yy,wy,by]=Gi.fields.map(r=>r.offset/4),ko=Gi.fields[2].size/4;function xy(r,e,t){const s=r.displacementMap,{displacementScale:i,displacementBias:n}=r;if(!Number.isFinite(Math.fround(i))||!Number.isFinite(Math.fround(n)))throw new RangeError("Non-finite displacement");if(!Number.isInteger(t)||t<0||t%(Gi.align/4)||t+So>e.length)throw new RangeError("Expected an aligned displacement block");if(e.fill(0,t,t+So),s){if(s.semantic!=="data"||s.channel!==0&&s.channel!==1)throw new TypeError("Displacement requires data semantics and UV0 or UV1");e.set([i,n,1,0],t+yy),zi(r,s,e,t+wy,"displacementMap")}r.vertexExtension&&Object.keys(r.vertexExtension.uniforms).length<=ko&&ia(r,e,t+by)}function ia(r,e,t){if(!Number.isInteger(t)||t<0||t+ko>e.length)throw new RangeError("Invalid vertex uniform range");const s=Object.values(r.vertexExtension?.uniforms??{});if(s.length>32||t+s.length>e.length)throw new RangeError("Invalid vertex uniform range");e.fill(0,t,t+Math.max(ko,s.length)),s.forEach(({value:i,type:n},a)=>{if(n!=="f32"||!Number.isFinite(Math.fround(i)))throw new TypeError("Expected finite f32 vertex uniforms");e[t+a]=i})}function qh(r){const e=r.vertexExtension;return e?JSON.stringify([e.wgsl,Object.keys(e.uniforms)]):""}function gc(r){const e=r.vertexExtension;return e?`
    struct VertexInput { uv0: vec2f }
    struct VertexParams { ${Object.keys(e.uniforms).map(i=>i+": f32,").join(" ")||"dummy: f32,"} }
    ${e.wgsl.replace(/\bParams\b/g,"VertexParams")}
  `:""}function mc(r,e,t,s,i=0){if(!r.vertexExtension)return e;const a=Object.keys(r.vertexExtension.uniforms).map((o,c)=>s+"["+(i+(c>>2))+"]["+(c&3)+"]").join(", ")||"0.0";return"deform("+e+", VertexInput("+t+".xy), VertexParams("+a+"))"}function My(r,e=!1){const t=gc(r),s=mc(r,"local","uv",e?"nodeParams":"u.vertexUser",e?8:0);return`
    ${t}
    fn displaceVertex(pos: vec3f, normal: vec3f, uv: vec4f) -> vec3f {
      var local = pos;
      if (u.displacement.z > 0.0) {
        let height = textureSampleLevel(t6, s6, transformUV(uv, u.displacementUV), 0.0).r;
        let direction = normal * inverseSqrt(max(dot(normal, normal), 1e-20));
        local += direction * (height * u.displacement.x + u.displacement.y);
      }
      return ${s};
    }
  `}function Wh(r){if(!r.iridescence)return;const e=[r.transmissionMap,r.thickness&&r.thicknessMap,r.diffuseRoughness&&r.diffuseRoughnessMap];let t=0;return Ws.map(s=>{if(!r[s])return-1;for(;e[t];)t++;if(t>=e.length)throw new RangeError("透射最多同时启用 3 张扩展贴图，无法绑定 "+s);return t++})}function Sy(r){if(!(r instanceof St)||!r.sheen&&!r.anisotropy)return;let e=0;return kn.map(t=>{if(!r[t]||!(t==="anisotropyMap"?r.anisotropy:r.sheen))return-1;for(;e<Tt.length&&(e>=3||r.clearcoat)&&r[Tt[e]];)e++;if(e>=Tt.length)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 "+t);return e++})}function ky(r,e){if(!(r instanceof St)||!r.iridescence)return;let t=0;return Ws.map(s=>{if(!r[s])return-1;for(;t<Tt.length&&(e?.includes(t)||(t>=3||r.clearcoat)&&r[Tt[t]]);)t++;if(t>=Tt.length)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 "+s);return t++})}function zy(r,e,t){if(!r.diffuseRoughness)return;if(!r.diffuseRoughnessMap)return-1;const s=Tt.findIndex((i,n)=>!e?.includes(n)&&!t?.includes(n)&&(!(n>=3||r.clearcoat)||!r[i]));if(s<0)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 diffuseRoughnessMap");return s}function Ey(r,e,t,s,i=!1){const{vertex:n,passes:a,managedLineOutput:o}=r.meshProgram;return`
struct MeshObject {
  mvp: mat4x4f, model: mat4x4f, reserved: array<vec4f, ${e/4-8}>
}
@group(0) @binding(0) var<storage,read> meshObjects: array<MeshObject>;
${r.bindings.layout.wgsl}
@group(1) @binding(20) var<uniform> meshParams: Params;
@group(1) @binding(0) var rawMeshMap: texture_2d<f32>;
@group(1) @binding(1) var rawMeshMapSampler: sampler;
// Forward fragments can sample the existing material map or white fallback.
fn meshSampleMap(uv:vec2f)->vec4f { return textureSample(rawMeshMap,rawMeshMapSampler,uv); }
${t?"@group(3) @binding(0) var<uniform> meshLight: mat4x4f;":""}
fn meshClip(index:u32, local:vec3f)->vec4f {
  return ${t?"meshLight * (meshObjects[index].model * vec4f(local,1.))":"meshObjects[index].mvp * vec4f(local,1.)"};
}
${o?i&&!s?`
fn meshOutputColor(color:vec4f)->vec4f {
  let c = clamp(color.rgb,vec3f(0.),vec3f(1.));
  let srgb = select(1.055*pow(c,vec3f(1./2.4))-.055,12.92*c,c<=vec3f(.0031308));
  return vec4f(srgb,color.a);
}`:"fn meshOutputColor(color:vec4f)->vec4f{return color;}":""}
${a.surface??""}
${n}
${s?a.depth:r.fragmentShader}
`}function $h(r){return`
@group(0) @binding(${r}) var<storage,read> sectionPlanes: array<array<vec4f,6>>;
fn outsideSection(slot:u32, local:vec3f) -> bool {
  for (var i=0u; i<6u; i++) {
    if (dot(sectionPlanes[slot][i],vec4f(local,1.)) < 0.) { return true; }
  }
  return false;
}`}const zf=new Map,Ry=["t0","s0","t1","s1","t2","s2","t3","s3","t4","s4","t5","s5","env","lut","envSampler","lutSampler","t6","s6","maskTex","maskSampler"].map((r,e)=>({name:r,frequency:"material",group:1,binding:e,visibility:e===16||e===17?1:2,kind:(e<12||e>=16?e%2===1:e>=14)?"sampler":"texture"}));function yn(r="",e=!1,t=!1){const s=r+(t?":scene":"")+(e?":compare":"");let i=zf.get(s);if(!i){const n=Ry.slice();for(const[a,o]of Array.from(r).entries()){const c=o==="f"?"video":o==="a"||o==="v"?"data":"target";n.push({name:c+a,frequency:"material",group:1,binding:21+a,visibility:2,kind:o==="d"?"depth":"texture",dimension:o==="a"?"2d-array":o==="v"?"3d":"2d"})}e&&n.push({name:"depthSampler",frequency:"material",group:1,binding:23,visibility:2,kind:"comparison"}),t&&n.push({name:"sceneColor",frequency:"material",group:1,binding:24,visibility:2,kind:"texture"},{name:"sceneDepth",frequency:"material",group:1,binding:25,visibility:2,kind:"depth"}),i=Yr(n,{maxBindGroups:4}),zf.set(s,i)}return i}const zo={frequency:"material",group:1,visibility:2},Eo=Yr([{...zo,binding:20,name:"lightMap",kind:"texture"},{...zo,binding:21,name:"lightSampler",kind:"sampler"}],{maxBindGroups:4}),Ro=Yr([{...zo,binding:20,name:"sceneDepth",kind:"depth"}],{maxBindGroups:4}),Wt=`
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f {
  let uv=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return vec4f(uv*2.-1.,0.,1.);
}
struct Settings { inverseProjection:mat4x4f, output:vec4f, balance:mat3x3f }
@group(0) @binding(0) var<uniform> settings: Settings;
`,By=Wt+`
@group(0) @binding(1) var depths:texture_depth_2d;
fn point(p:vec2i,size:vec2i)->vec3f {
  let uv = (vec2f(clamp(p,vec2i(0),size-1))+.5)/vec2f(size);
  let z = textureLoad(depths,clamp(p,vec2i(0),size-1),0);
  let q = settings.inverseProjection*vec4f(uv*vec2f(2,-2)+vec2f(-1,1),z,1);
  return q.xyz/q.w;
}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) f32 {
  let xy = vec2i(p.xy);
  let size = vec2i(textureDimensions(depths));
  let center = point(xy,size);
  let l = center-point(xy-vec2i(1,0),size);
  let r = point(xy+vec2i(1,0),size)-center;
  let t = center-point(xy-vec2i(0,1),size);
  let b = point(xy+vec2i(0,1),size)-center;
  let dx = select(l,r,abs(l.z)>abs(r.z) || xy.x==0);
  let dy = select(t,b,abs(t.z)>abs(b.z) || xy.y==0);
  let normal = cross(dy,dx);
  if (textureLoad(depths,xy,0)>=1. || dot(normal,normal)<1e-24) {return 1.;}
  let n = normalize(normal);
  var sum = 0.;
  for (var i=0;i<8;i++) {
    let a = f32(i)*0.78539816;
    let dir = vec2f(cos(a),sin(a));
    var weight = 0.;
    for(var j=1;j<=3;j++) {
      let tap=xy+vec2i(round(dir*f32(j*j+1)));
      if (any(tap<vec2i(0)) || any(tap>=size) || textureLoad(depths,tap,0)>=1.) {continue;}
      let v = point(tap,size)-center;
      let distanceToTap=max(length(v),1e-6);
      weight=max(weight,(dot(n,v)/distanceToTap-0.03)*(1.-smoothstep(0.,1.,distanceToTap)));
    }
    sum+=weight;
  }
  return clamp(1.-sum/6.,0.15,1.);
}
`,Oi=Wt+`
@group(0) @binding(1) var source:texture_2d<f32>;
fn pixel(p:vec2i)->vec3f {
  return textureLoad(source,clamp(p,vec2i(0),vec2i(textureDimensions(source))-1),0).rgb;
}
`,Fn=64,Py=Array.from({length:Fn},(r,e)=>{const t=Math.sqrt((e+.5)/Fn),s=e*Math.PI*(3-Math.sqrt(5));return`vec2f(${t*Math.cos(s)},${t*Math.sin(s)})`}),Ay=Oi+`
@group(0) @binding(2) var depths:texture_depth_2d;
const disk = array<vec2f,${Fn}>(${Py.join(",")});
// Negative in front of the focal plane, positive behind it. Using axial
// depth keeps an entire front-facing plane sharp, including its corners.
fn circle(xy:vec2i, size:vec2i) -> f32 {
  let z=textureLoad(depths,xy,0);
  if (z>=1.) { return 0.; }
  let uv=(vec2f(xy)+.5)/vec2f(size);
  let h=settings.inverseProjection*vec4f(uv*vec2f(2,-2)+vec2f(-1,1),z,1);
  let distance=max(-h.z/h.w,1e-6);
  return clamp(settings.output.w*(1.-settings.output.z/distance),-16.,16.);
}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  let xy=vec2i(p.xy);
  let size=vec2i(textureDimensions(depths));
  let center=textureLoad(source,xy,0);
  let coc=circle(xy,size);
  let radius=abs(coc);
  if (radius<=.5) { return center; }
  var color=center.rgb;
  var total=1.;
  for (var i=0u;i<${Fn}u;i++) {
    let offset=disk[i]*radius;
    let tap=xy+vec2i(round(offset));
    if (any(tap<vec2i(0)) || any(tap>=size)) { continue; }
    let other=circle(tap,size);
    // Keep near and far layers separate. A sharper neighbour only contributes
    // if its own blur disk reaches the destination.
    if (other*coc<=0. || abs(other)<.5) { continue; }
    let weight=smoothstep(-1.,0.,abs(other)-length(offset));
    color+=textureLoad(source,tap,0).rgb*weight;
    total+=weight;
  }
  return vec4f(color/total,center.a);
}
`,Iy=Oi+`
@group(0) @binding(2) var depths:texture_depth_2d;
@group(0) @binding(3) var motion:texture_2d<f32>;
@group(0) @binding(4) var<uniform> shutter:f32;
fn axialDepth(xy:vec2i,size:vec2i)->f32 {
  let z=textureLoad(depths,xy,0);
  if (z>=1.) { return 0.; }
  let uv=(vec2f(xy)+.5)/vec2f(size);
  let h=settings.inverseProjection*vec4f(uv*vec2f(2,-2)+vec2f(-1,1),z,1);
  return -h.z/h.w;
}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  let xy=vec2i(p.xy);
  let center=textureLoad(source,xy,0);
  let v=textureLoad(motion,xy,0);
  // Zero coverage and the negative validity marker must never become a
  // long streak from the velocity buffer's out-of-range sentinel.
  if (v.w<=0.) { return center; }
  let size=vec2i(textureDimensions(source));
  let velocity=v.xy*vec2f(size);
  let speed=length(velocity);
  let radius=min(24.,.5*shutter*speed);
  if (radius<=.5) { return center; }
  let depth=axialDepth(xy,size);
  if (depth<=0.) { return center; }
  let steps=i32(ceil(radius));
  let delta=velocity*(radius/(speed*f32(steps)));
  var color=center.rgb;
  var count=1.;
  for (var i=-steps;i<=steps;i++) {
    if (i==0) { continue; }
    let q=xy+vec2i(round(delta*f32(i)));
    if (any(q<vec2i(0)) || any(q>=size)) { continue; }
    let neighbour=textureLoad(motion,q,0);
    if (neighbour.w<=0. || abs(axialDepth(q,size)-depth)>.025*depth) { continue; }
    if (length(neighbour.xy*vec2f(size)-velocity)>max(1.,speed*.25)) { continue; }
    color+=textureLoad(source,q,0).rgb;
    count+=1.;
  }
  return vec4f(color/count,center.a);
}
`;function _h(r){return Oi+`
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  var glow = vec3f(0.);
  for(var i=-3;i<=3;i++) {
    for(var j=-3;j<=3;j++) {
      let weight = f32((4-abs(i))*(4-abs(j)))/256.;
      let c = pixel(vec2i(p.xy)+vec2i(i,j));
      glow+=max(c-1.,vec3f(0.))*weight;
    }
  }
  ${r?`
  let value=textureLoad(source,vec2i(p.xy),0);
  let halo=glow*0.35;
  // Source-over coverage for the halo. Transparent black remains untouched.
  let amount=saturate(max(halo.r,max(halo.g,halo.b)));
  return vec4f(value.rgb+halo,value.a+(1.-value.a)*amount);`:"return vec4f(pixel(vec2i(p.xy))+glow*0.35,1.);"}
}
`}const Ty=_h(!1),Ly=_h(!0),jn="(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14)";function na(r,e=!1,t,s=!1){return Oi+`
// Khronos PBR Neutral, linear sRGB input/output.
fn neutralTone(rgb:vec3f)->vec3f {
  let x=min(rgb.x,min(rgb.y,rgb.z));
  let c=rgb-select(.04,x-6.25*x*x,x<.08);
  let peak=max(c.x,max(c.y,c.z));
  if(peak<.76) { return c; }
  let mapped=1.-.0576/(peak-.52);
  return mix(vec3f(mapped),c*(mapped/peak),1./(1.+.15*(peak-mapped)));
}
// AgX base look, Rec.2020 primaries. Keep the result linear until target encoding.
fn agxTone(rgb:vec3f)->vec3f {
  let rec=mat3x3f(vec3f(.6274,.0691,.0164),vec3f(.3293,.9195,.088),vec3f(.0433,.0113,.8956))*rgb;
  let inset=mat3x3f(vec3f(.85662715,.13731897,.11189821),vec3f(.09512124,.76124199,.07679942),vec3f(.04825161,.10143904,.81130237));
  let x=saturate((log2(max(inset*rec,vec3f(1e-10)))+12.47393)/16.5);
  let sigmoid=(((((15.5*x-40.14)*x+31.96)*x-6.868)*x+.4298)*x+.1191)*x-.00232;
  let outset=mat3x3f(vec3f(1.12710058,-.14132976,-.14132976),vec3f(-.11060664,1.1578237,-.11060664),vec3f(-.01649394,-.01649394,1.2519364));
  let linear=pow(max(outset*sigmoid,vec3f(0)),vec3f(2.2));
  return saturate(mat3x3f(vec3f(1.6605,-.1246,-.0182),vec3f(-.5876,1.1329,-.1006),vec3f(-.0728,-.0083,1.1187))*linear);
}
${e?"@group(0) @binding(4) var<uniform> exposureMeter:vec4f;":""}
${r==="off"?"":"@group(0) @binding(2) var<uniform> gradingParams:vec2f;"}
${r==="grading"?`
@group(0) @binding(3) var colorLUT:texture_3d<f32>;
// Hardware linear sampling can quantize the interpolation fraction enough to
// change dark sRGB codes on small cubes. Interpolate all three axes in f32.
fn lookup(c:vec3f)->vec3f {
  let last=i32(textureDimensions(colorLUT).x)-1;
  let p=c*f32(last);
  let base=min(vec3i(p),vec3i(last-1));
  let f=p-vec3f(base);
  let c00=mix(textureLoad(colorLUT,base,0).rgb,textureLoad(colorLUT,base+vec3i(1,0,0),0).rgb,f.x);
  let c10=mix(textureLoad(colorLUT,base+vec3i(0,1,0),0).rgb,textureLoad(colorLUT,base+vec3i(1,1,0),0).rgb,f.x);
  let c01=mix(textureLoad(colorLUT,base+vec3i(0,0,1),0).rgb,textureLoad(colorLUT,base+vec3i(1,0,1),0).rgb,f.x);
  let c11=mix(textureLoad(colorLUT,base+vec3i(0,1,1),0).rgb,textureLoad(colorLUT,base+vec3i(1,1,1),0).rgb,f.x);
  return mix(mix(c00,c10,f.y),mix(c01,c11,f.y),f.z);
}`:""}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  // The output and source are always the same size.
  let pixelValue=textureLoad(source,vec2i(p.xy),0);
  ${t?"let coverage=saturate(pixelValue.a);":""}
  var c = max(pixelValue.rgb${t?"/max(coverage,1e-7)":""}*settings.output.x${e?"*exposureMeter.x":""},vec3f(0.));
  ${r==="off"?"":`
  // Elliptic falloff in normalized screen space. Work before the tone curve.
  let q=p.xy/vec2f(textureDimensions(source))*2.-1.;
  c*=1.-gradingParams.y*smoothstep(.1,1.,.5*dot(q,q));`}
  c=max(settings.balance*c,vec3f(0.));
  if (settings.output.y==3.) { c=neutralTone(c); }
  if (settings.output.y==4.) { c=agxTone(c); }
  if (settings.output.y==1.) { c=c/(1.+c); }
  if (settings.output.y==2.) { c=${jn}; }
  ${r==="grading"?`
  c=mix(saturate(c),lookup(saturate(c)),gradingParams.x);`:""}
  ${s?`
  // Linear sRGB -> Display P3 (D65). Both use the same encoding curve.
  c=mat3x3f(vec3f(.82246197,.03319420,.01708263),
            vec3f(.17753803,.96680580,.07239744),
            vec3f(0.,0.,.91051993))*c;`:""}
  ${t?"if (coverage==0.) { return vec4f(0.); }":""}
  ${t==="canvas"?`
  // Browser compositing expects display-encoded, premultiplied color.
  let rgb=saturate(c);
  let srgb=select(1.055*pow(rgb,vec3f(1./2.4))-.055,12.92*rgb,rgb<=vec3f(.0031308));
  return vec4f(srgb*coverage,coverage);`:t?"return vec4f(saturate(c),coverage);":"return vec4f(saturate(c),1.);"}
}
`}const Uy=na("off"),Cy=na("vignette"),Dy=na("grading");function Hh(r){return Oi+`
@group(0) @binding(2) var linearSampler:sampler;
fn luma(c:vec4f)->f32 {return dot(c.rgb,vec3f(.299,.587,.114))${r?"+c.a*.25":""};}
fn fetch(q:vec2i)->vec4f {
  return textureLoad(source,clamp(q,vec2i(0),vec2i(textureDimensions(source))-1),0);
}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  let xy = vec2i(p.xy);
  let c = fetch(xy);
  let m = luma(c);
  let nw = luma(fetch(xy+vec2i(-1,-1)));
  let ne = luma(fetch(xy+vec2i(1,-1)));
  let sw = luma(fetch(xy+vec2i(-1,1)));
  let se = luma(fetch(xy+vec2i(1,1)));
  let low = min(m,min(min(nw,ne),min(sw,se)));
  let high = max(m,max(max(nw,ne),max(sw,se)));
  if(high-low<max(.0312,high*.125)) {return ${r?"c":"vec4f(c.rgb,1.)"};}
  // Suppress sub-noise gradients before normalizing nearly horizontal or
  // vertical edges. Reuse the FXAA reduction floor in both shader targets.
  let noiseFloor = .0078125;
  let g = vec2f(sw+se-nw-ne,nw+sw-ne-se);
  let d = g*smoothstep(vec2f(0.),vec2f(noiseFloor),abs(g));
  let reduce = max((nw+ne+sw+se)*.03125,noiseFloor);
  let span = clamp(d/(min(abs(d.x),abs(d.y))+reduce),vec2f(-8),vec2f(8));
  let stepUV = 1./vec2f(textureDimensions(source));
  let a = (textureSampleLevel(source,linearSampler,(p.xy-span/6.)*stepUV,0.)+
           textureSampleLevel(source,linearSampler,(p.xy+span/6.)*stepUV,0.))*.5;
  let b = a*.5+(textureSampleLevel(source,linearSampler,(p.xy-span*.5)*stepUV,0.)+
           textureSampleLevel(source,linearSampler,(p.xy+span*.5)*stepUV,0.))*.25;
  // A hard switch between the two spans amplifies a one-ulp difference
  // in the filtered color. Only blend inside a narrow luminance band.
  let distanceToRange = min(luma(b)-low,high-luma(b));
  let filtered=mix(a,b,smoothstep(-noiseFloor,noiseFloor,distanceToRange));
  return ${r?"filtered":"vec4f(filtered.rgb,1.)"};
}
`}const Gy=Hh(!1),Oy=Hh(!0),Bo={frequency:"material",group:1,visibility:2},Fy=Tt.flatMap((r,e)=>[{...Bo,binding:21+2*e,name:r,kind:"texture"},{...Bo,binding:22+2*e,name:r+"Sampler",kind:"sampler"}]);function jy(r,e,t){const s=Tt.length+(e||r?kn.length:0)+(e?Ws.length:0),i=Jt({specular:"vec4f",optics:"vec4f",maps:{array:pr,length:s},...e||r?{sheen:"vec4f",anisotropy:"vec4f"}:{},...e?{film:"vec4f"}:{},...t?{diffuse:pr}:{}},"uniform","PhysicalParams"),n=Yr([{...Bo,binding:20,name:"physicalParams",kind:"uniform",minBindingSize:i.size,wgslType:"PhysicalParams"},...Fy],{maxBindGroups:4}),a=Object.fromEntries(i.fields.map(l=>[l.name,l.offset/4])),o=i.fields.find(l=>l.name==="maps").stride/4,c="struct PhysicalParams { "+En(i)+` }
`+n.wgsl;return{layout:i,resources:n,offsets:a,stride:o,wgsl:c}}const Ny=[];function vc(r,e,t){const s=(e?4:r?2:0)+Number(t);return Ny[s]??=jy(r,e,t)}const Vy=(r,e=!1,t=!1)=>`
${vc(r,e,t).wgsl}
${e?"fn filmIndex() -> f32 { return physicalParams.film.y; }":""}

// KHR_materials_specular uses linear RGB and alpha from separate slots.
// The color texture's sRGB view supplies the conversion to linear space.
fn sampleSpecular(uv: vec4f) -> vec4f {
  var intensity = physicalParams.specular.a;
  var color = physicalParams.specular.rgb;
  if (physicalParams.maps[3].row1.w > 0.) {
    let coord = transformUV(uv,physicalParams.maps[3]);
    intensity *= textureSample(specularIntensityMap,specularIntensityMapSampler,coord).a;
  }
  if (physicalParams.maps[4].row1.w > 0.) {
    let coord = transformUV(uv,physicalParams.maps[4]);
    color *= textureSample(specularColorMap,specularColorMapSampler,coord).rgb;
  }
  return vec4f(color,intensity);
}

fn physicalLobe(surface: Surface, specular: vec4f${e?", film: vec2f":""}) -> SpecularLobe {
  let ior = physicalParams.optics.x;
  let ratio = (ior-1.)/(ior+1.);
  // Divide before squaring to keep very large IORs finite. This order
  // also rounds the default 1.5 interface to Standard's f32(0.04).
  let interfaceF0 = (ratio*(ior-1.))/(ior+1.);
  let dielectric = saturate(interfaceF0*specular.rgb)*specular.a;
  let f0 = mix(dielectric,surface.color,surface.metalness);
  let f90 = mix(specular.a,1.,surface.metalness);
  // Use one peak for all dielectric diffuse channels, then retain Standard's
  // metalness blend. Neutral factors converge to the original base material.
  let peak = max(max(dielectric.r,dielectric.g),dielectric.b);
  let diffuseF0 = mix(vec3f(peak),surface.color,surface.metalness);
  return SpecularLobe(f0,f90,diffuseF0${e?",film":""},vec3f(0));
}
`,qy=`
  var coatStrength = u.range.y;
  var coatRough = u.range.z;
  var coatNormal = n;
  if (physicalParams.maps[0].row1.w > 0.) {
    let coord = transformUV(input.uv,physicalParams.maps[0]);
    coatStrength *= textureSample(clearcoatMap,clearcoatMapSampler,coord).r;
  }
  if (physicalParams.maps[1].row1.w > 0.) {
    let coord = transformUV(input.uv,physicalParams.maps[1]);
    coatRough *= textureSample(clearcoatRoughnessMap,clearcoatRoughnessMapSampler,coord).g;
  }
  if (physicalParams.optics.w > 0.) {
    let coord = transformUV(input.uv,physicalParams.maps[2]);
    let texel = textureSample(clearcoatNormalMap,clearcoatNormalMapSampler,coord);
    coatNormal = mapNormal(n,input.tangent,dx,dy,dpdx(coord),dpdy(coord),texel.xyz,physicalParams.optics.yz);
  }
  let coat = makeClearcoat(coatNormal,u.eye.xyz-input.world,coatStrength,coatRough);
`,yc={optics:"vec4f",attenuation:"vec4f",maps:{array:"mat2x4f",length:2},background:"vec4f"},Xr=Jt(yc,"uniform","TransmissionParams"),aa=Jt({...yc,diffuse:"mat2x4f"},"uniform","TransmissionParams"),Fi=Jt({...yc,diffuse:"mat2x4f",film:"vec4f",filmMaps:{array:"mat2x4f",length:2}},"uniform","TransmissionParams"),ws={frequency:"material",group:1,visibility:2},Wy=[{...ws,binding:21,name:"opaqueColor",kind:"texture"},{...ws,binding:22,name:"opaqueDepth",kind:"depth"},{...ws,binding:23,name:"transmissionMap",kind:"texture"},{...ws,binding:24,name:"transmissionSampler",kind:"sampler"},{...ws,binding:25,name:"thicknessMap",kind:"texture"},{...ws,binding:26,name:"thicknessSampler",kind:"sampler"},{...ws,binding:27,name:"sceneSampler",kind:"sampler"}];function wc(r){const e=r.size;return Yr([{...ws,binding:20,name:"glass",kind:"uniform",minBindingSize:e,wgslType:"TransmissionParams"},...Wy,...r!==Xr?[{...ws,binding:28,name:"diffuseRoughnessMap",kind:"texture"},{...ws,binding:29,name:"diffuseRoughnessSampler",kind:"sampler"}]:[]],{maxBindGroups:4})}const bc=wc(Xr),xc=wc(aa),Yh=wc(Fi),wn=["transmissionMap","thicknessMap","diffuseRoughnessMap"],Xh=["transmissionSampler","thicknessSampler","diffuseRoughnessSampler"];function $y(r){const e=t=>{const s=r[t],i=`UV(glass.filmMaps[${t}][0],glass.filmMaps[${t}][1])`;return`textureSample(${wn[s]},${Xh[s]},transformUV(uv,${i}))`};return`
fn filmIndex() -> f32 { return glass.film.y; }
fn glassFilm(uv: vec4f) -> vec2f {
  let strength = glass.film.x${r[0]<0?"":" * "+e(0)+".r"};
  let nm = ${r[1]<0?"glass.film.w":"mix(glass.film.z,glass.film.w,"+e(1)+".g)"};
  return vec2f(strength*smoothstep(0.,1.,nm),nm);
}`}function _y(r=!1,e=!1,t){const s=e?"vec3f":"vec2f";return`
${(t?Fi:e?aa:Xr).wgsl}
${(t?Yh:e?xc:bc).wgsl}
${t?$y(t):""}

fn transmissionFactors(uv: vec4f) -> ${s} {
  var factors = glass.optics.xy;
  let strengthUV = UV(glass.maps[0][0], glass.maps[0][1]);
  let thicknessUV = UV(glass.maps[1][0], glass.maps[1][1]);
  if (strengthUV.row1.w > 0.) {
    factors.x *= textureSample(transmissionMap,transmissionSampler,transformUV(uv,strengthUV)).r;
  }
  if (thicknessUV.row1.w > 0.) {
    factors.y *= textureSample(thicknessMap,thicknessSampler,transformUV(uv,thicknessUV)).g;
  }
  ${e?`let coord = UV(glass.diffuse[0], glass.diffuse[1]);
  var width = coord.row1.w;
  if (coord.row0.w >= 0.) {
    width *= textureSample(diffuseRoughnessMap,diffuseRoughnessSampler,transformUV(uv,coord)).r;
  }
  return vec3f(factors,width);`:"return factors;"}
}

// Metallic F0 and dielectric reflection stay independent of transmission.
fn physicalLobe(surface: Surface, specular: vec4f${t?", film: vec2f":""}) -> SpecularLobe {
  let f0 = mix(vec3f(specular.a),specular.rgb,surface.metalness);
  let f90 = select(surface.metalness,1.,glass.optics.z > 1.);
  return SpecularLobe(f0,f90,f0${t?",film":""},vec3f(0));
}

fn beerLambert(path: f32) -> vec3f {
  if (path <= 0. || glass.optics.w <= 0.) { return vec3f(1.); }
  let filterColor = glass.attenuation.rgb;
  // Avoid log(0) and preserve exactly opaque absorption channels.
  let opticalDepth = min(path*glass.optics.w,1e10);
  let weight = exp(log(max(filterColor,vec3f(1e-30)))*opticalDepth);
  return select(vec3f(0.),weight,filterColor > vec3f(0.));
}

fn glassEnvironment(ray: vec3f, rough: f32) -> vec3f {
  if (u.environment.x <= 0.) { return glass.background.rgb; }
  return textureSampleLevel(env,envSampler,envUV(ray),envLOD(rough)).rgb*u.environment.x;
}

// Alpha marks a hit on the already fogged opaque snapshot. An environment
// lookup has no camera-path fog and needs the same treatment as the glass.
fn glassBackground(position: vec4f, ray: vec3f, offset: vec3f, rough: f32, ior: f32) -> vec4f {
  let size = vec2f(textureDimensions(opaqueColor));
  let source = position.xy/size;
  var uv = source;
  if (ior > 1. && dot(offset,offset) > 0.) {
    // Fragment position.w is reciprocal clip W. Add the projected direction
    // in the original clip frame, including its W for perspective cameras.
    let ndc = (source-0.5)*vec2f(2.,-2.);
    let delta = (u.mvp*vec4f(offset,0.))*position.w;
    if (1.+delta.w <= 1e-6) { return vec4f(glassEnvironment(ray,rough),0.); }
    uv = (ndc+delta.xy)/(1.+delta.w)*vec2f(0.5,-0.5)+0.5;
  }
  if (any(uv < vec2f(0.)) || any(uv >= vec2f(1.))) { return vec4f(glassEnvironment(ray,rough),0.); }
  let pixel = vec2i(uv*size);
  let depth = textureLoad(opaqueDepth,pixel,0);
  if (depth >= 1. || depth <= position.z) { return vec4f(glassEnvironment(ray,rough),0.); }
  // Matched indices have no interface blur. Read the exact source texel.
  if (ior == 1.) { return vec4f(textureLoad(opaqueColor,vec2i(position.xy),0).rgb,1.); }
  let lod = rough*saturate(2.*(ior-1.))*f32(textureNumLevels(opaqueColor)-1u);
  return vec4f(textureSampleLevel(opaqueColor,sceneSampler,uv,lod).rgb,1.);
}

struct GlassTrace { radiance: vec3f, screenWeight: vec3f }
var<private> snapshotWeight: vec3f;
var<private> snapshotRadiance: vec3f;

// Fresnel reflection stays at the central index. Refraction, total
// internal reflection, projection and absorption follow each ray.
fn traceGlass(position: vec4f, v: vec3f, normal: vec3f, nv: f32, front: bool,
              rough: f32, thickness: f32, tint: vec3f, ior: f32) -> GlassTrace {
  let eta = select(ior,1./ior,front);
  let lateral = v - nv*normal;
  let sine = length(lateral)*eta;
  if (sine > 1.) { return GlassTrace(glassEnvironment(reflect(-v,normal),rough),vec3f(0.)); }
  let direction = select(-unit(lateral)*sine-normal*sqrt(max(0.,1.-sine*sine)),-v,ior == 1.);
  // March by the authored local distance, absorb over the world path.
  let inverse = transpose(mat3x3f(u.normal[0].xyz,u.normal[1].xyz,u.normal[2].xyz));
  let displacement = unit(inverse*direction)*thickness;
  let path = length((u.model*vec4f(displacement,0.)).xyz);
  let behind = glassBackground(position,direction,displacement,rough,ior);
  let throughput = tint*beerLambert(path);
  return GlassTrace(throughput*behind.rgb,throughput*behind.a);
}

fn illuminateGlass(surface: Surface, input: Varyings, n: vec3f, geometric: vec3f,
                   front: bool, occlusion: f32, factors: ${s}${t?", film: vec2f":""}) -> Lighting {
  let ior = glass.optics.z;
  let ratio = (ior-1.)/(ior+1.);
  let f0 = ratio*ratio;
  let toEye = u.eye.xyz-input.world;
  // EON depends nonlinearly on albedo. Apply 1-transmission to the
  // completed diffuse lobe, keeping the source color for interreflection.
  ${e?"":"var residual = surface; residual.color *= 1.-factors.x;"}
  var light = illuminate(${e?"surface":"residual"},input.world,toEye,n,geometric,u.viewDir.w > 0.,occlusion,
                         input.position.xyz,vec4f(surface.color,f0)${t?",film":""}${e?",factors.z,1.-factors.x":""});
  let amount = factors.x*(1.-surface.metalness);
  if (amount <= 0.) { return light; }

  let v = viewDirection(toEye);
  let normal = select(-n,n,dot(n,v)>=0.);
  let nv = saturate(dot(normal,v));
  let bare = select(0.,f0+(1.-f0)*pow(1.-nv,5.),ior > 1.);
  ${t?`// Transmission carries only the dielectric component. Its coating
  // reflects a spectral fraction of incident light before volume absorption.
  var reflected = vec3f(bare);
  if (film.x > 0.) {
    reflected = mix(reflected,filmFresnel(vec3f(f0),nv,film.y),film.x);
  }`:"let reflected = bare;"}
  let rough = saturate(surface.roughness);
  var transmitted = traceGlass(input.position,v,normal,nv,front,rough,factors.y,surface.color,ior);
  ${r?`if (factors.y > 0. && ior > 1.) {
    let red = traceGlass(input.position,v,normal,nv,front,rough,factors.y,surface.color,glass.attenuation.w);
    let blue = traceGlass(input.position,v,normal,nv,front,rough,factors.y,surface.color,glass.background.w);
    transmitted.radiance.r = red.radiance.r;
    transmitted.radiance.b = blue.radiance.b;
    transmitted.screenWeight.r = red.screenWeight.r;
    transmitted.screenWeight.b = blue.screenWeight.b;
  }`:""}
  let weight = amount*(1.-reflected);
  let radiance = weight*transmitted.radiance;
  snapshotWeight = weight*transmitted.screenWeight;
  snapshotRadiance = select(vec3f(0.),radiance,snapshotWeight!=vec3f(0.));
  light.indirect += radiance;
  return light;
}
`}const Mc=`fn transformUV(coords: vec4f, m: UV) -> vec2f {
  let v = vec3f(select(coords.xy,coords.zw,m.row0.w > 0.5),1);
  return vec2f(dot(m.row0.xyz,v),dot(m.row1.xyz,v));
}`,xs=["map","roughnessMap","metalnessMap","normalMap","emissiveMap","aoMap"],Sc=Jt({maps:{array:pr,length:xs.length}},"storage","MaterialMaps"),oa=Jt({reference:"vec4f",range:"vec4f",maskUV:pr},"storage","DistanceRows"),Hy=Jt({lightUV:pr,maskUV:pr},"storage","LightRows"),bn=88,Yy=Sc.fields[0].stride/4,Kh=bn+Sc.size/4,fr=Kh+So,Xy=fr+oa.fields[1].offset/4+1,Ky=fr+oa.fields[2].offset/4,bi=fr+oa.size/4;function Ef(r,e=!0,t,s=!1,i=!1,n=!1){const a=r instanceof ls,o=r.blending==="additive",c=Sv(r),l=r.transparent&&r.premultipliedAlpha,f=a&&e&&r.softDistance>0,u=r instanceof Ne?r:void 0;if(u&&(n=!1),n&&s)throw new Error("Mesh clipping uses the unsplit view layout");const h=r instanceof Re?r.extension:null,p=Si(h),d=p?.outputs??[],m=p?.maps??[],g=p?.attributes??[],v=p?.varyings??[],y=(p?.uniformCount??0)>8||(Si(r.vertexExtension)?.uniformCount??0)>8,w=r instanceof is?r:null,x=(h??w)?.uniforms??{},b=Object.keys(x),S=w?.bindings?.layout,M=!!w?.opaqueSnapshot,k=!!w?.inputs.includes("fragmentPosition"),E=!!w?.depthCompare,z=w?.videoInput?"f":w?.dataInputs.length?w.dataInputs.map(V=>V.dimension==="3d"?"v":"a").join(""):w?.targetInputs.map(V=>V.format==="depth32float"?"d":"c").join("")??"";if(S&&b.length)throw new TypeError("不能同时指定 uniforms 和 bindings");if(b.length>8&&!p)throw new RangeError("当前版本最多支持八个标量 Uniform");const R=h?.wgsl??w?.fragmentShader??"",B=w?"custom":r instanceof Re?"standard":r instanceof ta?"normal":r instanceof ea?"depth":r instanceof Mr?"distance":r instanceof sa?"shadow":"basic",P=My(r,y),L=_r(r),C=L&&r.dispersion>0,j=L&&r.diffuseRoughness>0,I=L?Wh(r):void 0,G=!L&&Fo(r),$=!L&&jo(r),_=$?Sy(r):void 0,K=$?ky(r,_):void 0,re=$?zy(r,_,K):void 0,X=!L&&r instanceof Re&&!!r.lightMap;if((y||m.length)&&(w||L||$||X||r instanceof St))throw new RangeError("Extended node bindings require a Basic or Standard material without lightMap");if($&&X)throw new RangeError("lightMap 与扩展 Physical 参数组合超过 16 个片元采样纹理槽");const J=(n?"section:":"")+(i?"rigid:":"")+JSON.stringify([B,c,l,b,R,h?.id,h?.version,P,u?.meshProgram])+(S?":"+S.layoutKey:"")+(z?":targets:"+z:"")+(E?":compare":"")+(M?":scene":"")+(k?":frag-position":"")+(g.length?":attributes:"+g.map(V=>V.size).join(","):""),Q=t&&r instanceof Re&&!h&&!r.vertexExtension&&!G&&!$&&!L&&!X,ue=Q?xs.reduce((V,N,q)=>r[N]?V|1<<q:V,r.alphaMap?1<<xs.length:0):void 0,A=Q?t:"full",D=J+(a?":billboard":"")+(f?":soft":"")+(G?":clearcoat":"")+($?":physical":"")+(X?":lightMap":"")+(_?":fabric:"+_.join(","):"")+(L?":transmission":"")+(C?":dispersion":"")+(K?":film:"+K.join(","):"")+(re!==void 0?":diffuse:"+re:"")+(j?":roughGlass":"")+(I?":filmGlass:"+I.join(","):""),O=!n&&ue===0&&!r.vertexColors&&r.alphaTest===0&&!a;return{key:D+(O?":solidAlpha":"")+(ue!==void 0?":maps:"+ue:"")+(A==="full"?"":":light:"+A),baseKey:J,simple:c,premultiply:l,surfaceKey:D,solidAlpha:O,mapMask:ue,lighting:A,splitView:s,sections:n,rigid:i,snapshot:M,fragmentPosition:k,billboard:a,additive:o,soft:f,clearcoat:G,physical:$,fabric:_,film:K,diffuse:re,lightMap:X,transmission:L,dispersion:C,roughGlass:j,filmGlass:I,kind:B,names:b,uniforms:x,code:R,displacement:P,layout:S,targets:z,comparison:E,raw:u,varyings:v,attributes:g,wide:y,nodeMaps:m,nodeFields:d}}const Zy=r=>`
struct RigidRecord { ${r?"clip: mat4x4f, x: vec4f, y: vec4f, z: vec4f, nx: vec4f, ny: vec4f, nz: vec4f":"x: vec4f, y: vec4f, z: vec4f, tint: vec4f"} }
@group(2) @binding(0) var<storage,read> rigid: array<RigidRecord>;
@group(2) @binding(1) var<storage,read> visibleSlots: array<u32>;
@group(2) @binding(2) var<storage,read> drawCommand: array<u32>;
`;function Po(r,e=!1,t="legacy",s=!1,i=!1,n,a=!1,o=16,c=!1,l=!1){const f=e||t==="prepass";if(r.raw)return Ey(r.raw,bi,e,f,t==="srgbDisplay");const u=t==="gbuffer",h=r.clearcoat&&!f&&!u,p=r.physical&&!f&&!u,d=r.transmission&&!f&&!u,m=p?r.fabric:void 0,g=p?r.film:void 0,v=p?r.diffuse:void 0,y=r.lightMap&&!f&&!u,w=y?"u.normal[3].x,u.normal[3].y":"u.range.y,u.range.z",{kind:x,names:b,code:S,varyings:M}=r,k=r.attributes.map(({size:D},O)=>", @location("+(6+O)+") nodeAttr"+O+":"+(D===1?"f32":"vec"+D+"f")).join(""),E=r.attributes.map(({size:D},O)=>D===4?",nodeAttr"+O:",vec4f(nodeAttr"+O+",0.".repeat(4-D)+")").join(""),z=D=>r.nodeFields.includes(D),R=z("alphaTest")||z("opacity"),B=D=>"SurfaceInput(input.uv.xy,input.color.rgb,"+D+",input.world"+M.map(O=>",input."+O.name).join("")+")",P=b.length?b.map(D=>D+": f32,").join(" "):"dummy: f32,",L=b.map((D,O)=>(r.wide?"nodeParams[":"u.user[")+Math.floor(O/4)+"]["+O%4+"]").join(", ")||"0.0",C=r.layout?"materialParams":"Params("+L+")",j=yn(r.targets,r.comparison,r.snapshot).wgsl,I=r.snapshot?"FragmentInput(input.uv.xy,input.position,input.world)":r.fragmentPosition?"FragmentInput(input.uv.xy,input.position)":"FragmentInput(input.uv.xy)",{lighting:G,mapMask:$}=r,_=t==="aces"||t==="acesDisplay"||t==="srgbDisplay"||t==="linear",K=r.solidAlpha&&r.splitView&&_&&G!=="full",re=Math.min(8,o-M.length);if(M.length&&re<(K?8:r.sections?7:6))throw new RangeError("Node varyings exceed maxInterStageShaderVariables");const X=D=>u||$===void 0||!!($&1<<D),J=X(3),Q=r.sections?"if (outsideSection(input.objectIndex,input.sectionPoint)) { discard; }":"",ue=f||X(xs.length),A=xs.map((D,O)=>X(O)?`let uv${O} = transformUV(input.uv, u.maps[${O}]);
     let tex${O} = textureSample(t${O}, s${O}, uv${O});`:`let tex${O} = vec4f(1.);`).join(`
`);return`
${op.wgsl}
struct ObjectData {
  ${r.splitView?"":"mvp: mat4x4f,"} model: mat4x4f, normal: mat4x4f,
  ${fv} eye: vec4f,
  environment: vec4f, flags: vec4f, normalInfo: vec4f, viewDir: vec4f,
  user: array<vec4f, 2>, ${En(Sc)}
  ${vy}
  ${En(y?Hy:oa)}
}
${Di}
${r.soft&&!f?Ro.wgsl:""}
@group(0) @binding(0) var<storage,read> objects: array<ObjectData>;
${r.sections?$h(3):""}
${r.splitView&&!e?`struct ForwardView {
  eye: vec4f, environment: vec4f, flags: vec4f, viewDir: vec4f, clip: array<mat4x4f>,
}
@group(0) @binding(3) var<storage,read> cameraData: ForwardView;
struct CameraHeader { eye: vec4f, environment: vec4f, flags: vec4f, viewDir: vec4f }
@group(0) @binding(4) var<uniform> cameraHeader: CameraHeader;`:""}
var<private> u: ObjectData;
@group(0) @binding(1) var<storage,read> lights: array<Light>;
${t==="hdr"?Gh:""}
${j}
${y?Eo.wgsl:""}
${ue?`fn maskAlpha(uv: vec4f) -> f32 {
  return textureSample(maskTex,maskSampler,transformUV(uv,u.maskUV))[u32(u.maskUV.row1.w)];
}`:""}
${a?Zy(a==="projected"):r.rigid?"":my}
${r.wide?"@group(1) @binding(20) var<uniform> nodeParams: array<vec4f,16>;":""}
${r.rigid?"":r.displacement}
${e?"@group(3) @binding(0) var<uniform> shadowMatrix: mat4x4f;":""}
struct Varyings {
  @builtin(position) position: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) color: vec4f,
  @location(3) uv: vec4f,
  @location(4) tangent: vec4f,
  @location(5) @interpolate(flat) objectIndex: u32,${M.map((D,O)=>`
  @location(`+(re+O)+") "+D.name+": "+D.type+",").join("")}
  ${r.sections?"@location(6) sectionPoint: vec3f,":""}
  ${K?`@location(6) @interpolate(flat) surfaceData: vec4f,
  @location(7) @interpolate(flat) emission: vec4f,`:""}
}
${r.layout?r.layout.wgsl+`
@group(1) @binding(20) var<uniform> materialParams: Params;`:"struct Params { "+P+" }"}
struct SurfaceInput { uv0: vec2f, color: vec3f, normal: vec3f, position: vec3f${M.map(D=>", "+D.name+": "+D.type).join("")} }
struct FragmentInput { uv0: vec2f${r.snapshot?", position: vec4f, world: vec3f":r.fragmentPosition?", position: vec4f":""} }
${r.nodeFields.length?"var<private> node_pixel:vec2f; var<private> node_instance:f32; var<private> nodeNormalLocal:vec3f;":""}
${S}
@vertex fn vertexMain(@builtin(instance_index) instance:u32, ${s?"@location(5) slot:u32,":""}
    @builtin(vertex_index) vertexIndex:u32, @location(0) pos: vec3f, @location(1) color: vec3f,
    @location(2) normalAlpha: vec4f, @location(3) uv: vec4f, @location(4) tangent: vec4f${k}) -> Varyings {
  var o: Varyings;
  ${a?`
  o.objectIndex = drawCommand[8];
  u = objects[o.objectIndex];
  var source = instance;
  // Shadows use their own cascade visibility and the full source range.
  ${e?"":"if (drawCommand[6] == 0u) { source = visibleSlots[instance]; }"}
  let rec = rigid[source];
  ${a==="projected"?`
  let local = vec4f(pos,1.);
  let localNormal = normalAlpha.xyz;
  let localTangent = tangent;
  u.mvp = rec.clip;
  u.model = mat4x4f(vec4f(rec.x.xyz,0),vec4f(rec.y.xyz,0),vec4f(rec.z.xyz,0),vec4f(rec.x.w,rec.y.w,rec.z.w,1));
  u.normal = mat4x4f(vec4f(rec.nx.xyz,0),vec4f(rec.ny.xyz,0),vec4f(rec.nz.xyz,0),vec4f(0));
  u.base = vec4f(u.base.rgb * vec3f(rec.nx.w,rec.ny.w,rec.nz.w),u.base.a);
  `:`
  let p = vec4f(pos,1.);
  let local = vec4f(dot(rec.x,p),dot(rec.y,p),dot(rec.z,p),1.);
  let linear = transpose(mat3x3f(rec.x.xyz,rec.y.xyz,rec.z.xyz));
  let cofactor = mat3x3f(cross(linear[1],linear[2]),cross(linear[2],linear[0]),cross(linear[0],linear[1]));
  let det = dot(linear[0],cofactor[0]);
  let localNormal = (cofactor*normalAlpha.xyz)/det;
  let localTangent = vec4f(linear*tangent.xyz,tangent.w);
  u.base = vec4f(u.base.rgb * rec.tint.rgb,u.base.a${r.billboard?" * rec.tint.a":""});
  `}
  `:`
  o.objectIndex = ${s==="ordered"?"slot":s?"instance + slot":"instance"};
  u = objects[o.objectIndex];
  ${r.rigid?`let local = vec4f(pos,1);
  let localNormal = normalAlpha.xyz;
  let localTangent = tangent;`:`let posed = deformVertex(vertexIndex,pos,normalAlpha.xyz,tangent);
  let local = vec4f(displaceVertex(posed.position,posed.normal,uv),1);
  let localNormal = posed.normal;
  let localTangent = posed.tangent;`}
  `}
  ${M.length?"nodeNormalLocal = localNormal; node_instance = "+(a?"f32(source)":"u.normal[3].w")+";":""}
  ${M.map(D=>"o."+D.name+" = make"+D.name+"("+(a?"pos":"local.xyz")+",uv.xy,"+C+E+");").join(`
  `)}
  let world = u.model * local;
  o.position = ${e?"shadowMatrix * world":r.splitView?"cameraData.clip[o.objectIndex] * local":"u.mvp * local"};
  o.world = world.xyz;
  ${r.sections?"o.sectionPoint = local.xyz;":""}
  ${K?"o.surfaceData = vec4f(u.factors.xy,u.flags.w,u.viewDir.w); o.emission = u.emission;":""}
  o.normal = (u.normal * vec4f(localNormal,0)).xyz;
  o.color = u.base * mix(vec4f(1), vec4f(color, normalAlpha.w), u.flags.x);
  o.uv = ${r.billboard&&!f&&!a?"vec4f(u.user[0].xy + uv.xy * u.user[0].zw,uv.zw)":"uv"};
  o.tangent = vec4f((u.model * vec4f(localTangent.xyz,0)).xyz, localTangent.w * u.normalInfo.w);
  return o;
}
${Mc}
${f||!J?"":`
fn mapNormal(n: vec3f, tangent: vec4f, dx: vec3f, dy: vec3f, du: vec2f, dv: vec2f,
             texel: vec3f, scale: vec2f) -> vec3f {
  let det = du.x*dv.y - dv.x*du.y;
  let hasTangent = length(tangent.xyz) > 0.;
  var t = select((dx*dv.y - dy*du.y)*sign(det),tangent.xyz,hasTangent);
  t = unit(t - n*dot(n,t));
  let b = select(unit((dy*du.x - dx*dv.x)*sign(det)),cross(n,t)*tangent.w,hasTangent);
  let ts = (texel*2.-1.) * vec3f(scale,1.);
  // A collapsed UV basis has no well-defined tangent plane. Keep the
  // unperturbed normal, as a zero vector cannot round-trip through oct encoding.
  let mapped = t*ts.x + b*ts.y + n*ts.z;
  if (dot(t,t) > 1e-8 && dot(b,b) > 1e-8 && dot(mapped,mapped) > 1e-8) {
    return unit(mapped);
  }
  return n;
}`}
${p?Vy(!!m,!!g,v!==void 0):""}
${f||u?"":zh(3,G)+jh(h,p||d,!!m,y,!!g||!!r.filmGlass,!1,v!==void 0||r.roughGlass,G)}
${d?_y(r.dispersion,r.roughGlass,r.filmGlass):""}
${n==="weighted"?"struct WeightedOutput { @location(0) accum: vec4f, @location(1) opacity: f32 }":n?`@group(0) @binding(15) var opaqueDepth: texture_depth_2d;
@group(0) @binding(16) var previousDepth: texture_depth_2d;`:""}
${i?"struct SceneOutput { @location(0) color: vec4f, @location(1) normal: vec4f }":""}
${f?`@fragment fn fragmentMain(input: Varyings) {
  u = objects[input.objectIndex];
  let tex = textureSample(t0,s0,transformUV(input.uv,u.maps[0]));
  let alpha = ${x==="custom"?"shade("+I+", "+C+").a":"input.color.a * tex.a"};
  ${R?`node_pixel = input.position.xy;
  let coverageResult = apply(Surface(input.color.rgb*tex.rgb,0.,0.,vec3f(0)), ${B("normalize(input.normal)")}, ${C});`:""}
  if (alpha * maskAlpha(input.uv) ${z("opacity")?"* clamp(node_opacity,0.,1.)":""} < ${z("alphaTest")?"node_alphaTest":"u.factors.z"}) { discard; }
  ${Q}
}`:`@fragment fn fragmentMain(input: Varyings,@builtin(front_facing) front: bool) -> ${u?"GeometryOutput":i?"SceneOutput":n==="weighted"?"WeightedOutput":"@location(0) vec4f"} {
  ${K?`u.factors = vec4f(input.surfaceData.xy,0.,1.);
  u.flags.w = input.surfaceData.z;
  u.viewDir.w = input.surfaceData.w;
  u.emission = input.emission;`:"u = objects[input.objectIndex];"}
  ${r.splitView?`u.eye = cameraHeader.eye;
  u.environment = vec4f(cameraHeader.environment.xyz,u.environment.w);
  u.flags = vec4f(u.flags.x,cameraHeader.flags.yz,u.flags.w);
  u.viewDir = vec4f(cameraHeader.viewDir.xyz,u.viewDir.w);`:""}
  ${A}
  let dx = dpdx(input.world);
  let dy = dpdy(input.world);
  ${J?`let du = dpdx(uv3);
  let dv = dpdy(uv3);`:""}
  let face = select(-1.,1.,front);
  let planeNormal = unit(cross(dy,dx));
  var n = unit(input.normal) * face;
  if (length(input.normal) < 0.00001) { n = planeNormal; }
  ${p?"let specular = sampleSpecular(input.uv);":""}
  ${h&&!z("clearcoat")?p?qy:`let coat = makeClearcoat(n,u.eye.xyz-input.world,${w});`:""}
  ${y?`let blendScenario = u.normal[3].z < 0. && u.normal[3].z >= -2.;
  let lightCoord = transformUV(input.uv,u.lightUV) * vec2f(1.,select(1.,0.5,blendScenario));
  let lightDX = dpdx(lightCoord);
  let lightDY = dpdy(lightCoord);
  var baked = textureSample(lightMap,lightSampler,lightCoord).rgb;
  if (blendScenario) {
    let night = textureSampleGrad(lightMap,lightSampler,lightCoord+vec2f(0.,0.5),lightDX,lightDY).rgb;
    baked = mix(baked,night,-u.normal[3].z-1.);
  }
  baked *= u.lightUV.row1.w;`:""}
  ${J?`if (u.normalInfo.z > 0.) {
    n = mapNormal(n,input.tangent,dx,dy,du,dv,tex3.xyz,u.normalInfo.xy);
  }`:""}
  // Bilinear filtering happens in premultiplied space. Lighting and the
  // source-alpha blend stage consume straight RGB.
  var albedo = tex0;
  if (u.environment.w > 0.) { albedo = vec4f(tex0.rgb / max(tex0.a, 1e-7), tex0.a); }
  var base = input.color * albedo;
  ${x==="custom"?"base = shade("+I+", "+C+");":""}
  ${ue?"base.a *= maskAlpha(input.uv);":""}
  ${r.soft?`let obstacle = textureLoad(sceneDepth,vec2i(input.position.xy),0);
  if (obstacle < 1.) {
    let projection = u.user[1];
    let distances = vec2f(obstacle,input.position.z);
    let viewZ = (projection.y - distances * projection.w) / (projection.x - distances * projection.z);
    base.a *= clamp((viewZ.x - viewZ.y) / u.normal[3].x,0.,1.);
  }`:""}
  var surface = Surface(base.rgb, u.factors.x*tex1.g, u.factors.y*tex2.b, u.emission.rgb*tex4.rgb);
  ${x==="standard"&&S?(r.nodeFields.length?"node_pixel = input.position.xy; ":"")+"surface = apply(surface, "+B("n")+", "+C+");":""}
  ${z("opacity")?"base.a *= clamp(node_opacity,0.,1.);":""}
  ${z("normal")?"n = unit(node_normal);":""}
  ${z("clearcoat")&&h?"let coat = makeClearcoat(n,u.eye.xyz-input.world,clamp(node_clearcoat,0.,1.),u.range.z);":""}
  ${m?Qv(m):""}
  ${g?ry(g):""}
  ${v!==void 0?ty(v):""}
  ${d?"var factors = transmissionFactors(input.uv);"+(z("transmission")?" factors.x *= clamp(node_transmission,0.,1.);":""):""}
  ${d&&r.filmGlass?"let film = glassFilm(input.uv);":""}
  ${l?`// Filter GGX slope variance in screen space, bounded at silhouettes.
  let nxAA = dpdx(n);
  let nyAA = dpdy(n);
  let varianceAA = min(${l==="high"?".0025,.01":".0004,.002"}*(dot(nxAA,nxAA)+dot(nyAA,nyAA)));
  let roughAA = clamp(surface.roughness,0.,1.);
  surface.roughness = min(1.,sqrt(sqrt(roughAA*roughAA*roughAA*roughAA+varianceAA)));`:""}
  ${c?"let coverageAA = saturate(.5+(base.a-"+(z("alphaTest")?"node_alphaTest":"u.factors.z")+")/max(fwidth(base.a),.00392));":""}
  // Surface nodes and fabric maps use derivatives. Evaluate before divergent discard.
  ${Q}
  ${c?"if (coverageAA<=0.) { discard; }":r.solidAlpha&&!u?"":"if (base.a < "+(z("alphaTest")?"node_alphaTest":"u.factors.z")+") { discard; }"}
  let materialAO = mix(1.,tex5.r,u.factors.w)${z("ao")?" * clamp(node_ao,0.,1.)":""};
  ${u?`
  // G2.w = 0 for clear, 1 for unshadowed surfaces, 2 for receivers.
  return GeometryOutput(
    vec4f(surface.color,surface.metalness),
    vec4f(encodeNormal(n),surface.roughness,materialAO),
    vec4f(surface.emissive,1.+u.viewDir.w),
    encodeNormal(planeNormal)
  );`:`
  ${G==="full"?"shadowPixel = input.position.xyz;":""}
  let occlusion = materialAO${t==="hdr"?" * screenAO(vec2i(input.position.xy))":""};
  var rgb = surface.color;
  var light = Lighting(vec3f(0),vec3f(0),1.,0.);
  ${zv(r.simple)}
  ${x==="depth"?"rgb = vec3f(1.-input.position.z);":""}
  ${x==="distance"?"rgb = vec3f(saturate((distance(input.world,u.reference.xyz)-u.reference.w)*u.range.x));":""}
  ${x==="normal"?"rgb = 0.5*n + 0.5;":""}
  ${x==="standard"?`
  light = ${d?`illuminateGlass(surface,input,n,planeNormal,front,occlusion,factors${r.filmGlass?",film":""})`:`illuminate(surface,input.world,u.eye.xyz-input.world,n,planeNormal,u.viewDir.w >= 1.,occlusion,input.position.xyz${h?",coat":""}${p?",specular":""}${m?",fabric":""}${g?",film":""}${v!==void 0?",diffuseRoughness,1.":""})`};
  ${y?`if (u.normal[3].z > 0.) {
    light.direct += baked * surface.color * (1. - surface.metalness) * (0.96 / PI);
  } else {
    light.indirect += baked * surface.color * (1. - surface.metalness) * (occlusion / PI)${h?" * coat.baseWeight":""};
  }`:""}
  rgb = light.direct + light.indirect + surface.emissive${h?" * coat.baseWeight":""};`:`
  if (u.flags.z == 7. || u.flags.z == 8. || u.flags.z == 14. || u.flags.z == 15. || ${x==="shadow"}) {
    for (var i=0u; i<u32(u.flags.y); i++) {
      let shadowInfo = getShadow(lights[i],input.world,planeNormal,u.viewDir.w >= 1.);
      light.visibility *= shadowInfo.x;
      light.level = max(light.level,shadowInfo.y);
    }
  }`}
  ${z("output")?"rgb = nodeFinal("+B("n")+","+C+",rgb,light.direct,light.indirect,light.visibility);":""}
  ${x==="shadow"?"base.a *= 1. - light.visibility;":""}
  ${G==="full"&&(x==="standard"||x==="basic"||x==="custom")?d?`if (u.flags.z == 0.) {
      // Reuse the snapshot contribution unchanged. Only the residual surface
      // needs camera attenuation and the missing fraction of in-scattering.
      let medium = fogTransport(input.world-u.eye.xyz,u.eye,u.viewDir.xyz);
      rgb = rgb*medium.a + snapshotRadiance*(1.-medium.a) + medium.rgb*(1.-snapshotWeight);
    }`:"if (u.flags.z == 0.) { rgb = applyFog(rgb,input.world-u.eye.xyz,u.eye,u.viewDir.xyz); }":""}
  ${_?"var resultColor = vec4f(rgb,select(1.,base.a,u.flags.w > 0.));":`var resultColor = outputColor(vec4f(rgb,base.a),surface,light,n,planeNormal,input.position.z,occlusion,
    ${t==="legacy"&&x!=="depth"&&x!=="distance"?"u.environment.z":"1."});`}
  ${c?"resultColor.a = coverageAA;":""}
  ${r.premultiply&&!n?"resultColor=vec4f(resultColor.rgb*resultColor.a,resultColor.a);":""}
  ${n==="weighted"?`let opacity = clamp(resultColor.a,0.,1.);
  let near = 1. - input.position.z;
  let weight = max(0.01,opacity) * (0.1 + 8. * near * near * near);
  return WeightedOutput(vec4f(resultColor.rgb,1.) * (opacity * weight),opacity);`:n?`let pixel = vec2i(input.position.xy);
  if (resultColor.a <= 0. || input.position.z >= textureLoad(opaqueDepth,pixel,0)
      || input.position.z ${n==="peel"?"<=":"<"} textureLoad(previousDepth,pixel,0)) { discard; }
  return vec4f(resultColor.rgb,min(1.,resultColor.a));`:t==="srgbDisplay"?`
  let mapped = saturate(resultColor.rgb);
  let srgb = select(1.055 * pow(mapped,vec3f(1./2.4))-0.055,12.92*mapped,mapped<=vec3f(0.0031308));
  return vec4f(srgb,resultColor.a);`:t==="acesDisplay"?`
  let c = max(resultColor.rgb*u.environment.z,vec3f(0.));
  let mapped = saturate(${jn});
  let srgb = select(1.055 * pow(mapped,vec3f(1./2.4))-0.055,12.92*mapped,mapped<=vec3f(0.0031308));
  return vec4f(srgb,resultColor.a);`:t==="aces"?`
  // Match the rgba16float store and load before exposure, even on f32-only devices.
  let c = max(quantizeToF16(resultColor.rgb)*u.environment.z,vec3f(0.));
  return vec4f(saturate(${jn}),1.);`:i?"return SceneOutput(resultColor,vec4f(n,1.));":"return resultColor;"}`}
}`}
`}function Zh(r){return`
struct Matrices {
  current: mat4x4f,
  previous: mat4x4f,
  delta: mat4x4f,
  jitter: vec4f,
  ${r?"planes:array<vec4f,6>, priorPlanes:array<vec4f,6>,":""}
}
@group(0) @binding(0) var<uniform> matrices: Matrices;
fn screenVelocity(delta:vec4f,old:vec4f,inverseW:f32)->vec4f {
  if (old.w <= 0. || old.z < 0. || old.z > old.w || any(abs(old.xy) > vec2f(old.w))) {
    return vec4f(2., 2., 0., -1.);
  }
  let shift = delta.xy - (old.xy / old.w) * delta.w;
  return vec4f(shift * inverseW * vec2f(0.5, -0.5), 1. - old.z / old.w, 1.);
}
`}const Jh=Zh(!1),Jy=`
${Vh}
@group(1) @binding(0) var<storage,read> pose: PoseData;
@group(1) @binding(1) var<storage,read> joints: array<mat4x4f>;
@group(1) @binding(2) var<storage,read> deformData: array<vec4f>;
@group(1) @binding(3) var<storage,read> priorPose: PoseData;
@group(1) @binding(4) var<storage,read> priorJoints: array<mat4x4f>;
${Mo("deformCurrent","pose","joints")}
${Mo("deformPrior","priorPose","priorJoints")}
`;function Nn(r,e,t){const s=(r?.alphaTest??0)>0,i=r?.vertexExtension||s,n=t?2:1,a=o=>{const c=t?(o?"deformPrior":"deformCurrent")+"(index,local,vec3f(0.),vec4f(0.)).position":"local";return r?mc(r,c,"uv",o?"surface.prior":"surface.current"):c};return`
${Zh(e)}
${t?Jy:""}
${r&&i?`
${gc(r)}
struct UV { row0: vec4f, row1: vec4f }
struct MotionSurface {
  map: UV, mask: UV, factors: vec4f,
  current: array<vec4f,8>, prior: array<vec4f,8>,
}
@group(${n}) @binding(0) var<uniform> surface: MotionSurface;
${s?`
@group(${n}) @binding(1) var colorTex:texture_2d<f32>;
@group(${n}) @binding(2) var colorSampler:sampler;
@group(${n}) @binding(3) var maskTex:texture_2d<f32>;
@group(${n}) @binding(4) var maskSampler:sampler;
${Mc}`:""}
`:""}
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) delta: vec4f,
  @location(1) previous: vec4f,
  ${e?"@location(2) localPoint:vec3f, @location(5) priorPoint:vec3f,":""}
  ${i?"@location(3) uv:vec4f, @location(4) alpha:f32,":""}
}
@vertex fn vertexMain(@builtin(vertex_index) index:u32, @location(0) local:vec3f
  ${i?", @location(2) alpha:f32, @location(3) uv:vec4f":""}) -> VertexOutput {
  let p = vec4f(${a(!1)},1.);
  let q = ${i||t?"vec4f("+a(!0)+",1.)":"p"};
  let clip = matrices.current * p;
  // Split the matrix and local displacements to retain small movements far from the origin.
  let delta = matrices.delta * p${i||t?" + matrices.previous * (p-q)":""};
  return VertexOutput(clip + matrices.jitter * clip.w, delta, matrices.previous * q${e?",p.xyz,q.xyz":""}
    ${i?",uv,surface.factors.x * mix(1.,alpha,surface.factors.w)":""});
}

@fragment fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  ${s?`
  let color=textureSample(colorTex,colorSampler,transformUV(input.uv,surface.map));
  let mask=textureSample(maskTex,maskSampler,transformUV(input.uv,surface.mask));
  if (input.alpha * color.a * mask[u32(surface.mask.row1.w)] < surface.factors.y) { discard; }`:""}
  ${e?`
  for (var i=0u; i<6u; i++) {
    if (dot(matrices.planes[i],vec4f(input.localPoint,1.))<0.) { discard; }
  }
  // Keep the current depth writer even when the previous point was clipped.
  for (var i=0u; i<6u; i++) {
    if (dot(matrices.priorPlanes[i],vec4f(input.priorPoint,1.))<0.) { return vec4f(2.,2.,0.,-1.); }
  }`:""}
  // position.w is reciprocal clip W. Avoid subtracting nearly equal screen positions.
  return screenVelocity(input.delta,input.previous,input.position.w);
}
`}const Qy=Nn(void 0,!1,!1);function Qh(r){return`
${r.bindings.layout.wgsl}
${r.meshProgram.passes.surface}
@group(0) @binding(0) var<uniform> current: Params;
struct Hit {
  @builtin(position) position: vec4f,
  @location(0) @interpolate(flat) id: u32,
  @location(1) uv: vec4f,
}
@vertex fn vs(@location(0) point:vec3f, @location(1) a:vec4f, @location(2) b:vec4f,
              @location(3) c:vec4f, @location(4) d:vec4f, @location(6) uv:vec4f,
              @builtin(instance_index) slot:u32) -> Hit {
  return Hit(mat4x4f(a,b,c,d)*vec4f(meshPosition(point,uv,current),1.),slot+1u,uv);
}
@fragment fn fs(i:Hit) -> @location(0) u32 {
  if (!meshCovered(i.uv,current)) { discard; }
  return i.id;
}`}function ed(r){return`
${Jh}
${r.bindings.layout.wgsl}
${r.meshProgram.passes.surface}
@group(1) @binding(0) var<uniform> current: Params;
@group(1) @binding(1) var<uniform> prior: Params;
struct Motion {
  @builtin(position) position:vec4f,
  @location(0) delta:vec4f,
  @location(1) previous:vec4f,
  @location(2) uv:vec4f,
}
@vertex fn vertexMain(@location(0) pos:vec3f,@location(3) uv:vec4f)->Motion {
  let p=vec4f(meshPosition(pos,uv,current),1.);
  let q=vec4f(meshPosition(pos,uv,prior),1.);
  let clip=matrices.current*p;
  let delta=matrices.delta*p + matrices.previous*(p-q);
  return Motion(clip+matrices.jitter*clip.w,delta,matrices.previous*q,uv);
}
@fragment fn fragmentMain(input:Motion)->@location(0) vec4f {
  if (!meshCovered(input.uv,current)) { discard; }
  if (!meshCovered(input.uv,prior)) { return vec4f(2.,2.,0.,-1.); }
  return screenVelocity(input.delta,input.previous,input.position.w);
}`}class Ao extends Error{constructor(e,t,s,i,n,a,o,c,l){super(e+" "+t+" / "+s+(o?" ("+o+":"+c+")":"")+" "+l),this.moduleId=e,this.slot=t,this.pass=s,this.generatedSource=i,this.generatedLine=n,this.generatedColumn=a,this.line=o,this.column=c}moduleId;slot;pass;generatedSource;generatedLine;generatedColumn;line;column;name="ShaderCompilationError"}async function kc(r,e,t,s=[r]){const i=r.id+(r.version===void 0?"":" v"+r.version);for(const{module:n,code:a,pass:o}of e){const l=(await n.getCompilationInfo()).messages.find(g=>g.type==="error");if(!l)continue;const f=s.find(g=>{const v=a.indexOf(g.wgsl);return v>=0&&l.offset>=v&&l.offset<v+g.wgsl.length})??r,u=f.slot==="positionLocal",h=u?f.wgsl.replace(/\bParams\b/g,"VertexParams"):f.wgsl,p=a.indexOf(h);let d,m;if(p>=0&&l.lineNum&&l.offset>=p&&l.offset<=p+h.length){const g=h.slice(0,l.offset-p).split(/\r\n?|\n/);if(d=g.length,m=g[d-1].length+1,u)for(const y of f.wgsl.split(/\r\n?|\n/)[d-1].matchAll(/\bParams\b/g))y.index<m-1&&(m-=6)}return new Ao(i,f.slot,o,a,l.lineNum,l.linePos,d,m,l.message)}return new Ao(i,r.slot,"pipeline",e[0].code,void 0,void 0,void 0,void 0,t.message)}function td(r,e,...t){const[s,i,n,a,o]=t;return JSON.stringify(["raw",e,n?"shadow":i,n||i==="prepass"?null:s,a,o,r.side,r.transparent,r.depthWrite,r.depthTest,r.colorWrite])}async function ew(r,e,t,s,i){const n=t.sources(),a=t.bindings.layout.size;if(a>r.limits.maxUniformBufferBindingSize)throw new RangeError(t.meshProgram.id+" 绑定超出设备上限 "+a);const o=[],c=new Map,l=new Map,f=(...h)=>{const[,p,d]=h,m=d?"shadow":p;let g=c.get(m);if(!g){const y=Po(s,d,p);g=r.createShaderModule({label:t.meshProgram.id+"/"+m,code:y}),c.set(m,g),o.push({module:g,code:y,pass:m})}const v=yh(td(t,s.key,...h),t,!1,!1);l.set(v,e.request(v,i(g,...h),!0))};r.pushErrorScope("validation");let u;try{if(t.meshProgram.passes.surface)for(const[h,p]of[["pick",Qh(t)],["velocity",ed(t)]]){const d=r.createShaderModule({label:t.meshProgram.id+"/"+h,code:p});o.push({module:d,code:p,pass:h})}for(const h of[!0,!1]){for(const p of[4,1])f("rgba16float","prepass",!1,h,p),f("rgba16float","hdr",!1,h,p);f("rgba8unorm-srgb","legacy",!0,h,1),f("bgra8unorm-srgb","legacy",!1,h,1),f("rgba8unorm-srgb","legacy",!1,h,1),t.meshProgram.managedLineOutput&&(f("bgra8unorm","srgbDisplay",!1,h,1),f("rgba8unorm","srgbDisplay",!1,h,1))}}finally{u=r.popErrorScope()}try{return await e.collect(l,u)}catch(h){throw await kc(n[0],o,new Error(String(h)),n)}}function tw(r,e){const{geometry:t,mesh:s}=r,{start:i,count:n}=t.drawRange;if(r.group||t.groups.length||t.index||Object.keys(t.attributes).length||s.castShadow||s.receiveShadow||s.directLightMap||s.clipping||r.instanceId!==void 0||s instanceof Le||e.transparent||e.map||e.alphaMap||e.alphaTest||e.opaqueSnapshot||!Number.isSafeInteger(i)||i<0||i%3||!Number.isSafeInteger(n)||n<3||n%3||i+n>2147483647)throw new TypeError(e.meshProgram.id+" vertexID 需要无顶点流、分组、透明或阴影，且 drawRange 有限并与三角形对齐");return{start:i,count:n}}const Rf=new WeakMap;function Bf(r){const e=Rf.get(r);if(!(e?.program===r.meshProgram&&e.fragment===r.fragmentShader)){for(const t of r.sources()){const s=t.wgsl;let i=0,n=-1;for(let a=0;a<s.length;a++){if(s.startsWith("/*",a)){i++,a++;continue}if(i){s.startsWith("*/",a)&&(i--,a++);continue}if(s.startsWith("//",a)){for(;a<s.length&&!/[\r\n]/.test(s[a]);)a++;continue}if(s[a]==="@"){n=a;continue}if(n<0||/\s/.test(s[a]))continue;if(!/^(group|binding)\b/.test(s.slice(a))){n=-1;continue}const o=s.slice(0,n).split(/\r\n?|\n/);throw new Ao(t.id+" v"+t.version,t.slot,"bindings",s,void 0,void 0,o.length,o.at(-1).length+1,"绑定由引擎声明，请使用 meshParams")}}Rf.set(r,{program:r.meshProgram,fragment:r.fragmentShader})}}class sw{constructor(e,t=4){this.device=e,this.concurrency=t}device;concurrency;jobs=new Map;waiting=[];active=0;generation=0;trace;pending(e){return this.jobs.get(e)?.promise}get epoch(){return this.generation}profile(e=this.concurrency){if(e!==4&&e!==8)throw new RangeError("Invalid pipeline concurrency");if(this.active||this.waiting.length)throw new Error("Pipeline queue is busy");return this.trace={limit:e,rows:[],bindings:new WeakMap},{limit:e,rows:this.trace.rows}}stopProfile(){this.trace=void 0}bound(e){const t=this.trace?.bindings.get(e);t&&t.firstBind===void 0&&(t.firstBind=performance.now())}request(e,t,s=!1){const i=this.jobs.get(e);if(i)return s&&!i.started&&(this.waiting.splice(this.waiting.indexOf(i),1),this.waiting.unshift(i)),i.promise;let n,a;const o=new Promise((l,f)=>{n=l,a=f});o.catch(()=>{});const c={key:e,descriptor:t,promise:o,resolve:n,reject:a,started:!1};return this.trace&&(c.timing={id:this.trace.rows.length,queued:performance.now(),status:"queued"},this.trace.rows.push(c.timing)),this.jobs.set(e,c),s?this.waiting.unshift(c):this.waiting.push(c),this.pump(),o}pump(){for(;this.active<(this.trace?.limit??this.concurrency)&&this.waiting.length;){const e=this.waiting.shift();e.started=!0,this.active++,this.run(e)}}async run(e){const t=e.timing;t&&(t.start=performance.now(),t.status="running");try{const s=await this.device.createRenderPipelineAsync(e.descriptor);t&&t.status==="running"&&(t.end=performance.now(),t.status="created",this.trace?.bindings.set(s,t)),e.resolve(s)}catch(s){t&&t.status==="running"&&(t.end=performance.now(),t.status="failed"),e.reject(s)}finally{this.jobs.get(e.key)===e&&this.jobs.delete(e.key),this.active--,this.pump()}}async collect(e,t){const s=this.generation,[i,n]=await Promise.all([Promise.all(e.values()),t]);if(s!==this.generation)throw new Error("管线预热已取消");if(n)throw new Error(n.message);return new Map(Array.from(e.keys(),(a,o)=>[a,i[o]]))}clear(){this.generation++,this.waiting.length=0;for(const e of this.jobs.values())e.timing&&(e.timing.end=performance.now(),e.timing.status="cancelled"),e.reject(new Error("管线预热已取消"));this.jobs.clear(),this.stopProfile()}}const rw=`
${Yt.wgsl}
@group(0) @binding(0) var<uniform> meshParams: Params;
${sc}
struct Out {
  @builtin(position) position: vec4f,
  @location(0) @interpolate(flat) id: u32,
  @location(1) uv: vec2f,
}
@vertex fn vs(@location(0) point:vec3f, @location(1) a:vec4f, @location(2) b:vec4f,
              @location(3) c:vec4f, @location(4) d:vec4f, @location(6) uv:vec4f) -> Out {
  let local = bend(point,uv,meshParams.wind);
  let id = select(0xffffffffu, (meshParams.history<<24u) | u32(uv.z),
                  uv.z >= 0. && uv.z < 16777216. && trunc(uv.z)==uv.z);
  return Out(mat4x4f(a,b,c,d)*vec4f(local,1.),id,uv.xy);
}
@fragment fn fs(i:Out) -> @location(0) u32 {
  if (!kept(i.uv)) { discard; }
  return i.id;
}`;function sd(r,e=!1,t=!1){const s=r.transparent||r.alphaTest>0;return`
${gc(r)}
${e?$h(5):""}
struct UV { row0: vec4f, row1: vec4f }
struct Coverage { map: UV, mask: UV, factors: vec4f, ${r.vertexExtension?"vertexUser:array<vec4f,8>,":""} }
@group(0) @binding(0) var<uniform> u: Coverage;
${s?`
@group(0) @binding(1) var colorTex: texture_2d<f32>;
@group(0) @binding(2) var colorSampler: sampler;
@group(0) @binding(3) var maskTex: texture_2d<f32>;
@group(0) @binding(4) var maskSampler: sampler;
${Mc}`:""}
struct Out {
  @builtin(position) position: vec4f,
  @location(0) @interpolate(flat) id: u32,
  @location(1) uv: vec4f,
  @location(2) alpha: f32,
  ${e?"@location(3) sectionPoint:vec3f,":""}
}
@vertex fn vs(@location(0) point: vec3f, @location(1) c0: vec4f, @location(2) c1: vec4f,
              @location(3) c2: vec4f, @location(4) c3: vec4f, @builtin(instance_index) slot: u32,
              @location(5) alpha: f32, @location(6) uv: vec4f${t?", @location(7) tile:vec4f, @location(8) fade:f32":""}) -> Out {
  let opacity = u.factors.x * mix(1.,alpha,u.factors.w)${t?" * fade":""};
  let local = ${mc(r,"point","uv","u.vertexUser")};
  return Out(mat4x4f(c0,c1,c2,c3) * vec4f(local,1), slot+1u, ${t?"vec4f(tile.xy+uv.xy*tile.zw,uv.zw)":"uv"}, opacity${e?", local":""});
}
@fragment fn fs(in: Out) -> @location(0) u32 {
  ${s?`let base = textureSample(colorTex,colorSampler,transformUV(in.uv,u.map));
  let mask = textureSample(maskTex,maskSampler,transformUV(in.uv,u.mask));
  let alpha = in.alpha * base.a * mask[u32(u.mask.row1.w)];
  if (alpha < u.factors.y || min(1.,alpha) <= u.factors.z) { discard; }`:""}
  ${e?"if (outsideSection(in.id - 1u,in.sectionPoint)) { discard; }":""}
  return in.id;
}`}function iw(r){if(r!==void 0&&(!Number.isFinite(r)||r<0||r>1))throw new RangeError("transparentThreshold must be between 0 and 1")}function rd({geometry:r,material:e},t){const s=new Float32Array(20);for(const i of[e.map,e.alphaMap]){if(!i)continue;const n=r.getAttribute(i.channel===1?"uv1":"uv");if(i.channel!==0&&i.channel!==1||!n||n.itemSize<2||n.count!==r.getAttribute("position")?.count)throw new Error("Invalid pick UV set "+i.channel)}if(e.map&&e.writeUVTransform(e.map,s),e.alphaMap&&e.writeUVTransform(e.alphaMap,s,8,"rgba".indexOf(e.alphaMapChannel)),s.set([e.opacity,e.alphaTest,e.transparent?t:-1,Number(e.vertexColors)],16),!s.every(Number.isFinite))throw new RangeError("Invalid pick coverage parameters");return s}function Pf(r){return[r.allocationKey,r.samplerKey,r.preserveAlphaCoverage,r.channel,r.offset.x,r.offset.y,r.center.x,r.center.y,r.rotation,r.uvTransformMode,r.repeat.x,r.repeat.y].join(":")}function nw(r,e){const t=new Map,s=new Map,i=new Map,n=r.map(({mesh:o,geometry:c,material:l,group:f})=>{l instanceof Ot&&!t.has(l)&&t.set(l,Yt.write(l.bindings.values)),i.has(l)||i.set(l,l.version);for(const P of[l.map,l.alphaMap])P&&!s.has(P)&&s.set(P,Pf(P));const u=l instanceof Ot?l.windEpoch:void 0,h=o instanceof Le?o:null,p=h?.instanceVersion,d=c.version,m=c.getAttribute("uv"),g=c.getAttribute("uv1"),v=c.getAttribute("color"),y=m?.version,w=g?.version,x=v?.version,b=c.getAttribute("position"),S=b?.version,M=c.index?.version,k=o.morphTargetInfluences.length?o.morphTargetInfluences.slice():void 0,{start:E,count:z}=c.drawRange,R=o.poseVersion,B=o.clipping;return()=>l instanceof Ot&&u!==l.windEpoch||o.clipping!==B||o.getMaterialAt(f?.materialIndex??0)!==l||o.geometry!==c||c.version!==d||c.drawRange.start!==E||c.drawRange.count!==z||o.poseVersion!==R||h?.instanceVersion!==p||m?.version!==y||g?.version!==w||v?.version!==x||b?.version!==S||c.index?.version!==M||(k?.length??0)!==o.morphTargetInfluences.length||!!k?.some((P,L)=>o.morphTargetInfluences[L]!==P)}),a=Array.from(s.keys(),o=>o.onDispose(e));return{stale(){for(const[o,c]of s)if(Pf(o)!==c)return!0;for(const[o,c]of i)if(o.version!==c)return!0;for(const[o,c]of t)if(!o.supportsLeafVelocity||Yt.write(o.bindings.values).some((l,f)=>l!==c[f]))return!0;return n.some(o=>o())},dispose(){for(const o of a)o()}}}const aw=new tt(1053981),nn=bc.slots;function Fa(r,e,t,s){const i=e==="diffuseRoughnessMap",n=r[e];if(!n||r.iridescence&&e==="thicknessMap"&&!r.thickness){s.fill(0),i&&(s[3]=-1,s[7]=r.diffuseRoughness);return}const a=t.getAttribute(n.channel?"uv1":"uv");if(n.channel!==0&&n.channel!==1||!a||a.itemSize<2)throw new Error(e+" 缺少可用 UV 集 "+n.channel);const o=i?"diffuse":e.startsWith("iridescence")?"filmMaps":"maps";zi(r,n,s,0,"TransmissionParams."+o+"."+e,i?r.diffuseRoughness:1)}function ow(r){if(r.iridescence&&Wh(r),r.transparent||!r.depthTest||!r.depthWrite||!r.colorWrite)throw new Error("透射需要独立队列，关闭 transparent 并启用深度测试、深度写入与颜色写入");const{r:e,g:t,b:s}=r.specularColor;if(r.ior<1||r.lightMap||r.clearcoat||r.sheen||r.anisotropy||r.specularIntensity!==1||e!==1||t!==1||s!==1||r.specularColorMap||r.specularIntensityMap||r.extension&&!Si(r.extension))throw new Error("透射需要 IOR ≥ 1，暂不支持 lightMap、清漆、织物、各向异性、自定义表面或非默认镜面层");const i=r.attenuationColor;if(![i.r,i.g,i.b].every(n=>n>=0&&n<=1))throw new RangeError("Invalid attenuationColor")}class cw{records=new WeakMap;maps=Yi.map(()=>new Float32Array(8));diffuse=new Float32Array(8);filmMaps=Ws.map(()=>new Float32Array(8));release(e){this.records.delete(e)}get(e,t,s){const{r:i,g:n,b:a}=e.attenuationColor,o=s.background??aw,c=s.backgroundIntensity,l=(e.ior-1)*.025*e.dispersion,f=Math.max(1,e.ior-l),u=Math.min(34028234663852886e22,e.ior+l),h=1/e.attenuationDistance,p=this.maps;for(let S=0;S<Yi.length;S++)Fa(e,Yi[S],t,p[S]);const d=e.diffuseRoughness>0,m=this.diffuse;d&&Fa(e,"diffuseRoughnessMap",t,m);const g=e.iridescence>0,v=this.filmMaps;if(g){d||m.fill(0);for(let S=0;S<Ws.length;S++)Fa(e,Ws[S],t,v[S])}const y=g?Fi:d?aa:Xr,w=this.records.get(e);if(w?.bytes.byteLength===y.size){const S=w.words;if(an(S,lw,e.transmission,e.thickness,e.ior,h)&&an(S,fw,i,n,a,f)&&an(S,hw,o.r*c,o.g*c,o.b*c,u)&&Af(S,p)&&(!(d||g)||id(S,pw,m))&&(!g||an(S,gw,e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum)&&Af(S,v,mw)))return w.bytes}const x={optics:[e.transmission,e.thickness,e.ior,h],attenuation:[i,n,a,f],maps:p,background:[o.r*c,o.g*c,o.b*c,u]},b=y.write(g?{...x,diffuse:m,filmMaps:v,film:[e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum]}:d?{...x,diffuse:m}:x);return this.records.set(e,{bytes:b,words:new Float32Array(b.buffer)}),b}bind(e,t,s,i,n,a,o,c){const l=this.get(e,t,s),f=xc.slots,u=c||e.diffuseRoughness?wn.length:Yi.length;for(let h=0;h<u;h++){const p=c?.indexOf(h)??-1,d=p<0?wn[h]:Ws[p],g=d==="diffuseRoughnessMap"&&!e.diffuseRoughness||c&&d==="thicknessMap"&&!e.thickness?null:e[d];o.push({binding:f[wn[h]].binding,resource:n.get(g,!1,d)},{binding:f[Xh[h]].binding,resource:n.sampler(g)})}o.push({binding:nn.glass.binding,resource:a.upload(e,l)},{binding:nn.opaqueColor.binding,resource:i.color},{binding:nn.opaqueDepth.binding,resource:i.depth},{binding:nn.sceneSampler.binding,resource:i.sampler})}}const[lw,fw,uw,hw]=Xr.fields.map(r=>r.offset/4),dw=Xr.fields[2].stride/4,pw=aa.fields[4].offset/4,gw=Fi.fields[5].offset/4,mw=Fi.fields[6].offset/4;function an(r,e,t,s,i,n){return Object.is(r[e],Math.fround(t))&&Object.is(r[e+1],Math.fround(s))&&Object.is(r[e+2],Math.fround(i))&&Object.is(r[e+3],Math.fround(n))}function id(r,e,t){for(let s=0;s<t.length;s++)if(!Object.is(r[e+s],t[s]))return!1;return!0}function Af(r,e,t=uw){for(let s=0;s<e.length;s++)if(!id(r,t+s*dw,e[s]))return!1;return!0}function vw(r,e,t,s){const i=(l=null)=>({order:[],fallback:l});if(t===1)return i();const n=[];let a=s;for(let l=0;l<r.length;l++){const{material:f,culled:u}=r[l];if(!u)if(_r(f)){if(n.push(l),n.length>t)return i("透射对象数超过逐层快照上限")}else yt(f)&&(a=!0)}if(n.length<2)return i();if(a)return i("水面或软粒子需要保留不透明快照");const o=[],c=new Me;for(const l of n){const{geometry:f,mesh:u,material:h,matrixWorld:p}=r[l],d=f.boundingBox;if(!d||d.isEmpty()||u.hasDeformation||h.displacementMap||h.vertexExtension)return i("逐层透射需要具有固定边界的刚性网格");const m=c.multiplyMatrices(e.matrixWorldInverse,p).elements,{min:g,max:v}=d,y=m[14]+Math.min(m[2]*g.x,m[2]*v.x)+Math.min(m[6]*g.y,m[6]*v.y)+Math.min(m[10]*g.z,m[10]*v.z),w=m[14]+Math.max(m[2]*g.x,m[2]*v.x)+Math.max(m[6]*g.y,m[6]*v.y)+Math.max(m[10]*g.z,m[10]*v.z);if(!Number.isFinite(y)||!Number.isFinite(w))return i("逐层透射的深度范围无效");o.push({index:l,far:y,near:w})}o.sort((l,f)=>l.far-f.far);for(let l=1;l<o.length;l++){const f=o[l-1].near,u=o[l].far;if(u-f<=1e-6*Math.max(1,Math.abs(f),Math.abs(u)))return i("透射对象的视空间深度范围重叠或相接")}return{order:o.map(l=>l.index),fallback:null}}const yw=Wt+`
@group(0) @binding(1) var hdr: texture_2d<f32>;
@group(0) @binding(2) var depths: texture_depth_2d;
struct Snapshot { @location(0) color: vec4f, @builtin(frag_depth) depth: f32 }
@fragment fn fs(@builtin(position) position: vec4f) -> Snapshot {
  let p = vec2i(position.xy);
  return Snapshot(textureLoad(hdr,p,0),textureLoad(depths,p,0));
}
`,ww=Wt+`
@group(0) @binding(1) var hdr: texture_2d<f32>;
@fragment fn fs(@builtin(position) position: vec4f) -> @location(0) vec4f {
  return textureLoad(hdr,vec2i(position.xy),0);
}
`,bw=Wt+`
@group(0) @binding(1) var hdr: texture_2d<f32>;
@fragment fn fs(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let size = textureDimensions(hdr,0);
  let dst = max(size/2u,vec2u(1));
  let lo = vec2u(position.xy)*size;
  let hi = lo+size;
  let first = lo/dst;
  let last = (hi-1u)/dst;
  var sum = vec4f(0.);
  for (var y=first.y; y<=last.y; y++) {
    for (var x=first.x; x<=last.x; x++) {
      let p = vec2u(x,y);
      let w = min(hi,(p+1u)*dst) - max(lo,p*dst);
      sum += textureLoad(hdr,p,0)*f32(w.x*w.y);
    }
  }
  return sum/f32(size.x*size.y);
}
`;function nd(r,e){return 1+Math.floor(Math.log2(Math.max(r,e)))}function Io(r,e){if(!Number.isSafeInteger(r)||!Number.isSafeInteger(e)||r<1||e<1)throw new RangeError("透射快照尺寸必须为正整数");return r*e*4+uh({width:r,height:e,depthOrArrayLayers:1,sampleCount:1,mipLevelCount:nd(r,e),format:"rgba16float"})}function xw(r,e,t){if(!t)return 0;const s=r*e;let i=s*24;for(;r>1||e>1;){const n=Math.max(1,Math.floor(r/2)),a=Math.max(1,Math.floor(e/2)),o=r+(r%2?n-1:0),c=e+(e%2?a-1:0);i+=(o*c+n*a)*8,r=n,e=a}return i*t+s*16}class Mw{constructor(e){this.device=e;const t=(s,i,n)=>{const a=e.createShaderModule({label:s,code:i});return e.createRenderPipeline({label:s,layout:"auto",vertex:{module:a,entryPoint:"vs"},fragment:{module:a,entryPoint:"fs",targets:[{format:"rgba16float"}]},depthStencil:n?{format:"depth32float",depthCompare:"always",depthWriteEnabled:!0}:void 0})};this.copy=t("transmissionSnapshot",yw,!0),this.reduce=t("transmissionMip",bw,!1),this.copyColor=t("transmissionBlit",ww,!1),this.sampler=e.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"})}device;images;reservationPeak=0;allocations=0;copy;reduce;copyColor;sampler;get ready(){if(!this.images)throw new Error("透射快照未分配");return this.images}get color(){return this.ready.color}get depth(){return this.ready.depth}get bytes(){return this.images?.bytes??0}prepare(e,t){if(this.reservationPeak=this.bytes,this.images?.hdr.width===e&&this.images.hdr.height===t)return;const s=Io(e,t);if(Math.max(e,t)>this.device.limits.maxTextureDimension2D)throw new RangeError("透射快照超出设备尺寸上限");const i=nd(e,t),n=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING,a=_e(this.device,"transient",{label:"transmission/color",size:[e,t],format:"rgba16float",mipLevelCount:i,usage:n});let o;try{o=_e(this.device,"transient",{label:"transmission/depth",size:[e,t],format:"depth32float",usage:n});const c=Array.from({length:i},(h,p)=>a.createView({baseMipLevel:p,mipLevelCount:1})),l=c.slice(0,-1).map(h=>this.device.createBindGroup({layout:this.reduce.getBindGroupLayout(0),entries:[{binding:1,resource:h}]})),f=this.device.createBindGroup({layout:this.copyColor.getBindGroupLayout(0),entries:[{binding:1,resource:c[0]}]}),u={hdr:a,z:o,color:a.createView(),depth:o.createView(),levels:c,inputs:l,blitInput:f,bytes:s};this.dispose(),this.images=u,this.reservationPeak+=s,this.allocations+=2}catch(c){throw F(a),F(o),c}}encode(e,t,s){const{hdr:i,z:n,levels:a,inputs:o,depth:c}=this.ready;if(t===i||t===n||s===i||s===n)throw new Error("透射快照不能读取自身附件");if(t.format!=="rgba16float"||s.format!=="depth32float"||[t,s].some(f=>f.width!==i.width||f.height!==i.height||f.sampleCount!==1||f.dimension!=="2d"||f.depthOrArrayLayers!==1||!(f.usage&GPUTextureUsage.TEXTURE_BINDING)))throw new Error("透射快照要求同尺寸、单采样、可采样的 rgba16float 颜色和 depth32float 深度");const l=this.device.createBindGroup({layout:this.copy.getBindGroupLayout(0),entries:[{binding:1,resource:t.createView({mipLevelCount:1})},{binding:2,resource:s.createView({mipLevelCount:1})}]});for(const[f,u]of a.entries()){const h=f===0?"transmissionSnapshot":"transmissionMip",p=e.beginRenderPass({label:h,...Ae(e,h),colorAttachments:[{view:u,loadOp:"clear",clearValue:[0,0,0,0],storeOp:"store"}],depthStencilAttachment:f===0?{view:c,depthLoadOp:"clear",depthClearValue:1,depthStoreOp:"store"}:void 0});p.setPipeline(f===0?this.copy:this.reduce),p.setBindGroup(0,f===0?l:o[f-1]),p.draw(3),p.end()}}blit(e,t){const{hdr:s,blitInput:i}=this.ready;if(t===s)throw new Error("透射快照不能写回自身颜色附件");if(t.format!=="rgba16float"||t.width!==s.width||t.height!==s.height||t.sampleCount!==1||t.dimension!=="2d"||t.depthOrArrayLayers!==1||!(t.usage&GPUTextureUsage.RENDER_ATTACHMENT))throw new Error("透射写回要求同尺寸、单采样的 rgba16float 颜色附件");const n="transmissionBlit",a=e.beginRenderPass({label:n,...Ae(e,n),colorAttachments:[{view:t.createView({mipLevelCount:1}),loadOp:"clear",clearValue:[0,0,0,0],storeOp:"store"}]});a.setPipeline(this.copyColor),a.setBindGroup(0,i),a.draw(3),a.end()}dispose(){this.images&&(F(this.images.hdr),F(this.images.z),this.images=void 0)}}class Sw{scratch=[];records=new WeakMap;release(e){this.records.delete(e)}bind(e,t,s,i,n,a,o,c){const{r:l,g:f,b:u}=e.specularColor,{x:h,y:p}=e.clearcoatNormalScale,{layout:d,resources:{slots:m},offsets:g,stride:v}=vc(!!a,!!o,c!==void 0),y=this.scratch[d.size]??=new Float32Array(d.size/4);if(y.fill(0),y.set([l,f,u,e.specularIntensity],g.specular),y.set([e.ior,h,p,+(e.clearcoat>0&&!!e.clearcoatNormalMap)],g.optics),l<0||f<0||u<0||!y.subarray(0,g.maps).every(Number.isFinite))throw new RangeError("Invalid specularColor or clearcoatNormalScale");if(a){const{sheenColor:b,sheen:S,sheenRoughness:M,anisotropy:k,anisotropyRotation:E}=e;if(![b.r,b.g,b.b].every(z=>z>=0&&z<=1))throw new RangeError("Invalid sheenColor");y.set([b.r*S,b.g*S,b.b*S,M],g.sheen),y.set([k,Math.cos(E),Math.sin(E),0],g.anisotropy)}o&&y.set([e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum],g.film);for(const[b,S]of Tt.entries()){const M=a?.indexOf(b)??-1,k=o?.indexOf(b)??-1,E=b===c?"diffuseRoughnessMap":k>=0?Ws[k]:M<0?S:kn[M],z=k>=0?Tt.length+kn.length+k:M<0?b:Tt.length+M,R=b!==c&&z<3&&!e.clearcoat?null:e[E];if(R){const B=t.getAttribute(R.channel?"uv1":"uv");if(R.channel!==0&&R.channel!==1||!B||B.itemSize<2)throw new Error(E+" 缺少可用 UV 集 "+R.channel);const P=b===c?g.diffuse:g.maps+v*z;zi(e,R,y,P,E,1)}n.push({binding:m[S].binding,resource:s.get(R,!1,E)},{binding:m[S+"Sampler"].binding,resource:s.sampler(R)})}c!==void 0&&(y[g.diffuse+v-1]=e.diffuseRoughness);const w=new Uint8Array(y.buffer);let x=this.records.get(e);(!x||x.length!==w.length||!x.every((b,S)=>b===w[S]))&&(x=w.slice(),this.records.set(e,x)),n.push({binding:m.physicalParams.binding,resource:i.upload(e,x)})}}function ad(r,e){const t=r.elements,s=e.elements,i=t[0],n=t[4],a=t[8],o=t[1],c=t[5],l=t[9],f=t[2],u=t[6],h=t[10],p=c*h-l*u,d=a*u-n*h,m=n*l-a*c,g=i*p+o*d+f*m,v=Math.max(Math.abs(i),Math.abs(n),Math.abs(a))*Math.max(Math.abs(o),Math.abs(c),Math.abs(l))*Math.max(Math.abs(f),Math.abs(u),Math.abs(h));if(r.isAffine()&&Math.abs(g)>1e-8*v&&Number.isFinite(g)&&Number.isFinite(t[12])&&Number.isFinite(t[13])&&Number.isFinite(t[14])){s[0]=p/g,s[1]=d/g,s[2]=m/g,s[3]=(l*f-o*h)/g,s[4]=(i*h-a*f)/g,s[5]=(a*o-i*l)/g,s[6]=(o*u-c*f)/g,s[7]=(n*f-i*u)/g,s[8]=(i*c-n*o)/g;let y=0;for(;y<9&&Number.isFinite(s[y]);)y++;if(y===9)return s}return e.getNormalMatrix(r).elements}function kw(r,e){let t=!1,s=!1,i;for(const n of r){const{material:a,mesh:o}=n;if(n.primitive||o.clipping||o.directLightMap)return;if(e&&(n.culled||(n.determinant??=n.matrixWorld.determinant())===0)&&(e.direct=!1),a!==i){if(i=a,e&&(a.transparent||a.stencil)&&(e.direct=!1),a.vertexExtension||a.customRasterState||a.premultipliedAlpha||a.blending!=="alpha"||a.blendEquation!=="add")return;if(a.constructor===Te)t=!0;else if(a instanceof Re&&a.constructor===Re&&!a.extension)s=!0;else if(a instanceof Re&&!_r(a)&&(a.constructor===Re||a.constructor===St)||a instanceof is&&a.constructor===is&&!a.opaqueSnapshot)t=!0;else return}}if(s)return t?"mixed":"standard"}class zw{buffer;data=new Float32Array(0);previous=new Uint32Array(0);valid=0;world=new Float64Array(0);normal=new fu;projection=new Float64Array(16);projectionEpoch=0;lanes=[];changedRows=[];translated=0;rotated=0;projected=new Uint32Array(0);dirtyClips=[];sections=!1;planes=new Map;planeScratch=new Float32Array(24);lastSectionCount=0;beginSectionView(e,t){this.world.length<e*16&&(this.world=new Float64Array(e*16));const s=this.projectionEpoch!==0&&t.elements.every((i,n)=>i===this.projection[n]);return this.projection.set(t.elements),this.projectionEpoch=1,s}prepare(e,t,s=!1){const i=s?Math.max(128,96*t):64*(t+1);if(this.buffer&&s===this.sections&&this.buffer.size>=i&&this.buffer.size<=Math.max(65536,i*4))return s&&this.dirtyClips.length&&(this.valid=this.dirtyClips.length=0),!1;const n=le(e,"objects",{label:s?"Local clipping planes":"Forward view and clip matrices",size:i,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return this.dispose(),this.sections=s,this.buffer=n,this.data=new Float32Array(i/4),this.previous=new Uint32Array(i/4),s||(this.world=new Float64Array(t*16),this.projected=new Uint32Array(t)),!0}setSection(e,t,s){const i=this.planes.get(e);if(t){const n=s.elements;if(i?.volume===t&&(!i.pose||i.pose.every((o,c)=>o===n[c])))return;mi(this.planeScratch,0,t,s),this.data.set(this.planeScratch,e*24);const a=t.space==="world"?i?.pose??new Float64Array(16):void 0;a?.set(n),this.planes.set(e,{volume:t,pose:a}),this.lastSectionCount=Math.max(this.lastSectionCount,e+1)}else{if(!i)return;this.planes.delete(e),this.data.fill(0,e*24,(e+1)*24)}this.dirtyClips.push(e)}setCamera(e,t){if(this.changedRows.length=this.lanes.length=this.translated=this.rotated=0,t&&(!this.projectionEpoch||t.elements.some((s,i)=>s!==this.projection[i]))){const s=t.elements;if(this.projectionEpoch&&this.projectionEpoch<4294967295){const i=this.projection;for(let n=0;n<4;n++)s[n]!==i[n]||s[4+n]!==i[4+n]||s[8+n]!==i[8+n]?this.changedRows.push(n):s[12+n]!==i[12+n]&&this.lanes.push(n);this.changedRows.length&&(this.changedRows.push(...this.lanes),this.lanes.length=0)}this.projection.set(s),++this.projectionEpoch>4294967295&&(this.projectionEpoch=1,this.projected.fill(0))}this.data.set(e.subarray(0,12)),this.data.set(e.subarray(16,20),12)}project(e,t,s,i,n){if(n&&this.projectionEpoch&&this.projected[e]===this.projectionEpoch)return!0;if(n&&this.lanes.length&&this.projected[e]===this.projectionEpoch-1&&s.isAffine()){const a=t.elements,o=s.elements,c=(e+1)*16+12;for(let l=0;l<this.lanes.length;l++){const f=this.lanes[l];this.data[c+f]=a[f]*o[12]+a[4+f]*o[13]+a[8+f]*o[14]+a[12+f]}this.translated++,this.dirtyClips.push(e+1)}else if(n&&this.changedRows.length&&this.changedRows.length<4&&this.projected[e]===this.projectionEpoch-1){const a=t.elements,o=s.elements,c=(e+1)*16;for(let l=0;l<this.changedRows.length;l++){const f=this.changedRows[l],u=a[f],h=a[f+4],p=a[f+8],d=a[f+12];this.data[c+f]=u*o[0]+h*o[1]+p*o[2]+d*o[3],this.data[c+f+4]=u*o[4]+h*o[5]+p*o[6]+d*o[7],this.data[c+f+8]=u*o[8]+h*o[9]+p*o[10]+d*o[11],this.data[c+f+12]=u*o[12]+h*o[13]+p*o[14]+d*o[15]}this.rotated++,this.dirtyClips.push(e+1)}else this.setClip(e,i.multiplyMatrices(t,s));return this.projected[e]=this.projectionEpoch,!1}setClip(e,t){this.dirtyClips.push(e+1),this.data.set(t.elements,(e+1)*16)}largeReceiver(e,t){const s=t.getAttribute("position"),i=t.index?.array;if(!s||!i||i.length!==6||t.drawRange.start!==0||t.drawRange.count<6)return!1;let n=!1;for(let h=0;h<3;h++)for(let p=0;p<3;p++)i[h]===i[3+(p+1)%3]&&i[(h+1)%3]===i[3+p]&&(n=!0);if(!n)return!1;const a=this.data,o=(e+1)*16;let c=1,l=-1,f=1,u=-1;for(const h of i){const p=Math.fround(s.getX(h)),d=Math.fround(s.getY(h)),m=Math.fround(s.getZ(h)),g=p*a[o+3]+d*a[o+7]+m*a[o+11]+a[o+15],v=p*a[o+2]+d*a[o+6]+m*a[o+10]+a[o+14],y=Math.abs(p*a[o+3])+Math.abs(d*a[o+7])+Math.abs(m*a[o+11])+Math.abs(a[o+15])+Math.abs(p*a[o+2])+Math.abs(d*a[o+6])+Math.abs(m*a[o+10])+Math.abs(a[o+14]);if(!(g-v>1e-5*Math.max(1,y)))return!1;const w=1/Math.max(g,1e-6),x=(p*a[o]+d*a[o+4]+m*a[o+8]+a[o+12])*w,b=(p*a[o+1]+d*a[o+5]+m*a[o+9]+a[o+13])*w;c=Math.min(c,x),l=Math.max(l,x),f=Math.min(f,b),u=Math.max(u,b)}return(Math.min(l,1)-Math.max(c,-1))*(Math.min(u,1)-Math.max(f,-1))>=1}reusePlain(e,t,s,i){const n=e*16,a=t.elements,o=this.world;if(o[n+15]!==1||!t.isAffine())return"miss";for(let c=0;c<12;c++)if(a[c]!==o[n+c])return"miss";if(a[12]===o[n+12]&&a[13]===o[n+13]&&a[14]===o[n+14])return"same";if(!Number.isFinite(a[12])||!Number.isFinite(a[13])||!Number.isFinite(a[14]))return"miss";for(let c=12;c<15;c++)s[i+c]=o[n+c]=a[c];return"moved"}sameWorld(e,t){const s=e*16,i=t.elements;if(this.world[s+15]!==1)return!1;for(let n=0;n<16;n++)if(i[n]!==this.world[s+n])return!1;return!0}writeTransform(e,t,s,i,n){const a=s.elements,o=16*t;if(i&&n&&this.sameWorld(t,s))return e.fill(0,44),!0;const c=ad(s,this.normal);e.fill(0,i?16:0),e.set(a,16);for(let l=0;l<3;l++)e[32+4*l]=c[3*l],e[33+4*l]=c[3*l+1],e[34+4*l]=c[3*l+2];return(i||this.sections&&o<this.world.length)&&this.world.set(a,o),!1}upload(e,t,s){const i=this.sections?t:t+1;if(this.sections&&t<this.lastSectionCount){for(const c of this.planes.keys())c>=t&&(this.planes.delete(c),this.data.fill(0,c*24,c*24+24));this.lastSectionCount=t}const n=this.dirtyClips.length<t&&this.dirtyClips.every(c=>c<i)?this.sections?this.dirtyClips:[0,...this.dirtyClips]:void 0;let a;if(s&&!this.sections&&this.valid===i&&this.dirtyClips.length===t&&t>=1024){const{patches:c,device:l,encoder:f}=s,u=new Uint32Array(this.data.buffer,0,i*16);this.translated===t?a=c.translate(l,f,this.buffer,u,this.previous,this.lanes):this.rotated===t&&(a=c.rotate(l,f,this.buffer,u,this.previous,this.changedRows))}const o=a??Or(e,this.buffer,this.data,this.previous,this.sections?24:16,i,this.valid,n,void 0,s);return this.dirtyClips.length=0,this.valid=i,o}dispose(){this.planes.clear(),this.lastSectionCount=0,F(this.buffer),this.buffer=void 0,this.dirtyClips.length=0,this.projected=new Uint32Array(0),this.projectionEpoch=0,this.changedRows.length=this.lanes.length=this.translated=this.rotated=0,this.valid=0,this.data=new Float32Array(0),this.previous=new Uint32Array(0),this.world=new Float64Array(0)}}const If=new WeakMap;class Ew{constructor(e,t,s){this.packed=t,this.textures=s,e.forEach((i,n)=>this.indices.set(i,n))}packed;textures;indices=new Map;bits=new Map;masks=new Map;refreshed=new Set;mask(e){if(!e.valid||(e.textures??[e.texture]).some(n=>this.textures.incomplete(n)))return null;if(e.indirectOnly)return e.lights.every(n=>this.indices.has(n))?0:null;const t=new Set(e.lights);let s=this.bits.size;for(const n of t){if(!this.indices.has(n)||n.castShadow||n instanceof hr||!(n instanceof jr||n instanceof ur))return null;this.bits.has(n)||s++}if(!t.size||s>24)return null;let i=0;for(const n of t){let a=this.bits.get(n);a||(a=1<<this.bits.size,this.bits.set(n,a),this.packed[this.indices.get(n)*16+11]=-a),i|=a}return i}resolve(e,t){const s=e.material,i=t.placement?.(e.mesh);if(!(s instanceof Re)||!i&&!t.receivers.includes(e.mesh))return;let n=this.masks.get(t);if(n===void 0&&(n=this.mask(t),this.masks.set(t,n)),n===null)return;const a=i?t.textures?.[i.page]:t.texture;if(!a)return;let o=If.get(a);o||If.set(a,o=new WeakMap);let c=o.get(s);return(!c||!this.refreshed.has(c))&&(c?c.copy(s):o.set(s,c=s.clone()),c.lightMap=a,c.lightMapIntensity=t.indirectOnly?.96:1,this.refreshed.add(c)),{material:c,mask:n,maxMipLevel:t.maxMipLevel,placement:i,blend:t.blend}}}const Rw={r:0,g:1,b:2,a:3};function Bw(r,e){const t=r.semantic;if(!(e==="normalMap"||e==="clearcoatNormalMap"?t==="normal":e==="specularColorMap"||e==="sheenColorMap"?t==="color":e==="map"?t==="color"||t==="hdr"||t==="data":e==="emissiveMap"?t==="color"||t==="hdr":e==="lightMap"?t==="data"||t==="hdr":t==="data"))throw new TypeError(e+" 不能使用 "+t+" 语义的贴图")}function on(r,e="2d:0:3",t=!1){const s=!r.source.levels&&r.semantic==="color"&&r.generateMipmaps&&(t||r.alphaWeightedMipmaps);return[e,r.source.id,r.source.width,r.source.height,r.semantic,r.generateMipmaps,s].join(":")}class Pw{constructor(e){this.device=e}device;pending=new Map;failures=new WeakMap;frame=0;cutouts=new Set;dimensions=new WeakMap;entries=new Map;layers=new Map;videos=new Map;owners=new Map;samplers=new Map;white=new Zt({data:new Uint8Array([255,255,255,255]),width:1,height:1});brdf;grade;environmentLighting;bytes=0;uploaded=0;uploads=0;peakBytes=0;partialUploads=0;beginFrame(e=!0){for(const s of this.cutouts)if(s.lastUsed!==this.frame)for(const i of s.owners){const n=this.owners.get(i);if(n)for(const a of n.values())this.entries.get(a.key)===s&&a.stop()}if(this.frame++,!e)return;let t;for(const s of this.pending.values())(!t||s.priority-s.queued>t.priority-t.queued)&&(t=s);t&&(t.queued=this.frame,t.next())}get pendingTextureIds(){return Array.from(this.pending.values(),e=>e.textureId)}incomplete(e){const t=on(e);return this.pending.get(t)?.version===e.version||this.failures.get(e.source)?.get(t)?.version===e.version}get samplerCount(){return this.samplers.size}getVideo(e){const t=Fd(e),s=this.videos.get(e);if(s?.version===e.version)return s.view;const{displayWidth:i,displayHeight:n}=t;if(Math.max(i,n)>this.device.limits.maxTextureDimension2D)throw new RangeError("VideoFrame 尺寸超过设备限制");const a=s&&s.handle.width===i&&s.handle.height===n,o=a?s.handle:_e(this.device,"textures",{size:[i,n],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),c=i*n*4;try{const l=a?s.view:o.createView();if(this.device.queue.copyExternalImageToTexture({source:t},{texture:o,colorSpace:"srgb",premultipliedAlpha:!1},[i,n]),a)s.version=e.version;else{const f=()=>{u(),this.videos.delete(e),F(o),this.bytes-=c},u=e.onDispose(f);this.bytes+=c,this.peakBytes=Math.max(this.peakBytes,this.bytes),s?.stop(),this.videos.set(e,{handle:o,view:l,version:e.version,stop:f})}return this.uploaded+=c,this.uploads++,l}catch(l){throw a||F(o),l}}getLayerData(e){if(!(e instanceof jd)||e.dimension!=="2d-array"&&e.dimension!=="3d"||e.format!=="rgba8unorm"||e.mipLevelCount!==1)throw new TypeError("需要单级 RGBA8 数组或体纹理");const{width:t,height:s,depth:i,dimension:n,data:a,version:o}=e,c=t*s*i*4;if(a.byteLength!==c)throw new RangeError("分层纹理 RGBA8 字节数与尺寸不符");const l=this.layers.get(e);if(l?.version===o)return l.view;const f=n==="2d-array",{maxTextureDimension2D:u,maxTextureDimension3D:h,maxTextureArrayLayers:p}=this.device.limits;if(f?Math.max(t,s)>u||i>p:Math.max(t,s,i)>h)throw new RangeError(n+" 纹理尺寸或层数超过设备限制");const d=[t,s,i],m=l?.handle??_e(this.device,"textures",{size:d,dimension:f?"2d":"3d",mipLevelCount:e.mipLevelCount,format:e.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});try{const g=l?.view??m.createView({dimension:n});if(this.device.queue.writeTexture({texture:m},a.buffer,{offset:a.byteOffset,bytesPerRow:t*4,rowsPerImage:s},d),l)l.version=o;else{const v=()=>{y(),this.layers.delete(e),F(m),this.bytes-=c},y=e.onDispose(v);this.layers.set(e,{handle:m,view:g,version:o,stop:v}),this.bytes+=c,this.peakBytes=Math.max(this.peakBytes,this.bytes)}return this.uploaded+=c,this.uploads++,g}catch(g){throw l||F(m),g}}sampler(e,t){const s=e??this.white,i=t===void 0?s.samplerKey:s.samplerKey+":"+t;let n=this.samplers.get(i);return n||(n=this.device.createSampler({addressModeU:s.wrapS,addressModeV:s.wrapT,minFilter:s.minFilter,magFilter:s.magFilter,mipmapFilter:s.mipmapFilter,maxAnisotropy:s.effectiveAnisotropy,lodMaxClamp:t}),this.samplers.set(i,n)),n}allocate(e,t,s){const i=t.startsWith("bc")?"texture-compression-bc":t.startsWith("etc2")?"texture-compression-etc2":t.startsWith("astc")?"texture-compression-astc":void 0;if(i&&!this.device.features.has(i))throw new Error("Texture "+s+": Device did not enable "+i+", transcode again for this device");const{width:n,height:a}=e[0];if(Math.max(n,a)>this.device.limits.maxTextureDimension2D)throw new RangeError("贴图超过设备限制");const o=_e(this.device,"textures",{size:[n,a],mipLevelCount:e.length,format:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),c=e.reduce((l,f)=>l+f.data.byteLength,0);return this.bytes+=c,this.peakBytes=Math.max(this.peakBytes,this.bytes),{handle:o,bytes:c,view:o.createView(),owners:new Set,lastUsed:this.frame,version:-1}}destroy(e){F(e.handle),this.bytes-=e.bytes}upload(e,t,s){const i=this.allocate(e,t,s);try{const n=t.startsWith("rgba")?1:4;return e.forEach(({width:a,height:o,data:c},l)=>{const f=Math.ceil(o/n);this.device.queue.writeTexture({texture:i.handle,mipLevel:l},c,{bytesPerRow:c.byteLength/f},[Math.ceil(a/n)*n,f*n])}),this.uploaded+=i.bytes,this.uploads++,i}catch(n){throw this.destroy(i),n}}schedule(e,t={}){const{bytesPerFrame:s=4*1024*1024,maxResidentBytes:i=1/0,millisecondsPerFrame:n=2,priority:a=0,signal:o}=t,c=e.source.blocks?4:1,l=c===4?16:e.semantic==="hdr"?8:4;if(!Number.isSafeInteger(s)||s<l||!(i>=0)||!(n>0)||!Number.isFinite(a))throw new RangeError("Invalid texture upload budget");if(e.source.images.length!==1)throw new TypeError("Staged upload requires a 2D texture");const f=on(e),u=e.version,h=this.pending.get(f);if(h?.version===u)return h.task;h?.task.cancel(),this.failures.get(e.source)?.delete(f);const p=this.entries.get(f);if(p?.version===u&&!o?.aborted)return this.get(e),{state:"ready",uploadedBytes:0,totalBytes:p.bytes,cancel(){}};const d=e.mipmaps(),m=d.reduce((M,k)=>M+k.data.byteLength,0);let g=d.length-1,v=0,y,w;const x={state:"queued",uploadedBytes:0,totalBytes:m,error:void 0,cancel:()=>b("cancelled")},b=(M,k)=>{if(!(x.state!=="queued"&&x.state!=="uploading")){if(x.state=M,M==="failed"){x.error=k instanceof Error?k:new Error(String(k));const E=this.failures.get(e.source)??new Map;E.set(f,{version:u,error:x.error}),this.failures.set(e.source,E)}o?.removeEventListener("abort",x.cancel),w?.(),this.pending.delete(f),y&&this.destroy(y),d.length=0,x.cancel=()=>{}}},S={task:x,textureId:e.id,version:u,priority:a,queued:this.frame,next:()=>{if(e.version!==u||on(e)!==f)return x.cancel();const M=performance.now();try{if(!y){if(this.bytes+m>i)throw new RangeError("Texture resident budget exceeded");y=this.allocate(d,e.format,e.id)}x.state="uploading";let k=Math.floor(s/l);do{const{width:z,data:R}=d[g],B=Math.ceil(z/c),P=v%B,L=Math.floor(v/B),C=Math.min(k,R.byteLength/l-v),j=Math.min(B-P,C),I=j===B?Math.floor(C/B):1,G=j*I*l,$=new Uint8Array(R.buffer,R.byteOffset+v*l,G);this.device.queue.writeTexture({texture:y.handle,mipLevel:g,origin:[P*c,L*c]},$,{bytesPerRow:j*l},[j*c,I*c]),k-=j*I,v+=j*I,this.uploaded+=G,x.uploadedBytes+=G,v*l===R.byteLength&&(g&&(S.preview=y.handle.createView({baseMipLevel:g,mipLevelCount:d.length-g})),v=0,g--)}while(k&&g>=0&&performance.now()-M<n);if(g>=0)return;y.version=u;const E=this.entries.get(f);E?(this.destroy(E),Object.assign(E,y,{owners:E.owners})):this.entries.set(f,y),y=void 0,this.uploads++,b("ready"),this.get(e)}catch(k){b("failed",k)}}};return o?.aborted?x.cancel():(this.pending.set(f,S),w=e.onDispose(x.cancel),o?.addEventListener("abort",x.cancel,{once:!0})),x}update(e,t,s,i){let n=s,a=0;e.version=-1;for(const[o,c]of t.entries()){o&&i&&(n=void 0);const{data:l,width:f,height:u}=c;if(o&&n){const g=t[o-1],v=Math.floor(n.x*f/g.width),y=Math.floor(n.y*u/g.height);n={x:v,y,width:Math.ceil((n.x+n.width)*f/g.width)-v,height:Math.ceil((n.y+n.height)*u/g.height)-y}}const h=n??{x:0,y:0,width:f,height:u},p=l.BYTES_PER_ELEMENT*4,d=h.width*p;let m=l;if(n){const g=new Uint8Array(l.buffer,l.byteOffset,l.byteLength),v=new Uint8Array(d*h.height);for(let y=0;y<h.height;y++){const w=((h.y+y)*f+h.x)*p;v.set(g.subarray(w,w+d),y*d)}m=v}this.device.queue.writeTexture({texture:e.handle,mipLevel:o,origin:[h.x,h.y]},m,{bytesPerRow:d},[h.width,h.height]),a+=m.byteLength}s&&this.partialUploads++,this.uploads++,this.uploaded+=a}coverageMap(e,t){const s=e.opacity>0?e.alphaTest/e.opacity:0;return t==="alphaMap"?this.get(e.alphaMap,!1,t,!1,s,e.alphaMapChannel):this.get(e.map,!1,t,e.transparent||e.alphaTest>0,e.alphaMap?0:s)}get(e,t=!1,s,i=!1,n=0,a="g"){const o=e??this.white;if(e||(t=!1),!t&&o.source.images.length!==1)throw new Error("材质二维槽不能绑定立方体");e&&s&&Bw(e,s);const c=!!e&&!o.source.blocks&&!t&&i&&o.semantic==="color",l=e&&!o.source.levels&&!t&&(s==="map"||s==="alphaMap")&&o.generateMipmaps&&o.preserveAlphaCoverage&&(o.semantic==="color"||o.semantic==="data")&&(o.source.width>1||o.source.height>1)?Nd(n):0,f=l&&s==="alphaMap"?Rw[a]:3,u=(t?"ibl":c?"premultiplied":"2d")+":"+l+":"+f,h=t?[u,o.source.id,o.source.version,o.semantic].join(":"):on(o,u,c),p=this.owners.get(o)?.get(u);let d=this.entries.get(h);const m=this.pending.get(h);if(m&&m.version===o.version)return d?.view??(p&&this.entries.get(p.key)?.view)??m.preview??this.get(null);const g=this.failures.get(o.source)?.get(h);if(g?.version===o.version){const y=d??(p&&this.entries.get(p.key));if(y)return y.view;throw g.error}if(!d||d.version!==o.version){if(t&&o.source.blocks)throw new Error("IBL requires decoded images");if(t){this.ensureLookup();const y=this.environmentLighting&&lc(o,this.environmentLighting,!1);if(y&&y.width>128){const w=_e(this.device,"textures",{size:[y.width,y.width/2],mipLevelCount:y.levels.length,format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});try{this.uploaded+=kh(this.device,o,y,w),d={handle:w,bytes:y.bytes,view:w.createView(),owners:new Set,lastUsed:this.frame,version:-1},this.bytes+=y.bytes,this.peakBytes=Math.max(this.peakBytes,this.bytes)}catch(x){throw F(w),x}}else{const{levels:w}=lu(o);d=this.upload(w.map(x=>Ur(x,"hdr",!1)[0]),"rgba16float")}}else{const y=l?n:0,w=c?Vd(qd(Ur(o.image,"color",o.generateMipmaps,!0),y)):o.mipmaps(0,y,f);d?this.update(d,w,d.version<0?void 0:o.source.regionSince(d.version),!!l):d=this.upload(w,o.format,o.id)}d.version=o.version,this.entries.set(h,d),l&&this.cutouts.add(d)}d.lastUsed=this.frame;const v=this.dimensions.get(o.source);if(!v||v.width!==o.source.width||v.height!==o.source.height){if(v){for(const[y,w]of this.owners)if(y.source===o.source)for(const x of w.values())x.stop()}this.dimensions.set(o.source,{width:o.source.width,height:o.source.height})}else p&&p.key!==h&&p.stop();if(!d.owners.has(o)){const y=this.owners.get(o)??new Map;this.owners.set(o,y),d.owners.add(o);const w=()=>{x(),y.delete(u),y.size||this.owners.delete(o),d.owners.delete(o),d.owners.size||(this.entries.delete(h),this.cutouts.delete(d),F(d.handle),this.bytes-=d.bytes)},x=o.onDispose(w);y.set(u,{key:h,stop:w})}return d.view}ensureLookup(){if(this.brdf)return;let e=cp();if(this.environmentLighting){const t=e.data.slice();for(let s=0;s<t.length;s+=4)t[s+2]=+(this.environmentLighting.multiscattering!==!1),t[s+3]=+(this.environmentLighting.specularOcclusion===!1);e={...e,data:t}}this.brdf=this.upload(Ur(e,"hdr",!1),"rgba16float")}get lookup(){return this.brdf?.view??this.get(null)}getColorLUT(e){if(this.grade?.source===e)return this.grade.view;const t=e.size,s=e.toArray(),i=new Float32Array(t**3*4);for(let o=0,c=0;o<s.length;o+=3,c+=4)i[c]=s[o],i[c+1]=s[o+1],i[c+2]=s[o+2],i[c+3]=1;const{data:n}=Ur({data:i,width:t,height:t*t},"hdr",!1)[0],a=_e(this.device,"textures",{label:"Color LUT",dimension:"3d",size:[t,t,t],format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});try{this.device.queue.writeTexture({texture:a},n,{bytesPerRow:t*8,rowsPerImage:t},[t,t,t]);const o=a.createView(),c=n.byteLength;return this.peakBytes=Math.max(this.peakBytes,this.bytes+c),this.releaseColorLUT(),this.grade={source:e,handle:a,view:o,bytes:c},this.bytes+=c,this.uploaded+=c,this.uploads++,o}catch(o){throw F(a),o}}releaseColorLUT(){this.grade&&(F(this.grade.handle),this.bytes-=this.grade.bytes,this.grade=void 0)}dispose(){this.releaseColorLUT();for(const e of this.pending.values())e.task.cancel();for(const e of this.videos.values())e.stop();for(const e of this.layers.values())e.stop();for(const e of this.owners.values())for(const t of e.values())t.stop();F(this.brdf?.handle),this.brdf=void 0,this.samplers.clear(),this.bytes=0,this.peakBytes=0}}class Aw{constructor(e,t){this.device=e,this.invalidateBinding=t}device;invalidateBinding;entries=new Map;uploaded=0;bytes=0;bufferFor(e){return this.entries.get(e)?.resource.buffer}release(e){this.entries.get(e)?.release()}get(e){const t=e.bindings;if(!t){this.release(e);return}const{layout:s,values:i}=t,n=s.size,a=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxUniformBufferBindingSize);if(n>a){const o=s.fields.find(c=>c.offset+c.size>a)??s.fields.at(-1);throw new RangeError("material.Params."+o.name+" 超出设备限制 "+n+" B / "+a+" B")}return this.upload(e,s.write(i))}upload(e,t){const s=t.byteLength;let i=this.entries.get(e);if(!i||i.previous.byteLength!==s){i?.release();const n=le(this.device,"parameters",{size:s,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),a=()=>{o(),this.entries.delete(e),this.invalidateBinding?.(e),this.bytes-=s,F(n)},o=e.onDispose(a);i={resource:{buffer:n},previous:t,release:a},this.entries.set(e,i),this.bytes+=s}else{const{previous:n}=i;if(n===t||t.every((a,o)=>a===n[o]))return i.resource}try{this.device.queue.writeBuffer(i.resource.buffer,0,t)}catch(n){throw i.release(),n}return this.uploaded+=s,i.previous=t,i.resource}dispose(){for(const e of this.entries.values())e.release()}}const xn=new WeakMap,Tf=new WeakMap;function Iw(r){return xn.get(r)}async function ex(r,e,t,s,i){const n=Un.get(r);if(!n||r.deviceState!=="ready")throw new Error("Shadow view requires an initialized WebGPU renderer");if(xn.has(n))throw new Error("Recursive shadow view capture");const a=r.deviceGeneration,o=(Tf.get(n)??0)+1;Tf.set(n,o);const c={objects:[],layers:[]};let l;xn.set(n,c);try{l=r.captureHDR(e,t,s,i)}finally{xn.delete(n)}const f=r.getSceneComputeInfo();return{...await l,...c,viewId:t.id,submission:o,generation:a,compute:f}}function Tw(r,e,t,s,i,n){const a=r.map((y,w)=>w);e&&a.sort((y,w)=>r[w].priority-r[y].priority||r[w].size-r[y].size||r[y].id-r[w].id);const o=[],c=[],l=new Map;let f=0,u=0,h=!1;const p=Math.floor(Math.min(n.maxBufferSize,n.maxStorageBufferBindingSize)/256);for(const y of a){const w=r[y],x=Number(e&&!!o.length&&w.size!==o[0].width),b=o[x],S=b?.count??0,M=Math.max(b?.width??0,w.size),k=S+w.count,E=f+4*(M*M*k-(b?.width??0)**2*S),z=M>n.maxTextureDimension2D?"dimension":k>n.maxTextureArrayLayers?"layers":u+w.count>p?"buffer":E<=i?null:"bytes";if(z){l.set(y,z);continue}o[x]={width:M,height:M,count:k},u+=w.count,f=E,c.push({index:y,group:x,base:S}),h||=w.contact}const d=o[0]?.width??1,m=h?e?{width:t,height:s,layer:u,bytes:t*s*4,requiredBytes:f+t*s*4,limit:Math.max(t,s)>n.maxTextureDimension2D?"dimension":f+t*s*4>i?"bytes":null}:gy(d,u,t,s,i,n):null,g=m&&u+1>p?{...m,limit:"buffer"}:m,v=g&&!g.limit?g:null;return v&&(e?o[2]={width:t,height:s,count:1}:o[0]={width:v.width,height:v.height,count:u+1},f=v.requiredBytes),o.length||o.push({width:1,height:1,count:1}),{groups:o,admitted:c,rejected:l,layers:u,bytes:f,plan:g,camera:v}}const Ns=256;function ja(r){return r&&[r.allocationKey,r.preserveAlphaCoverage,r.samplerKey,r.channel,r.offset.x,r.offset.y,r.center.x,r.center.y,r.uvTransformMode,r.rotation,r.repeat.x,r.repeat.y]}function Lw({group:r,mesh:e,geometry:t,material:s,matrixWorld:i}){if(!e.clipping&&!s.alphaTest&&!s.displacementMap&&!s.vertexExtension&&!(s instanceof Ne)){const n=[e.id,e.poseVersion,t.id,t.version,t.index?.version,(r??t.drawRange).start,(r??t.drawRange).count,s.side,s.vertexColors,s.displacementScale,s.displacementBias],a=i.elements;for(let o=0;o<16;o++)n.push(a[o]);for(const o in t.attributes)n.push(t.attributes[o].version);return n}return JSON.stringify([e.id,Array.from(i.elements),e.poseVersion,t.id,t.version,t.index?.version,r??t.drawRange,Object.values(t.attributes).map(n=>n.version),s.side,s.vertexColors,s.alphaTest,s.alphaTest?[s.id,s.version,s.opacity,ja(s.map),ja(s.alphaMap),s.alphaMapChannel]:null,ja(s.displacementMap),s.displacementMap?[s.id,s.version]:null,s.displacementScale,s.displacementBias,s.vertexExtension,s instanceof Ne?[s.id,s.version]:null,e.clipping])}function Uw(r,e){if(r.length!==e.length)return!1;for(let t=0;t<e.length;t++){const s=r[t],i=e[t];if(s!==i){if(typeof s=="string"||typeof i=="string"||s.length!==i.length)return!1;for(let n=0;n<s.length;n++)if(s[n]!==i[n])return!1}}return!0}class Pi{constructor(e,t="uniform"){this.device=e,this.requested=t,this.grouped=t==="grouped"&&e.limits.maxSampledTexturesPerShaderStage>=18,this.readLayout=e.createBindGroupLayout({entries:Pi.entries(!1,this.grouped)}),this.grouped&&Eh.add(this.readLayout),this.writeLayout=e.createBindGroupLayout({entries:Pi.entries(!0)}),this.sampler=e.createSampler({compare:"less-equal"}),this.nearest=e.createSampler()}device;requested;readLayout;writeLayout;sampler;nearest;atlases=[];grouped;views;readGroup;writeGroup;cache=[];get bytes(){return this.atlases.reduce((e,t)=>e+(t?t.width*t.height*t.depthOrArrayLayers*4:0),0)}get bufferBytes(){return this.views?.size??0}static entries(e,t=!1){const s=GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE;return e?[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{hasDynamicOffset:!0,minBindingSize:64}}]:[{binding:0,visibility:s,texture:{sampleType:"depth",viewDimension:"2d-array"}},{binding:1,visibility:s,sampler:{type:"comparison"}},{binding:2,visibility:s,buffer:{type:"read-only-storage"}},{binding:3,visibility:s,buffer:{type:"uniform",minBindingSize:Ns}},...t?[5,6].map(i=>({binding:i,visibility:s,texture:{sampleType:"depth",viewDimension:"2d-array"}})):[],{binding:4,visibility:s,sampler:{type:"non-filtering"}}]}reserve(e,t){let s=!1;for(let n=0;n<Math.max(e.length,this.atlases.length);n++){const a=this.atlases[n],o=e[n];!a&&!o||a&&o&&a.width===o.width&&a.height===o.height&&a.depthOrArrayLayers===o.count||(s=!0,this.readGroup=void 0,n!==2&&(this.cache=[]),F(a),this.atlases[n]=void 0,o&&(this.atlases[n]=_e(this.device,"shadows",{size:[o.width,o.height,o.count],format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING})))}if(this.views?.size!==t*Ns&&(F(this.views),this.views=le(this.device,"shadows",{size:t*Ns,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),s=!0),!s&&this.readGroup)return;const i=this.atlases[0].createView({dimension:"2d-array"});this.readGroup=this.device.createBindGroup({layout:this.readLayout,entries:[{binding:0,resource:i},...this.grouped?[1,2].map(n=>({binding:n+4,resource:this.atlases[n]?.createView({dimension:"2d-array"})??i})):[],{binding:3,resource:{buffer:this.views,size:Ns}},{binding:4,resource:this.nearest},{binding:1,resource:this.sampler},{binding:2,resource:{buffer:this.views}}]}),this.writeGroup=this.device.createBindGroup({layout:this.writeLayout,entries:[{binding:0,resource:{buffer:this.views,size:64}}]})}encode(e,t,s,i,n,a,{width:o,height:c},l,f){const u=[],h=[],p=Iw(this.device);p&&(p.objects=[...new Set(n.filter(B=>!B.culled).map(B=>B.id))]);const d=this.device.limits,m=s.flatMap((B,P)=>{if(!B.castShadow)return[];const L=lp(B,t);return L.length?[{light:B,i:P,views:L,id:B.id,count:L.length,size:B.shadow.mapSize,priority:+(L[0].worldUnitsPerTexel>0),contact:B.shadow.contactLength>0}]:[]}),{groups:g,admitted:v,rejected:y,plan:w,camera:x}=Tw(m,this.grouped,o,c,e.shadowBudgetBytes,d),b={shadowLayout:this.grouped?"grouped":"uniform",layoutFallback:!this.grouped&&this.requested==="grouped"?"bindings":void 0};for(const[B,P]of y)if(m[B].light instanceof dr)throw RangeError("矩形面光投影超限 "+P);for(const{index:B}of v){const{light:P,views:L}=m[B];if(P instanceof dr)for(const C of L){const j=new Rn().setFromProjectionMatrix(C.matrix).planes;for(const I of n)if(I.mesh.receiveShadow&&!I.culled){const{min:G,max:$}=I.bounds;for(const _ of j){const{x:K,y:re,z:X}=_.normal;if(K*(K>0?G.x:$.x)+re*(re>0?G.y:$.y)+X*(X>0?G.z:$.z)+_.constant<0)throw RangeError("接影物体超出矩形面光投影范围 "+I.id)}}}}for(const[B,P]of y){const{light:L}=m[B];h.push({...b,budgetLimit:P,lightId:L.id,level:-1,reason:"budget",calls:0,bytes:0,cpuMs:0,worldUnitsPerTexel:0,filter:null,maxFilterRadius:0,blockerSamples:0,filterSamples:0,contactReason:L.shadow.contactLength?"budget":"off",contactSamples:0,contactBytes:0,contactCalls:0}),p?.layers.push({...h[h.length-1],objects:[]})}for(const{index:B,group:P,base:L}of v){const{light:C,views:j,i:I}=m[B];i[I*16+14]=u.length,i[I*16+15]=j.length,j.forEach((G,$)=>u.push({light:C,level:$,view:G,group:P,slot:L+$}))}const S=u.findIndex(B=>B.light.shadow.contactLength>0),M=u.length+ +!!x;this.reserve(g,M||1);const k=new Float32Array(M*Ns/4),E=[],z=[];u.length&&n.forEach((B,P)=>{const{material:L,mesh:C}=B;if(!C.castShadow||L.transparent&&!L.alphaTest)return;const j=L.alphaTest>0&&L instanceof is&&(L.targetInputs.length>0||L.dataInputs.length>0||!!L.videoInput);z.push({i:P,dynamicCoverage:j})});let R=0;if(x){const B=x.layer*Ns,P=this.grouped?2:0,L=this.grouped?0:x.layer;k.set([P,L],B/4+48);const C=t.projectionMatrix.elements;k.set(l.elements,B/4),k.set([C[10],C[14],C[11],C[15],o,c],B/4+16);const j=new Me().copy(t.matrixWorld);j.elements.fill(0,12,15),k.set(j.multiply(t.projectionMatrixInverse).elements,B/4+28);const I=a.beginRenderPass({...Ae(a,"contactDepth"),colorAttachments:[],depthStencilAttachment:{view:this.atlases[P].createView({dimension:"2d",baseArrayLayer:L,arrayLayerCount:1}),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});I.setViewport(0,0,o,c,0,1),R=f(I,z.filter(G=>!n[G.i].culled).map(G=>G.i),this.writeGroup,B),I.end()}return u.forEach(({light:B,level:P,view:L,group:C,slot:j},I)=>{const{width:G,height:$}=g[C];k.set([C,j],I*Ns/4+48);const _=performance.now(),{matrix:K,end:re,blendStart:X,worldUnitsPerTexel:J}=L,{bias:Q,normalBias:ue,mapSize:A,cache:D,needsUpdate:O,contactLength:T,contactSteps:V}=B.shadow,{radiusScale:N,diskOffset:q,...ee}=fp(B.shadow,L),ne=I*Ns;k.set(K.elements,ne/4),k.set([re,X,Q,ue,A,G,+(ee.filter==="pcf"),J,N,ee.maxFilterRadius,x?T:0,x?.layer??0],ne/4+16);const ce=x&&T?V:0;k.set([ee.blockerSamples,ee.filterSamples,ce,q],ne/4+44);const ie=new Rn().setFromProjectionMatrix(K),se=z.filter(pe=>ie.intersectsBox(n[pe.i].bounds)),he=[B.id,P,A,C,j,...k.subarray(ne/4,ne/4+16)].join(","),Se=se.map(pe=>pe.key??=Lw(n[pe.i])),de=this.cache[I],ze=!D||O||se.some(pe=>pe.dynamicCoverage)?"forced":de?de.projection!==he?"projection":Uw(de.casters,Se)?"cached":"casters":"allocated";E.push({projection:he,casters:Se});let Z=0;if(ze!=="cached"){const pe=a.beginRenderPass({...Ae(a,"shadow"+I),colorAttachments:[],depthStencilAttachment:{view:this.atlases[C].createView({dimension:"2d",baseArrayLayer:j,arrayLayerCount:1}),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});pe.setViewport(0,0,A,A,0,1),Z=f(pe,se.map(Ue=>Ue.i),this.writeGroup,ne),pe.end()}h.push({...b,atlasGroup:C,atlasLayer:j,lightId:B.id,level:P,reason:ze,calls:Z,...ee,contactReason:T?x?"active":"budget":"off",atlasWidth:G,atlasHeight:$,contactRequiredBytes:T?w?.requiredBytes:void 0,contactLimit:T?w?.limit:void 0,contactSamples:ce,contactBytes:x&&I===S?x.bytes:0,contactCalls:I===S?R:0,bytes:G*$*4,worldUnitsPerTexel:J,cpuMs:performance.now()-_}),p&&p.layers.push({...h[h.length-1],objects:[...new Set(se.map(pe=>n[pe.i].id))]})}),k.length&&this.device.queue.writeBuffer(this.views,0,k),{group:this.readGroup,stats:h,uploaded:k.byteLength,commit:()=>{this.cache=E;for(const{light:B}of u)B.shadow.needsUpdate=!1}}}dispose(){for(const e of this.atlases)F(e);F(this.views),this.atlases=[],this.views=void 0,this.readGroup=this.writeGroup=void 0,this.cache=[]}}const Mn=40,To=Mn*4;class Cw{buffer;data=new Float32Array(0);previous=new Uint32Array(0);parent=new Me;camera=new Me;world=new Me;clip=new Me;normal=new fu;source=-1;version=0;valid=0;get bytes(){return this.buffer?.size??0}upload(e,t,s,i){const n=t.count,a=n*To;if(!this.buffer||this.bytes<a||this.bytes>Math.max(65536,a*4)){const p=le(e,"objects",{label:"Forward instance transforms",size:a,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.dispose(),this.buffer=p,this.data=new Float32Array(n*Mn),this.previous=new Uint32Array(this.data.length)}const c=this.source===t.id&&this.valid===n&&s.elements.every((p,d)=>p===this.parent.elements[d])&&i.elements.every((p,d)=>p===this.camera.elements[d])?t.editsSince(this.version,t.instanceEditCapacity):null,{data:l,world:f,clip:u}=this;for(let p=0;p<(c?.length??n);p++){const d=c?c[p]:p,m=Mn*d;t.getMatrixAt(d,f).premultiply(s),l.set(u.multiplyMatrices(i,f).elements,m);const g=f.elements,v=ad(f,this.normal);for(let y=0;y<3;y++){const w=m+16+y*4;for(let x=0;x<3;x++)l[w+x]=g[y*4+x],l[w+12+x]=v[y*3+x];l[w+3]=g[12+y],l[w+15]=t.records[d*16+12+y]}}const h=Or(e.queue,this.buffer,l,this.previous,Mn,n,this.valid,c??void 0);return this.camera.copy(i),this.parent.copy(s),this.valid=n,this.source=t.id,this.version=t.instanceVersion,{...h,buffer:this.buffer}}dispose(){F(this.buffer),this.buffer=void 0,this.valid=0,this.source=-1,this.data=new Float32Array(0),this.previous=new Uint32Array(0)}}const od={arrayStride:48,attributes:[{shaderLocation:6,offset:16,format:"float32x2"}]};function cd(r){return`
struct Record { x:vec4f, y:vec4f, z:vec4f, tint:vec4f }
@group(0) @binding(0) var<uniform> view: mat4x4f;
${r?`
@group(0) @binding(1) var<storage,read> records: array<Record>;
@group(0) @binding(2) var<storage,read> ids: array<u32>;
@group(0) @binding(3) var<storage,read> command: array<u32>;`:""}
@group(1) @binding(0) var image: texture_2d<f32>;
@group(1) @binding(1) var filtering: sampler;

struct VertexOutput {
  @builtin(position) position:vec4f,
  @location(0) rgb:vec3f,
  @location(1) uv:vec2f,
}
@vertex fn vertexMain(@location(0) position:vec3f, @location(6) uv:vec2f,
    ${r?"@builtin(instance_index) slot:u32":`
    @location(2) x:vec4f, @location(3) y:vec4f, @location(4) z:vec4f, @location(5) tint:vec4f`}) -> VertexOutput {
  ${r?`
  var source = slot;
  if (command[6] == 0u) { source = ids[slot]; }
  let r = records[source];`:"let r = Record(x,y,z,tint);"}
  let p = vec4f(position,1.);
  let world = vec4f(dot(r.x,p),dot(r.y,p),dot(r.z,p),1.);
  return VertexOutput(view*world,r.tint.rgb,uv);
}
@fragment fn fragmentMain(input:VertexOutput) -> @location(0) vec4f {
  let texel = textureSample(image,filtering,input.uv);
  return vec4f(input.rgb * texel.rgb,1.);
}
`}const Lf=cd(!1),ld=cd(!0),Uf=uu,Na=new WeakMap;class zc{constructor(e){this.device=e}device;static isTransient(e){return Na.has(e)}textures=[];storage=[];bufferAt(e){return this.storage[e]}bytes=0;allocations=0;reservationPeak=0;peakBytes=0;get trace(){return Kt.get(this.device)}reserve(e,t,s,i=!0,n=1/0,a=[]){const o=Math.ceil(t/2),c=Math.ceil(s/2);let l=0;for(const{format:p,samples:d,half:m}of e){const g=Uf[p];if(!g)throw Error("未知附件格式 "+p);l+=(m?o*c:t*s)*g*d}for(const p of a){if(p.bytes>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("临时存储缓冲超过设备上限 "+p.bytes);l+=p.bytes}if(l>n)throw new RangeError("临时附件超出预算 "+l+" B / "+n+" B");const f=this.textures.slice(),u=this.storage.slice(),h=[];try{const p=e.map(({format:g,samples:v,half:y=!1})=>{const w=y?o:t,x=y?c:s,b=i?f.findIndex(M=>M.format===g&&M.sampleCount===v&&M.width===w&&M.height===x&&Na.get(M)===y):-1;if(b>=0)return f.splice(b,1)[0];const S=_e(this.device,"transient",{size:[w,x],format:g,sampleCount:v,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return Na.set(S,y),h.push(S),S}),d=a.map(({bytes:g})=>{const v=i?u.findIndex(w=>w.size===g):-1;if(v>=0)return u.splice(v,1)[0];const y=le(this.device,"transient",{size:g,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});return h.push(y),y}),m=f.reduce((g,v)=>g+v.width*v.height*v.sampleCount*Uf[v.format],0)+u.reduce((g,v)=>g+v.size,0);this.reservationPeak=l+m,this.peakBytes=Math.max(this.peakBytes,this.reservationPeak);for(const g of f)F(g);for(const g of u)F(g);return this.storage=d,this.textures=p,this.bytes=l,this.allocations+=h.length,p}catch(p){for(const d of h)F(d);throw p}}dispose(){for(const e of this.storage)F(e);this.storage=[];for(const e of this.textures)F(e);this.textures=[],this.bytes=0}}const Dw={describe(r){return{width:r.width,height:r.height,format:r.format,samples:r.sampleCount,dimension:r.dimension,layers:r.depthOrArrayLayers,levels:r.mipLevelCount,transient:zc.isTransient(r),sampleable:!!(r.usage&GPUTextureUsage.TEXTURE_BINDING),renderable:!!(r.usage&GPUTextureUsage.RENDER_ATTACHMENT)}},view(r,e){return e?r.createView({dimension:"2d",baseMipLevel:e.mip,mipLevelCount:1,baseArrayLayer:e.layer,arrayLayerCount:1}):r.createView()}};class fd extends up{constructor(){super(Dw)}}class Gw{view=new Me;source=-1;version=-1;changes=0;still=0;reset(){this.source=-1,this.changes=this.still=0}select(e,t){return(this.source!==e.id||this.version!==e.instanceVersion)&&this.reset(),this.changes<2?"cpu":Math.floor(t/3)*e.count>=4e6?"indirect":"direct"}observe(e,t,s,i){const n=this.source===e.id&&!t.elements.every((a,o)=>a===this.view.elements[o]);this.view.copy(t),this.source=e.id,this.version=e.instanceVersion,s?(this.changes=n&&i?Math.min(2,this.changes+1):0,this.still=0):n?this.still=0:++this.still>=8&&this.reset()}}const Ow=`
@group(0) @binding(0) var<uniform> view:mat4x4f;
@group(0) @binding(1) var<storage,read> records:array<mat4x4f>;
@group(0) @binding(2) var<storage,read_write> ids:array<u32>;
@group(0) @binding(3) var<storage,read> command:array<u32>;
@group(0) @binding(4) var<uniform> stage:vec2u;
fn depth(id:u32)->f32 {
  let r=records[id];
  let clip=view*vec4f(r[0].w,r[1].w,r[2].w,1.);
  return clip.z/max(clip.w,1e-10);
}
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid:vec3u) {
  let p=stage.x;
  let k=stage.y;
  let i=(gid.x/k)*2u*k + gid.x%k + k%p;
  let j=i+k;
  if (j>=command[1] || i/(2u*p)!=j/(2u*p)) {return;}
  let a=ids[i];
  let b=ids[j];
  let x=depth(a);
  let y=depth(b);
  if (x<y || (x==y && a>b)) {ids[i]=b; ids[j]=a;}
}`;function ud(r,e){const t=Math.ceil(Math.log2(Math.max(1,r)));return e*t*(t+1)/2}class Fw{constructor(e){this.device=e,this.layout=e.createBindGroupLayout({entries:[0,1,2,3,4].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:t===0||t===4?"uniform":t===2?"storage":"read-only-storage",hasDynamicOffset:t===4}}))}),this.pipeline=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[this.layout]}),compute:{module:e.createShaderModule({code:Ow,label:"Visible instance ordering"}),entryPoint:"main"}})}device;pipeline;layout;stages;get bytes(){return this.stages?.size??0}encode(e,t,s){const i=this.device.limits.minUniformBufferOffsetAlignment,n=ud(s,i);if(!n)return;if(!this.stages||this.stages.size<n){F(this.stages),this.stages=le(this.device,"parameters",{size:n,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const l=new Uint32Array(this.stages.getMappedRange());let f=0;for(let u=1;u<s;u*=2)for(let h=u;h>=1;h/=2)l.set([u,h],f),f+=i/4;this.stages.unmap()}const a=[...t,{buffer:this.stages,size:8}].map((l,f)=>({binding:f,resource:l})),o=this.device.createBindGroup({layout:this.layout,entries:a}),c=e.beginComputePass({label:"Back-to-front visible slots"});c.setPipeline(this.pipeline);for(let l=0;l<n;l+=i)c.setBindGroup(0,o,[l]),c.dispatchWorkgroups(Math.ceil(s/128));c.end()}dispose(){F(this.stages),this.stages=void 0}}const Fr=128,lr=Fr/32,Sn=48,hd=32,dd=`
struct Record { x:vec4f, y:vec4f, z:vec4f, tint:vec4f }
@group(0) @binding(0) var<uniform> view: mat4x4f;
@group(0) @binding(1) var<storage,read> records: array<Record>;
`,pd=dd+`
@group(0) @binding(2) var<storage,read> ids: array<u32>;
@group(0) @binding(3) var<storage,read> command: array<u32>;
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) rgb: vec3f,
}
@vertex fn vertexMain(@location(0) position:vec3f, @location(1) color:vec3f,
    @builtin(instance_index) slot:u32) -> VertexOutput {
  var source = slot;
  if (command[6] == 0u) { source = ids[slot]; }
  let r = records[source];
  let p = vec4f(position, 1.);
  let world = vec4f(dot(r.x,p), dot(r.y,p), dot(r.z,p), 1.);
  return VertexOutput(view * world, r.tint.rgb * mix(vec3f(1.), color, r.tint.a));
}
@fragment fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  return vec4f(input.rgb, 1.);
}
`,jw=`
fn obscured(low:vec3f, high:vec3f) -> bool {
  if (!(low.z > 0. && low.z <= 1.)) { return false; }
  let dims = vec2u(batch.keep & 65535u, batch.keep >> 16u);
  let halfSize = vec2f(dims)*0.5;
  let start = floor((vec2f(low.x,-high.y)+1.)*halfSize)-1.;
  let end = ceil((vec2f(high.x,-low.y)+1.)*halfSize)+1.;
  let lo = vec2u(clamp(start,vec2f(0.),vec2f(dims)));
  let hi = vec2u(clamp(end,vec2f(0.),vec2f(dims)));
  if (any(hi <= lo)) { return false; }
  let extent = max(hi.x-lo.x,hi.y-lo.y);
  if (extent > 64u) { return false; }
  var size = (dims+1u)/2u;
  var scale = 2u;
  var offset = 0u;
  while (extent > 2u*scale) {
    offset += size.x*size.y;
    size = (size+1u)/2u;
    scale *= 2u;
  }
  let a = lo/scale;
  let b = (hi-1u)/scale;
  for (var y=a.y; y<=b.y; y++) {
    for (var x=a.x; x<=b.x; x++) {
      let farthest = bitcast<f32>(tests[offset+y*size.x+x]);
      if (!(low.z > farthest+0.000011)) { return false; }
    }
  }
  return true;
}
`,Nw=(r,e)=>dd+`
struct Batch {
  lo:vec3f, count:u32,
  hi:vec3f, capacity:u32,
  first:u32, length:u32, groups:u32, keep:u32,
}
@group(0) @binding(2) var<uniform> batch: Batch;
@group(0) @binding(3) var<storage,read_write> scratch: array<u32>;
@group(0) @binding(4) var<storage,read_write> ids: array<u32>;
@group(0) @binding(5) var<storage,read_write> command: array<u32>;
${r?"@group(0) @binding(6) var<storage,read> tests: array<u32>;":""}
${e?jw:""}

// Same mesh-local instance AABB as the CPU tree. Expand by the absolute
// dot-product terms before testing each clip plane, including cancellation.
// 0 outside the frustum, 1 visible, 2 occluded after frustum testing.
fn classifyBox(r: Record) -> u32 {
  let a = vec4f(batch.lo, 1.);
  let b = vec4f(batch.hi, 1.);
  let x = r.x * a;
  let y = r.y * a;
  let z = r.z * a;
  let u = r.x * b;
  let v = r.y * b;
  let w = r.z * b;
  let one = vec4f(1.);
  let error = 0.00000095367431640625;
  let span = max(abs(a),abs(b));
  let magnitude = vec3f(dot(abs(r.x),span),dot(abs(r.y),span),dot(abs(r.z),span));
  let pad = error * magnitude;
  let lo = vec3f(dot(min(x,u),one),dot(min(y,v),one),dot(min(z,w),one)) - pad;
  let hi = vec3f(dot(max(x,u),one),dot(max(y,v),one),dot(max(z,w),one)) + pad;
  let extent = max(abs(lo),abs(hi));
  let bias = error * (abs(view[0])*extent.x + abs(view[1])*extent.y + abs(view[2])*extent.z + abs(view[3]));
  // For constant w each clip coordinate has independent extrema. Select
  // their supporting corners without evaluating all eight matrix products.
  if (view[0].w==0. && view[1].w==0. && view[2].w==0. && view[3].w==1.) {
    let c0=view[0].xyz; let c1=view[1].xyz; let c2=view[2].xyz;
    let lower=min(c0*lo.x,c0*hi.x)+min(c1*lo.y,c1*hi.y)+min(c2*lo.z,c2*hi.z)+view[3].xyz-bias.xyz;
    let upper=max(c0*lo.x,c0*hi.x)+max(c1*lo.y,c1*hi.y)+max(c2*lo.z,c2*hi.z)+view[3].xyz+bias.xyz;
    let far=1.+bias.w;
    if (any(upper < vec3f(-far,-far,0.)) || any(lower > vec3f(far))) { return 0u; }
    ${e?`
    if (batch.keep>1u) {
      // Include rounding of the local box and both affine products, even
      // when large terms cancel. Avoid overflow for extreme source records.
      if (any(abs(r.x)>vec4f(1e8)) || any(abs(r.y)>vec4f(1e8)) || any(abs(r.z)>vec4f(1e8))) { return 1u; }
      let guard=2.*(bias.xyz+abs(c0)*pad.x+abs(c1)*pad.y+abs(c2)*pad.z)+vec3f(1e-18);
      if (obscured(lower-guard,upper+guard)) { return 2u; }
    }`:""}
    return 1u;
  }
  var lowOutside = vec3<bool>(true);
  var highOutside = vec3<bool>(true);
  ${e?`
  // With positive w the extrema of each projected coordinate on an
  // affine box occur at its corners. A near/eye crossing disables Hi-Z
  // only; keep testing the original six homogeneous frustum planes.
  var project=batch.keep>1u && all(abs(r.x)<=vec4f(1e8)) &&
    all(abs(r.y)<=vec4f(1e8)) && all(abs(r.z)<=vec4f(1e8));
  let guard=2.*(bias+abs(view[0])*pad.x+abs(view[1])*pad.y+abs(view[2])*pad.z)+vec4f(1e-18);
  var minimum=vec3f(2.);
  var maximum=vec3f(-2.);`:""}
  for (var i=0u; i<8u; i++) {
    let p = select(lo,hi,(vec3u(i) & vec3u(1,2,4)) != vec3u(0));
    let clip = view * vec4f(p,1.);
    let far = clip.w + bias.w;
    lowOutside = lowOutside & (clip.xyz + bias.xyz < vec3f(-far,-far,0.));
    highOutside = highOutside & (clip.xyz - bias.xyz > vec3f(far));
    ${e?`
    if (project) {
      let low=clip-guard;
      let high=clip+guard;
      project=low.w>0.000001 && low.z>0.;
      if (project) {
        // Select the divisor endpoint separately for each signed numerator.
        // Outward padding covers the final f32 divide and NDC conversion.
        let a=low.xyz/select(vec3f(high.w),vec3f(low.w),low.xyz<vec3f(0.));
        let b=high.xyz/select(vec3f(low.w),vec3f(high.w),high.xyz<vec3f(0.));
        minimum=min(minimum,a-error*max(abs(a),vec3f(1.)));
        maximum=max(maximum,b+error*max(abs(b),vec3f(1.)));
      }
    }`:""}
  }
  if (any(lowOutside | highOutside)) { return 0u; }
  ${e?"if (project && obscured(minimum,maximum)) { return 2u; }":""}
  return 1u;
}

// Each bit belongs to one source ID. Atomic OR never determines draw order.
// WGSL workgroup variables start at zero, including for a partial last group.
var<workgroup> masks: array<atomic<u32>, ${lr}>;
var<workgroup> occluded: atomic<u32>;
@compute @workgroup_size(${Fr})
fn classify(@builtin(global_invocation_id) id:vec3u, @builtin(local_invocation_index) lane:u32,
    @builtin(workgroup_id) group:vec3u) {
  var result = 0u;
  if (batch.keep != 0u && id.x < batch.count) { result = classifyBox(records[id.x]); }
  var keep = result==1u;
  var hidden = result==2u;
  ${r&&!e?`
  // keep=0/1 is the whole-batch flag. Larger values encode the first test
  // in the shared S63 list plus two. Only count frustum survivors as occluded.
  if (keep && batch.keep >= 2u) {
    hidden = tests[5u*(batch.keep-2u+id.x)+1u] == 0u;
    keep = !hidden;
  }`:""}
  let word = lane >> 5u;
  let bit = 1u << (lane & 31u);
  if (keep) { atomicOr(&masks[word],bit); }
  if (hidden) { atomicAdd(&occluded,1u); }
  workgroupBarrier();
  if (lane == 0u) {
    var total = 0u;
    for (var i=0u; i<${lr}u; i++) { total += countOneBits(atomicLoad(&masks[i])); }
    let rejected = atomicLoad(&occluded);
    if (batch.groups == 1u) { writeCommand(total,rejected); }
    else { scratch[group.x] = total | (rejected << 16u); }
  }
  if (batch.groups > 1u) {
    if (lane < ${lr}u) {
      scratch[batch.groups + group.x*${lr}u + lane] = atomicLoad(&masks[lane]);
    }
  } else if (keep) {
    var slot = countOneBits(atomicLoad(&masks[word]) & (bit-1u));
    for (var i=0u; i<word; i++) { slot += countOneBits(atomicLoad(&masks[i])); }
    if (slot < batch.capacity) { ids[slot] = id.x; }
  }
}

@compute @workgroup_size(1)
fn prefix() {
  // Reset on every dispatch and overwrite all eight words, even for a zero-count batch.
  var total = 0u;
  var hidden = 0u;
  for (var i=0u; i<batch.groups; i++) {
    let size = scratch[i];
    scratch[i] = total;
    total += size & 65535u;
    hidden += size >> 16u;
  }
  writeCommand(total,hidden);
}

fn writeCommand(total:u32,hidden:u32) {
  let overflow = total > batch.capacity;
  command[0] = batch.length;
  command[1] = select(total,batch.count,overflow);
  command[2] = batch.first;
  command[3] = 0u;
  command[4] = 0u;
  command[5] = total;
  command[6] = select(0u,1u,overflow);
  command[7] = hidden;
}

@compute @workgroup_size(${Fr})
fn scatter(@builtin(global_invocation_id) id:vec3u, @builtin(workgroup_id) group:vec3u) {
  if (id.x >= batch.count) { return; }
  let base = batch.groups + group.x*${lr}u;
  let word = batch.groups + (id.x >> 5u);
  let bit = 1u << (id.x & 31u);
  let mask = scratch[word];
  if ((mask & bit) == 0u) { return; }
  var slot = scratch[group.x] + countOneBits(mask & (bit-1u));
  for (var i=base; i<word; i++) { slot += countOneBits(scratch[i]); }
  if (slot < batch.capacity) { ids[slot] = id.x; }
}
`;function Cf(r,e){if(!r.length||Fr>e.maxComputeWorkgroupSizeX||Fr>e.maxComputeInvocationsPerWorkgroup||lr*4+16>e.maxComputeWorkgroupStorageSize||e.maxStorageBuffersPerShaderStage<4||(e.maxStorageBuffersInVertexStage??3)<3||e.maxUniformBuffersPerShaderStage<2||e.maxUniformBufferBindingSize<64)return;const t=e.minUniformBufferOffsetAlignment??256,s=e.minStorageBufferOffsetAlignment??256,i=(f,u)=>Math.ceil(f/u)*u;let n=0,a=0,o=0,c=0;const l=[];for(const{count:f,capacity:u,objectIndex:h}of r){if(f!==f>>>0||u!==u>>>0)return;const p=Math.max(1,Math.ceil(f/Fr)),d=Wr*Math.max(f,1),m=p===1?4:p*(1+lr)*4,g=Math.max(1,u)*4;if(p>e.maxComputeWorkgroupsPerDimension||d>e.maxBufferSize||Math.max(d,g,m)>e.maxStorageBufferBindingSize)return;const v=n+a+o+c,y=i(n,t),w=i(a,s),x=i(o,s),b=i(c,s);n=y+Sn,a=w+m,o=x+g;const S=hd+(h===void 0?0:4);if(S>e.maxStorageBufferBindingSize||(c=b+S,Math.max(n,a,o,c)>e.maxBufferSize))return;const M=n+a+o+c-v;l.push({groups:p,recordSize:d,paramOffset:y,scratchOffset:w,scratchSize:m,idOffset:x,idSize:g,commandOffset:b,commandSize:S,bytes:M})}return{params:n,scratch:a,ids:o,commands:c,slices:l}}class gd{constructor(e,t=vh){this.device=e,this.meshLayout=t}device;meshLayout;params;scratch;ids;commands;order;kernels;gatedKernels;depthKernels;draws=new Map;values=new Uint32Array(Sn/4);floats=new Float32Array(this.values.buffer);previous=[];uploadedBytes=0;pipelineSets=0;inputs=[];outputs=[];bind(e,t,s,i){const n=e[t];if(n?.owner===s&&n.resources.length===i.length&&i.every((o,c)=>{const l=n.resources[c];return l.buffer===o.buffer&&l.offset===o.offset&&l.size===o.size}))return n.group;const a=this.device.createBindGroup({layout:s.getBindGroupLayout(0),entries:i.map((o,c)=>({binding:c,resource:o}))});return e[t]={owner:s,resources:i,group:a},a}get pipelineCount(){return+!!this.order+(this.kernels?.length??0)+(this.gatedKernels?.length??0)+(this.depthKernels?.length??0)+this.draws.size}get bytes(){return(this.order?.bytes??0)+(this.params?.size??0)+(this.commands?.size??0)+(this.scratch?.size??0)+(this.ids?.size??0)}supported(e,t,s=1/0){return this.supportedBatches([{count:e,capacity:t}],s)}supportedBatches(e,t=1/0){const s=this.requiredBytes(e);return Number.isFinite(s)&&s<=t}requiredBytes(e,t=!1){const s=Cf(e,this.device.limits);if(!s)return 1/0;const i=(a,o)=>a?.size===o?0:o,n=t?ud(e[0].count,this.device.limits.minUniformBufferOffsetAlignment):0;return this.bytes+(n>(this.order?.bytes??0)?n:0)+i(this.ids,s.ids)+i(this.commands,s.commands)+i(this.scratch,s.scratch)+i(this.params,s.params)}createKernels(e=!1,t=!1){const s=this.device,i=["uniform","read-only-storage","uniform","storage","storage","storage"];e&&i.push("read-only-storage");const n=s.createBindGroupLayout({entries:i.map((c,l)=>({binding:l,visibility:GPUShaderStage.COMPUTE,buffer:{type:c}}))}),a=s.createPipelineLayout({bindGroupLayouts:[n]}),o=s.createShaderModule({code:Nw(e,t),label:"Lumesh visibility"});return["classify","prefix","scatter"].map(c=>s.createComputePipeline({layout:a,compute:{module:o,entryPoint:c},label:"Lumesh visibility "+c}))}draw(e,t,s=!1,i=!1){const n=e+(i?"/sorted":"")+(t?"/reverse":"")+(s?"/cell":"");let a=this.draws.get(n);if(!a){const o=this.device.createShaderModule({code:s?ld:pd,label:"Lumesh visible instances"});a=this.device.createRenderPipeline({layout:"auto",vertex:{module:o,entryPoint:"vertexMain",buffers:[...this.meshLayout.buffers,...s?[od]:[]]},fragment:{module:o,entryPoint:"fragmentMain",targets:[{format:e,blend:i?{color:{srcFactor:"constant",dstFactor:"one-minus-constant"},alpha:{srcFactor:"one",dstFactor:"zero"}}:void 0}]},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!i,depthCompare:t?"greater":"less"}}),this.draws.set(n,a)}return a}encode(e,t,s,i,n,a,o,c,l){return this.encodeBatches(e,[{records:t,box:i,count:n,capacity:a,first:o,length:c}],s,l)[0]}resize(e,t,s){if(e?.size===t)return e;const i=le(this.device,"compute",{size:t,usage:s});return F(e),i}encodeBatches(e,t,s,i,n=!1,a=!1){return this.encodeTables(e,t,s).map(({sources:o,outputs:c,...l},f)=>{a&&(this.order??=new Fw(this.device),this.order.encode(e,[...o,...c],t[f].count),l.bytes+=this.order.bytes);const u=this.draw(i,n,t[f].cellMap,a),h=this.bind(this.outputs,f,u,[...o,...c]);return{...l,pipeline:u,group:h}})}encodeTables(e,t,s){const i=this.device,n=Cf(t,i.limits);if(!n)throw new RangeError("Invalid visibility batch");const a=t.find(v=>v.levels)?.levels,o=a?.buffer??t.find(v=>v.perInstance)?.perInstance?.commands;for(const[v,y]of t.entries()){const{records:w,first:x,length:b,box:S}=y,M=y.perInstance??y.occlusion;if(a&&(M||y.levels&&y.levels!==a))throw new RangeError("Mixed visibility sources");if(M){const{commands:R,index:B}=M,P=y.perInstance?y.count:1;if(!Number.isSafeInteger(B)||B<0||(B+P)*20>R.size||(y.perInstance?y.occlusion||R!==o||i.limits.maxStorageBuffersPerShaderStage<5||R.size>i.limits.maxStorageBufferBindingSize||!(R.usage&GPUBufferUsage.STORAGE):!(R.usage&GPUBufferUsage.COPY_SRC)))throw new RangeError("Invalid visibility test range")}const k=y.view??s;if(!(w.usage&GPUBufferUsage.STORAGE)||w.size<n.slices[v].recordSize||!(k.usage&GPUBufferUsage.UNIFORM)||k.size<64||x!==x>>>0||b!==b>>>0)throw new RangeError("Invalid visibility batch");const{min:E,max:z}=S;if(S.isEmpty()||![E.x,E.y,E.z,z.x,z.y,z.z].every(R=>Number.isFinite(Math.fround(R))))throw new RangeError("Invalid visibility bounds")}const c=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC;(this.params?.size!==n.params||this.commands?.size!==n.commands)&&(this.previous.length=0);const l=this.params=this.resize(this.params,n.params,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),f=this.commands=this.resize(this.commands,n.commands,c|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST),u=this.scratch=this.resize(this.scratch,n.scratch,GPUBufferUsage.STORAGE),h=this.ids=this.resize(this.ids,n.ids,c),p=a?this.depthKernels??=this.createKernels(!0,!0):o?this.gatedKernels??=this.createKernels(!0):this.kernels??=this.createKernels();this.inputs.length=t.length,this.outputs.length>t.length&&(this.outputs.length=t.length),this.uploadedBytes=0;const d=t.map(({box:v,records:y,view:w,count:x,capacity:b,first:S,length:M,occlusion:k,perInstance:E,objectIndex:z},R)=>{const{groups:B,recordSize:P,paramOffset:L,scratchOffset:C,scratchSize:j,idOffset:I,idSize:G,commandOffset:$,commandSize:_,bytes:K}=n.slices[R],{min:re,max:X}=v;this.floats.set([re.x,re.y,re.z],0),this.floats.set([X.x,X.y,X.z],4),this.values[3]=x;const J=a&&t[R].levels?a.width+65536*a.height:E?E.index+2:1;this.values.set([b,S,M,B,J],7);const Q=this.previous[R],ue=Q??(this.previous[R]={words:new Uint32Array(this.values.length),offset:$});let A=!Q;const D=k?11:12;for(let V=0;!A&&V<D;V++)A=ue.words[V]!==this.values[V];A&&(i.queue.writeBuffer(l,L,this.values),ue.words.set(this.values),this.uploadedBytes+=Sn),k&&(ue.words[11]=0,e.copyBufferToBuffer(k.commands,20*k.index+4,l,L+44,4)),z!==void 0&&(ue.offset!==$||ue.row!==z)&&(this.values[0]=z,i.queue.writeBuffer(f,$+hd,this.values,0,1),this.uploadedBytes+=4),ue.row=z,ue.offset=$;const O=[{buffer:w??s,size:64},{buffer:y,size:P}],T=[{buffer:h,offset:I,size:G},{buffer:f,offset:$,size:_}];return this.bind(this.inputs,R,p[0],[...O,{buffer:l,offset:L,size:Sn},{buffer:u,offset:C,size:j},...T,...o?[{buffer:o}]:[]]),{sources:O,outputs:T,commands:f,ids:h,commandOffset:$,idOffset:I,bytes:K}}),m=e.beginComputePass({...Ae(e,"visibility"),label:"Lumesh visibility"});this.pipelineSets=0;let g;for(const[v,y]of this.inputs.entries()){m.setBindGroup(0,y.group);for(const[w,x]of p.entries())if(g!==x&&(m.setPipeline(x),g=x,this.pipelineSets++),m.dispatchWorkgroups(w===1?1:n.slices[v].groups),n.slices[v].groups===1)break}return m.end(),d}dispose(){this.order?.dispose(),this.order=void 0,F(this.params),F(this.commands),F(this.scratch),F(this.ids),this.params=this.commands=this.scratch=this.ids=void 0,this.kernels=void 0,this.gatedKernels=void 0,this.depthKernels=void 0,this.draws.clear(),this.previous.length=0,this.inputs.length=this.outputs.length=this.pipelineSets=0,this.uploadedBytes=0}}function Vw(r,e){return Number.isSafeInteger(r)&&r>0&&Number.isSafeInteger(e)&&e>0}function qw(r,e,t,s,i,n,a,o){return r=Math.max(0,r),e=Math.max(0,e),t=Math.min(n,t),s=Math.min(a,s),r>=t||e>=s||i>1?null:{left:r,top:e,right:t,bottom:s,nearest:o?1-i:i}}const Ar=2**-126,Df=2**-23;function Ec(r,e,t,s,i=!1){if(!Vw(t,s)||r.isEmpty()||e.length<16)return null;const n=B=>B>0&&B<Ar?0:Math.min(B,Math.fround(B)),a=B=>-n(-B),{min:o,max:c}=r,l=n(o.x),f=n(o.y),u=n(o.z),h=a(c.x),p=a(c.y),d=a(c.z),m=Math.max(-l,h),g=Math.max(-f,p),v=Math.max(-u,d);for(let B=0;B<16;B++)if(!Number.isFinite(e[B])||e[B]!==0&&Math.abs(e[B])<Ar)return null;const y=B=>{const P=Math.abs(e[B])*m+Math.abs(e[4+B])*g+Math.abs(e[8+B])*v+Math.abs(e[12+B]),L=8*Df*P+16*Ar;return Number.isFinite(Math.fround(P+L))?L:1/0},w=y(0),x=y(1),b=y(2),S=y(3);if(!Number.isFinite(w+x+b+S))return null;let M=t,k=s,E=0,z=0,R=1/0;for(let B=0;B<8;B++){const P=B&1?h:l,L=B&2?p:f,C=B&4?d:u,j=e[3]*P+e[7]*L+e[11]*C+e[15],I=e[2]*P+e[6]*L+e[10]*C+e[14],G=j-S,$=j+S,_=i?G-(I+b):I-b;if(!(_>Ar&&G>Ar))return null;const K=e[0]*P+e[4]*L+e[8]*C+e[12],re=e[1]*P+e[5]*L+e[9]*C+e[13],X=(K-w)/(K-w<0?G:$),J=(K+w)/(K+w>0?G:$),Q=(re-x)/(re-x<0?G:$),ue=(re+x)/(re+x>0?G:$);M=Math.min(M,Math.floor((1+X)*t/2)-1),E=Math.max(E,Math.ceil((1+J)*t/2)+1),k=Math.min(k,Math.floor((1-ue)*s/2)-1),z=Math.max(z,Math.ceil((1-Q)*s/2)+1),R=Math.min(R,_/$*(1-4*Df))}return R<Ar?null:qw(M,k,E,z,R,t,s,i)}const Gf=new WeakMap;function Ww(r){const e=r.instanceBoundsVersion,t=Gf.get(r);if(t?.revision===e)return t.box;const s=r.geometry.boundingBox;if(!s||!r.boundingBox||r.boundingBox.isEmpty())return null;const{min:i,max:n}=s,a=Math.max(Math.abs(i.x),Math.abs(n.x)),o=Math.max(Math.abs(i.y),Math.abs(n.y)),c=Math.max(Math.abs(i.z),Math.abs(n.z));let l=0;const f=r.records;for(let p=0;p<f.length;p+=16)for(let d=p;d<p+12;d+=4)l=Math.max(l,Math.abs(f[d])*a+Math.abs(f[d+1])*o+Math.abs(f[d+2])*c+Math.abs(f[d+3]));const u=l*8*2**-23+16*2**-126,h=Number.isFinite(Math.fround(l+u))?r.boundingBox.clone():null;if(h){const{min:p,max:d}=h;p.set(p.x-u,p.y-u,p.z-u),d.set(d.x+u,d.y+u,d.z+u)}return Gf.set(r,{revision:e,box:h}),h}function $w(r,e,t,s,i,n,a,o=!1){const{min:c,max:l}=r;if(r.isEmpty())return null;const f=u=>u===0||Math.abs(u)>=2**-126;if(!f(c.x)||!f(c.y)||!f(c.z)||!f(l.x)||!f(l.y)||!f(l.z))return null;for(let u=0;u<3;u++){const h=t+4*u,p=e[h],d=e[h+1],m=e[h+2],g=e[h+3];if(!f(p)||!f(d)||!f(m))return null;const v=c.x*p,y=l.x*p,w=c.y*d,x=l.y*d,b=c.z*m,S=l.z*m,M=Math.max(Math.abs(v),Math.abs(y))+Math.max(Math.abs(w),Math.abs(x))+Math.max(Math.abs(b),Math.abs(S))+Math.abs(g),k=M*8*2**-23+16*2**-126;if(!Number.isFinite(Math.fround(M+k)))return null;const E=u===0?"x":u===1?"y":"z";a.min[E]=Math.min(v,y)+Math.min(w,x)+Math.min(b,S)+g-k,a.max[E]=Math.max(v,y)+Math.max(w,x)+Math.max(b,S)+g+k}return Ec(a,s,i,n,o)}function md(r,e,t,s,i,n,a,o){const{width:c,height:l}=t,f=[],u=[];if(s.forEach((k,E)=>(k.occluder?f:u).push(E)),!f.length||!u.length)return;const h=u.reduce((k,E)=>k+s[E].mesh.count,0),p=o&&s[0].requestInstances,d=p&&h>=1024&&Math.max(c,l)>1&&Math.max(c,l)<=65535&&t.format==="depth32float"&&t.sampleCount===1&&!!(t.usage&GPUTextureUsage.TEXTURE_BINDING)&&r.supported(c,l,1,i)&&u.every(k=>{const E=n(k),z=s[k],R=z.mesh.geometry.boundingBox;if(z.computed||!R)return!1;const{min:B,max:P}=R;return E.every(L=>Math.abs(L)<=1e8)&&[B.x,B.y,B.z,P.x,P.y,P.z].every(L=>Math.abs(L)<=1e8)}),m=p&&(d||r.supported(c,l,h,i));if(!m&&!r.supported(c,l,u.length,i))return;const g=[],v=[],y=new au;if(!d)for(const k of u){const{mesh:E}=s[k],z=n(k);if(v.push(g.length),m){const R=E.geometry.boundingBox;for(let B=0;B<E.count;B++){const P=$w(R,E.records,B*16,z,c,l,y);g.push({rect:P,indexed:!0,count:1,first:0})}}else{const R=Ww(E),B=R?Ec(R,z,c,l):null;g.push({rect:B,indexed:!0,count:1,first:0})}}const w=e.beginRenderPass({...Ae(e,"hizDepth"),colorAttachments:[],depthStencilAttachment:{view:t.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const k of f)a(w,k);w.end();const x=d?r.encodeLevels(e,t):void 0,b=d?void 0:r.encode(e,t,g),S=new Map;u.forEach((k,E)=>{s[k].hiZ=!0,s[k].perInstance=m,b&&S.set(k,{commands:b,index:v[E]})});const M=["hizDepth"];return r.builtLevels&&M.push("hizBuild"),d||M.push("hizTest"),{flags:S,levels:x,perInstance:m,walls:f.length,passes:M}}const _w=new tt(1053981),cn=8*2**-23,Ps=1024,Rc=[0,0,0];function vd(r){const e=r.matrixWorld.elements;return Math.max(Math.abs(e[12]),Math.abs(e[13]),Math.abs(e[14]))<=Ps?Rc:[Math.round(e[12]),Math.round(e[13]),Math.round(e[14])]}function Of(r,e){if(!r.length)return!1;const t=r[0].geometry;if(t.getAttribute("color")?.itemSize===4)return!1;const s=e.matrixWorld.elements,i=vd(r[0]),[n,a,o]=i;if(Math.max(Math.abs(s[12]-n),Math.abs(s[13]-a),Math.abs(s[14]-o))>Ps)return!1;for(const c of r){if(c.geometry!==t||c.material.opacity!==1)return!1;if(c.mesh instanceof Le){const{color:u,vertexColors:h}=c.material;if(r.length!==1||h||u.r!==1||u.g!==1||u.b!==1)return!1;if(i!==Rc){const{min:p,max:d}=c.bounds;if(p.x<n-Ps||d.x>n+Ps||p.y<a-Ps||d.y>a+Ps||p.z<o-Ps||d.z>o+Ps)return!1}}const l=c.matrixWorld,f=l.elements;if(!l.isAffine()||!(l.determinant()>0)||Math.max(Math.abs(f[12]-n),Math.abs(f[13]-a),Math.abs(f[14]-o))>Ps)return!1}return!0}class Hw{frustum=new Rn;active=new Rn;hierarchy={intersectsBox:e=>this.active.intersectsBox(e,cn)};volume={intersectsBox:e=>this.frustum.intersectsBox(e,cn)};view=new Me;source=-1;spatialRevision=-1;treeRevision=-1;full=!1;ids=[];inverse;nextSlot=0;singles=0;scans=0;remapped=!1;collect=e=>{const t=this.nextSlot++;this.singles++,this.ids[t]!==e&&(this.remapped=!0,this.ids[t]=e)};collectRange=(e,t,s)=>{for(const n of this.active.planes)if(!this.inside(e,n))return!1;const i=this.nextSlot;if(this.ids[i]!==t||this.ids[i+s-1]!==t+s-1){this.remapped=!0;for(let n=0;n<s;n++)this.ids[i+n]=t+n}return this.nextSlot+=s,!0};data=new Float32Array(0);inside(e,{normal:t,constant:s}){const{min:i,max:n}=e,a=t.x*(t.x<0?n.x:i.x),o=t.y*(t.y<0?n.y:i.y),c=t.z*(t.z<0?n.z:i.z),l=cn*(Math.abs(a)+Math.abs(o)+Math.abs(c)+Math.abs(s));return a+o+c+s>l}copy(e,t){const s=this.ids[t]*16;for(let i=0;i<16;i++)this.data[t*16+i]=e[s+i]}slotOf(e){if(this.inverse)return this.inverse[e]-1;let t=0,s=this.ids.length;const i=this.ids[0];if(s&&this.ids[s-1]===i+s-1)return e>=i&&e<i+s?e-i:-1;for(;t<s;){const n=t+s>>>1;this.ids[n]<e?t=n+1:s=n}return this.ids[t]===e?t:-1}recheckVolume(e){const t=e.instanceChangedAxes,s=e.boundingBox;if(!s||s.isEmpty())return this.volume;let i=!1;for(const n of this.frustum.planes)if(this.active.planes.includes(n)){const a=n.normal;(t&1&&a.x!==0||t&2&&a.y!==0||t&4&&a.z!==0)&&(i=!0)}else if(!this.inside(s,n))return this.volume;return i?this.hierarchy:null}pack(e,t,s){const i=this.source!==e.id||!t.elements.every((h,p)=>h===this.view.elements[p]),n=this.ids.length;if(this.treeRevision!==e.instanceTreeVersion&&(this.inverse=void 0),!i&&!this.inverse&&s&&s.length>=256&&e.count<=262144&&this.treeRevision===e.instanceTreeVersion&&n&&this.ids[n-1]!==this.ids[0]+n-1){this.inverse=new Int32Array(e.count);for(let h=0;h<n;h++)this.inverse[this.ids[h]]=h+1}let a;const o=!i&&!this.full&&this.spatialRevision!==e.instanceBoundsVersion&&this.treeRevision===e.instanceTreeVersion,c=o&&this.spatialRevision+1===e.instanceBoundsVersion?this.recheckVolume(e):this.volume;if(!c)this.spatialRevision=e.instanceBoundsVersion;else if(o&&s?.length){a=[];for(const h of s){const p=this.slotOf(h);if(e.intersectsInstance(h,c)!==p>=0){a=void 0;break}p>=0&&a.push(p)}a&&(this.spatialRevision=e.instanceBoundsVersion)}if(i||this.spatialRevision!==e.instanceBoundsVersion){this.frustum.setFromProjectionMatrix(t);const h=e.boundingBox;this.active.planes.length=0;for(const m of this.frustum.planes)(!h||h.isEmpty()||!this.inside(h,m))&&this.active.planes.push(m);const p=!this.active.planes.length;if(this.hierarchy.axisPlane=void 0,this.active.planes.length===1&&h&&!h.isEmpty()){const{normal:{x:m,y:g,z:v},constant:y}=this.active.planes[0];if(+(m!==0)+ +(g!==0)+ +(v!==0)==1){const w=m||g||v,x=(m?0:g?1:2)+(w<0?0:3);this.hierarchy.axisPlane={offset:x,scale:w,constant:y,tolerance:cn}}}this.nextSlot=0,this.singles=0,this.remapped=this.source!==e.id||this.full!==p;const d=this.hierarchy.axisPlane;(i||this.treeRevision!==e.instanceTreeVersion||!d)&&(this.scans=0),d&&(d.scan=this.scans>0),p||e.queryInstances(this.hierarchy,this.collect,this.collectRange),d?.scan?this.scans=this.remapped||this.nextSlot!==n?0:this.scans-1:d&&e.count>=4096&&this.singles*3>=e.count&&(this.scans=15),(this.remapped||this.nextSlot!==this.ids.length)&&(this.inverse=void 0,s=null),this.ids.length=this.nextSlot,this.full=p,this.source=e.id,this.spatialRevision=e.instanceBoundsVersion,this.treeRevision=e.instanceTreeVersion,this.view.copy(t)}if(this.full)return{data:e.records,count:e.count,candidates:s??void 0};const l=this.ids.length,f=this.ids[0];if(l&&this.ids[l-1]===f+l-1){const h=a??[];if(!a&&s)for(const p of s)p>=f&&p<f+l&&h.push(p-f);return{data:e.records.subarray(f*16,(f+l)*16),count:l,candidates:s?h:void 0}}if(!s){this.data.length<l*16&&(this.data=new Float32Array(l*16));for(let h=0;h<l;h++)this.copy(e.records,h);return{data:this.data,count:l,candidates:void 0}}const u=a??[];if(!a)for(const h of s){const p=this.slotOf(h);p>=0&&u.push(p)}for(const h of u)this.copy(e.records,h);return{data:this.data,count:l,candidates:u}}}class yd{constructor(e,t){this.device=e,this.viewBuffer=le(e,"parameters",{size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.viewBuffer}}]})}device;view=new Me;relative=new Me;viewData=new Float32Array(16);previousView=new Uint32Array(16);viewBuffer;group;buffer;data=new Float32Array(0);previous=new Uint32Array(0);valid=0;sourceId=-1;revision=0;packed;get bytes(){return this.viewBuffer.size+(this.buffer?.size??0)}tints=new gh;pack(e,t,s){this.data.length<e.length*16&&(this.data=new Float32Array(e.length*16));const i=this.data;for(let n=0;n<e.length;n++){const{matrixWorld:a,material:o}=e[n],c=a.elements,l=n*16;for(let f=0;f<3;f++){const u=l+f*4;i[u]=c[f],i[u+1]=c[f+4],i[u+2]=c[f+8],i[u+3]=c[f+12]-t[f]}this.tints.write(o,i,l+12,s)}return i}cards(e,t,s){const i=e.count*16;this.data.length<i&&(this.data=new Float32Array(i));const n=this.data,a=e.records,o=t.clone(),c=new Me;if(!o.tryInvert())throw new RangeError("Invalid billboard transform");for(let l=0;l<e.count;l++){const f=l*16;e.getMatrixAt(l,c).premultiply(t);const{opacity:u}=e.face(l,t,s,c),h=c.premultiply(o).elements;for(let p=0;p<3;p++){const d=f+4*p;n[d]=h[p],n[d+1]=h[p+4],n[d+2]=h[p+8],n[d+3]=a[d+3],n[f+12+p]=a[f+12+p]}n[f+15]=u}return n}upload(e,t,s,i,n,a=!1,o){const c=performance.now(),l=e[0].mesh,f=l instanceof Le,u=f?Rc:vd(e[0]),h=t.matrixWorld.elements,p=f?this.relative.copy(e[0].matrixWorld):this.relative.identity(),d=this.view.copy(t.matrixWorldInverse).elements;for(let P=0;P<3;P++)p.elements[12+P]=(f?p.elements[12+P]:u[P])-h[12+P],d[12+P]=0;if(this.view.multiply(p).premultiply(t.projectionMatrix),n){this.viewData.set(this.view.elements);const P=Or(this.device.queue,this.viewBuffer,this.viewData,this.previousView,16,1,this.valid);return{buffer:n.job.buffer,objects:{writes:0,bytes:0},view:P,instances:n.drawCount,objectPackMs:performance.now()-c}}const m=f&&s!=="none",g=f&&this.valid&&l.id===this.sourceId&&m===!!this.packed?l.editsSince(this.revision,l.instanceEditCapacity):null;m||(this.packed=void 0);const v=m?(this.packed??=new Hw).pack(l,this.view,g):void 0,y=v?.count??(f?l.count:e.length),w=Math.max(1,y)*Wr;if(w>this.device.limits.maxBufferSize)throw new RangeError("实例缓冲超出设备限制");const x=a||!!o;if(!this.buffer||w>this.buffer.size||this.buffer.size>Math.max(65536,w*4)||x&&!(this.buffer.usage&GPUBufferUsage.STORAGE)){const P=le(this.device,"objects",{size:w,label:"Lumesh Basic instance records",usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST|(x?GPUBufferUsage.STORAGE:0)});F(this.buffer),this.buffer=P,this.data=new Float32Array(0),this.previous=new Uint32Array(w/4),this.valid=0}const b=a&&!m&&l instanceof qt,S=b?this.cards(l,e[0].matrixWorld,t):v?.data??(f?l.records:this.pack(e,u,i));this.viewData.set(this.view.elements);const M=performance.now()-c,k=this.device.queue,E=Or(k,this.viewBuffer,this.viewData,this.previousView,16,1,this.valid),z=b?void 0:v?v.candidates:g??void 0,B=(o&&!z&&this.valid===y&&f&&this.sourceId===l.id&&l.instanceVersion-this.revision>=y?o.patches.moveInstances(this.device,o.encoder,this.buffer,new Uint32Array(S.buffer,S.byteOffset,y*16),this.previous):void 0)??Or(k,this.buffer,S,this.previous,16,y,this.valid,z,void 0,o);return this.sourceId=f?l.id:-1,this.revision=f?l.instanceVersion:0,this.valid=y,{buffer:this.buffer,objects:B,view:E,instances:y,objectPackMs:M}}invalidate(){this.valid=0}dispose(){F(this.viewBuffer),F(this.buffer)}}function wd(r){return[...$r(r).buffers,{arrayStride:Wr,stepMode:"instance",attributes:[{shaderLocation:2,offset:0,format:"float32x4"},{shaderLocation:3,offset:16,format:"float32x4"},{shaderLocation:4,offset:32,format:"float32x4"},{shaderLocation:5,offset:48,format:"float32x4"}]}]}class Yw{constructor(e){this.device=e,this.shader=e.createShaderModule({code:mo,label:"Lumesh Basic instances"});const t=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]});this.layout=e.createPipelineLayout({bindGroupLayouts:[t]}),this.groupLayout=t}device;patches=new wh;routing=new Gw;automaticTable=!1;invalidate(){this.routing.reset();for(const e of this.slots)e.invalidate()}slots=[];groupLayout;shader;layout;pipelines=new Map;visibility;pyramid;get bytes(){return this.slots.reduce((e,t)=>e+t.bytes,this.patches.bytes)}get count(){return this.patches.count+this.pipelines.size+(this.visibility?.pipelineCount??0)+(this.pyramid?.bytes?2:0)}pipeline(e,t=!1){const s=e+(t?"/cell":"");let i=this.pipelines.get(s);if(!i){const n=t?this.device.createShaderModule({code:Lf,label:"Lumesh cell instances"}):this.shader,a=t?this.device.createPipelineLayout({bindGroupLayouts:[this.groupLayout,this.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]})]}):this.layout;i=this.device.createRenderPipeline({layout:a,vertex:{module:n,entryPoint:"vertexMain",buffers:[...wd(this.device),...t?[od]:[]]},fragment:e==="depth"?void 0:{module:n,entryPoint:"fragmentMain",targets:[{format:e}]},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}}),this.pipelines.set(s,i)}return i}draw(e,t,s,i,n,a,o,c,l,f="none",u,h,p=1/0,d,m,g=!0,v){const y=Ii(),w=i.format+"-srgb",x=d?e.map(q=>[q]):[e];for(;this.slots.length>x.length;)this.slots.pop().dispose();const b=x.map((q,ee)=>{const ne=q[0].geometry,ce=a.get(ne),{start:ie,count:se}=ne.drawRange,he=Math.min(se,ce.count-ie),Se=ne.boundingBox,de=d?.[ee]??h,ze=de?.cellAsset?.material.map,Z=ze&&m?{surface:a.surface(ne,ce),image:m.get(ze,!1,"map"),sampler:m.sampler(ze)}:void 0,pe=this.slots[ee]??=new yd(this.device,this.groupLayout);return{set:q,slot:pe,frame:de,data:ce,start:ie,length:he,box:Se,cell:Z}}),S=b[0],M=e[0].mesh,k=v&&!l&&!u&&!h&&!d&&f!=="none"&&e.length===1&&M instanceof Le&&M.constructor===Le&&M.count>=16384&&M.count*Wr<=Math.min(v.maxBytes,this.device.limits.maxBufferSize)&&S.data.indices&&S.data.index&&S.length>=3&&S.box&&!S.box.isEmpty()&&!Kt.get(this.device)?M:void 0;k||this.routing.reset();const E=k?this.routing.select(k,S.length):"cpu";E==="indirect"&&(h=S.frame=new wi(k,v.generation,{}),h.report.candidates=k.count);const z=u?.sortedOpacity;u&&h&&(h.ordered=z!==void 0,h.report.candidates=u.drawCount,u.drawCount||(h.report.reason="empty"));let R,B=0;if(u?.drawCount!==0&&b.every(({frame:q,set:ee,data:ne,length:ce,box:ie})=>q?.enabled&&ee.length===1&&ee[0].mesh===q.mesh&&ne.indices&&ne.index&&ce>=3&&ie&&!ie.isEmpty())){const q=this.visibility??=new gd(this.device,a.layout),ee=b.map(({frame:ie})=>({count:u?.drawCount??ie.mesh.count,capacity:ie.report.capacity})),ne=b.reduce((ie,{frame:se})=>ie+se.readBytes,0),ce=q.requiredBytes(ee,z!==void 0);if(B=p-ne-ce,Number.isFinite(ce)&&B>=0)R=q;else for(const{frame:ie}of b)ie.report.reason="limits"}if((h||d||this.automaticTable)&&!R&&this.visibility?.dispose(),this.automaticTable=!!R&&!!k,z!==void 0&&u?.drawCount&&!R)throw new RangeError("Sorted instance table exceeds budget or unsupported geometry");const P=R&&d?.some(q=>q.occluder)&&d.some(q=>!q.occluder);P||this.pyramid?.dispose();const L=this.count,C=this.device,j=C.createCommandEncoder();c&&!l&&o.begin(j);const I=g&&!u&&!h&&!d&&e.length===1&&e[0].mesh instanceof Le&&e[0].mesh.count>=512&&p>=2048&&C.limits.maxStorageBuffersPerShaderStage>=2;this.patches.begin(I?p:0);const G=I&&!l&&!Kt.get(C)?{device:C,encoder:j,patches:this.patches}:void 0,$=b.map(({set:q,slot:ee})=>{try{return ee.upload(q,s,R||d||E==="direct"?"none":f,y,u,!!R,G)}catch(ne){throw ee.invalidate(),ne}}),_=t.background??_w;let K=0;const re=P&&d?md(this.pyramid??=new uc(this.device),j,n,d,B,q=>b[q].slot.viewData,(q,ee)=>{const{slot:ne,data:ce,start:ie,length:se}=b[ee],{buffer:he,instances:Se}=$[ee];q.setPipeline(this.pipeline("depth")),q.setBindGroup(0,ne.group),a.layout.bind(q,ce.vertices),q.setVertexBuffer(a.layout.nextSlot,he),q.setIndexBuffer(ce.indices,ce.index.array instanceof Uint16Array?"uint16":"uint32"),q.drawIndexed(se,Se,ie),K+=Math.floor(se/3)*Se},this.device.limits.maxStorageBuffersPerShaderStage>=5):void 0;re||this.pyramid?.dispose();let X;const J=()=>{X=R.encodeBatches(j,b.map(({slot:q,box:ee,frame:ne,start:ce,length:ie,cell:se},he)=>({records:$[he].buffer,view:q.viewBuffer,box:ee,count:$[he].instances,capacity:ne.report.capacity,first:ce,length:ie,cellMap:!!se,occlusion:re?.perInstance?void 0:re?.flags.get(he),perInstance:re?.perInstance?re.flags.get(he):void 0,levels:ne.occluder?void 0:re?.levels})),b[0].slot.viewBuffer,w,!1,z!==void 0),X.forEach(({commands:q,ids:ee,commandOffset:ne,idOffset:ce,bytes:ie},se)=>{const{frame:he,start:Se,length:de}=b[se];he.record(this.device,j,q,ee,Se,de,ie,ne,ce)})},Q=()=>{const q=j.beginRenderPass({...Ae(j,"forward"),colorAttachments:[{view:i.createView({format:w}),loadOp:"clear",storeOp:"store",clearValue:[_.r,_.g,_.b,1]}],depthStencilAttachment:{view:n.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:n.usage&GPUTextureUsage.COPY_SRC?"store":"discard"}});for(const[ee,{set:ne,slot:ce,data:ie,start:se,length:he,cell:Se}]of b.entries()){const{instances:de,buffer:ze}=$[ee];if(he<3||!de)continue;const Z=X?.[ee],pe=Z?.pipeline??this.pipeline(w,!!Se);q.setPipeline(pe),z!==void 0&&q.setBlendConstant([z,z,z,z]),q.setBindGroup(0,Z?.group??ce.group),a.layout.bind(q,ie.vertices),Z||q.setVertexBuffer(a.layout.nextSlot,ze),Se&&(q.setVertexBuffer(a.layout.nextSlot+(Z?0:1),Se.surface),q.setBindGroup(1,this.device.createBindGroup({layout:pe.getBindGroupLayout(1),entries:[{binding:0,resource:Se.image},{binding:1,resource:Se.sampler}]})),y.bindGroupSets++),ie.indices&&ie.index?(q.setIndexBuffer(ie.indices,ie.index.array instanceof Uint16Array?"uint16":"uint32"),Z?q.drawIndexedIndirect(Z.commands,Z.commandOffset):q.drawIndexed(he,de,se)):q.draw(he,de,se);const Ue=Kt.get(this.device);if(Ue&&(!Ue.filter||Ue.filter==="forward")){const Xe=ra(pe);Ue.shaders&&(Ue.shaders[Xe]=Se?Z?ld:Lf:Z?pd:mo),Ue.draws.push({pass:"forward",pipeline:Xe,shader:"basic",objects:ne.map(Ye=>Ye.id),materials:ne.map(Ye=>Ye.material.id),geometries:ne.map(Ye=>Ye.geometry.id),buffers:Bi(ie.vertices,ie.indices,ze,ce.viewBuffer,Z?.ids,Z?.commands,Se?.surface),first:se,count:he,indexed:!!ie.indices,instances:de,depthWrite:z===void 0,depthTest:!0,transparent:z!==void 0,mirrored:!1,side:"front"})}y.forwardDraws++,y.pipelineSets++,y.bindGroupSets+=Z?2:1,y.submittedTriangles+=Math.floor(he/3)*de,de>1&&(y.instanceDraws++,y.batchedObjects+=de)}q.end()};if(u){const{job:q,write:ee,readback:ne}=u,ce="instances/"+ee.mesh.id+"/"+ee.version,ie=new fd;ie.add("compute",[],{[ce]:null},()=>q.dispatch(j)),R&&ie.add("visibility",[ce],{commands:null},J),ie.add("forward",R?[ce,"commands"]:[ce],{color:null},Q),ne&&ie.add("readback",["color",ce],{},()=>q.copy(j),{sideEffect:!0}),Object.assign(y,ie.execute("color",new zc(this.device),i.width,i.height))}else R&&J(),Q(),y.passes=R?[...re?.passes??[],"visibility","forward"]:["forward"];o.submit(j,l),k&&this.routing.observe(k,S.slot.view,!R&&E!=="direct",$[0].objects.bytes);const ue=re?this.pyramid.builtLevels:0,A=re?re.walls+re.passes.length-1:0,D=this.patches.passes.length;D&&y.passes.unshift("objectPatches"),y.pipelineSets+=A+D+(R?.pipelineSets??0),y.bindGroupSets+=D,re&&(y.bindGroupSets+=re.walls+ue+ +!re.levels),y.pipelineCreates=Math.max(0,this.count-L),y.pipelineHits=(R?4:1)*b.length+A+D-y.pipelineCreates,y.moduleCount=(re?4:R?2:1)+this.patches.count,b.some(q=>q.cell)&&b.some(q=>!q.cell)&&y.moduleCount++;let O=0,T=0,V=0,N=0;for(const q of $)O+=q.objectPackMs,T+=q.objects.writes,V+=q.objects.bytes,N+=q.view.bytes;return{...y,objectPackMs:O,calls:y.forwardDraws+(re?.walls??0),triangles:y.submittedTriangles,submittedTriangles:y.submittedTriangles+K,objectWrites:T,objectUploadBytes:V,shadowPasses:[],poseUploads:0,uploadedBytes:V+N+a.uploaded+(u?.job.uploadedBytes??0)+(R?.uploadedBytes??0)+(re?this.pyramid.uploadedBytes:0)}}dispose(){this.patches.release(),this.patches.clearProgram(),this.pyramid?.dispose(),this.visibility?.dispose();for(const e of this.slots)e.dispose();this.slots.length=0,this.pipelines.clear()}}function Xw(r){if(!(r instanceof Re)||r instanceof St||!Qf(r)||!("outputNode"in r)||!r.outputNode||r.vertexExtension||r.displacementMap||r.map||r.alphaMap||r.normalMap||r.roughnessMap||r.metalnessMap||r.emissiveMap||r.aoMap||r.lightMap||r.alphaTest||r.vertexColors)return!1;const e=Si(r.extension);return e?.slot==="surface"&&e.outputs?.length===1&&e.outputs[0]==="output"&&!e.attributes?.length&&!e.varyings?.length&&!e.maps?.length&&!e.textures.length&&e.uniformCount<=16}function bd(r){return r instanceof Re&&(r.constructor===Re?!r.extension:Xw(r))}function xd({mesh:r,geometry:e,material:t,matrixWorld:s,culled:i},n){if(!n.enabled||r!==n.mesh||n.cellAsset||i||r.clipping||r.hasDeformation||r.directLightMap||!s.determinant()||!e.index||!e.boundingBox||e.boundingBox.isEmpty()||Math.min(e.drawRange.count,e.index.count-e.drawRange.start)<3)return!1;if(r instanceof qt&&t instanceof ls){const a=s.elements;return t.transparent&&t.blending==="additive"&&!t.depthWrite&&!t.softDistance&&!t.vertexExtension&&!t.displacementMap&&!t.customRasterState&&!r.castShadow&&!n.occluder&&t.atlas[0]===1&&t.atlas[1]===1&&Math.abs(s.determinant()-1)<1e-8&&[0,4,8].every(o=>Math.abs(Math.hypot(a[o],a[o+1],a[o+2])-1)<1e-8)}return t.constructor!==Te&&t.constructor!==St&&(!bd(t)||t.constructor!==Re&&(t.customRasterState||!t.depthTest||!t.depthWrite||r.castShadow||r.receiveShadow||n.occluder||n.computed))?!1:!t.transparent&&!t.stencil&&!t.vertexExtension&&!t.displacementMap&&!_r(t)&&!(t instanceof St&&t.extension)}function Kw(r,e,t){const s=[],i=[];if(t.transparency!=="sorted"||t.antialias==="taa"||t.motionBlur)return;const n=new Set,a=new Set;for(const o of r){const{mesh:c,material:l}=o;if(c.clipping||l.stencil||yt(l)||o.primitive||l instanceof ls&&l.softDistance>0)return;if(!(c instanceof Le))continue;const f=e.get(c);if(f){if(n.has(c))return;n.add(c),xd(o,f)&&(s.push(o),i.push(f),a.add(c))}}if(i.length&&!(s.some(o=>o.mesh instanceof qt)&&(r.some(o=>o.material.transparent&&o.material.blending!=="additive")||i.some(o=>o.occluder)))&&!(i.some(o=>o.occluder)&&r.some(({material:o})=>!o.transparent&&(!o.depthTest||!o.depthWrite||o.customRasterState))))return{items:s,frames:i,indirect:a}}function Zw(r,e,t,s=!1){if(!e.length||r.length!==e.length||t.antialias==="taa"||t.motionBlur||!s&&!r.some(n=>n.material instanceof Re)||!s&&e.some(n=>n.mesh instanceof qt))return!1;const i=e.some(n=>n.occluder);return i&&t.antialias==="msaa4"?!1:r.every((n,a)=>{const o=e[a];if(!xd(n,o))return!1;const{material:c,matrixWorld:l}=n;return!(i&&(!c.depthTest||!c.depthWrite||o.occluder&&(!c.colorWrite||c.alphaTest>0||c.side!=="front"||l.determinant()<0)))})}class Jw{constructor(e){this.device=e,this.kernel=new gd(e,$r(e)),this.viewLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]})}device;slots=[];kernel;viewLayout;pyramid;depthPipeline;get bytes(){return this.slots.reduce((e,t)=>e+t.records.bytes+(t.projected?.bytes??0),0)}get count(){return this.kernel.pipelineCount+ +!!this.depthPipeline+(this.pyramid?.bytes?2:0)}remaining(e,t,s=!1){if(s){const n=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);for(const{mesh:a}of e){const o=a.count*To;if(o>n)return-1;t-=o}}const i=this.kernel.requiredBytes(e.map(({mesh:n,report:a},o)=>({count:e[o].computed?.drawCount??n.count,capacity:a.capacity,objectIndex:o})));return Number.isFinite(i)?t-i-e.reduce((n,a)=>n+a.readBytes,0):-1}alignSlots(e,t){if(e.length!==this.slots.length||e.some((s,i)=>s.mesh.id!==this.slots[i].id)){const s=new Map(this.slots.map(n=>[n.id,n])),i=[];try{for(const{mesh:{id:n}}of e){const a=s.get(n);i.push(a??{id:n,records:new yd(this.device,this.viewLayout)}),s.delete(n)}}finally{this.slots=i;for(const n of s.values())n.records.dispose(),n.projected?.dispose()}}if(!t)for(const s of this.slots)s.projected&&(s.projected.dispose(),s.projected=void 0)}encode(e,t,s,i,n,a,o,c,l,f,u){const h=this.device,p=Ii(),d=this.remaining(n,f,!!u);this.alignSlots(n,!!u);let m=0,g=0;const v=i.length===n.length&&n.every((z,R)=>i[R].mesh===z.mesh)?void 0:new Map;v&&i.forEach(({mesh:z,instanceId:R},B)=>{z instanceof Le&&R===void 0&&v.set(z,B)});const y=n.map((z,R)=>{const B=v?v.get(z.mesh):R;if(B===void 0||i[B].mesh!==z.mesh||i[B].instanceId!==void 0)throw new Error("间接绘制与材质队列不一致");const P=this.slots[R].records,L=z.computed;L&&(z.report.candidates=L.drawCount,L.job.dispatch(e),L.job.copy(e));const C=P.upload([i[B]],s,"none",p,L,!0);c.set(P.viewData,B*l),p.objectPackMs+=C.objectPackMs,p.objectWrites+=C.objects.writes,p.objectUploadBytes+=C.objects.bytes+(L?.job.uploadedBytes??0),m+=C.view.bytes;const{start:j,length:I}=a[B];return{records:C.buffer,view:P.viewBuffer,box:i[B].geometry.boundingBox,objectIndex:B,count:C.instances,capacity:z.report.capacity,first:j,length:I}}),w=n.some(z=>z.occluder)&&n.some(z=>!z.occluder)?md(this.pyramid??=new uc(h),e,t,n,d,z=>this.slots[z].records.viewData,(z,R)=>{this.depthPipeline??=h.createRenderPipeline({layout:h.createPipelineLayout({bindGroupLayouts:[this.viewLayout]}),vertex:{module:h.createShaderModule({code:mo}),entryPoint:"vertexMain",buffers:wd(h)},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}});const{data:B,start:P,length:L}=a[y[R].objectIndex];if(!B?.index||!B.indices)throw new Error("Occlusion requires indexed geometry");z.setPipeline(this.depthPipeline),z.setBindGroup(0,this.slots[R].records.group);const C=$r(h);C.bind(z,B.vertices),z.setVertexBuffer(C.nextSlot,y[R].records),z.setIndexBuffer(B.indices,B.index.array instanceof Uint16Array?"uint16":"uint32"),z.drawIndexed(L,y[R].count,P),g+=Math.floor(L/3)*y[R].count},h.limits.maxStorageBuffersPerShaderStage>=5):void 0;w||this.pyramid?.dispose();const b=this.kernel.encodeTables(e,y.map((z,R)=>({...z,occlusion:w?.perInstance?void 0:w?.flags.get(R),perInstance:w?.perInstance?w.flags.get(R):void 0,levels:n[R].occluder?void 0:w?.levels})),y[0].view).map(({sources:z,outputs:R,commands:B,ids:P,commandOffset:L,idOffset:C,bytes:j},I)=>{const{first:G,length:$,count:_}=y[I];n[I].record(h,e,B,P,G,$,j,L,C);let K=z[1];if(u){const X=performance.now(),Q=(this.slots[I].projected??=new Cw).upload(h,n[I].mesh,i[y[I].objectIndex].matrixWorld,u);K={buffer:Q.buffer,size:_*To},p.objectPackMs+=performance.now()-X,p.objectWrites+=Q.writes,p.objectUploadBytes+=Q.bytes}return{group:h.createBindGroup({layout:o,entries:[K,...R].map((X,J)=>({resource:X,binding:J}))}),commands:B,ids:P,commandOffset:L,count:_,source:K.buffer}}),S=v?[]:b;v&&b.forEach((z,R)=>{S[y[R].objectIndex]=z});const M=w?this.pyramid.builtLevels:0,k=this.kernel.pipelineSets+(w?w.walls+w.passes.length-1:0),E=b.length+(w?w.walls+M+ +!w.levels:0);return{draws:S,stats:p,wallTriangles:g,pipelineSets:k,bindGroupSets:E,walls:w?.walls??0,passes:[...w?.passes??[],"visibility"],uploadedBytes:p.objectUploadBytes+m+this.kernel.uploadedBytes+(w?this.pyramid.uploadedBytes:0)}}dispose(){this.kernel.dispose(),this.pyramid?.dispose();for(const e of this.slots)e.records.dispose(),e.projected?.dispose();this.slots.length=0,this.depthPipeline=void 0}}const Ff=244,Qw=`
${Di}
struct Decal {
  local: mat4x4f,
  tint: vec4f,
  axis: vec4f,
  options: vec4f,
}
struct Projection {
  clipToRelative: mat4x4f,
  count: vec4u,
  decals: array<Decal,8>,
}
@group(0) @binding(0) var<uniform> params:Projection;
@group(0) @binding(1) var base:texture_2d<f32>;
@group(0) @binding(2) var normals:texture_2d<f32>;
@group(0) @binding(3) var flags:texture_2d<f32>;
@group(0) @binding(4) var geometry:texture_2d<f32>;
@group(0) @binding(5) var depth:texture_depth_2d;
struct Output {
  @location(0) base:vec4f,
  @location(1) normal:vec4f,
}
@vertex fn vertex(@builtin(vertex_index) i:u32)->@builtin(position) vec4f {
  return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
}
@fragment fn fragment(@builtin(position) p:vec4f)->Output {
  let pixel=vec2i(p.xy);
  var a=textureLoad(base,pixel,0);
  var b=textureLoad(normals,pixel,0);
  let mask=u32(round(fract(textureLoad(flags,pixel,0).a)*512.));
  if (mask==0u) {return Output(a,b);}
  let ndc=p.xy/vec2f(textureDimensions(depth))*vec2f(2.,-2.)+vec2f(-1.,1.);
  let h=params.clipToRelative*vec4f(ndc,textureLoad(depth,pixel,0),1.);
  let world=h.xyz/h.w;
  let face=decodeNormal(textureLoad(geometry,pixel,0).xy);
  for (var i=0u;i<params.count.x;i++) {
    let d=params.decals[i];
    if ((mask & u32(d.options.x))==0u || dot(face,d.axis.xyz)<d.axis.w) {continue;}
    let point=d.local*vec4f(world,1.);
    if (any(abs(point.xyz)>vec3f(.5))) {continue;}
    a=vec4f(mix(a.rgb,d.tint.rgb,d.tint.a),a.w);
    if (d.options.y>0.) {
      let n=unit(mix(decodeNormal(b.xy),d.axis.xyz,d.options.y*d.tint.a));
      b=vec4f(encodeNormal(n),b.zw);
    }
  }
  return Output(a,b);
}`;class eb{constructor(e){this.device=e;const t=e.createShaderModule({code:Qw,label:"Deferred decal projection"});this.pipeline=e.createRenderPipeline({layout:"auto",vertex:{module:t,entryPoint:"vertex"},fragment:{module:t,entryPoint:"fragment",targets:[{format:"rgba16float"},{format:"rgba16float"}]}}),this.uniform=le(e,"parameters",{size:4*Ff,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}device;pipeline;uniform;data=new Float32Array(Ff);get bytes(){return this.uniform.size}draw(e,t,s,i,n){const a=t.matrixWorld.elements,o=t.matrixWorld.clone();o.elements.fill(0,12,15),this.data.set(o.multiply(t.projectionMatrixInverse).elements),new Uint32Array(this.data.buffer)[16]=s.length;const c=new Me,l=s.map((h,p)=>({d:h,i:p})).sort((h,p)=>(h.d.priority??0)-(p.d.priority??0));for(const[h,{d:p,i:d}]of l.entries()){const{matrix:m,color:g,opacity:v=1,minDot:y=0,normalStrength:w=0,priority:x=0,layersMask:b=4294967295}=p;c.copy(m);for(let E=12;E<15;E++)c.elements[E]-=a[E];if(!c.isAffine()||!c.tryInvert()||!Number.isSafeInteger(x)||!Number.isInteger(b)||b<0||b>4294967295||![v,y,w].every(E=>E>=0&&E<=1))throw new RangeError("Invalid deferred decal "+d);const S=c.elements,M=Math.hypot(S[2],S[6],S[10]),k=20+h*28;this.data.set(S,k),this.data.set([g.r,g.g,g.b,v,S[2]/M,S[6]/M,S[10]/M,y,1<<d,w,0,0],k+16)}if(!this.data.subarray(0,20+s.length*28).every(Number.isFinite))throw new RangeError("Non-finite deferred decal");this.device.queue.writeBuffer(this.uniform,0,this.data);const f=[{binding:0,resource:{buffer:this.uniform}}];i.forEach((h,p)=>f.push({binding:p+1,resource:h.createView()}));const u=e.beginRenderPass({label:"Deferred decals",colorAttachments:n.map(h=>({view:h.createView(),loadOp:"clear",storeOp:"store"}))});u.setPipeline(this.pipeline),u.setBindGroup(0,this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:f})),u.draw(3),u.end()}dispose(){F(this.uniform)}}function Md(r,e){if(!Number.isSafeInteger(r)||!Number.isSafeInteger(e)||r<1||e<1)throw new RangeError("透明附件尺寸必须为正整数");return r*e}function Lo(r,e,t){return Md(e,t)*(r==="weighted"?10:24)}function tb(r,e,t,s){if(r==="peel"&&(!Number.isSafeInteger(s)||s<1))throw new RangeError("剥离层数必须为正整数");return Md(e,t)*(r==="weighted"?40:44*s+32)}const Bc=Wt+`
@group(0) @binding(1) var color: texture_2d<f32>;
`,sb=Bc+`
@group(0) @binding(2) var revealage: texture_2d<f32>;
@fragment fn fs(@builtin(position) p:vec4f) -> @location(0) vec4f {
  let xy = vec2i(p.xy);
  let sums = textureLoad(color,xy,0);
  if (sums.a <= 0.) { return vec4f(0.); }
  let opacity = clamp(1.-textureLoad(revealage,xy,0).r,0.,1.);
  return vec4f((sums.rgb/sums.a)*opacity,opacity);
}
`,rb=Bc+`
@fragment fn fs(@builtin(position) p:vec4f) -> @location(0) vec4f {
  let layer = textureLoad(color,vec2i(p.xy),0);
  return vec4f(layer.rgb*layer.a, layer.a);
}
`,ib=Bc+`
@fragment fn fs(@builtin(position) p:vec4f) -> @location(0) vec4f {
  return textureLoad(color,vec2i(p.xy),0);
}
`,nb=`
@group(0) @binding(0) var z: texture_depth_2d;
@group(0) @binding(1) var<storage,read_write> total: atomic<u32>;
var<workgroup> tileCount: atomic<u32>;
@compute @workgroup_size(8,8)
fn count(@builtin(global_invocation_id) id:vec3u, @builtin(local_invocation_index) i:u32) {
  if (all(id.xy < textureDimensions(z,0))) {
    if (textureLoad(z,vec2i(id.xy),0) < 1.) { atomicAdd(&tileCount,1u); }
  }
  workgroupBarrier();
  if (i == 0u) { atomicAdd(&total,atomicLoad(&tileCount)); }
}
`;class ab{constructor(e){this.device=e}device;images;residual;pipelines=new Map;counter;allocations=0;reservationPeak=0;get count(){return this.pipelines.size+ +!!this.counter}get bytes(){const e=this.images;return e?Lo(e.mode,e.width,e.height):0}pipeline(e){const t=this.pipelines.get(e);if(t)return t;const s="transparency/"+e,i=this.device.createShaderModule({label:s,code:{weighted:sb,accumulate:rb,resolve:ib}[e]}),n=e==="accumulate"?{srcFactor:"one-minus-dst-alpha",dstFactor:"one"}:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},a=this.device.createRenderPipeline({label:s,layout:"auto",vertex:{module:i,entryPoint:"vs"},fragment:{module:i,entryPoint:"fs",targets:[{format:"rgba16float",blend:{color:n,alpha:n}}]}});return this.pipelines.set(e,a),a}prepare(e,t,s){this.reservationPeak=this.bytes;const i=this.images;if(i&&i.width===t&&i.height===s&&i.mode===e)return i;const n=Lo(e,t,s),a=[],o=(l,f)=>{const u=_e(this.device,"transient",{label:"transparency/"+l,size:[t,s],format:f,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return a.push(u),u.createView()},c=(l,...f)=>this.device.createBindGroup({layout:this.pipeline(l).getBindGroupLayout(0),entries:f.map((u,h)=>({binding:h+1,resource:u}))});try{const l=e==="peel",f=[o(l?"layer":"weightedSum","rgba16float"),l?o("composite","rgba16float"):o("revealage","r16float")],u=l?[o("even","depth32float"),o("odd","depth32float")]:[],h={mode:e,width:t,height:s,textures:a,colors:f,depths:u,resolve:l?c("resolve",f[1]):c("weighted",...f),accumulate:l?c("accumulate",f[0]):void 0};return this.release(),this.images=h,this.allocations+=a.length,this.reservationPeak+=n,h}catch(l){for(const f of a)F(f);throw l}}encode(e,t,s,i,n,a){this.residual=void 0;const{width:o,height:c}=t;if(t.format!=="rgba16float"||s.format!=="depth32float"||[t,s].some(d=>d.width!==o||d.height!==c||d.sampleCount!==1||d.dimension!=="2d"||d.depthOrArrayLayers!==1||!(d.usage&GPUTextureUsage.RENDER_ATTACHMENT))||i==="peel"&&!(s.usage&GPUTextureUsage.TEXTURE_BINDING))throw new Error("透明合成需要同尺寸单采样 rgba16float 颜色和 depth32float 深度附件，剥离还需可采样深度");if(i==="peel"&&(!Number.isSafeInteger(n)||n<1))throw new RangeError("剥离层数必须为正整数");const{colors:l,depths:f,resolve:u,accumulate:h}=this.prepare(i,o,c),p=(d,m,g,v=!1)=>{const y="transparency/"+d,w=e.beginRenderPass({label:y,...Ae(e,y),colorAttachments:[{view:g,loadOp:v?"clear":"load",clearValue:[0,0,0,0],storeOp:"store"}]});w.setPipeline(this.pipeline(d)),w.setBindGroup(0,m),w.draw(3),w.end()};if(i==="weighted"){const d=e.beginRenderPass({label:"weighted",...Ae(e,"weighted"),colorAttachments:[{view:l[0],loadOp:"clear",clearValue:[0,0,0,0],storeOp:"store"},{view:l[1],loadOp:"clear",clearValue:[1,1,1,1],storeOp:"store"}],depthStencilAttachment:{view:s.createView({mipLevelCount:1}),depthReadOnly:!0}});try{a(d)}finally{d.end()}}else{e.beginRenderPass({label:"peel/start",colorAttachments:[],depthStencilAttachment:{view:f[0],depthLoadOp:"clear",depthClearValue:0,depthStoreOp:"store"}}).end();for(let d=0;d<=n;d++){const m=d===n,g=f[(d+1)%2],v=m?"peel/remaining":"peel",y=e.beginRenderPass({label:v,...Ae(e,v),colorAttachments:[{view:l[0],loadOp:"clear",clearValue:[0,0,0,0],storeOp:m?"discard":"store"}],depthStencilAttachment:{view:g,depthLoadOp:"clear",depthClearValue:1,depthStoreOp:"store"}});try{a(y,f[d%2])}finally{y.end()}m?this.residual=g:p("accumulate",h,l[1],d===0)}}p(i==="weighted"?"weighted":"resolve",u,t.createView({mipLevelCount:1}))}async readRemainingPixels(){const{device:e,images:t,residual:s}=this;if(!t||!s)return 0;const i="peel/remainingPixels",n=this.counter??=e.createComputePipeline({label:i,layout:"auto",compute:{module:e.createShaderModule({label:i,code:nb}),entryPoint:"count"}}),a=le(e,"readback",{label:i,size:4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});let o;try{o=le(e,"readback",{label:i,size:4,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});const c=e.createCommandEncoder(),l=c.beginComputePass({label:i});return l.setPipeline(n),l.setBindGroup(0,e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:s},{binding:1,resource:{buffer:a}}]})),l.dispatchWorkgroups(Math.ceil(t.width/8),Math.ceil(t.height/8)),l.end(),c.copyBufferToBuffer(a,0,o,0,4),e.queue.submit([c.finish()]),await o.mapAsync(GPUMapMode.READ),new Uint32Array(o.getMappedRange())[0]}finally{F(o),F(a)}}release(){if(this.images)for(const e of this.images.textures)F(e);this.images=void 0,this.residual=void 0}dispose(){this.release(),this.counter=void 0,this.pipelines.clear()}}const Pc=Wt+`
@group(0) @binding(1) var image:texture_2d<f32>;
const X=vec2i(1,0);
const Y=vec2i(0,1);
fn at(q:vec2i)->vec4f {
  return textureLoad(image,clamp(q,vec2i(0),vec2i(textureDimensions(image))-1),0);
}
`,ob=Pc+`
fn delta(a:vec3f,b:vec3f)->f32 {
  let d=abs(a-b);
  return max(d.x,max(d.y,d.z));
}
fn colorAt(q:vec2i)->vec3f { return sqrt(max(at(q).rgb,vec3f(0.))); }
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  let q=vec2i(p.xy);
  let c=colorAt(q);
  let l=colorAt(q-X);
  let t=colorAt(q-Y);
  let d=vec2f(delta(c,l),delta(c,t));
  if (max(d.x,d.y)<.07) { return vec4f(0.); }
  let other=max(vec2f(delta(c,colorAt(q+X)),delta(c,colorAt(q+Y))),
                vec2f(delta(l,colorAt(q-2*X)),delta(t,colorAt(q-2*Y))));
  let peak=max(d,other);
  return vec4f(step(vec2f(max(.07,.5*max(peak.x,peak.y))),d),0.,0.);
}
`,cb=Pc+`
fn edge(q:vec2i,axis:u32)->f32 {
  if (any(q<vec2i(0)) || any(q>=vec2i(textureDimensions(image)))) { return 0.; }
  return textureLoad(image,q,0)[axis];
}
// Distance and crossing direction at each end of the run. Crossings
// on both sides are corners or texture detail, so leave those intact.
fn search(q:vec2i,axis:u32,n:vec2i,t:vec2i,signum:i32)->vec2f {
  var s=q;
  for (var i=0;i<16;i++) {
    let next=s+signum*t;
    let c=select(s,next,signum>0);
    let a=edge(c,1u-axis);
    let b=edge(c-n,1u-axis);
    if (edge(next,axis)==0. || a+b>0.) {
      return vec2f(f32(i)+.5,a-b);
    }
    s=next;
  }
  return vec2f(16.5,0.);
}
fn area(q:vec2i,axis:u32,n:vec2i,t:vec2i)->vec2f {
  if (edge(q,axis)==0.) { return vec2f(0.); }
  let a=search(q,axis,n,t,-1);
  let b=search(q,axis,n,t,1);
  let span=a.x+b.x;
  // A run one pixel wide and bounded on the same side is a line tip.
  // Share coverage with its empty neighbour as well as the visible texel.
  if (span==1. && a.y*b.y>0.) {
    let into=select(-n,n,a.y>0.);
    let gap=q-into;
    let isolated=edge(q+into,axis)>0.;
    let direction=edge(gap+t,axis)-edge(gap-t,axis);
    var fill=0.;
    if (isolated) {
      // An isolated dot needs evidence on both sides of the same diagonal.
      var dir=direction;
      if (dir==0.) {
        let far=gap-into;
        dir=edge(far+t,axis)-edge(far-t,axis);
      }
      if (dir!=0. && edge(q+2*into-i32(dir)*t,axis)>0.) { fill=.13; }
    } else if (direction!=0. || edge(gap,axis)>0.) {
      fill=.3;
    } else {
      let far=gap-into;
      if (edge(far-t,axis)+edge(far+t,axis)==1.) { fill=.10; }
    }
    return select(vec2f(fill,.25),vec2f(.25,fill),a.y>0.);
  }
  let slope=(b.y-a.y)*.5/span;
  let center=.5*(a.y*b.x+b.y*a.x)/span;
  // Integrate the positive and negative portions separately at a diagonal crossing.
  let halfStep=.5*abs(slope);
  let tip=max(0.,halfStep-abs(center));
  let triangle=tip*tip/max(.00001,4.*halfStep);
  // Follow connected stair steps only for one-pixel Z spans. Straight edges
  // and flat pixels never enter the diagonal search.
  if (span==1. && a.y*b.y<0.) {
    let diagonal=t+i32(b.y)*n;
    var run=0;
    for (var i=1;i<=3;i++) {
      if (edge(q+i*diagonal,axis)*edge(q-i*diagonal,axis)==0.) { break; }
      run++;
    }
    if (run>0) { return vec2f(.125+.0125*f32(run)); }
  }
  // At an L corner a long perpendicular continuation should keep its sharp tip.
  var corner=select(1.,.5,a.y*b.y>0.);
  if (span>1. && span<4. && a.x==.5 && a.y!=0. && b.y==0.) {
    corner-=.35*edge(q+select(-2,1,a.y>0.)*n,1u-axis);
  } else if (span>1. && span<4. && b.x==.5 && b.y!=0. && a.y==0.) {
    corner-=.35*edge(q+t+select(-2,1,b.y>0.)*n,1u-axis);
  }
  return corner*(max(vec2f(center,-center),vec2f(0.))+triangle);
}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  let q=vec2i(p.xy);
  return vec4f(area(q,0u,X,Y),area(q,1u,Y,X));
}
`,lb=Pc+`
@group(0) @binding(2) var weights:texture_2d<f32>;
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  let q=vec2i(p.xy);
  let last=vec2i(textureDimensions(image))-1;
  let w=textureLoad(weights,q,0);
  let h=vec2f(w.x,textureLoad(weights,min(q+X,last),0).y);
  let v=vec2f(w.z,textureLoad(weights,min(q+Y,last),0).w);
  let horizontal=max(h.x,h.y)>max(v.x,v.y);
  let pair=select(v,h,horizontal);
  let stepDir=select(Y,X,horizontal);
  let c=at(q).rgb;
  if (pair.x+pair.y==0.) { return vec4f(c,1.); }
  let blend=pair/max(1.,2.*(pair.x+pair.y));
  return vec4f(c+(at(q-stepDir).rgb-c)*blend.x+(at(q+stepDir).rgb-c)*blend.y,1.);
}
`;function Sd(r,e){return r.bindings.map(({access:t},s)=>({binding:s,visibility:GPUShaderStage.COMPUTE,buffer:{type:t==="read"?"read-only-storage":t==="read_write"?"storage":"uniform",minBindingSize:e[s]}}))}function jf(r,e,t){if(!e.maxComputeWorkgroupsPerDimension||!e.maxComputeInvocationsPerWorkgroup)throw new DOMException("当前设备不支持 GPU 计算","NotSupportedError");if(r.workgroups.some(s=>s>e.maxComputeWorkgroupsPerDimension))throw new RangeError("workgroups 超出单维上限 "+e.maxComputeWorkgroupsPerDimension);ac(e,[{frequency:"task",entries:Sd(r,t)}]),r.bindings.forEach(({access:s,data:i},n)=>{const a=t[n],o=Math.min(e.maxBufferSize,s==="uniform"?e.maxUniformBufferBindingSize:e.maxStorageBufferBindingSize);if(!a||a%4||a>o)throw new RangeError("计算绑定 "+n+" 无效字节数 "+a+"，上限 "+o);if(i)for(let c=0;c<n;c++){const l=r.bindings[c];if(!(!l.data||s!=="read_write"&&l.access!=="read_write")&&i.buffer===l.data.buffer&&i.byteOffset<l.data.byteOffset+l.data.byteLength&&l.data.byteOffset<i.byteOffset+i.byteLength)throw new Error("计算绑定 "+c+" 与 "+n+" 的可写范围重叠")}})}async function Uo(r,e){r.pushErrorScope("validation"),r.pushErrorScope("out-of-memory");let t;try{t=e()}finally{const i=(await Promise.all([r.popErrorScope(),r.popErrorScope()])).find(Boolean);if(i)throw new Error("计算任务失败 "+i.message)}return t}async function fb(r,e,t){let s;try{return await Uo(r,()=>{s=r.createShaderModule({label:e.entry,code:e.code});const i=r.createBindGroupLayout({entries:Sd(e,t)});return r.createComputePipeline({label:e.entry,layout:r.createPipelineLayout({bindGroupLayouts:[i]}),compute:{module:s,entryPoint:e.entry}})})}catch(i){const n=(await s?.getCompilationInfo())?.messages.find(a=>a.type==="error");throw n?new Error(e.entry+" compute ("+n.lineNum+":"+n.linePos+") "+n.message):i}}class os{constructor(e,t){this.device=e,this.registry=t,t&&os.owners.set(t,this),e.lost.then(()=>this.dispose())}device;registry;resident=new Map;busy=new Set;programs=new WeakMap;lifetime=new AbortController;static owners=new WeakMap;borrowed=new Set;static borrow(e,t,s,i){const n=os.owners.get(e);if(n?.busy.has(s))throw new DOMException(i+" 的常驻计算尚未完成","InvalidStateError");const a=n?.resident.get(s)?.buffer;if(!n||n.device!==t||!a)throw Error(i+" 需要在当前设备上先完成计算");return n.borrowed.has(a)||(n.borrowed.add(a),queueMicrotask(()=>n.borrowed.delete(a))),a}write(e,t){const s=ma(e);if(!ArrayBuffer.isView(t)||t.byteLength!==s.byteLength||t.byteLength>this.device.limits.maxBufferSize)throw new RangeError("Expected a full compute buffer");const i=this.resident.get(s);if(this.busy.has(s)||i&&this.borrowed.has(i.buffer))throw new DOMException("Compute buffer in use","InvalidStateError");const n=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),a=i?.buffer??this.allocate(s);this.device.queue.writeBuffer(a,0,n)}program(e,t){const s=this.programs.get(e);if(s?.sizes.every((n,a)=>n===t[a]))return s.pipeline;const i=fb(this.device,e,t).catch(n=>{throw this.programs.get(e)?.sizes===t&&this.programs.delete(e),n});return this.programs.set(e,{sizes:t,pipeline:i}),i}allocate(e){const t=le(this.device,"compute",{size:e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),s=e.lifetime.signal,i=()=>{s.removeEventListener("abort",i),this.resident.delete(e),this.borrowed.has(t)?queueMicrotask(()=>F(t)):F(t)};return s.addEventListener("abort",i),this.resident.set(e,{buffer:t,release:i}),t}async batch(e,t){if(!e.length)throw new RangeError("Empty compute batch");const s=[this.lifetime.signal,...t?[t]:[]],i=new Set,{device:n}=this,a=e.map(l=>{if(!(l instanceof el))throw new TypeError("Expected ComputeTask");s.push(l.signal);const f=l.bindings.map(d=>{if(!("buffer"in d)){if(d.access!=="uniform")throw new TypeError("Batch requires resident storage");return}const m=ma(d.buffer);if(this.busy.has(m))throw new DOMException("Compute buffer in use","InvalidStateError");return i.has(m)||s.push(m.lifetime.signal),i.add(m),m}),u=l.bindings.map((d,m)=>{const g=f[m]?.byteLength??d.data.byteLength,v="buffer"in d?d.offset??0:0,y="buffer"in d?d.size??g-v:g;if(tl(g,v,y,"batch"),v%n.limits.minStorageBufferOffsetAlignment||g>n.limits.maxBufferSize)throw new RangeError("Invalid compute batch range");return{offset:v,size:y}}),h=u.map(d=>d.size);jf(l,n.limits,h);const p=l.bindings.map(d=>d.data&&new Uint8Array(d.data.buffer,d.data.byteOffset,d.data.byteLength).slice());return{task:l,storage:f,ranges:u,sizes:h,bytes:p}});for(const l of s)l.throwIfAborted();for(const l of i)this.busy.add(l);const o=[],c=[];try{const l=await Promise.all(a.map(({task:f,sizes:u})=>this.program(f,u)));for(const f of s)f.throwIfAborted();await Uo(n,()=>{const f=n.createCommandEncoder();a.forEach(({task:u,storage:h,ranges:p,bytes:d},m)=>{const g=h.map((v,y)=>{if(!v){const b=le(n,"compute",{size:d[y].byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return o.push(b),n.queue.writeBuffer(b,0,d[y]),b}const w=this.resident.get(v);if(w)return w.buffer;const x=this.allocate(v);return c.push(v),v.seed&&n.queue.writeBuffer(x,0,v.seed),x});yo(n,f,l[m],g,u.workgroups,u.entry,"compute",p)}),n.queue.submit([f.finish()])})}catch(l){for(const f of c)this.resident.get(f)?.release();throw l}finally{for(const l of o)F(l);for(const l of i)this.busy.delete(l)}for(const l of s)l.throwIfAborted()}async run(e,{signal:t,readback:s=!0}={},i){if(!(e instanceof el))throw new TypeError("需要 ComputeTask");const n=[this.lifetime.signal,e.signal];t&&n.push(t);const a=()=>n.find(E=>E.aborted);for(const E of n)E.throwIfAborted();const{device:o}=this,c=e.bindings.map(E=>"buffer"in E?ma(E.buffer):void 0),l=c.filter(E=>!!E);for(const E of l){if(this.busy.has(E))throw new DOMException("请等待常驻计算缓冲的上一次调度完成","InvalidStateError");n.push(E.lifetime.signal)}const f=e.bindings.map((E,z)=>{if(!("buffer"in E))return{offset:0,size:E.data?.byteLength??E.byteLength};const R=c[z].byteLength,B=E.offset??0,P=E.size??R-B;if(tl(R,B,P,"常驻计算绑定 "+z),B%o.limits.minStorageBufferOffsetAlignment||R>o.limits.maxBufferSize)throw new RangeError("常驻计算绑定 "+z+" 未按设备要求对齐或容量超过上限");return{offset:B,size:P}}),u=f.map(E=>E.size);jf(e,o.limits,u);const h=i?.binding;if(i&&(s=i.readback),typeof s!="boolean")throw new TypeError("计算回读需要布尔值");if(i){if(h===void 0||!Number.isInteger(h)||e.bindings[h]?.access!=="read_write")throw new RangeError("实例计算需要有效的 read_write 绑定索引 "+h);if(c[h]&&u[h]!==c[h].byteLength)throw new RangeError("实例顶点输出需要绑定整个常驻计算缓冲");if(typeof i.draw!="function")throw new TypeError("无效的实例计算帧")}const p=performance.now(),d=e.bindings.map(({data:E},z)=>{const R=c[z];return R?this.resident.has(R)?void 0:R.seed:E&&new Uint8Array(E.buffer,E.byteOffset,E.byteLength).slice()}),m=d.reduce((E,z)=>E+(z?.byteLength??0),0),g=performance.now(),v=[],y=[];let w;const x=new Promise((E,z)=>{w=z}),b=()=>w(a()?.reason);let S;const M=[],k=()=>{for(const E of l)this.busy.delete(E)};for(const E of l)this.busy.add(E);for(const E of n)E.addEventListener("abort",b);try{const E=await Promise.race([this.program(e,u),x]);for(const L of n)L.throwIfAborted();const z=performance.now(),R=Uo(o,()=>{e.bindings.forEach(({access:G},$)=>{const _=d[$],K=(G==="uniform"?GPUBufferUsage.UNIFORM:GPUBufferUsage.STORAGE)|(_?GPUBufferUsage.COPY_DST:0)|(s&&G==="read_write"?GPUBufferUsage.COPY_SRC:0)|($===h?GPUBufferUsage.VERTEX:0),re=c[$];let X;if(re){const J=this.resident.get(re);J||M.push(re),X=J?.buffer??this.allocate(re)}else X=le(o,"compute",{size:u[$],usage:K});v.push(X),_&&o.queue.writeBuffer(X,0,_)});let L=!0,C;const j=G=>{if(!L||C)throw Error("计算任务必须在当帧调度一次");yo(o,G,E,v,e.workgroups,e.entry,"compute",f),C=G},I=G=>{if(s){if(!L||C!==G||y.length)throw Error("计算回读必须在同一编码器调度后执行一次");e.bindings.forEach(({access:$},_)=>{if($!=="read_write")return;const K=u[_],re=le(o,"readback",{size:K,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});y.push(re),G.copyBufferToBuffer(v[_],f[_].offset,re,0,K)})}};if(i&&h!==void 0){try{i.draw({buffer:v[h],uploadedBytes:m,dispatch:j,copy:I})}finally{L=!1}if(!C||s&&!y.length)throw Error("实例绘制缺少计算调度或回读")}else{const G=o.createCommandEncoder();j(G),I(G),o.queue.submit([G.finish()])}}),B=performance.now();S=M.length?R.catch(L=>{for(const C of M)this.resident.get(C)?.release();throw L}):R,await Promise.race([S,x]),S=void 0;for(const L of n)L.throwIfAborted();y.length&&await Promise.race([Promise.all(y.map(L=>L.mapAsync(GPUMapMode.READ))),x]);for(const L of n)L.throwIfAborted();const P=y.map(L=>{const C=L.getMappedRange().slice(0);return L.unmap(),C});return{outputs:P,uploadedBytes:m,readbackBytes:P.reduce((L,C)=>L+C.byteLength,0),packMs:g-p,prepareMs:z-g,submitMs:B-z,readbackMs:performance.now()-B}}finally{for(const E of n)E.removeEventListener("abort",b);S&&M.length?S.then(k,k):k(),v.forEach((E,z)=>{c[z]||F(E)});for(const E of y)F(E)}}dispose(){this.registry&&os.owners.get(this.registry)===this&&os.owners.delete(this.registry),this.lifetime.abort(new DOMException("计算已取消，设备已丢失或渲染器已销毁","AbortError"));for(const e of this.resident.values())e.release();this.programs=new WeakMap}}function Co(r){return(r.buffers?.length??0)+(r.storage?.length??0)}function kd(r,e,t,s){const{limits:i}=r,n=[];for(const a of[...t.buffers??[],...t.storage??[]]){const{offset:o,size:c}=a,l=t.name+" buffer"+n.length;if(o%i.minStorageBufferOffsetAlignment||c>i.maxStorageBufferBindingSize)throw new RangeError(l+" 区间未按设备要求对齐或超过绑定上限");const f="source"in a?s("storage/"+a.source):os.borrow(e,r,du(a),l);n.push({buffer:f,offset:o,size:c})}return n}class ub{constructor(e){this.device=e}device;programs=new WeakMap;registry;get count(){let e=0;if(this.registry)for(const t of this.registry.computePasses)this.programs.has(t)&&e++;return e}insert(e,t,s,i=!1){this.registry=e;const{device:n}=this,a=[];for(const o of e.computePasses){const c="compute:"+o.name,l="storage/"+o.writes;o.writeback&&!i&&a.push({id:l,dst:o.writeback});const f=e.storageInputs(o),u=Co(o),{limits:h}=n;if(u+1>Math.min(h.maxStorageBuffersPerShaderStage,h.maxBindingsPerBindGroup)||o.workgroups.some(p=>p>h.maxComputeWorkgroupsPerDimension))throw new RangeError(c+" 计算绑定或调度超过设备上限");t.add(c,f,{[l]:null},(p,d)=>{const m=kd(n,e,o,d),g=d(l);m.push({buffer:g});let v=this.programs.get(o);if(!v){const x=n.createBindGroupLayout({label:c,entries:m.map((S,M)=>({binding:M,visibility:GPUShaderStage.COMPUTE,buffer:{type:M===u?"storage":"read-only-storage"}}))}),b=m.map((S,M)=>"@group(0) @binding("+M+") var<storage,"+(M===u?"read_write> result":"read> buffer"+M)+":array<f32>;").join(`
`)+`
`+o.code;v=n.createComputePipeline({label:c,layout:n.createPipelineLayout({bindGroupLayouts:[x]}),compute:{module:n.createShaderModule({label:c,code:b}),entryPoint:"main"}}),this.programs.set(o,v)}const y=n.createBindGroup({layout:v.getBindGroupLayout(0),entries:m.map((x,b)=>({resource:x,binding:b}))});s.clearBuffer(g);const w=s.beginComputePass({label:c,...Ae(s,c)});w.setPipeline(v),w.setBindGroup(0,y),w.dispatchWorkgroups(...o.workgroups),w.end()},{storage:{id:l,bytes:o.byteLength}})}a.length&&t.add("computeWriteback",a.map(o=>o.id),{},(o,c)=>{for(const{id:l,dst:f}of a){const u=os.borrow(e,n,du(f),l);s.copyBufferToBuffer(c(l),0,u,f.offset,f.size)}},{sideEffect:!0})}}class hb{constructor(e){this.device=e}device;cache=new WeakMap;uniforms=new Map;unsubscribe;uploadedBytes=0;get bytes(){let e=0;for(const t of this.uniforms.values())e+=t.data.byteLength;return e}release(e){const t=this.uniforms.get(e);t&&(this.uniforms.delete(e),queueMicrotask(()=>F(t.buffer)))}parameters(e,t){let s=this.uniforms.get(e);if(!s)s={buffer:le(this.device,"parameters",{label:"user:"+e.name,size:t.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),data:t},this.uniforms.set(e,s),this.registry.has(e)||this.release(e);else{if(s.data.every((i,n)=>Object.is(i,t[n])))return s.buffer;s.data=t}return this.device.queue.writeBuffer(s.buffer,0,t),this.uploadedBytes+=t.byteLength,s.buffer}dispose(){this.unsubscribe?.(),this.registry=void 0;for(const{buffer:e}of this.uniforms.values())F(e);this.uniforms.clear()}vertex;registry;get count(){return this.registry?.countCached(this.cache)??0}insert(e,t,s,i,n,a,o,c){return t==="afterTransparent"&&(this.uploadedBytes=0),this.registry!==e&&(this.dispose(),this.registry=e,this.unsubscribe=e.onRemove(l=>this.release(l))),e.insert(t,s,(l,f,u)=>{const h="user:"+l.name,p=this.device.limits.maxSampledTexturesPerShaderStage;if(f.length>p)throw new RangeError(h+" 输入纹理超过设备上限 "+p);const d=l.reads.indexOf("history");let m=!1;if(d!==-1){const v=l.resolution==="half",{read:y,write:w,valid:x}=o.acquire(l,v);i.history(f[d],u,y,w,v),m=x}c?.push(u);const g=[...f,...e.storageInputs(l)];t==="afterOpaque"&&!g.includes("opaqueDepth")&&g.push("opaqueDepth"),i.add(h,g,{[u]:{format:"rgba16float",half:l.resolution==="half"}},(v,y)=>{const w=v(u),{source:x,parameters:b}=bp(l,w.width,w.height,m),{limits:S}=this.device,M=Co(l);if(M>S.maxStorageBuffersPerShaderStage||M+f.length+ +!!b>S.maxBindingsPerBindGroup)throw new RangeError(h+" 通道绑定数量超出设备上限");const k=kd(this.device,e,l,y),{pipeline:E,layout:z}=this.compile(l,x,!!b),R=f.map((L,C)=>({binding:C,resource:(L==="sceneDepth"||L==="opaqueDepth"?a:v(L)).createView()}));for(const L of k)R.push({binding:R.length,resource:L});b?R.push({binding:R.length,resource:{buffer:this.parameters(l,b)}}):this.release(l);const B=R.length?this.device.createBindGroup({layout:z,entries:R}):void 0,P=n.beginRenderPass({...Ae(n,h),label:h,colorAttachments:[{view:w.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});P.setPipeline(E),B&&P.setBindGroup(0,B),P.draw(3),P.end()})})}compile(e,t,s){const i=this.cache.get(e);if(i?.source===t&&i.parameterized===s)return i;const n="user:"+e.name,a=e.reads.map((h,p)=>"@group(0) @binding("+p+") var src"+p+": "+(h==="depth"?"texture_depth_2d":"texture_2d<f32>")+";"),o=e.reads.map((h,p)=>({binding:p,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:h==="depth"?"depth":"float"}}));for(let h=0;h<Co(e);h++)a.push("@group(0) @binding("+a.length+") var<storage,read> buffer"+h+":array<f32>;"),o.push({binding:o.length,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"read-only-storage"}});if(s){const h=e.parameterCapacity===32?9:3;a.push("@group(0) @binding("+a.length+") var<uniform> passData:array<vec4f,"+h+">;"),o.push({binding:o.length,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}})}const c=a.join(`
`)+`
`+t+`
      @fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
        return effect(vec2i(p.xy));
      }`,l=this.device.createBindGroupLayout({label:n,entries:o});this.vertex??=this.device.createShaderModule({label:"fullscreen",code:Wt});const u={pipeline:this.device.createRenderPipeline({label:n,layout:this.device.createPipelineLayout({bindGroupLayouts:a.length?[l]:[]}),vertex:{module:this.vertex,entryPoint:"vs"},fragment:{module:this.device.createShaderModule({label:n,code:c}),entryPoint:"fs",targets:[{format:"rgba16float"}]}}),layout:l,source:t,parameterized:s};return this.cache.set(e,u),u}}const db=Wt+`
@group(0) @binding(1) var source:texture_2d<f32>;
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  return textureLoad(source,vec2i(p.xy),0);
}
`,Nf=r=>Wt+`
@group(0) @binding(1) var opaque:texture_2d<f32>;
@group(0) @binding(2) var composed:texture_2d<f32>;
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) f32 {
  let q=vec2i(p.xy);
  let a=textureLoad(opaque,q,0).rgb;
  let b=textureLoad(composed,q,0).rgb;
  let delta=abs(a-b);
  ${r?`let change=delta/max(vec3f(.15),max(abs(a),abs(b)));
  return smoothstep(.02,.65,max(change.x,max(change.y,change.z)));`:"return select(0.,1.,any(delta>vec3f(1e-5)));"}
}
`,pb={smaaEdges:ob,smaaWeights:cb,smaaBlend:lb,ao:By,bloom:Ty,alphaBloom:Ly,mapping:Uy,vignette:Cy,grading:Dy,fxaa:Gy,alphaFxaa:Oy,output:db,taaReactive:Nf(!1),gradedReactive:Nf(!0),dof:Ay,motionBlur:Iy};class gb{constructor(e){this.device=e,this.effects=new hb(e),this.compute=new ub(e),this.params=le(e,"parameters",{size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.sampler=e.createSampler({magFilter:"linear",minFilter:"linear"})}device;effects;compute;params;shutter;gradeParams;cube;get effectUploadBytes(){return this.effects.uploadedBytes}get bytes(){return this.effects.bytes+this.params.size+(this.shutter?.size??0)+(this.gradeParams?.size??0)}releaseGrading(){F(this.gradeParams),this.gradeParams=void 0,this.cube=void 0}prepareGrading(e,t,s){if(!e&&!s)return this.releaseGrading();this.cube=e,this.gradeParams??=le(this.device,"parameters",{size:8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.gradeParams,0,new Float32Array([t,s]))}releaseShutter(){F(this.shutter),this.shutter=void 0}sampler;pipelines=new Map;revision=0;custom;get hasCustom(){return!!this.custom}get replacesScene(){return this.custom!==void 0&&!this.custom.bindings.includes("input")}get count(){return this.pipelines.size+ +!!this.custom+this.effects.count+this.compute.count}async update(e,t){const s=++this.revision;if(!e)return this.custom=void 0,!0;const i=e.parameters;this.device.pushErrorScope("validation");let n,a,o;try{a=this.device.createShaderModule({code:i.code,label:i.name});const c=i.bindings.length?[this.device.createBindGroupLayout({entries:i.bindings.map((l,f)=>({binding:f,visibility:GPUShaderStage.FRAGMENT,texture:l!=="input"&&l.format==="depth32float"?{sampleType:"depth"}:{}}))})]:[];n=this.device.createRenderPipeline({layout:this.device.createPipelineLayout({bindGroupLayouts:c}),vertex:{module:a,entryPoint:i.vertexEntry},fragment:{module:a,entryPoint:i.fragmentEntry,targets:[{format:"rgba16float"}]}})}finally{o=await this.device.popErrorScope()}if(o){const c=await kc({id:i.name??"全屏通道",slot:"fullscreen",wgsl:i.code},[{module:a,code:i.code,pass:"custom"}],o);if(s!==this.revision)return!1;throw c}return s!==this.revision?!1:(this.custom={pipeline:n,bindings:i.bindings,resolve:t},!0)}prepare(e,t,s,i=null,n={}){const a=new Float32Array(32);a.set(e.projectionMatrixInverse.elements),a.set(rv(n.whiteBalance),20),a.set([sv(t,n),Ln.indexOf(s),i?.focusDistance??0,i?.aperture??0],16),this.device.queue.writeBuffer(this.params,0,a)}draw(e,t,s,i,n=i.format,a=t,o,c,l=!1){const f=t+"/"+n+(o?"/auto":"")+(c??"")+(l?"/p3":"");let u=t==="custom"?this.custom.pipeline:this.pipelines.get(f);if(!u&&t!=="custom"){const m=o||c||l?na(t==="grading"||t==="vignette"?t:"off",!!o,c==="canvasAlpha"?"canvas":c?"straight":void 0,l):pb[t],g=this.device.createShaderModule({code:m,label:t});u=this.device.createRenderPipeline({layout:"auto",vertex:{module:g,entryPoint:"vs"},fragment:{module:g,entryPoint:"fs",targets:[{format:n}]}}),this.pipelines.set(f,u)}const h=[],p=t==="grading"||t==="vignette";(p||t==="mapping"||t==="ao"||t==="dof"||t==="motionBlur")&&h.push({binding:0,resource:{buffer:this.params}}),p&&h.push({binding:2,resource:{buffer:this.gradeParams}}),t==="grading"&&h.push({binding:3,resource:this.cube}),t==="motionBlur"&&h.push({binding:4,resource:{buffer:this.shutter}}),o&&h.push({binding:4,resource:{buffer:o}}),s.forEach((m,g)=>h.push({binding:t==="custom"?g:g+1,resource:m.format==="rgba8unorm"&&t!=="smaaBlend"?m.createView({format:"rgba8unorm-srgb"}):m.createView()})),(t==="fxaa"||t==="alphaFxaa")&&h.push({binding:2,resource:this.sampler});const d=e.beginRenderPass({...Ae(e,a),label:a,colorAttachments:[{view:i.createView({format:n}),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});d.setPipeline(u),h.length&&d.setBindGroup(0,this.device.createBindGroup({layout:u.getBindGroupLayout(0),entries:h})),d.draw(3),d.end()}prefilter(e,t,s){this.draw(e,"fxaa",[t],s,s.format,"taaPrefilter")}copyOpaque(e,t,s){this.draw(e,"output",[t],s,s.format,"taaOpaqueCopy")}reactiveMask(e,t,s,i,n=!1){this.draw(e,n?"gradedReactive":"taaReactive",[t,s],i,i.format,"taaReactive")}ao(e,t,s){this.draw(e,"ao",[t],s)}depthOfField(e,t,s,i){this.draw(e,"dof",[t,s],i)}motionBlur(e,t,s,i,n,a){this.shutter??=le(this.device,"parameters",{size:4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.shutter,0,new Float32Array([a])),this.draw(e,"motionBlur",[t,s,i],n)}afterOpaque(e,t,s,i,n,a){return this.effects.insert(s,"afterOpaque","opaqueColor",e,t,i,n,a)}compose(e,t,s,i,n,a,o,c="hdr",l=!1,f,u,h=!1){const p=i.format+"-srgb";this.compute.insert(n,e,t,l);let d=this.effects.insert(n,"afterTransparent",c,e,t,a,o);if(this.custom){const{bindings:S,resolve:M}=this.custom,k=S.map((E,z)=>{if(E==="input")return d;const R="external"+z;return e.importTexture(R,M(E),()=>E.target.generation===E.generation),R});e.add("custom",k,{custom:"rgba16float"},E=>this.draw(t,"custom",k.map(E),E("custom"))),d="custom"}if(s.bloom){const S=d;e.add("bloom",[S],{bloom:"rgba16float"},M=>this.draw(t,u?"alphaBloom":"bloom",[M(S)],M("bloom"),"rgba16float","bloom")),d="bloom"}if(u&&s.fxaa){const S=d;e.add("fxaa",[S],{aa:"rgba16float"},M=>this.draw(t,"alphaFxaa",[M(S)],M("aa"),"rgba16float","fxaa")),d="aa"}const m=this.effects.insert(n,"beforeToneMapping",d,e,t,a,o),g=f?.insert(e,t,m),v=f&&!f.frozen?[m,"exposureValue"]:[m],y=n.hasStage("beforeOutput");if(h&&y)throw new TypeError("Display P3 capture does not support beforeOutput passes");const w=this.cube?"grading":this.gradeParams?"vignette":"mapping";if(!s.smaa&&(!s.fxaa||u)&&!y){e.add("mapping",v,{output:null},S=>this.draw(t,w,[S(m)],i,u==="canvasAlpha"?i.format:p,"mapping",g,u,h));return}const x=s.smaa&&!y?"rgba8unorm-srgb":"rgba16float";if(e.add("mapping",v,{mapped:x},S=>this.draw(t,w,[S(m)],S("mapped"),x,"mapping",g,u,h)),s.smaa){if(e.add("smaaEdges",["mapped"],{edges:"rg8unorm"},S=>this.draw(t,"smaaEdges",[S("mapped")],S("edges"))),e.add("smaaWeights",["edges"],{weights:"rgba8unorm"},S=>this.draw(t,"smaaWeights",[S("edges")],S("weights"))),e.add("smaaBlend",["mapped","weights"],y?{aa:"rgba16float"}:{output:null},S=>this.draw(t,"smaaBlend",[S("mapped"),S("weights")],y?S("aa"):i,y?"rgba16float":p)),!y)return}else if(!y){e.add("fxaa",["mapped"],{output:null},S=>this.draw(t,"fxaa",[S("mapped")],i,p));return}s.fxaa&&e.add("fxaa",["mapped"],{aa:"rgba16float"},S=>this.draw(t,"fxaa",[S("mapped")],S("aa")));const b=this.effects.insert(n,"beforeOutput",s.smaa||s.fxaa?"aa":"mapped",e,t,a,o);e.add("output",[b],{output:null},S=>this.draw(t,"output",[S(b)],i,p))}dispose(){this.effects.dispose(),this.revision++,F(this.params),this.releaseShutter(),this.releaseGrading(),this.pipelines.clear(),this.custom=void 0}}function mb(r,e,t,s,i){const n=s.matrixWorld.elements;e.copy(s.matrixWorld).elements.fill(0,12,15),r.set(e.multiply(s.projectionMatrixInverse).elements),e.copy(s.matrixWorldInverse).elements.fill(0,12,15),r.set(e.premultiply(s.projectionMatrix).elements,16),r.set([n[12],n[13],n[14],+(s instanceof cs)],32),r.set([n[8],n[9],n[10],0],36),r.set([t.environment?t.environmentIntensity:0,t.environmentRotation,1,0],40),r.set([0,i,Dh.indexOf(t.debugView),0],44)}class vb{constructor(e,t){this.device=e;const s=GPUShaderStage.FRAGMENT,i=[{binding:0,visibility:s,buffer:{minBindingSize:this.bytes}},{binding:1,visibility:s,buffer:{type:"read-only-storage"}},{binding:7,visibility:s,texture:{sampleType:"depth"}},{binding:10,visibility:s,sampler:{}},{binding:11,visibility:s,sampler:{}},{binding:12,visibility:s,buffer:{type:"read-only-storage"}},{binding:13,visibility:s,buffer:{type:"read-only-storage"}},{binding:14,visibility:s,buffer:{type:vr.supported(e.limits)?"read-only-storage":"uniform",minBindingSize:vi}}];for(const a of[2,3,4,5,6,8,9])i.push({binding:a,visibility:s,texture:{}});this.layout=e.createBindGroupLayout({entries:i});const n=e.createShaderModule({label:"Deferred lighting",code:pc(Ih(hy,vr.supported(e.limits)),t)});this.pipeline=e.createRenderPipeline({label:"Deferred lighting",layout:e.createPipelineLayout({bindGroupLayouts:[this.layout,t]}),vertex:{module:n,entryPoint:"fullscreen"},fragment:{module:n,entryPoint:"shadePixel",targets:[{format:"rgba16float"}]}}),this.uniforms=le(e,"parameters",{label:"Deferred view",size:this.bytes,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}device;layout;pipeline;uniforms;data=new Float32Array(48);product=new Me;get bytes(){return this.data.byteLength}draw(e,t,s,i,n,a,o,c,l,f,u,h,p,d,m,g,v,y=!1){if(i.length!==4||[n,...i].some(k=>k.width!==a.width||k.height!==a.height))throw new RangeError("G-Buffer、深度与 HDR 输出的像素尺寸必须一致");const w=this.data;mb(w,this.product,t,s,c),w[43]=Number(y),this.device.queue.writeBuffer(this.uniforms,0,w);const x=this.device.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:this.uniforms}},{binding:1,resource:{buffer:o}},{binding:2,resource:d},...i.map((k,E)=>({binding:3+E,resource:k.createView()})),{binding:7,resource:n.createView()},{binding:8,resource:f},{binding:9,resource:u},{binding:10,resource:h},{binding:11,resource:p},{binding:12,resource:{buffer:m.buffer}},{binding:13,resource:{buffer:g}},{binding:14,resource:{buffer:v.fog}}]}),b=t.background??new tt(1053981),S=Gn(t)?0:t.backgroundIntensity,M=e.beginRenderPass({...Ae(e,"lighting"),label:"Deferred lighting",colorAttachments:[{view:a.createView(),loadOp:"clear",storeOp:"store",clearValue:[b.r*S,b.g*S,b.b*S,1]}]});v.drawSky(M,"rgba16float",!1),M.setPipeline(this.pipeline),M.setBindGroup(0,x),M.setBindGroup(1,l),M.draw(3),M.end()}dispose(){F(this.uniforms)}}const yb=Wt+`
@group(0) @binding(1) var depths:texture_depth_multisampled_2d;
@fragment fn fs(@builtin(position) position:vec4f)->@builtin(frag_depth) f32 {
  let p = vec2i(position.xy);
  return min(min(textureLoad(depths,p,0),textureLoad(depths,p,1)),
             min(textureLoad(depths,p,2),textureLoad(depths,p,3)));
}
`;class Vf{constructor(e){this.device=e;const t=e.createShaderModule({label:"depthResolve",code:yb});this.pipeline=e.createRenderPipeline({label:"depthResolve",layout:"auto",vertex:{module:t,entryPoint:"vs"},fragment:{module:t,entryPoint:"fs",targets:[]},depthStencil:{format:"depth32float",depthCompare:"always",depthWriteEnabled:!0}})}device;pipeline;draw(e,t,s,i="depthResolve"){const n=e.beginRenderPass({...Ae(e,i),label:i,colorAttachments:[],depthStencilAttachment:{view:s.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});n.setPipeline(this.pipeline),n.setBindGroup(0,this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:1,resource:t.createView()}]})),n.draw(3),n.end()}}const wb=Di+`
struct Camera {
  inverseProjection: mat4x4f,
  worldToView: mat4x4f,
  // Half viewport times the projection scales, orthographic flag, world radius.
  projection: vec4f,
  phase: vec2f,
}
@group(0) @binding(0) var<uniform> camera: Camera;
@group(0) @binding(1) var depths: texture_depth_2d;
@group(0) @binding(2) var geometric: texture_2d<f32>;

@vertex fn vs(@builtin(vertex_index) id:u32) -> @builtin(position) vec4f {
  return vec4f(select(-1.,3.,id==1u),select(-1.,3.,id==2u),0.,1.);
}
fn position(pixel:vec2i,z:f32,size:vec2i)->vec3f {
  let ndc=(vec2f(pixel)+.5)/vec2f(size)*vec2f(2.,-2.)+vec2f(-1.,1.);
  let h=camera.inverseProjection*vec4f(ndc,z,1.);
  return h.xyz/h.w;
}
fn normal(pixel:vec2i)->vec3f {
  let world=decodeNormal(textureLoad(geometric,pixel,0).xy);
  return unit((camera.worldToView*vec4f(world,0.)).xyz);
}
`;function zd(r){return wb+`
const slices=${r?12:8};
const steps=${r?16:8};
const pi=3.14159265359;
fn integral(a:f32,n:f32)->f32 {
  // Integral of sin(theta) * cos(theta - n) from zero to a.
  return .25*(cos(n)-cos(2.*a-n)+2.*a*sin(n));
}
fn visibility(pixel:vec2i)->f32 {
  let size=vec2i(textureDimensions(depths));
  let z=textureLoad(depths,pixel,0);
  if (z>=1.) { return 1.; }
  let p=position(pixel,z,size);
  let n=normal(pixel);
  let ortho=camera.projection.z>0.;
  let eye=select(unit(-p),vec3f(0.,0.,1.),ortho);
  let nv=dot(n,eye);
  if (nv<=.001) { return 1.; }
  let radius=camera.projection.w;
  let scale=camera.projection.xy*radius/select(max(.0001,-p.z),1.,ortho);
  var total=0.;
  var visible=0.;
  for (var i=0;i<slices;i++) {
    let angle=pi*(f32(i)+camera.phase.x)/f32(slices);
    let axis=vec3f(cos(angle),sin(angle),0.);
    let tangent=unit(axis-eye*dot(eye,axis));
    let ray=axis.xy*vec2f(1.,-1.)*scale;
    let nt=dot(n,tangent);
    let projected=length(vec2f(nv,nt));
    let tilt=atan2(nt,nv);
    for (var side=-1;side<=1;side+=2) {
      let signedTilt=tilt*f32(side);
      let limit=pi*.5+signedTilt;
      let open=integral(limit,signedTilt);
      var horizon=cos(limit);
      for (var j=1;j<=steps;j++) {
        let t=(f32(j)+camera.phase.y)/f32(steps);
        let q=pixel+vec2i(round(ray*f32(side)*t*(.25+.75*t)));
        if (any(q<vec2i(0)) || any(q>=size)) { break; }
        let d=textureLoad(depths,q,0);
        if (d>=1.) { continue; }
        let delta=position(q,d,size)-p;
        let distance=length(delta);
        if (distance>=radius || dot(delta,n)<=.002*radius+.01*distance) { continue; }
        let weight=1.-smoothstep(.15,1.,distance/radius);
        let cosine=dot(delta,eye)/max(distance,1e-6);
        horizon=max(horizon,mix(cos(limit),cosine,weight));
      }
      // The visible arc starts at the eye (theta=0) and ends at the horizon.
      let arc=integral(acos(clamp(horizon,-1.,1.)),signedTilt);
      total+=projected*open;
      visible+=projected*clamp(arc,0.,open);
    }
  }
  return clamp(visible/max(total,1e-6),0.,1.);
}
`}function bb(r){return zd(r)+`
@fragment fn fs(@builtin(position) frag:vec4f)->@location(0) f32 {
  return visibility(vec2i(frag.xy)*${r?1:2});
}
`}const xb=zd(!1)+`
@group(0) @binding(3) var low: texture_2d<f32>;
@fragment fn fs(@builtin(position) frag:vec4f)->@location(0) f32 {
  let pixel=vec2i(frag.xy);
  let size=vec2i(textureDimensions(depths));
  let z=textureLoad(depths,pixel,0);
  if (z>=1.) { return 1.; }
  let p=position(pixel,z,size);
  let n=normal(pixel);
  // Use distance to the receiver plane rather than raw perspective Z so
  // coplanar samples on a sloping floor can still contribute.
  var sum=0.;
  var weights=0.;
  var support=0.;
  // Odd coordinates are between two taps. Only even axes have a third,
  // centered tap. Sampling an extra tap to the left would bias moving edges.
  for (var y=pixel.y%2-1;y<=1;y++) {
    for (var x=pixel.x%2-1;x<=1;x++) {
      let tap=pixel/2+vec2i(x,y);
      let q=tap*2;
      if (any(q<vec2i(0)) || any(q>=size)) { continue; }
      let offset=vec2f(q-pixel);
      let spatial=exp2(-dot(offset,offset));
      support+=spatial;
      let d=textureLoad(depths,q,0);
      if (d>=1.) { continue; }
      let delta=position(q,d,size)-p;
      let distance=abs(dot(n,delta))/camera.projection.w;
      let similarity=smoothstep(.8,.99,dot(normal(q),n));
      let w=similarity*spatial*exp2(-100.*distance);
      sum+=textureLoad(low,tap,0).r*w;
      weights+=w;
    }
  }
  // Resolve thin silhouettes locally if foreground/background separation
  // discarded a substantial part of the interpolation footprint.
  if (weights<.8*support) { return visibility(pixel); }
  return sum/max(weights,.001);
}
`;class Mb{constructor(e){this.device=e,this.params=le(e,"parameters",{size:this.bytes,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}device;pipelines=new Map;data=new Float32Array(40);params;get count(){return this.pipelines.size}get bytes(){return this.data.byteLength}add(e,t,s,i,n,a){const o=s.projectionMatrix.elements;this.data.set(s.projectionMatrixInverse.elements),this.data.set(s.matrixWorldInverse.elements,16),this.data.set([Math.abs(o[0])*i.width/2,Math.abs(o[5])*i.height/2,+(s instanceof cs),1],32);const c=a-1;this.data[36]=c<0?.5:(c*5%8+.5)/8,this.data[37]=c<0?0:(c*3%8+.5)/8-.5,this.device.queue.writeBuffer(this.params,0,this.data);const l=["gDepth","geometric"];n?e.add("gtaoReference",l,{ao:"r8unorm"},f=>this.draw("gtaoReference",t,f("ao"),i,f("geometric"))):(e.add("gtao",l,{aoHalf:{format:"r8unorm",half:!0}},f=>this.draw("gtao",t,f("aoHalf"),i,f("geometric"))),e.add("gtaoUpsample",[...l,"aoHalf"],{ao:"r8unorm"},f=>this.draw("gtaoUpsample",t,f("ao"),i,f("geometric"),f("aoHalf"))))}draw(e,t,s,...i){let n=this.pipelines.get(e);if(!n){const c=e==="gtaoUpsample"?xb:bb(e==="gtaoReference"),l=this.device.createShaderModule({label:e,code:c});n=this.device.createRenderPipeline({label:e,layout:"auto",vertex:{module:l,entryPoint:"vs"},fragment:{module:l,entryPoint:"fs",targets:[{format:"r8unorm"}]}}),this.pipelines.set(e,n)}const a=this.device.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.params}},...i.map((c,l)=>({binding:l+1,resource:c.createView()}))]}),o=t.beginRenderPass({...Ae(t,e),colorAttachments:[{view:s.createView(),loadOp:"clear",storeOp:"store"}]});o.setPipeline(n),o.setBindGroup(0,a),o.draw(3),o.end()}dispose(){F(this.params)}}const Sb=`
${Nh}
${Uh}
${Fh}
@group(0) @binding(1) var opaque: texture_2d<f32>;
override showConfidence: bool = false;

fn reconstruct(uv: vec2f, z: f32) -> vec3f {
  let h = u.clipToRelative*vec4f(uv*vec2f(2,-2)+vec2f(-1,1),z,1);
  return h.xyz/h.w;
}

// Estimate subpixel support only after an actual hit. The neighbouring
// texels vote for the same surface, but never supply colour across an edge.
fn support(hit: vec2f, size: vec2f, n: vec3f, point: vec3f) -> f32 {
  let p = hit*size;
  let texel = vec2i(p);
  let d = fract(p)-.5;
  let offset = vec2i(sign(d));
  var coverage = 1.;
  for (var i=1; i<4; i++) {
    let axis = vec2i(i&1,i>>1);
    let w = select(1.-abs(d),abs(d),axis!=vec2i(0));
    let other = clamp(texel+axis*offset,vec2i(0),vec2i(size)-1);
    let z = textureLoad(depthTexture,other,0);
    let q = reconstruct((vec2f(other)+.5)/size,z);
    let normal = decodeNormal(textureLoad(g3,other,0).xy);
    if (z>=1. || dot(n,normal)<.8 || abs(dot(q-point,n))>.01) {
      coverage -= w.x*w.y;
    }
  }
  // The central texel passed the plane test. Keep at least half its
  // contribution even for a one-texel light surrounded by background.
  return max(.5,coverage);
}

fn trace(origin: vec3f, ray: vec3f, size: vec2f) -> vec3f {
  // Clip to the visible segment before dividing by w. Bound marching cost
  // independently of resolution.
  let a = u.relativeToClip*vec4f(origin,1);
  let b = u.relativeToClip*vec4f(ray,0);
  var end = 15.6;
  end = min(end, (a.w-a.x)/max(1e-8,b.x-b.w));
  end = min(end, (a.w+a.x)/max(1e-8,-b.x-b.w));
  end = min(end, (a.w-a.y)/max(1e-8,b.y-b.w));
  end = min(end, (a.w+a.y)/max(1e-8,-b.y-b.w));
  end = min(end, (a.w-a.z)/max(1e-8,b.z-b.w));
  end = min(end, a.z/max(1e-8,-b.z));
  let c = a+b*end;
  if (end<=0. || a.w<=0. || c.w<=0.) { return vec3f(0); }
  // Z after perspective divide is linear in screen space. Probe one texel
  // per major-axis pixel, restricting the most expensive plane checks to
  // depth candidates. Longer rays use coarser samples, capped independently
  // of the target resolution.
  let first = a.xyz/a.w;
  let delta = c.xyz/c.w-first;
  let span = abs(delta.xy)*size*.5;
  let steps = clamp(ceil(max(span.x,span.y)),8.,192.);
  let stepZ = abs(delta.z)/steps;
  for (var i=0; f32(i)<steps; i++) {
    let pos = first+delta*((f32(i)+.5)/steps);
    let uv = pos.xy*vec2f(.5,-.5)+.5;
    let texel = vec2i(uv*size);
    let z = textureLoad(depthTexture,texel,0);
    if (z>=1. || z>pos.z+stepZ) { continue; }
    // Reconstruct at the texel center, then intersect the actual ray with
    // its tangent plane. A sign change at a depth jump is not a valid hit.
    var sample = texel;
    var depth = z;
    // A coarse step may land several pixels from the candidate. Follow the
    // projected intersection and validate it against that pixel's own plane.
    for (var iter=0; iter<3; iter++) {
      let point = reconstruct((vec2f(sample)+.5)/size,depth);
      let n = decodeNormal(textureLoad(g3,sample,0).xy);
      let facing = -dot(n,ray);
      if (facing<=1e-5) { break; }
      let t = dot(n,origin-point)/facing;
      if (t<=0. || t>=end) { break; }
      let clip = a+b*t;
      let hit = clip.xy/clip.w*vec2f(.5,-.5)+.5;
      if (any(abs(hit-uv)*size>vec2f(1.)+span/steps)) { break; }
      let next = vec2i(hit*size);
      if (all(next==sample)) {
        let border = min(hit,1.-hit);
        let fade = smoothstep(0.,.10,min(border.x,border.y));
        // Border fade and footprint both bound confidence. Avoid applying
        // the two losses twice where a silhouette crosses the frame edge.
        if (fade<=.5) { return vec3f(hit,fade); }
        return vec3f(hit,min(fade,support(hit,size,n,point)));
      }
      sample = next;
      depth = textureLoad(depthTexture,sample,0);
      if (depth>=1.) { break; }
    }
    if (z<pos.z-stepZ) { break; }
  }
  return vec3f(0);
}

@fragment fn resolveSSR(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(pos.xy);
  let source = textureLoad(opaque,pixel,0);
  let miss = select(source,vec4f(0,0,0,1),showConfidence);
  let z = textureLoad(depthTexture,pixel,0);
  let params = textureLoad(g1,pixel,0);
  let rough = clamp(params.z,.05,1.);
  if (z>=1. || rough>=.58) { return miss; }
  let size = vec2f(textureDimensions(depthTexture,0));
  let p = reconstruct(pos.xy/size,z);
  let n = decodeNormal(params.xy);
  let v = unit(select(-p,u.viewDir.xyz,u.eye.w>0.));
  let ray = reflect(-v,n);
  let geometric = decodeNormal(textureLoad(g3,pixel,0).xy);
  if (dot(geometric,ray)<=0.) { return miss; }
  let hit = trace(p+geometric*.001,ray,size);
  let confidence = hit.z*(1.-smoothstep(.10,.58,rough));
  if (showConfidence) { return vec4f(vec3f(confidence),1); }
  if (confidence<=0.) { return source; }

  // Replace only the deferred split-sum specular term. Preserve the direct
  // lights, diffuse IBL, emission, and the local probe priority/blend rules.
  let base = textureLoad(g0,pixel,0);
  let f0 = mix(vec3f(.04),base.rgb,base.w);
  let brdf = textureSampleLevel(lut,lutSampler,vec2f(saturate(dot(n,v)),rough),0.);
  let sky = textureSampleLevel(env,envSampler,envUV(ray),envLOD(rough)).rgb*u.environment.x;
  let fallback = localReflection(reflectionBase(),p+u.eye.xyz,ray,rough,sky);
  let incoming = textureLoad(opaque,vec2i(hit.xy*size),0).rgb;
  let occlusion = params.w*select(screenAO(pixel),1.,u.environment.w>0.);
  let delta = (incoming-fallback)*saturate(f0*brdf.x+brdf.y)*specularVisibility(saturate(dot(n,v)),rough,occlusion,brdf.w);
  return vec4f(max(source.rgb+confidence*delta,vec3f(0)),source.a);
}
`;class kb{constructor(e){this.device=e}device;pipelines=new Map;get count(){return this.pipelines.size}draw(e,t,s,i,n,a,o,c,l,f,u,h,p,d,m){let g=this.pipelines.get(t);if(!g){const w=this.device.createShaderModule({label:"SSR",code:Sb});g=this.device.createRenderPipeline({label:"SSR",layout:"auto",vertex:{module:w,entryPoint:"fullscreen"},fragment:{module:w,entryPoint:"resolveSSR",constants:{showConfidence:Number(t)},targets:[{format:"rgba16float"}]}}),this.pipelines.set(t,g)}const v=this.device.createBindGroup({layout:g.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:i.createView()},{binding:2,resource:d},{binding:3,resource:n.createView()},{binding:4,resource:a.createView()},{binding:6,resource:o.createView()},{binding:7,resource:c.createView()},{binding:8,resource:f},{binding:9,resource:u},{binding:10,resource:h},{binding:11,resource:p},{binding:13,resource:{buffer:m}}]}),y=e.beginRenderPass({...Ae(e,"ssr"),label:"SSR",colorAttachments:[{view:l.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});y.setPipeline(g),y.setBindGroup(0,v),y.draw(3),y.end()}}const ar=["rgba16float","rgba16float","rgba16float","rg16float"],ln=["baseMetal","normalRoughAO","emissionFlags","geometric"],Ed=28,fn={format:"depth32float",samples:4},zb={format:"rgba16float",samples:4};function Eb({material:r,instanceColor:e,primitive:t}){return(!!t||r.constructor===Te)&&!r.vertexExtension&&!r.vertexColors&&!e&&!r.alphaTest&&!r.customRasterState&&r.blending==="alpha"&&r.blendEquation==="add"&&r.map?.semantic!=="hdr"&&Math.min(r.color.r,r.color.g,r.color.b)>=0&&Math.max(r.color.r,r.color.g,r.color.b)<=1}function Rd(r){return r instanceof Re&&!Si(r.extension)?.outputs?.includes("output")&&!r.lightMap&&!Fo(r)&&!jo(r)}function Rb(r,e,t,s){if(e.limits.maxColorAttachments<4||e.limits.maxColorAttachmentBytesPerSample<Ed)return"设备的多附件数量或字节上限不足";if(t>s.maxGBufferBytes)return"G-Buffer 超过预算";let i=!1;for(const{material:n}of r)if(!(n.transparent||yt(n))){if(!n.depthTest||!n.depthWrite||!n.colorWrite||n.customRasterState)return"不透明材质使用特殊深度或颜色写入状态";if(!Rd(n))i=!0;else if(i)return"保留特殊不透明材质与后续 Standard 的深度顺序"}return null}function Bb(r,e,t){if(!t.length)return"没有可见的普通透明表面";if(r.antialias==="msaa4")return"透明合成仅支持单采样，MSAA 请求退回排序";if(r.transparency==="weighted"&&(e.maxColorAttachments<2||e.maxColorAttachmentBytesPerSample<10))return"加权透明需要两个颜色附件和每采样点 10 B";for(const{primitive:s,material:i}of t){if(i.premultipliedAlpha||i.blendEquation!=="add"||!(i instanceof ls)&&i.blending==="additive")return"自定义混合状态使用排序透明";if(i instanceof ls&&i.blending==="additive")return"加色公告板与普通透明物按深度排序合成";if(s||i instanceof Ne)return"专用图元或原始着色器不支持透明合成";if(!i.depthTest||!i.colorWrite)return"特殊深度测试或颜色写入退回排序";if(r.transparency==="peel"){const n=jo(i)?5:i instanceof Re&&i.lightMap?1:i instanceof is?Math.max(i.targetInputs.length,i.dataInputs.length,+!!i.videoInput):0;if(e.maxSampledTexturesPerShaderStage<13+n)return"剥离采样纹理槽不足，需要 "+(13+n)+" 个"}}return""}class Pb{constructor(e,t,s){this.device=e,this.shadowLayout=t,this.textures=s,this.screen=new gb(e),this.pool=new zc(e)}device;shadowLayout;textures;transparency;captureTransparency;releaseCaptureTransparency(){this.captureTransparency?.release()}releaseTransparency(){this.transparency?.release()}readTransparencyRemainingPixels(){if(!this.transparency?.bytes)throw Error("没有透明剥离附件");return this.transparency.readRemainingPixels()}transientPeak=0;snapshotAllocations=0;screen;pool;decals;lighting;depthResolve;gtao;ssr;get bytes(){return(this.decals?.bytes??0)+this.screen.bytes+(this.lighting?.bytes??0)+(this.gtao?.bytes??0)}get count(){return+!!this.decals+(this.captureTransparency?.count??0)+(this.transparency?.count??0)+this.screen.count+ +!!this.lighting+ +!!this.depthResolve+(this.gtao?.count??0)+(this.ssr?.count??0)}encode(e,t,s,i,n,a,o,c,l,f,u,h,p,d,m,g,v,y,w,x,b,S,M,k=!1,E,z,R=!1,B=!1){const P=o.alpha&&!t.background&&!t.sky,{width:L,height:C}=n,j=i.format==="rgba16float",I=Ii(),G=new fd,$=o.path==="deferred"&&t.deferredDecals.length>0;if($&&t.deferredDecals.length>8)throw new RangeError("At most eight deferred decals per view");const _=L*C*(Ed+($?16:0));I.requestedPath=o.path,o.path==="deferred"&&(I.fallbackReason=Rb(a.filter(Y=>!Y.culled),this.device,_,o));const K=o.path==="deferred"&&!I.fallbackReason;(!K||!$)&&this.decals&&(this.decals.dispose(),this.decals=void 0);const re=Kt.get(this.device);re&&(re.deferred=K),I.renderPath=K?"deferred":"forward";const X=a.map((Y,ke)=>ke).filter(Y=>!a[Y].culled),J=X.filter(Y=>!a[Y].material.transparent&&!yt(a[Y].material)),Q=K?J.filter(Y=>Rd(a[Y].material)):[],ue=new Set(Q),A=typeof b=="object"&&b.reactive,D=!j&&o.passes.hasStage("afterOpaque"),O=!!M||A||D,T=(O?J:X).filter(Y=>!ue.has(Y)),V=O?X.filter(Y=>a[Y].material.transparent||yt(a[Y].material)):[];I.transmissionBytes=M?.bytes??0,I.transmissionSnapshots=M?1:0,I.transmissionFallbackReason=z?.fallback??null;const N=I.transparency;let q=k?this.captureTransparency:this.transparency;N.requested=o.transparency;const ee=N.requested==="sorted"?[]:X.filter(Y=>a[Y].material.transparent);N.requested!=="sorted"&&(N.fallbackReason=Bb(o,this.device.limits,ee.map(Y=>a[Y])),N.fallbackReason||(N.mode=N.requested));const ne=(Y,ke)=>{if(N.mode==="sorted")return;const Je=performance.now();q||(q=new ab(this.device),k?this.captureTransparency=q:this.transparency=q);let Qe=!0;q.encode(e,Y,n,N.mode,N.layers,(pt,hs)=>{const ss=hs?Qe?"peelFirst":"peel":"weighted";Qe=!1;for(const Ct of ee)c(pt,Ct,"hdr",ke,1,ss,hs)&&I.forwardDraws++}),I.passCpuMs[N.mode]=performance.now()-Je},ce=Y=>N.mode==="sorted"||!a[Y].material.transparent,ie=t.debugView!=="color";I.requestedAntialias=I.antialias=o.antialias,ie&&o.antialias!=="none"?(I.antialias="none",I.antialiasFallbackReason="调试视图关闭抗锯齿"):typeof b=="string"?(I.antialias=j?"none":"fxaa",I.antialiasFallbackReason=b):b?(I.taaFrame=b.frame,I.taaHistoryValid=b.frame>1):o.antialias==="msaa4"&&D?(I.antialias="fxaa",I.antialiasFallbackReason="afterOpaque 插入点仅支持单采样"):o.antialias==="msaa4"&&M?(I.antialias=j?"none":"fxaa",I.antialiasFallbackReason="透射快照仅支持单采样"):o.antialias==="msaa4"&&(K||!j&&this.screen.replacesScene)?(I.antialias=j?"none":"fxaa",I.antialiasFallbackReason=K?"延迟路径仅支持单采样":"独立全屏通道没有几何附件"):j&&(o.antialias==="fxaa"||o.antialias==="smaa")&&(I.antialias="none",I.antialiasFallbackReason="线性 HDR 输出跳过 "+o.antialias.toUpperCase());const se=I.antialias==="msaa4",he=!!(n.usage&GPUTextureUsage.COPY_SRC),Se=se?4:1,de={...o.post,smaa:I.antialias==="smaa",fxaa:I.antialias==="fxaa"};o.gtao!=="off"&&(de.ao=!1,K?Q.length!==J.length?I.gtaoFallbackReason="不透明物体缺少完整几何法线":Q.length?I.gtao=o.gtao:I.gtaoFallbackReason="没有不透明几何体":I.gtaoFallbackReason="前向路径没有延迟几何法线");const ze=I.gtao!=="off";o.ssr!=="off"&&(K?Q.length!==J.length?I.ssrFallbackReason="不透明物体缺少完整几何法线":Q.length?ie||S?I.ssrFallbackReason="保留原始调试通道":t.fog?I.ssrFallbackReason="光照快照已含雾":I.ssr=o.ssr:I.ssrFallbackReason="没有不透明几何体":I.ssrFallbackReason="前向路径没有延迟几何法线");const Z=I.ssr!=="off",pe=ie||I.ssr==="debug";o.exposureWeight!==null&&(j?I.autoExposureFallbackReason="线性 HDR 输出保留测光前的辐亮度":pe||I.antialias==="taa"&&o.taaReactive==="debug"?I.autoExposureFallbackReason="保留原始调试通道":y.exposure?I.autoExposure=!0:I.autoExposureFallbackReason="当前绘制没有曝光历史");const Ue=o.colorGrading;if(Ue||this.textures.releaseColorLUT(),(Ue||o.vignette)&&(j?I.colorFallbackReason="线性 HDR 输出跳过显示后处理":pe||I.antialias==="taa"&&o.taaReactive==="debug"?I.colorFallbackReason="保留原始调试通道":(I.colorGrading=Ue?.strength??0,I.vignette=o.vignette)),j)!Ue&&!o.vignette&&this.screen.releaseGrading();else{const Y=Ue&&I.colorGrading?this.textures.getColorLUT(Ue.lut):void 0;this.screen.prepareGrading(Y,I.colorGrading,I.vignette)}o.dof&&(j?I.dofFallbackReason="线性 HDR 输出跳过显示后处理":pe||I.antialias==="taa"&&o.taaReactive==="debug"?I.dofFallbackReason="保留原始调试通道":this.screen.replacesScene?I.dofFallbackReason="独立全屏通道没有场景深度":J.length!==X.length?I.dofFallbackReason="透明或透射表面缺少独立深度":J.length?J.some(Y=>!a[Y].material.depthWrite||!a[Y].material.depthTest||!a[Y].material.colorWrite)?I.dofFallbackReason="不透明材质使用特殊深度或颜色写入状态":I.dof=!0:I.dofFallbackReason="没有不透明几何体"),o.motionBlur>0&&(typeof b=="string"?I.motionBlurFallbackReason=b:E?.reason?I.motionBlurFallbackReason=E.reason:pe||b&&o.taaReactive==="debug"?I.motionBlurFallbackReason="保留原始调试通道":I.antialias==="ssaa"?I.motionBlurFallbackReason="静态超采样不生成运动速度":b?.reactive?I.motionBlurFallbackReason="透明或透射表面缺少独立速度":(b?b.frame<2:!E?.insert)?I.motionBlurFallbackReason="缺少连续的上一帧姿态":I.motionBlur=o.motionBlur),o.motionBlur||this.screen.releaseShutter();const Xe=!j&&(o.passes.readsDepth||I.antialias==="taa"||I.dof||I.motionBlur>0);if(Xe&&this.screen.replacesScene)throw Error("独立全屏通道没有可读取的场景深度");pe&&(de.bloom=!1,de.toneMapping="none");const Ye=t.background??new tt(1053981),rt=Gn(t)?0:t.backgroundIntensity,Be=i.format==="bgra8unorm"?"bgra8unorm-srgb":"rgba8unorm-srgb",bt=se&&o.canResolveMSAA&&!j&&!this.screen.hasCustom&&!O&&!B&&!t.sky&&!t.fog&&t.exposure===1&&!t.environment&&Math.max(Ye.r,Ye.g,Ye.b)*rt<=1&&X.every(Y=>Eb(a[Y]));this.screen.prepare(s,pe?1:t.exposure,de.toneMapping,I.dof?o.dof:null,pe?{}:de);const xt=(Y=!1,ke=n)=>({view:ke.createView(),depthClearValue:1,depthLoadOp:Y?"load":"clear",depthStoreOp:"store"}),Lt=de.ao&&(!K||Q.length!==J.length),$e=de.ao||ze?["ao"]:[];if(Lt&&(G.add("depth",[],se?{preMS:fn}:{preDepth:null},Y=>{const ke=e.beginRenderPass({...Ae(e,"depth"),colorAttachments:[],depthStencilAttachment:xt(!1,se?Y("preMS"):n)});for(const Je of J)a[Je].material.depthWrite&&c(ke,Je,"prepass",void 0,Se);ke.end()}),se&&G.add("depthResolve",[{id:"preMS",...fn}],{preDepth:null},Y=>{this.depthResolve??=new Vf(this.device),this.depthResolve.draw(e,Y("preMS"),n)}),G.add("ao",["preDepth"],{ao:"r8unorm"},Y=>this.screen.ao(e,n,Y("ao")))),K){const Y=$?["originalBase","originalNormal",...ln.slice(2)]:ln;G.add("gbuffer",Lt?$e:[],{[Y[0]]:ar[0],[Y[1]]:ar[1],emissionFlags:ar[2],geometric:ar[3],gDepth:null},ke=>{I.gbufferBytes=_;const Je=e.beginRenderPass({...Ae(e,"gbuffer"),colorAttachments:Y.map(Qe=>({view:ke(Qe).createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]})),depthStencilAttachment:xt()});for(const Qe of Q)c(Je,Qe,"gbuffer")&&I.deferredDraws++;Je.end()}),$&&G.add("decals",[...Y,"gDepth"],{baseMetal:ar[0],normalRoughAO:ar[1]},ke=>{this.decals??=new eb(this.device),this.decals.draw(e,s,t.deferredDecals,[...Y.map(ke),n],[ke("baseMetal"),ke("normalRoughAO")])}),ze?(this.gtao??=new Mb(this.device),this.gtao.add(G,e,s,n,I.gtao==="reference",I.antialias==="ssaa"?I.taaFrame:0)):de.ao&&!Lt&&G.add("ao",["gDepth"],{ao:"r8unorm"},ke=>this.screen.ao(e,n,ke("ao")))}S&&G.exportTexture("hdr",i).exportTexture("sceneNormal",S);const Mt=(Y,ke)=>{this.lighting??=new vb(this.device,this.shadowLayout),this.lighting.draw(e,t,s,ln.map(Y),n,ke,l,f,u,h,p,d,m,ze||de.ao?Y("ao").createView():g,v,w,x,ze)},zt=[...ln,"gDepth",...$e];Z&&G.add("lighting",zt,{ssrSource:"rgba16float"},Y=>Mt(Y,Y("ssrSource")));const us=Z?"ssr":K?"lighting":"forward",Fe=Z?["ssrSource","baseMetal","normalRoughAO","geometric","gDepth",...$e]:K?zt:$e;G.add(us,Fe,{...bt?{output:null}:O?{opaqueColor:"rgba16float",opaqueDepth:null}:{hdr:j&&!S?null:"rgba16float"},...se?{msColor:bt?{format:Be,samples:4}:zb,msDepth:fn}:{},...S?{sceneNormal:"rgba16float"}:{},...!O&&!se&&Xe?{sceneDepth:null}:{}},Y=>{const ke=bt?i:O?Y("opaqueColor"):j&&!S?i:Y("hdr"),Je=de.ao?Y("ao").createView():void 0;if(Z?(this.ssr??=new kb(this.device),this.ssr.draw(e,I.ssr==="debug",this.lighting.uniforms,Y("ssrSource"),Y("baseMetal"),Y("normalRoughAO"),Y("geometric"),n,ke,h,p,d,m,ze?Y("ao").createView():Je??g,w)):K&&Mt(Y,ke),!K||T.length){const Qe=performance.now(),pt=[{view:(se?Y("msColor"):ke).createView(),resolveTarget:se?ke.createView(bt?{format:Be}:void 0):void 0,clearValue:P?[0,0,0,0]:[Ye.r*rt,Ye.g*rt,Ye.b*rt,1],loadOp:K?"load":"clear",storeOp:se?"discard":"store"}];S&&pt.push({view:Y("sceneNormal").createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"});const hs=xt(K,se?Y("msDepth"):n);se&&!he&&!Xe&&(hs.depthStoreOp="discard");const ss=e.beginRenderPass({...Ae(e,K?"overlay":"forward"),colorAttachments:pt,depthStencilAttachment:hs});!K&&!bt&&x.drawSky(ss,"rgba16float",!0,Se);for(const Ct of T)ce(Ct)&&c(ss,Ct,bt?"legacy":"hdr",Je,Se)&&I.forwardDraws++;ss.end(),K&&(I.passCpuMs.overlay=performance.now()-Qe)}O||ne(ke,Je)},{sideEffect:he});const it=[],ct=D?this.screen.afterOpaque(G,e,o.passes,n,y,it):"opaqueColor",nt=M?"transmission":A?"taaTransparent":"transparent";if(M&&G.add("transmissionSnapshot",[ct,"opaqueDepth"],{glassColor:null,glassDepth:null},Y=>{M.encode(e,Y(ct),n)},{after:it}),O){const Y=M?["glassColor","glassDepth"]:[ct,"opaqueDepth"],ke=nt;G.add(ke,[...Y,...$e],{hdr:j?null:"rgba16float",...Xe?{sceneDepth:null}:{}},Je=>{const Qe=j?i:Je("hdr");M?M.blit(e,Qe):this.screen.copyOpaque(e,Je(ct),Qe);const pt=de.ao?Je("ao").createView():void 0,hs=Qe.createView(),ss=()=>e.beginRenderPass({...Ae(e,ke),colorAttachments:[{view:hs,loadOp:"load",storeOp:"store"}],depthStencilAttachment:xt(!0)});let Ct=ss();const Zs=z?.order;if(M&&Zs?.length)for(const[ds,ji]of Zs.entries())ds&&(Ct.end(),M.encode(e,Qe,n),I.transmissionSnapshots++,Ct=ss()),c(Ct,ji,"hdr",pt)&&I.forwardDraws++;for(const ds of V)Zs?.length&&!a[ds].material.transparent||ce(ds)&&c(Ct,ds,"hdr",pt)&&I.forwardDraws++;Ct.end(),ne(Qe,pt)},{sideEffect:he,after:it})}se&&(he||Xe)&&G.add("finalDepthResolve",[{id:"msDepth",...fn}],{sceneDepth:null},Y=>{this.depthResolve??=new Vf(this.device),this.depthResolve.draw(e,Y("msDepth"),n,"finalDepthResolve")},{sideEffect:he}),typeof b=="object"&&(A&&G.add("taaReactive",[ct,"hdr"],{reactive:"r8unorm"},Y=>this.screen.reactiveMask(e,Y(ct),Y("hdr"),Y("reactive"),o.temporalFilter==="stable")),I.antialias==="taa"&&o.taaPrefilter&&G.add("taaPrefilter",["hdr"],{filtered:"rgba16float"},Y=>this.screen.prefilter(e,Y("hdr"),Y("filtered"))),b.insert(G,e,n));const Gs=typeof b=="object"?"taaColor":"hdr";I.motionBlur>0&&(E?.insert?.(G,e),G.add("motionBlur",[Gs,"sceneDepth","motion"],{blurred:"rgba16float"},Y=>this.screen.motionBlur(e,Y(Gs),n,Y("motion"),Y("blurred"),I.motionBlur)));const Sr=I.motionBlur>0?"blurred":Gs;I.dof&&G.add("dof",[Sr,"sceneDepth"],{dof:"rgba16float"},Y=>this.screen.depthOfField(e,Y(Sr),n,Y("dof"))),!j&&!bt&&!(typeof b=="object"&&b.directOutput)&&this.screen.compose(G,e,de,i,o.passes,n,y,I.dof?"dof":Sr,k,I.autoExposure?y.exposure:void 0,P?R?"canvasAlpha":"straightAlpha":void 0,B);const Kr=j?"hdr":"output",Qt=o.optimizations.reuseTargets,es=o.maxTransientBytes-I.transmissionBytes;if(N.mode!=="sorted"){const Y=Lo(N.mode,L,C),ke=Number.isFinite(es)?G.compile(Kr,Qt):void 0;(ke?ke.slots.reduce((Qe,pt)=>Qe+(pt.half?Math.ceil(L/2)*Math.ceil(C/2):L*C)*pt.samples*uu[pt.format],ke.bufferSlots.reduce((Qe,pt)=>Qe+pt.bytes,0)):0)+Y>es?(N.fallbackReason="透明附件超出临时预算，额外需要 "+Y+" B",N.mode="sorted"):(N.layers=N.mode==="peel"?o.peelLayers:0,N.bytes=Y,N.trafficBytes=tb(N.mode,L,C,N.layers))}const dt=q?.bytes??0,ts=this.pool.bytes+(M?.reservationPeak??0)+dt;N.mode==="sorted"&&q?.release();const lt=G.execute(Kr,this.pool,L,C,Qt,es-N.bytes);if(M&&(this.snapshotAllocations=M.allocations,I.transmissionTrafficBytes=xw(L,C,I.transmissionSnapshots)),this.transientPeak=Math.max(this.transientPeak,ts,this.pool.reservationPeak+I.transmissionBytes+dt,this.pool.bytes+I.transmissionBytes+(N.bytes?q.reservationPeak:0)),I.forwardDraws&&K&&T.length&&(lt.passes.splice(lt.passes.indexOf(us)+1,0,"overlay"),lt.passCpuMs.overlay=I.passCpuMs.overlay,lt.passCpuMs[us]=Math.max(0,lt.passCpuMs[us]-I.passCpuMs.overlay)),N.mode!=="sorted"){const Y=O?nt:us,ke=I.passCpuMs[N.mode],Je=K&&!O&&lt.passes.includes("overlay")?"overlay":Y;lt.passes.splice(lt.passes.indexOf(Je)+1,0,N.mode),lt.passCpuMs[N.mode]=ke,lt.passCpuMs[Y]=Math.max(0,lt.passCpuMs[Y]-ke)}const Ut=I.autoExposure&&!y.exposure?.frozen?4:0;return{...I,...lt,effectUploadBytes:j?0:this.screen.effectUploadBytes+Ut,transientPeakBytes:this.transientPeak,transientBytes:this.pool.bytes+I.transmissionBytes+N.bytes,transientAllocations:this.pool.allocations+this.snapshotAllocations+(this.transparency?.allocations??0)}}dispose(){this.captureTransparency?.dispose(),this.transparency?.dispose(),this.pool.dispose(),this.gtao?.dispose(),this.decals?.dispose(),this.lighting?.dispose(),this.screen.dispose()}}const Do={acquire(){throw new Error("当前绘制没有可用的通道历史")}};class Bd{constructor(e,t,s=1/0){this.device=e,this.registry=t,this.maxBytes=s,this.unsubscribe=t?.onRemove(i=>{for(const n of this.streams)n.pass===i&&this.release(n)})}device;registry;maxBytes;streams=new Set;active=new Set;unsubscribe;release(e){e.retired=!0,!(this.active.has(e)||!this.streams.delete(e))&&(e.unsubscribe?.(),F(e.read),F(e.write))}reset(e,t=!1){this.resetWhere(s=>(!e||s.view===e)&&(!t||!s.target))}resetWhere(e){for(const t of this.streams)e(t)&&this.release(t)}trim(){if(this.maxBytes===1/0)return;let e=0;for(const{read:t}of this.streams)e+=t.width*t.height*16;for(const t of this.streams){if(e<=this.maxBytes)break;this.active.has(t)||(e-=t.read.width*t.read.height*16,this.release(t))}}create(e,t,s,i,n,a){const o=()=>_e(this.device,"history",{label:"history/"+e.name,size:[n,a],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),c=o();let l;try{l=o()}catch(u){throw F(c),u}const f={pass:e,view:t,target:s,region:i,read:c,write:l,valid:!1,retired:!1};return f.unsubscribe=s?.onDispose(()=>this.release(f)),this.streams.add(f),f}begin(e,t,s,i,n,a){const o=[];let c=!1;return{acquire:(l,f=!1)=>{if(c)throw Error("历史帧已结束");const u=f?Math.ceil(e/2):e,h=f?Math.ceil(t/2):t,p=f?n+"/half/"+e+"x"+t:n;let d;if(!a){for(const m of this.streams)if(!(m.pass!==l||m.view!==s||m.target!==i)){if(this.active.has(m))throw Error("同一历史视图重复写入 "+l.name);m.read.width===u&&m.read.height===h&&m.region===p?d=m:this.release(m);break}}return d??=this.create(l,s,i,p,u,h),o.push(d),this.active.add(d),d},finish:l=>{if(!c){c=!0;for(const f of o)if(this.active.delete(f),a||f.retired||this.registry&&!this.registry.has(f.pass)||!l&&!f.valid)this.release(f);else if(l){const u=f.read;f.read=f.write,f.write=u,f.valid=!0,this.streams.delete(f),this.streams.add(f)}this.trim()}}}}dispose(){this.unsubscribe?.(),this.reset()}}const xi=new WeakMap;function Ab(r){const e=new WeakMap;return xi.set(r,e),r.onDispose(()=>xi.delete(r)),e}class Ib{deviceKey={};get(e){return xi.get(e)?.get(this.deviceKey)}has(e){return this.get(e)!==void 0}delete(e){xi.get(e)?.delete(this.deviceKey)}set(e,t){(xi.get(e)??Ab(e)).set(this.deviceKey,t)}clear(){this.deviceKey={}}}function Tb(r,e,t=!1){if(r.sky)return!0;if(r.fog){if(!(r.fog instanceof fs&&r.fog.density===0))return!0;Vo(r.fog,0)}return r.debugView!=="color"||r.exposure!==1||r.backgroundIntensity!==1||e.some(({mesh:s,material:i})=>s.grouped||s.clipping||s.castShadow||s.hasDeformation||i.vertexExtension||i.displacementMap||i.constructor!==Te||i.map&&!t||i.alphaMap||i.transparent||i.alphaTest||i.side!=="front"||!i.depthTest||!i.depthWrite||!i.colorWrite||i.customRasterState)}function Lb(r){return xs.map(e=>e==="map"?r.map:r instanceof Re?r[e]:e==="emissiveMap"&&r instanceof ks?r.matcap:null)}function Ub(r,e){const t=r.matrixWorld.elements,s=e.matrixWorldInverse.elements,i=r.instanceId!==void 0?r.geometry.boundingBox:r.mesh.boundingBox??r.geometry.boundingBox;if(!i||i.isEmpty())return s[2]*t[12]+s[6]*t[13]+s[10]*t[14]+s[14];const{min:n,max:a}=i,o=(n.x+a.x)/2,c=(n.y+a.y)/2,l=(n.z+a.z)/2,f=u=>t[u]*o+t[u+4]*c+t[u+8]*l+t[u+12];return s[2]*f(0)+s[6]*f(1)+s[10]*f(2)+s[14]}const Va=bi*4;class Cb{constructor(e,t,s="uniform"){this.device=e,this.resolveTarget=t,this.jobs=new sw(e,(globalThis.navigator?.hardwareConcurrency??0)>=8?8:4);const i=GPUShaderStage.FRAGMENT,n=e.limits;this.supportsClip=n.maxStorageBuffersPerShaderStage>=6&&(n.maxStorageBuffersInVertexStage??1/0)>=5&&(n.maxStorageBuffersInFragmentStage??1/0)>=6,this.viewEntries=[{binding:0,visibility:GPUShaderStage.VERTEX|i,buffer:{type:"read-only-storage",minBindingSize:Va}},{binding:1,visibility:i,buffer:{type:"read-only-storage"}},{binding:2,visibility:i,texture:{}},{binding:4,visibility:i,buffer:{minBindingSize:64}},{binding:5,visibility:i,buffer:{minBindingSize:64}},{binding:12,visibility:i,buffer:{type:"read-only-storage"}},{binding:13,visibility:i,buffer:{type:"read-only-storage"}},{binding:14,visibility:i,buffer:{type:vr.supported(n)?"read-only-storage":"uniform",minBindingSize:vi}}],this.supportsClip&&this.viewEntries.push({binding:3,visibility:GPUShaderStage.VERTEX|i,buffer:{type:"read-only-storage",minBindingSize:128}});const a=[...yn().groups[1].entries];this.imageEntries=a;const o=[...a,{binding:20,visibility:i|GPUShaderStage.VERTEX,buffer:{}}];this.validateLayout(o,void 0,s==="grouped"&&n.maxSampledTexturesPerShaderStage>=18),this.shadows=new Pi(e,s),this.textures=new Pw(e),this.deformation=new On(e),this.batches=new Tv(e),this.clusters=new dc(e),this.probes=new bf(e),this.atmosphere=new py(e),this.uniforms=e.createBindGroupLayout({entries:this.viewEntries}),this.images=e.createBindGroupLayout({entries:a}),this.typedImages=e.createBindGroupLayout({entries:o}),this.parameters=new Aw(e,c=>{this.bindings.delete(c),this.glassBindings.delete(c),this.transmission.release(c),this.physical.release(c)}),this.envSampler=e.createSampler({addressModeU:"repeat",minFilter:"linear",magFilter:"linear",mipmapFilter:"linear"})}device;resolveTarget;queueOrder=new xv;view;get hasCustomScreen(){return!!this.view?.screen.hasCustom}get replacesScene(){return this.view?.screen.replacesScene??!1}views(){return this.view??=new Pb(this.device,this.shadows.readLayout,this.textures)}setFullscreenPass(e){return this.views().screen.update(e,this.resolveTarget)}shadows;deformation;textures;uniforms;peelUniforms;peelLayout(){return this.peelUniforms??=this.device.createBindGroupLayout({entries:[...this.viewEntries,{binding:15,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}},{binding:16,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}}]})}images;typedImages;physicalImages=new Map;transmissionImages=[];snapshot;glassBindings=new Set;softImages;lightMapImages;imageEntries;viewEntries;targetLayouts=new Map;pipelineLayouts=new Map;depthSamplers=new Map;targetViews=new WeakMap;parameters;surfaces=new hv;transmission=new cw;physical=new Sw;envSampler;pipelines=new Map;bindings=new Ib;frameBindings;clip=new zw;supportsClip;stride=Va;previous=new Uint32Array(0);plainRows=new Uint8Array(0);nextPlainRows=new Uint8Array(0);candidates=[];patches=new wh;mainIndices=[];valid=0;materialInstances;batches;primitives;clusters;probes;captureProbes;atmosphere;resetVolume(){this.atmosphere.volume.reset()}captureGrid;counters=Zc();modules=new Map;limit=256;jobs;readTransparencyRemainingPixels(){if(!this.view)throw Error("没有透明剥离附件");return this.view.readTransparencyRemainingPixels()}releaseTransientTargets(){this.view?.releaseTransparency(),this.view?.screen.releaseShutter(),this.view?.screen.releaseGrading(),this.textures.releaseColorLUT(),this.view?.pool.bytes&&this.view.pool.dispose(),this.releaseSnapshot()}releaseSnapshot(){this.snapshot?.dispose();for(const e of this.glassBindings)this.parameters.release(e)}clearPrograms(){this.jobs.clear(),this.pipelineLayouts.clear(),this.patches.clearProgram(),this.primitives?.clearPrograms(),this.atmosphere.clearPrograms(),this.modules.clear(),this.pipelines.clear(),this.shadows.dispose()}clearBatchData(e=!1){this.patches.release(),e||this.view?.releaseTransparency(),this.primitives?.release(),this.releaseSnapshot(),this.atmosphere.dispose(),this.probes.dispose(),this.materialInstances?.dispose(),this.batches.dispose(),this.clip.dispose(),F(this.objects),F(this.lamps),this.objects=this.lamps=this.frameBindings=void 0,this.lastLights=void 0,this.staging=new Float32Array(0),this.previous=new Uint32Array(0),this.plainRows=this.nextPlainRows=new Uint8Array(0),this.valid=0,e||this.clusters.reset()}objects;lamps;lastLights;extendedLamps=!1;staging=new Float32Array(0);get bytes(){return this.patches.bytes+(this.materialInstances?.bytes??0)+(this.primitives?.bytes??0)+this.atmosphere.bytes+this.parameters.bytes+(this.view?.bytes??0)+this.shadows.bufferBytes+(this.objects?.size??0)+(this.lamps?.size??0)+(this.clip.buffer?.size??0)}get count(){return this.patches.count+(this.materialInstances?.count??0)+this.atmosphere.count+this.clusters.count+(this.view?.count??0)+(this.snapshot?3:0)+this.pipelines.size+(this.primitives?.count??0)}validateLayout(e,t={20:"Params"},s=this.shadows.grouped){for(const i of[!1,!0])ac(this.device.limits,[{frequency:"view",entries:this.viewEntries,objectTable:0,names:{0:"objects",1:"lights",2:"ao",3:"cameraData",4:"cameraHeader",5:"sunLight",12:"clusters",13:"probes",14:"fog"}},{frequency:"material",entries:e,names:{...yn().groups[1].names,...t}},{frequency:"object",entries:On.entries(),names:{0:"instances",1:"palette",2:"deformData"}},{frequency:"view",entries:Pi.entries(i,s),names:i?{0:"shadowView"}:{0:"shadowAtlas",1:"compareDepth",2:"shadowViews",3:"sunShadow",4:"nearestDepth",5:"smallShadowAtlas",6:"contactAtlas"}}],$r(this.device).nextSlot+1)}createMaterialLayout(e,t){return this.validateLayout(e,t),this.device.createBindGroupLayout({entries:e})}imageLayout(e){if(e.nodeMaps.length){const i="nodes:"+e.nodeMaps.length+":"+e.wide;let n=this.targetLayouts.get(i);if(!n){const a=[...this.imageEntries];e.wide&&a.push({binding:20,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}),e.nodeMaps.forEach((o,c)=>a.push({binding:21+2*c,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:22+2*c,visibility:GPUShaderStage.FRAGMENT,sampler:{}})),n=this.createMaterialLayout(a),this.targetLayouts.set(i,n)}return n}if(e.soft){const i=Ro.groups[1];return this.softImages??=this.createMaterialLayout([...this.imageEntries,...i.entries],i.names)}if(e.transmission){const i=(e.filmGlass?Yh:e.roughGlass?xc:bc).groups[1],n=e.filmGlass?2:Number(e.roughGlass);return this.transmissionImages[n]??=this.createMaterialLayout([...this.imageEntries,...i.entries],i.names)}if(e.lightMap){const i=Eo.groups[1];return this.lightMapImages??=this.createMaterialLayout([...this.imageEntries,...i.entries],i.names)}if(e.physical){const{layout:{size:i},resources:n}=vc(!!e.fabric,!!e.film,e.diffuse!==void 0);let a=this.physicalImages.get(i);if(!a){const o=n.groups[1];a=this.createMaterialLayout([...this.imageEntries,...o.entries],o.names),this.physicalImages.set(i,a)}return a}if(!e.targets&&!e.snapshot)return e.layout||e.wide?this.typedImages:this.images;const t=(e.layout?"u":"")+e.targets+(e.snapshot?":scene":"")+(e.comparison?":compare":"");let s=this.targetLayouts.get(t);if(!s){const i=yn(e.targets,e.comparison,e.snapshot).groups[1],n=[...i.entries];e.layout&&n.push({binding:20,visibility:GPUShaderStage.FRAGMENT,buffer:{}}),s=this.createMaterialLayout(n,{...i.names,20:"Params"}),this.targetLayouts.set(t,s)}return s}async validateExtension(e,t){const s=[],i=Ef(e);if(e instanceof Ne){if(e.customRasterState&&uf(e),e.premultipliedAlpha||e.blending!=="alpha"||e.blendEquation!=="add")throw new TypeError("RawMeshMaterial requires straight alpha blending");return Bf(e),ew(this.device,this.jobs,e,i,(o,c,l,f,u,h)=>this.pipelineDescriptor(e,c,i,u,f,l,!1,h,o))}const n=new Map;this.device.pushErrorScope("validation");let a;try{for(const o of[!1,!0])this.pipeline(e,"rgba8unorm-srgb",i,!1,o,n,"legacy",s);for(const o of["hdr","prepass","gbuffer"])o==="gbuffer"&&!(e instanceof Re)||this.pipeline(e,"rgba16float",i,!1,!1,n,o,s);if(t.slot==="positionLocal")for(const[o,c]of[["pick",sd(e,!0)],["velocity",Nn(e,!0,!1)],["velocity-pose",Nn(e,!0,!0)]])s.push({pass:o,code:c,module:this.device.createShaderModule({code:c,label:t.id+"/"+o})})}finally{a=this.device.popErrorScope()}try{return await this.jobs.collect(n,a)}catch(o){throw await kc(t,s,new Error(String(o)))}}async finishWarm(e,t){const s=this.jobs.epoch,i=await this.jobs.collect(e,t);if(s!==this.jobs.epoch)throw new Error("管线预热已取消");this.publishPipelines(i,this.limit)}stencilTarget;pipeline(e,t,s,i,n=!1,a,o="legacy",c,l=!1,f=1,u=!1,h,p=!1,d=!1,m=!1,g=!1,v=!1,y=!1){const w=this.pipelines,x=n||o==="prepass",b=x?s.baseKey:o==="gbuffer"?s.surfaceKey:s.key,S=JSON.stringify([o,n,b,l,u,h,p,s.splitView,v,y]),M=s.raw?td(s.raw,s.key,t,o,n,i,f):(n&&s.solidAlpha?"opaque:":"")+JSON.stringify([S,s.physical,!!s.fabric,!!s.film,s.diffuse!==void 0,s.transmission,s.roughGlass,!!s.filmGlass,s.lightMap,s.soft,s.additive,x?null:t,f,i,e.transparent,e.side,e.depthWrite,e.depthTest,e.colorWrite]),k=yh(M+(s.additive&&g?"/coverage":""),e,d,m);if(a?.has(k))return;const E=c?void 0:w.get(k);if(E)return c||this.counters.pipelineHits++,E;if(a&&!c){const P=this.jobs.pending(k);if(P){this.counters.pipelineHits++,a.set(k,P);return}}let z=c?void 0:this.modules.get(S);if(z)this.counters.moduleHits++;else{const P=pc(Ih(Po(s,n,o,l,u,h,p,this.device.limits.maxInterStageShaderVariables,v,y),vr.supported(this.device.limits)),this.shadows.readLayout);z=this.device.createShaderModule({code:P,label:s.kind}),c?c.push({module:z,code:P,pass:n?"shadow":o}):(this.counters.moduleCreates++,this.modules.size>=this.limit&&this.modules.delete(this.modules.keys().next().value),this.modules.set(S,z))}c||this.counters.pipelineCreates++;const R=this.pipelineDescriptor(e,t,s,i,n,o,l,f,z,u,h,d,g);if(v&&(R.multisample={count:4,alphaToCoverageEnabled:!0}),m&&(R.depthStencil.depthCompare="less-equal"),a){a.set(k,this.jobs.request(k,R,!!c));return}const B=this.device.createRenderPipeline(R);return!c&&w.size>=this.limit&&(w.delete(w.keys().next().value),this.counters.pipelineEvictions++),w.set(k,B),B}publishPipelines(e,t){for(const[s,i]of e){for(this.pipelines.delete(s);this.pipelines.size>=t;)this.pipelines.delete(this.pipelines.keys().next().value);this.pipelines.set(s,i)}}pipelineLayout(e,t,s){let i=this.pipelineLayouts.get(e);i||this.pipelineLayouts.set(e,i=[]);const n=(s?2:0)+(t?1:0);return i[n]??=this.device.createPipelineLayout({bindGroupLayouts:[s?this.peelLayout():this.uniforms,e,this.deformation.layout,t?this.shadows.writeLayout:this.shadows.readLayout]})}pipelineDescriptor(e,t,s,i,n,a,o,c,l,f=!1,u,h=!1,p=!1){const d=this.device.limits,m=$r(this.device),g=m.nextSlot+2,v=d.maxBindGroupsPlusVertexBuffers<4+g||d.maxVertexBuffers<g;if(s.attributes.length&&(v||d.maxVertexAttributes<6+s.attributes.length))throw new RangeError("Node attributes exceed vertex input limits");if(o&&v)throw new RangeError("合并网格需要 4 个绑定组和 "+g+" 个顶点流，maxBindGroupsPlusVertexBuffers 上限 "+d.maxBindGroupsPlusVertexBuffers);return{layout:this.pipelineLayout(this.imageLayout(s),n,!!u&&u!=="weighted"),vertex:{module:l,entryPoint:"vertexMain",buffers:s.raw?.meshProgram.vertexID?[]:[...m.buffers,{arrayStride:48,attributes:[{shaderLocation:2,offset:0,format:"float32x4"},{shaderLocation:3,offset:16,format:"float32x4"},{shaderLocation:4,offset:32,format:"float32x4"}]},...s.attributes.length?[vv(s.attributes)]:[],...o?[{arrayStride:4,stepMode:o==="ordered"?"instance":"vertex",attributes:[{shaderLocation:5,offset:0,format:"uint32"}]}]:[]]},fragment:n&&s.solidAlpha?void 0:{module:l,entryPoint:"fragmentMain",targets:n||a==="prepass"?[]:a==="gbuffer"?ar.map(y=>({format:y})):u==="weighted"?[{format:t,blend:{color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}}},{format:"r16float",blend:{color:{srcFactor:"zero",dstFactor:"one-minus-src"},alpha:{}}}]:u?[{format:t}]:[{format:t,writeMask:e.colorWrite?e.colorWriteMask:0,blend:e.transparent?{color:{operation:e.blendEquation,srcFactor:s.premultiply?"one":"src-alpha",dstFactor:s.additive?"one":"one-minus-src-alpha"},alpha:s.additive&&!p?{srcFactor:"zero",dstFactor:"one"}:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}:void 0},...f?[{format:t,writeMask:e.colorWrite?GPUColorWrite.ALL:0}]:[]]},primitive:{topology:s.raw?.meshProgram.primitiveTopology??"triangle-list",frontFace:i?"cw":"ccw",cullMode:e.side==="double"?"none":e.side==="front"?"back":"front"},multisample:{count:c},depthStencil:Mv(e,n,u?u!=="weighted":n||e.depthWrite,h)}}bindTextures(e,t,s,i,n,a,o,c,l){const f=[],{alphaMap:u,alphaMapChannel:h}=e.material;[...Lb(e.material),u].forEach((x,b)=>{if(x&&!(b===4&&e.material instanceof ks)&&(x.channel!==0&&x.channel!==1||!e.geometry.getAttribute(x.channel?"uv1":"uv")))throw new Error("贴图缺少可用 UV 集 "+x.channel);if(x){const k=b===xs.length;zi(b===4&&e.material instanceof ks?null:e.material,x,s,k?Ky:bn+b*Yy,k?"alphaMap":xs[b],k?"rgba".indexOf(h):0)}if(b===xs.length){f.push({binding:18,resource:this.textures.coverageMap(e.material,"alphaMap")},{binding:19,resource:this.textures.sampler(x)});return}b===0&&x?.semantic==="color"&&!x.source.blocks&&(e.material.transparent||e.material.alphaTest>0)&&(s[67]=1);const M=b?this.textures.get(x,!1,xs[b]):this.textures.coverageMap(e.material,"map");f.push({binding:b*2,resource:M},{binding:b*2+1,resource:this.textures.sampler(x)})});const d=e.material.displacementMap;if(d&&(!e.geometry.getAttribute("normal")||!e.geometry.getAttribute(d.channel?"uv1":"uv")))throw new Error("位移贴图需要法线和有效 UV 集");if(xy(e.material,s,Kh),f.push({binding:16,resource:this.textures.get(d,!1,"displacementMap")},{binding:17,resource:this.textures.sampler(d)}),f.push({binding:12,resource:this.textures.get(t.environment,!0)},{binding:13,resource:this.textures.lookup},{binding:14,resource:this.envSampler},{binding:15,resource:this.textures.sampler()}),i.nodeMaps.forEach((x,b)=>f.push({binding:21+2*b,resource:this.textures.get(x)},{binding:22+2*b,resource:this.textures.sampler(x)})),i.wide){const x=new Float32Array(64);i.names.forEach((b,S)=>x[S]=i.uniforms[b].value),ia(e.material,x,32),f.push({binding:20,resource:this.parameters.upload(e.material,new Uint8Array(x.buffer))})}else e.material instanceof is||e.material instanceof St||this.parameters.release(e.material);const m=e.material instanceof is&&this.parameters.get(e.material);if(m&&f.push({binding:20,resource:m}),e.material instanceof Re&&e.material.lightMap){const x=e.material.lightMap,b=e.geometry.getAttribute(x.channel?"uv1":"uv");if(x.channel!==0&&x.channel!==1||!b||b.itemSize<2)throw new Error("lightMap 缺少可用 UV 集 "+x.channel);const S=this.textures.get(x,!1,"lightMap");zi(l===void 0?e.material:null,x,s,fr,"lightMap",S===o?0:e.material.lightMapIntensity);const M=Eo.slots;f.push({binding:M.lightMap.binding,resource:S},{binding:M.lightSampler.binding,resource:this.textures.sampler(x,l)})}if(e.material instanceof St&&(i.transmission?(this.transmission.bind(e.material,e.geometry,t,this.snapshot,this.textures,this.parameters,f,i.filmGlass),this.glassBindings.add(e.material)):i.physical?this.physical.bind(e.material,e.geometry,this.textures,this.parameters,f,i.fabric,i.film,i.diffuse):this.parameters.release(e.material)),e.material instanceof is){i.snapshot&&f.push({binding:24,resource:this.snapshot.color},{binding:25,resource:this.snapshot.depth});const{videoInput:x,depthCompare:b}=e.material;if(x&&f.push({binding:21,resource:this.textures.getVideo(x)}),b){let S=this.depthSamplers.get(b);S||(S=this.device.createSampler({compare:b}),this.depthSamplers.set(b,S)),f.push({binding:23,resource:S})}e.material.dataInputs.forEach((S,M)=>{f.push({binding:21+M,resource:this.textures.getLayerData(S)})}),e.material.targetInputs.forEach((S,M)=>{const k=this.resolveTarget(S);if(k===n||k===a||k===c)throw new Error("网格不能同时读写同一离屏目标 target"+M);let E=this.targetViews.get(k);E||(E=k.createView({format:S.format==="rgba8unorm"?"rgba8unorm-srgb":S.format}),this.targetViews.set(k,E)),f.push({binding:21+M,resource:E})})}i.soft&&f.push({binding:Ro.slots.sceneDepth.binding,resource:this.snapshot.depth});const g=this.bindings.get(e.material),v=this.imageLayout(i);if(g&&g.layout===v&&g.entries.length===f.length&&g.entries.every((x,b)=>x.binding===f[b].binding&&x.resource===f[b].resource))return this.counters.bindingHits++,g;this.counters.bindingCreates++;const y=this.device.createBindGroup({layout:v,entries:f}),w={entries:f,group:y,layout:v};return this.bindings.set(e.material,w),w}planInstances(e,t,s,i=!1,n=!1){if(s.specularOverrides&&e.some(o=>s.specularOverrides.has(o.material))||n&&e.some(o=>o.material instanceof ls)||!Zw(e,t,s,i))return!1;if((this.materialInstances??=new Jw(this.device)).remaining(t,s.maxTransientBytes,n)>=0)return!0;for(const o of t)o.report.reason="limits";return!1}draw(e,t,s,i,n,a,o,c,l,f=!1,u=n,h=Do,p,d,m,g,v=!1,y=!1,w=!1,x,b){Wd(this,t,a.width,a.height);const S=c.alpha&&!e.background&&!e.sky;if(S&&(c.path!=="forward"||!["none","msaa4","fxaa"].includes(c.antialias)||c.transparency!=="sorted"||c.post.transparentBlend==="srgb"||c.passes.size||this.view?.screen.hasCustom||c.ssr!=="off"||c.gtao!=="off"||c.motionBlur||c.dof||c.exposureWeight!==null||e.debugView!=="color"||s.some(({material:U})=>yt(U)||U instanceof Ne||U.transparent&&U.blendEquation!=="add")))throw new TypeError("Transparent canvas requires forward rendering, sorted alpha, none/MSAA4/FXAA and built-in post effects");if(!g&&!f&&this.materialInstances?.dispose(),d){if(s.some(U=>U.primitive))throw new Error("原生图元暂不支持 MRT 法线输出");if(c.path==="deferred"||c.antialias==="msaa4"||c.antialias==="taa"||c.antialias==="ssaa"||e.sky)throw new Error("MRT 只支持无天空的单采样前向渲染");if(s.some(({material:U,culled:ge})=>!ge&&(U.transparent||U instanceof Ne)))throw new Error("MRT 不支持透明材质或 RawMeshMaterial")}const M=performance.now(),k=this.counters=Zc();this.parameters.uploaded=0,this.limit=c.maxPipelines;const E=n.format==="rgba16float",z=!E&&this.view?.screen.replacesScene;if(z){if(a.usage&GPUTextureUsage.COPY_SRC)throw new Error("独立全屏通道无法写入持久深度");s=[],i=[]}const R=E?n.format:n.format+"-srgb",B=this.device,P=c.optimizations.specializeForward?ly(e,i):void 0,L={direct:!0},C=this.supportsClip&&P&&!g?kw(s,L):void 0,j=!!C&&L.direct,I=!C&&s.some(U=>!!U.mesh.clipping);if(I){if(!this.supportsClip||g)throw new Error("Mesh clipping requires direct WebGPU draws and view storage");if(s.some(U=>U.mesh.clipping&&(U.primitive||U.billboard||U.material instanceof Ne)))throw new TypeError("Clipping requires managed triangle meshes")}const G=!!C,$=C==="standard"&&xo(P)&&s.every(({mesh:U,material:ge})=>!U.hasDeformation&&!ge.displacementMap),_=G?16:0,K=(bi-_)*4,re=Math.max(Va,K*s.length),X=hp(i,Math.min(B.limits.maxBufferSize,B.limits.maxStorageBufferBindingSize));if(re>Math.min(B.limits.maxBufferSize,B.limits.maxStorageBufferBindingSize,4294967295)||X.byteLength>B.limits.maxStorageBufferBindingSize)throw new RangeError("场景或灯表超出设备限制");(!this.objects||this.objects.size<re||this.objects.size>Math.max(re*4,65536))&&(this.frameBindings=void 0,this.clip.dispose(),F(this.objects),this.objects=le(B,"objects",{label:"Forward object records",size:re,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.staging=new Float32Array(re/4+16),this.previous=new Uint32Array(re/4),this.valid=0);const J=X.length>Math.max(1,i.length)*16;(!this.lamps||this.lamps.size<X.byteLength||this.lamps.size>Math.max(X.byteLength*4,65536)||this.extendedLamps&&!J&&this.lamps.size>X.byteLength)&&(this.frameBindings=void 0,F(this.lamps),this.lastLights=void 0,this.lamps=le(B,"lamps",{size:X.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})),this.extendedLamps=J,this.textures.environmentLighting=c.environmentLighting,this.textures.uploaded=0,this.textures.beginFrame(!f);const Q=f&&(c.lightCulling==="clustered"||this.clusters.stats.mode==="clustered"),ue=Q?this.captureGrid??=this.clusters.createView():this.clusters;this.stride!==K&&(this.valid=0,this.stride=K),(G||I)&&this.clip.prepare(B,s.length,I)&&(this.frameBindings=void 0),!G&&!I&&this.clip.buffer&&(this.clip.dispose(),this.frameBindings=void 0),ue.prepare(t,a.width,a.height,i.length,c.lightCulling,c.maxLightsPerCluster,P==="points"?X:void 0)&&!Q&&(this.frameBindings=void 0),this.atmosphere.volume.buffer&&(this.frameBindings=void 0),this.atmosphere.prepare(z||Gn(e)?null:e,t,n,X,i.length,x,f,i.some(U=>U.castShadow)),this.atmosphere.volume.buffer&&(this.frameBindings=void 0);const A=f&&this.probes.hasReflections&&!e.reflectionProbes.length,D=A?this.captureProbes??=new bf(B):this.probes,O=D.buffer,T=D.prepare(z?null:e.lightProbeGrid,z?[]:e.reflectionProbes,c.environmentLighting);D.hasReflections&&this.textures.ensureLookup(),!A&&O!==T&&(this.frameBindings=void 0),k.probeUploadBytes=D.uploaded;const V=this.textures.get(null),N=(U,ge)=>B.createBindGroup({layout:ge?this.peelLayout():this.uniforms,entries:[...ge?[{binding:15,resource:a.createView()},{binding:16,resource:ge}]:[],{binding:0,resource:{buffer:this.objects}},{binding:1,resource:{buffer:this.lamps}},{binding:2,resource:U},...this.supportsClip?[{binding:3,resource:{buffer:this.clip.buffer??this.objects}}]:[],{binding:4,resource:{buffer:this.clip.buffer??this.lamps,size:64}},{binding:5,resource:{buffer:this.lamps,size:64}},{binding:12,resource:{buffer:ue.buffer}},{binding:13,resource:{buffer:T}},{binding:14,resource:{buffer:this.atmosphere.fog}}]}),q=Q||A?N(V):this.frameBindings??=N(V);let ee,ne,ce;const ie=new Me().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),se=t.matrixWorld.elements,he=new Me;this.deformation.beginFrame(c.reusePoses);let Se=!1,de=0,ze=!0;const Z=j?s:s.filter(U=>{if(U.material.transparent&&(U.sortDepth=Ub(U,t),Number.isFinite(U.sortDepth)||(ze=!1)),U.primitive)return!U.culled;if((U.determinant??=U.matrixWorld.determinant())===0)return!1;if(G&&U.material.transparent&&(U.transparentSlot=de++),!yt(U.material))return!0;if(U.culled)return!1;if(_r(U.material))ow(U.material);else if(U.material.transparent||!U.material.depthTest||!U.material.depthWrite||!U.material.colorWrite||U.material instanceof Ne)throw new Error("opaqueSnapshot 需要普通不透明 ShaderMaterial 和深度测试、深度写入、颜色写入");if(d)throw new Error("透射暂不支持 MRT 法线输出");if(U.mesh.castShadow)throw new Error("透射暂不支持投射阴影，请关闭 castShadow");return Se=!0,!0});j||this.queueOrder.sort(Z,Se,ze);const pe=!G&&Z.some(U=>!U.culled&&U.material instanceof ls&&U.material.softDistance>0),Ue=pe?c.antialias==="msaa4"?"软边仅支持单采样":d?"软边不支持 MRT 法线输出":Io(a.width,a.height)+a.width*a.height*8>c.maxTransientBytes?"软边快照超出临时附件预算":"":"",Xe=Se&&c.transmissionLayers>1?vw(Z,t,c.transmissionLayers,pe&&!Ue):void 0,Ye=Se||pe&&!Ue;if(Ye){const U=Io(a.width,a.height);if(U>c.maxTransientBytes)throw new RangeError("透射快照超出临时附件预算 "+U+" B");this.snapshot??=new Mw(B),this.snapshot.prepare(a.width,a.height)}else this.releaseSnapshot();const rt=w||E||Ye||c.baseHDR||c.transparency!=="sorted"&&c.maxTransientBytes>=a.width*a.height*8,Be=!j&&Z.some(U=>!!U.material.stencil);if(Be&&(rt||e.sky||g||a.usage&GPUTextureUsage.COPY_SRC||Z.some(U=>U.primitive)))throw new Error("Stencil requires single-sample direct forward meshes without HDR, sky or persistent depth");if(!Be&&this.stencilTarget&&(F(this.stencilTarget),this.stencilTarget=void 0),Be&&a.width*a.height*4>c.maxTransientBytes)throw new RangeError("Stencil exceeds transient budget");const bt=new Map;let xt,Lt,$e;const Mt=performance.now(),zt=!G&&Z.some(U=>U.primitive);zt?(this.primitives??=new Uv(B),this.primitives.prepare(Z,t,a.width,a.height,rt?1:e.exposure,c.analyticLines&&c.antialias!=="msaa4"&&!S&&e.debugView==="color")):this.primitives?.release();let us,Fe,it,ct;const nt=new Float32Array([se[12],se[13],se[14],+(t instanceof cs),e.environment?e.environmentIntensity:0,e.environmentRotation,e.exposure,0,0,i.length,Dh.indexOf(e.debugView),0,1,1,0,1,se[8],se[9],se[10],0]),Gs=I&&c.optimizations.cacheDrawState&&!zt&&Z.every(({mesh:U,material:ge})=>!U.directLightMap&&!ge.customRasterState&&(ge.constructor===Te||ge.constructor===Re)),Sr=Gs&&this.clip.beginSectionView(Z.length,ie),Kr=Gs&&!Sr,Qt=(G||Gs)&&c.optimizations.cacheDrawState,es=new Uint32Array(this.staging.buffer);this.candidates.length=0,G&&this.clip.setCamera(nt,ie),Qt&&this.nextPlainRows.length<Z.length&&(this.nextPlainRows=new Uint8Array(Z.length));let dt;const ts=this.valid;let lt=G&&Qt&&ts===Z.length&&ts>=1024;this.valid=0;const Ut=Z.map((U,ge)=>{if(I&&this.clip.setSection(ge,U.mesh.clipping,U.matrixWorld),U.primitive)return;if(dt&&!e.deferredDecals.length&&!U.group&&ge<ts&&this.plainRows[ge]&&U.material===dt.item.material&&U.geometry===dt.item.geometry&&U.mesh.receiveShadow===dt.item.mesh.receiveShadow&&!U.instanceColor&&!U.billboard&&!U.mesh.hasDeformation){const Ee=ge*(bi-_);let Pe=this.plainRows[ge]===2&&this.nextPlainRows[ge-1]===2?80:44;if(Kr)for(;Pe<80&&(Pe===60&&(Pe=68),Pe===76&&(Pe=79),es[dt.offset+Pe]===this.previous[Ee+Pe]);)Pe++;else for(;Pe<80&&es[dt.offset+Pe]===this.previous[Ee+Pe-_];)Pe++;const Oe=Pe===80?this.clip.reusePlain(ge,U.matrixWorld,this.staging,Ee+16):"miss";if(Oe!=="miss"){G?(Oe==="moved"&&this.candidates.push(ge),this.clip.project(ge,ie,U.matrixWorld,he,Oe==="same")&&k.projectionReuses++):Sr&&Oe==="same"?k.projectionReuses++:(this.staging.set(he.multiplyMatrices(ie,U.matrixWorld).elements,Ee),Kr&&(es.copyWithin(Ee+60,dt.offset+60,dt.offset+68),es.copyWithin(Ee+76,dt.offset+76,dt.offset+79)),this.candidates.push(ge)),this.nextPlainRows[ge]=2,k.builtinMaterialReuses++,k.bindingHits++,k.normalMatrixReuses++;const tr=this.deformation.get(U.mesh);return tr===dt.row.pose?(k.reusedDrawRows++,dt.row):{...dt.row,pose:tr,slot:ge}}}const Ke=U.mesh.directLightMap,ye=Ke&&!(Ke.indirectOnly&&e.lightProbeGrid&&!e.lightProbeGrid.preferBaked)?(us??=new Ew(i,X,this.textures)).resolve(U,Ke):void 0;ye&&(Z[ge]=U={...U,material:ye.material,geometry:ye.placement?.geometry??U.geometry});const{material:W,matrixWorld:et,geometry:Ge}=U,Ve=W instanceof Ne&&W.meshProgram.vertexID?tw(U,W):void 0;if(W instanceof Ne){bt.has(W)||Bf(W);for(const Pe of W.meshProgram.attributes)if(!Ge.getAttribute(Pe))throw new Error(W.meshProgram.id+" 缺少网格属性 "+Pe);const Ee=W.meshProgram.primitiveTopology;if(Ee){const Pe=Ge.index?.count??Ge.getAttribute("position")?.count??0;if((Ee==="line-strip"||Ee==="point-list")&&Ge.index||Ge.groups.length||U.group||Ge.drawRange.start!==0||Ge.drawRange.count!==1/0||Pe<(Ee==="point-list"?1:2)||Ee==="line-list"&&Pe%2!==0||U.mesh.castShadow||U.mesh.receiveShadow||U.mesh instanceof Le||U.instanceId!==void 0||W.transparent||W.map||W.alphaMap||W.alphaTest||W.opaqueSnapshot||Ee==="point-list"&&g||U.mesh.directLightMap)throw new TypeError(W.meshProgram.id+" 原生点/线需要完整不透明顶点或配对线段索引，无分组、实例、贴图或阴影")}if(U.mesh.hasDeformation||W.vertexExtension||W.displacementMap||W.targetInputs.length||W.dataInputs.length||W.videoInput)throw new Error(W.meshProgram.id+" 暂不支持托管变形、额外顶点扩展或离屏输入")}if(W.customRasterState&&uf(W),W instanceof Ne&&(W.premultipliedAlpha||W.blending!=="alpha"||W.blendEquation!=="add"))throw new TypeError("RawMeshMaterial requires straight alpha blending");const Ce=W instanceof Re?W:null;if(!Ge.getAttribute("uv")){if(Ce?.extension?.inputs.includes("uv0"))throw new Error(Ce.extension.id+" 表面扩展缺少 uv0");if(W.vertexExtension?.inputs.includes("uv0"))throw new Error(W.vertexExtension.id+" 顶点扩展缺少 uv0");if(W instanceof is&&W.inputs.includes("uv0"))throw new Error("ShaderMaterial 缺少 uv0")}const st=(U.determinant??et.determinant())<0,Et=G&&W.transparent?Z.length-de+U.transparentSlot:ge,ft=Et*this.stride/4,be=this.staging.subarray(ft,ft+bi),Js=this.clip.writeTransform(be,Et,et,G,c.optimizations.cacheDrawState);if(Js&&k.normalMatrixReuses++,G?this.clip.project(Et,ie,et,he,Js)&&k.projectionReuses++:be.set(he.multiplyMatrices(ie,et).elements),W instanceof is?(be.set([W.color.r,W.color.g,W.color.b,W.opacity],cr),be.set([1,0,W.alphaTest,1],56)):this.surfaces.write(W,Ce,be,k),U.instanceColor&&(be[cr]*=U.instanceColor.r,be[cr+1]*=U.instanceColor.g,be[cr+2]*=U.instanceColor.b),G||be.set(nt,60),be[68]=Number(W.vertexColors),be[71]=Number(W.transparent),Ce&&(be[72]=Ce.normalScale.x,be[73]=Ce.normalScale.y,be[74]=+!!Ce.normalMap),be[75]=st?-1:1,be[79]=Number(U.mesh.receiveShadow),c.path==="deferred"&&e.deferredDecals.length){if(e.deferredDecals.length>8)throw new RangeError("At most eight deferred decals per view");let Ee=0;for(const[Pe,Oe]of e.deferredDecals.entries())(!Oe.receiver||Oe.receiver===U.mesh)&&U.mesh.layers.mask&(Oe.layersMask??4294967295)&&(Ee|=1<<Pe);be[79]+=Ee/512}if(W instanceof Mr)be.set([...W.referencePosition.toArray(),W.nearDistance,1/(W.farDistance-W.nearDistance)],fr);else if(Fo(W)){const Ee=W.lightMap?44:Xy;be[Ee]=W.clearcoat,be[Ee+1]=W.clearcoatRoughness}const ut=W.transparent&&!U.mesh.receiveShadow&&xo(P),Os=ut?$e??=new Map:bt,ei=W.constructor===Re,gs=(G||Gs)&&Ce&&ei&&!Ce.extension&&!W.vertexExtension&&!W.vertexColors&&!W.alphaTest&&!W.map&&!W.alphaMap&&!Ce.normalMap&&!Ce.roughnessMap&&!Ce.metalnessMap&&!Ce.emissiveMap&&!Ce.aoMap&&!Ce.lightMap&&!W.displacementMap&&Number.isFinite(W.displacementScale)&&Number.isFinite(W.displacementBias),jt=gs?ut?Lt:xt:Os.get(W),gt=jt?.mod??Ef(W,pe&&!Ue,ut?"sun":P,G,$,I);if(U.billboard){const{opacity:Ee,u:Pe,v:Oe,du:tr,dv:sr}=U.billboard;if(be[cr+3]*=Ee,be.set([Pe,Oe,tr,sr],80),gt.soft){const Bt=t.projectionMatrix.elements;be[44]=W.softDistance,be.set([Bt[10],Bt[14],Bt[11],Bt[15]],84)}}gt.simple&&kv(W,be),gt.varyings.length&&(be[47]=U.instanceId??0),gt.wide||gt.names.forEach((Ee,Pe)=>{be[80+Pe]=gt.uniforms[Ee].value});const ti=!!gt.raw?.meshProgram.primitiveTopology;!Ve&&(Fe!==Ge||!it||!ti&&!it.trianglesValidated)&&(it=o.get(Ge,ti),ct=o.surface(Ge,it),Fe=Ge);const Ze=Ve?void 0:it,si=Ve?void 0:ct,{start:Qs,count:mt}=Ve??U.group??Ge.drawRange,Fs=Ze?Math.min(mt,Ze.count-Qs):mt;let ms;if(jt&&(gs||jt.geometry===Ge))ms=jt.binding,gs?this.bindings.get(W)!==ms&&this.bindings.set(W,ms):(be[67]=jt.packed[67],be.set(jt.packed.subarray(bn),bn)),k.bindingHits++;else{ms=this.bindTextures(U,e,be,gt,u,a,V,d,ye?.maxMipLevel);const Ee={mod:gt,geometry:Ge,packed:be,binding:ms};gs?ut?Lt=Ee:xt=Ee:Os.set(W,Ee)}if(ye&&be[fr+7]&&(be[46]=ye.blend!==void 0?-1-ye.blend:ye.mask===0&&e.lightProbeGrid?.preferBaked?-3:ye.mask,ye.placement||ye.blend!==void 0)){const[Ee,Pe,Oe,tr]=ye.placement?.scaleOffset??[1,1,0,0],sr=ye.material.lightMap.image,Bt=ye.blend===void 0?1:2*sr.width/sr.height;be.set([Ee,0,Oe,1,0,Pe*Bt,tr*Bt+(1-Bt)*.5],fr)}if(Qt){const Ee=gs||W.constructor===Te&&!W.map&&!W.alphaMap&&!W.displacementMap&&!W.vertexExtension;if(this.nextPlainRows[Et]=Number(Ee),Et<ts){let Pe=!Ee||!this.plainRows[Et];for(let Oe=_;!Pe&&Oe<80;Oe++)Pe=es[ft+Oe]!==this.previous[ft+Oe-_];if(Pe&&(this.candidates.push(Et),lt)){lt=!!Ee&&!!this.plainRows[Et];for(let Oe=16;lt&&Oe<80;Oe++)Oe===28&&(Oe=31),lt=es[ft+Oe]===this.previous[ft+Oe-16]}}}const{group:_i,entries:Er}=ms,Rt=this.deformation.get(U.mesh),er=Ze&&gt.attributes.length?o.custom(Ge,Ze,gt.attributes):void 0,Nt=Ze&&U.group&&(c.batching==="auto"||c.batching==="static")&&!U.culled&&Fs>=3&&!W.transparent&&!W.alphaTest&&!W.customRasterState&&!W.vertexExtension&&!er&&!U.mesh.hasDeformation&&B.limits.maxBindGroupsPlusVertexBuffers>=7&&(W.constructor===Te||ei&&!Ce?.extension)&&(c.batching==="static"||Fs*4<64*1024)?this.batches.groupSpan(Ze,U.group.groupIndex,Qs,Fs):void 0,Rr={data:Ze,surface:si,custom:er,start:Qs,length:Fs,textures:_i,entries:Er,pose:Rt,mod:gt,mirror:st,slot:Et,span:Nt,specularAA:c.specularOverrides?.get(W)??c.specularAA,separate:!!Ve||ti||!!er||!!U.group&&!Nt||W.customRasterState||!!Xe?.order.length&&gt.transmission};return dt=Qt&&!U.group&&this.nextPlainRows[Et]&&!W.transparent&&!U.instanceColor&&!U.billboard&&!U.mesh.hasDeformation&&!Rr.separate?{item:U,row:Rr,offset:ft}:void 0,Rr});k.objectPackMs=performance.now()-Mt,k.materialCpuMs=Mt-M;let Y,ke,Je,Qe,pt,hs,ss,Ct,Zs,ds,ji,ca=-1,Tc,Lc,Uc=0,Cc=!1,Dc=!1,Gc=!1,Ni=0,kr=0,Oc=!1;const ps=Kt.get(B),$t=B.createCommandEncoder();c.gpuTiming&&!f&&l.begin($t);const Dt=g?this.materialInstances.encode($t,a,t,Z,g,Ut,this.deformation.layout,this.staging,this.stride/4,c.maxTransientBytes,v?ie:void 0):void 0;let Vi,Fc=!1;const jc=(U,ge,Ke,ye,W="legacy",et,Ge=1,Ve,Ce)=>{const{first:st,count:Et,merged:ft,ordered:be}=ge,Js=be?"ordered":!!ft,{data:ut,surface:Os,custom:ei,start:gs,length:jt,textures:gt,pose:ti,mod:Ze,mirror:si}=Ut[st],Qs=Z[st].material.transparent?Ut[st].slot:st,mt=Dt?.draws[st],Fs=mt?.group??ti,ms=mt?.count??Et,_i=Ze.raw?.meshProgram.primitiveTopology;if(jt<(_i==="point-list"?1:_i?2:3))return!1;const Er=!!d&&W==="hdr";W==="hdr"&&!Er&&!et&&!Ve&&e.debugView==="color"&&Ze.mapMask!==void 0&&(W="linear");const Rt=Z[st].material,er=Ut[ca],Nt=Z[ca]?.material,Rr=ye===void 0&&W!=="prepass"&&!Ze.raw,Ee=Rr&&Ze.kind==="standard"&&e.debugView==="color"&&(Ut[st]?.specularAA??!1),Pe=Rr&&Ge===4&&c.alphaToCoverage&&!S&&!Rt.transparent&&!Er&&!Ve&&Rt.alphaTest>0,Oe=ge===Vi,sr=c.optimizations.cacheDrawState&&Y===U&&ke&&Ze.kind==="standard"&&er?.mod.key===Ze.key&&er.specularAA===Ut[st]?.specularAA&&er.mirror===si&&Tc===W&&Lc===Ve&&Uc===Ge&&Cc===(ye!==void 0)&&Dc===Js&&Gc===!!mt&&(Nt===Rt||Nt.alphaTest>0==Rt.alphaTest>0&&Nt.rasterKey===Rt.rasterKey&&Nt.blending===Rt.blending&&Nt.blendEquation===Rt.blendEquation&&Nt.side===Rt.side&&Nt.transparent===Rt.transparent&&Nt.depthWrite===Rt.depthWrite&&Nt.depthTest===Rt.depthTest&&Nt.colorWrite===Rt.colorWrite)&&Fc===Oe,Bt=sr?ke:this.pipeline(Rt,W==="acesDisplay"||W==="srgbDisplay"?n.format:W==="legacy"||W==="aces"?R:"rgba16float",Ze,si,ye!==void 0,b,W,void 0,Js,Ge,Er,Ve,mt&&v?"projected":!!mt,Be&&ye===void 0,Oe,S,Pe,Ee);if(!Bt)return ye!==void 0&&(Oc=!0),!0;if(b&&ye===void 0)return!0;if(sr&&k.pipelineHits++,Fc=Oe,ca=st,Tc=W,Lc=Ve,Uc=Ge,Cc=ye!==void 0,Dc=Js,Gc=!!mt,Be&&ye===void 0&&U.setStencilReference(Z[st].material.stencil?.ref??0),ps){const Pt=ye!==void 0,rr=Pt?"shadow":W==="prepass"?"depth":W==="gbuffer"?"gbuffer":Ze.transmission||Ze.snapshot?"transmission":(Se||Ve)&&Z[st].material.transparent?"transparent":(W==="hdr"||W==="linear")&&ps.deferred?"overlay":"forward";if(!ps.filter||ps.filter===rr){const Br=ra(Bt),vs=Z[st].material,Hi=this.parameters.bufferFor(vs);ps.shaders&&(ps.shaders[Br]??=Po(Ze,Pt,W,Js,Er,Ve,!!mt,this.device.limits.maxInterStageShaderVariables,Pe,Ee));const ri=Z.slice(st,st+Et);ps.draws.push({anisotropyBasis:!Pt&&W!=="prepass"&&vs instanceof St&&vs.anisotropy?Z[st].geometry.getAttribute("tangent")?"tangent":Z[st].geometry.getAttribute("uv")?"uv0":"disabled":void 0,forwardReason:rr==="overlay"&&Ze.lightMap?"lightMap":void 0,pass:rr,shadowLayerOffset:ye,pipeline:Br,shader:Ze.kind,objects:ri.map(Rs=>Rs.id),instanceIds:ri.some(Rs=>Rs.instanceId!==void 0)?ri.map(Rs=>Rs.instanceId??null):void 0,materials:ri.map(Rs=>Rs.material.id),geometries:ri.map(Rs=>Rs.geometry.id),buffers:ft?Bi(ft.buffer,this.objects,Hi,this.clip.buffer):Bi(ut?.vertices,Os,ut?.indices,this.objects,Hi,mt?.source,mt?.ids,mt?.commands,this.clip.buffer,be?.buffer),first:ft?0:gs,count:ft?.indices??jt,indexed:!!(ft||ut?.indices),instances:ft?1:ms,depthTest:Pt||vs.depthTest,depthWrite:Ve?Ve!=="weighted":Pt||vs.depthWrite,transparencyOutput:Ve,transparent:!Pt&&W!=="prepass"&&vs.transparent,mirrored:si,side:vs.side})}}const js=!c.optimizations.cacheDrawState||Y!==U;(js||ke!==Bt)&&(U.setPipeline(Bt),this.jobs.bound(Bt),Ni++),Ce&&ce!==Ce&&(ne=N(et??V,Ce),ce=Ce);const ga=Ce?ne:et?ee??=N(et):q;(js||ss!==ga)&&(U.setBindGroup(0,ga),ss=ga,kr++),(js||Je!==gt)&&(U.setBindGroup(1,gt),kr++),(js||Qe!==Fs)&&(U.setBindGroup(2,Fs),kr++),(js||pt!==Ke||hs!==ye)&&(U.setBindGroup(3,Ke,ye===void 0?[]:[ye]),pt=Ke,hs=ye,kr++),Y=U,ke=Bt,Je=gt,Qe=Fs;const Gd=Ze.raw?.meshProgram.primitiveTopology?0:Math.floor((ft?.indices??jt*ms)/3);if(k.submittedTriangles+=Gd,ft){Ct=Zs=ds=void 0;const{buffer:Pt,surfaceOffset:rr,slotOffset:Br,indexOffset:vs,indices:Hi}=ft;o.layout.bind(U,Pt,rr),U.setVertexBuffer(o.layout.nextSlot,Pt,rr,Br-rr),U.setVertexBuffer(o.layout.nextSlot+1,Pt,Br,vs-Br),U.setIndexBuffer(Pt,"uint32",vs),U.drawIndexed(Hi,1,0,0,st)}else if(Ze.raw?.meshProgram.vertexID)U.draw(jt,1,gs,Qs);else{if(!ut||!Os)throw new Error("Missing vertex buffers");if(ei&&U.setVertexBuffer(o.layout.nextSlot+1,ei),be&&U.setVertexBuffer(o.layout.nextSlot+1,be.buffer,be.offset,Et*4),(js||Ct!==ut.vertices)&&o.layout.bind(U,ut.vertices),(js||Zs!==Os)&&U.setVertexBuffer(o.layout.nextSlot,Os),Ct=ut.vertices,Zs=Os,ut.index&&ut.indices){const Pt=ut.index.array instanceof Uint16Array?"uint16":"uint32";(js||ds!==ut.indices||ji!==Pt)&&U.setIndexBuffer(ut.indices,Pt),ds=ut.indices,ji=Pt,mt&&ye===void 0?U.drawIndexedIndirect(mt.commands,mt.commandOffset):U.drawIndexed(jt,ms,gs,0,mt||be?0:Qs)}else ds=void 0,U.draw(jt,Et,gs,be?0:Qs)}return!0},Cd=performance.now();this.batches.begin();const rs=this.mainIndices;if(j){rs.length&&rs[rs.length-1]!==rs.length-1&&(rs.length=0);for(let U=rs.length;U<Z.length;U++)rs.push(U);rs.length=Z.length}else{rs.length=0;for(let U=0;U<Z.length;U++)Z[U].culled||rs.push(U)}const Ft=this.batches.plan(Z,Ut,rs,Dt?"none":c.batching,$t,c.maxBatchBytes,c.transparency==="sorted"?de:0);let Zr=0;if($&&c.canFuseACES&&!d&&e.debugView==="color"&&Ft.length>1&&Ft[0].count===1&&!Z[Ft[1].first].material.transparent){const U=Z[Ft[0].first];if(U.mesh.receiveShadow&&U.material.side!=="double"&&!U.group&&this.clip.largeReceiver(Ft[0].first,U.geometry)){const ge=Z.length-de;let Ke=!0;for(let ye=0;ye<ge;ye++){const W=Z[ye].material;if(!W.depthTest||!W.depthWrite||!W.colorWrite||!Ut[ye]?.mod.solidAlpha){Ke=!1;break}}if(Ke)for(Vi=Ft[0];Zr+1<Ft.length&&Ft[Zr+1].first<ge;)Zr++}}const Nc=new Map;for(let U=0;U<Ft.length;U++){const ge=U<Zr?Ft[U+1]:U===Zr&&Vi?Vi:Ft[U];Nc.set(Ft[U].first,ge)}this.batches.finish(),k.batchBuildMs=performance.now()-Cd,k.batchBytes=this.batches.bytes,k.batchRebuilds=this.batches.rebuilt,k.batchPatchedMembers=this.batches.patched,k.batchRelocations=this.batches.relocated,k.batchBufferReuses=this.batches.recycled,k.batchFallbacks=this.batches.fallback,this.patches.begin(c.optimizations.sparseUploads?c.maxTransientBytes:0);const la=G&&Qt&&c.optimizations.sparseUploads&&!ps&&!f?{patches:this.patches,device:B,encoder:$t}:void 0,Dd=performance.now(),fa=(la&&lt&&this.candidates.length===ts?this.patches.encode(B,$t,this.objects,es.subarray(_,_+ts*this.stride/4),this.previous,this.stride/4,[0,ts],!0):void 0)??Or(B.queue,this.objects,this.staging.subarray(_),this.previous,this.stride/4,Z.length,ts,Qt?this.candidates:void 0,ps?ps.objectUploadRanges=[]:void 0,la);if(k.forwardUploadCandidates=Qt?this.candidates.length+Math.max(0,Z.length-ts):Z.length,Qt){const U=this.plainRows;this.plainRows=this.nextPlainRows,this.nextPlainRows=U}else this.plainRows.fill(0);this.valid=Z.length;const Vc=G||I?this.clip.upload(B.queue,Z.length,la):void 0;k.forwardUploadMs=performance.now()-Dd,k.forwardViewWrites=Vc?.writes??0;const qc=Vc?.bytes??0;k.forwardViewUploadBytes=qc,k.objectUploadBytes=fa.bytes+(Dt?.stats.objectUploadBytes??0),k.objectWrites=fa.writes+(Dt?.stats.objectWrites??0),k.objectPackMs+=Dt?.stats.objectPackMs??0;const zr=this.shadows.encode(e,t,i,X,Z,$t,n,ie,(U,ge,Ke,ye)=>{let W=0;for(const et of this.batches.plan(Z,Ut,ge,Dt||c.batching==="none"?"none":"instance"))jc(U,et,Ke,ye)&&W++;return W}),ua=this.lastLights;let qi=ua?.length===X.length;if(ua&&qi){for(let U=0;U<X.length;U++)if(!Object.is(ua[U],X[U])){qi=!1;break}}qi||(B.queue.writeBuffer(this.lamps,0,X),this.lastLights=X.length<=256?X:void 0),ue.encode($t,this.lamps),this.atmosphere.volume.encode($t,this.lamps,ue.buffer,zr.group,this.shadows.readLayout);let Jr=0,ha=0;const da=(U,ge,Ke,ye,W,et,Ge)=>{if(Z[ge].primitive){const Ce=this.primitives.draw(U,ge,Z[ge],Ke==="legacy"?R:"rgba16float",Ke==="prepass",W??1,this.limit,k);return Ce?(Y=void 0,Ni++,k.submittedTriangles+=2*Ce,Ke!=="prepass"&&(Jr++,ha+=2*Ce),!0):!1}const Ve=Nc.get(ge);if(!Ve||!jc(U,Ve,zr.group,void 0,Ke,ye,W,et,Ge))return!1;if(Ke!=="prepass"){Jr++;const Ce=Dt?.draws[Ve.first]?.count??Ve.count;Ut[Ve.first].mod.raw?.meshProgram.primitiveTopology||(ha+=Math.floor((Ve.merged?.indices??Ut[Ve.first].length*Ce)/3)),Ce>1&&(Ve.merged?k.staticDraws++:k.instanceDraws++,k.batchedObjects+=Ce)}return!0};let at=Ii();const Wi=e.background,Wc=e.backgroundIntensity===0||Wi?.r===0&&Wi.g===0&&Wi.b===0,$c=c.post.transparentBlend==="srgb",_c=!w&&rt&&!E&&!d&&!Ye&&!e.sky&&e.debugView==="color"&&!this.view?.screen.hasCustom,$i=_c&&(Wc||!!Wi)&&c.canFuseUntonemappedSRGB&&y&&!f&&e.exposure===1&&!e.fog&&!zt&&!I&&Z.some(U=>U.material.transparent)&&Z.every(({material:U})=>!U.premultipliedAlpha&&U.blending==="alpha"&&U.blendEquation==="add"&&(U.constructor===Te||U instanceof Ne&&!!U.meshProgram.managedLineOutput&&!U.transparent))&&(n.format==="rgba8unorm"||n.format==="bgra8unorm"),Qr=$i||_c&&Wc&&C==="standard"&&c.canFuseACES&&($c||!de),pa=$i||Qr&&de>0;if(rt&&!Qr){const U=z?V:this.textures.get(e.environment,!0);at=this.views().encode($t,e,t,n,a,Z,c,da,this.lamps,i.length,zr.group,U,this.textures.lookup,this.envSampler,this.textures.sampler(),V,ue,h,T,this.atmosphere,p,d,Ye?this.snapshot:void 0,f,m,Xe,y,w)}else{Qr&&!f&&this.view&&this.releaseTransientTargets(),c.transparency!=="sorted"&&(at.transparency.requested=c.transparency,at.transparency.fallbackReason="透明合成场景颜色超出临时预算",f||this.releaseTransientTargets());const U=e.background??new tt(1053981),ge=Gn(e)?0:e.backgroundIntensity;Be&&(this.stencilTarget?.width!==n.width||this.stencilTarget.height!==n.height)&&(F(this.stencilTarget),this.stencilTarget=_e(B,"targets",{size:[n.width,n.height],format:"depth24plus-stencil8",usage:GPUTextureUsage.RENDER_ATTACHMENT}));const Ke=[U.r*ge,U.g*ge,U.b*ge,1];if($i)for(let et=0;et<3;et++){const Ge=Math.max(0,Math.min(1,Ke[et]));Ke[et]=Ge<=.0031308?12.92*Ge:1.055*Ge**(1/2.4)-.055}const ye=$t.beginRenderPass({...Ae($t,"forward"),colorAttachments:[{view:n.createView({format:pa?n.format:R}),clearValue:Ke,loadOp:"clear",storeOp:"store"}],depthStencilAttachment:Be?{view:this.stencilTarget.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard",stencilClearValue:0,stencilLoadOp:"clear",stencilStoreOp:"discard"}:{view:a.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:a.usage&GPUTextureUsage.COPY_SRC?"store":"discard"}});this.atmosphere.drawSky(ye,R,!0);const W=$i?"srgbDisplay":pa?"acesDisplay":Qr?"aces":"legacy";if(zt)Ut.forEach((et,Ge)=>da(ye,Ge,W));else for(const et of Ft)da(ye,et.first,W);ye.end(),at.passes=["forward"],at.forwardDraws=Jr}return Dt&&(at.passes=[...Dt.passes,...at.passes],k.submittedTriangles+=Dt.wallTriangles,Jr+=Dt.walls,Ni+=Dt.pipelineSets,kr+=Dt.bindGroupSets),this.patches.passes.length&&(at.passes=[...this.patches.passes,...at.passes]),l.submit($t,f),this.atmosphere.volume.commit(),k.fogVolume=this.atmosphere.volume.stats,k.fogVolume?.bytes&&at.passes.unshift("fogVolume"),k.skyDraws=this.atmosphere.skyDraws,k.moduleCount=this.modules.size+(this.primitives?.modules??0),k.poseReuses=this.deformation.poseReuses,k.deformationUploadedBytes=this.deformation.uploaded,k.materialUploadBytes=this.parameters.uploaded,Oc?this.shadows.dispose():zr.commit(),$c&&(at.transparency.blendSpace=pa?"srgb":"linear"),Ue&&(at.transparency.softFallbackReason=Ue),this.batches.commit(),{...at,...k,clusters:ue.stats,pipelineSets:Ni,bindGroupSets:kr,calls:Jr,triangles:ha,shadowPasses:zr.stats,poseUploads:this.deformation.poseUploads,uploadedBytes:qc+at.effectUploadBytes+(Dt?.uploadedBytes??0)+(this.primitives?.uploaded??0)+this.parameters.uploaded+fa.bytes+this.batches.uploaded+ue.uploaded+(qi?0:X.byteLength)+o.uploaded+this.textures.uploaded+zr.uploaded+this.deformation.uploaded+k.probeUploadBytes+this.atmosphere.uploaded+(rt&&!Qr?80:0)+(at.gbufferBytes?192:0)+(at.gtao!=="off"?144:0)+(at.motionBlur>0?4:0)+(at.colorGrading||at.vignette?8:0)}}releaseCaptureGrid(){this.view?.releaseCaptureTransparency(),this.captureGrid?.reset(),this.captureProbes?.dispose()}dispose(){this.jobs.clear(),this.pipelineLayouts.clear(),this.patches.release(),F(this.stencilTarget),this.clip.dispose(),this.primitives?.dispose(),F(this.objects),F(this.lamps),this.lastLights=void 0,this.materialInstances?.dispose(),this.batches.dispose(),this.modules.clear(),this.clusters.dispose(),this.atmosphere.dispose(),this.probes.dispose(),this.captureProbes?.dispose(),this.captureGrid?.dispose(),this.view?.dispose(),this.snapshot?.dispose(),this.parameters.dispose(),this.bindings.clear(),this.shadows.dispose(),this.deformation.dispose(),this.textures.dispose(),this.pipelines.clear()}}function qf(r,e){let t=0,s=1;for(;r>0;)s/=e,t+=s*(r%e),r=Math.floor(r/e);return t}const Wf=Array.from({length:8},(r,e)=>Object.freeze({x:qf(e+1,2)-.5,y:qf(e+1,3)-.5}));function Go(r,e,t,s,i,n=1){if(!Number.isSafeInteger(e)||e<0)throw new RangeError("投影抖动需要非负整数逻辑帧号");if(t<=0||s<=0)throw new RangeError("无法抖动空视口");const a=Wf[e%Wf.length],o=n===1?a:{x:a.x*n,y:a.y*n},c=r.projectionMatrix,l=r.projectionMatrixInverse,f=c.clone(),u=l.clone();try{const h=c.elements;for(let p=0;p<16;p+=4)h[p]+=2*o.x/t*h[p+3],h[p+1]-=2*o.y/s*h[p+3];if(!l.copy(c).tryInvert())throw new RangeError("抖动投影矩阵不可逆");return i(o),o}finally{c.copy(f),l.copy(u)}}const Ac=r=>Yt.fields.find(e=>e.name===r).offset,Db=Ac("bits"),$f=Ac("wind"),Gb=Ac("priorWind");function Pd(r){const{geometry:e,material:t}=r,s=e.getAttribute("position");return t instanceof Ot&&t.supportsLeafVelocity&&!r.mesh.hasDeformation&&!!s&&["uv","uv1"].every(i=>{const n=e.getAttribute(i);return n?.itemSize===2&&n.count===s.count})}function Ob({material:r,mesh:e,geometry:t}){if(!(r instanceof Ot))return;const s=r.bindings.values;return{id:r.id,epoch:r.windEpoch,topology:e.topologyVersion,uv:t.attributes.uv.version,phase:t.attributes.uv1.version,mip:s.mip,cutout:s.cutout,bytes:Yt.write(s)}}function Fb(r,e){if(!r&&!e)return null;if(!r||!e||e.id!==r.id||e.epoch!==r.epoch)return"pose-change";if(e.topology!==r.topology)return"entity-change";if(e.mip!==r.mip||e.uv!==r.uv||e.phase!==r.phase)return"geometry-change";if(e.cutout!==r.cutout)return"coverage-change";if(e.cutout){for(let t=Db;t<e.bytes.length;t++)if(r.bytes[t]!==e.bytes[t])return"coverage-change"}return null}function jb(r,e){if(!r)return;const t=r.bytes.slice();return t.set((e??r).bytes.subarray($f,$f+8),Gb),t}function Nb({material:r,geometry:e}){const t=r.vertexExtension;if(!t&&!r.alphaTest)return;const s=new Float32Array(Math.max(8,Object.keys(t?.uniforms??{}).length));ia(r,s,0);const i=e.attributes.uv,n=e.attributes.uv1,a=r.alphaTest?[r.map,r.alphaMap].map(o=>o&&[o.allocationKey,o.samplerKey,o.preserveAlphaCoverage,o.channel,o.offset.x,o.offset.y,o.center.x,o.center.y,o.rotation,o.uvTransformMode,o.repeat.x,o.repeat.y]):void 0;return{uniforms:s,id:r.id,version:t?.version,name:t?.id,key:qh(r)||"mapped-cutout",uv:i?.version,uv1:n?.version,coverage:JSON.stringify([r.alphaTest,r.opacity,r.vertexColors,e.attributes.color?.version,r.alphaMapChannel,a,r.alphaTest&&(r.map||r.alphaMap)?[r.uvTiling,r.uvOffset,r.uvCenter,r.uvRotation,r.uvAffectsUV1]:null])}}function Vb(r,e){return!r&&!e?null:!r||!e||r.id!==e.id||r.name!==e.name||r.version!==e.version||r.key!==e.key?"pose-change":e.uv!==r.uv||e.uv1!==r.uv1?"geometry-change":e.coverage!==r.coverage?"coverage-change":null}function qb({material:r,geometry:e}){if(!(r instanceof Ne)||!r.meshProgram.passes.surface)return;const{layout:t,values:s}=r.bindings;return{program:r.meshProgram,layout:t.wgsl,bytes:t.write(s),uv:e.attributes.uv.version,uv1:e.attributes.uv1?.version}}function Wb(r,e,t){return r.entity!==e.entity?r.entity.slot===e.entity.slot?"slot-reused":"entity-change":r.epoch!==e.epoch||!gp(r.deformation,e.deformation)?"pose-change":r.geometry!==e.geometry||r.revision!==e.revision||r.position!==e.position||r.index!==e.index||r.side!==e.side||r.start!==e.start||r.count!==e.count?"geometry-change":r.matrices[t]?r.raw?.program!==e.raw?.program||r.raw?.layout!==e.raw?.layout||r.raw?.uv!==e.raw?.uv||r.raw?.uv1!==e.raw?.uv1||r.clipping!==e.clipping?"coverage-change":Vb(r.vertex,e.vertex)??Fb(r.leaf,e.leaf):"instance-new"}function $b(r){const e=r.material;return e.transparent&&e.opacity>=.35&&e.blending==="alpha"&&e.blendEquation==="add"&&!e.vertexColors&&!e.map&&!e.alphaMap&&!e.alphaTest&&!e.vertexExtension&&!yt(e)&&!r.mesh.hasDeformation&&(e.constructor===Te||e instanceof Re&&!e.extension)&&Ad(r,!0)}function Ad(r,e=!1){const{material:t,geometry:s}=r;if(t.vertexExtension?.inputs.includes("uv0")&&!s.getAttribute("uv"))return!1;const i=t.alphaTest>0&&!t.transparent&&(t.map||t.alphaMap)&&(t.constructor===Te||t instanceof Re&&!t.extension)&&[t.map,t.alphaMap].every(n=>{if(!n)return!0;const a=s.getAttribute(n.channel===1?"uv1":"uv");return(n.channel===0||n.channel===1)&&a&&a.itemSize>=2&&a.count===s.getAttribute("position")?.count});return s.getAttribute("position")&&!t.displacementMap&&(!t.alphaTest||!!t.vertexExtension||i)&&(t.depthWrite||e&&t.transparent)&&t.depthTest&&t.colorWrite&&(t.constructor===Te||t instanceof Re&&!t.extension||!r.mesh.clipping&&!t.vertexExtension&&(Pd(r)||t instanceof Ne&&!!t.meshProgram.passes.surface&&!r.mesh.hasDeformation&&!t.transparent&&!!s.getAttribute("uv")))}class Vn{current;previous;prepare(e,t,s,i,n,a,o=!0){if(!Number.isSafeInteger(i)||i<0)throw new RangeError("速度调试帧号必须是非负安全整数");const c=s.collect(e,t,"none",{height:a,view:this}).filter(l=>!l.material.transparent&&!yt(l.material)&&l.matrixWorld.determinant()!==0);return this.prepareItems(e,t,s,i,n,a,hu(c),o,!0)}prepareItems(e,t,s,i,n,a,o,c=!0,l=!1,f=!1){const u=this.current;let h=null,p=!1;u?u.scene!==e.id?h="scene-change":u.camera!==t.id?h="camera-change":u.width!==n||u.height!==a?h="size-change":u.frame===i?(p=!0,h=u.reset):u.frame+1!==i&&(h="frame-gap"):h="first-frame";const d={frame:i,width:n,height:a,scene:e.id,camera:t.id,poses:new Map,reset:h},m=p?this.previous:h?void 0:u;let g;const v=new Me().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),y=o.filter(b=>!Ad(b,f)||!c&&b.mesh.hasDeformation).map(b=>b.id);let w;return{draws:y.length?[]:o.map(b=>{const{id:S,mesh:M,geometry:k,matrixWorld:E,instanceId:z=0}=b,R=b.group?S+":"+b.group.groupIndex:S;let B=d.poses.get(R);B||(B={epoch:pp(M),leaf:Ob(b),raw:qb(b),vertex:Nb(b),clipping:M.clipping,deformation:M.hasDeformation?(w??=new dp).capture(M):void 0,entity:s.world.entityOf(M),geometry:k.id,revision:k.version,position:k.getAttribute("position").version,index:k.index?.version??-1,side:b.material.side,start:(b.group??k.drawRange).start,count:(b.group??k.drawRange).count,matrices:[]},d.poses.set(R,B));const P=new Me().multiplyMatrices(v,E);if(B.matrices[z]=P,B.clipping){B.localPlanes??=[];const G=B.localPlanes[z]=new Float32Array(24);mi(G,0,B.clipping,E)}const L=m?.poses.get(R);let C=z;if(M instanceof Ss){const G=M.handleAt(z);B.handles??=new Map,B.handles.set(G,z),C=L?.handles?.get(G)??-1}let j=h;if(L)j=Wb(L,B,C);else if(m&&l){if(!g){g=new Map;for(const $ of m.poses.values())g.set($.entity.slot,$.entity)}const G=g.get(B.entity.slot);j=G&&G!==B.entity?"slot-reused":"first-seen"}else m&&(j="first-seen");const I=j===null?L?.matrices[C]:void 0;return{item:b,current:P,previous:I,reason:j,entity:B.entity,deformation:B.deformation,prior:I&&L?.deformation,raw:B.raw?.bytes,priorRaw:I&&L?.raw?.bytes,vertex:B.vertex,priorVertex:I&&L?.vertex,planes:B.localPlanes?.[z],priorPlanes:I&&L?.localPlanes?.[C],leaf:jb(B.leaf,I&&L?.leaf)}}),unsupportedIds:y,commit:()=>{if(!p||!u)this.previous=m,this.current=d;else for(const[b,S]of d.poses){const M=u.poses.get(b);M&&(S.handles||M.leaf||S.leaf||M.vertex||S.vertex||M.clipping||S.clipping||M.epoch!==S.epoch||M.deformation?.boneEpoch!==S.deformation?.boneEpoch)&&u.poses.set(b,S)}}}}}const Id=(r=!1)=>Wt+`
@group(0) @binding(1) var current:texture_2d<f32>;
@group(0) @binding(2) var motion:texture_2d<f32>;
@group(0) @binding(3) var history:texture_2d<f32>;
@group(0) @binding(4) var depth:texture_depth_2d;
@group(0) @binding(5) var linearClamp:sampler;
struct TaaParams { delta:vec4f, offset:vec2f, debug:f32, previousMask:f32 ${r?", display:vec2f, spatial:f32":""} }
@group(0) @binding(6) var<uniform> params:TaaParams;
@group(0) @binding(7) var mask:texture_2d<f32>;

struct Result {
  @location(0) color:vec4f,
  @location(1) saved:vec4f,
}

`,_b=Id()+`
// Separable Catmull-Rom reconstruction avoids repeatedly blurring moving detail.
fn reconstruct(pos:vec2f,size:vec2f)->vec3f {
  let center=floor(pos-.5)+.5;
  // At a texel centre the cubic kernel is exactly [0, 1, 0, 0].
  // Avoid nine filtered samples for a stationary or integer-shifted history.
  if (all(pos==center)) { return textureLoad(history,vec2i(center),0).rgb; }
  let f=pos-center;
  let a=f*(-.5+f*(1.-.5*f));
  let b=1.+f*f*(-2.5+1.5*f);
  let c=f*(.5+f*(2.-1.5*f));
  let d=f*f*(-.5+.5*f);
  let uv=array<vec2f,3>((center-1.)/size,(center+c/(b+c))/size,(center+2.)/size);
  let weights=array<vec2f,3>(a,b+c,d);
  var rgb=vec3f(0.);
  for (var j=0;j<3;j++) {
    for (var i=0;i<3;i++) {
      rgb+=weights[i].x*weights[j].y*textureSampleLevel(history,linearClamp,vec2f(uv[i].x,uv[j].y),0.).rgb;
    }
  }
  return rgb;
}

@fragment fn fs(@builtin(position) p:vec4f)->Result {
  let xy=vec2i(p.xy);
  let size=vec2i(textureDimensions(current));
  let sample=textureLoad(current,xy,0);
  let shifted=textureSampleLevel(current,linearClamp,(p.xy+params.offset)/vec2f(size),0.).rgb;
  var lo=min(sample.rgb,shifted);
  var hi=max(sample.rgb,shifted);
  // Dilate the nearest surface's motion and depth together across silhouettes.
  var nearest=xy;
  var z=textureLoad(depth,xy,0);
  var changed=params.delta.w>0. && textureLoad(mask,xy,0).r>0.;
  for (var y=-1;y<=1;y++) {
    for (var x=-1;x<=1;x++) {
      if (x==0 && y==0) { continue; }
      let q=clamp(xy+vec2i(x,y),vec2i(0),size-1);
      if (params.delta.w>0.) { changed=changed || textureLoad(mask,q,0).r>0.; }
      let rgb=textureSampleLevel(current,linearClamp,(vec2f(q)+.5+params.offset)/vec2f(size),0.).rgb;
      lo=min(lo,rgb);
      hi=max(hi,rgb);
      let d=textureLoad(depth,q,0);
      if (d<z) { z=d; nearest=q; }
    }
  }
  var v=textureLoad(motion,nearest,0);
  // Keep the center velocity when the dilated surface is moving independently.
  if (any(nearest!=xy)) {
    let local=textureLoad(motion,xy,0);
    if (local.w>0. && length((local.xy-v.xy)*vec2f(size))>1.) {
      nearest=xy;
      v=local;
    }
  }
  let prev=p.xy-v.xy*vec2f(size);
  let oldDepthUV=vec2f(nearest)+.5-v.xy*vec2f(size)+params.delta.xy;
  let oldDepthPos=vec2i(floor(oldDepthUV));
  // Stationary samples already cover the pixel over the Halton cycle. Avoid
  // blurring static thin lines with a second resampling of the current color.
  let moving=select(0.,smoothstep(0.,.25,length(v.xy*vec2f(size))),v.w>0.);
  // A moving pixel also fetches the prefiltered color across its jitter offset.
  // Cover that bilinear footprint as well as the centered 3x3 neighborhood.
  if (moving>0. && params.delta.w>0. && !changed) {
    let corner=vec2i(sign(params.offset));
    for (var i=-1;i<=1;i++) {
      let x=clamp(xy+vec2i(2*corner.x,i),vec2i(0),size-1);
      let y=clamp(xy+vec2i(i,2*corner.y),vec2i(0),size-1);
      changed=changed || textureLoad(mask,x,0).r>0. || textureLoad(mask,y,0).r>0.;
    }
    changed=changed || textureLoad(mask,clamp(xy+2*corner,vec2i(0),size-1),0).r>0.;
  }
  // Reactive fragments have no matching velocity in the opaque motion pass.
  // Keep the prefiltered color on camera cuts instead of shifting it with the background.
  let aligned=select(mix(sample.rgb,shifted,moving),sample.rgb,changed);
  var rgb=aligned;
  // Negative depth is reserved for the current reactive footprint. Do not
  // propagate the marker when the transparent layer moves away.
  var reject=changed;
  if (params.previousMask>0.) {
    reject=reject || textureLoad(history,xy,0).a<0.;
    if (v.w>0.) {
      // Catmull-Rom reconstruction touches a 4x4 footprint around moving edges.
      let origin=vec2i(floor(prev-.5));
      let pad=select(0,1,any(abs(fract(prev-.5)-.5)<vec2f(.49999)));
      for (var y=-pad;y<=1+pad;y++) {
        for (var x=-pad;x<=1+pad;x++) {
          reject=reject || textureLoad(history,clamp(origin+vec2i(x,y),vec2i(0),size-1),0).a<0.;
        }
      }
    }
  }
  var accepted=false;
  if (!reject && params.delta.z>0. && v.w>0. && all(prev>=vec2f(0.)) && all(prev<vec2f(size))
      && all(oldDepthPos>=vec2i(0)) && all(oldDepthPos<size)) {
    var error=abs(textureLoad(history,oldDepthPos,0).a-v.z);
    let tolerance=max(0.000002,0.005*v.z);
    if (error>tolerance) {
      // A jittered edge may fall on another texel of the same bilinear footprint.
      let origin=vec2i(floor(oldDepthUV-.5));
      for (var y=0;y<=1;y++) {
        for (var x=0;x<=1;x++) {
          error=min(error,abs(textureLoad(history,clamp(origin+vec2i(x,y),vec2i(0),size-1),0).a-v.z));
        }
      }
    }
    // Reversed depth keeps precision near the far plane in half floats.
    if (error<=tolerance) {
      let old=reconstruct(prev,vec2f(size));
      let bounded=clamp(old,lo,hi);
      let flash=max(max(hi.r,hi.g),hi.b);
      let change=abs(dot(bounded-sample.rgb,vec3f(.2126,.7152,.0722)));
      // History outside the current gamut at a fast edge often belongs to a
      // newly occluded surface. Reject stale chroma even at equal luminance.
      let outside=abs(old-bounded);
      let relative=max(outside.x,max(outside.y,outside.z))/max(.1,flash);
      let speed=length(v.xy*vec2f(size));
      let mismatch=smoothstep(.08,.45,relative)*smoothstep(.75,4.,speed);
      let reactive=max(mismatch,clamp((flash-1.)*change,0.,1.));
      // Resampling across subpixel motion loses contrast on every pass. Bound
      // reprojected history to half for moving surfaces; preserve the static cycle.
      let weight=min(params.delta.z,mix(.8,.5,moving));
      rgb=mix(aligned,bounded,weight*(1.-reactive));
      accepted=reactive<1.;
    }
  }
  var display=rgb;
  // Restore only the upper shoulder of a local edge. A common RGB gain
  // preserves chromaticity; never feed display sharpening back into history.
  if (accepted) {
    let luma=vec3f(.2126,.7152,.0722);
    let light=dot(rgb,luma);
    let floorY=dot(lo,luma);
    let peakY=dot(hi,luma);
    let level=(light-floorY)/max(peakY-floorY,1e-5);
    let restore=mix(.55*smoothstep(.68,.94,level),smoothstep(.68,.84,level),moving);
    let lift=restore*max(0.,peakY-light);
    let gain=1.+lift/max(light,1e-5);
    let limit=hi/max(rgb,vec3f(1e-5));
    let headroom=select(limit,vec3f(gain),rgb<vec3f(1e-5));
    display=rgb*max(1.,min(gain,min(headroom.r,min(headroom.g,headroom.b))));
  }
  if (params.debug>0.) {
    display=select(vec3f(1.,.25,0.),vec3f(0.,1.,1.),accepted);
    if (reject) { display=vec3f(1.,0.,0.); }
  }
  return Result(vec4f(display,sample.a),vec4f(rgb,select(1.-textureLoad(depth,xy,0),-1.,changed)));
}
`,Hb=(r,e)=>Id(!0)+`
fn toYCoCg(c:vec3f)->vec3f {
  let t=.5*(c.r+c.b);
  return vec3f(.5*(t+c.g),.5*(c.r-c.b),.5*(c.g-t));
}
fn toRGB(c:vec3f)->vec3f {
  let t=c.x-c.z;
  return vec3f(t+c.y,c.x+c.z,t-c.y);
}
@fragment fn fs(@builtin(position) p:vec4f)->Result {
  let size=vec2i(textureDimensions(current));
  let outputSize=vec2f(textureDimensions(history));
  let raster=vec2f(size);
  let pos=p.xy*raster/outputSize;
  let xy=min(vec2i(pos),size-1);
  let sample=textureLoad(current,xy,0);
  let center=toYCoCg(sample.rgb);
  var sum=center;
  var axial=vec3f(0.);
  var second=center*center;
  var low=center;
  var high=center;
  var nearest=xy;
  let depthHere=textureLoad(depth,xy,0);
  var z=depthHere;
  var response=0.;
  if (params.delta.w>0.) { response=textureLoad(mask,xy,0).r; }
  var maskSum=response;
  var maskMin=response;
  var maskMax=response;
  for (var y=-1;y<=1;y++) {
    for (var x=-1;x<=1;x++) {
      if (x==0 && y==0) { continue; }
      let q=clamp(xy+vec2i(x,y),vec2i(0),size-1);
      let c=toYCoCg(textureLoad(current,q,0).rgb);
      if (x==0 || y==0) { axial+=c; }
      sum+=c;
      second+=c*c;
      low=min(low,c);
      high=max(high,c);
      let d=textureLoad(depth,q,0);
      if (d<z) { z=d; nearest=q; }
      if (params.delta.w>0.) {
        let r=textureLoad(mask,q,0).r;
        response=max(response,.75*r);
        maskSum+=r;
        maskMin=min(maskMin,r);
        maskMax=max(maskMax,r);
      }
    }
  }
  var v=textureLoad(motion,nearest,0);
  if (any(nearest!=xy)) {
    let local=textureLoad(motion,xy,0);
    if (local.w>0. && length((local.xy-v.xy)*vec2f(size))>1.) { v=local; nearest=xy; }
  }
  let velocity=v.xy*vec2f(size);
  let prev=p.xy-v.xy*outputSize;
  let speed=length(velocity);
  let oldDepth=vec2i(floor((vec2f(nearest)+.5-velocity+params.delta.xy)*outputSize/raster));
  let moving=select(0.,smoothstep(0.,.5,speed),v.w>0.);
  let aligned=textureSampleLevel(current,linearClamp,(pos+params.offset)/raster,0.).rgb;
  var rgb=${e?"aligned":"mix(sample.rgb,aligned,moving)"};
  // Near transparent boundaries the reactive mask rejects history. Estimate
  // coverage from the same footprint instead of leaving a hard binary step.
  let crossColor=toRGB(axial*.25);
  let contrast=high.x-low.x;
  let detail=smoothstep(.04,.3,contrast/max(.15,high.x));
  let spread=maskMax-maskMin;
  let count=(maskSum-9.*maskMin)/max(.01,spread);
  let boundary=smoothstep(.05,.4,spread);
  let stepWeight=mix(.27,.66,saturate(min(count,9.-count)-3.));
  // Retain the original static sample cycle. Prefiltered and upscaled
  // sources already have a reconstruction footprint.
  let strength=mix(.38*detail*params.spatial,stepWeight,boundary);
  let hdr=max(1.,high.x);
  // Keep small, bright samples from growing a halo after tone mapping.
  let spatial=(crossColor-rgb)*(strength/(hdr*hdr));
  var weight=0.;
  if (params.delta.z>0. && v.w>0. && all(prev>=vec2f(0.)) && all(prev<outputSize) &&
      all(oldDepth>=vec2i(0)) && all(oldDepth<vec2i(outputSize))) {
    let saved=textureLoad(history,oldDepth,0);
    if (abs(saved.a-v.z)<=max(.000002,.005*v.z)) {
      let old=toYCoCg(textureSampleLevel(history,linearClamp,prev/outputSize,0.).rgb);
      let mean=sum/9.;
      let sigma=sqrt(max(second/9.-mean*mean,vec3f(0.)));
      let extent=mix(2.2,1.25,smoothstep(.5,4.,speed))*sigma;
      let clipped=clamp(old,max(low,mean-extent),min(high,mean+extent));
      let mismatch=abs(old.x-clipped.x)/max(.1,high.x);
      let flash=max(0.,high.x-1.)*abs(old.x-center.x);
      let subpixel=length(velocity-round(velocity));
      let trust=1.-smoothstep(.05,.55,max(mismatch,flash));
      weight=min(params.delta.z,.875-.2*moving-.24*subpixel)*trust*(1.-response);
      if (params.previousMask>0. && (textureLoad(history,vec2i(prev),0).a<0. || textureLoad(history,vec2i(p.xy),0).a<0.)) { weight=0.; }
      rgb=mix(rgb,max(vec3f(0.),toRGB(clipped)),weight);
    }
  }
  rgb+=spatial*(1.-weight)*(1.-weight);
  var display=rgb;
  ${r?`var c=max(rgb*params.display.x,vec3f(0.));
  if (params.display.y==1.) { c=c/(1.+c); }
  if (params.display.y==2.) { c=${jn}; }
  display=saturate(c);`:""}
  if (params.debug>0.) { display=vec3f(response,weight,weight); }
  return Result(vec4f(display,${r?"1.":"sample.a"}),vec4f(rgb,select(1.-depthHere,-1.,response>.65)));
}
`,Yb=Wt+`
@group(0) @binding(1) var sampleImage:texture_2d<f32>;
@group(0) @binding(2) var previous:texture_2d<f32>;
@group(0) @binding(3) var<uniform> weight:f32;
struct Pair { @location(0) outputColor:vec4f, @location(1) historyColor:vec4f }
@fragment fn fs(@builtin(position) p:vec4f)->Pair {
  let q=vec2i(p.xy);
  var c=textureLoad(sampleImage,q,0);
  if (weight<1.) { c=mix(textureLoad(previous,q,0),c,weight); }
  return Pair(c,c);
}
`,_f={name:"taa"};class Xb{constructor(e,t,s){this.device=e,this.velocity=t,this.history=new Bd(e,void 0,s)}device;velocity;history;states=new WeakMap;implicit={};pipelines=new Map;accumulation;sampler;get count(){return this.pipelines.size+ +!!this.accumulation}reset(e,t){this.history.resetWhere(s=>(!t||!s.target&&t(s.view))&&(!e||s.view===e||s.view===this.implicit&&this.states.get(s.read)?.camera===e))}draw(e,t,s,i,n,a,o,c,l,f,u,h,p=!1,d=!1,m=!0,g){const{width:v,height:y}=g??n,w=a??this.implicit,x=R=>{if(g?.scaled)throw Error("无法时域上采样，"+R);const B=h(R);return l||this.history.resetWhere(P=>P.view===w&&P.target===o),B};if(n.format==="rgba16float")return x("线性 HDR 输出跳过 TAA");if(f||e.debugView!=="color")return x("独立全屏或调试视图不累积 TAA");if(p)return this.accumulate(e,t,n,w,o,c,l,h);const b=i.filter(R=>!R.culled&&R.matrixWorld.determinant()!==0),S=b.filter(R=>!R.material.transparent&&!yt(R.material)),M=S.length!==b.length;if(M&&u==="off")return x(b.some(R=>R.material.transparent)?"透明材质缺少 TAA 反应遮罩":"透射材质缺少 TAA 反应遮罩");if(!this.velocity.supportsPose&&S.some(R=>R.mesh.hasDeformation))return x("变形速度需要 5 个顶点存储绑定");const k=this.history.begin(n.width,n.height,w,o,c,l);let E,z;try{const R=k.acquire(_f),B=R.valid?this.states.get(R.read):void 0,P=B?.camera===t&&B.scene===e.id?B:void 0,L=d?[...t.projectionMatrix.elements,...t.matrixWorldInverse.elements]:void 0,C=L&&P?.projection?.some((X,J)=>X!==L[J]),j=P?.poses??new Vn,I=(P?.frame??0)+1,G=d&&M?b.filter($b):[],$=G.length>0,_=j.prepareItems(e,t,s,I,v,y,$?S.concat(G):S,!0,!1,$);if(_.unsupportedIds.length)return k.finish(!1),x("TAA 无法重建材质或变形速度，物体 "+_.unsupportedIds.join(","));let K;const re=Go(t,I-1,v,y,X=>{K=h({frame:I,reactive:M,directOutput:!!g,insert:(J,Q,ue)=>{g||J.importTexture("taaPrevious",R.read).exportTexture("taaHistory",R.write),J.add("velocity",["hdr"],{motion:"rgba16float",motionDepth:"depth32float"},O=>{E=this.velocity.encode(Q,_.draws,O("motion"),O("motionDepth"),X,$)});const A=m?"filtered":"hdr",D=[A,$?"motionDepth":"sceneDepth","motion"];g||D.push("taaPrevious"),M&&D.push("reactive"),J.add(g?.scaled?"taau":"taa",D,g?{output:null}:{taaColor:"rgba16float",taaHistory:"rgba16float"},O=>{z=le(this.device,"parameters",{size:d?48:32,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const T=P?.jitter??X,V=new Float32Array(z.getMappedRange());V.set([T.x-X.x,T.y-X.y,1-1/Math.min(d?8:5,I),Number(M),X.x,X.y,+(u==="debug"),+!!P?.reactive]),d&&(V[10]=+(!m&&!g?.scaled&&!!C)),g&&V.set([e.exposure,["none","reinhard","aces"].indexOf(g.tone)],8),z.unmap(),this.resolve(Q,[O(A),O("motion"),g?R.read:O("taaPrevious"),$?O("motionDepth"):ue],z,g?n:O("taaColor"),g?R.write:O("taaHistory"),O(M?"reactive":A),d,!!g,!!g?.scaled)})}})},C&&!g?.scaled?.06:1);return l||(_.commit(),this.states.set(R.write,{camera:t,scene:e.id,frame:I,jitter:re,poses:j,reactive:M,projection:L})),k.finish(!0),K}finally{k.finish(!1),F(E),F(z)}}accumulate(e,t,s,i,n,a,o,c){const{width:l,height:f}=s,u=this.history.begin(l,f,i,n,a,o);let h;try{const p=u.acquire(_f),d=p.valid?this.states.get(p.read):void 0,m=[...t.projectionMatrix.elements,...t.matrixWorldInverse.elements],v=d&&d.scene===e.id&&d.camera===t&&d.projection?.every((b,S)=>m[S]===b)?d.frame:0,y=Math.min(8,v+1);let w;const x=Go(t,y-1,l,f,b=>{w=c({frame:y,reactive:!1,insert:(S,M)=>{S.importTexture("taaPrevious",p.read).exportTexture("taaHistory",p.write),S.add("ssaa",["hdr","taaPrevious"],{taaColor:"rgba16float",taaHistory:"rgba16float"},k=>{const E=this.device;if(!this.accumulation){const B=E.createShaderModule({label:"Static SSAA",code:Yb});this.accumulation=E.createRenderPipeline({layout:"auto",vertex:{module:B,entryPoint:"vs"},fragment:{module:B,entryPoint:"fs",targets:[{format:"rgba16float"},{format:"rgba16float"}]}})}h=le(E,"parameters",{size:4,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0}),new Float32Array(h.getMappedRange())[0]=v>=8?0:1/y,h.unmap();const z=E.createBindGroup({layout:this.accumulation.getBindGroupLayout(0),entries:[{binding:1,resource:k("hdr").createView()},{binding:2,resource:k("taaPrevious").createView()},{binding:3,resource:{buffer:h}}]}),R=M.beginRenderPass({...Ae(M,"ssaa"),colorAttachments:[k("taaColor"),k("taaHistory")].map(B=>({view:B.createView(),loadOp:"clear",storeOp:"store"}))});R.setPipeline(this.accumulation),R.setBindGroup(0,z),R.draw(3),R.end()})}})});return o||this.states.set(p.write,{camera:t,scene:e.id,frame:y,jitter:x,projection:m,poses:d?.poses??new Vn,reactive:!1}),u.finish(!0),w}finally{u.finish(!1),F(h)}}resolve(e,t,s,i,n,a,o,c,l){const f=c?i.format+"-srgb":"rgba16float",u=l?"taau/"+f:o?f:"classic";let h=this.pipelines.get(u);if(!h){const m=this.device.createShaderModule({label:"Lumesh TAA",code:o?Hb(c,l):_b});h=this.device.createRenderPipeline({label:"Lumesh TAA",layout:"auto",vertex:{module:m,entryPoint:"vs"},fragment:{module:m,entryPoint:"fs",targets:[{format:f},{format:"rgba16float"}]}}),this.pipelines.set(u,h)}this.sampler??=this.device.createSampler({magFilter:"linear",minFilter:"linear"});const p=this.device.createBindGroup({layout:h.getBindGroupLayout(0),entries:[...t.map((m,g)=>({binding:g+1,resource:m.createView()})),{binding:5,resource:this.sampler},{binding:6,resource:{buffer:s}},{binding:7,resource:a.createView()}]}),d=e.beginRenderPass({...Ae(e,l?"taau":"taa"),colorAttachments:[i,n].map((m,g)=>({view:m.createView(g?void 0:{format:f}),loadOp:"clear",storeOp:"store"}))});d.setPipeline(h),d.setBindGroup(0,p),d.draw(3),d.end()}dispose(){this.history.dispose()}}class Kb{constructor(e,t){this.velocity=e,this.sharedViews=t}velocity;sharedViews;streams=new WeakMap;resets=new WeakMap;implicit={};canvas={};resetCanvas(){this.canvas={}}reset(e){e?(this.streams.delete(e),this.resets.set(e,{})):this.streams=new WeakMap}draw(e,t,s,i,n,a,o,c,l,f,u){if(l)return u({reason:"临时绘制不推进速度历史"});const h=a??this.implicit,p=o?.textures[0]??(this.sharedViews.has(h)?h:this.canvas),d=this.streams.get(h)??new WeakMap,m=k=>{const E=u({reason:k});return d.delete(p),E};if(n.format==="rgba16float")return m("线性 HDR 输出跳过显示后处理");if(f||e.debugView!=="color")return m("独立全屏或调试视图没有可用速度");const g=i.filter(k=>!k.culled&&k.matrixWorld.determinant()!==0);if(!g.length)return m("没有可用的不透明几何体");if(g.some(({material:k})=>k.transparent||yt(k)))return m("透明或透射表面缺少独立速度");const v=a?void 0:this.resets.get(t),y=d.get(p),w=y?.region===c&&y.reset===v?y:void 0,x=w?.poses??new Vn,b=(w?.frame??0)+1,S=x.prepareItems(e,t,s,b,n.width,n.height,g,this.velocity.supportsPose);if(S.unsupportedIds.length)return m("无法重建材质或变形速度，首个物体 "+S.unsupportedIds[0]);let M;try{const k=u(S.draws.some(E=>E.previous)?{insert:(E,z)=>E.add("velocity",["hdr"],{motion:"rgba16float",motionDepth:"depth32float"},R=>{M=this.velocity.encode(z,S.draws,R("motion"),R("motionDepth"))})}:{reason:"缺少连续的上一帧姿态"});return S.commit(),d.set(p,{poses:x,frame:b,region:c,reset:v}),this.streams.set(h,d),k}finally{F(M)}}}async function tx(r,e,t,s,i=16*1024*1024){const{width:n,height:a}=s;return Td(r,e,s,i,(o,c)=>t.resolve(o,n,a,c))}async function Td(r,e,t,s,i){const{x:n,y:a,width:o,height:c}=t;if(e.format!=="r32uint"||e.sampleCount!==1||e.dimension!=="2d"||e.depthOrArrayLayers!==1||!(e.usage&GPUTextureUsage.COPY_SRC))throw new TypeError("Expected a single-sample r32uint pick attachment with COPY_SRC");if(![n,a,o,c].every(Number.isSafeInteger)||n<0||a<0||o<1||c<1||n+o>e.width||a+c>e.height)throw new RangeError("Invalid pick rectangle");const l=Math.ceil(o/64)*256,f=l*(c-1)+o*4;if(!Number.isSafeInteger(s)||f>Math.min(s,r.limits.maxBufferSize))throw new RangeError("Pick readback exceeds byte budget");let u;try{r.pushErrorScope("validation");let h;try{u=le(r,"readback",{label:"pick readback",size:f,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});const d=r.createCommandEncoder();d.copyTextureToBuffer({texture:e,origin:[n,a]},{buffer:u,bytesPerRow:l},[o,c]),r.queue.submit([d.finish()])}finally{h=r.popErrorScope()}const p=await h;if(p)throw new Error("Pick copy failed: "+p.message);return await u.mapAsync(GPUMapMode.READ),i(new Uint32Array(u.getMappedRange()),l/4,f)}finally{F(u)}}async function Zb(r,e,t,s,i=1024*1024,n,a,o){function c(M){if(!o||M<=16777215)return M;const k=o[M>>>24];if(!k)throw new RangeError("Invalid leaf candidate or cell");return k}const{x:l,y:f,width:u,height:h}=s;if(![l,f,u,h].every(Number.isSafeInteger)||l<0||f<0||u<1||h<1||l+u>e.width||f+h>e.height)throw new RangeError("Invalid pick rectangle");if(!Number.isSafeInteger(i)||i<4)throw new RangeError("Invalid pick readback budget");const p=Math.min(i,r.limits.maxBufferSize),d=Math.min(u,Math.floor(p/4)),m=d<u?1:1+Math.floor((p-u*4)/(Math.ceil(u/64)*256)),g=new Set;let v=0,y=0,w=0;const x=()=>({status:"stale",frame:t.frame,items:[],tiles:v,readbackBytes:y,peakReadbackBytes:w});for(let M=0;M<h;M+=m)for(let k=0;k<u;k+=d){if(n?.throwIfAborted(),t.stale)return x();const E={x:l+k,y:f+M,width:Math.min(d,u-k),height:Math.min(m,h-M)};try{await Td(r,e,E,p,(z,R,B)=>{v++,y+=B,w=Math.max(w,B);for(let P=0;P<E.height;P++){if(a){const L=(M+P)*u+k;for(let C=0;C<E.width;C++)a.pixels[L+C]=a.selected[c(z[P*R+C])]}for(let L=P*R;L<P*R+E.width;L++)z[L]&&g.add(z[L])}})}catch(z){if(n?.throwIfAborted(),t.stale)return x();throw z}}n?.throwIfAborted();const b=o?new Set(Array.from(g,c)):g,S=t.resolve(b.size?Uint32Array.from(b):Uint32Array.of(0));if(o&&S.status==="ok"){const M=new Map(Array.from(b,(k,E)=>[k,S.items[E]]));S.items=Array.from(g,k=>{const E=M.get(c(k));return k<=16777215?E:Object.freeze({...E,candidateId:k&16777215})})}return{...S,tiles:v,readbackBytes:y,peakReadbackBytes:w}}const Jb=`
struct Out {
  @builtin(position) position: vec4f,
  @location(0) @interpolate(flat) id: u32,
}
@vertex fn vs(@location(0) point: vec3f, @location(1) c0: vec4f, @location(2) c1: vec4f,
              @location(3) c2: vec4f, @location(4) c3: vec4f, @builtin(instance_index) slot: u32) -> Out {
  return Out(mat4x4f(c0,c1,c2,c3) * vec4f(point,1), slot+1u);
}
@fragment fn fs(in: Out) -> @location(0) u32 { return in.id; }`;function Qb(r,e){const{primitive:t,geometry:s,material:i,matrixWorld:n}=r;if(i.transparent&&e===void 0||n.determinant()===0)return!1;if(i.vertexExtension?.inputs.includes("uv0")&&!s.getAttribute("uv"))throw new Error("Pick vertex extension requires uv0");if(i instanceof Ot&&Pd(r)&&!r.mesh.clipping&&!(r.mesh instanceof Le)&&!(r.mesh.parent instanceof vt)&&!i.vertexExtension&&!i.transparent&&!i.displacementMap&&i.depthTest&&i.depthWrite&&i.colorWrite||i instanceof Ne&&i.meshProgram.passes.surface&&s.getAttribute("uv")&&!r.mesh.hasDeformation&&!r.mesh.clipping&&!i.vertexExtension&&!i.transparent&&!i.alphaTest&&!i.displacementMap&&i.depthTest&&i.depthWrite&&i.colorWrite)return!0;if(r.mesh instanceof qt){if(r.mesh.material.softDistance>0||r.mesh.clipping||!i.transparent||!i.depthTest||!i.colorWrite||i.vertexExtension||i.displacementMap)throw new TypeError("Billboard picking requires unmodified transparent cards without soft depth");return!0}if(t||i.constructor!==Te&&i.constructor!==Re&&!Qf(i)||i.displacementMap||i instanceof Re&&i.extension||!i.depthTest||!i.transparent&&!i.depthWrite||!i.colorWrite)throw new TypeError("Rectangle picking requires depth-tested Basic or Standard triangles without surface extensions or displacement maps");return!0}function e0({mesh:r,geometry:e}){const t=r.parent;if(!(t instanceof vt)||r!==t.proxy.mesh||!e.groups.length)return;const s=[],i=e.drawRange;for(const n of e.groups){const a=Math.max(n.start,i.start),o=Math.min(n.start+n.count,i.start+i.count)-a;if(o<=0)continue;const{objectId:c,instanceId:l}=t.proxy.sourceOf(a/3),f=s[s.length-1];f&&f.objectId===c&&f.instanceId===l?f.count+=o:s.push({start:a,count:o,objectId:c,instanceId:l})}return s}class t0{constructor(e,t,s){this.device=e,this.geometries=t,this.textures=s}device;geometries;textures;pipelines=new Map;pipeline(e,t){const s=e.matrixWorld.determinant()<0?"cw":"ccw",i=e.material.side,n=e.material,a=!!e.mesh.clipping,o=n instanceof Ot,c=n instanceof Ne&&!!n.meshProgram.passes.surface,l=e.mesh instanceof qt,f=s+i+(l?"card":"")+(c?JSON.stringify([n.bindings.layout.wgsl,n.meshProgram.passes.surface]):o?"leaf":t?JSON.stringify([n.transparent||n.alphaTest>0,a,qh(n)]):"");let u=this.pipelines.get(f);if(!u){const h=this.device.createShaderModule({label:"Rectangle pick",code:c?Qh(n):o?rw:t?sd(n,a,l):Jb});u=this.device.createRenderPipeline({label:"Rectangle pick "+f,layout:"auto",vertex:{module:h,entryPoint:"vs",buffers:[{arrayStride:this.geometries.layout.positionStride,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]},{arrayStride:64,stepMode:"instance",attributes:[0,1,2,3].map(p=>({shaderLocation:p+1,offset:p*16,format:"float32x4"}))},...t?[{arrayStride:48,attributes:[{shaderLocation:5,offset:12,format:"float32"},{shaderLocation:6,offset:16,format:"float32x4"}]}]:[],...l?[{arrayStride:20,stepMode:"instance",attributes:[{shaderLocation:7,offset:0,format:"float32x4"},{shaderLocation:8,offset:16,format:"float32"}]}]:[]]},fragment:{module:h,entryPoint:"fs",targets:[{format:"r32uint"}]},primitive:{frontFace:s,cullMode:i==="double"?"none":i==="back"?"front":"back"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",format:"depth32float"}}),this.pipelines.size>=128&&this.pipelines.delete(this.pipelines.keys().next().value),this.pipelines.set(f,u)}return u}async pick(e,t,s,i,n,a){const{camera:o,width:c,height:l}=s,f=Array.isArray(n)?oc(s,...n):Jm(s,n),{signal:u,maxReadbackBytes:h,transparentThreshold:p}=a;if(a.consistency==="identity"&&a.selection)throw TypeError("Selection masks require frame consistency");if(iw(p),a.view!==void 0&&(!a.view||typeof a.view!="object"))throw new TypeError("Rectangle picking requires a stable view object");if(u?.throwIfAborted(),h!==void 0&&(!Number.isSafeInteger(h)||h<4))throw new RangeError("Invalid pick readback budget");if(!f)return{status:"ok",frame:i,items:[],tiles:0,readbackBytes:0,peakReadbackBytes:0,attachmentBytes:0,timings:void 0,mask:void 0};const d=s.viewport??{x:0,y:0,width:c,height:l},m=this.device;if(Math.max(d.width,d.height)>m.limits.maxTextureDimension2D)throw new RangeError("Pick viewport exceeds device limits");const g=e.collect(t,o,"indexed",{width:d.width,height:d.height,view:a.view??o,history:"read"}).filter(J=>!J.culled),v=a.selection&&new Set(a.selection.objects),y=new Map;for(const{object:J,instanceId:Q,instanceHandle:ue}of a.selection?.instances??[]){const A=ue?J instanceof Ss&&J.slotOf(ue):Q;if(!(J instanceof Le)||typeof A!="number"||!Number.isSafeInteger(A)||A<0||A>=J.count)throw RangeError("Invalid or retired instance selection");let D=y.get(J);D||y.set(J,D=new Set),D.add(A)}const w=a.selection?.isolate,x=g.filter(J=>(!w||v.has(J.mesh)||J.mesh instanceof Le&&y.has(J.mesh))&&Qb(J,p)).sort((J,Q)=>Number(J.material.transparent)-Number(Q.material.transparent)),b=x.map(e0),S=x.reduce((J,{mesh:Q},ue)=>J+(b[ue]?.length??(Q instanceof Le?Q.count:1)),0);if(S>4294967295||S*64>m.limits.maxBufferSize)throw new RangeError("Too many pick instances");const M=[0],k=x.filter(J=>J.material instanceof Ot).length;if(k&&(k>254||S>16777215))throw new RangeError("Too many pick rows or leaf cells");const E=new Float32Array(Math.max(1,S)*16),z=x.some(({mesh:J})=>J instanceof qt)?new Float32Array(Math.max(1,S)*5):void 0,R=x.some(J=>!!J.mesh.clipping);if(R&&S*96>Math.min(m.limits.maxBufferSize,m.limits.maxStorageBufferBindingSize))throw new RangeError("Too many clipped pick instances");const B=R?new Float32Array(Math.max(1,S)*24):void 0,P=[],L=new Me().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),C=new Me,j=new Me;for(const[J,{mesh:Q,matrixWorld:ue,group:A}]of x.entries()){C.multiplyMatrices(L,ue);const D=b[J];if(D)for(const{start:O}of D)Q.clipping&&mi(B,P.length*24,Q.clipping,ue),E.set(C.elements,P.length*16),P.push({object:Q,instanceId:null,proxyFaceIndex:O/3});else if(Q instanceof Le)for(let O=0;O<Q.count;O++){if(Q.clipping&&mi(B,P.length*24,Q.clipping,Q.getMatrixAt(O,j).premultiply(ue)),Q instanceof qt){Q.getMatrixAt(O,j).premultiply(ue);const{u:T,v:V,du:N,dv:q,opacity:ee}=Q.face(O,ue,o,j);z.set([T,V,N,q,ee],P.length*5),E.set(j.premultiply(L).elements,P.length*16)}else E.set(Q.getMatrixAt(O,j).premultiply(C).elements,P.length*16);P.push({object:Q,instanceId:O})}else Q.clipping&&mi(B,P.length*24,Q.clipping,ue),E.set(C.elements,P.length*16),P.push({object:Q,instanceId:null,groupIndex:A?.groupIndex,materialIndex:A?.materialIndex})}const I=a.timing?new hh(m):void 0,G=new tv(e.world,i,P,a.consistency);let $;const _=[],K=[d.width,d.height],re=f.x-d.x,X=f.y-d.y;try{$=nw(g,()=>G.dispose()),m.pushErrorScope("validation");let J,Q;try{Q=_e(m,"transient",{size:K,format:"r32uint",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),_.push(Q);const q=_e(m,"transient",{size:K,format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT});_.push(q);const ee=le(m,"parameters",{size:E.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});_.push(ee),m.queue.writeBuffer(ee,0,E);let ne;z&&(ne=le(m,"parameters",{size:z.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),_.push(ne),m.queue.writeBuffer(ne,0,z));let ce;B&&(ce=le(m,"parameters",{size:B.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),_.push(ce),m.queue.writeBuffer(ce,0,B));const ie=m.createCommandEncoder();I?.begin(ie);const se=ie.beginRenderPass({...Ae(ie,"pick"),colorAttachments:[{view:Q.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}],depthStencilAttachment:{view:q.createView(),depthLoadOp:"clear",depthClearValue:1,depthStoreOp:"discard"}});se.setScissorRect(re,X,f.width,f.height),se.setVertexBuffer(1,ee),ne&&se.setVertexBuffer(3,ne);let he=0;for(const[Se,de]of x.entries()){const{geometry:ze,mesh:Z}=de,pe=this.geometries.get(ze),Ue=Z instanceof Le?Z.count:1,{start:Xe,count:Ye}=de.group??ze.drawRange,rt=Ye===1/0?pe.count-Xe:Ye;if(![Xe,rt].every(Fe=>Number.isSafeInteger(Fe)&&Fe>=0&&Fe%3===0)||Xe+rt>pe.count)throw new RangeError("Invalid pick draw range");const Be=de.material,bt=Be.transparent||Be.alphaTest>0,xt=Be instanceof Ot,Lt=Be instanceof Ne&&!!Be.meshProgram.passes.surface,$e=Lt||xt||bt||!!Z.clipping||!!Be.vertexExtension,Mt=this.pipeline(de,$e);if(se.setPipeline(Mt),$e){xt&&M.push(he+1);const Fe=Lt?Be.bindings.layout.write(Be.bindings.values):xt?Yt.write({...Be.bindings.values,history:M.length-1}):new Float32Array(Be.vertexExtension?52:20);!xt&&bt&&Fe.set(rd(de,p)),Be.vertexExtension&&Fe instanceof Float32Array&&ia(Be,Fe,20);const it=le(m,"parameters",{size:Fe.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});_.push(it),m.queue.writeBuffer(it,0,Fe);const ct=[{binding:0,resource:{buffer:it}}];if(bt){const nt=this.textures();if(Be.map&&nt.incomplete(Be.map)||Be.alphaMap&&nt.incomplete(Be.alphaMap))throw new Error("Rectangle picking requires fully uploaded coverage textures");ct.push({binding:1,resource:nt.coverageMap(Be,"map")},{binding:2,resource:nt.sampler(Be.map)},{binding:3,resource:nt.coverageMap(Be,"alphaMap")},{binding:4,resource:nt.sampler(Be.alphaMap)})}Z.clipping&&ct.push({binding:5,resource:{buffer:ce}}),se.setBindGroup(0,m.createBindGroup({layout:Mt.getBindGroupLayout(0),entries:ct})),se.setVertexBuffer(2,this.geometries.surface(ze,pe))}let zt=pe.vertices;if(Z.hasDeformation){const Fe=this.geometries.layout.positionStride/4,it=new Float32Array(pe.position.count*Fe),ct=new fe;for(let nt=0;nt<pe.position.count;nt++)Z.getVertexPosition(nt,ct),it[nt*Fe]=ct.x,it[nt*Fe+1]=ct.y,it[nt*Fe+2]=ct.z;zt=le(m,"deformation",{size:Math.max(4,it.byteLength),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),_.push(zt),m.queue.writeBuffer(zt,0,it)}se.setVertexBuffer(0,zt),pe.indices&&se.setIndexBuffer(pe.indices,pe.index.array instanceof Uint32Array?"uint32":"uint16");const us=b[Se];if(us)for(const Fe of us)pe.indices?se.drawIndexed(Fe.count,1,Fe.start,0,he):se.draw(Fe.count,1,Fe.start,he),he++;else if(w&&Z instanceof Le&&!v.has(Z)){for(const Fe of y.get(Z))pe.indices?se.drawIndexed(rt,1,Xe,0,he+Fe):se.draw(rt,1,Xe,he+Fe);he+=Ue}else pe.indices?se.drawIndexed(rt,Ue,Xe,0,he):se.draw(rt,Ue,Xe,he),he+=Ue}se.end(),I?I.submit(ie,!1):m.queue.submit([ie.finish()])}finally{J=m.popErrorScope()}const ue=await J;if(ue)throw new Error("Pick pass failed: "+ue.message);$.stale()&&G.dispose();const A=I?(await I.latest)?.totalMs??null:null,D=I?performance.now():0,O=v&&{pixels:new Uint8Array(f.width*f.height),selected:new Uint8Array(P.length+1)};O&&P.forEach(({object:q,instanceId:ee},ne)=>{(v.has(q)||ee!==null&&q instanceof Le&&y.get(q)?.has(ee))&&(O.selected[ne+1]=1)});const T=await Zb(m,Q,G,{...f,x:re,y:X},h,u,O,k?M:void 0),V=I?{readbackMs:performance.now()-D,gpuMs:A}:void 0,N=d.width*d.height*8;return G.stale||$.stale()?{...T,attachmentBytes:N,timings:V,status:"stale",items:[],mask:void 0}:{...T,attachmentBytes:N,timings:V,mask:O&&T.status==="ok"?{...f,pixels:O.pixels}:void 0}}finally{I?.dispose(),$?.dispose(),G.dispose();for(const J of _)F(J)}}}const s0=`
${Jh}
${Yt.wgsl}
@group(1) @binding(0) var<uniform> meshParams: Params;
${sc}
struct LeafMotion {
  @builtin(position) position:vec4f,
  @location(0) delta:vec4f,
  @location(1) previous:vec4f,
  @location(2) uv:vec2f,
}
@vertex fn vertexMain(@location(0) pos:vec3f,@location(3) uv:vec4f)->LeafMotion {
  let p=vec4f(bend(pos,uv,meshParams.wind),1.);
  let q=vec4f(bend(pos,uv,meshParams.priorWind),1.);
  let clip=matrices.current*p;
  let delta=matrices.delta*p + matrices.previous*(p-q);
  return LeafMotion(clip+matrices.jitter*clip.w,delta,matrices.previous*q,uv.xy);
}
@fragment fn fragmentMain(input:LeafMotion)->@location(0) vec4f {
  if (!kept(input.uv)) { discard; }
  return screenVelocity(input.delta,input.previous,input.position.w);
}
`;function Oo(r){const e=r&32768?-1:1,t=r>>10&31,s=r&1023,i=t===0?s*2**-24:t===31?s?NaN:1/0:(1+s/1024)*2**(t-15);return e*i}const fi=208,qa=336;function r0(r,e,t){let s=e;const i=new Map,n=r.map(({deformation:a,prior:o=a})=>{if(!(!a||!o))return[a.record,a.joints,a.shape,o.record,o.joints].map(c=>{let l=i.get(c);if(l===void 0){if(c.byteLength>t.maxStorageBufferBindingSize)throw new RangeError("变形速度超过存储绑定上限");l=_t(s,t.minStorageBufferOffsetAlignment),i.set(c,l),s=l+c.byteLength}return{offset:l,size:c.byteLength}})});return{bytes:s,offsets:i,ranges:n}}class Wa{constructor(e,t,s){this.device=e,this.geometries=t,this.textures=s,this.shader=e.createShaderModule({label:"Lumesh velocity",code:Qy}),this.layout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform",hasDynamicOffset:!0}}]})}device;geometries;textures;streams=new WeakMap;pipelines=new Map;shader;layout;rawLayout;poseLayout;surfaces=new Map;leaf;get supportsPose(){const e=this.device.limits;return Math.min(e.maxStorageBuffersPerShaderStage,e.maxStorageBuffersInVertexStage??1/0)>=5}surfaceLayout(e){let t=this.surfaces.get(e);if(!t){const s=[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{minBindingSize:qa}}];e&&s.push({binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:4,visibility:GPUShaderStage.FRAGMENT,sampler:{}}),t=this.device.createBindGroupLayout({entries:s}),this.surfaces.set(e,t)}return t}pipeline(e,t,s,i,n,a,o){const c=e.side,l=e instanceof Ne&&!!e.meshProgram.passes.surface,f=l?JSON.stringify([e.bindings.layout.wgsl,e.meshProgram.passes.surface]):o,u=c+"/"+t+"/"+s+"/"+(n?"leaf":i)+"/"+a+"/"+(e.alphaTest>0)+"/"+(f??"");let h=this.pipelines.get(u);if(!h){const p=l?this.device.createShaderModule({code:ed(e)}):n?this.leaf.shader:a||i||o?this.device.createShaderModule({label:"Lumesh vertex motion",code:Nn(e,a,i)}):this.shader,d=[this.layout];l?d.push(this.rawLayout):n?d.push(this.leaf.layout):i&&d.push(this.poseLayout),o&&d.push(this.surfaceLayout(e.alphaTest>0));const m=[{arrayStride:this.geometries.layout.positionStride,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}];(n||l)&&m.push({arrayStride:48,attributes:[{shaderLocation:3,offset:16,format:"float32x4"}]}),o&&m.push({arrayStride:48,attributes:[{shaderLocation:2,offset:12,format:"float32"},{shaderLocation:3,offset:16,format:"float32x4"}]}),h=this.device.createRenderPipeline({label:"Lumesh velocity "+c+" "+s,layout:this.device.createPipelineLayout({bindGroupLayouts:d}),vertex:{module:p,entryPoint:"vertexMain",buffers:m},fragment:{module:p,entryPoint:"fragmentMain",targets:[{format:s}]},primitive:{frontFace:t?"cw":"ccw",cullMode:c==="double"?"none":c==="front"?"back":"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}}),this.pipelines.size>=256&&this.pipelines.delete(this.pipelines.keys().next().value),this.pipelines.set(u,h)}return h}get count(){return this.pipelines.size}canvas={};resetCanvas(){this.canvas={}}reset(e){e?this.streams.delete(e):this.streams=new WeakMap}encode(e,t,s,i,n={x:0,y:0},a=!1){const o=this.device,c=fi+192,l=_t(fi,o.limits.minUniformBufferOffsetAlignment);let f=l*Math.max(1,t.length);const u=t.some(y=>y.planes)?new Uint32Array(t.length):void 0;if(u){const y=_t(c,o.limits.minUniformBufferOffsetAlignment);f=0;for(const[w,{planes:x}]of t.entries())u[w]=f,f+=x?y:l}const h=t.some(y=>y.deformation)?r0(t,f,o.limits):void 0;let p=h?.bytes??f;const d=new Map,m=new Map;for(const[y,w]of t.entries())w.leaf&&(p=_t(p,o.limits.minUniformBufferOffsetAlignment),d.set(y,p),p+=Yt.size);for(const[y,w]of t.entries())w.vertex&&(p=_t(p,o.limits.minUniformBufferOffsetAlignment),m.set(y,p),p+=qa);const g=new Map;for(const[y,w]of t.entries())if(w.raw){const x=w.raw.byteLength;if(x>o.limits.maxUniformBufferBindingSize)throw new RangeError("原始网格速度参数超出绑定上限");const b=_t(p,o.limits.minUniformBufferOffsetAlignment),S=_t(b+x,o.limits.minUniformBufferOffsetAlignment);g.set(y,[b,S]),p=S+x}if(g.size&&(this.rawLayout??=o.createBindGroupLayout({entries:[0,1].map(y=>({binding:y,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}))})),p>o.limits.maxBufferSize||p>4294967295)throw new RangeError("速度矩阵超过缓冲上限");h&&(this.poseLayout??=o.createBindGroupLayout({entries:[0,1,2,3,4].map(y=>({binding:y,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}))})),d.size&&(this.leaf??={shader:o.createShaderModule({label:"Lumesh leaf velocity",code:s0}),layout:o.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform",minBindingSize:Yt.size}}]})});let v;try{const y=GPUBufferUsage.UNIFORM|(h?GPUBufferUsage.STORAGE:0);v=le(o,"parameters",{size:p,usage:y,mappedAtCreation:!0});const w=new Float32Array(v.getMappedRange());for(const[k,[E,z]]of g){const R=t[k].raw;new Uint8Array(w.buffer,E,R.length).set(R),new Uint8Array(w.buffer,z,R.length).set(t[k].priorRaw??R)}for(const[k,E]of d)new Uint8Array(w.buffer,E,Yt.size).set(t[k].leaf);for(const[k,E]of m){const{item:z,vertex:R,priorVertex:B}=t[k];z.material.alphaTest>0&&w.set(rd(z),E/4),w.set(R.uniforms,E/4+20),w.set((B??R).uniforms,E/4+52)}if(h)for(const[k,E]of h.offsets)w.set(k,E/4);for(const[k,{current:E,previous:z,planes:R,priorPlanes:B}]of t.entries()){const P=(u?.[k]??k*l)/4;if(w.set(E.elements,P),w[P+48]=2*n.x/s.width,w[P+49]=-2*n.y/s.height,R&&(w.set(R,P+fi/4),w.set(B??R,P+fi/4+24)),z){w.set(z.elements,P+16);for(let L=0;L<16;L++)w[P+32+L]=E.elements[L]-z.elements[L]}}v.unmap();const x=k=>o.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:v,size:k}}]}),b=x(fi),S=u&&x(c),M=e.beginRenderPass({...Ae(e,"velocity"),colorAttachments:[{view:s.createView(),loadOp:"clear",storeOp:"store",clearValue:[2,2,0,0]}],depthStencilAttachment:{view:i.createView(),depthLoadOp:"clear",depthClearValue:1,depthStoreOp:a?"store":"discard"}});for(const[k,{item:E}]of t.entries()){const z=this.geometries.get(E.geometry),{start:R,count:B}=E.group??E.geometry.drawRange,P=Math.min(B,z.count-R);if(P<3)continue;const L=h?.ranges[k],C=d.get(k);M.setPipeline(this.pipeline(E.material,E.matrixWorld.determinant()<0,s.format,!!L,C!==void 0,!!t[k].planes,t[k].vertex?.key)),M.setBindGroup(0,t[k].planes?S:b,[u?.[k]??k*l]);const j=g.get(k);j&&(M.setBindGroup(1,o.createBindGroup({layout:this.rawLayout,entries:j.map((G,$)=>({binding:$,resource:{buffer:v,offset:G,size:t[k].raw.byteLength}}))})),M.setVertexBuffer(1,this.geometries.surface(E.geometry,z))),C!==void 0&&(M.setBindGroup(1,o.createBindGroup({layout:this.leaf.layout,entries:[{binding:0,resource:{buffer:v,offset:C,size:Yt.size}}]})),M.setVertexBuffer(1,this.geometries.surface(E.geometry,z))),L&&M.setBindGroup(1,o.createBindGroup({layout:this.poseLayout,entries:L.map((G,$)=>({binding:$,resource:{buffer:v,...G}}))}));const I=m.get(k);if(I!==void 0){const G=E.material,$=[{binding:0,resource:{buffer:v,offset:I,size:qa}}];if(G.alphaTest>0){const _=this.textures();$.push({binding:1,resource:_.coverageMap(G,"map")},{binding:2,resource:_.sampler(G.map)},{binding:3,resource:_.coverageMap(G,"alphaMap")},{binding:4,resource:_.sampler(G.alphaMap)})}M.setBindGroup(L?2:1,o.createBindGroup({layout:this.surfaceLayout(G.alphaTest>0),entries:$})),M.setVertexBuffer(1,this.geometries.surface(E.geometry,z))}M.setVertexBuffer(0,z.vertices),z.indices&&z.index?(M.setIndexBuffer(z.indices,z.index.array instanceof Uint16Array?"uint16":"uint32"),M.drawIndexed(P,1,R)):M.draw(P,1,R)}return M.end(),v}catch(y){throw F(v),y}}async capture(e,t,s,i,n,a,o,c){const l=this.device,f=_t(o*4,256),u=f*c;if(u>l.limits.maxBufferSize)throw new RangeError("速度场超过回读上限");const h=a??this.canvas;let p=this.streams.get(n);p||this.streams.set(n,p=new WeakMap);let d=p.get(h);d||p.set(h,d=new Vn);const{draws:m,unsupportedIds:g,commit:v}=d.prepare(e,t,s,i,o,c,this.supportsPose),y=new Float32Array(o*c*2),w=new Uint8Array(o*c),x=m.map(({item:z,entity:R,reason:B})=>({sourceId:z.id,instanceId:z.instanceId,slot:R.slot,generation:R.generation,reason:B})),b={width:o,height:c,data:y,valid:w,unsupportedIds:g,sources:x};if(!m.length)return v(),b;let S,M,k,E;try{S=_e(l,"targets",{size:[o,c],format:"rg16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),M=_e(l,"targets",{size:[o,c],format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT}),E=le(l,"readback",{size:u,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});const z=l.createCommandEncoder();if(k=this.encode(z,m,S,M),z.copyTextureToBuffer({texture:S},{buffer:E,bytesPerRow:f},[o,c]),l.queue.submit([z.finish()]),v(),await E.mapAsync(GPUMapMode.READ),this.streams.get(n)!==p||!a&&this.canvas!==h)throw new Error("历史已重置，速度回读已取消");const R=new Uint16Array(E.getMappedRange());for(let B=0;B<c;B++)for(let P=0;P<o;P++){const L=B*f/2+2*P,C=Oo(R[L]),j=Oo(R[L+1]);if(!(Math.abs(C)<=1&&Math.abs(j)<=1))continue;const I=B*o+P;w[I]=1,y[2*I]=C,y[2*I+1]=j}return b}finally{F(E),F(k),F(M),F(S)}}dispose(){this.streams=new WeakMap,this.pipelines.clear(),this.surfaces.clear()}}const i0=`
@group(0) @binding(0) var hdr:texture_2d<f32>;
@group(0) @binding(1) var<storage,read_write> bins:array<atomic<u32>,512>;
@group(0) @binding(2) var<storage,read_write> meter:vec4f;
@group(0) @binding(3) var<uniform> weight:f32;
var<workgroup> tile:array<atomic<u32>,512>;

@compute @workgroup_size(16,16)
fn histogram(@builtin(global_invocation_id) id:vec3u,@builtin(local_invocation_index) lane:u32) {
  let size=textureDimensions(hdr);
  let grid=min(size,vec2u(256u));
  if (all(id.xy<grid)) {
    let xy=((id.xy*2u+1u)*size)/(grid*2u);
    let rgb=textureLoad(hdr,vec2i(xy),0).rgb;
    let y=dot(rgb,vec3f(.2126,.7152,.0722));
    if (y>=0. && y<=65504.) {
      let level=(clamp(log2(max(y,1./65536.)),-16.,16.)+16.)/32.;
      let index=min(255u,u32(level*256.));
      atomicAdd(&tile[index],1u);
      atomicAdd(&tile[index+256u],u32(round(level*65535.)));
    }
  }
  workgroupBarrier();
  let n=atomicLoad(&tile[lane]);
  if (n>0u) {
    atomicAdd(&bins[lane],n);
    atomicAdd(&bins[lane+256u],atomicLoad(&tile[lane+256u]));
  }
}

@compute @workgroup_size(1)
fn adapt() {
  var total=0u;
  for (var i=0u;i<256u;i++) { total+=atomicLoad(&bins[i]); }
  let low=f32(total)*.02;
  let high=f32(total)-low;
  var rank=0.;
  var sum=0.;
  for (var i=0u;i<256u;i++) {
    let n=f32(atomicLoad(&bins[i]));
    if (n>0.) {
      let retained=max(0.,min(rank+n,high)-max(rank,low));
      let mean=f32(atomicLoad(&bins[i+256u]))/n*(32./65535.)-16.;
      sum+=retained*mean;
      rank+=n;
    }
  }
  var goal=meter.x;
  if (total>0u) { goal=clamp(.18/exp2(sum/(high-low)),1./64.,64.); }
  meter=vec4f(mix(meter.x,goal,weight),goal,f32(total),0.);
}
`;class n0{constructor(e){this.device=e;const t=e.createShaderModule({label:"Lumesh HDR metering",code:i0}),s=i=>e.createComputePipeline({layout:"auto",label:"Lumesh exposure "+i,compute:{module:t,entryPoint:i}});this.histogram=s("histogram"),this.adapt=s("adapt"),this.weight=le(e,"parameters",{size:4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}device;streams=new Set;histogram;adapt;weight;disposed=!1;release(e){e.retired=!0,!(e.active||!this.streams.delete(e))&&(e.unsubscribe?.(),F(e.buffer))}reset(e,t){for(const s of this.streams)(!e||e===s.view)&&(!t||!s.target&&t(s.view))&&this.release(s)}find(e,t){for(const s of this.streams)if(s.view===e&&s.target===t&&!s.retired)return s}begin(e,t,s,i,n,a,o){if(this.disposed)throw Error("曝光通道已释放");const c=this.find(e,t);if(c?.active)throw Error("曝光视图重复提交");const l=c&&c.scene===s&&c.camera===i&&(o||c.region===n),f=!!l&&o;let u;return{frozen:f,insert:(h,p,d)=>{if(this.disposed)throw Error("曝光通道已释放");if(u)throw Error("曝光重复测量");if(l&&c)u=c;else{const g=le(this.device,"history",{size:16,mappedAtCreation:!0,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_SRC});new Float32Array(g.getMappedRange()).set([1,1,0,0]),g.unmap();const v={view:e,target:t,scene:s,camera:i,region:n,buffer:g,frame:0,active:!1,retired:!1};v.unsubscribe=t?.onDispose(()=>this.release(v)),this.streams.add(v),u=v}u.active=!0;const{buffer:m}=u;return f||(h.add("exposureHistogram",[d],{exposureBins:null},(g,v)=>{const y=v("exposureBins"),w=g(d);p.clearBuffer(y,0,2048);const x=p.beginComputePass(Ae(p,"exposureHistogram"));x.setPipeline(this.histogram),x.setBindGroup(0,this.device.createBindGroup({layout:this.histogram.getBindGroupLayout(0),entries:[{binding:0,resource:w.createView()},{binding:1,resource:{buffer:y,size:2048}}]})),x.dispatchWorkgroups(Math.ceil(Math.min(256,w.width)/16),Math.ceil(Math.min(256,w.height)/16)),x.end()},{storage:{id:"exposureBins",bytes:2048}}),h.add("exposureAdapt",["exposureBins"],{exposureValue:null},(g,v)=>{this.device.queue.writeBuffer(this.weight,0,new Float32Array([a]));const y=p.beginComputePass(Ae(p,"exposureAdapt"));y.setPipeline(this.adapt),y.setBindGroup(0,this.device.createBindGroup({layout:this.adapt.getBindGroupLayout(0),entries:[{binding:1,resource:{buffer:v("exposureBins"),size:2048}},{binding:2,resource:{buffer:m}},{binding:3,resource:{buffer:this.weight}}]})),y.dispatchWorkgroups(1),y.end()})),m},finish:h=>{if(u){if(u.active=!1,u.retired||(o||!h)&&!u.frame)this.release(u);else if(h&&!o){c&&c!==u&&this.release(c),u.frame++,this.streams.delete(u),this.streams.add(u);for(const p of this.streams){if(this.streams.size<=64)break;p.active||this.release(p)}}u=void 0,this.disposed&&!this.streams.size&&F(this.weight)}}}}async read(e,t,s){const i=this.find(t,s);if(!i||i.camera!==e||!i.frame)return null;const n=i.frame,a=le(this.device,"readback",{size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const o=this.device.createCommandEncoder();if(o.copyBufferToBuffer(i.buffer,0,a,0,16),this.device.queue.submit([o.finish()]),await a.mapAsync(GPUMapMode.READ),i.retired)throw Error("曝光历史已失效");const[c,l,f]=new Float32Array(a.getMappedRange());return{frame:n,multiplier:c,goal:l,samples:f}}finally{F(a)}}dispose(){this.disposed=!0,this.reset(),this.streams.size||F(this.weight)}}class Ic{constructor(e,t){if(this.size=e,Hf(e),!(t instanceof Float32Array)||t.length!==3*e**3)throw new RangeError("LUT 需要每格三个 Float32 RGB 分量");if(this.#e=new Float32Array(t),!this.#e.every(s=>s>=0&&s<=1))throw new RangeError("LUT 数据必须在 0～1 之间");Object.freeze(this)}size;#e;static identity(e=17){Hf(e);const t=new Float32Array(3*e**3);let s=0;for(let i=0;i<e;i++)for(let n=0;n<e;n++)for(let a=0;a<e;a++)t[s++]=a/(e-1),t[s++]=n/(e-1),t[s++]=i/(e-1);return new Ic(e,t)}toArray(){return this.#e.slice()}}function Hf(r){if(!Number.isInteger(r)||r<2||r>65)throw new RangeError("LUT 边长必须是 2～65 之间的整数")}const ui=256,$a=-16,Yf=16,a0=.02,o0=.18;function Ld(r,e=2){if(!Number.isFinite(r)||r<0)throw new RangeError("无效的曝光时间步长");if(!Number.isFinite(e)||e<=0)throw new RangeError("无效的曝光适配速率");return-Math.expm1(-e*r)}class sx{constructor(e=2){if(this.ratePerSecond=e,!Number.isFinite(e)||e<=0)throw new RangeError("无效的曝光适配速率")}ratePerSecond;counts=new Uint32Array(ui);sums=new Float64Array(ui);value=1;reset(){this.value=1}measure(e){this.counts.fill(0),this.sums.fill(0);let t=0;for(let c=0;c<e.length;c++){const l=e[c];if(!Number.isFinite(l)||l<0)continue;const f=Math.min(Yf,Math.max($a,Math.log2(l))),u=Math.min(ui-1,Math.floor((f-$a)*ui/(Yf-$a)));this.counts[u]++,this.sums[u]+=f,t++}if(!t)return null;const s=t*a0,i=t-s;let n=0,a=0;for(let c=0;c<ui&&n<i;c++){const l=this.counts[c];if(!l)continue;const f=Math.min(n+l,i)-Math.max(n,s);f>0&&(a+=this.sums[c]*(f/l)),n+=l}const o=o0/2**(a/(i-s));return Math.max(1/64,Math.min(64,o))}update(e,t,s){if(s!==void 0){if(!Number.isFinite(s)||s<0)throw new RangeError("无效的固定曝光");return this.value=s,this.value}const i=Ld(t,this.ratePerSecond);if(!e||!t)return this.value;const n=this.measure(e);return n===null?this.value:(this.value=this.value*(1-i)+n*i,this.value)}}function Xf(r){if(!Number.isFinite(r)||r>1||r!==0&&r<2**-126)throw new RangeError("调色和暗角强度必须在 0～1 之间")}class Ud{shadowLayout="uniform";environmentLighting;optimizations={reuseTargets:!0,cacheDrawState:!0,specializeForward:!0,nativeInstances:!0,sparseUploads:!0};setOptimizations(e){for(const[t,s]of Object.entries(e))if(!Object.hasOwn(this.optimizations,t)||typeof s!="boolean")throw new TypeError("无效渲染优化选项 "+t);Object.assign(this.optimizations,e)}batching="none";culling="none";lightCulling="none";maxLightsPerCluster=64;maxBatchBytes=64*1024*1024;gpuTiming=!1;reusePoses=!1;maxPipelines=256;memoryBudgetBytes=1/0;maxTaaHistoryBytes=256*1024*1024;maxTransientBytes=1/0;setBatching(e,t=this.maxBatchBytes){if(!["none","instance","static","auto"].includes(e)||!Number.isSafeInteger(t)||t<0)throw new RangeError("无效合批模式或预算");this.batching=e,this.maxBatchBytes=t}setLightCulling(e,t=this.maxLightsPerCluster){if(!["none","clustered"].includes(e)||!Number.isSafeInteger(t)||t<1||t>4294967295)throw new RangeError("无效分簇模式或灯表容量");this.lightCulling=e,this.maxLightsPerCluster=t}setCulling(e){if(!["none","indexed","frustum"].includes(e))throw new RangeError("无效剔除模式");this.culling=e}transparency="sorted";peelLayers=4;transmissionLayers=1;setTransmissionLayers(e){if(!Number.isInteger(e)||e<1||e>8)throw new RangeError("透射快照层数应为 1～8 的整数");this.transmissionLayers=e}setTransparency(e,t=this.peelLayers){if(!["sorted","weighted","peel"].includes(e)||!Number.isInteger(t)||t<1||t>8)throw new RangeError("无效透明模式或剥离层数，层数应为 1～8 的整数");this.transparency=e,this.peelLayers=t}path="forward";antialias="none";alphaToCoverage=!1;specularAA=!1;specularOverrides;analyticLines=!1;temporalFilter="classic";taaPrefilter=!0;taaReactive="off";gtao="off";ssr="off";motionBlur=0;exposureWeight=null;setAutoExposure(e){tf(this.post,e!==null),this.exposureWeight=e===null?null:Ld(e.deltaSeconds,e.ratePerSecond)}grade=null;falloff=0;get colorGrading(){return this.grade}get vignette(){return this.falloff}setColorGrading(e,t){if(e!==null&&!(e instanceof Ic))throw new TypeError("调色需要 ColorLUT 或 null");Xf(t),this.grade=e&&t>0?{lut:e,strength:t}:null}setVignette(e){Xf(e),this.falloff=e}lens=null;get dof(){return this.lens}setDepthOfField(e){if(e===null){this.lens=null;return}const{focusDistance:t,aperture:s}=e;if(!Number.isFinite(t)||!Number.isFinite(Math.fround(t))||t<2**-126||!Number.isFinite(s)||s!==0&&s<2**-126||s>16)throw new RangeError("景深对焦距离必须为正有限浮点数，光圈半径范围为 0～16 像素");this.lens=s===0?null:Object.freeze({focusDistance:t,aperture:s})}alpha=!1;explicitHDR=!1;passes=new xp;get hdr(){return this.baseHDR||this.transparency!=="sorted"}get baseHDR(){return this.alpha||this.explicitHDR||this.viewEffects}get canResolveMSAA(){return this.antialias==="msaa4"&&!this.explicitHDR&&!this.alpha&&this.path==="forward"&&this.transparency==="sorted"&&!this.passes.size&&!this.motionBlur&&!this.dof&&!this.grade&&!this.falloff&&this.exposureWeight===null&&this.gtao==="off"&&this.ssr==="off"}get canFuseTemporalOutput(){return!ef(this.post)&&Ln.indexOf(this.post.toneMapping)<3&&this.antialias==="taa"&&this.temporalFilter==="stable"&&!this.taaPrefilter&&!this.alpha&&!this.passes.size&&!this.motionBlur&&!this.dof&&!this.colorGrading&&!this.vignette&&this.exposureWeight===null&&!this.post.bloom&&this.taaReactive!=="debug"}get canFuseUntonemappedSRGB(){return!this.alpha&&this.path==="forward"&&!this.viewEffects&&this.transparency==="sorted"&&this.post.toneMapping==="none"&&this.post.transparentBlend==="srgb"&&!this.post.ao&&!this.post.bloom&&!this.post.fxaa}get canFuseACES(){return!ef(this.post)&&!this.alpha&&this.path==="forward"&&!this.viewEffects&&this.transparency==="sorted"&&this.post.toneMapping==="aces"&&!this.post.ao&&!this.post.bloom&&!this.post.fxaa}get viewEffects(){return this.antialias!=="none"||this.gtao!=="off"||this.ssr!=="off"||this.motionBlur>0||this.exposureWeight!==null||!!this.dof||!!this.grade||this.falloff>0||this.passes.size>0}set hdr(e){this.explicitHDR=e}maxGBufferBytes=1/0;post={ao:!1,bloom:!1,fxaa:!1,toneMapping:"none"};setPath(e){if(e!=="forward"&&e!=="deferred")throw new TypeError("无效渲染路径");this.path=e,this.hdr=!0}setAntialias(e){if(e!=="none"&&e!=="fxaa"&&e!=="msaa4"&&e!=="taa"&&e!=="smaa"&&e!=="ssaa")throw new TypeError("无效抗锯齿模式");this.antialias=e,this.post.fxaa=e==="fxaa"}setPost(e){const t={...this.post,...e};if(t.transparentBlend!==void 0&&t.transparentBlend!=="linear"&&t.transparentBlend!=="srgb")throw new TypeError("无效透明混合空间");if(![t.ao,t.bloom,t.fxaa].every(s=>typeof s=="boolean")||!Ln.includes(t.toneMapping))throw new TypeError("无效后处理参数");tf(t,this.exposureWeight!==null),this.post=t,t.fxaa?this.antialias="fxaa":this.antialias==="fxaa"&&(this.antialias="none"),this.hdr=!0}}const hi="depth32float",_a=r=>r==="rgba16float"?[]:[r+"-srgb"];class c0{constructor(e,t=new Ud,s=1){this.device=e,this.options=t,this.deviceGeneration=s,this.memory=new cv(e),this.timer=new hh(e),this.geometries=new wv(e),this.basicBindings=pv(e.limits),this.stride=this.basicBindings.dynamicStride("params"),this.basicCode=gv(this.basicBindings.wgsl),this.shader=e.createShaderModule({label:"Lumesh Basic",code:this.basicCode}),this.layout=e.createBindGroupLayout(this.basicBindings.groups[0])}device;options;deviceGeneration;memory;timer;forward;instances;hiz;velocity;targets=new Map;versions=new mp;targetNormals=new WeakMap;targetDepth=new WeakMap;targetBytes=0;list=new vp;get sceneWorld(){return this.list.world}geometries;shader;layout;pipelines=new Map;stride;basicBindings;basicCode;tints=new gh;uniforms;group;depths=[];regions=[];warmAttachments=new Map;warmDone;staging=new Float32Array(0);pipeline(e,t,s=!1){const i=(s?"depth":e)+"/"+t;let n=this.pipelines.get(i);return n||(n=this.device.createRenderPipeline({label:"Lumesh Basic "+i,layout:this.device.createPipelineLayout({bindGroupLayouts:[this.layout]}),vertex:{module:this.shader,entryPoint:"vertexMain",buffers:this.geometries.layout.buffers},fragment:s?void 0:{module:this.shader,entryPoint:"fragmentMain",targets:[{format:e}]},primitive:{topology:"triangle-list",frontFace:t,cullMode:"back"},depthStencil:{format:hi,depthWriteEnabled:!0,depthCompare:"less"}}),this.pipelines.set(i,n)),n}reserve(e){const t=e*this.stride;if(!(t<=this.staging.byteLength&&(t===0||this.staging.byteLength<=Math.max(65536,t*4)))){if(t>this.device.limits.maxBufferSize||t>4294967295)throw new RangeError("当前绘制列表超出 Uniform 缓冲上限");this.basicBindings.dynamicOffsets(0,{params:{offset:t-this.stride,bufferSize:t}}),F(this.uniforms),this.uniforms=le(this.device,"parameters",{size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=this.device.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:this.uniforms,size:go}}]}),this.staging=new Float32Array(t/4)}}makeDepth(e,t,s=!1){return _e(this.device,"targets",{size:[e,t],format:hi,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|(s?GPUTextureUsage.COPY_SRC:0)})}attachment(e,t,s,i,n){const a=e.findIndex(c=>c.width===t&&c.height===s&&c.format===i),o=a<0?n():e.splice(a,1)[0];for(e.push(o);e.length>2||e.length>1&&this.memory.liveBytes>this.options.memoryBudgetBytes;)F(e.shift());return o}warmAttachment(e,t,s,i,n){const a=e+"/"+t+"x"+s+"/"+i,o=this.warmAttachments.get(a);if(o)return o;const c=n();return this.warmAttachments.set(a,c),queueMicrotask(()=>{this.warmAttachments.get(a)===c&&(this.warmAttachments.delete(a),F(c,this.warmDone),this.warmAttachments.size||(this.warmDone=void 0))}),c}releaseDepth(){for(const e of this.depths)F(e);for(const e of this.regions)F(e);this.depths.length=this.regions.length=0}history;exposure;resetExposure(){this.exposure?.dispose(),this.exposure=void 0}readAutoExposure(e,t,s){return this.exposure?.read(e.id,t,s)??null}temporal;motionHistory;resetMotionHistory(){this.motionHistory?.reset()}resetTemporalAA(){this.temporal?.reset()}sharedViews=new WeakSet;resetCanvasHistory(){const e=t=>!this.sharedViews.has(t);this.exposure?.reset(void 0,e),this.motionHistory?.resetCanvas(),this.temporal?.reset(void 0,e),this.velocity?.resetCanvas(),this.history?.resetWhere(t=>!t.target&&e(t.view))}resetHistory(e){this.forward?.resetVolume(),this.exposure?.reset(e),this.motionHistory?.reset(e),this.temporal?.reset(e),this.history?.reset(e),this.velocity?.reset(e)}picking;pickRectangle(e,t,s,i,n){return this.picking??=new t0(this.device,this.geometries,()=>this.forwardPass().textures),this.picking.pick(this.list,e,t,s,i,n)}captureVelocity(e,t,s,i,n,a,o){return this.velocity??=new Wa(this.device,this.geometries,()=>this.forwardPass().textures),this.velocity.capture(e,t,this.list,s,i,n?.textures[0]??null,a,o)}getTarget(e){const[t,s]=e.textures,i=e.depthTexture,n=this.targets.get(t);if(n)return n.texture;const{width:a,height:o,format:c,byteLength:l}=e;if(Math.max(a,o)>this.device.limits.maxTextureDimension2D)throw new RangeError("离屏尺寸超过设备限制");const f=()=>_e(this.device,"targets",{size:[a,o],format:c,viewFormats:_a(c),usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}),u=f(),h=()=>{F(this.targetDepth.get(u)),this.targetDepth.delete(u),F(this.targetNormals.get(u)),this.targetNormals.delete(u),F(u)};try{s&&this.targetNormals.set(u,f()),i&&this.targetDepth.set(u,this.makeDepth(a,o,!0))}catch(m){throw h(),m}this.targetBytes+=l;const p=()=>{d(),this.targets.delete(t)&&(this.versions.delete(t),s&&this.versions.delete(s),i&&this.versions.delete(i),this.targetBytes-=l,h())},d=e.onDispose(p);return this.targets.set(t,{texture:u,version:0,release:p}),u}markTargetWritten(e,t){const s=this.targets.get(e.textures[0]);if(s?.texture!==t)throw new Error("离屏目标 "+e.id+" 已更换，无法写入");s.version++}getTargetVersion(e){return this.versions.pin(e,this.targets.get(e.target.textures[0])?.version,this.deviceGeneration)}resolveTargetTexture(e){const t=this.targets.get(e.target.textures[0]),s=this.versions.resolve(e,t?.version),i=t.texture;return s.attachment==="depth"?this.targetDepth.get(i):s.attachment===1?this.targetNormals.get(i):i}get invalidatedTargetIds(){return Array.from(this.targets.keys(),e=>e.target.id)}readTransparencyRemainingPixels(){if(!this.forward)throw Error("无可回读的透明剥离帧");return this.forward.readTransparencyRemainingPixels()}get pendingTextureIds(){return this.forward?.textures.pendingTextureIds??[]}colorAttachment(e,t){if(!Number.isInteger(t)||t<0||t>=e.textures.length)throw new RangeError("无效离屏颜色附件索引 "+t);return e.textures[t]}async readTarget(e,t=0){const s=this.colorAttachment(e,t);if(s.format!=="rgba8unorm")throw new TypeError("浮点离屏目标请使用 readRenderTargetHDR");return this.readCurrent(s,i=>this.readPixels(i))}async readTargetHDR(e,t=0){const s=this.colorAttachment(e,t);if(s.format!=="rgba16float")throw new TypeError("RGBA8 离屏目标请使用 readRenderTargetPixels");return this.readCurrent(s,i=>this.readHDRPixels(i))}async readTargetDepth(e){if(!e.depthTexture)throw new TypeError("离屏目标未启用 depth32float 深度附件");return this.readCurrent(e.depthTexture,t=>this.readDepthPixels(t))}async readCurrent(e,t){const s=this.resolveTargetTexture(e),i=this.targets.get(e.target.textures[0]),n=await t(s);if(i!==this.targets.get(e.target.textures[0]))throw new Error("离屏目标 "+e.target.id+" 已更换，回读已取消");return n}readClusterStats(){return this.forward?.clusters.read()??null}prepareCellAsset({geometry:e,material:t}){if(!t.map)throw new TypeError("分区资源缺少颜色贴图");const s=this.forwardPass().textures,i=this.geometries.uploaded+s.uploaded,n=this.geometries.get(e);return this.geometries.surface(e,n),s.get(t.map,!1,"map"),this.geometries.uploaded+s.uploaded-i}forwardPass(){return this.forward??=new Cb(this.device,e=>this.resolveTargetTexture(e),this.options.shadowLayout)}scheduleTexture(e,t){return this.forwardPass().textures.schedule(e,t)}async setFullscreenPass(e){const t=await this.forwardPass().setFullscreenPass(e);return t&&e&&(this.options.hdr=!0),t}validateExtension(e,t){return this.forwardPass().validateExtension(e,t)}publishPipelines(e){this.forwardPass().publishPipelines(e,this.options.maxPipelines)}drawView(e,t,s,i,n,a=void 0,o=null,c){const l=c?.computed,f=Kt.get(this.device);f&&(f.width=s.width,f.height=s.height,i&&(f.viewport=[i.x,i.y,i.width,i.height]),n&&(f.scissor=[n.x,n.y,n.width,n.height]));const u=this.targetNormals.has(s),h=u||this.targetDepth.has(s),p=B=>!B||B.x===0&&B.y===0&&B.width===s.width&&B.height===s.height;if((h||l)&&(!p(i)||!p(n)))throw new RangeError((l?"计算实例":u?"MRT":"持久深度附件")+"仅支持完整视口与裁剪矩形");if(h||l||!i&&!n)return this.draw(e,t,s,!1,s,a,o,"",c);const d={x:0,y:0,width:s.width,height:s.height},{x:m,y:g,width:v,height:y}=i??d,w=n??d,x=Math.max(m,w.x),b=Math.max(g,w.y),S=Math.min(m+v,w.x+w.width,s.width),M=Math.min(g+y,w.y+w.height,s.height);if(x>=S||b>=M)return;if(Math.max(v,y)>this.device.limits.maxTextureDimension2D)throw new RangeError("视口超过设备上限");const k=s.format,E=this.attachment(this.regions,v,y,k,()=>_e(this.device,"targets",{size:[v,y],format:k,viewFormats:_a(k),usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC|(k==="rgba16float"?GPUTextureUsage.TEXTURE_BINDING:0)})),z=this.draw(e,t,E,!1,s,a,o,[m,g,x,b,S,M].join(","),c),R=this.device.createCommandEncoder();return R.copyTextureToTexture({texture:E,origin:[x-m,b-g]},{texture:s,origin:[x,b]},[S-x,M-b]),this.device.queue.submit([R.finish()]),z.passes.push("viewport"),z}draw(e,t,s,i=!1,n=s,a=void 0,o=null,c="",l,f=!1,u){u||this.memory.flushWarm();const{computed:h,visibility:p,batches:d}=l??{};if(h&&l?.mixed&&h.drawCount===0){const M=this.device.createCommandEncoder();return h.job.dispatch(M),h.job.copy(M),this.device.queue.submit([M.finish()]),this.draw(e,t,s,i,n,a,o,c,void 0,f)}const m=l?.renderScale??1,g=Math.round(s.width*m),v=Math.round(s.height*m),y=s.format;m!==1&&(c="taau/"+g+"x"+v);const w=this.list.collect(e,t,h||p?.enabled||d?"none":this.options.culling,{width:g,height:v,view:a??t,history:!i},o?.textures[0]);let x=this.list.stats.culled?w.filter(M=>!M.culled||M.mesh.castShadow):w;if(h&&l?.mixed){const M=h.write.mesh,{geometry:k,material:E}=M;if(x.some(z=>z.mesh===M)||!k.boundingBox||M.castShadow||E.transparent)throw new Error("Invalid computed overlay");x=[...x,{mesh:M,geometry:k,material:E,id:M.id,bounds:k.boundingBox,matrixWorld:new Me}]}if(l&&!l.renderScale&&x.some(M=>M.mesh.clipping))throw new Error("裁切视图暂不支持计算实例、间接绘制或 Hi-Z，请使用普通 render");!i&&!this.options.hdr&&y!=="rgba16float"&&!x.some(M=>!M.culled&&yt(M.material))&&this.forward?.releaseTransientTargets();const b=this.targetDepth.get(s),S=u?this.warmAttachment("depth",g,v,hi,()=>this.makeDepth(g,v)):i?this.makeDepth(g,v):b??this.attachment(this.depths,g,v,hi,()=>this.makeDepth(g,v));try{return this.drawPrepared(e,t,s,i,n,a,o,c,l,x,S,b,f,u)}finally{i&&!u&&F(S)}}drawPrepared(e,t,s,i,n,a,o,c,l,f,u,h,p,d){const{computed:m,occlusion:g,visibility:v,batches:y}=l??{},{width:w,height:x}=u,b=s.format,S=[];if(y)for(const V of f){const N=V.mesh instanceof Le&&y.get(V.mesh);N&&(N.report.candidates=N.mesh.count,N.enabled&&(N.report.reason="unsupported-path"),S.push(N))}const M=S.length>0&&S.length===f.length&&new Set(S).size===S.length,k=M&&S.some(V=>V.cellAsset),E=k&&S.some(({cellAsset:V},N)=>{const{geometry:q,material:ee}=f[N];return V?!og(V,q,ee):!!ee.map}),z=!!(m&&l?.mixed)||p||s.format==="rgba16float"||this.options.hdr||E||this.options.lightCulling!=="none"||Tb(e,f,k),R=this.options.batching,B=!!m||this.list.hasInstances&&f.some(V=>V.mesh instanceof Le);g&&(g.report.reason=g.selected.size?"unsupported-path":"disabled",g.report.candidates=f.filter(V=>!g.selected.has(V.mesh)).length,(!g.selected.size||z||B||R!=="none")&&this.hiz?.dispose());const P=!l?.preproject&&!z&&(B||R==="instance"||R==="auto")&&!this.list.lights(t).length&&(M?f.every(V=>Of([V],t)):Of(f,t));if(v&&f.some(V=>V.mesh===v.mesh)&&(v.report.candidates=v.mesh.count,v.enabled&&(v.report.reason="unsupported-path")),m&&!l?.mixed&&(!P||f.length!==1||f[0].mesh!==m.write.mesh))throw new Error("计算实例需要单个可见的白色 MeshBasicMaterial 实例网格，关闭灯光、抗锯齿、后处理和 HDR");if(!P&&!i&&this.instances&&(this.instances.dispose(),this.instances=void 0),z||(B||R!=="none")&&!P){const V=this.forwardPass(),N=this.options.passes.size&&s.format!=="rgba16float"?(this.history??=new Bd(this.device,this.options.passes)).begin(w,x,a??t,o,c,i):void 0,q=this.options.exposureWeight,ee=q!==null&&s.format!=="rgba16float"?(this.exposure??=new n0(this.device)).begin(a??t,o,e.id,t.id,c,q,i):void 0,ne=ee?{acquire:(N??Do).acquire,exposure:ee}:N??Do;this.geometries.uploaded=0;try{const ce=B?performance.now():0,ie=B&&!i&&!V.replacesScene;let se;if(ie&&(!l||l.renderScale)&&this.options.optimizations.nativeInstances&&!this.targetNormals.has(s))for(const{mesh:$e,material:Mt}of f){if(!($e instanceof Le)||!$e.count||Mt.transparent||Mt.customRasterState||!Mt.depthWrite||!Mt.depthTest||!bd(Mt))continue;se??=new Map;const zt=new wi($e,this.deviceGeneration,{});zt.report.candidates=$e.count,se.set($e,zt)}const he=l?.mixed?y:se,Se=ie&&he?Kw(f,he,this.options):void 0,de=Se?.frames??(M&&!l?.mixed?S:v?[v]:[]),ze=!!se||!!l?.preproject,Z=ie&&V.planInstances(Se?.items??f,de,this.options,!!Se,ze)?de:void 0;if(m&&!Z?.some($e=>$e.computed===m))throw new Error("Computed overlay requires a compatible forward visibility pass and sufficient budget");const pe=Z?.length??0;let Ue=0;if(B)for(const $e of f)$e.mesh instanceof Le&&Ue++;Ue-=pe;const Xe=Ue>0,Ye=B?performance.now():0,rt=Ye-ce,Be=Xe?hu(f,t,Z?Se?.indirect:void 0):f,bt=Xe?performance.now()-Ye:0,xt=($e,Mt)=>V.draw(e,t,Be,this.list.lights(t),s,u,this.geometries,this.options,this.timer,i,n,ne,$e,this.targetNormals.get(s),Mt,Z,ze,!i&&!o,p,a??o??t,d);let Lt;return this.options.antialias==="taa"||this.options.antialias==="ssaa"?(this.temporal??=new Xb(this.device,this.velocity??=new Wa(this.device,this.geometries,()=>this.forwardPass().textures),this.options.maxTaaHistoryBytes),Lt=this.temporal.draw(e,t,this.list,Be,s,a,o,c,i,V.replacesScene,this.options.taaReactive,xt,this.options.antialias==="ssaa",this.options.temporalFilter==="stable",this.options.taaPrefilter,this.options.canFuseTemporalOutput&&!p&&!V.hasCustomScreen?{width:w,height:x,tone:this.options.post.toneMapping,scaled:!!l?.renderScale}:void 0)):this.options.motionBlur>0?(this.motionHistory??=new Kb(this.velocity??=new Wa(this.device,this.geometries,()=>this.forwardPass().textures),this.sharedViews),Lt=this.motionHistory.draw(e,t,this.list,Be,s,a,o,c,i,V.replacesScene||this.options.ssr==="debug",$e=>xt(void 0,$e))):Lt=xt(),N?.finish(!0),ee?.finish(!0),{...Lt,instancePlanMs:rt,instanceExpandMs:bt,nativeInstanceBatches:pe,expandedInstanceBatches:Ue,...this.list.stats,...this.resources()}}catch(ce){throw N?.finish(!1),ee?.finish(!1),V.clearBatchData(i),ce}finally{i&&V.releaseCaptureGrid()}}if(this.forward?.shadows.dispose(),this.forward?.deformation.beginFrame(),this.forward&&(this.forward.textures.uploaded=0),this.forward?.textures.beginFrame(!i),this.forward?.clearBatchData(),P){this.geometries.uploaded=0,this.instances??=new Yw(this.device);let V;try{V=this.instances.draw(f,e,t,s,u,this.geometries,this.timer,this.options.gpuTiming,i,this.options.culling,m,v,this.options.maxTransientBytes,M?S:void 0,k?this.forwardPass().textures:void 0,this.options.optimizations.sparseUploads,R==="auto"&&!l?{generation:this.deviceGeneration,maxBytes:this.options.maxBatchBytes}:void 0)}catch(N){throw this.instances.invalidate(),N}return{...V,...this.list.stats,...this.resources(),uploadedBytes:V.uploadedBytes+(this.forward?.textures.uploaded??0)}}const L=performance.now();this.reserve(f.length);const C=Ii(),j=new Me().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),I=new Me;this.geometries.uploaded=0;const G=f.map((V,N)=>{const{geometry:q,material:ee,matrixWorld:ne}=V,ce=N*this.stride/4;this.staging.set(I.multiplyMatrices(j,ne).elements,ce),this.tints.write(ee,this.staging,ce+dv,C);const ie=this.geometries.get(q),{start:se,count:he}=q.drawRange,Se=Math.max(0,Math.min(he,ie.count-se)),de=this.pipeline(b,ne.determinant()<0?"cw":"ccw");return{data:ie,start:se,length:Se,pipeline:de}}),$=performance.now()-L,_=G.length?(G.length-1)*this.stride+go:0;_&&this.device.queue.writeBuffer(this.uniforms,0,this.staging.buffer,0,_);const K=e.background?.getHex()??1053981,re=this.device.createCommandEncoder();this.options.gpuTiming&&!i&&this.timer.begin(re);let X,J=0;if(g?.selected.size){const V=this.hiz??=new uc(this.device);X=g.encode(this.device,re,V,u,f,G,this.options.maxTransientBytes,N=>this.staging.subarray(N*this.stride/4,N*this.stride/4+16),(N,q)=>{const{data:ee,start:ne,length:ce}=G[q];N.setPipeline(this.pipeline(b,f[q].matrixWorld.determinant()<0?"cw":"ccw",!0)),N.setBindGroup(0,this.group,[q*this.stride]),this.geometries.layout.bind(N,ee.vertices),ee.indices&&ee.index?(N.setIndexBuffer(ee.indices,ee.index.array instanceof Uint16Array?"uint16":"uint32"),N.drawIndexed(ce,1,ne)):N.draw(ce,1,ne),J+=Math.floor(ce/3)}),X||V.dispose()}const Q=re.beginRenderPass({...Ae(re,"basic"),colorAttachments:[{view:s.createView(),loadOp:"clear",storeOp:"store",clearValue:[(K>>16&255)/255,(K>>8&255)/255,(K&255)/255,1]}],depthStencilAttachment:{view:u.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:h?"store":"discard"}});let ue=0,A=0;const D=Kt.get(this.device);for(const[V,{data:N,start:q,length:ee,pipeline:ne}]of G.entries()){if(ee<3)continue;if(D&&(!D.filter||D.filter==="basic")){const ie=f[V],se=ra(ne);D.shaders&&(D.shaders[se]=this.basicCode),D.draws.push({pass:"basic",pipeline:se,shader:"basic",objects:[ie.id],materials:[ie.material.id],geometries:[ie.geometry.id],buffers:Bi(N.vertices,N.indices,this.uniforms),first:q,count:ee,indexed:!!N.indices,instances:1,mirrored:ie.matrixWorld.determinant()<0,depthWrite:!0,depthTest:!0,transparent:!1,side:"front"})}Q.setPipeline(ne),Q.setBindGroup(0,this.group,[V*this.stride]),this.geometries.layout.bind(Q,N.vertices);const ce=X?g.offsets[V]:void 0;N.indices&&N.index?(Q.setIndexBuffer(N.indices,N.index.array instanceof Uint16Array?"uint16":"uint32"),X&&ce!==void 0?Q.drawIndexedIndirect(X,ce):Q.drawIndexed(ee,1,q)):X&&ce!==void 0?Q.drawIndirect(X,ce):Q.draw(ee,1,q),ue++,A+=Math.floor(ee/3)}Q.end(),this.timer.submit(re,i);const O=ue+(g?.report.occluderDraws??0),T=X?this.hiz.builtLevels:0;return{...this.list.stats,...C,objectPackMs:$,forwardDraws:ue,pipelineSets:O+(X?1+ +(T>0):0),bindGroupSets:O+(X?1+T:0),passes:X?T?["hizDepth","hizBuild","hizTest","basic"]:["hizDepth","hizTest","basic"]:["basic"],shadowPasses:[],poseUploads:0,calls:O,triangles:A,submittedTriangles:A+J,uploadedBytes:(this.forward?.textures.uploaded??0)+this.geometries.uploaded+_+(g?.uploadedBytes??0),...this.resources()}}resources(){return{memory:this.memory.snapshot(this.options.memoryBudgetBytes),geometryBytes:this.geometries.bytes,uniformBytes:this.staging.byteLength+(this.forward?.bytes??0)+(this.instances?.bytes??0)+(this.exposure?4:0),shadowBytes:this.forward?.shadows.bytes??0,deformationBytes:this.forward?.deformation.bytes??0,texturePeakBytes:this.forward?.textures.peakBytes??0,texturePartialUploads:this.forward?.textures.partialUploads??0,textureUploadedBytes:this.forward?.textures.uploaded??0,textureBytes:this.forward?.textures.bytes??0,textureUploads:this.forward?.textures.uploads??0,targetBytes:this.targetBytes+this.depths.reduce((e,t)=>e+t.width*t.height*4,0)+this.regions.reduce((e,t)=>e+t.width*t.height*(t.format==="rgba16float"?8:4),0),pipelines:this.pipelines.size+(this.forward?.count??0)+(this.instances?.count??0)+(this.velocity?.count??0)+(this.temporal?.count??0)+(this.exposure?2:0)}}async warm(e,t,s,i,n,a=!1){this.warmDone=void 0;const o=performance.now(),c=new Map;this.device.pushErrorScope("validation");let l,f;try{const u=this.warmAttachment(a?"mrt":"color",s,i,n,()=>_e(this.device,"targets",{size:[s,i],format:n,viewFormats:_a(n),usage:GPUTextureUsage.RENDER_ATTACHMENT|(n==="rgba16float"?GPUTextureUsage.TEXTURE_BINDING:0)}));if(a){const h=this.warmAttachment("normal",s,i,n,()=>_e(this.device,"targets",{size:[s,i],format:n,usage:GPUTextureUsage.RENDER_ATTACHMENT}));this.targetNormals.set(u,h)}f=this.draw(e,t,u,!0,u,void 0,null,"",void 0,!1,c)}finally{l=this.device.popErrorScope()}try{const u=this.warmDone=this.memory.warmWorkDone(),h=c.size?this.forward.finishWarm(c,l):l,[,p]=await Promise.all([u,h]);if(p)throw new Error(p.message)}catch(u){throw await l&&this.forward?.clearPrograms(),new Error("预热失败 "+String(u))}return{elapsedMs:performance.now()-o,passes:f.passes,pipelines:this.resources().pipelines,pipelineCreates:f.pipelineCreates,moduleCreates:f.moduleCreates,bindingCreates:f.bindingCreates}}async capture(e,t,s,i,n=null,a,o="srgb"){const c=_e(this.device,"targets",{size:[s,i],format:"rgba8unorm",viewFormats:["rgba8unorm-srgb"],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC});try{return this.draw(e,t,c,!0,c,a,n,"",void 0,o==="display-p3"),await this.readPixels(c,o)}finally{F(c)}}async captureHDR(e,t,s,i){const n=this.hdrReadLayout(s,i),a=_e(this.device,"targets",{size:[s,i],format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC|GPUTextureUsage.TEXTURE_BINDING});try{return this.draw(e,t,a,!0),await this.readHDRPixels(a,n)}finally{F(a)}}hdrReadLayout(e,t){const s=_t(e*8,256),i=s*t;if(i>this.device.limits.maxBufferSize)throw new RangeError("HDR 超过回读上限");return{bytesPerRow:s,size:i}}async readHDRPixels(e,t=this.hdrReadLayout(e.width,e.height)){const{width:s,height:i}=e,{bytesPerRow:n,size:a}=t,o=le(this.device,"readback",{size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const c=this.device.createCommandEncoder();c.copyTextureToBuffer({texture:e},{buffer:o,bytesPerRow:n},[s,i]),this.device.queue.submit([c.finish()]),await o.mapAsync(GPUMapMode.READ);const l=new Float32Array(s*i*4),f=new Uint16Array(o.getMappedRange());for(let u=0;u<i;u++)for(let h=0;h<s*4;h++)l[u*s*4+h]=Oo(f[u*(n/2)+h]);return{width:s,height:i,data:l}}finally{F(o)}}async readDepthPixels(e){const t=new Float32Array(await this.read32BitPixels(e));return{width:e.width,height:e.height,data:t}}async readPixels(e,t="srgb"){const s=new Uint8ClampedArray(await this.read32BitPixels(e)),i=new ImageData(s,e.width,e.height,{colorSpace:t});if(t==="display-p3"&&i.colorSpace!==t)throw new Error("Display P3 ImageData is unavailable");return i}async read32BitPixels(e){const{width:t,height:s}=e,i=_t(t*4,256),n=i*s,a=e.format===hi;if(n>this.device.limits.maxBufferSize)throw new RangeError((a?"深度":"截图")+"超过设备回读上限");const o=le(this.device,"readback",{size:n,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const c=this.device.createCommandEncoder();c.copyTextureToBuffer({texture:e,aspect:a?"depth-only":"all"},{buffer:o,bytesPerRow:i},[t,s]),this.device.queue.submit([c.finish()]),await o.mapAsync(GPUMapMode.READ);const l=new Uint8Array(o.getMappedRange()),f=new Uint8Array(t*s*4);for(let u=0;u<s;u++)f.set(l.subarray(u*i,u*i+t*4),u*t*4);return f.buffer}finally{F(o)}}dispose(){this.memory.flushWarm();for(const e of this.warmAttachments.values())F(e);this.warmAttachments.clear(),this.releaseDepth();for(const e of this.targets.values())e.release();this.forward?.dispose(),this.temporal?.dispose(),this.velocity?.dispose(),this.history?.dispose(),this.resetExposure(),this.instances?.dispose(),this.hiz?.dispose(),this.list.dispose(),this.geometries.dispose(),F(this.uniforms),this.pipelines.clear(),this.timer.dispose(),this.device.destroy()}}class l0{selected;report={enabled:!1,reason:"empty-view",candidates:0,occluderDraws:0,culled:0,culledIds:[],skippedTriangles:0,encodeMs:0,bytes:0};read;ids=[];sizes=[];offsets=[];uploadedBytes=0;constructor(e){this.selected=new Set(e)}encode(e,t,s,i,n,a,o,c,l){const f=performance.now(),{width:u,height:h}=i,p=[],d=[];for(const[w,x]of n.entries())a[w].length<3||(this.selected.has(x.mesh)?p.push(w):d.push(w));this.report.candidates=d.length;const m=d.length*20;if(!p.length||!d.length||!s.supported(u,h,d.length,o-m)){this.report.reason=p.length?d.length?"limits":"no-candidates":"no-occluder";return}const g=d.map((w,x)=>{const b=n[w],S=a[w];this.offsets[w]=20*x,this.ids.push(b.id),this.sizes.push(S.length);const M=b.geometry.boundingBox;return{rect:M?Ec(M,c(w),u,h):null,indexed:!!S.data.index,count:S.length,first:S.start}}),v=t.beginRenderPass({...Ae(t,"hizDepth"),colorAttachments:[],depthStencilAttachment:{view:i.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const w of p)l(v,w);v.end();const y=s.encode(t,i,g);return this.uploadedBytes=s.uploadedBytes,this.read=le(e,"readback",{size:m,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),t.copyBufferToBuffer(y,0,this.read,0,m),Object.assign(this.report,{enabled:!0,reason:null,occluderDraws:p.length,encodeMs:performance.now()-f,bytes:s.bytes+m}),y}async result(){if(this.read){await this.read.mapAsync(GPUMapMode.READ);const e=new Uint32Array(this.read.getMappedRange());for(let t=0;t<this.ids.length;t++){if(e[5*t]!==this.sizes[t]||e[5*t+1]>1)throw Error("Invalid Hi-Z indirect command");e[5*t+1]||(this.report.culledIds.push(this.ids[t]),this.report.skippedTriangles+=Math.floor(this.sizes[t]/3))}this.report.culled=this.report.culledIds.length}return this.report}dispose(){F(this.read)}}class f0{viewport=null;scissor=null;domElement;onGPUError=e=>{e.currentTarget===this.backend?.device&&this.report(new Error(e.error.message))};report;lostHandler;epoch=0;state="idle";loss=null;fullscreen=null;animation=null;pendingEdits=new WeakMap;target=null;context;sharedOutputs=new Set;canvasClaimed=!1;backend;computeTasks;instanceWrites=new WeakMap;initializing;disposed=!1;started=0;stats=Jc();width;height;ratio=1;request;generation=0;caps;options=new Ud;constructor({canvas:e,shadowLayout:t="uniform",environmentLighting:s,alpha:i=!1,onError:n,onDeviceLost:a,renderPath:o,transparency:c="sorted",peelLayers:l,transmissionLayers:f=1,antialias:u,postProcessing:h,maxGBufferBytes:p,batching:d="none",culling:m="none",gpuTiming:g=!1,reusePoses:v=!1,memoryBudgetBytes:y=1/0,maxTaaHistoryBytes:w,maxTransientBytes:x=1/0,maxBatchBytes:b,maxPipelines:S=256,lightCulling:M="none",maxLightsPerCluster:k}){if(typeof i!="boolean")throw new TypeError("Expected a boolean alpha option");if(t!=="uniform"&&t!=="grouped")throw new RangeError("Invalid shadow layout");if(this.options.shadowLayout=t,this.options.alpha=i,s!==void 0&&(this.options.environmentLighting=nv(s)),this.setBatching(d,b).setCulling(m).setLightCulling(M,k),!Number.isSafeInteger(S)||S<1)throw new RangeError("无效管线缓存容量");if(!(y>=0))throw new RangeError("无效显存预算");if(this.options.memoryBudgetBytes=y,w!==void 0){if(!(w>=0))throw new RangeError("无效 TAA 历史预算");this.options.maxTaaHistoryBytes=w}if(this.setTransientBudget(x),this.options.maxPipelines=S,this.options.gpuTiming=g,this.setPoseReuse(v),this.setTransparency(c,l),this.setTransmissionLayers(f),o!==void 0&&this.setRenderPath(o),h&&this.setPostProcessing(h),u!==void 0){if(h?.fxaa&&u!=="fxaa")throw new TypeError("抗锯齿模式与 fxaa 开关冲突");this.setAntialias(u)}if(p!==void 0){if(!(p>=0))throw new RangeError("无效 G-Buffer 预算");this.options.maxGBufferBytes=p}this.domElement=e,this.width=e.width,this.height=e.height,this.lostHandler=a,this.report=n??(E=>console.error(E))}setTransientBudget(e){if(!(e>=0))throw new RangeError("无效临时附件预算");return this.options.maxTransientBytes=e,this}setBatching(e,t){return this.options.setBatching(e,t),this}setPoseReuse(e){if(typeof e!="boolean")throw new TypeError("无效姿态复用选项");return this.options.reusePoses=e,this}async prepareSceneCompute(e,t){if(!this.backend)throw new Error("渲染器未初始化或已销毁");return this.backend.sceneWorld.prepareSceneCompute(e,t)}getSceneComputeInfo(){if(!this.backend)throw new Error("渲染器未初始化或已销毁");return this.backend.sceneWorld.getSceneComputeInfo()}setCulling(e){return this.options.setCulling(e),this}setLightCulling(e,t){return this.options.setLightCulling(e,t),this}async readClusterStats(){const e=this.backend;try{const t=await e?.readClusterStats();return e===this.backend?t??null:null}catch(t){if(e!==this.backend)return null;throw t}}readMemory(){return this.backend?.memory.snapshot(this.options.memoryBudgetBytes)??null}inspectEnvironment(e){if(!this.backend)throw Error("Renderer not initialized");const t=this.options.environmentLighting,s=this.backend.device.limits,i=e.lightProbeGrid?.byteLength??16,n=Math.min(s.maxStorageBufferBindingSize,s.maxBufferSize);if(i>n)throw RangeError("Probe grid exceeds device limits");const a=fh(e.reflectionProbes,i/16,n,t);return{preset:t?.preset??"legacy",global:e.environment?lc(e.environment,t,!1):null,local:a?Array.from(a.maps.values(),o=>({source:o.map.source.id,...o.plan})):[],probeBytes:a?.size??i}}prepareCellAsset(e){if(!this.backend)throw new Error("渲染器未初始化或已销毁");return this.backend.prepareCellAsset(e)}async whenSubmittedWorkDone(){const e=this.backend;if(!e)throw new Error("渲染器未初始化或已销毁");if(await e.memory.submittedWorkDone(),e!==this.backend)throw new DOMException("设备已更换","AbortError")}async readGpuTimings(){const e=this.backend,t=await e?.timer.latest;return e===this.backend?t??null:null}scheduleTexture(e,t){if(!this.backend)throw new Error("渲染器未初始化或已销毁");return this.backend.scheduleTexture(e,t)}setRenderOptimizations(e){return this.options.setOptimizations(e),this}setTransmissionLayers(e){const t=this.options.transmissionLayers;return this.options.setTransmissionLayers(e),e!==t&&this.backend?.resetTemporalAA(),this}setTransparency(e,t){const{transparency:s,peelLayers:i}=this.options;return this.options.setTransparency(e,t),(s!==e||e==="peel"&&this.options.peelLayers!==i)&&this.backend?.resetTemporalAA(),this}async readTransparencyRemainingPixels(){const e=this.backend;if(!e||this.stats.transparency.mode!=="peel")throw Error("需要先渲染有效的透明剥离帧");const t=await e.readTransparencyRemainingPixels();if(e!==this.backend)throw Error("设备已更换，回读已取消");return t}setRenderPath(e){const t=this.options.path;return this.options.setPath(e),t!==e&&(this.options.gtao!=="off"||this.options.ssr!=="off")&&this.backend?.resetTemporalAA(),this}setSSR(e){if(e!=="off"&&e!=="on"&&e!=="debug")throw new TypeError("无效 SSR 模式");return e!==this.options.ssr&&this.backend?.resetTemporalAA(),this.options.ssr=e,this}setGTAO(e){if(e!=="off"&&e!=="half"&&e!=="reference")throw new TypeError("无效 GTAO 模式");return e!==this.options.gtao&&this.backend?.resetTemporalAA(),this.options.gtao=e,this}setAutoExposure(e){return this.options.setAutoExposure(e),e===null&&this.backend?.resetExposure(),this}async readAutoExposure(e,t=e){if(!t||typeof t!="object")throw new TypeError("历史视图需要稳定对象");const s=this.backend;if(!s)throw new Error("渲染器未初始化或已销毁");const i=await s.readAutoExposure(e,t,this.target);if(s!==this.backend)throw new Error("设备已更换，曝光回读已取消");return i}setColorGrading(e,t=1){return this.options.setColorGrading(e,t),this}setVignette(e){return this.options.setVignette(e),this}setMotionBlur(e){if(!Number.isFinite(e)||e<0||e>1||e>0&&e<2**-126)throw new RangeError("运动模糊快门比例必须为 0～1 的有限浮点数");return!e&&this.options.motionBlur&&this.backend?.resetMotionHistory(),this.options.motionBlur=e,this}setDepthOfField(e){return this.options.setDepthOfField(e),this}setPostProcessing(e){const t=this.options.antialias;return this.options.setPost(e),t!==this.options.antialias&&this.backend?.resetMotionHistory(),e.fxaa&&this.backend?.resetTemporalAA(),this}setMaterialSpecularAA(e,t){if(t!==null&&!["off","low","high"].includes(t))throw TypeError("无效高光抗锯齿级别");const s=this.options.specularOverrides??=new WeakMap,i=t===null?void 0:t==="high"?"high":t==="low";return s.get(e)!==i&&this.backend?.resetTemporalAA(),i===void 0?s.delete(e):s.set(e,i),this}setSurfaceAA({alphaToCoverage:e=!1,specularAA:t=!1,analyticLines:s=!1}={}){if(typeof e!="boolean"||typeof t!="boolean"||typeof s!="boolean")throw TypeError("Invalid surface AA");return(this.options.specularAA!==t||this.options.analyticLines!==s)&&this.backend?.resetTemporalAA(),this.options.analyticLines=s,this.options.alphaToCoverage=e,this.options.specularAA=t,this}setAntialias(e){const t=this.options.antialias;return this.options.setAntialias(e),t!==e&&this.backend?.resetMotionHistory(),t!==e&&this.backend?.resetTemporalAA(),this}setTemporalFilter(e,t=e==="classic"){if(e!=="classic"&&e!=="stable"||typeof t!="boolean"||e==="classic"&&!t)throw TypeError("无效 TAA 滤波配置");return(this.options.temporalFilter!==e||this.options.taaPrefilter!==t)&&this.backend?.resetTemporalAA(),this.options.temporalFilter=e,this.options.taaPrefilter=t,this}setTAAReactive(e){if(e!=="off"&&e!=="on"&&e!=="debug")throw new TypeError("无效的 TAA 反应遮罩模式");return e==="off"!=(this.options.taaReactive==="off")&&this.backend?.resetTemporalAA(),this.options.taaReactive=e,this}addPass(e){if(this.disposed)throw new Error("渲染器已销毁");return this.options.passes.add(e)}addComputePass(e){if(this.disposed)throw new Error("渲染器已销毁");return this.options.passes.addCompute(e)}async computeBatch(e,t){if(!this.backend)throw new Error("渲染器未初始化或已销毁");await(this.computeTasks??=new os(this.backend.device,this.options.passes)).batch(e,t)}writeComputeBuffer(e,t){if(!this.backend)throw new Error("渲染器未初始化或已销毁");(this.computeTasks??=new os(this.backend.device,this.options.passes)).write(e,t)}async compute(e,t={}){if(!this.backend)throw new Error("渲染器未初始化或已销毁");return(this.computeTasks??=new os(this.backend.device,this.options.passes)).run(e,t)}isInstanceWriteCurrent(e){return!!e&&this.instanceWrites.get(e.mesh)===e}async renderComputedInstances(e,t,s,i,{binding:n,readback:a=!0,signal:o,visibility:c,drawCount:l=s.count,sortedOpacity:f,overlay:u=!1}){const{backend:h,target:p}=this;if(!h||!this.context)throw new Error("渲染器未初始化或已销毁");if(!(s instanceof Le))throw new TypeError("计算实例需要 InstancedMesh");if(!Number.isSafeInteger(l)||l<0||l>s.count)throw new RangeError("Invalid computed draw count");if(f!==void 0&&(!(f>=0&&f<=1)||c?.enabled===!1||(c?.capacity??l)<l))throw new RangeError("Sorted instances require opacity in [0,1] and a full visibility table");if(u){if(f!==void 0||c?.enabled===!1||s.material.transparent||s.castShadow)throw new TypeError("Forward computed instances require opaque geometry with visibility and no shadow casting");c??={}}(l!==s.count||f!==void 0)&&(c={...c,capacity:l});const d=i.bindings[n],m=d&&"buffer"in d?d.buffer.byteLength:d?.data?.byteLength??d?.byteLength??0;if(d?.access==="read_write"&&m<s.count*Wr)throw new RangeError("实例输出缓冲不足，需要至少 "+s.count*Wr+" 字节");const g=p?.width??this.domElement.width,v=p?.height??this.domElement.height,{geometry:y,material:w}=s,x=c?new wi(s,this.epoch,c):void 0,b=new AbortController,S=()=>b.abort(),M=[y.onDispose(S),w.onDispose(S),p?.onDispose(S)];let k;try{const z=await(this.computeTasks??=new os(h.device,this.options.passes)).run(i,{signal:o?AbortSignal.any([b.signal,o]):b.signal},{binding:n,readback:a,draw:R=>{if(this.backend!==h||this.target!==p||y!==s.geometry||w!==s.material||!g||!v||g!==(p?.width??this.domElement.width)||v!==(p?.height??this.domElement.height))throw new DOMException("计算实例的目标或资源已更换","AbortError");const B=(this.instanceWrites.get(s)?.version??0)+1;k=Object.freeze({mesh:s,version:B,deviceGeneration:this.epoch}),x&&(x.report.version=B);const P={job:R,write:k,readback:a,drawCount:l,sortedOpacity:f};u&&x?(x.computed=P,this.submitFrame(e,t,t,{computed:P,batches:new Map([[s,x]]),mixed:!0})):this.submitFrame(e,t,t,{computed:P,visibility:x}),this.instanceWrites.set(s,k)}});if(!k)throw new Error("计算实例未提交");if(x){const R=await x.result();if(this.backend!==h||b.signal.aborted||o?.aborted||i.signal.aborted)throw new DOMException("计算实例可见表已取消","AbortError");return{...z,write:k,visibility:R}}return{...z,write:k}}finally{x?.dispose();for(const E of M)E?.()}}async setFullscreenPass(e){if(!this.backend)throw new Error("渲染器未初始化或已销毁");const t=this.backend;try{return!await t.setFullscreenPass(e)||this.backend!==t?!1:(this.fullscreen=e,!0)}catch(s){if(this.backend!==t)return!1;throw s}}get capabilities(){return this.caps}get hasCanvasContext(){return this.canvasClaimed}get deviceState(){return this.state}get frameNumber(){return this.stats.frame}get renderTargetId(){return this.target?.id??null}get deviceGeneration(){return this.epoch}get lastDeviceLoss(){return this.loss}recover(){return this.init()}init(){return this.disposed?Promise.reject(new Error("渲染器已销毁，请重新创建")):(this.initializing||(this.started=performance.now(),this.state="initializing",this.initializing=this.initialize().catch(e=>{throw this.disposed||(this.state=this.loss?"lost":"idle"),this.initializing=void 0,e})),this.initializing)}async initialize(){const e=globalThis.navigator?.gpu;if(!e)throw new Error("WebGPU 不可用，请使用支持 WebGPU 的浏览器和 HTTPS 或 localhost");const t=await e.requestAdapter();if(this.disposed)throw new Error("初始化已取消");if(!t)throw new Error("无法获取 WebGPU 适配器，请检查硬件加速和显卡驱动");const s=["texture-compression-bc","texture-compression-etc2","texture-compression-astc"];this.options.gpuTiming&&s.push("timestamp-query");const i=this.options.shadowLayout==="grouped"&&t.limits.maxSampledTexturesPerShaderStage>=18,n=await t.requestDevice({...i?{requiredLimits:{maxSampledTexturesPerShaderStage:18}}:{},requiredFeatures:s.filter(l=>t.features.has(l))});let a=null,o,c=!1;n.lost.then(l=>{c=!0,o&&this.backend===o&&this.deviceLost(o,l)});try{if(this.disposed)throw new Error("初始化已取消");const l=e.getPreferredCanvasFormat();if(this.checkDimensions(n,this.domElement.width,this.domElement.height),a=this.domElement.getContext("webgpu"),!a)throw new Error("无法创建 WebGPU 画布上下文");if(this.canvasClaimed=!0,a.configure({device:n,format:l,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST,viewFormats:[l+"-srgb"],alphaMode:this.options.alpha?"premultiplied":"opaque"}),o=new c0(n,this.options,this.epoch+1),this.fullscreen&&await o.setFullscreenPass(this.fullscreen),this.disposed||c)throw new Error("设备初始化已取消");this.backend=o,this.context=a,this.state="ready",this.epoch++,Un.set(this,n),this.caps=Object.freeze({format:l,features:Object.freeze([...n.features]),maxTextureDimension2D:n.limits.maxTextureDimension2D}),this.stats.initMs=performance.now()-this.started,n.addEventListener("uncapturederror",this.onGPUError),this.animation&&this.setAnimationLoop(this.animation)}catch(l){throw a?.getConfiguration()?.device===n&&a.unconfigure(),o?o.dispose():n.destroy(),l}}deviceLost(e,t){const s=this.loss=Object.freeze({generation:this.epoch,reason:t.reason,message:t.message,invalidatedTargetIds:Object.freeze(e.invalidatedTargetIds),cancelledTextureIds:Object.freeze(e.pendingTextureIds)});this.state="lost",this.releaseDevice(),this.lostHandler?this.lostHandler(s):this.report(new Error("WebGPU 设备已丢失，请调用 recover()。"+t.message))}checkDimensions(e,t,s){if(Math.max(t,s)>e.limits.maxTextureDimension2D)throw new RangeError("绘制尺寸超出设备限制")}resize(e,t,s){const{w:i,h:n}=yp(e,t,s);this.backend&&this.checkDimensions(this.backend.device,i,n),this.width=e,this.height=t,this.ratio=s,!(i===this.domElement.width&&n===this.domElement.height)&&(this.backend?.releaseDepth(),this.backend?.resetCanvasHistory(),this.domElement.width=i,this.domElement.height=n)}setDrawingBufferSize(e,t,s){this.resize(e,t,s)}setPixelRatio(e){this.resize(this.width,this.height,e)}setSize(e,t,s=!0){this.resize(e,t,this.ratio),s&&wp(this.domElement,e,t)}getRenderTarget(){return this.target}getViewport(){return this.viewport&&{...this.viewport}}getScissor(){return this.scissor&&{...this.scissor}}setViewport(e,t,s,i){return this.viewport=Qc(e,t,s,i),this}setScissor(e,t,s,i){return this.scissor=Qc(e,t,s,i),this}setRenderTarget(e){if(this.disposed)throw new Error("渲染器已销毁");this.target=e}getTargetVersion(e){if(!this.backend)throw new Error("渲染器未初始化或已销毁");return this.backend.getTargetVersion(e)}resetHistory(e){if(e!==void 0&&(!e||typeof e!="object"))throw new TypeError("历史视图需要稳定对象");this.backend?.resetHistory(e)}async readRenderTargetPixels(e,t=0){if(!this.backend)throw new Error("渲染器未初始化或已销毁");const s=this.backend,i=await s.readTarget(e,t);if(s!==this.backend)throw new Error("设备已更换，回读已取消");return i}async readRenderTargetDepth(e){const t=this.backend;if(!t)throw new Error("渲染器未初始化或已销毁");const s=await t.readTargetDepth(e);if(t!==this.backend)throw new Error("设备已更换，回读已取消");return s}async readRenderTargetHDR(e,t=0){const s=this.backend;if(!s)throw new Error("渲染器未初始化或已销毁");const i=await s.readTargetHDR(e,t);if(s!==this.backend)throw new Error("设备已更换，回读已取消");return i}async publishEdit(e,t){if(!this.backend)throw new Error("渲染器未初始化或已销毁");const s=Symbol();this.pendingEdits.set(e,s);const i=this.backend,n=()=>i!==this.backend||this.pendingEdits.get(e)!==s,a=()=>{this.pendingEdits.get(e)===s&&this.pendingEdits.delete(e)},o=e.onDispose(a);try{const{candidate:c,source:l,publish:f}=t(),u=await i.validateExtension(c,l);if(n())return null;const h=f();return u&&i.publishPipelines(u),h}catch(c){if(n())return null;throw c}finally{o(),a()}}async updateVertexExtension(e,t){if(e instanceof Ne)throw new TypeError("原始网格请使用 updateRawMeshMaterial");return this.publishEdit(e,()=>{const s=e.clone(),i=s.extendVertex(t);return{candidate:s,source:i,publish:()=>e.extendVertex(i)}})}async updateSurfaceExtension(e,t){return this.publishEdit(e,()=>{const s=e.clone(),i=s.extend(t);return{candidate:s,source:i,publish:()=>e.extend(i)}})}async updateFragmentShader(e,t){if(e instanceof Ne)throw new TypeError("原始网格请使用 updateRawMeshMaterial");return this.publishEdit(e,()=>{const s=e.clone();return s.fragmentShader=t,{candidate:s,source:{id:"ShaderMaterial",slot:"fragment",wgsl:t},publish:()=>(e.fragmentShader=t,e)}})}async updateRawMeshMaterial(e,t){if(!(e instanceof Ne))throw new TypeError("需要 RawMeshMaterial");return this.publishEdit(e,()=>{const s=new Ne(t),i=t.side,n=()=>{s.name=e.name,s.setValues({visible:e.visible,side:i??e.side,depthTest:e.depthTest,depthWrite:e.depthWriteOverride,colorWrite:e.colorWrite,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,depthFunc:e.depthFunc,colorWriteMask:e.colorWriteMask,stencil:e.stencil,polygonOffsetUnits:e.polygonOffsetUnits,polygonOffsetFactor:e.polygonOffsetFactor,blending:e.blending,blendEquation:e.blendEquation,premultipliedAlpha:e.premultipliedAlpha})};return n(),{candidate:s,source:s.sources()[0],publish:()=>(n(),e.copy(s))}})}async compileAsync(e,t){if(!this.backend||!this.caps)throw new Error("渲染器未初始化或已销毁");const{width:s,height:i}=this.viewport??this.target??this.domElement;if(!s||!i)throw new RangeError("无法预热空视口");this.checkDimensions(this.backend.device,s,i);const n=this.target?.format??this.caps.format,a=this.backend,o=await a.warm(e,t,s,i,n,this.target?.textures.length===2);if(a!==this.backend)throw new Error("预热已取消");return o}render(e,t,s){this.submitFrame(e,t,s)}renderTemporalScaled(e,t,s,i){if(s!==1&&s!==.85&&s!==.7)throw RangeError("无效的分辨率档位");if(!this.options.canFuseTemporalOutput||this.target||this.viewport||this.scissor||this.fullscreen||e.debugView!=="color")throw Error("时域上采样需要整幅不透明画布、低抖动 TAA，关闭预滤波、调试及额外输出效果");this.submitFrame(e,t,i,s===1?void 0:{renderScale:s})}createSharedView(e){const t=this.backend,s=this.context?.getConfiguration();if(!t||!s||this.deviceState!=="ready")throw Error("Renderer not ready");if(e===this.domElement)throw Error("Expected a separate canvas");const i=e.getContext("webgpu");if(!i||i.getConfiguration())throw Error("Expected an unconfigured WebGPU canvas");this.checkDimensions(t.device,e.width,e.height),i.configure(s);let n=!1,a=e.width,o=e.height;const c=()=>{n||(n=!0,this.sharedOutputs.delete(c),t.sharedViews.delete(l),t.resetHistory(l),i.getConfiguration()?.device===t.device&&i.unconfigure())},l={canvas:e,dispose:c,render:(f,u)=>{if(n||t!==this.backend||i.getConfiguration()?.device!==t.device)throw Error("Shared view detached");if(this.target||this.viewport||this.scissor)throw Error("Shared view requires a full canvas");if(!(e.width&&e.height))return!1;(e.width!==a||e.height!==o)&&(this.checkDimensions(t.device,e.width,e.height),t.resetHistory(l),a=e.width,o=e.height);const h=this.frameNumber;return this.submitFrame(f,u,l,void 0,i),this.frameNumber!==h}};return t.sharedViews.add(l),this.sharedOutputs.add(c),l}pickRectangleAsync(e,t,s,i={}){return this.pickRegion(e,t,s,i)}pickAsync(e,t,s,i,n={}){return this.pickRegion(e,t,[s,i],n)}async pickRegion(e,t,s,i){const n=this.backend;if(!n)throw new Error("Renderer not initialized");if(this.target||this.fullscreen)throw new Error("Rectangle picking requires a canvas scene view");const{width:a,height:o}=this.domElement,{width:c,height:l}=this.domElement.getBoundingClientRect(),f=this.viewport,u=this.scissor,h=t.layers.mask,p=t.projectionVersion;t.updateWorldMatrix(!0,!1);const d=t.worldVersion,m=await n.pickRectangle(e,{camera:t,width:a,height:o,cssWidth:c,cssHeight:l,viewport:f??void 0,scissor:u??void 0},this.frameNumber,s,i);i.signal?.throwIfAborted(),t.updateWorldMatrix(!0,!1);const g=this.domElement.getBoundingClientRect();return n!==this.backend||this.target||f!==this.viewport||u!==this.scissor||this.domElement.width!==a||this.domElement.height!==o||g.width!==c||g.height!==l||t.layers.mask!==h||t.projectionVersion!==p||t.worldVersion!==d?{...m,status:"stale",items:[],mask:void 0}:m}async renderOcclusion(e,t,s,i){const n=this.backend,a=this.target,o=a?.generation,c=new l0(s);try{this.submitFrame(e,t,i,{occlusion:c});const l=await c.result();if(n!==this.backend||o!==a?.generation)throw new Error("设备或目标已更换，遮挡回读已取消");return l}finally{c.dispose()}}async renderVisibleInstances(e,t,s,i={}){if(!(s instanceof Le))throw new TypeError("可见表需要 InstancedMesh");const{backend:n,target:a}=this,o=new wi(s,this.epoch,i),{geometry:c,material:l}=s;let f=!1;const u=()=>{f=!0},h=[c.onDispose(u),l.onDispose(u),a?.onDispose(u)],p=()=>{if(f||i.signal?.aborted||n!==this.backend)throw new DOMException("实例可见表已取消","AbortError")};try{p(),this.submitFrame(e,t,t,{visibility:o});const d=await o.result();return p(),d}finally{o.dispose();for(const d of h)d?.()}}async renderVisibleBatches(e,t,s,{enabled:i,readback:n,signal:a,occlusion:o="batch",mixed:c=!1,preproject:l=!1}={}){if(o!=="batch"&&o!=="instance")throw new RangeError("无效的实例遮挡模式");if(typeof c!="boolean")throw new TypeError("mixed 需要布尔值");if(typeof l!="boolean")throw new TypeError("preproject 需要布尔值");if(l&&(!c||s.some(y=>y.occluder)))throw new TypeError("preproject 只支持不含遮挡预通道的 mixed 批次");if(!s.length)throw new RangeError("至少需要一个实例批次");const{backend:f,target:u}=this,h=new Map;for(const{mesh:y,capacity:w,occluder:x,cellAsset:b}of s){if(!(y instanceof Le)||h.has(y))throw new TypeError("需要互不重复的实例网格");h.set(y,new wi(y,this.epoch,{capacity:w,enabled:i,readback:n},x,o==="instance",b))}let p=!1;const d=()=>{p=!0},m=()=>{if(p||a?.aborted||f!==this.backend)throw new DOMException("批次可见表已取消","AbortError")},g=new Set([...h.values()].flatMap(({mesh:y,cellAsset:w})=>[y.geometry,y.material,...w&&y.material.map?[y.material.map]:[]])),v=[u?.onDispose(d),...Array.from(g,y=>y.onDispose(d))];try{m(),this.submitFrame(e,t,t,{batches:h,mixed:c,preproject:l});const y=await Promise.all(Array.from(h.values(),async w=>({...await w.result(),commandOffset:w.commandOffset,idOffset:w.idOffset,hiZ:w.hiZ,occlusion:w.perInstance?"instance":w.hiZ?"batch":null,occluded:w.occluded})));return m(),y}finally{for(const y of h.values())y.dispose();for(const y of v)y?.()}}submitFrame(e,t,s,i,n){if(!this.backend||!this.context)throw new Error("渲染器未初始化或已销毁");if(s!==void 0&&(!s||typeof s!="object"))throw new TypeError("历史视图需要稳定对象");if(!n&&!this.target&&(!this.domElement.width||!this.domElement.height))return;const a=performance.now();if(this.target?.format==="rgba8unorm"&&this.fullscreen?.parameters.bindings.some(u=>u!=="input"&&u.target===this.target))throw new Error("全屏通道不能同时读写同一离屏目标");const o=this.target,c=o?this.backend.getTarget(o):(n??this.context).getCurrentTexture(),l=this.backend.drawView(e,t,c,this.viewport,this.scissor,s,o,i);if(!l)return;o&&this.backend.markTargetWritten(o,c);const f=performance.now();this.stats={...this.stats,...l,frame:this.stats.frame+1,firstSubmitMs:this.stats.firstSubmitMs??f-this.started,cpuSubmitMs:f-a}}readStats(){return{...this.stats}}renderJittered(e,t,s,i=t){if(this.options.antialias!=="none")throw new Error("抖动采样需要关闭其他抗锯齿模式");const{width:n,height:a}=this.viewport??this.target??this.domElement;return Go(t,s,n,a,()=>this.render(e,t,i))}async captureVelocity(e,t,s,i=this){const n=this.backend;if(!n)throw new Error("渲染器未初始化或已销毁");if(!Number.isSafeInteger(s)||s<0||!i||typeof i!="object")throw new TypeError("速度回读需要非负整数逻辑帧号和视图对象");const{width:a,height:o}=this.viewport??this.target??this.domElement;if(!a||!o)throw new RangeError("无法回读空视口的速度");this.checkDimensions(n.device,a,o);const c=this.target,l=c?.generation,f=await n.captureVelocity(e,t,s,i,c,a,o);if(n!==this.backend)throw new Error("设备已更换，速度回读已取消");if(c?.generation!==l)throw new Error("离屏目标已更换，速度回读已取消");return f}async capture(e,t,s=this.domElement.width,i=this.domElement.height,n,a="srgb"){if(a!=="srgb"&&a!=="display-p3")throw new TypeError("Unsupported capture color space");const o=this.backend;if(!o)throw new Error("渲染器未初始化或已销毁");if(![s,i].every(l=>Number.isSafeInteger(l)&&l>0))throw new RangeError("截图尺寸必须为正整数");if(this.checkDimensions(o.device,s,i),n!==void 0&&(!n||typeof n!="object"))throw new TypeError("历史视图需要稳定对象");const c=await o.capture(e,t,s,i,this.options.exposureWeight===null?null:this.target,n,a);if(o!==this.backend)throw new Error("截图已取消");return c}async captureHDR(e,t,s=this.domElement.width,i=this.domElement.height){const n=this.backend;if(!n)throw new Error("渲染器未初始化或已销毁");if(![s,i].every(o=>Number.isSafeInteger(o)&&o>0))throw new RangeError("无效的 HDR 截图尺寸");this.checkDimensions(n.device,s,i);const a=await n.captureHDR(e,t,s,i);if(n!==this.backend)throw new Error("截图已取消");return a}setAnimationLoop(e){const t=++this.generation;if(this.request!==void 0&&cancelAnimationFrame(this.request),this.request=void 0,e&&this.disposed)throw new Error("渲染器已销毁");if(this.animation=e,!e||this.state!=="ready")return;const s=i=>{t===this.generation&&(e(i),t===this.generation&&(this.request=requestAnimationFrame(s)))};this.request=requestAnimationFrame(s)}releaseDevice(){this.generation++;for(const t of this.sharedOutputs)t();this.request!==void 0&&cancelAnimationFrame(this.request),this.request=void 0;const e=this.backend;this.backend=void 0,this.computeTasks?.dispose(),this.computeTasks=void 0,this.instanceWrites=new WeakMap,Un.delete(this),e?.device.removeEventListener("uncapturederror",this.onGPUError),e&&this.context?.getConfiguration()?.device===e.device&&this.context.unconfigure(),this.context=void 0,this.initializing=void 0,this.caps=void 0,this.stats=Jc(),e?.dispose()}dispose(){this.disposed||(this.disposed=!0,this.state="disposed",this.animation=null,this.fullscreen=null,this.options.passes.clear(),this.options.setColorGrading(null,0),this.target=null,this.releaseDevice())}}const u0=Object.freeze(Object.defineProperty({__proto__:null,WebGPURenderer:f0},Symbol.toStringTag,{value:"Module"}));let h0=0;class rx{constructor(e,t=120,s=10){if(this.renderer=e,this.capacity=t,this.interval=s,!Number.isSafeInteger(t)||t<1||!Number.isSafeInteger(s)||s<1)throw new RangeError("无效的帧记录容量或采样间隔")}renderer;capacity;interval;run=++h0;slots=[];cursor=0;count=0;submission=0;phase=0;pending;reads=new Set;mode="off";dropped=0;stale=0;sampled=0;viewIds=new WeakMap;nextView=0;viewId(e){let t=this.viewIds.get(e);return t===void 0&&this.viewIds.set(e,t=--this.nextView),t}setMode(e){if(e!=="off"&&e!=="light")throw new TypeError("无效的观测模式");return this.mode=e,e==="off"&&(this.pending=void 0),this}captureNext(e={}){return this.pending={...e},this}render(e,t,s){const i=this.renderer,n=this.pending;if(!n&&this.mode==="off")return i.render(e,t,s);const a=i.frameNumber,o=n&&Un.get(i);let c;o&&n&&(c={filter:n.pass,width:0,height:0,draws:[],resources:[],graph:[]},n.includeShaders&&(c.shaders={}),Kt.set(o,c));try{i.render(e,t,s)}finally{o&&Kt.delete(o)}if(i.frameNumber===a)return;this.pending=void 0;const l=++this.submission,f=this.phase++%this.interval===0;if(!n&&!f)return;const u=structuredClone(i.readStats()),h=i.capabilities?.features.includes("timestamp-query"),p={run:this.run,mode:n?"capture":"light",frame:u.frame,generation:i.deviceGeneration,camera:t.id,view:s?this.viewId(s):t.id,target:i.renderTargetId,submission:l,stats:u,trace:c,gpu:null,status:h?"pending":"unavailable"};this.sampled++;const d=this.cursor;if(this.slots[d]=p,this.cursor=(d+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1),!h)return;const m=p.generation,g=p.frame,v=i.readGpuTimings().catch(()=>null).then(y=>{if(!this.reads.has(v))return;this.reads.delete(v);const w=this.slots[d];w?.submission!==l||i.deviceGeneration!==m||i.deviceState!=="ready"||y&&y.frame!==g?(this.stale++,w?.submission===l&&(w.status="stale")):y?(w.status="ready",w.gpu=structuredClone(y)):(this.dropped++,w.status="dropped")});this.reads.add(v)}async flush(){await Promise.all(this.reads)}snapshot(e=!1){const t=[];for(let s=0;s<this.count;s++){const i=this.slots[(this.cursor+this.capacity-this.count+s)%this.capacity];if(!e&&i.trace?.shaders){const{shaders:n,...a}=i.trace;t.push({...i,trace:a})}else t.push(i)}return structuredClone({run:this.run,sampled:this.sampled,dropped:this.dropped,stale:this.stale,pending:this.reads.size,frames:t})}clear(){this.pending=void 0,this.reads.clear(),this.slots.length=0,this.phase=this.cursor=this.count=this.sampled=this.dropped=this.stale=0}dispose(){this.setMode("off"),this.clear()}}const Ir=[1,.85,.7];class ix{constructor(e=1e3/60,t=16){if(this.targetMs=e,!Number.isFinite(e)||e<=0||!Number.isSafeInteger(t)||t<2)throw new RangeError("无效的目标帧耗时或采样窗口");this.samples=new Float64Array(t)}targetMs;samples;count=0;cursor=0;sum=0;lastFrame=0;level=0;fixed;baseWidth=0;baseHeight=0;width=0;height=0;clearWindow(){this.count=this.cursor=this.sum=0}reset(){this.clearWindow(),this.level=this.lastFrame=this.width=this.height=this.baseWidth=this.baseHeight=0,this.fixed=void 0}sample(e){const t=this.samples.length;if(this.count===t?this.sum-=this.samples[this.cursor]:this.count++,this.sum+=e,this.samples[this.cursor]=e,this.cursor=(this.cursor+1)%t,this.count<t)return;const s=this.sum/t;if(this.level<Ir.length-1&&s>this.targetMs*1.08)this.level++;else if(this.level>0&&s<this.targetMs*.9*(Ir[this.level]/Ir[this.level-1])**2)this.level--;else return;this.clearWindow()}update(e,t,s,i){if(!Number.isSafeInteger(e)||e<1||!Number.isSafeInteger(t)||t<1)throw new RangeError("无效的输出尺寸");if(i!==void 0&&!Ir.includes(i))throw new RangeError("无效的分辨率档位");const n=this.fixed!==i||this.baseWidth!==0&&(this.baseWidth!==e||this.baseHeight!==t);n&&this.clearWindow(),this.baseWidth=e,this.baseHeight=t,this.fixed=i,i!==void 0&&(this.level=Ir.indexOf(i)),s&&Number.isSafeInteger(s.frame)&&s.frame>this.lastFrame&&(this.lastFrame=s.frame,!n&&i===void 0&&!s.truncated&&Number.isFinite(s.totalMs)&&s.totalMs>0&&this.sample(s.totalMs));const a=Ir[this.level],o=Math.round(e*a),c=Math.round(t*a),l=this.width!==o||this.height!==c;return this.width=o,this.height=c,{scale:a,width:o,height:c,resetHistory:l}}}const Kf={performance:[1,2073600,"fxaa"],standard:[1.5,3686400,"msaa4"],high:[2,5898240,"msaa4"],ultra:[3,8294400,"smaa"],custom:[3,8294400,"none"]};function Zf(r,e,t,s={},i=8192,n=!1){const a=s.preset??"standard";if(!Object.hasOwn(Kf,a))throw RangeError("Unknown display preset");const[o,c,l]=Kf[a],f=a==="ultra"?2:a==="high"?1.5:0,u=s.maxPixels??c,h=s.pixelRatio??Math.max(t,f),p=s.maxPixelRatio??o,d=s.antialias??l;if(![r,e,t,h,p,i].every(x=>Number.isFinite(x)&&x>0)||!Number.isSafeInteger(u)||u<1||!Number.isSafeInteger(i)||!["none","fxaa","msaa4","taa","smaa","ssaa"].includes(d))throw RangeError("Invalid display settings");const m=Math.min(h,p,i/Math.max(r,e),Math.sqrt(u/(r*e)),u/Math.max(r,e));if(!Number.isFinite(1/m))throw RangeError("Unrepresentable display size");const g=Math.max(1,Math.floor(r*m)),v=Math.max(1,Math.floor(e*m));let y=d,w="";return n&&d!=="none"&&(d!=="fxaa"||s.transparentCanvas)?(y=s.transparentCanvas?"none":"fxaa",w=s.transparentCanvas?"WebGL2 透明画布关闭抗锯齿":"WebGL2 仅支持 FXAA"):s.transparentCanvas&&["taa","ssaa","smaa"].includes(d)&&(y="fxaa",w="透明画布改用预乘 Alpha FXAA"),{preset:a,dpr:t,requested:d,mode:y,reason:w,width:g,height:v,cssWidth:r,cssHeight:e,ratio:m,effectiveRatio:g/r,limited:m<h}}class nx{constructor(e,t={}){this.renderer=e,this.options={...t}}renderer;observer;media;watchedRatio=0;monitor;notify;last;options;configured=!1;get size(){return this.last}configure(e){return Zf(1,1,1,e),this.options={...e},this.configured=!1,this.refresh(),this}refresh=()=>{window.devicePixelRatio!==this.watchedRatio?this.watch():this.resize()};watch=()=>{this.media?.removeEventListener("change",this.watch),this.watchedRatio=window.devicePixelRatio,this.media=window.matchMedia("(resolution: "+this.watchedRatio+"dppx)"),this.media.addEventListener("change",this.watch),this.resize()};observe(e){return this.disconnect(),this.notify=e,this.observer=new ResizeObserver(this.refresh),this.observer.observe(this.renderer.domElement),this.monitor=window.setInterval(()=>{window.devicePixelRatio!==this.watchedRatio&&this.watch()},500),window.addEventListener("resize",this.refresh),this.watch(),this}resize(e=this.renderer.domElement.clientWidth,t=this.renderer.domElement.clientHeight,s=globalThis.devicePixelRatio||1){if(e===0||t===0)return!1;const i=this.renderer,n=this.options,a=this.last,o=Zf(e,t,s,n,i.capabilities?.maxTextureDimension2D,!i.setSurfaceAA);if(this.configured&&a?.cssWidth===e&&a.cssHeight===t&&a.dpr===s&&a.ratio===o.ratio&&o.width===i.domElement.width&&o.height===i.domElement.height)return!1;this.configured||(i.setAntialias(o.mode),i.setSurfaceAA?.({alphaToCoverage:n.alphaToCoverage??o.mode==="msaa4",specularAA:n.specularAA??!1}),i.setTAAReactive?.(o.mode==="taa"?"on":"off")),e*o.ratio<1||t*o.ratio<1?i.setDrawingBufferSize(o.width,o.height,1):i.setDrawingBufferSize(e,t,o.ratio);for(const c of n.targets??[])c.setSize(o.width,o.height);return this.last=o,this.configured=!0,this.notify?.(o),!0}describe(){const e=this.last;if(!e)return"";const t=this.renderer.readStats(),s=[e.limited?"已限制倍率":"",e.reason,t.antialiasFallbackReason].filter(Boolean).join(" · ");return e.width+" × "+e.height+" · DPR "+e.dpr+" / 实际 "+e.effectiveRatio.toFixed(2)+" · "+(e.requested===t.antialias?"":e.requested.toUpperCase()+" → ")+t.antialias.toUpperCase()+(s?" · "+s:"")}disconnect(){this.observer&&window.removeEventListener("resize",this.refresh),this.observer?.disconnect(),this.monitor!==void 0&&window.clearInterval(this.monitor),this.monitor=void 0,this.media?.removeEventListener("change",this.watch),this.media=void 0,this.observer=void 0,this.notify=void 0,this.last=void 0,this.configured=!1}}export{Kp as AnimationAction,Hr as AnimationClip,Mu as AnimationController,T0 as AnimationLayer,Qp as AnimationMixer,so as AssetCache,sx as AutoExposure,vx as BackendSelectionError,un as BillboardGeometry,ls as BillboardMaterial,qt as BillboardMesh,Gt as Bone,Hn as BooleanKeyframeTrack,yx as BoundsTree,au as Box3,M0 as BoxGeometry,gi as BufferAttribute,wt as BufferGeometry,qn as Camera,fg as CellResidency,$o as CellStream,wx as ClippingVolume,tt as Color,xu as ColorKeyframeTrack,Ic as ColorLUT,oo as CompressedTexture,Ux as ComputeBuffer,el as ComputeTask,S0 as ConeGeometry,Ep as CubeCamera,Ks as CubeTexture,R0 as Curve,Lp as CylinderGeometry,cx as Data3DTexture,lx as DataArrayTexture,zn as DataTexture,jr as DirectionalLight,nx as DisplayQuality,Ss as DynamicInstancedMesh,ix as DynamicResolution,k0 as EdgesGeometry,bx as Euler,xx as EventDispatcher,fs as ExponentialHeightFog,w0 as ExternalScene,z0 as ExtrudeGeometry,De as Float32BufferAttribute,xr as Fog,ch as FrameExporter,rx as FrameProfiler,Rn as Frustum,bs as Group,vt as HLOD,Ha as HemisphereLight,Hd as IESProfile,Le as InstancedMesh,Mx as InterleavedBuffer,Sx as InterleavedBufferAttribute,Ui as KeyframeTrack,ns as LOD,B0 as LatheGeometry,jd as LayerDataTexture,kx as Layers,Ot as LeafWindMaterial,Ai as Light,ig as LightProbeGrid,zx as LightShadow,su as Line,ki as LineBasicMaterial,No as LineDashedMaterial,ru as LineSegments,gl as LoopOnce,Xp as LoopPingPong,Yp as LoopRepeat,fx as Material,Mp as MathUtils,fu as Matrix3,Me as Matrix4,ve as Mesh,Te as MeshBasicMaterial,ea as MeshDepthMaterial,Mr as MeshDistanceMaterial,yr as MeshLambertMaterial,ks as MeshMatcapMaterial,ta as MeshNormalMaterial,wr as MeshPhongMaterial,St as MeshPhysicalMaterial,Re as MeshStandardMaterial,br as MeshToonMaterial,Ci as NumberKeyframeTrack,He as Object3D,cs as OrthographicCamera,gr as PerspectiveCamera,tv as PickSnapshot,Hc as Plane,Ex as PlaneGeometry,ur as PointLight,iu as Points,Wn as PointsMaterial,C0 as PoseCache,D0 as PoseLOD,Ya as Primitive,Xt as Quaternion,Es as QuaternionKeyframeTrack,Ne as RawMeshMaterial,_0 as RawShaderMaterial,cu as Ray,dr as RectAreaLight,_n as ReflectionProbe,b0 as ReflectionProbeScheduler,Rx as RenderTarget,A0 as RingGeometry,$s as Scene,Jg as SceneExtensionRegistry,Qn as ScenePackage,Om as ScenePrefab,th as ScenePrefabInstance,Tl as SceneRevisionConflict,Yu as SceneRevisionStore,$0 as SceneSerializer,cm as SceneTypeRegistry,oh as SceneViewport,Bx as SceneWorld,Ao as ShaderCompilationError,is as ShaderMaterial,sa as ShadowMaterial,ic as Skeleton,U0 as SkeletonRetargeter,kt as SkinnedMesh,_d as Sky,Px as Sphere,G0 as SphereGeometry,hr as SpotLight,nu as Sprite,$n as SpriteMaterial,Yc as SunSky,Jl as SurfaceAnchor,Zt as Texture,X0 as TextureAtlas,Xs as TextureSource,I0 as TorusGeometry,rp as TransmissionShadow,P0 as TubeGeometry,L0 as TwoBoneIK,Mi as Vector2,fe as Vector3,pu as Vector4,Vr as VectorKeyframeTrack,ux as VideoTexture,K0 as ViewportResources,f0 as WebGPURenderer,hx as adaptUniforms,Z0 as applyMaterialTracks,W0 as attachSceneAnimation,bl as blobResource,Ax as buildStaticProxy,ex as captureShadowView,Jt as compileLayout,Yr as compileResourceLayout,dx as copyUniforms,cc as createRenderer,J0 as createSceneRenderer,lg as decodeCellAsset,Zf as displayPlan,x0 as fogSegmentTransmittance,Vo as fogTransmittance,wl as httpResource,px as inRange,N0 as inspectScenePackage,Ru as loadCellAsset,F0 as loadCellManifest,H0 as pickScreen,Y0 as projectScreenAnchor,tx as readPickIds,Zb as readPickRegion,_s as readResource,Q0 as readScenePixels,j0 as readSceneResources,V0 as repairScenePackage,$d as restoreStaticProxy,O0 as roughnessMipmaps,Zo as sceneResourceIndex,oc as screenPickPixel,Jm as screenPickRect,Qm as screenRay,E0 as sectionGeometry,Xc as selectBackend,Ix as simplifyGeometry,Tx as skyRadiance,gx as uniformState,Yd as webglMaxDirectLights,q0 as wholeSceneResources,Jn as writeScenePackage};
