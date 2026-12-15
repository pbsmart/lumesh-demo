import{C as yi,M as xe,O as me,Q as nr,a as Me,ad as wi,V as Ee,i as Fn,B as Wr,g as ar,b as Vn,p as ws,l as Er,c as bs,P as Br,S as Ir,R as xs,n as qr,Y as vt,Z as _r,a1 as Wt,a4 as qt,t as xt,L as Wn,D as Ct,m as yt,X as bi,_ as xi,a0 as zi,a3 as Si,I as Pe,j as qn,H as ki,a6 as _n,ae as Yn,h as Hn,ac as Zn,f as Xn,w as Mi,af as jt,ag as Ne,ah as Kn,v as Jn,a8 as Qn,e as ea,u as ta,r as zs}from"./RenderGraph-BstGOcHk.js";import{M as he,C as Be,V as Ss,u as we,a as dt,b as _t,H as Ei,p as ye,i as Ge,f as Bi,r as Rr,h as ra,j as sa,k as ia,S as na,I as Bt}from"./NodeFrame-jFLMYDGW.js";import{T as Yt,a as aa,c as or,b as ks,v as Ms}from"./ComputeTask-6-KLXBsV.js";const Gl={clamp:(r,e,t)=>Math.max(e,Math.min(r,t)),degToRad:r=>r*(Math.PI/180),radToDeg:r=>r*(180/Math.PI),lerp:(r,e,t)=>(1-t)*r+t*e};class Ht extends he{clone(){return new Ht().copy(this)}}class qe extends he{constructor(e={}){super(e),this.specular=new Be(3355443),this.exponent=30,e.specular!==void 0&&this.specular.set(e.specular),e.shininess!==void 0&&(this.shininess=e.shininess)}get shininess(){return this.exponent}set shininess(e){if(!Number.isFinite(Math.fround(e))||e<1)throw new RangeError("Invalid shininess");this.exponent=e}state(){return[...super.state(),this.shininess,this.specular.r,this.specular.g,this.specular.b]}copy(e){return super.copy(e),this.shininess=e.shininess,this.specular.copy(e.specular),this}clone(){return new qe().copy(this)}}class _e extends he{constructor(e={}){super(e),this.steps=4,e.bands!==void 0&&(this.bands=e.bands)}get bands(){return this.steps}set bands(e){if(!Number.isInteger(e)||e<2||e>256)throw new RangeError("Invalid toon bands");this.steps=e}state(){return[...super.state(),this.bands]}copy(e){return super.copy(e),this.bands=e.bands,this}clone(){return new _e().copy(this)}}class Ye extends he{constructor(e={}){super(e),this.matcap=e.matcap??null}state(){return[...super.state(),this.matcap,this.matcap?.version]}copy(e){return super.copy(e),this.matcap=e.matcap,this}clone(){return new Ye().copy(this)}}class Ar extends yi{constructor(e=50,t=1,s=.1,i=2e3){super(),this.fov=e,this.aspect=t,this.near=s,this.far=i,this.isPerspectiveCamera=!0,this.filmGauge=35,this.updateProjectionMatrix()}checkFilm(){if(!(this.filmGauge>0&&this.aspect>0)||!Number.isFinite(this.filmGauge)||!Number.isFinite(this.aspect))throw new RangeError("Invalid film gauge or aspect")}getFilmWidth(){return this.checkFilm(),this.filmGauge*Math.min(1,this.aspect)}getFilmHeight(){return this.checkFilm(),this.filmGauge/Math.max(1,this.aspect)}getFocalLength(){return .5*this.getFilmHeight()/Math.tan(this.fov*Math.PI/360)}setFocalLength(e){if(!Number.isFinite(e)||e<=0)throw new RangeError("Invalid focal length");const t=Math.atan(.5*this.getFilmHeight()/e)*360/Math.PI;if(!(t>0&&t<180))throw new RangeError("Focal length out of range");this.fov=t,this.updateProjectionMatrix()}getEffectiveFOV(){return Math.atan(Math.tan(this.fov*Math.PI/360)/this.zoom)*360/Math.PI}updateProjectionMatrix(){const{fov:e,aspect:t,near:s,far:i,zoom:n}=this;if(![e,t,s,i,n].every(Number.isFinite)||e<=0||e>=180||t<=0||s<=0||i<=s||n<=0)throw new RangeError("Invalid perspective camera parameters");const a=n/Math.tan(e*Math.PI/360),o=i/(s-i);this.setProjection(new xe().set(a/t,0,0,0,0,a,0,0,0,0,o,s*o,0,0,-1,0))}}class Es extends me{constructor(){super(...arguments),this.isBone=!0}}class It extends me{constructor(){super(...arguments),this.deferredDecals=[],this.isScene=!0,this.environment=null,this.lightProbeGrid=null,this.reflectionProbes=[],this.environmentRotation=0,this.environmentIntensity=1,this.backgroundIntensity=1,this.exposure=1,this.shadowBudgetBytes=128*1024*1024,this.debugView="color",this.background=null,this.sky=null,this.fog=null}}class Bs extends me{constructor(){super(...arguments),this.isGroup=!0}}class Zt{constructor(e,t,s,i=[]){if(this.name=e,this.duration=t,!Number.isFinite(t)||t<0||!s.length||s.some(n=>n.times[n.times.length-1]>t))throw new RangeError("动画时长必须非负且覆盖所有轨道");if(i.some(n=>!n.name||!Number.isFinite(n.time)||n.time<0||n.time>t))throw new RangeError("动画标记无效");this.tracks=[...s],this.markers=i.map(n=>({...n})).sort((n,a)=>n.time-a.time)}}class zt{constructor(e,t,s,i,n,a=!1){if(this.name=e,this.size=i,this.interpolation=n,this.quaternion=a,this.times=Float64Array.from(t),this.values=Float64Array.from(s),!["STEP","LINEAR","CUBICSPLINE"].includes(n))throw new RangeError("未知插值方式");const o=n==="CUBICSPLINE";if(!Number.isSafeInteger(i)||i<=0||!t.length||t.length*i*(o?3:1)!==s.length||!this.values.every(Number.isFinite))throw new RangeError("关键帧数量或数值无效");if(!this.times.every((c,l,u)=>Number.isFinite(c)&&c>=0&&(!l||c>u[l-1])))throw new RangeError("关键帧时间必须非负且严格递增");if(a)for(let c=o?i:0;c<s.length;c+=o?3*i:i){const l=Math.hypot(s[c],s[c+1],s[c+2],s[c+3]);if(!l||!Number.isFinite(l))throw new RangeError("四元数无效");if(!o)for(let u=c;u<c+i;u++)this.values[u]/=l}}sample(e,t=new Float64Array(this.size),s){if(!Number.isFinite(e)||t.length<this.size)throw new RangeError("采样参数无效");const{times:i,values:n,size:a,interpolation:o}=this;let c=s?.index??0;if(i[c]>e||i[c+1]<=e){let h=i.length;for(c=0;c+1<h;){const f=c+h>>>1;i[f]<=e?c=f:h=f}}s&&(s.index=c);const l=o==="CUBICSPLINE",u=(l?3*c+1:c)*a;if(o==="STEP"||c===i.length-1||e<=i[c])for(let h=0;h<a;h++)t[h]=n[u+h];else{const h=i[c+1]-i[c],f=(e-i[c])/h,p=u+(l?3:1)*a;if(l){const d=1-f,m=f*f*(3-2*f);for(let g=0;g<a;g++)t[g]=(1-m)*n[u+g]+m*n[p+g]+h*f*d*(d*n[u+a+g]-f*n[p-a+g])}else{let d=1-f,m=f;if(this.quaternion){let g=0;for(let v=0;v<4;v++)g+=n[u+v]*n[p+v];if(Math.abs(g)<.999999){const v=Math.acos(Math.abs(g));d=Math.sin(d*v)/Math.sin(v),m=Math.sin(m*v)/Math.sin(v)}g<0&&(m=-m)}for(let g=0;g<a;g++)t[g]=d*n[u+g]+m*n[p+g]}}if(this.quaternion){const h=Math.hypot(t[0],t[1],t[2],t[3]);if(!h||!Number.isFinite(h))throw new RangeError("四元数插值退化");for(let f=0;f<4;f++)t[f]/=h}return t}}class Ii extends zt{constructor(e,t,s,i="LINEAR",n=3){super(e,t,s,n,i)}}class Ri extends zt{constructor(e,t,s,i="LINEAR"){super(e,t,s,1,i)}}class st extends zt{constructor(e,t,s,i="LINEAR"){super(e,t,s,4,i,!0)}}class Ai extends zt{constructor(e,t,s,i="LINEAR"){super(e,t,s,3,i)}}class Xt extends zt{constructor(e,t,s){super(e,t,Array.from(s,Number),1,"STEP")}}function Is(r){const e=Math.hypot(r[0],r[1],r[2],r[3]);if(!e)throw new RangeError("四元数混合退化");for(let t=0;t<4;t++)r[t]/=e}function cr(r,e){return r[0]*e[0]+r[1]*e[1]+r[2]*e[2]+r[3]*e[3]}function oa(r,e,t,s){const i=new nr(t[0],t[1],t[2],t[3]).invert().multiply(new nr(e[0],e[1],e[2],e[3])).normalize(),n=Math.hypot(i.x,i.y,i.z);if(!n)return;const a=s*Math.atan2(n,Math.abs(i.w)),o=(i.w<0?-1:1)*Math.sin(a)/n;i.set(i.x*o,i.y*o,i.z*o,Math.cos(a));const c=new nr(r[0],r[1],r[2],r[3]).multiply(i).normalize();r.set([c.x,c.y,c.z,c.w])}class ca{constructor(e,t,s){this.layer=e,this.mask=t,this.inputs=[],this.value=new Float64Array(s)}mix(e,t){const s=this.value,i=this.layer?this.layer.enabled?this.layer.weight*this.mask:0:1;if(!i){s.set(e);return}const n=this.inputs[0].binding.track,a=n instanceof st,o=n instanceof Xt,c=t==="scale"||t.startsWith("scale.");let l=1,u=0;for(const m of this.inputs){const g=m.weight=m.action.getEffectiveWeight();if(m.action.blendMode==="additive"){if(o)throw new Error("离散轨道不支持叠加");continue}g>l&&(u*=l/g,l=g),u+=g/l}const h=l>1?0:Math.max(0,1-u);let f=0,p;s.fill(0);for(const{action:m,binding:g,weight:v}of this.inputs){if(!v||m.blendMode==="additive")continue;const y=g.buffer;if(o)v>f&&(s[0]=y[0]),f=Math.max(v,f);else{const x=a&&cr(p??=y,y)<0?-1:1,b=v/l/Math.max(1,u);for(let w=0;w<s.length;w++)s[w]+=y[w]*b*x}}if(o){(h>f||i<.5)&&(s[0]=e[0]);return}const d=a&&p&&cr(p,e)<0?-1:1;for(let m=0;m<s.length;m++)s[m]+=e[m]*h*d;if(a&&Is(s),i<1){const m=(1-i)*(a&&cr(s,e)<0?-1:1);for(let g=0;g<s.length;g++)s[g]=s[g]*i+e[g]*m;a&&Is(s)}for(const{action:m,binding:g,weight:v}of this.inputs){if(m.blendMode!=="additive")continue;const y=v*i,x=g.referenceAt(m.referenceTime);if(a)oa(s,g.buffer,x,y);else for(let b=0;b<s.length;b++)if(c){if(x[b]===0)throw new RangeError("叠加缩放的参考尺度不能为零");s[b]*=1+y*(g.buffer[b]/x[b]-1)}else s[b]+=y*(g.buffer[b]-x[b])}for(let m=0;m<s.length;m++)if(!Number.isFinite(s[m]))throw new RangeError("动画混合结果超出范围")}}class la{constructor(e){this.target=e,this.poses=[]}add(e,t){if(this.target.initial.length!==t.track.size)throw new Error("动画轨道写入冲突");const{layer:s}=e;let i=this.poses.find(n=>n.layer===s);if(!i)i=new ca(s,t.maskWeight,t.track.size),this.poses.push(i);else if(i.mask!==t.maskWeight||i.inputs.some(n=>n.action===e))throw new Error("动画轨道写入冲突");t.target=this.target,i.inputs.push({action:e,binding:t,weight:0})}mix(){let e=this.target.initial;for(const t of this.poses)t.mix(e,this.target.key),e=t.value}get value(){return this.poses[this.poses.length-1].value}}class fa{constructor(){this.groups=new Map}bind(e){const t=new Map,s=new Map;for(const[n,a]of e){if(a.muted)continue;let o=s.get(n.layer);o||s.set(n.layer,o=[]),o.push(n)}const i=[...s].sort(([n],[a])=>(n?.order??-1/0)-(a?.order??-1/0));for(const[,n]of i)for(const a of n){const o=e.get(a);for(const c of o.bindings){if(!c.maskWeight)continue;const{owner:l,key:u}=c.target;let h=t.get(l);h||t.set(l,h=new Map);let f=h.get(u);if(!f){for(const d of h.keys())if(u.startsWith(d+".")||d.startsWith(u+"."))throw new Error("动画轨道分量冲突");const p=this.groups.get(l)?.get(u);f=new la(p?.target??c.target),h.set(u,f)}f.add(a,c)}}for(const[n,a]of this.groups)for(const[o,c]of a)if(!t.get(n)?.has(o)){const{target:l}=c;l.restore?l.restore():l.write(l.initial)}this.groups=t}apply(){for(const e of this.groups.values())for(const t of e.values())t.mix();for(const e of this.groups.values())for(const t of e.values())t.target.write(t.value)}}function Pr(r,e,t){if(!e)return r;if(e.startsWith("/")){let n=r;for(const a of e.slice(1).split("/")){if(!a)throw new Error("动画节点路径无效 "+e);const o=n.children.filter(c=>c.name===a);if(o.length>1)throw new Error("动画节点重名，请指定稳定标识 "+e);if(!o.length)return;n=o[0]}return n}const s=/^nodes\[(\d+)\]$/.exec(e);if(s)return t[Number(s[1])];let i;return r.traverse(n=>{if(!(e.startsWith("#")?"#"+n.id!==e:n.name!==e)){if(i)throw new Error("动画节点重名，请指定稳定标识 "+e);i=n}}),i}function Rs(r,e){let t=r;for(;t&&t!==e;)t=t.parent;return t===e}const As=new WeakMap;function ua(r,e,t,s){if(!r.mask)return 1;let i=As.get(r);i||As.set(r,i=new WeakMap);let n=i.get(e);const a=wi();if(!n||n.revision!==a||n.nodes!==t){const o=new Map;for(const c of r.mask){const l=Pr(e,c.path,t);if(!l)throw new Error("动画遮罩节点不存在 "+c.path);const u=c.weight??1;c.recursive?l.traverse(h=>o.set(h,u)):o.set(l,u)}i.set(e,n={revision:a,nodes:t,weights:o})}return n.weights.get(s)??0}function lr(r,e){const t=r[e];if(typeof t=="number")return{owner:r,key:e,initial:[t],write:s=>{r[e]=s[0]}}}function Ps(r,e,t,s){return s==="x"||s==="y"?{owner:r,key:e+"."+s,initial:[t[s]],write:i=>{t[s]=i[0]}}:{owner:r,key:e,initial:[t.x,t.y],write:i=>{t.set(i[0],i[1])}}}const Ls=new WeakSet;function ha(r,e,t){if(t instanceof Xt)return e!=="visible"?void 0:{owner:r,key:e,initial:[+r.visible],write:d=>{r.visible=!!d[0]}};if(t instanceof st){if(e!=="quaternion")return;const d=r.quaternion;return{owner:r,key:"rotation",initial:[d.x,d.y,d.z,d.w],write:m=>{d.set(m[0],m[1],m[2],m[3])}}}const s=/^morphTargetInfluences(?:\[(\d+)\])?$/.exec(e);if(s&&r instanceof Me){const d=r.morphTargetInfluences;if(!d.length)return;const m="morphTargetInfluences";if(s[1]!==void 0){const g=Number(s[1]);return g>=d.length?void 0:{owner:d,key:m+"."+g,initial:[d[g]],write:v=>{d[g]=v[0]}}}return{owner:d,key:m,initial:[...d],write:g=>{for(let v=0;v<t.size;v++)d[v]=g[v]}}}const i=/^pivot(?:\.([xyz]))?$/.exec(e);if(i){const d=i[1],m=d?[r.pivot?.[d]??0]:r.pivot?.toArray()??[0,0,0],g=v=>{r.pivot||(r.pivot=new Ee,Ls.add(r.pivot)),d?r.pivot[d]=v[0]:r.pivot.fromArray(v)};return{owner:r,key:e,initial:m,write:g,restore(){g(m);const v=r.pivot;v&&Ls.has(v)&&v.x===0&&v.y===0&&v.z===0&&(r.pivot=null)}}}const n=/^(position|rotation|scale)(?:\.([xyz]))?$/.exec(e);if(n){const d=r[n[1]],m=n[2];return m?{owner:r,key:e,initial:[d[m]],write:g=>{d[m]=g[0]}}:{owner:r,key:e,initial:[d.x,d.y,d.z],write:g=>{d.set(g[0],g[1],g[2])}}}if(e==="fov"&&r instanceof Ar||e==="zoom"&&r instanceof yi){const d=r;return{owner:r,key:e,initial:[d[e]],write:m=>{if(m[0]<=0||!Number.isFinite(m[0])||e==="fov"&&m[0]>=180)throw new RangeError("相机动画参数无效");d[e]=m[0],d.updateProjectionMatrix()}}}if(e==="intensity")return lr(r,e);const a=/^material(?:\[(\d+)\])?\.(.+)$/.exec(e);if(!a||!(r instanceof Me))return;const o=Number(a[1]??0);if(o>=r.materialCount)return;const c=r.getMaterialAt(o),l=c,u=a[2];if(/^(opacity|alphaTest|roughness|metalness|emissiveIntensity|uvRotation)$/.test(u))return lr(l,u);const h=/^(uvOffset|uvTiling|uvCenter)(?:\.([xy]))?$/.exec(u);if(h)return Ps(c,h[1],c[h[1]],h[2]);const f=/^(map|[a-zA-Z]+Map)\.(offset|repeat|center|rotation)(?:\.([xy]))?$/.exec(u);if(f){const d=l[f[1]];return d instanceof Yt?f[2]==="rotation"?f[3]?void 0:{owner:d,key:"rotation",initial:[d.rotation],write:m=>{d.rotation=m[0]}}:Ps(d,f[2],d[f[2]],f[3]):void 0}if(u==="color"||u==="emissive"){const d=l[u];return d instanceof Be?{owner:c,key:u,initial:[d.r,d.g,d.b],write:m=>{d.setRGB(m[0],m[1],m[2])}}:void 0}const p=/^(extension\.)?uniforms\.([a-zA-Z_]\w*)\.value$/.exec(u);if(p){const m=(p[1]?l.extension:l)?.uniforms;if(m&&Object.hasOwn(m,p[2])){const g=m[p[2]];if(g.type==="f32")return lr(g,"value")}}}class $s{constructor(e,t,s){this.root=e,this.track=t,this.nodes=s,this.revision=-1,this.maskWeight=1,this.cursor={index:0};const i=t.name.indexOf(".");this.prefix=t.name.slice(0,i);const n=i<0?void 0:Pr(e,this.prefix,s);if(!n)throw new Error("动画节点不存在 "+t.name);this.node=n,this.path=t.name.slice(i+1),this.isTransform=/^(position|rotation|scale|pivot|quaternion)(?:\.|$)/.test(this.path),this.buffer=new Float64Array(t.size),this.target=this.resolve()}resolve(e=this.node){const t=ha(e,this.path,this.track);if(!t||t.initial.length!==this.track.size)throw new Error("无法绑定动画轨道 "+this.track.name);return t}prepare(e){let t=this.node,s=this.maskWeight;const i=wi();if(e!==this.layer||i!==this.revision){if(i!==this.revision&&(this.revision>=0&&this.prefix.startsWith("/")||!Rs(t,this.root))&&(t=Pr(this.root,this.prefix,this.nodes)),!t||!Rs(t,this.root))throw new Error("动画节点已脱离根对象 "+this.track.name);s=e?ua(e,this.root,this.nodes,t):1,e&&(!e.morph&&this.path.startsWith("morphTargetInfluences")||!e.material&&this.path.startsWith("material"))&&(s=0)}else if(this.isTransform||!s)return!1;const n=this.path.startsWith("morphTargetInfluences")&&t instanceof Me?t:void 0;if(s&&n&&n.morphTargetInfluences.length!==n.geometry.morphTargetCount)throw new Error("形变权重数量与目标不符 "+this.track.name);let a=this.target;if(t!==this.node||s&&(!this.maskWeight||this.path.startsWith("material")||n&&n.morphTargetInfluences!==a.owner)){const c=this.resolve(t);(t!==this.node||!this.maskWeight||c.owner!==a.owner)&&(a=c)}const o=t!==this.node||e!==this.layer||s!==this.maskWeight||a!==this.target;return this.node=t,this.maskWeight=s,this.layer=e,this.revision=i,this.target=a,o}sample(e){this.track.sample(e,this.buffer,this.cursor)}referenceAt(e){return(!this.reference||e!==this.referenceTime)&&(this.reference=this.track.sample(e),this.referenceTime=e),this.reference}}function Ue(r,e){const{x:t,z:s}=e.translation,i=Math.cos(r.yaw),n=Math.sin(r.yaw);return{translation:new Ee(r.translation.x+i*t+n*s,0,r.translation.z+i*s-n*t),yaw:r.yaw+e.yaw}}function Ot(r){return Ue({translation:new Ee,yaw:-r.yaw},{translation:r.translation.clone().multiplyScalar(-1),yaw:0})}function da(r,e){if(!Number.isSafeInteger(e))throw new RangeError("根运动跨越循环过多");e<0&&(r=Ot(r));let t=Ae.identity();for(let s=Math.abs(e);s;s=Math.floor(s/2))s%2&&(t=Ue(t,r)),r=Ue(r,r);return t}function Lr(r){return Math.hypot(r[1],r[3])<1e-12?0:2*Math.atan2(r[1],r[3])}function pa(r,e,t){const s=Ae.identity();for(const{target:i,track:n}of r)if(i.owner===e)switch(i.key){case"position":s.translation.fromArray(n.sample(t)).y=0;break;case"position.x":s.translation.x=n.sample(t)[0];break;case"position.z":s.translation.z=n.sample(t)[0];break;case"rotation.y":s.yaw=n.sample(t)[0];break;case"rotation":{const a=n.sample(t);s.yaw=n instanceof st?Lr(a):a[1]}}return s}class Ae{constructor(e){this.node=e,this.pending=Ae.identity(),this.step=Ae.identity(),this.total=0,this.largest=1}static identity(){return{translation:new Ee,yaw:0}}clear(){this.pending=Ae.identity()}consume(){const e=this.pending;return this.clear(),e}sample(e,t,s,i){if(!Number.isFinite(s)||!Number.isFinite(i))throw new RangeError("根运动区间必须为有限秒数");const n=e.limit;return n!==1/0&&(s=Math.max(0,Math.min(n,s)),i=Math.max(0,Math.min(n,i))),this.interval(e,t,s,i)}interval(e,t,s,i){const n=e.clip.duration;if(s===i||!n)return Ae.identity();const a=Math.floor(s/n),o=Math.floor(i/n);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(o))throw new RangeError("根运动跨越循环过多");const c=u=>pa(t,this.node,u);let l;if(e.reflected(1))l=Ue(Ot(c(e.localTime(s))),c(e.localTime(i)));else{const u=c(s-a*n),h=c(i-o*n);if(l=Ot(u),o!==a){const f=Ue(c(n),Ot(c(0)));l=Ue(l,da(f,o-a))}l=Ue(l,h)}if(l.yaw=Math.atan2(Math.sin(l.yaw),Math.cos(l.yaw)),![l.translation.x,l.translation.z,l.yaw].every(Number.isFinite))throw new RangeError("根运动区间计算溢出");return l}strip(e){const{target:t,buffer:s,track:i}=e;if(t.owner===this.node)switch(t.key){case"position":s[0]=e.referenceAt(0)[0],s[2]=e.referenceAt(0)[2];break;case"position.x":case"position.z":case"rotation.y":s[0]=e.referenceAt(0)[0];break;case"rotation":if(i instanceof st){const n=(Lr(e.referenceAt(0))-Lr(s))/2,a=Math.cos(n),o=Math.sin(n),[c,l,u,h]=s;s.set([a*c+o*u,a*l+o*h,a*u-o*c,a*h-o*l])}else s[1]=e.referenceAt(0)[1]}}begin(){this.largest=1,this.total=this.step.yaw=0,this.step.translation.setScalar(0)}add(e,t,s,i,n){if(!n||!t.some(({target:o})=>o.owner===this.node&&["position","position.x","position.z","rotation","rotation.y"].includes(o.key)))return;if(n>this.largest){const o=this.largest/n;this.total*=o,this.step.translation.multiplyScalar(o),this.step.yaw*=o,this.largest=n}if(n/=this.largest,this.total+=n,s===i||!e.clip.duration)return;const a=this.interval(e,t,s,i);this.step.translation.addScaledVector(a.translation,n),this.step.yaw+=a.yaw*n}commit(){if(!this.total)return;const e=1/Math.max(1,this.total);this.step.translation.multiplyScalar(e),this.step.yaw*=e,this.pending=Ue(this.pending,this.step)}}const Os="once",ga="repeat",ma="pingpong";class va{constructor(e,t){this.clip=e,this.mixer=t,this.paused=!1,this.time=0,this.timeScale=1,this.clampWhenFinished=!1,this.weight=1,this.blendMode="normal",this.referenceTime=0,this.mode=ga,this.repetitions=1/0}get layer(){return this.currentLayer}setLayer(e){return this.mixer.defer(()=>this.setLayer(e))?this:(this.currentLayer=e,this)}setLoop(e,t=1/0){if(e!==Os&&t!==1/0&&(!Number.isSafeInteger(t)||t<1))throw new RangeError("重复次数无效");return this.mixer.defer(()=>this.setLoop(e,t))?this:(this.mode=e,this.repetitions=e===Os?1:t,this.mixer.refreshLoop(this),this)}setEffectiveWeight(e){if(!Number.isFinite(e)||e<0)throw new RangeError("动画权重无效");return this.mixer.defer(()=>this.setEffectiveWeight(e))?this:(this.weight=e,this.transition=void 0,this)}setAdditive(e=0){if(!Number.isFinite(e)||e<0||e>this.clip.duration)throw new RangeError("叠加参考时间无效");return this.mixer.defer(()=>this.setAdditive(e))?this:(this.referenceTime=e,this.blendMode="additive",this)}factor(e=this.mixer.time){const t=this.transition;return t?e>=t.end?t.to:e<=t.start?t.from:t.from+(t.to-t.from)*(e-t.start)/(t.end-t.start):1}getEffectiveWeight(e=this.mixer.time){if(!Number.isFinite(this.weight)||this.weight<0)throw new RangeError("动画权重无效");return this.factor(e)*this.weight}get fadeEnd(){return this.transition?.to===0?this.transition.end:1/0}fade(e,t,s){if(!Number.isFinite(e)||e<0)throw new RangeError("淡化时长无效");if(this.mixer.defer(()=>this.fade(e,t,s)))return this;const i=this.mixer.time;return this.transition={start:i,end:i+e,from:t,to:s},this.mixer.refresh(this),this}fadeIn(e){return this.fade(e,0,1)}fadeOut(e){return this.fade(e,this.factor(),0)}crossFadeTo(e,t){if(e===this||e.mixer!==this.mixer)throw new Error("交叉过渡要求同一混合器的两个动作");return this.mixer.defer(()=>this.crossFadeTo(e,t))?this:(e.fade(t,e.transition?e.factor():0,1).play(),this.fadeOut(t))}crossFadeFrom(e,t){return e.crossFadeTo(this,t),this}get limit(){return this.clip.duration?this.clip.duration*this.repetitions:0}play(){return this.mixer.activate(this),this}stop(){return this.mixer.deactivate(this),this}reset(){return this.mixer.defer(()=>this.reset())?this:(this.time=0,this.transition=void 0,this.paused=!1,this.mixer.rewindIfActive(this),this)}reflected(e){return this.mode===ma&&e%2!==0}localTime(e){const t=this.clip.duration;if(!t)return 0;if(e>=this.limit)return this.reflected(this.repetitions-1)?0:t;const s=Math.floor(e/t),i=e-s*t;return this.reflected(s)?t-i:i}}function ya(r,e,t,s,i,n){const{duration:a,markers:o}=r.clip;if(!o.length||!a||t===s)return;const c=s>t,l=e.segments[e.segments.length-1],u=Math.max(Math.abs(l.time*l.speed),Math.abs(l.cursor)),h=m=>{const g=2*Number.EPSILON*Math.max(u,Math.abs(m));return m===0?0:m+(c?g:-g)};t=h(t),s=h(s);const f=c?Math.floor(t/a):Math.ceil(s/a)-1,p=Math.floor(Math.max(t,s)/a);if(!Number.isSafeInteger(f)||!Number.isSafeInteger(p))throw new RangeError("标记跨越循环过多，请使用 seek 定位");const d=new Set;for(let m=0;m<=p-f;m++){const g=c?f+m:p-m;if(g*a>=e.upper||g*a<e.lower)continue;const v=r.reflected(g),y=c!==v?1:-1;for(let x=0;x<o.length;x++){const b=o[y>0?x:o.length-1-x],w=v?a-b.time:b.time,z=w===a?(g+1)*a:g*a+w;if(c?z<=t||z>s:z<s||z>=t)continue;const S=z+":"+b.name;d.has(S)||(d.add(S),n.push({elapsed:i(z),event:{type:"marker",marker:b,action:r,direction:y}}))}}}function fr(r,e,t){if(!Number.isFinite(t))throw new RangeError("动画速度无效");const s=r.segments;if(!r.resume&&s[s.length-1].speed===t)return;for(;s.length&&s[s.length-1].time>=e;)s.pop();const i=s[s.length-1];(!i||i.speed!==t||i.cursor+(e-i.time)*t!==r.cursor)&&s.push({time:e,cursor:r.cursor,speed:t}),r.resume=!1}function wa(r,e){let t=0,s=r.length;for(;t+1<s;){const n=t+s>>>1;r[n].time<=e?t=n:s=n}const i=r[t];return i.cursor+(e-i.time)*i.speed}function Rt(r,e,t){r.cursor=Math.max(r.lower,Math.min(r.upper,t)),e.time=r.cursor===e.clip.duration&&r.origin===e.clip.duration?r.origin:e.localTime(r.cursor)}class ba{constructor(e,t=[]){this.root=e,this.nodes=t,this.actions=new Map,this.active=new Map,this.properties=new fa,this.listeners=new Map,this.dispatching=!1,this.flushing=!1,this.pending=[],this.dirty=!1,this.correction=0,this.historyVersion=0,this.time=0,this.timeScale=1}invalidateHistory(){this.historyVersion++,Fn(this.root)}setPoseLOD(e){return this.defer(()=>this.setPoseLOD(e))||this.poseLOD===e?this:(e?.attach(this),this.poseLOD?.attach(void 0),this.poseLOD=e,this.invalidateHistory(),(!e||e.stride)&&this.evaluate(!0),this)}checkPoseError(e){if(this.dispatching)throw new Error("请在动画更新后检查姿态误差");return this.poseLOD?.reject(e)?(this.invalidateHistory(),this.evaluate(!0),!0):!1}setRootMotion(e){if(this.defer(()=>this.setRootMotion(e)))return this;if(e){let t=e;for(;t&&t!==this.root;)t=t.parent;if(!t)throw new Error("根运动节点必须属于混合器的对象树")}return this.motion=e&&new Ae(e),this.invalidateHistory(),this.evaluate(),this}consumeRootMotion(){return this.motion?.consume()??Ae.identity()}sampleRootMotion(e,t,s){if(!this.motion)throw new Error("未设置根运动节点");if(this.actions.get(e.clip)!==e)throw new Error("动作未绑定到此混合器");if(e.layer||e.blendMode!=="normal")throw new Error("仅支持普通基础动作");const i=e.clip.tracks.map(n=>new $s(this.root,n,this.nodes));return this.motion.sample(e,i,t,s)}addEventListener(e,t){this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t)}removeEventListener(e,t){this.listeners.get(e)?.delete(t)}clipAction(e){let t=this.actions.get(e);return t||(t=new va(e,this),this.actions.set(e,t)),t}defer(e){return this.dispatching?(this.pending.push(e),!0):!1}activate(e){if(this.dispatching){this.pending.push(()=>this.activate(e));return}if(this.active.has(e))return;if(this.actions.get(e.clip)!==e)throw new Error("动作未绑定到此混合器");if(!Number.isFinite(e.timeScale))throw new RangeError("动画速度无效");if(!Number.isFinite(e.time)||e.time<0)throw new RangeError("时间必须为非负秒数");const t=e.clip.tracks.map(l=>new $s(this.root,l,this.nodes)),{time:s,clip:i,limit:n}=e,a=this.time;this.active.size||(this.time=s);const o=s===i.duration&&e.timeScale*this.timeScale<0,c={bindings:t,origin:s,cursor:s,finished:!1,muted:!1,resume:!1,segments:[{time:this.time,cursor:s,speed:e.paused?0:e.timeScale}],lower:n===1/0?-1/0:o?i.duration-n:0,upper:n===1/0?1/0:o?i.duration:n};Rt(c,e,s),this.active.set(e,c),this.dirty=!0;try{this.evaluate()}catch(l){throw this.active.delete(e),this.time=a,this.dirty=!0,this.evaluate(),l}}refreshLoop(e){const t=this.active.get(e);if(!t)return;const{clip:s,limit:i}=e,n=t.origin===s.duration&&e.timeScale*this.timeScale<0;t.lower=i===1/0?-1/0:n?s.duration-i:0,t.upper=i===1/0?1/0:n?s.duration:i,t.finished=!1,t.resume=!0,Rt(t,e,t.cursor),this.evaluate()}refresh(e){this.active.has(e)&&!this.dispatching&&this.evaluate()}rewindIfActive(e){const t=this.active.get(e);t&&(this.active.size===1&&(this.time=this.correction=0),t.segments=[{time:this.time,cursor:0,speed:e.timeScale}],t.resume=!1,t.origin=t.cursor=0,t.lower=e.limit===1/0?-1/0:0,t.upper=e.limit,t.finished=!1,this.motion?.clear(),this.invalidateHistory(),this.evaluate())}deactivate(e){if(this.dispatching){this.pending.push(()=>this.deactivate(e));return}this.active.delete(e)&&(e.reset(),this.active.size||(this.time=this.correction=0),this.dirty=!0,this.evaluate())}evaluate(e=!1,t=!1){const s=this.poseLOD;t&&s?.consumeChange()&&(this.invalidateHistory(),e=!0);const i=s?.stride===0&&this.active.size>0,n=s?.timing&&!i,a=n?performance.now():0;for(const[c,l]of this.active){const u=this.time>=c.fadeEnd;if(l.muted!==u&&(u&&!l.resume&&fr(l,c.fadeEnd,0),l.muted=u,this.dirty=!0),!(u||i))for(const h of l.bindings)h.prepare(c.layer)&&(this.dirty=!0),h.maskWeight&&(s?s.sample(h,c.time,c.clip.duration,c.timeScale*this.timeScale,e):h.sample(c.time),this.motion&&!c.layer&&c.blendMode==="normal"&&this.motion.strip(h))}if(i)return;const o=n?performance.now():0;this.dirty&&(this.properties.bind(this.active),this.dirty=!1),this.properties.apply(),n&&s.recordTiming(a,o,performance.now())}seek(e){if(!Number.isFinite(e)||e<0)throw new RangeError("时间必须为非负秒数");if(this.dispatching)return this.pending.push(()=>this.seek(e)),this;for(const[t,s]of this.active){!s.resume&&!s.finished&&fr(s,this.time,t.paused||s.muted?0:t.timeScale);const i=wa(s.segments,Math.min(e,t.fadeEnd));if(!Number.isFinite(i))throw new RangeError("动画速度无效");s.finished=!1,Rt(s,t,i),s.resume=!0}return this.correction=0,this.time=e,this.motion?.clear(),this.invalidateHistory(),this.evaluate(!0),this}advance(e,t,s,i){if(t.finished||!s)return;const n=Math.min(this.time,e.fadeEnd),a=Math.min(this.time+s,e.fadeEnd);if(n===a)return;const o=e.paused?0:e.timeScale;if(fr(t,n,o),o===0)return;const c=t.segments[t.segments.length-1],l=t.cursor,u=c.cursor+(a-c.time)*o;if(!Number.isFinite(u))throw new RangeError("动画速度无效");if(u===l)return;const h=Math.sign(u-l),f=Math.max(t.lower,Math.min(u,t.upper)),p=h>0?u>=t.upper:u<=t.lower,d=g=>Math.abs(n-this.time)+Math.abs((g-l)/o);this.listeners.get("marker")?.size&&ya(e,t,l,f,d,i);const m=e.clip.duration;if(m){const v=(h>0?Math.floor(f/m)-Math.floor(l/m):Math.ceil(f/m)-Math.ceil(l/m))-(p&&l!==f?h:0);if(v){const y=h>0?Math.floor(l/m):Math.ceil(l/m);i.push({elapsed:d((y+v)*m),event:{type:"loop",action:e,loopDelta:v}})}}Rt(t,e,f),p&&(t.finished=!0,(l!==f||!m)&&i.push({elapsed:d(f),event:{type:"finished",action:e,direction:h}}),e.clampWhenFinished||(this.active.delete(e),e.reset(),this.dirty=!0))}update(e){if(!Number.isFinite(e)||e<0)throw new RangeError("时间步长无效");if(this.dispatching)throw new Error("动画更新不可重入");if(this.pending.length){this.flushing=!0;try{for(const a of this.pending)a()}finally{this.flushing=!1,this.pending.length=0}}if(!this.active.size)return this;const t=e*this.timeScale;if(!Number.isFinite(t))throw new RangeError("动画速度无效");const s=t===0?0:t-this.correction,i=this.time+s;if(!Number.isFinite(i))throw new RangeError("动画时间溢出");const n=[];this.motion?.begin();for(const[a,o]of this.active)if(this.motion&&!a.layer&&a.blendMode==="normal"){const c=o.cursor,l=a.getEffectiveWeight(i);if(l&&this.poseLOD?.stride===0)for(const u of o.bindings)u.isTransform&&u.prepare(void 0)&&(this.dirty=!0);this.advance(a,o,s,n),this.motion.add(a,o.bindings,c,o.cursor,l)}else this.advance(a,o,s,n);t!==0&&(this.correction=i-this.time-s),this.time=i,this.evaluate(!1,!0),this.motion?.commit(),this.dispatching=!0;try{n.length>1&&n.sort((a,o)=>a.elapsed-o.elapsed);for(const{event:a}of n){const o=this.listeners.get(a.type);if(o)for(const c of[...o])c(a)}}finally{this.dispatching=!1}return this}stopAllAction(){if(this.dispatching)return this.pending.push(()=>this.stopAllAction()),this;this.flushing||(this.pending.length=0);const e=[...this.active.keys()];this.active.clear(),this.motion?.clear();for(const t of e)t.reset();return this.time=this.correction=0,this.properties.bind(this.active),this.dirty=!1,this}uncacheRoot(e){if(e===this.root){if(this.dispatching){this.pending.push(()=>this.uncacheRoot(e));return}this.stopAllAction(),this.motion=void 0,this.poseLOD?.attach(void 0),this.poseLOD=void 0,this.actions.clear(),this.pending.length=0}}}function ur(r){if(!(r instanceof Zt)||r.duration<=0)throw new Error("控制器需要正时长动画片段");return r}function xa(r,e){if(r instanceof Zt)return ur(r),(c,l)=>c(r,l);if(r.type==="1d"){const c=e(r.parameter),l=r.samples.map(({at:u,clip:h})=>({at:u,clip:ur(h)})).sort((u,h)=>u.at-h.at);if(l.length<2||l.some(({at:u},h)=>!Number.isFinite(u)||h>0&&(l[h-1].at===u||!Number.isFinite(u-l[h-1].at))))throw new Error("一维混合树需要至少两个不同的有限采样点");return(u,h)=>{let f=1;const p=c();for(;f<l.length-1&&p>l[f].at;)f++;const d=l[f-1].at,m=l[f].at,g=Math.max(0,Math.min(1,(p-d)/(m-d)));for(let v=0;v<l.length;v++)u(l[v].clip,h*(v===f?g:v===f-1?1-g:0))}}if(r.type!=="2d"||!r.triangles.length||r.parameters.length!==2||r.parameters[0]===r.parameters[1])throw new Error("二维混合树需要两个参数和三角形");const t=e(r.parameters[0]),s=e(r.parameters[1]),i=r.samples.map(({at:c,clip:l},u)=>{const[h,f]=c;if(c.length!==2||!Number.isFinite(h)||!Number.isFinite(f))throw new Error("二维混合树坐标无效");return{x:h,y:f,clip:ur(l),index:u}}),n=r.triangles.map(c=>{if(c.length!==3||!c.every(Number.isSafeInteger))throw new Error("二维混合树三角形索引无效");const[l,u,h]=c,f=i[l],p=i[u],d=i[h];if(!f||!p||!d)throw new Error("二维混合树三角形索引越界");const m=p.x-f.x,g=p.y-f.y,v=d.x-f.x,y=d.y-f.y,x=m*y-g*v;if(!Number.isFinite(x)||!x)throw new Error("二维混合树三角形退化");return{a:f,b:p,c:d,bx:m,by:g,cx:v,cy:y,det:x}}),a=n.flatMap(({a:c,b:l,c:u})=>[[c,l],[l,u],[u,c]]),o=new Float64Array(i.length);return(c,l)=>{const u=t(),h=s();o.fill(0);let f=!1;for(const{a:p,b:d,c:m,bx:g,by:v,cx:y,cy:x,det:b}of n){const w=u-p.x,z=h-p.y,S=(w*x-z*y)/b,k=(z*g-w*v)/b;if(S>=0&&k>=0&&S+k<=1){o[p.index]=1-(S+k),o[d.index]=S,o[m.index]=k,f=!0;break}}if(!f){let p=1/0;for(const[d,m]of a){const g=m.x-d.x,v=m.y-d.y,y=Math.max(0,Math.min(1,((u-d.x)*g+(h-d.y)*v)/(g*g+v*v))),x=Math.hypot(u-d.x-y*g,h-d.y-y*v);x<p&&(p=x,o.fill(0),o[d.index]=1-y,o[m.index]=y)}if(!Number.isFinite(p))throw new RangeError("二维混合树投影超出范围")}for(const p of i)c(p.clip,l*o[p.index])}}function za(r){const e=new Set,t=new Set;function s(i){if(!t.has(i)){if(e.has(i))throw new Error("动画图包含零时长环 "+i);e.add(i);for(const n of r.get(i)??[])!n.duration&&!n.exitTime&&s(n.to);e.delete(i),t.add(i)}}for(const i of r.keys())s(i)}function Sa(r,e,t){if(r==="trigger")return t.has(e.parameter);const s=e.value;switch(e.op){case"<":return r<s;case">":return r>s;case"<=":return r<=s;case">=":return r>=s;case"!=":return r!==s;default:return r===s}}class Pi{constructor(e,t,s=[]){if(this.triggers=new Set,this.motions=new Map,this.edges=new Map,this.weights=new Map,this.clips=new Map,this.active=new Set,this.outgoing=new Set,this.ticks=0,this.entered=0,this.fraction=0,this.updating=!1,this.addWeight=(n,a)=>{this.clips.set(n,this.getClipWeight(n)+a)},this.mixer=new ba(e,s),this.fixedStep=t.fixedStep??1/60,!Number.isFinite(this.fixedStep)||this.fixedStep<=0)throw new RangeError("动画固定步长无效");this.initial=this.current=t.initial,this.parameters=new Map(Object.entries(t.parameters??{}));for(const[n,a]of this.parameters)if(!n||a!=="trigger"&&typeof a!="boolean"&&!Number.isFinite(a))throw new Error("动画图参数无效 "+n);for(const[n,a]of Object.entries(t.states)){if(!n)throw new Error("动画状态名为空");this.motions.set(n,xa(a,o=>{if(typeof this.parameters.get(o)!="number")throw new Error("混合树缺少数值参数 "+o);return()=>this.parameters.get(o)}))}if(!this.motions.has(this.initial))throw new Error("动画初始状态不存在");for(const n of t.transitions)this.register(n);za(this.edges);for(const n of this.edges.values())n.sort((a,o)=>(o.priority??0)-(a.priority??0));const i=n=>{const a=n.action.clip;this.active.has(a)&&(this.getClipWeight(a)>0||this.outgoing.has(a))&&this.events?.push(n)};this.mixer.addEventListener("marker",i),this.mixer.addEventListener("loop",i),this.mixer.addEventListener("finished",i);try{this.sample(0)}catch(n){throw this.mixer.stopAllAction(),n}}register(e){if(!this.motions.has(e.from)||!this.motions.has(e.to))throw new Error("转场状态不存在");if(e.interruptible!==void 0&&typeof e.interruptible!="boolean")throw new Error("转场中断策略无效");if(!Number.isFinite(e.duration)||e.duration<0||!Number.isFinite(e.exitTime??0)||(e.exitTime??0)<0||!Number.isFinite(e.priority??0))throw new RangeError("转场时长、退出时间或优先级无效");const t=(e.conditions??[]).map(i=>{const{parameter:n,op:a,value:o}=i,c=this.parameters.get(n);if(c===void 0||(c==="trigger"?o!==void 0||a!==void 0:typeof o!=typeof c||typeof c=="number"&&!Number.isFinite(o)||!["==","!=","<",">","<=",">="].includes(a??"==")||typeof c=="boolean"&&a&&a!=="=="&&a!=="!="))throw new Error("动画转场条件无效 "+n);return Object.freeze({...i})}),s=this.edges.get(e.from)??[];s.push(Object.freeze({...e,conditions:Object.freeze(t)})),this.edges.set(e.from,s)}get state(){return this.current}get time(){return this.ticks*this.fixedStep}getWeight(e){return this.weights.get(e)??0}getClipWeight(e){return this.clips.get(e)??0}setParameter(e,t){const s=this.parameters.get(e);if(s===void 0||s==="trigger"||typeof s!=typeof t||typeof t=="number"&&!Number.isFinite(t))throw new Error("动画参数无效 "+e);return this.parameters.set(e,t),this}setTrigger(e){if(this.parameters.get(e)!=="trigger")throw new Error("未声明触发器 "+e);return this.triggers.add(e),this}select(){if(this.fade?.transition.interruptible===!1)return;const e=(this.ticks-this.entered)*this.fixedStep;for(const t of this.edges.get(this.current)??[])if(!(e+this.fixedStep*1e-10<(t.exitTime??0))&&t.conditions.every(s=>Sa(this.parameters.get(s.parameter),s,this.triggers))){for(const s of t.conditions)this.triggers.delete(s.parameter);return this.fade=t.duration?{transition:t,source:new Map(this.weights)}:void 0,this.current=t.to,this.entered=this.ticks,t}}sample(e){this.weights.clear();let t=!1;if(this.fade){const s=(this.ticks-this.entered)*this.fixedStep,i=this.fade.transition.duration;if(s+this.fixedStep*1e-10>=i)t=!0,this.fade=void 0;else{const n=s/i;for(const[a,o]of this.fade.source)this.weights.set(a,o*(1-n));this.weights.set(this.current,this.getWeight(this.current)+n)}}if(this.fade||this.weights.set(this.current,1),this.outgoing.clear(),t&&this.events)for(const[s,i]of this.clips)i>0&&this.outgoing.add(s);this.clips.clear();for(const[s,i]of this.weights)this.motions.get(s)(this.addWeight,i);for(const[s,i]of this.clips){const n=this.mixer.clipAction(s).setEffectiveWeight(i);this.active.has(s)||(n.play(),this.active.add(s))}for(const s of this.active){if(this.clips.has(s))continue;const i=this.mixer.clipAction(s);t&&i.weight>0?i.setEffectiveWeight(0):(i.stop(),this.active.delete(s))}if(this.mixer.update(e),t)for(const s of this.active)this.clips.has(s)||(this.mixer.clipAction(s).stop(),this.active.delete(s))}update(e,t){if(this.updating)throw new Error("动画控制器不可重入");const s=this.fraction+e/this.fixedStep,i=Math.floor(s+1e-10);if(e<0||!Number.isSafeInteger(i+this.ticks)||!Number.isFinite((i+this.ticks)*this.fixedStep))throw new RangeError("动画步长无效");this.fraction=s-i,this.updating=!0;try{for(let n=0;n<i;n++){this.active.size||this.sample(0);const a=this.select();this.ticks++,this.events=t?[]:void 0,this.sample(this.fixedStep),t&&t({time:this.time,state:this.current,transition:a,events:this.events})}}finally{this.events=void 0,this.updating=!1}return this}stop(){if(this.updating)throw new Error("动画控制器不可重入");return this.mixer.stopAllAction(),this.current=this.initial,this.ticks=this.entered=this.fraction=0,this.fade=void 0,this.active.clear(),this.outgoing.clear(),this.weights.clear(),this.clips.clear(),this.triggers.clear(),this}}class Yr extends Yt{constructor(e,t,s){if(super(e instanceof aa?e:{data:e,width:t,height:s}),this.source.images.length!==1)throw new RangeError("Expected one data image");this.semantic!=="hdr"&&(this.semantic="data")}clone(){const e=new Yr(this.source);return this.copyView(e),e}}class $r{constructor(){this.entries=new Map}get size(){return this.entries.size}acquire(e,t,s){if(s?.aborted)return Promise.reject(s.reason);let i=this.entries.get(e);if(!i){const c=new AbortController,l=Promise.resolve().then(()=>(c.signal.throwIfAborted(),t(c.signal)));i={control:c,pending:l,users:0},this.entries.set(e,i)}const n=i,a=()=>{--n.users||(this.entries.delete(e),n.control.abort(),n.resolved?n.resolved.dispose():n.pending.then(c=>c.dispose(),()=>{}))};function o(c){let l=!0;return{value:c,retain(){if(!l)throw new Error("Released asset");return n.users++,o(c)},release(){l&&(l=!1,a())}}}return n.users++,new Promise((c,l)=>{let u=!0;function h(p){u&&(u=!1,s?.removeEventListener("abort",f),a(),l(p))}function f(){h(s?.reason)}s?.addEventListener("abort",f,{once:!0}),n.pending.then(p=>{u&&(u=!1,s?.removeEventListener("abort",f),n.resolved=p,c(o(p)))},h)})}}function Nl(r){const e=new URL(r,globalThis.location?.href);if(!["http:","https:"].includes(e.protocol)||e.username||e.password)throw new TypeError("Invalid resource URL");return({signal:t,range:s})=>fetch(e,{signal:t,redirect:"error",headers:s?{Range:`bytes=${s.offset}-${s.offset+s.length-1}`}:void 0})}function Fl(r){if(!(r instanceof Blob))throw new TypeError("Expected resource Blob");return({range:e,maxBytes:t})=>{if(!e){if(r.size>t)throw new RangeError("Resource exceeds byte budget");return new Response(r)}const s=e.offset+e.length;if(s>r.size)throw new RangeError("Resource range out of bounds");return new Response(r.slice(e.offset,s),{status:206,headers:{"Content-Range":`bytes ${e.offset}-${s-1}/${r.size}`}})}}function ka(r,e,t){const s=r.get("content-encoding");if(s&&s.toLowerCase()!=="identity")throw new Error("Encoded resource range");const i=/^bytes (\d+)-(\d+)\/(\d+)$/i.exec(r.get("content-range")??""),n=e.offset+e.length;if(!i||Number(i[1])!==e.offset||Number(i[2])!==n-1||!Number.isSafeInteger(Number(i[3]))||Number(i[3])<n||t!==void 0&&Number(i[3])!==t)throw new RangeError("Invalid resource Content-Range")}async function Qe(r,e){const{maxBytes:t,signal:s,expectedBytes:i,onProgress:n,totalBytes:a}=e;s?.throwIfAborted();const o=e.range===void 0?void 0:{...e.range};if(!Number.isSafeInteger(t)||t<0)throw new RangeError("Invalid resource byte budget");if(o&&(!Number.isSafeInteger(o.offset)||o.offset<0||!Number.isSafeInteger(o.length)||o.length<=0||!Number.isSafeInteger(o.offset+o.length)))throw new RangeError("Invalid resource range");const c=o?.length??i;if(c!==void 0&&(!Number.isSafeInteger(c)||c<0||c>t||i!==void 0&&i!==c))throw new RangeError("Invalid resource length or budget");const l=c??t;let u;try{u=await r({maxBytes:l,range:o&&{...o},signal:s})}catch(d){throw s?.throwIfAborted(),d}const h=u.body?.getReader(),f=()=>{h?.cancel().catch(()=>{})};s?.addEventListener("abort",f,{once:!0});let p=!1;try{let d=function(b){if(b>l)throw new RangeError("Resource exceeds byte budget");if(c!==void 0&&b!==c)throw new RangeError("Resource length mismatch")};if(s?.throwIfAborted(),u.status!==(o?206:200)||!h)throw new Error("Resource HTTP "+u.status);o&&ka(u.headers,o,a);const m=u.headers.get("content-length");if(m!==null&&!u.headers.has("content-encoding")){if(!/^\d+$/.test(m))throw new RangeError("Invalid resource length");d(Number(m))}let g=0;const v=[];for(;;){const b=await h.read();if(s?.throwIfAborted(),b.done){p=!0;break}if(b.value.byteLength){if(g+=b.value.byteLength,g>l)throw new RangeError("Resource exceeds byte budget");v.push(b.value),n?.(g),s?.throwIfAborted()}}d(g);const y=new Uint8Array(g);let x=0;for(const b of v)y.set(b,x),x+=b.byteLength;return y}catch(d){throw s?.throwIfAborted(),d}finally{s?.removeEventListener("abort",f),h&&(p||await h.cancel().catch(()=>{}),h.releaseLock())}}function Ma(){const r=new URL("data:video/mp2t;base64,aW1wb3J0IHsgZW5jb2RlUGFnZXMgfSBmcm9tICcuL1NjZW5lRW5jb2RpbmcuanMnCmltcG9ydCB7IHdyaXRlU2NlbmVQYWNrYWdlIH0gZnJvbSAnLi9TY2VuZVBhY2thZ2UuanMnCmltcG9ydCB0eXBlIHsgU2NlbmVXb3JrZXJKb2IgfSBmcm9tICcuL1NjZW5lV29ya2VyLmpzJwoKLy8gT25seSBwbGFpbiBzbmFwc2hvdHMgZW50ZXIgdGhpcyBtb2R1bGUuIE5vIGFwcGxpY2F0aW9uIHJlZ2lzdHJ5IG9yIHNjZW5lIGNhbGxiYWNrcy4Kc2VsZi5vbm1lc3NhZ2UgPSBhc3luYyAoe2RhdGF9Ok1lc3NhZ2VFdmVudDxTY2VuZVdvcmtlckpvYj4pPT57CiAgdHJ5IHsKICAgIGNvbnN0IHZhbHVlID0gZGF0YS5raW5kPT09J3BhZ2VzJyA/IGF3YWl0IGVuY29kZVBhZ2VzKGRhdGEucGFnZXMpIDogYXdhaXQgd3JpdGVTY2VuZVBhY2thZ2UoZGF0YS5hcmNoaXZlLGRhdGEub3B0aW9ucykKICAgIHNlbGYucG9zdE1lc3NhZ2Uoe29rOnRydWUsdmFsdWV9KQogIH0gY2F0Y2ggKGVycm9yKSB7CiAgICBzZWxmLnBvc3RNZXNzYWdlKHtvazpmYWxzZSxtZXNzYWdlOmVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogU3RyaW5nKGVycm9yKX0pCiAgfQp9Cg==",import.meta.url);return new Worker(r,{type:"module",name:"Lumesh scene encoder"})}async function Ea(r,e,t){const{signal:s,worker:i,onWorkerFallback:n}=r;if(s?.throwIfAborted(),!i)return t();let a,o;try{const c=a=typeof i=="function"?i():Ma();return await new Promise((l,u)=>{o=()=>u(s?.reason),s?.addEventListener("abort",o,{once:!0}),s?.throwIfAborted(),c.onmessage=({data:h})=>{h?.ok===!0?l(h.value):u(new Error(h?.message??"Scene worker returned invalid data"))},c.onerror=h=>{h.preventDefault(),u(new Error(h.message||"Scene worker failed"))},c.onmessageerror=()=>u(new Error("Scene worker message error")),c.postMessage(e)})}catch(c){return s?.throwIfAborted(),n?.(c),s?.throwIfAborted(),t()}finally{o&&s?.removeEventListener("abort",o),a?.terminate()}}const Or=new WeakMap;function Vl(r,e,t){const s=Or.get(t);if(!s||r.geometry!==e||r.material!==t||s.geometry!==e||s.revision!==e.version||e.index?.version!==0||e.getAttribute("position")?.version!==0||e.getAttribute("uv")?.version!==0||e.getAttribute("normal")?.version!==0)return!1;const{map:i}=t;return!t.hasUVTransform&&i===s.map&&i.version===s.version&&i.image.data===s.pixels&&i.image.width===s.side&&i.image.height===s.side&&i.semantic==="color"&&!i.generateMipmaps&&i.samplerKey===s.sampler&&i.channel===0&&i.uvTransformMode==="default"&&i.rotation===0&&i.offset.x===0&&i.offset.y===0&&i.center.x===0&&i.center.y===0&&i.repeat.x===1&&i.repeat.y===1}const Je=16;function Hr(r,e,t){const s=e*2+t*t*4;return{vertices:r,indices:e,side:t,bytes:Je+r*32+s,gpuBytes:r*72+s}}const wt=Hr(24,36,8),Gt=Hr(48,72,16),Kt=Hr(96,144,32);function Le(r,e=r?.bytes===wt.bytes?wt:r?.bytes===Gt.bytes?Gt:Kt){if(!r||typeof r.url!="string"||!r.url.trim()||typeof r.hash!="string"||!/^[0-9a-f]{64}$/.test(r.hash)||r.bytes!==e.bytes||r.decodeBytes!==e.bytes||r.gpuBytes!==e.gpuBytes)throw new TypeError("Invalid cell packet descriptor");return e}function hr(r,e,t){return Le(r,t),Object.freeze({...r,url:new URL(r.url,e).href})}function Ba(r){Le(r.proxy,wt),Le(r.detail,Kt),Zr(r)}function Zr(r){if(r.coarse===void 0)return;const{dependencies:e,proxy:t,coarse:s,detail:i}=r;if(Le(t,wt),Le(s,Gt),Le(i,Kt),!Array.isArray(e)||e.length!==2||e[0]!==t.url||e[1]!==s.url||new Set([t.url,s.url,i.url]).size!==3)throw new TypeError("Invalid cell dependencies "+r.id)}async function Li(r,e){e?.throwIfAborted();const t=await fetch(r,{signal:e,headers:{Accept:"application/octet-stream, application/json"}});if(e?.throwIfAborted(),!t.ok)throw new Error("HTTP "+t.status+" loading "+r);return t}async function Wl(r,e){const t=await Li(r,e),s=new URL(t.url||r,globalThis.location?.href),i=await t.json();if(e?.throwIfAborted(),i?.version!==1&&i?.version!==2||!Array.isArray(i.cells)||!i.cells.length)throw new TypeError("Invalid cell manifest");const n=new Set;return i.cells.map(a=>{const{id:o,bounds:c,error:l,dependencies:u}=a;if(typeof o!="string"||!o.trim()||n.has(o)||!Array.isArray(c)||c.length!==6||!c.every(Number.isFinite)||c.some((p,d)=>d<3&&p>c[d+3])||!Number.isFinite(l)||l<0||!Array.isArray(u)||!u.every(p=>typeof p=="string"&&p.trim()))throw new TypeError("Invalid manifest cell "+o);n.add(o);const h=i.version===2;if(h?!a.coarse:a.coarse!==void 0)throw new TypeError("Invalid coarse packet "+o);const f=Object.freeze({id:o,bounds:Object.freeze(c),error:l,dependencies:Object.freeze(h?u.map(p=>new URL(p,s).href):u),...a.coarse?{coarse:hr(a.coarse,s,Gt)}:{},proxy:hr(a.proxy,s,wt),detail:hr(a.detail,s,Kt)});return Zr(f),f})}async function Ia(r,e,t){if(t?.throwIfAborted(),r.byteLength!==Le(e).bytes)throw new RangeError("Invalid cell byte length");return $i(r.slice(0),{...e},t)}async function $i(r,e,t){const{vertices:s,indices:i,side:n}=Le(e);if(!globalThis.crypto?.subtle)throw new Error("SHA-256 requires a secure context");const a=await crypto.subtle.digest("SHA-256",r);if(t?.throwIfAborted(),Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,"0")).join("")!==e.hash)throw new Error("Cell SHA-256 mismatch for "+e.url);const c=new Uint32Array(r,0,4);if(c[0]!==825246540||c[1]!==s||c[2]!==i||c[3]!==n)throw new RangeError("Invalid cell header");const l=new Float32Array(r,Je,s*3),u=new Float32Array(r,Je+s*12,s*3),h=new Float32Array(r,Je+s*24,s*2),f=new Uint16Array(r,Je+s*32,i),p=new Uint8Array(r,Je+s*32+i*2);if(!l.every(Number.isFinite)||!u.every(Number.isFinite)||!h.every(Number.isFinite)||f.some(v=>v>=s))throw new RangeError("Invalid cell geometry");const d=new Wr().setAttribute("position",new ar(l,3)).setAttribute("normal",new ar(u,3)).setAttribute("uv",new ar(h,2)).setIndex(f),m=new Yr(p,n,n);m.semantic="color",m.generateMipmaps=!1;const g=new he({map:m});if(p.every((v,y)=>y%4!==3||v===255)){Or.set(g,{geometry:d,revision:d.version,map:m,pixels:p,side:n,sampler:m.samplerKey,version:m.version});const v=()=>{Or.delete(g)};d.onDispose(v),g.onDispose(v),m.onDispose(v)}return{geometry:d,material:g,dispose(){try{d.dispose()}finally{try{g.dispose()}finally{m.dispose()}}}}}async function Oi(r,e){r={...r};const{bytes:t}=Le(r),i=(await Li(r.url,e)).body?.getReader();if(!i)throw new RangeError("Missing cell bytes");const n=new Uint8Array(t);let a=0;try{for(;;){e?.throwIfAborted();const{done:o,value:c}=await i.read();if(e?.throwIfAborted(),o)break;if(a+c.byteLength>t)throw new RangeError("Excess cell bytes");n.set(c,a),a+=c.byteLength}}catch(o){throw await i.cancel().catch(()=>{}),o}finally{i.releaseLock()}if(a!==t)throw new RangeError("Incomplete cell bytes");return $i(n.buffer,r,e)}function Te(r,e=0){if(!Number.isSafeInteger(r)||r<e)throw new RangeError("Invalid cell budget or byte size")}function Us(r,e){if(Te(r.maxRequests,1),Te(r.maxDecodeBytes),Te(r.uploadBytesPerFrame,1),Te(r.maxResidentBytes),r.maxResidentBytes<e)throw new RangeError(`Cell proxies require ${e} bytes`);return{...r}}class Ra{constructor(e,t,s,i){this.load=s,this.upload=i,this.cells=new Map,this.jobs=new Map,this.retired=new Set,this.failures=new Map,this.waiting=new Map,this.arrival=0,this.frame=0,this.completed=0,this.pending=0,this.decoding=0,this.reserved=0,this.peak=0,this.uploaded=0,this.targetPackets=0,this.disposed=!1;for(const n of e){if(!n.id||this.cells.has(n.id))throw new RangeError(`Invalid or duplicate cell: ${n.id}`);if(n.parentId!==void 0&&!this.cells.has(n.parentId))throw new RangeError("Cell parent must be declared first: "+n.parentId);Te(n.proxyBytes),Te(n.detailBytes,1),n.atomicUploadBytes!==void 0&&Te(n.atomicUploadBytes,1),Te(n.decodeBytes),this.cells.set(n.id,Object.freeze({...n})),this.reserved+=n.proxyBytes}this.minimum=this.peak=this.reserved,this.budget=Us(t,this.minimum)}get stats(){let e=0,t=0;for(const s of this.retired)e+=s.cell.detailBytes,s.lease||(t+=s.cell.detailBytes);return{budgetBytes:this.budget.maxResidentBytes,targetPackets:this.targetPackets,frame:this.frame,pendingRequests:this.pending,decodeBytes:this.decoding,uploadBytes:this.uploaded,reservedBytes:this.reserved,peakBytes:this.peak,retiring:this.retired.size,retiringBytes:e,cancelledBytes:t,failed:this.failures.size,excessBytes:Math.max(0,this.reserved-this.budget.maxResidentBytes)}}get(e){if(this.disposed)throw new Error("Cell residency disposed");const t=this.cells.get(e);if(!t)throw new RangeError(`Unknown cell: ${e}`);for(let s=t;s;s=this.parent(s))if(this.ready(s))return this.jobs.get(s.id).lease.value;return t.proxy}parent(e){return e.parentId===void 0?void 0:this.cells.get(e.parentId)}ready(e){return this.jobs.get(e.id)?.uploaded===(e.atomicUploadBytes??e.detailBytes)}getError(e){return this.failures.get(e)}retry(e){return this.failures.delete(e)}update(e,t=this.budget){if(this.disposed)throw new Error("Cell residency disposed");const s=Us(t,this.minimum),i=new Set;for(const{id:l,error:u,distance:h}of e){if(!this.cells.has(l)||i.has(l)||!Number.isFinite(u)||u<0||!Number.isFinite(h)||h<0)throw new RangeError(`Invalid cell demand: ${l}`);i.add(l)}for(const l of i){const u=this.parent(this.cells.get(l));u&&i.add(u.id)}this.budget=s,this.frame++,this.uploaded=0;for(const l of this.waiting.keys())i.has(l)||this.waiting.delete(l);for(const l of this.failures.keys())i.has(l)||this.failures.delete(l);for(const l of i)this.waiting.has(l)||this.waiting.set(l,this.arrival++);const n=[...e].sort((l,u)=>+u.visible-+l.visible||u.error-l.error||l.distance-u.distance||this.waiting.get(l.id)-this.waiting.get(u.id));let a=s.maxResidentBytes-this.minimum;const o=new Set,c=[];for(const l of n){c.length=0;for(let u=this.cells.get(l.id);u&&!o.has(u.id);u=this.parent(u))c.push(u);for(;c.length;){const u=c.pop();if(this.failures.has(u.id)||u.detailBytes>a||!this.ready(u)&&(u.decodeBytes>s.maxDecodeBytes||(u.atomicUploadBytes??0)>s.uploadBytesPerFrame))break;o.add(u.id),a-=u.detailBytes}}this.targetPackets=o.size;for(const l of this.jobs.values())o.has(l.cell.id)||this.retire(l);for(const l of o){const u=this.cells.get(l),h=this.parent(u);if(h&&!this.ready(h))continue;const f=this.jobs.get(l);if(!f){this.pending<s.maxRequests&&u.decodeBytes<=s.maxDecodeBytes-this.decoding&&u.detailBytes<=s.maxResidentBytes-this.reserved&&this.start(u);continue}if(!f.lease)continue;const p=u.atomicUploadBytes??u.detailBytes;if(this.reserved>s.maxResidentBytes&&f.uploaded<p)continue;const d=Math.min(s.uploadBytesPerFrame-this.uploaded,p-f.uploaded);if(!(u.atomicUploadBytes&&d&&d<p))if(d){f.lastUse=this.frame,this.uploaded+=d;try{this.upload(f.lease.value,f.uploaded,d),f.uploaded+=d,f.uploaded===p&&(this.decoding-=u.decodeBytes)}catch(m){this.failures.set(l,m),this.retire(f)}}else f.uploaded===p&&(f.lastUse=this.frame)}return this.frame}async start(e){const t={cell:e,control:new AbortController,uploaded:0,lastUse:0};this.jobs.set(e.id,t),this.pending++,this.decoding+=e.decodeBytes,this.reserved+=e.detailBytes,this.peak=Math.max(this.peak,this.reserved);try{t.lease=await this.load(e,t.control.signal)}catch(s){this.jobs.get(e.id)===t&&(this.jobs.delete(e.id),this.failures.set(e.id,s))}finally{this.pending--,this.jobs.get(e.id)!==t&&this.release(t)}}retire(e){if(this.jobs.delete(e.cell.id),e.lease&&e.lastUse<=this.completed)return this.release(e);this.retired.add(e),e.lease||e.control.abort()}release(e){this.retired.delete(e),this.reserved-=e.cell.detailBytes,e.uploaded!==(e.cell.atomicUploadBytes??e.cell.detailBytes)&&(this.decoding-=e.cell.decodeBytes),e.lease?.release()}complete(e){if(!Number.isSafeInteger(e)||e<0||e>this.frame)throw new RangeError("Invalid completed frame");this.completed=Math.max(e,this.completed);for(const t of this.retired)t.lease&&t.lastUse<=this.completed&&this.release(t)}dispose(){if(!this.disposed){this.disposed=!0,this.targetPackets=0;for(const e of this.jobs.values())this.retire(e);this.cells.clear(),this.waiting.clear(),this.failures.clear(),this.reserved-=this.minimum}}}const Aa=(r,e)=>Oi(r.detail,e);class Xr{constructor(e,t,s,i,n){this.device=e,this.proxyLease=i,this.loader=n,this.cache=new $r,this.sources=new Map,this.branches=new Map,this.loads=new Set,this.seen=new Set,this.requests=0,this.repeats=0,this.cancelled=0,this.released=0,this.uploads=0,this.actual=0,this.active=0,this.generation=e.deviceGeneration;const a=t[0].proxy;this.pinnedBytes=a.bytes+a.gpuBytes;const o=[],c=(l,u,h)=>{this.sources.set(l,u);const{detail:f}=u;o.push({id:l,parentId:h,proxy:i.value,proxyBytes:o.length?0:this.pinnedBytes,detailBytes:f.bytes+f.gpuBytes,decodeBytes:f.decodeBytes,atomicUploadBytes:f.gpuBytes})};for(const l of t){if(!l.id||this.branches.has(l.id))throw new RangeError("Invalid or duplicate cell: "+l.id);const u={detail:"detail:"+l.id};l.coarse&&(u.coarse="coarse:"+l.id,c(u.coarse,Object.freeze({...l,coarse:void 0,detail:l.coarse,dependencies:Object.freeze(l.dependencies.slice(0,1))}))),c(u.detail,l,u.coarse),this.branches.set(l.id,u)}this.scheduler=new Ra(o,s,({id:l},u)=>{const h=this.acquire(this.sources.get(l),u);this.loads.add(h);const f=()=>this.loads.delete(h);return h.then(f,f),h},(l,u,h)=>{const f=e.prepareCellAsset(l);if(f>h)throw new RangeError("Cell upload exceeded its reservation");this.actual+=f,this.uploads++})}static async open(e,t,s,i={}){for(const u of t)Zr(u);const n=t[0]?.proxy;if(!n||t.some(u=>u.proxy.hash!==n.hash||u.proxy.url!==n.url))throw new Error("Cell stream requires a shared proxy");const a=n.bytes+n.gpuBytes;if(a>s.maxResidentBytes)throw new RangeError("Cell proxies require "+a+" bytes");if(n.decodeBytes>s.maxDecodeBytes||n.gpuBytes>s.uploadBytesPerFrame)throw new RangeError("Proxy requires "+n.decodeBytes+" decode and "+n.gpuBytes+" upload bytes");const o=e.deviceGeneration,l=await new $r().acquire(n.hash,u=>(i.loadProxy??Oi)(n,u),i.signal);try{if(i.signal?.throwIfAborted(),o!==e.deviceGeneration)throw new DOMException("Cell device changed","AbortError");const u=new Xr(e,t,s,l,i.loadDetail??Aa);if(e.prepareCellAsset(l.value),await e.whenSubmittedWorkDone(),i.signal?.throwIfAborted(),o!==e.deviceGeneration)throw new DOMException("Cell device changed","AbortError");return u}catch(u){throw l.release(),u}}async acquire(e,t){const s=e.detail.url+"#"+e.detail.hash;let i;try{return await this.cache.acquire(s,n=>(this.requests++,this.seen.has(s)&&this.repeats++,this.seen.add(s),this.active++,i=Promise.resolve().then(()=>this.loader(e,n)).then(a=>({geometry:a.geometry,material:a.material,dispose:()=>{this.released++,a.dispose()}})).finally(()=>{this.active--}),i),t)}catch(n){throw t.aborted&&(this.cancelled++,i&&await i.catch(()=>{})),n}}get proxy(){return this.proxyLease.value}branch(e){const t=this.branches.get(e);if(!t)throw new RangeError("Unknown cell: "+e);return t}get(e){return this.scheduler.get(this.branch(e).detail)}getLevel(e){const{coarse:t,detail:s}=this.branch(e),i=this.scheduler.get(s);return i===this.proxy?0:t&&this.scheduler.get(t)!==i?2:1}getError(e){const t=this.branches.get(e);return t&&((t.coarse&&this.scheduler.getError(t.coarse))??this.scheduler.getError(t.detail))}retry(e){const t=this.branches.get(e);return!!t&&(!!t.coarse&&this.scheduler.retry(t.coarse)||this.scheduler.retry(t.detail))}get stats(){const e=this.scheduler.stats;return this.closing&&(e.reservedBytes+=this.pinnedBytes,e.excessBytes=Math.max(0,e.reservedBytes-e.budgetBytes)),{...e,cacheSize:this.cache.size,requests:this.requests,repeats:this.repeats,activeRequests:this.active,cancelled:this.cancelled,released:this.released,uploads:this.uploads,actualUploadBytes:this.actual}}update(e,t){if(this.device.deviceGeneration!==this.generation)throw new DOMException("Cell device changed","AbortError");this.actual=0;const s=new Set,i=e.map(n=>{const{id:a,level:o}=n,c=this.branch(a);if(s.has(a)||o!==void 0&&o!==1&&!(o===2&&c.coarse))throw new RangeError("Invalid cell demand: "+a);return s.add(a),{...n,id:o===1&&c.coarse?c.coarse:c.detail}});return this.scheduler.update(i,t)}async complete(e){if(!Number.isSafeInteger(e)||e<0||e>this.scheduler.stats.frame)throw new RangeError("Invalid cell frame");if(this.device.deviceGeneration!==this.generation)throw new DOMException("Cell device changed","AbortError");await this.device.whenSubmittedWorkDone(),this.scheduler.complete(e)}dispose(){return this.closing??=this.drain()}async drain(){this.scheduler.dispose();try{this.device.deviceGeneration===this.generation&&await this.device.whenSubmittedWorkDone()}catch(e){if(this.device.deviceGeneration===this.generation&&this.device.deviceState!=="lost"&&this.device.deviceState!=="disposed")throw e}finally{await Promise.allSettled(this.loads),this.scheduler.complete(this.scheduler.stats.frame),this.proxyLease.release(),this.pinnedBytes=0}}}function Pa(r){const e=new Uint8Array(r.length+Math.ceil(r.length/255)+16),t=new Int32Array(65536).fill(-1),s=new DataView(r.buffer,r.byteOffset,r.byteLength);let i=0,n=0,a=0;function o(l){if(!(l<15)){for(l-=15;l>=255;)e[i++]=255,l-=255;e[i++]=l}}function c(l){const u=a-n;e[i++]=Math.min(15,u)*16+Math.min(15,l),o(u),e.set(r.subarray(n,a),i),i+=u}for(;a<=r.length-12;){const l=s.getUint32(a,!0),u=Math.imul(l,2654435761)>>>16,h=t[u];if(t[u]=a,h<0||a-h>65535||s.getUint32(h,!0)!==l){a++;continue}let f=4;for(;a+f<r.length-5&&r[a+f]===r[h+f];)f++;c(f-4);const p=a-h;e[i++]=p&255,e[i++]=p>>>8,o(f-4),n=a+=f}return a=r.length,c(0),e.slice(0,i)}function Ts(r,e){const t=new Uint8Array(e);let s=0,i=0;function n(a){if(a!==15)return a;let o=15,c;do{if(s===r.length)throw new RangeError("Truncated LZ4 length");c=r[s++],o+=c}while(c===255);return o}for(;s<r.length;){const a=r[s++],o=n(a>>>4);if(o>r.length-s||o>e-i)throw new RangeError("Invalid LZ4 literals");if(t.set(r.subarray(s,s+o),i),i+=o,s+=o,s===r.length&&i===e)return t;if(s+2>r.length)throw new RangeError("Truncated LZ4 block");const c=r[s]+256*r[s+1];s+=2;const l=4+n(a&15);if(!c||c>i||l>e-i)throw new RangeError("Invalid LZ4 back reference");for(let u=0;u<l;u++,i++)t[i]=t[i-c]}throw new RangeError("Invalid LZ4 block ending")}function H(r){throw new TypeError("Invalid scene field "+r)}function B(r){const e=Object.keys(r);return(t,s)=>{(!t||typeof t!="object"||Array.isArray(t)||Object.keys(t).length!==e.length)&&H(s);for(const i of e)Object.hasOwn(t,i)||H(s+"."+i),r[i](t[i],s+"."+i);return t}}function Jt(r){return(e,t)=>{(!e||typeof e!="object"||Array.isArray(e))&&H(t);for(const s of Object.keys(e))Object.hasOwn(r,s)||H(t+"."+s),r[s](e[s],t+"."+s);return e}}function R(r,e){return(t,s)=>{(!Array.isArray(t)||t.length>1e5||e!==void 0&&t.length!==e)&&H(s);for(let i=0;i<t.length;i++)r(t[i],s+"["+i+"]");return t}}function D(r){return(e,t)=>e===null?null:r(e,t)}function U(...r){return(e,t)=>r.includes(e)?e:H(t)}const ne=(r,e)=>typeof r=="string"?r:H(e),I=(r,e)=>typeof r=="string"&&/^[0-9a-f]{32}$/.test(r)?r:H(e),K=(r,e)=>typeof r=="boolean"?r:H(e),E=(r,e)=>typeof r=="number"&&Number.isFinite(r)?r:H(e),F=(r,e)=>typeof r=="number"&&Number.isInteger(r)&&r>=0&&r<=4294967295?r:H(e),$e=R(E,2),X=R(E,3),La=B({tiling:$e,offset:$e,center:$e,rotation:E,affectsUV1:K}),dr=U("nearest","linear"),Ds=U("clamp-to-edge","mirror-repeat","repeat"),rt={Float32Array,Float64Array,Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Uint8ClampedArray},ve=B({type:U(...Object.keys(rt)),offset:F,length:F}),Cs={id:I,name:ne,children:R(I),visible:K,layers:F,castShadow:K,receiveShadow:K,position:X,scale:X,quaternion:R(E,4),up:X,order:U("XYZ","XZY","YXZ","YZX","ZXY","ZYX"),geometry:D(I),material:D(I)};function Ui(r){const e=B({...Cs,type:r}),t=B({...Cs,type:r,pivot:X});return(i,n)=>i&&typeof i=="object"&&Object.hasOwn(i,"pivot")?t(i,n):e(i,n)}const Ti={id:I,name:ne,visible:K,side:U("front","back","double"),transparent:K,depthTest:K,depthWrite:D(K),colorWrite:K,opacity:E,alphaTest:E,color:X,vertexColors:K,map:D(I),alphaMap:D(I),alphaMapChannel:U("r","g","b","a"),displacementMap:D(I),displacementScale:E,displacementBias:E,standard:D(B({roughness:E,metalness:E,emissive:X,emissiveIntensity:E,aoMapIntensity:E,normalScale:$e,roughnessMap:D(I),metalnessMap:D(I),normalMap:D(I),emissiveMap:D(I),aoMap:D(I),lightMap:D(I),lightMapIntensity:E}))},$a=B(Ti),Oa=B({...Ti,uv:La}),Ua=(r,e)=>r&&typeof r=="object"&&Object.hasOwn(r,"uv")?Oa(r,e):$a(r,e),Kr={format:U("Lumesh"),checksum:F,scene:B({root:I,background:D(X),environmentRotation:E,environmentIntensity:E,backgroundIntensity:E,exposure:E,shadowBudgetBytes:F,debugView:U("color","normal","roughness","direct","indirect","depth","metalness","shadow","cascade","albedo","geometryNormal","emissive","ao","reprojectionError","shadowSamples","shadowRadius")}),nodes:R(Ui(U("Scene","Object3D","Group","Mesh"))),geometries:R(B({id:I,attributes:R(B({name:ne,normalized:K,itemSize:F,data:ve})),index:D(ve),groups:R(B({start:F,count:F,materialIndex:F})),drawRange:B({start:F,count:D(F)})})),materials:R(Ua),textures:R(B({id:I,source:I,dataTexture:K,offset:$e,repeat:$e,center:$e,rotation:E,channel:F,uvTransformMode:U("default","gltf"),semantic:U("hdr","color","data","normal"),wrapS:Ds,wrapT:Ds,minFilter:dr,magFilter:dr,mipmapFilter:dr,anisotropy:F,generateMipmaps:K,alphaWeightedMipmaps:K,preserveAlphaCoverage:K})),images:R(B({id:I,width:F,height:F,data:ve}))},Ta=B({name:ne,duration:E,markers:R(B({name:ne,time:E})),tracks:R(B({type:U("vector","number","quaternion"),name:ne,size:F,interpolation:U("STEP","LINEAR","CUBICSPLINE"),times:R(E),values:R(E)}))}),Da={vector:/^[^.#/\[\]]*\.(position|rotation|scale|pivot)$/,number:/^[^.#/\[\]]*\.(position|scale|pivot)\.[xyz]$/,quaternion:/^[^.#/\[\]]*\.quaternion$/},Ca={vector:3,number:1,quaternion:4},Di=(r,e)=>{const t=Ta(r,e);(t.duration<0||!t.tracks.length)&&H(e);for(const s of t.markers)(!s.name||s.time<0||s.time>t.duration)&&H(e+".markers");for(const[s,i]of t.tracks.entries()){const n=e+".tracks["+s+"]",{type:a,name:o,size:c,interpolation:l,times:u,values:h}=i,f=a==="vector"&&/^[^.#/\[\]]*\.morphTargetInfluences$/.test(o);!f&&!Da[a].test(o)&&H(n+".name"),(f?!c:c!==Ca[a])&&H(n+".size");const p=l==="CUBICSPLINE",d=c*(p?3:1);if((!u.length||u.some((m,g)=>m<0||m>t.duration||g&&m<=u[g-1]))&&H(n+".times"),h.length!==d*u.length&&H(n+".values"),a==="quaternion")for(let m=p?c:0;m<h.length;m+=d){const g=Math.hypot(h[m],h[m+1],h[m+2],h[m+3]);(!g||!Number.isFinite(g)||!p&&Math.abs(g-1)>1e-5)&&H(n+".values")}}return t},ja=(r,e)=>{const t=R(E,4)(r,e);return Math.abs(Math.hypot(...t)-1)<=1e-5?t:H(e)},Ci={name:ne,visible:K,position:X,quaternion:ja,scale:X,pivot:D(X)},Ga=Jt(Ci),Jr=(r,e)=>{const t=E(r,e);return t>=0?t:H(e)},Na=B({...Kr,version:U(1)}),Fa=B({...Kr,version:U(2),prefabs:R(B({id:I,root:I,clips:R((r,e)=>{const t=Di(r,e);return t.tracks.some(s=>s.name.endsWith(".morphTargetInfluences"))&&H(e+".tracks"),t})})),instances:R(B({root:I,prefab:I,clipIndex:D(F),time:Jr,nodes:R(B({source:I,id:I,override:Ga}))}))}),Ur=R(E,16),pr=R(D(B({normalized:K,data:ve}))),Va=B({skeletons:R(B({id:I,bones:R(I),inverses:R(Ur)})),bindings:R(B({node:I,skeleton:I,mode:U("attached","detached"),matrix:Ur})),morphs:R(B({geometry:I,relative:K,channels:Jt({position:pr,normal:pr,tangent:pr})})),weights:R(B({node:I,values:R(E)}))}),ji={...Kr,rig:Va,extensions:R(B({name:ne,data:ne})),nodes:R(Ui(U("Scene","Object3D","Group","Mesh","Bone","SkinnedMesh"))),prefabs:R(B({id:I,root:I,clips:R(Di)})),instances:R(B({root:I,prefab:I,clipIndex:D(F),time:Jr,nodes:R(B({source:I,id:I,override:Jt({...Ci,morphTargetInfluences:R(E)})}))}))},Wa=B({...ji,version:U(3)}),Qr={...ji,variants:R(B({prefab:I,name:ne,bindings:R(B({source:I,material:I}))})),playback:R(B({root:I,variant:D(ne),blend:D(B({clipIndex:F,time:Jr,weight:E}))}))},qa=B({...Qr,version:U(4)}),js={node:I,near:E,far:E,zoom:E},ft={node:I,color:X,intensity:E,shadow:B({mapSize:F,filter:U("hard","pcf","pcss"),angularRadius:E,maxFilterRadius:F,pcssSamples:U(16,32,64),contactLength:E,contactSteps:F,bias:E,normalBias:E,near:E,maxDistance:E,cascades:F,splitLambda:E,casterMargin:E,cache:K})},Gs={perspective:B({...js,kind:U("perspective"),fov:E,aspect:E,filmGauge:E}),orthographic:B({...js,kind:U("orthographic"),left:E,right:E,top:E,bottom:E}),directional:B({...ft,kind:U("directional")}),hemisphere:B({...ft,kind:U("hemisphere"),ground:X}),point:B({...ft,kind:U("point"),distance:E}),spot:B({...ft,kind:U("spot"),distance:E,angle:E,penumbra:E,iesRotation:E}),area:B({...ft,kind:U("area"),distance:E,width:E,height:E,samples:U(16,64,256),integration:U("gauss","ltc")}),slots:B({node:I,kind:U("slots"),materials:R(I)})},Gi=(r,e)=>((!r||typeof r!="object"||!("kind"in r)||typeof r.kind!="string"||!Object.hasOwn(Gs,r.kind))&&H(e+".kind"),Gs[r.kind](r,e)),_a=B({...Qr,version:U(5),components:R(Gi)}),Ya=B({material:I,diffuseRoughness:E,clearcoat:E,clearcoatRoughness:E,clearcoatNormalScale:$e,ior:E,specularIntensity:E,specularColor:X,sheen:E,sheenColor:X,sheenRoughness:E,anisotropy:E,anisotropyRotation:E,iridescence:E,iridescenceIOR:E,iridescenceThicknessMinimum:E,iridescenceThicknessMaximum:E,transmission:E,dispersion:E,thickness:E,attenuationColor:X,attenuationDistance:D(E),maps:R(D(I),13)}),gr={min:X,max:X},Ha=B({environment:D(I),sky:D(B({zenith:X,horizon:X,ground:X,sun:X,direction:X,intensity:E,radius:E,clouds:D(B({bottom:E,top:E,scale:E,coverage:E,offset:D($e)}))})),linear:D(B({color:X,near:E,far:E})),height:D(B({color:X,density:E,height:E,falloff:E,scattering:E,localScattering:E,bounds:D(B(gr)),volume:D(B({tileSize:F,slices:F,distance:E,maxBytes:F,temporal:D(K)}))})),probes:R(B({...gr,position:X,map:D(I),priority:E,blendDistance:E,boxProjection:K,intensity:E})),grid:D(B({...gr,size:R(F,3),coefficients:ve,valid:D(ve)}))}),Za=B({name:ne,version:F,required:K,dependencies:R(I),data:ne}),Ni=U("never","less","less-equal","equal","not-equal","greater","greater-equal","always"),mr=U("keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"),vr=(r,e)=>F(r,e)<=255?Number(r):H(e),Xa=Jt({ref:vr,compare:Ni,passOp:mr,failOp:mr,depthFailOp:mr,readMask:vr,writeMask:vr}),Ka=B({material:I,blending:U("alpha","additive"),blendEquation:U("add","subtract","reverse-subtract"),premultipliedAlpha:K,depthFunc:Ni,colorWriteMask:F,polygonOffsetUnits:E,polygonOffsetFactor:E,stencil:D((r,e)=>{const t=Xa(r,e);return t.ref===void 0&&H(e+".ref"),{...t,ref:t.ref}})}),es={...Qr,components:R(Gi),world:Ha,plugins:R(Za),affine:R(B({node:I,matrix:Ur})),raster:R(Ka),physical:R(Ya),cubes:R(B({source:I,faces:R(ve,5)})),profiles:R(B({node:I,photometry:ne}))},Ja=B({...es,version:U(6)});function Fi(r){return/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(r)&&!Object.hasOwn(Object.prototype,r)&&r!=="prototype"}const Qa=B({ref:I}),eo=B({block:ve}),Ns=(r,e)=>{(!r||typeof r!="object"||Array.isArray(r)||Object.getPrototypeOf(r)!==Object.prototype||Object.keys(r).length>1024)&&H(e);for(const[t,s]of Object.entries(r)){const i=e+"."+t;Fi(t)||H(i),!(s===null||typeof s=="string"||typeof s=="boolean")&&(Array.isArray(s)?R(E)(s,i):typeof s=="object"?Object.hasOwn(s,"ref")?Qa(s,i):eo(s,i):E(s,i))}return r},Vi=B({id:I,owner:I,kind:U("node","component"),type:ne,version:F,required:K,fields:Ns,runtime:D(Ns)});function ts(r){return[...Object.values(r.fields),...Object.values(r.runtime??{})]}const to=B({...es,version:U(7),features:R(Vi)}),ro=R(B({owner:I,type:ne,version:F,kind:U("node","material"),data:ne,resources:R(B({name:ne,id:I}))})),so=B({draws:R(B({node:I,kind:U("line","segments","points","sprite","instances","pool","billboard"),count:F,records:D(ve),facing:D(ve)})),surfaces:R(B({material:I,kind:U("line","dash","point","sprite","billboard","depth","distance","normal","shadow","lambert","phong","toon","matcap","leaf"),params:R(E),map:D(I)})),billboardGeometries:R(I),chains:R(B({source:I,format:D(U("bc3-rgba-unorm","bc7-rgba-unorm","etc2-rgba8unorm","astc-4x4-unorm")),views:R(I),levels:R(ve)})),lods:R(B({node:I,levels:R(B({mesh:I,error:E}))})),trees:R(B({node:I,proxy:I,sources:R(I),error:E,approximate:K,faces:ve})),factories:ro});function io(r){const e=[];for(const t of r.chains)for(const s of t.levels)e.push({owner:t.source,data:s});for(const t of r.draws)t.records&&e.push({owner:t.node,data:t.records}),t.facing&&e.push({owner:t.node,data:t.facing});for(const t of r.trees)e.push({owner:t.node,data:t.faces});return e}const no=B({...es,version:U(8),features:R(Vi),special:so});function ao(r,e){if(r&&typeof r=="object"&&"version"in r){if(r.version===8)return no(r,e);if(r.version===7)return to(r,e);if(r.version===6)return Ja(r,e);if(r.version===5)return _a(r,e);if(r.version===4)return qa(r,e);if(r.version===3&&Object.hasOwn(r,"rig"))return Wa(r,e);if(r.version===2)return Fa(r,e);if(r.version===1)return{...Na(r,e),version:2,prefabs:[],instances:[]}}return H(e+".version")}function yr(r,e=2166136261){const t=new Uint8Array(r);for(let s=0;s<t.length;s++)e=Math.imul(e^t[s],16777619);return e>>>0}function Wi(r,e){return Math.ceil(r/e)*e}function qi(r){if(r instanceof Float32Array||r instanceof Float64Array){for(let e=0;e<r.length;e++)if(!Number.isFinite(r[e]))throw new RangeError("Non-finite scene binary value")}}class ql{constructor(e){this.maxBytes=e,this.writes=[],this.size=0}add(e,t=1,s=0,i=1){const n=e.constructor.name;if(!Object.hasOwn(rt,n))throw new TypeError("Unsupported scene array type");const a=Wi(this.size,e.BYTES_PER_ELEMENT),o=e.length/t*i;if(this.size=a+o*e.BYTES_PER_ELEMENT,this.size>this.maxBytes)throw new RangeError("Scene exceeds byte budget");const c={type:n,offset:a,length:o};return this.writes.push({array:e,stride:t,start:s,width:i,block:c}),c}get largestBlock(){return this.writes.reduce((e,{array:t,block:s})=>Math.max(e,s.length*t.BYTES_PER_ELEMENT),0)}*pages(e){for(const{array:t,stride:s,start:i,width:n,block:a}of this.writes){const o=t.BYTES_PER_ELEMENT,c=e/o;for(let l=0;l<a.length||!l;l+=c){const u=Math.min(c,a.length-l),h=n===s?t.subarray(l,l+u):new rt[a.type](u);if(n!==s)for(let f=0;f<u;f++){const p=l+f;h[f]=t[i+Math.floor(p/n)*s+p%n]}qi(h),yield{offset:a.offset+l*o,bytes:new Uint8Array(h.buffer,h.byteOffset,h.byteLength)}}}}finish(){const e=new Uint8Array(this.size);for(const{offset:t,bytes:s}of this.pages(64*1024))e.set(s,t);return e.buffer}}class oo{constructor(e){this.buffer=e,this.end=0}read({type:e,offset:t,length:s}){const i=rt[e],n=i.BYTES_PER_ELEMENT;if(t!==Wi(this.end,n)||t+s*n>this.buffer.byteLength)throw new RangeError("Invalid scene binary range at "+t);this.end=t+s*n;const a=new i(this.buffer.slice(t,this.end));return qi(a),a}finish(){if(this.end!==this.buffer.byteLength)throw new RangeError("Unused scene binary data")}}function De(r,e,t,s){return{kind:r,ctor:e,write(i,n){return t(i,n)},read(i){const n=s(i);return n instanceof Vn&&"shadow"in i&&Object.assign(n.shadow,i.shadow),n}}}function ut({color:r,intensity:e,shadow:t},s){return{node:s,color:[r.r,r.g,r.b],intensity:e,shadow:{mapSize:t.mapSize,filter:t.filter,angularRadius:t.angularRadius,maxFilterRadius:t.maxFilterRadius,pcssSamples:t.pcssSamples,contactLength:t.contactLength,contactSteps:t.contactSteps,bias:t.bias,normalBias:t.normalBias,near:t.near,maxDistance:t.maxDistance,cascades:t.cascades,splitLambda:t.splitLambda,casterMargin:t.casterMargin,cache:t.cache}}}const Xe=([r,e,t])=>new Be().setRGB(r,e,t),_i=[De("perspective",Ar,({near:r,far:e,zoom:t,fov:s,aspect:i,filmGauge:n},a)=>({kind:"perspective",node:a,near:r,far:e,zoom:t,fov:s,aspect:i,filmGauge:n}),r=>{const e=new Ar(r.fov,r.aspect,r.near,r.far);return e.filmGauge=r.filmGauge,e.zoom=r.zoom,e.updateProjectionMatrix(),e}),De("orthographic",ws,({near:r,far:e,zoom:t,left:s,right:i,top:n,bottom:a},o)=>({kind:"orthographic",node:o,near:r,far:e,zoom:t,left:s,right:i,top:n,bottom:a}),r=>{const e=new ws(r.left,r.right,r.top,r.bottom,r.near,r.far);return e.zoom=r.zoom,e.updateProjectionMatrix(),e}),De("directional",Er,(r,e)=>({...ut(r,e),kind:"directional"}),r=>new Er(Xe(r.color),r.intensity)),De("hemisphere",bs,(r,e)=>{const{r:t,g:s,b:i}=r.groundColor;return{...ut(r,e),kind:"hemisphere",ground:[t,s,i]}},r=>new bs(Xe(r.color),Xe(r.ground),r.intensity)),De("point",Br,(r,e)=>({...ut(r,e),kind:"point",distance:r.distance}),r=>new Br(Xe(r.color),r.intensity,r.distance)),De("spot",Ir,(r,e)=>({...ut(r,e),kind:"spot",distance:r.distance,angle:r.angle,penumbra:r.penumbra,iesRotation:r.iesRotation}),r=>{const e=new Ir(Xe(r.color),r.intensity,r.distance,r.angle,r.penumbra);return e.iesRotation=r.iesRotation,e}),De("area",xs,(r,e)=>({...ut(r,e),kind:"area",distance:r.distance,width:r.width,height:r.height,samples:r.samples,integration:r.integration}),r=>{const e=new xs(Xe(r.color),r.intensity,r.width,r.height);return e.distance=r.distance,e.samples=r.samples,e.integration=r.integration,e})];function co(r,e){if(r.kind==="perspective"||r.kind==="orthographic"){if(!(r.kind==="perspective"?r.near>0&&r.fov>0&&r.fov<180&&r.aspect>0&&r.filmGauge>0:r.near>=0&&r.right>r.left&&r.top>r.bottom)||r.far<=r.near||r.zoom<=0)throw new RangeError("Invalid scene camera "+r.node);return}const t=r.shadow;if(r.intensity<0||"distance"in r&&r.distance<0||r.kind==="area"&&(r.width<=0||r.height<=0)||r.kind==="spot"&&(r.angle<=0||r.angle>Math.PI/2||r.penumbra<0||r.penumbra>1)||e&&(r.kind==="area"||r.kind==="hemisphere"||r.kind==="spot"&&r.angle>=Math.PI/2||"distance"in r&&r.distance>0&&r.distance<=t.near)||t.mapSize<8||t.near<=0||t.maxDistance<=t.near||t.cascades<1||t.cascades>4||t.splitLambda<0||t.splitLambda>1||t.casterMargin<0||t.contactLength<0||t.contactSteps<4||t.contactSteps>64||t.angularRadius<0||t.angularRadius>Math.PI/4||t.maxFilterRadius<1||t.maxFilterRadius>32)throw new RangeError("Invalid scene light "+r.node)}function lo(r){const e=new Map(r.nodes.map(i=>[i.id,i])),t=new Set(r.materials.map(i=>i.id)),s=new Set;for(const i of r.components){const n=e.get(i.node);if(!n||s.has(i.node))throw new Error("Unknown or duplicate scene component "+i.node);if(s.add(i.node),i.kind==="slots"){if(n.type!=="Mesh"&&n.type!=="SkinnedMesh"||!i.materials.length||i.materials[0]!==n.material||i.materials.some(a=>!t.has(a)))throw new Error("Invalid scene material slots "+i.node)}else{if(n.type!=="Object3D")throw new Error("Invalid scene component owner "+i.node);co(i,n.castShadow)}}}function rs(r,e,t){if(e<0)throw new RangeError("Scene exceeds byte budget");const s=ao(r,"json"),i=JSON.stringify(r);if(i.length>e||new TextEncoder().encode(i).length>e)throw new RangeError("Scene exceeds byte budget");const n=new Set;function a(c){if(n.has(c))throw new Error("Duplicate scene ID "+c);n.add(c)}for(const c of[s.nodes,s.geometries,s.materials,s.textures,s.images,s.prefabs])for(const{id:l}of c)a(l);if(s.version!==2){for(const{id:u}of s.rig.skeletons)a(u);const c=new Set,l=t&&new Set(t);for(const{name:u}of s.extensions){if(l&&!l.has(u))throw new Error("Disallowed scene extension "+u);if(!u.trim()||c.has(u))throw new Error("Invalid or duplicate scene extension "+u);c.add(u)}}const o=new Set;for(const c of s.instances){if(o.has(c.root))throw new Error("Duplicate scene ID "+c.root);if(o.add(c.root),!c.nodes.some(l=>l.id===c.root))throw new Error("Missing prefab root "+c.root);for(const{id:l}of c.nodes)a(l)}if("components"in s&&lo(s),"features"in s){const c=new Map(s.nodes.map(p=>[p.id,p.type])),l=new Set(s.components.map(p=>p.node)),u=new Set(c.keys());for(const p of s.instances)for(const d of p.nodes)u.add(d.id);const h=new Set([...s.extensions,...s.plugins].map(p=>p.name)),f=new Map;for(const p of s.features){if(!p.type.trim()||h.has(p.type)||!p.version||!u.has(p.owner))throw new Error("Invalid feature owner or type "+p.type);if(p.type==="lumesh.decal"&&(p.kind!=="component"||p.owner!==s.scene.root||!p.required))throw new Error("Invalid scene decal owner");if(t&&!["lumesh.decal","lumesh.animation","lumesh.animationTarget"].includes(p.type)&&!t.includes(p.type))throw new Error("Disallowed scene extension "+p.type);const d=[p.kind,p.version,p.required].join("/");if(f.has(p.type)&&d!==f.get(p.type))throw new Error("Mixed feature versions "+p.type);if(f.set(p.type,d),p.kind==="node"){if(p.id!==p.owner||l.has(p.owner)||c.get(p.owner)!=="Object3D")throw new Error("Invalid custom node "+p.owner);l.add(p.owner)}else a(p.id)}if(s.version===8){let p=function(w,z){if(l.has(w)||(z==="material"?!y.has(w):c.get(w)!==z))throw new Error("Invalid or duplicate special owner "+w);l.add(w)};const d=s.special,m=new Map(s.nodes.map(w=>[w.id,new Set(w.children)])),g=new Set(s.images.map(w=>w.id));for(const w of s.cubes)g.delete(w.source);const v=new Map(s.textures.map(w=>[w.id,w])),y=new Set(s.materials.map(w=>w.id)),x=new Set(s.geometries.map(w=>w.id));for(const w of d.draws)p(w.node,"Mesh");for(const w of d.surfaces)if(p(w.material,"material"),w.map&&!v.has(w.map))throw new Error("Missing material texture");for(const w of d.lods){p(w.node,"Object3D");const z=new Set,S=new Set;for(const{mesh:k,error:M}of w.levels){if(!m.get(w.node)?.has(k)||M<0||z.has(M)||S.has(k)||c.get(k)!=="Mesh")throw new Error("Invalid LOD level");S.add(k),z.add(M)}}for(const w of d.trees)if(p(w.node,"Object3D"),!w.sources.length||new Set(w.sources).size!==w.sources.length||w.error<0||!m.get(w.node)?.has(w.proxy)||c.get(w.proxy)!=="Mesh"||w.sources.some(z=>z===w.proxy||c.get(z)!=="Mesh"))throw new Error("Invalid HLOD source");for(const w of d.chains)if(!g.delete(w.source)||new Set(w.views).size!==w.views.length||w.views.some(z=>!w.format||v.get(z)?.source!==w.source||v.get(z)?.dataTexture))throw new Error("Invalid texture mip chain");const b=new Map;for(const w of d.factories){const z=w.kind+"/"+w.version;if(b.has(w.type)&&b.get(w.type)!==z)throw new Error("Mixed factory versions "+w.type);if(b.set(w.type,z),p(w.owner,w.kind==="material"?"material":"Object3D"),t&&!t.includes(w.type))throw new Error("Disallowed scene factory "+w.type);if(!w.version||!w.type.trim()||f.has(w.type)||h.has(w.type)||new Set(w.resources.map(S=>S.name)).size!==w.resources.length||w.resources.some(S=>!S.name||!(v.has(S.id)||x.has(S.id)||w.kind==="node"&&y.has(S.id))))throw new Error("Invalid scene factory "+w.type)}for(const w of d.billboardGeometries)if(!x.delete(w))throw new Error("Invalid billboard geometry")}for(const p of s.features)for(const d of ts(p))if(d&&typeof d=="object"&&"ref"in d&&!n.has(d.ref))throw new Error("Broken feature reference "+p.type+" -> "+d.ref)}if("plugins"in s){const c=new Set(s.extensions.map(d=>d.name));for(const d of s.plugins){if(!d.name.trim()||c.has(d.name)||!d.version)throw new Error("Invalid scene plugin "+d.name);if(t&&!t.includes(d.name))throw new Error("Disallowed scene extension "+d.name);if(c.add(d.name),new Set(d.dependencies).size!==d.dependencies.length||d.dependencies.some(m=>!n.has(m)))throw new Error("Invalid scene plugin dependencies "+d.name)}const l=new Set(s.materials.map(d=>d.id));for(const d of s.raster)if(!l.delete(d.material)||d.colorWriteMask>15||(d.polygonOffsetUnits|0)!==d.polygonOffsetUnits||!Number.isFinite(Math.fround(d.polygonOffsetFactor)))throw new Error("Invalid raster state "+d.material);const u=new Set(s.nodes.map(d=>d.id));for(const d of s.affine)if(!u.delete(d.node))throw new Error("Invalid affine node "+d.node);const h=new Set(s.materials.filter(d=>d.standard).map(d=>d.id)),f=new Set(s.components.filter(d=>d.kind==="spot").map(d=>d.node)),p=new Set(s.images.map(d=>d.id));for(const d of s.physical)if(!h.delete(d.material))throw new Error("Invalid physical material "+d.material);for(const d of s.profiles)if(!f.delete(d.node))throw new Error("Invalid spot profile "+d.node);for(const d of s.cubes)if(!p.delete(d.source))throw new Error("Invalid cube source "+d.source)}if("variants"in s){const c=new Set(s.prefabs.map(u=>u.id)),l=new Set;for(const u of s.variants)if(!c.has(u.prefab))throw new Error("Unknown variant prefab "+u.prefab);for(const u of s.playback){if(!o.has(u.root)||l.has(u.root)||u.variant===null&&!u.blend)throw new Error("Invalid or duplicate prefab playback "+u.root);l.add(u.root)}}for(const c of s.nodes)if(Math.abs(Math.hypot(...c.quaternion)-1)>1e-5)throw new Error("Invalid scene quaternion "+c.id);return s}const wr=64*1024;function Fe(r,e=1,t,s=!1){const i=[];let n=0;function a(o,c){const l=rt[c.type].BYTES_PER_ELEMENT,u=c.length*l;if(s&&(c.offset=Math.ceil(n/l)*l),c.offset!==Math.ceil(n/l)*l)throw new RangeError("Invalid scene resource offset for "+o);const h=e===2?Math.max(1,Math.ceil(u/wr)):1;if(t!==void 0&&i.length+h>t)throw new Error("Scene resource hash count mismatch");for(let f=0;f<h;f++){const p=f*wr;i.push({owner:o,offset:c.offset+p,size:e===1?u:Math.min(wr,u-p)})}n=c.offset+u}for(const o of r.geometries){for(const c of o.attributes)a(o.id,c.data);o.index&&a(o.id,o.index)}if(r.version!==2)for(const o of r.rig.morphs)for(const c of["position","normal","tangent"])for(const l of o.channels[c]??[])l&&a(o.geometry,l.data);"world"in r&&r.world.grid&&(a(r.scene.root,r.world.grid.coefficients),r.world.grid.valid&&a(r.scene.root,r.world.grid.valid));for(const o of r.images)a(o.id,o.data);if("world"in r)for(const o of r.cubes)for(const c of o.faces)a(o.source,c);if(r.version===8)for(const{owner:o,data:c}of io(r.special))a(o,c);if("features"in r)for(const o of r.features)for(const c of ts(o))c&&typeof c=="object"&&"block"in c&&a(o.id,c.block);return{blocks:i,length:n}}function Yi(r){if(r.format!=="LumeshResources"||r.version!==1&&r.version!==2||Object.keys(r).length!==4||!Array.isArray(r.hashes))throw new TypeError("Invalid scene resource manifest");const e=rs(r.document,Number.MAX_SAFE_INTEGER);return Hi({...r,document:e},Fe(e,r.version,r.hashes.length).blocks)}function Hi(r,e){const{document:t,hashes:s}=r,i=new Map;function n(f,p,d=[]){if(i.has(f))throw new Error("Duplicate scene resource "+f);const m=[...new Set(d.filter(g=>g!==null))];i.set(f,{id:f,kind:p,dependencies:m,hashes:[]})}const a=new Map;if("components"in t)for(const f of t.components)f.kind==="slots"&&a.set(f.node,f.materials);const o=new Map;if(t.version!==2){for(const f of t.rig.skeletons)n(f.id,"skeleton",f.bones);for(const f of t.rig.bindings)o.set(f.node,f.skeleton)}for(const f of t.nodes)n(f.id,"node",[...f.children,f.geometry,f.material,...a.get(f.id)??[],o.get(f.id)??null]);const c=new Map;if("variants"in t)for(const f of t.variants){const p=c.get(f.prefab)??new Set;for(const{material:d}of f.bindings)p.add(d);c.set(f.prefab,p)}for(const f of t.prefabs)n(f.id,"prefab",[f.root,...c.get(f.id)??[]]);for(const f of t.instances)n(f.root,"instance",[f.prefab]);for(const f of t.geometries)n(f.id,"geometry");for(const f of t.materials){const p=f.standard;n(f.id,"material",[f.map,f.alphaMap,f.displacementMap,...p?[p.roughnessMap,p.metalnessMap,p.normalMap,p.emissiveMap,p.aoMap,p.lightMap]:[]])}if("world"in t){const f=new Map,p=(g,v)=>{const y=i.get(g);if(!y)throw new Error("Invalid resource owner "+g);const x=f.get(g)??new Set(y.dependencies);for(const b of v)b&&x.add(b);f.set(g,x)},d=new Map;for(const g of t.instances)for(const v of g.nodes)d.set(v.id,g.root);if("features"in t)for(const g of t.features){g.kind==="component"&&(n(g.id,"component"),p(d.get(g.owner)??g.owner,[g.id]));const v=ts(g).flatMap(y=>y&&typeof y=="object"&&"ref"in y?[d.get(y.ref)??y.ref]:[]);p(g.id,v)}if(t.version===8){for(const g of t.special.surfaces)p(g.material,[g.map]);for(const g of t.special.factories)p(g.owner,g.resources.map(v=>v.id));for(const g of t.special.trees)p(g.node,g.sources)}const m=t.plugins.flatMap(g=>g.dependencies.map(v=>d.get(v)??v));p(t.scene.root,[t.world.environment,...t.world.probes.map(g=>g.map),...m]);for(const g of t.physical)p(g.material,g.maps);for(const[g,v]of f)i.get(g).dependencies=[...v]}for(const f of t.textures)n(f.id,"texture",[f.source]);for(const f of t.images)n(f.id,"image");for(const f of i.values())for(const p of f.dependencies)if(!i.has(p))throw new Error("Broken scene resource link "+f.id+" -> "+p);const l=new Map(t.nodes.map(f=>[f.id,f.children])),u=new Set;function h(f,p){if(p>256||u.has(f))throw new Error("Cycle or repeated scene child "+f);u.add(f);const d=l.get(f);if(d)for(const m of d)h(m,p+1);else if(i.get(f)?.kind!=="instance")throw new Error("Invalid scene child "+f)}h(t.scene.root,0);for(const f of t.prefabs)h(f.root,0);for(const f of l.keys())if(!u.has(f))throw new Error("Unreachable scene record "+f);if(s.length!==e.length)throw new Error("Scene resource hash count mismatch");return e.forEach(({owner:f},p)=>{if(typeof s[p]!="string"||!/^sha256:[0-9a-f]{64}$/.test(s[p]))throw new TypeError("Invalid scene resource hash "+f);const d=i.get(f);if(!d)throw new Error("Missing scene resource owner "+f);d.hashes.push(s[p])}),i}async function et(r,e){e?.throwIfAborted();const t=await crypto.subtle.digest("SHA-256",r);return e?.throwIfAborted(),"sha256:"+Array.from(new Uint8Array(t),s=>s.toString(16).padStart(2,"0")).join("")}function ss(r,e){if(!Number.isSafeInteger(e)||e<0)throw new RangeError("Invalid scene budget");Yi(r);const{blocks:t,length:s}=Fe(r.document,r.version,r.hashes.length);Zi(r,s,e);const i=new Map;return t.forEach(({size:n},a)=>{const o=r.hashes[a];if(i.has(o)&&i.get(o)!==n)throw new Error("Conflicting resource lengths "+o);i.set(o,n)}),i}function Zi(r,e,t){if(e>t||new TextEncoder().encode(JSON.stringify(r)).length>t-e)throw new RangeError("Scene resources exceed byte budget")}async function _l(r,e,t,s){const{manifest:i,unique:n}=await Xi(r,e,t,s);return fo(i,n)}function fo(r,e){const{blocks:t,length:s}=Fe(r.document,r.version,r.hashes.length);if(is(r,e)!==r.document.checksum)throw new Error("Scene binary checksum mismatch");const i=new Map;r.hashes.forEach((o,c)=>i.set(o,c));let n=0;const a=new oo({byteLength:s,slice(o=0,c=s){const l=new Uint8Array(c-o);let u=o;do{const h=t[n];if(!h||u!==h.offset||u+h.size>c)throw new Error("Invalid scene page range");const f=r.hashes[n];l.set(new Uint8Array(e.get(f)),u-o),i.get(f)===n&&e.delete(f),n++,u+=h.size}while(u<c);return l.buffer}});return{json:r.document,binary:a}}async function Xi(r,e,t,s){const{json:i,blocks:n}=r;if(!i||i.format!=="LumeshResources"||i.version!==1&&i.version!==2||Object.keys(i).length!==4||!Array.isArray(i.hashes)||!(n instanceof Map))throw new TypeError("Invalid scene resource archive");const a=t(structuredClone(i.document),e),{blocks:o,length:c}=Fe(a,i.version,i.hashes.length);if(i.hashes.length!==o.length)throw new Error("Scene resource hash count mismatch");const l=Array.from(i.hashes),u={...i,document:a,hashes:l};Zi(u,c,e),Hi(u,o);const h=new Map;for(const[f,p]of o.entries()){const d=l[f],m=n.get(d);if(!(m instanceof ArrayBuffer)||m.byteLength!==p.size)throw new Error("Missing or invalid scene resource "+p.owner+" "+d);h.has(d)||h.set(d,m.slice(0))}if(h.size!==n.size)throw new Error("Unreferenced scene resource block");for(const[f,p]of h)if(await et(p,s)!==f)throw new Error("Scene resource hash mismatch "+f);return{manifest:u,spans:o,unique:h,length:c}}async function Yl(r,e,t){const{manifest:s,unique:i}=await Xi(r,e,rs,t);if(is(s,i)!==s.document.checksum)throw new Error("Scene revision checksum mismatch");return{manifest:s,blocks:i}}function is(r,e){const t=Fe(r.document,r.version,r.hashes.length).blocks;let s=yr(new ArrayBuffer(0)),i=0;for(const[n,a]of t.entries())i!==a.offset&&(s=yr(new ArrayBuffer(a.offset-i),s)),s=yr(e.get(r.hashes[n]),s),i=a.offset+a.size;return s}function uo(r,e){const t=r.document,s=Yi(r),i=t.nodes.find(g=>g.id===t.scene.root),n=new Set(i.children);if(!Array.isArray(e)||e.some(g=>!n.has(g))||new Set(e).size!==e.length)throw new Error("Invalid scene branch selection");const a=new Map;for(const g of t.nodes)for(const v of g.children)a.set(v,g.id);const o=new Map;for(const g of t.instances)for(const v of g.nodes)o.set(v.id,g.root);const c=new Set,l=[i.id,...e];if("plugins"in t)for(const g of t.plugins)for(const v of g.dependencies)l.push(o.get(v)??v);for(;l.length;){const g=l.pop();if(c.has(g))continue;c.add(g);const v=a.get(g);v&&l.push(v);for(const y of s.get(g).dependencies)(g!==i.id||!n.has(y))&&l.push(y)}const u=g=>c.has(g),h=g=>u(g.id),f=g=>u(g.node),p=g=>u(g.material),d=g=>u(g.source),m=Fe(t,r.version,r.hashes.length).blocks;if(r.hashes=r.hashes.filter((g,v)=>u(m[v].owner)),i.children=i.children.filter(u),t.nodes=t.nodes.filter(h),t.geometries=t.geometries.filter(h),t.materials=t.materials.filter(h),t.images=t.images.filter(h),t.textures=t.textures.filter(h),t.prefabs=t.prefabs.filter(h),t.instances=t.instances.filter(g=>u(g.root)),"rig"in t){const g=t.rig;g.skeletons=g.skeletons.filter(h),g.bindings=g.bindings.filter(f),g.morphs=g.morphs.filter(v=>u(v.geometry)),g.weights=g.weights.filter(f)}if("variants"in t&&(t.variants=t.variants.filter(g=>u(g.prefab)),t.playback=t.playback.filter(g=>u(g.root))),"components"in t&&(t.components=t.components.filter(f)),"world"in t&&(t.physical=t.physical.filter(p),t.profiles=t.profiles.filter(f),t.cubes=t.cubes.filter(d),t.affine=t.affine.filter(f),t.raster=t.raster.filter(p)),"features"in t&&(t.features=t.features.filter(h)),"special"in t){const g=t.special;g.draws=g.draws.filter(f),g.lods=g.lods.filter(f),g.trees=g.trees.filter(f),g.surfaces=g.surfaces.filter(p),g.billboardGeometries=g.billboardGeometries.filter(u),g.factories=g.factories.filter(v=>u(v.owner)),g.chains=g.chains.filter(d);for(const v of g.chains)v.views=v.views.filter(u)}Fe(t,r.version,r.hashes.length,!0)}const ze=56,Ki=1213418828,be=1024*1024,ho=new TextEncoder;function de(r,e,t=0){if(!Number.isSafeInteger(r)||r<t)throw new RangeError("Invalid package "+e);return r}function Ji(r){return{total:de(r.maxPackageBytes??16*1024*be,"size limit",ze),directory:de(r.maxDirectoryBytes??32*be,"directory limit",1),scene:de(r.maxSceneBytes??256*be,"scene limit"),entry:de(r.maxEntryBytes??256*be,"entry limit"),chunk:de(r.maxChunkBytes??4*be,"chunk limit",1)}}function Qi(r,e,t){const s=ss(r,t.scene);if(!Array.isArray(e))throw new TypeError("Invalid package cells");const i=new Set;for(const n of e){if(!n||typeof n.id!="string"||!n.id||i.has(n.id)||!Array.isArray(n.bounds)||n.bounds.length!==6||!n.bounds.every(Number.isFinite)||!Number.isFinite(n.error)||n.error<0||!Array.isArray(n.dependencies))throw new Error("Invalid package cell");if(i.add(n.id),Ba(n),n.proxy.hash!==e[0].proxy.hash||n.proxy.url!==e[0].proxy.url||n.bounds.some((a,o)=>o<3&&a>n.bounds[o+3]))throw new Error("Invalid package proxy or bounds");for(const a of[n.proxy,n.coarse,n.detail]){if(a===void 0)continue;const o="sha256:"+a.hash;if(s.has(o)&&s.get(o)!==a.bytes)throw new Error("Conflicting cell packet size");s.set(o,a.bytes)}}for(const n of s.values())if(n>t.entry)throw new RangeError("Package entry exceeds budget");return s}function po(r){return"sha256:"+Array.from(r,e=>e.toString(16).padStart(2,"0")).join("")}async function en(r,e={}){const t=Ji(e),{signal:s,compression:i="raw",streaming:n}=e;s?.throwIfAborted();const a=de(e.chunkBytes??Math.min(t.chunk,128*1024),"chunk size",1);if(a>t.chunk||a>2147483647||!["raw","lz4"].includes(i))throw new RangeError("Invalid package codec or chunk size");const o={manifest:structuredClone(r.json),entries:[],cells:structuredClone([...n?.cells??[]])},c=Qi(o.manifest,o.cells,t);if(e.worker){const m=new Map,g=new Map;for(const[z,S]of c){const k=r.blocks.get(z)??n?.packets.get(z.slice(7));if(!(k instanceof ArrayBuffer)||k.byteLength!==S)throw new Error("Missing package entry "+z);r.blocks.has(z)?m.set(z,k.slice(0)):g.set(z.slice(7),k.slice(0))}const v={json:o.manifest,blocks:m},{signal:y,worker:x,onWorkerFallback:b,...w}=e;return n&&(w.streaming={cells:o.cells,packets:g}),Ea(e,{kind:"package",archive:v,options:w},()=>en(v,{...w,signal:s}))}const l=[];let u=0,h=0;for(const[m,g]of c){const v=r.blocks.get(m)??n?.packets.get(m.slice(7));if(!(v instanceof ArrayBuffer)||v.byteLength!==g)throw new Error("Missing package entry "+m);const y=v.slice(0);if(await et(y,s)!==m)throw new Error("Package entry hash mismatch "+m);const x=[];for(let b=0;b<g;b+=a){if(++h>t.directory/32)throw new RangeError("Package directory exceeds budget");const w=new Uint8Array(y,b,Math.min(a,g-b)),z=i==="lz4"&&w.length>=13?Pa(w):w,S=z.length<w.length?z:w;if(x.push({offset:u,stored:S.length,size:w.length,codec:S===w?"raw":"lz4"}),u+=S.length,u>t.total)throw new RangeError("Package exceeds budget");l.push(S)}o.entries.push({hash:m,size:g,chunks:x})}const f=ho.encode(JSON.stringify(o)),p=ze+f.length+u;if(f.length>t.directory||p>t.total)throw new RangeError("Package or directory exceeds budget");const d=new DataView(new ArrayBuffer(ze));return d.setUint32(0,Ki,!0),d.setUint32(4,1,!0),d.setBigUint64(8,BigInt(p),!0),d.setBigUint64(16,BigInt(f.length),!0),new Uint8Array(d.buffer,24).set(new Uint8Array(await crypto.subtle.digest("SHA-256",f))),s?.throwIfAborted(),new Blob([d.buffer,f,...l],{type:"application/octet-stream"})}function go(r,e,t){const s=Qi(r.manifest,r.cells,t);if(!Array.isArray(r.entries)||r.entries.length!==s.size)throw new Error("Invalid package directory");let i=0;for(const n of r.entries){if(!s.has(n.hash)||s.get(n.hash)!==n.size||!Array.isArray(n.chunks))throw new Error("Invalid or duplicate package entry");s.delete(n.hash);let a=0;for(const o of n.chunks){if(o.offset!==i||de(o.size,"chunk length",1)>t.chunk||de(o.stored,"stored length",1)>t.chunk||!(o.codec==="raw"?o.stored===o.size:o.codec==="lz4"&&o.stored<o.size))throw new RangeError("Invalid package chunk or overlap");if(a+=o.size,i+=o.stored,a>n.size||i>e)throw new RangeError("Package chunk overrun")}if(a!==n.size)throw new RangeError("Package entry length mismatch")}if(i!==e)throw new RangeError("Package payload length mismatch")}class tn{constructor(e,t,s,i,n,a){this.provider=e,this.directory=t,this.start=s,this.total=i,this.cacheLimit=n,this.activeLimit=a,this.entries=new Map,this.cache=new Map,this.pending=new $r,this.cached=0,this.active=0,this.closed=new AbortController,this.requests=2,this.peak=0;for(const o of t.entries)this.entries.set(o.hash,o);this.transferred=s}static async open(e,t={}){const{signal:s}=t,i=Ji(t),n=de(t.maxCacheBytes??32*be,"cache limit"),a=de(t.maxInFlightBytes??272*be,"in-flight limit"),o=new DataView((await Qe(e,{signal:s,maxBytes:ze,range:{offset:0,length:ze}})).buffer);if(o.getUint32(0,!0)!==Ki||o.getUint32(4,!0)!==1)throw new Error("Unknown Lumesh package version");const c=de(Number(o.getBigUint64(8,!0)),"length",ze),l=de(Number(o.getBigUint64(16,!0)),"directory length",1);if(c>i.total||l>i.directory||l>c-ze)throw new RangeError("Package header exceeds budget");const u=await Qe(e,{signal:s,maxBytes:l,totalBytes:c,range:{offset:ze,length:l}});if(await et(u.buffer,s)!==po(new Uint8Array(o.buffer,24)))throw new Error("Package directory hash mismatch");const h=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(u));return go(h,c-ze-l,i),new tn(e,h,ze+l,c,n,a)}get manifest(){return structuredClone(this.directory.manifest)}get cells(){return structuredClone(this.directory.cells)}get stats(){return{requests:this.requests,transferredBytes:this.transferred,cacheBytes:this.cached,activeBytes:this.active,peakReservedBytes:this.peak,entries:this.entries.size}}cacheEntry(e,t){if(!(!t.byteLength||t.byteLength>this.cacheLimit||this.cache.has(e))){for(;this.cached+t.byteLength>this.cacheLimit;){const s=this.cache.keys().next().value;this.cached-=this.cache.get(s).byteLength,this.cache.delete(s)}this.cache.set(e,t),this.cached+=t.byteLength}}async fetch(e,t){const s=e.chunks.reduce((n,a)=>Math.max(n,a.stored*2+a.size),0),i=e.size+s;if(i>this.activeLimit-this.active)throw new RangeError("Package in-flight budget exceeded");this.active+=i,this.peak=Math.max(this.peak,this.active);try{const n=new Uint8Array(e.size);let a=0;for(const o of e.chunks){t.throwIfAborted(),this.requests++;const c=await Qe(this.provider,{signal:t,maxBytes:o.stored,totalBytes:this.total,range:{offset:this.start+o.offset,length:o.stored}});this.transferred+=c.length,n.set(o.codec==="raw"?c:Ts(c,o.size),a),a+=o.size}if(await et(n.buffer,t)!==e.hash)throw new Error("Package entry hash mismatch "+e.hash);return this.cacheEntry(e.hash,n.buffer),{bytes:n.buffer,dispose(){}}}finally{this.active-=i}}async read(e,t){this.closed.signal.throwIfAborted(),t?.throwIfAborted();const s=this.entries.get(e);if(!s)throw new Error("Missing package entry "+e);const i=this.cache.get(e);if(i)return this.cache.delete(e),this.cache.set(e,i),i.slice(0);const n=this.closed.signal,a=await this.pending.acquire(e,o=>this.fetch(s,o),t?AbortSignal.any([n,t]):n);try{return n.throwIfAborted(),t?.throwIfAborted(),a.value.bytes.slice(0)}finally{a.release()}}async archive(e){this.closed.signal.throwIfAborted(),e?.throwIfAborted();const t=this.manifest,s=new Map;for(const i of new Set(t.hashes))s.set(i,await this.read(i,e));return{json:t,blocks:s}}async select(e,t,s=256*be,i){this.closed.signal.throwIfAborted(),t?.throwIfAborted();const n=this.manifest;e&&uo(n,e),rs(n.document,s,i);const a=ss(n,s),o=new Map,c=t?AbortSignal.any([t,this.closed.signal]):this.closed.signal,l=Array.from(a.keys(),u=>this.entries.get(u));for(let u=0;u<l.length;){c.throwIfAborted();const h=l[u],f=h.chunks[0]?.offset;let p=u,d=0,m=0;for(;p<l.length&&p-u<128;){const g=l[p],v=g.chunks[0];if(g.chunks.length!==1||this.cache.has(g.hash)||v.offset!==f+d||d+v.stored>be||m+v.stored*2+v.size*3>this.activeLimit-this.active)break;d+=v.stored,m+=v.stored*2+v.size*3,p++}if(p-u<2){o.set(h.hash,await this.read(h.hash,c)),u++;continue}this.active+=m,this.peak=Math.max(this.peak,this.active);try{this.requests++;const g=await Qe(this.provider,{signal:c,maxBytes:d,totalBytes:this.total,range:{offset:this.start+f,length:d}});this.transferred+=g.length;const v=l.slice(u,p).map(x=>{const b=x.chunks[0],w=b.offset-f,z=b.codec==="raw"?g.slice(w,w+b.stored):Ts(g.subarray(w,w+b.stored),b.size);return{hash:x.hash,bytes:z.buffer}}),y=await Promise.all(v.map(x=>et(x.bytes,c)));c.throwIfAborted();for(const[x,b]of v.entries()){if(b.hash!==y[x])throw new Error("Package entry hash mismatch "+b.hash);this.cacheEntry(b.hash,b.bytes),o.set(b.hash,this.cache.has(b.hash)?b.bytes.slice(0):b.bytes)}}finally{this.active-=m}u=p}return c.throwIfAborted(),e&&(n.document.checksum=is(n,o)),{json:n,blocks:o}}async repack(e={}){const t=await this.archive(e.signal),s=this.cells,i=new Map;for(const n of s)for(const a of[n.proxy,n.coarse,n.detail])a&&!i.has(a.hash)&&i.set(a.hash,await this.read("sha256:"+a.hash,e.signal));return en(t,{...e,streaming:{cells:s,packets:i}})}openCells(e,t,s){const i=async(n,a)=>Ia(await this.read("sha256:"+n.hash,a),n,a);return Xr.open(e,this.cells,t,{signal:s,loadProxy:i,loadDetail:(n,a)=>i(n.detail,a)})}dispose(){this.closed.abort(),this.cache.clear(),this.cached=0}}async function Hl(r,e,t={}){const{maxBytes:s=256*be,maxManifestBytes:i=32*be,signal:n}=t;de(s,"loose file budget");const a=await Qe(r,{maxBytes:Math.min(i,s),signal:n}),o=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(a)),c=ss(o,s),l=new Map;let u=s-a.length;for(const[h,f]of c){if(f>u)throw new RangeError("Scene resource budget exceeded");n?.throwIfAborted();const p=await Qe(e(h),{maxBytes:f,expectedBytes:f,signal:n});if(await et(p.buffer,n)!==h)throw new Error("Loose resource hash mismatch");l.set(h,p.buffer),u-=f}return{json:o,blocks:l}}const Fs=new WeakMap;class mo{constructor(){this.codecs=new Map}register(e){const{name:t,version:s}=e;if(typeof t!="string"||!t.trim()||!Number.isInteger(s)||s<1||s>4294967295||typeof e.read!="function"||typeof e.write!="function")throw new TypeError("Invalid scene extension codec");if(this.codecs.has(t))throw new Error("Duplicate scene extension codec "+t);const i={name:t,version:s,required:!!e.required,read:e.read.bind(e),write:e.write.bind(e),migrate:e.migrate?.bind(e)};return this.codecs.set(t,i),()=>{this.codecs.get(t)===i&&this.codecs.delete(t)}}save(e,t,s){const i=new Map((Fs.get(e)??[]).map(a=>[a.name,structuredClone(a)])),n=new Set;for(const a of[...this.codecs.values()]){if(s&&!s.includes(a.name)||i.has(a.name))continue;const o=new Set,c=h=>{const f=t(h);return o.add(f),f},l=new Set,u=a.write(e,{reference:c,captureMaterial(h){if(!a.required||n.has(h))throw new Error("Invalid shader material claim "+a.name);return l.add(h),c(h)}});if(u===void 0){if(l.size)throw new Error("Missing shader material data "+a.name);continue}if(typeof u!="string")throw new TypeError("Expected scene extension text "+a.name);for(const h of l)n.add(h);i.set(a.name,{name:a.name,version:a.version,required:!!a.required,dependencies:[...o],data:u})}return{plugins:[...i.values()],captured:n}}restore(e,t,s,i){const n=new Map(this.codecs),a=[];for(const o of t){const c=n.get(o.name);if(!c||o.version>c.version||o.version<c.version&&!c.migrate){if(o.required)throw new Error("Missing required scene extension or migration "+o.name);a.push(structuredClone(o));continue}const l=new Set(o.dependencies),u=c.version===o.version?o.data:c.migrate(o.data,o.version);if(typeof u!="string")throw new TypeError("Invalid migrated extension "+o.name);c.read(e,u,{resolve(h){const f=s.get(h);if(!l.has(h)||!f)throw new Error("Undeclared scene extension dependency "+h);return f},own(h){if(typeof h?.dispose!="function")throw new TypeError("Invalid extension resource");i.includes(h)||i.push(h)}})}a.length&&Fs.set(e,a)}}const vo={number:Ri,vector:Ii,quaternion:st,color:Ai,boolean:Xt},yo=new Map(Object.entries(vo).map(([r,e])=>[e,r]));function wo(r){const e=[],t=new Map,s=n=>(t.has(n)||t.set(n,e.push(n)-1),t.get(n)),i=Object.entries(r.states).map(([n,a])=>[n,a instanceof Zt?s(a):{...a,samples:a.samples.map(o=>({at:o.at,clip:s(o.clip)}))}]);return{initial:r.initial,parameters:r.parameters,transitions:r.transitions,fixedStep:r.fixedStep,states:i,clips:e.map(({name:n,duration:a,markers:o,tracks:c})=>({name:n,duration:a,markers:o,tracks:c.map(l=>{const u=yo.get(l.constructor);if(!u||l.name.startsWith("#"))throw new Error("Unsupported animation target or track "+l.name);return{kind:u,name:l.name,size:l.size,interpolation:l.interpolation,times:Array.from(l.times),values:Array.from(l.values)}})}))}}function bo(r){const{clips:e,states:t,...s}=JSON.parse(r),i=e.map(c=>new Zt(c.name,c.duration,c.tracks.map(l=>{const{kind:u,name:h,size:f,times:p,values:d,interpolation:m}=l;if(h.startsWith("#")||!Array.isArray(p)||!Array.isArray(d)||!p.every(Number.isFinite)||!d.every(Number.isFinite))throw new Error("Invalid animation samples");if(u==="boolean"&&(m!=="STEP"||d.some(g=>g!==0&&g!==1)))throw new Error("Invalid boolean animation");switch(u){case"number":return new Ri(h,p,d,m);case"vector":return new Ii(h,p,d,m,f);case"color":return new Ai(h,p,d,m);case"boolean":return new Xt(h,p,d.map(Boolean));case"quaternion":{const g=new st(h,p,d,m);return d.every((v,y)=>Math.abs(v-g.values[y])<=4*Number.EPSILON)&&g.values.set(d),g}default:throw new Error("Invalid animation track")}}),c.markers)),n=new Set,a=c=>{if(!Number.isSafeInteger(c)||!i[c])throw new Error("Invalid animation clip index");return i[c]},o=t.map(([c,l])=>{if(!c||typeof c!="string"||n.has(c))throw new Error("Invalid animation state");n.add(c);const u=typeof l=="number"?a(l):{...l,samples:l.samples.map(h=>({at:h.at,clip:a(h.clip)}))};return[c,u]});return{...s,states:Object.fromEntries(o)}}function xo(r){r.define({type:"lumesh.animationTarget",version:1,create:()=>({}),fields:{animation:"reference",target:"reference",index:"uint32"}}),r.define({type:"lumesh.animation",version:1,create:()=>({}),fields:{graph:"string"},transient:{controller:"rebuilt from graph and resolved target bindings"},write:({graph:e})=>({graph:JSON.stringify(wo(e),(t,s)=>{if(typeof s=="number"&&!Number.isFinite(s))throw new Error("Non-finite animation data");return s})}),read:(e,t)=>{e.graph=bo(t.graph)},afterLoad(e,t){const i=r.components(t,"lumesh.animationTarget").filter(n=>n.animation===e).sort((n,a)=>n.index-a.index).map(({target:n,index:a},o)=>{if(!(n instanceof me)||a!==o)throw new Error("Invalid animation binding");return n});e.controller=new Pi(t,e.graph,i)},dispose:e=>e.controller?.stop()})}function Zl(r,e,t,s=[]){const i=r.attach(e,"lumesh.animation",{graph:t,controller:new Pi(e,t,s)});return s.forEach((n,a)=>r.attach(e,"lumesh.animationTarget",{animation:i,index:a,target:n})),i}class zo{constructor(e){this.reserved=e,this.names=new Map,this.classes=new Map}conflicts(e,t){return this.names.has(e)||!!t&&this.classes.has(t)}register(e){const{type:t,version:s,ctor:i}=e;if(!t?.trim()||!Number.isInteger(s)||s<1||s>4294967295||!(i.prototype instanceof me||i.prototype instanceof he)||i.prototype instanceof Me||i.prototype===Me.prototype||this.conflicts(t,i)||this.reserved(t,i))throw new TypeError("Invalid or duplicate scene factory "+t);const n={...e,type:t,version:s,ctor:i,write:e.write.bind(e),create:e.create.bind(e),generated:e.generated?.bind(e),dispose:e.dispose?.bind(e)};return this.names.set(t,n),this.classes.set(i,n),()=>{this.names.get(t)===n&&(this.names.delete(t),this.classes.delete(i))}}forValue(e){return this.classes.get(e.constructor)}restore(e,t,s){const i=this.names.get(e.type);if(!i||i.version!==e.version)throw new Error("Missing scene factory or version "+e.type);const n=new Map(e.resources.map(o=>[o.name,t(o.id)])),a=i.create(e.data,o=>{const c=n.get(o);if(!c)throw new Error("Unknown factory dependency "+o);return c});if(!a||a.constructor!==i.ctor||(e.kind==="node"?!(a instanceof me)||a.parent:!(a instanceof he)))throw new Error("Invalid factory result "+e.type);return e.kind==="node"&&i.dispose&&s.push({dispose:()=>i.dispose(a)}),a}}function Xl(r,e,t,s,i,n,a){const o=new Map,c=r.write(e,(l,u)=>{if(!l||o.has(l))throw new Error("Invalid factory dependency "+l);if(u instanceof Wr)i.add(u);else if(u instanceof Yt)a.add(u);else if(u instanceof he&&e instanceof me)n.add(u);else throw new Error("Invalid factory resource "+l);o.set(l,t(u))},s);if(typeof c!="string")throw new Error("Expected scene factory data "+r.type);return{owner:t(e),type:r.type,version:r.version,kind:e instanceof me?"node":"material",data:c,resources:Array.from(o,([l,u])=>({name:l,id:u}))}}const So=["boolean","string","number","uint32","float32","vec2","vec3","color","matrix4","binary","resource","reference"];function Vs(r){if(!r||typeof r!="object"||Array.isArray(r)||Object.keys(r).length>1024)throw new TypeError("Invalid scene field declarations");for(const[e,t]of Object.entries(r))if(!Fi(e)||!t||!So.includes(typeof t=="string"?t:t.kind))throw new TypeError("Invalid scene field declaration "+e)}function ko(r){return r instanceof Yt||r instanceof he||r instanceof Wr}function Kl(r,e,t,s){const i=e,n={};if(s){for(const a of Object.keys(i))if(!Object.hasOwn(r,a))throw new Error("Unknown scene field "+a)}for(const[a,o]of Object.entries(r)){const{kind:c,optional:l,nullable:u}=typeof o=="string"?{kind:o}:o,h=i[a];if(l&&h===void 0)continue;if(u&&h===null){n[a]=null;continue}const f=()=>{throw new TypeError("Invalid "+c+" scene field "+a)};switch(c){case"reference":(!h||typeof h!="object"||Array.isArray(h)||ArrayBuffer.isView(h))&&f();break;case"resource":ko(h)||f();break;case"binary":(!ArrayBuffer.isView(h)||!Object.hasOwn(rt,h.constructor.name))&&f();break;case"boolean":typeof h!="boolean"&&f();break;case"string":typeof h!="string"&&f();break;case"number":Number.isFinite(h)||f();break;case"float32":if(typeof h!="number"||!Number.isFinite(Math.fround(h)))return f();n[a]=Math.fround(h);continue;case"uint32":(typeof h!="number"||!Number.isInteger(h)||h<0||h>4294967295)&&f();break;default:{const p=c==="matrix4"?16:c==="vec2"?2:3,d=t?h:c==="color"&&h instanceof Be?[h.r,h.g,h.b]:c==="matrix4"&&h instanceof xe?Array.from(h.elements):c==="vec3"&&h instanceof Ee||c==="vec2"&&h instanceof Ss?h.toArray():f();if(!Array.isArray(d)||d.length!==p||!d.every(Number.isFinite))return f();if(!t)n[a]=d;else if(c==="matrix4"){const m=new xe;m.elements.set(d),m.elements.every(Number.isFinite)||f(),n[a]=m}else c==="color"?n[a]=new Be().setRGB(d[0],d[1],d[2]):n[a]=c==="vec3"?new Ee().fromArray(d):new Ss().fromArray(d);continue}}n[a]=h}return n}const br=new Map(_i.map(r=>[r.ctor,r])),Mo=new Map(_i.map(r=>[r.kind,r])),pt={type:"lumesh.decal",version:1,create:()=>({matrix:new xe,color:new Be}),fields:{matrix:"matrix4",color:"color",opacity:{kind:"number",optional:!0},priority:{kind:"number",optional:!0},minDot:{kind:"number",optional:!0},normalStrength:{kind:"number",optional:!0},layersMask:{kind:"uint32",optional:!0},receiver:{kind:"reference",optional:!0}},write(r){const{matrix:e,receiver:t,priority:s=0,opacity:i=1,minDot:n=0,normalStrength:a=0}=r;if(!e.isAffine()||!e.clone().tryInvert()||!Number.isSafeInteger(s)||![i,n,a].every(o=>o>=0&&o<=1)||t!==void 0&&!(t instanceof Me))throw new Error("Invalid deferred decal");return{...r}},afterLoad(r,e,t){if(e!==t)throw new Error("Invalid deferred decal owner");pt.write(r),t.deferredDecals.push(r)}},ht=new WeakMap,At=new WeakMap;class Jl extends mo{constructor(){super(),this.factories=new zo((e,t)=>this.types.has(e)||this.codecs.has(e)||this.nodes.has(t)||br.has(t)||t===It||t===Bs||t===Es),this.types=new Map,this.nodes=new Map,this.define(pt),xo(this)}register(e){if(this.types.has(e.name)||this.factories.conflicts(e.name))throw new Error("Duplicate scene type "+e.name);return super.register(e)}define(e){const{type:t,version:s,node:i,fields:n,runtime:a={},transient:o={}}=e;if(typeof t!="string"||!t.trim()||!Number.isInteger(s)||s<1||s>4294967295||typeof e.create!="function")throw new TypeError("Invalid scene type");for(const[l,u]of Object.entries(e.migrations??{}))if(!/^[1-9]\d*$/.test(l)||Number(l)>=s||typeof u!="function")throw new Error("Invalid scene migration "+t);if(this.types.has(t)||this.codecs.has(t)||this.factories.conflicts(t,i))throw new Error("Duplicate scene type "+t);if(i&&(!(i.prototype instanceof me)||i.prototype instanceof Me||i===Me||i===Bs||i===It||i===Es||br.has(i)||this.nodes.has(i)))throw new Error("Invalid or duplicate scene node type "+t);Vs(n),Vs(a);for(const l of Object.keys(n))if(Object.hasOwn(a,l))throw new Error("Duplicate runtime field "+l);for(const[l,u]of Object.entries(o))if(!u.trim()||Object.hasOwn(n,l)||Object.hasOwn(a,l))throw new Error("Invalid transient field "+l);if(i){const l=this.baseNode??=new me;for(const u of[...Object.keys(n),...Object.keys(a)])if(u in l)throw new Error("Reserved node field "+u)}const c={type:t,version:s,node:i,fields:structuredClone(n),runtime:structuredClone(a),transient:{...o},required:e.required??!0,create:e.create.bind(e),migrations:{...e.migrations},read:e.read?.bind(e),write:e.write?.bind(e),afterLoad:e.afterLoad?.bind(e),dispose:e.dispose?.bind(e)};return this.types.set(t,c),i&&this.nodes.set(i,c),()=>{this.types.get(t)===c&&(this.types.delete(t),i&&this.nodes.delete(i))}}assertCoverage(e,t){const s=this.types.get(e);if(!s)throw new Error("Unknown scene type "+e);const i=s.node?this.baseNode:null,n=Object.keys(t).filter(a=>!(i&&Object.hasOwn(i,a))&&![s.fields,s.runtime,s.transient].some(o=>Object.hasOwn(o,a)));if(n.length)throw new Error("Undeclared fields in "+e+": "+n.join(", "))}attach(e,t,s){const i=this.types.get(t);if(!i||i.node||t===pt.type)throw new Error("Unknown or reserved component type "+t);return this.bind(e,t,s),s}bind(e,t,s){if(!(e instanceof me)||!s||typeof s!="object"||s instanceof me||At.has(s))throw new Error("Invalid or duplicate component owner "+t);const i=ht.get(e)??[];i.push({type:t,value:s}),ht.set(e,i),At.set(s,e)}detach(e,t){const s=ht.get(e);return!s||At.get(t)!==e?!1:(s.splice(s.findIndex(i=>i.value===t),1),At.delete(t),!0)}components(e,t){return t===pt.type&&e instanceof It?[...e.deferredDecals]:(ht.get(e)??[]).filter(s=>s.type===t).map(s=>s.value)}entries(e){const t=[...ht.get(e)??[]];if(e instanceof It)for(const s of e.deferredDecals)t.push({type:pt.type,value:s});return t}lookup(e){return this.types.get(e)}nodeType(e){return this.nodes.get(e.constructor)}writeNative(e,t){return br.get(e.constructor)?.write(e,t)}readNative(e){const t=Mo.get(e.kind);if(!t)throw new Error("Missing native scene adapter");return t.read(e)}}class Qt extends he{constructor(){super(...arguments),this.isMeshDepthMaterial=!0}clone(){return new Qt().copy(this)}}class it extends he{constructor(e={}){super(e),this.isMeshDistanceMaterial=!0,this.referencePosition=new Ee,this.near=0,this.far=1e3,this.setDistance(e)}get nearDistance(){return this.near}set nearDistance(e){this.setDistance({nearDistance:e})}get farDistance(){return this.far}set farDistance(e){this.setDistance({farDistance:e})}setDistance({nearDistance:e=this.near,farDistance:t=this.far,referencePosition:s}){if(!(e>=0&&t>e&&Number.isFinite(t)))throw new RangeError("Expected 0 <= nearDistance < farDistance");this.near=e,this.far=t,s&&this.referencePosition.copy(s)}setValues(e){return this.setDistance(e),super.setValues(e)}state(){const{x:e,y:t,z:s}=this.referencePosition;return[...super.state(),this.near,this.far,e,t,s]}copy(e){return super.copy(e),this.setDistance(e),this}clone(){return new it().copy(this)}}class er extends he{constructor(){super(...arguments),this.isMeshNormalMaterial=!0}clone(){return new er().copy(this)}}class tr extends he{constructor(e={}){super({color:0,transparent:!0,depthWrite:!1,...e}),this.isShadowMaterial=!0}clone(){return new tr().copy(this)}}const ns=`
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
`,Ws=`
struct Leaf {
  @builtin(position) clip:vec4f,
  @location(0) uv:vec2f,
  @location(1) tint:vec3f,
  @location(2) @interpolate(flat) candidate:u32,
  @location(3) previous:vec4f,
}
${ns}
@vertex fn vertexMain(@location(0) pos:vec3f,@location(1) tint:vec3f,@location(3) uv:vec4f,
                      @builtin(instance_index) instance:u32)->Leaf {
  let now=meshClip(instance,bend(pos,uv,meshParams.wind));
  var prior=vec4f(0.);
  if (meshParams.readMotion!=0u && meshParams.history!=0u) {
    prior=meshParams.priorMvp*vec4f(bend(pos,uv,meshParams.priorWind),1.);
  }
  return Leaf(now,uv.xy,tint,u32(uv.z),prior);
}`,qs=`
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
}`,_s=`@fragment fn fragmentMain(i:Leaf) {
  if (!kept(i.uv)) { discard; }
}`,rn={wind:"vec2f",priorWind:"vec2f",priorMvp:"mat4x4f",viewport:"vec2f",readMotion:"u32",history:"u32",mip:"u32",cutout:"u32",bits:{array:"vec4u",length:84}},Ve=we(rn,"uniform","Params");class ke extends qr{constructor(e,t=!1){super({id:"lumesh.leafWind",version:1,side:"double",maxDisplacement:.8,attributes:["position","color","uv","uv1"],vertex:Ws,fragment:qs,passes:{shadow:"depth",depth:_s},bindings:{schema:rn,values:{wind:[0,0],priorWind:[0,0],priorMvp:new xe().elements,viewport:[1,1],readMotion:Number(t),history:0,mip:0,cutout:1,bits:e}}}),this.epoch=0}get windEpoch(){return this.epoch}resetWindHistory(){this.epoch++}get supportsLeafVelocity(){const e=this.meshProgram,t=this.bindings;return e.vertex===Ws&&e.passes.depth===_s&&this.fragmentShader===qs&&t?.layout.layoutKey===Ve.layoutKey&&t.values.readMotion===0&&[0,1,2].includes(Number(t.values.mip))&&[0,1].includes(Number(t.values.cutout))}copy(e){return super.copy(e),this.resetWindHistory(),this}clone(){return new ke(Array.from({length:84},()=>new Uint32Array(4))).copy(this)}}const sn={line:vt,dash:_r,point:Wt,sprite:qt,depth:Qt,distance:it,normal:er,shadow:tr,lambert:Ht,phong:qe,toon:_e,matcap:Ye,billboard:xt,leaf:ke},nn=new Map(Object.entries(sn).map(([r,e])=>[e,r])),Tr=["none","round","bevel"];function Ql(r){return r.constructor===he||r.constructor===dt||r.constructor===_t||nn.has(r.constructor)}function ef(r,e,t){const s=nn.get(r.constructor);if(!s)return;let i=[],n=null;if(r instanceof vt)i=[r.linewidth,Tr.indexOf(r.linejoin)],r instanceof _r&&i.push(r.dashSize,r.gapSize,r.scale);else if(r instanceof Wt)i=[r.size];else if(r instanceof qt)i=[r.rotation];else if(r instanceof xt)i=[r.stretch,r.softDistance,...r.atlas];else if(r instanceof qe)i=[r.shininess,r.specular.r,r.specular.g,r.specular.b];else if(r instanceof it)i=[r.nearDistance,r.farDistance,...r.referencePosition.toArray()];else if(r instanceof Ye)n=t(r.matcap);else if(r instanceof _e)i=[r.bands];else if(r instanceof ke){const a=r.bindings.values;i=[Number(a.readMotion),Number(a.mip),Number(a.cutout),...Array.from(a.wind),...a.bits.flatMap(o=>Array.from(o))]}return{material:e,kind:s,params:i,map:n}}const Eo={line:2,dash:5,point:1,sprite:1,billboard:5,phong:4,distance:5,toon:1,depth:0,normal:0,shadow:0,matcap:0,lambert:0,leaf:341};function tf({kind:r,params:e,map:t},s){if(e.length!==Eo[r]||r!=="matcap"&&t!==null)throw new Error("Invalid material parameters "+r);const[i,n,a,o,c]=e;switch(r){case"line":case"dash":{if(!Tr[n])throw new Error("Invalid line join");const l={linewidth:i,linejoin:Tr[n],dashSize:a,gapSize:o,scale:c};return r==="line"?new vt(l):new _r(l)}case"point":return new Wt({size:i});case"sprite":return new qt({rotation:i});case"billboard":return new xt({stretch:i,softDistance:n,atlas:[a,o,c]});case"phong":return new qe({shininess:i,specular:new Be().setRGB(n,a,o)});case"distance":return new it({nearDistance:i,farDistance:n,referencePosition:new Ee(a,o,c)});case"toon":return new _e({bands:i});case"matcap":return new Ye({matcap:s(t)});case"leaf":{if(![0,1].includes(i)||![0,1,2].includes(n)||![0,1].includes(a)||e.slice(5).some(u=>!Number.isInteger(u)||u<0||u>4294967295))throw new Error("Invalid wind material");const l=new ke(Array.from({length:84},(u,h)=>new Uint32Array(e.slice(5+h*4,9+h*4))),!!i);return Object.assign(l.bindings.values,{mip:n,cutout:a,wind:[o,c]}),l}default:return new sn[r]}}const Bo={line:bi,segments:xi,points:zi,sprite:Si,instances:Pe,pool:Ct,billboard:yt},Io=new Map(Object.entries(Bo).map(([r,e])=>[e,r])),Ro=r=>Io.get(r.constructor);function rf(){return{draws:[],surfaces:[],lods:[],trees:[],chains:[],factories:[],billboardGeometries:[]}}function sf(r,e,t,s){const i=new Map,n=[];for(const a of e){if(a instanceof Wn&&r.lods.push({node:t(a),levels:a.levels.map(u=>({mesh:t(u.mesh),error:u.error}))}),a instanceof ki&&n.push(a),!(a instanceof Me))continue;i.set(a.id,a);const o=Ro(a);if(!o)continue;if(a.grouped)throw new Error("Unsupported grouped draw "+a.name);const c=a instanceof Pe?a:null,l=c instanceof Ct?c.records.slice().fill(0,c.count*16):c?.records;r.draws.push({node:t(a),kind:o,count:c?.count??0,records:l?s.add(l):null,facing:a instanceof yt?s.add(a.billboardData()):null})}for(const a of n){if(!a.complete||!a.proxyValid)throw new Error("Incomplete or invalid HLOD "+a.name);const{mesh:o,sourceIds:c,approximate:l,error:u,sourceOf:h}=a.proxy,f=c.map(m=>{const g=i.get(m);if(!g)throw new Error("Missing HLOD source");return t(g)}),p=new Map(c.map((m,g)=>[m,g])),d=new Uint32Array((o.geometry.index?.count??o.geometry.attributes.position.count)/3*4);for(let m=0;m<d.length;m+=4){const g=h(m/4);d.set([p.get(g.objectId),g.faceIndex,g.instanceId===null?0:g.instanceId+1,g.materialIndex],m)}r.trees.push({node:t(a),proxy:t(o),sources:f,error:u,approximate:l,faces:s.add(d)})}}function nf(r,e,t,s){if(Array.isArray(t))throw new Error("Unexpected draw slots");const{kind:i,count:n}=r;if(!r.records&&!r.facing&&!n){if(i==="line"&&t instanceof vt)return new bi(e,t);if(i==="segments"&&t instanceof vt)return new xi(e,t);if(i==="points"&&t instanceof Wt)return new zi(e,t);if(i==="sprite"&&t instanceof qt){const h=new Si(t);return h.geometry.dispose(),h.geometry=e,h}}const a=r.records&&s.get(r.records),o=r.facing&&s.get(r.facing);if(!(a instanceof Float32Array)||a.length%16||n>a.length/16||i!=="pool"&&n!==a.length/16||(i==="billboard"?!(o instanceof Float64Array)||o.length!==n*8:o))throw new Error("Invalid instance records "+r.node);let c;if(i==="pool")c=new Ct(e,t,a.length/16);else if(i==="instances")c=new Pe(e,t,n);else if(i==="billboard"&&e instanceof qn&&t instanceof xt)c=new yt(e,t,n);else throw new Error("Invalid draw resources "+r.node);const l=new xe,u=new Be;for(let h=0;h<n;h++){const f=h*16,p=h*8;l.set(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5],a[f+6],a[f+7],a[f+8],a[f+9],a[f+10],a[f+11],0,0,0,1),u.setRGB(a[f+12],a[f+13],a[f+14]),c instanceof Ct?c.addInstance(l,u):(c instanceof yt&&o&&c.setBillboardAt(h,new Ee(a[f+3],a[f+7],a[f+11]),new Ee(o[p+4],o[p+5],o[p+6]),o[p],o[p+1],o[p+2],o[p+3]),c.setMatrixAt(h,l),c.setColorAt(h,u))}return c}function af(r,e,t){const s=i=>{const n=e.get(i);if(!(n instanceof Me))throw new Error("Missing HLOD mesh "+i);return n};for(const i of r.trees){const n=t.get(i.faces);if(!(n instanceof Uint32Array))throw new Error("Invalid HLOD faces");const a=new ki(_n(s(i.proxy),i.error,i.approximate,i.sources.map(s),n)),o=e.get(i.node);a.name=o.name,a.visible=o.visible,a.layers.mask=o.layers.mask,a.castShadow=o.castShadow,a.receiveShadow=o.receiveShadow,a.position.copy(o.position),a.pivot=o.pivot?.clone()??null,a.scale.copy(o.scale),a.up.copy(o.up),a.rotation.order=o.rotation.order,a.quaternion.copy(o.quaternion),o.usesLocalMatrix&&a.setLocalMatrix(o.matrix),e.set(i.node,a)}}const Ao=[[1,"vertex"],[2,"fragment"],[4,"compute"]];function an(r,e,t=0){function s(a,o,c){const l=r[o];if(l!==void 0&&(!Number.isSafeInteger(l)||l<0||c>l))throw new RangeError(a+" 超出 "+o+"，需要 "+c+"，上限 "+l)}s("绑定组 "+e.map(a=>a.frequency).join("/"),"maxBindGroups",e.length),s("绑定组与顶点流","maxBindGroupsPlusVertexBuffers",e.length+t);const i=new Map;function n(a,o,c){const l=o+c,u=(i.get(l)??0)+1;s(a+" "+o+" 绑定数",c,u),i.set(l,u)}for(const[a,o]of e.entries()){const c=new Set;for(const{binding:l,visibility:u,buffer:h,texture:f,sampler:p}of o.entries){const m=(o.frequencies?.[l]??(o.objectTable===l?"object":o.frequency))+"."+(o.names?.[l]??"bindings["+l+"]")+" @group("+a+") @binding("+l+")";if(c.has(l))throw new Error(m+" 重复绑定");c.add(l),s(m+" 绑定数","maxBindingsPerBindGroup",l+1);const g=h?.type==="storage"||h?.type==="read-only-storage";h&&(h.hasDynamicOffset&&n(m,"pipeline",g?"maxDynamicStorageBuffersPerPipelineLayout":"maxDynamicUniformBuffersPerPipelineLayout"),h.minBindingSize&&s(m,g?"maxStorageBufferBindingSize":"maxUniformBufferBindingSize",h.minBindingSize));for(const[v,y]of Ao)u&v&&(f&&n(m,y,"maxSampledTexturesPerShaderStage"),p&&n(m,y,"maxSamplersPerShaderStage"),h&&(n(m,y,g?"maxStorageBuffersPerShaderStage":"maxUniformBuffersPerShaderStage"),g&&y==="vertex"&&n(m,y,"maxStorageBuffersInVertexStage"),g&&y==="fragment"&&n(m,y,"maxStorageBuffersInFragmentStage")))}}}const Ys=["view","material","object","task"],Po=["2d","2d-array","3d","cube","cube-array"],on=r=>Number.isSafeInteger(r)&&r>=0&&r%4===0;function Lo(r,e){const{name:t,kind:s,visibility:i,dimension:n="2d",dynamic:a=!1,minBindingSize:o=0}=r,c=r.frequency+"."+t,l={binding:e,visibility:i};if(!Number.isInteger(i)||i<1||i>7||s==="read_write"&&i&1)throw new RangeError(c+" 无效 visibility "+i);if(r.dimension!==void 0&&s!=="texture"&&s!=="depth")throw new TypeError(c+" 不支持 dimension");if(s==="uniform"||s==="read"||s==="read_write"){if(typeof a!="boolean"||!on(o))throw new RangeError(c+" 无效 dynamic 或 minBindingSize");const f=s==="uniform",p=r.wgslType??(f?"u32":"array<u32>"),d=typeof p=="string"&&/^array<([A-Za-z][A-Za-z0-9_]*)(?:,\s*[1-9][0-9]*)?>$/.exec(p);if(d&&f)throw new TypeError(c+" uniform 数组请使用已对齐的结构体");const m=d?d[1]:p;if(Ei(m,c+".wgslType"),m==="bool"||m==="array")throw new TypeError(c+" 无效缓冲类型 "+p);const g=Object.freeze({type:f?"uniform":s==="read"?"read-only-storage":"storage",hasDynamicOffset:a,...o?{minBindingSize:o}:{}}),v=f?"uniform":"storage, "+s;return{entry:{...l,buffer:g},declaration:"var<"+v+"> "+t+": "+p+";"}}if(r.dynamic!==void 0||r.minBindingSize!==void 0||r.wgslType!==void 0)throw new TypeError(c+" 不是缓冲区，不能指定 dynamic、minBindingSize 或 wgslType");if(s==="texture"||s==="depth"){if(!Po.includes(n)||s==="depth"&&n==="3d")throw new TypeError(c+" 无效纹理维度 "+n);const f=s==="depth",p=Object.freeze({sampleType:f?"depth":"float",viewDimension:n}),d=n.replace("-","_");return{entry:{...l,texture:p},declaration:"var "+t+": texture_"+(f?"depth_"+d:d+"<f32>")+";"}}if(s!=="sampler"&&s!=="comparison")throw new TypeError(c+" 无效资源 kind "+s);const u=s==="comparison",h=Object.freeze({type:u?"comparison":"filtering"});return{entry:{...l,sampler:h},declaration:"var "+t+": "+(u?"sampler_comparison":"sampler")+";"}}function $o(r,e){const t=e.maxBindingsPerBindGroup??1e3,s=Math.min(e.maxBindGroups??4,e.maxBindGroupsPlusVertexBuffers??1/0);if(![s,t].every(h=>Number.isSafeInteger(h)&&h>=0&&h<=4294967295))throw new RangeError("无效 maxBindGroups 或 maxBindingsPerBindGroup");const i=new Set,n=Ys.filter(h=>r.some(f=>f?.frequency===h)),a=r.map(h=>{if(!h||!Ys.includes(h.frequency))throw new TypeError("无效资源 frequency "+h?.name);if(Ei(h.name,h.name),i.has(h.name))throw new Error("重复资源名 "+h.name);i.add(h.name);const f=h.frequency+"."+h.name;if(!s||h.group!==void 0&&(!Number.isInteger(h.group)||h.group<0||h.group>=s))throw new RangeError(f+" 超出 maxBindGroups，组索引 "+(h.group??0)+"，上限 "+s);if(!t||h.binding!==void 0&&(!Number.isInteger(h.binding)||h.binding<0||h.binding>=t))throw new RangeError(f+" 超出 maxBindingsPerBindGroup，绑定 "+(h.binding??0)+"，上限 "+t);return{d:h,group:h.group,binding:h.binding}}),o=new Map,c=new Map;function l(h,f){const{d:p,binding:d}=h,m=o.get(f)??new Set,g=c.get(f)??0;if(d!==void 0&&m.has(d))throw new Error(p.frequency+"."+p.name+" 重复绑定 @group("+f+") @binding("+d+")");if(g>=t)throw new RangeError(p.name+" 超出 maxBindingsPerBindGroup，上限 "+t);d!==void 0&&m.add(d),o.set(f,m),c.set(f,g+1),h.group=f}for(const h of a)h.group!==void 0&&l(h,h.group);function u(h,f=new Set){const p=n.indexOf(h.d.frequency)%s,d=[];for(let m=0;m<s;m++){const g=(p+m)%s;if(!(f.has(g)||h.binding!==void 0&&o.get(g)?.has(h.binding))){if((c.get(g)??0)<t)return l(h,g),!0;d.push(g)}}for(const m of d)if(!f.has(m)){f.add(m);for(const g of a)if(!(g.group!==m||g.d.group!==void 0||!u(g,f)))return g.binding!==void 0&&o.get(m).delete(g.binding),c.set(m,t-1),l(h,m),!0}return!1}for(const h of[!0,!1])for(const f of a)if(!(f.group!==void 0||f.binding!==void 0!==h)&&!u(f))throw new RangeError(f.d.name+" 无空闲绑定，maxBindGroups "+s+"，maxBindingsPerBindGroup "+t);return a.map(({d:h,group:f,binding:p})=>{if(p===void 0){const d=o.get(f);for(p=0;d.has(p);)p++;d.add(p)}return{d:h,group:f,binding:p}}).sort((h,f)=>h.group-f.group||h.binding-f.binding)}function nt(r,e){if(!Array.isArray(r))throw new TypeError("资源描述需要数组");const t=$o(r,e),s=[],i=Object.create(null),n=[],a=e.maxBufferSize??Number.MAX_SAFE_INTEGER,o=e.maxUniformBufferBindingSize??a,c=e.maxStorageBufferBindingSize??a;let l=0;for(let p=0;l<t.length;p++){const d={},m={},g=[];for(;t[l]?.group===p;){const{d:v,binding:y}=t[l++],{name:x,frequency:b,kind:w,dynamic:z=!1,minBindingSize:S=0}=v,{entry:k,declaration:M}=Lo(v,y),A=z?w==="uniform"?e.minUniformBufferOffsetAlignment:e.minStorageBufferOffsetAlignment:1;if(!A||!Number.isSafeInteger(A)||A<1||A>4294967295||A&A-1)throw new RangeError(x+" 动态偏移对齐无效 "+A);if(S>a)throw new RangeError(x+" 超出 maxBufferSize，上限 "+a);d[y]=x,m[y]=b,i[x]=Object.freeze({group:p,binding:y,frequency:b,kind:w,dynamic:z,alignment:A,minBindingSize:S}),g.push(Object.freeze(k)),n.push("@group("+p+") @binding("+y+") "+M)}s.push(Object.freeze({frequency:m[g[0]?.binding]??"view",entries:Object.freeze(g),names:Object.freeze(d),frequencies:Object.freeze(m)}))}an(e,s);const u=n.join(`
`)+(n.length?`
`:""),h=JSON.stringify([s,u]);function f(p,d){const m=i[p];if(!m?.dynamic)throw new TypeError(p+" 不是动态缓冲绑定");const g=d??m.minBindingSize,v=m.kind==="uniform"?o:c;if(!on(g)||!g||g<m.minBindingSize||g>v||g>a)throw new RangeError(p+" 无效绑定大小 "+g+"，下限 "+m.minBindingSize+"，上限 "+Math.min(v,a));return g}return Object.freeze({groups:Object.freeze(s),slots:Object.freeze(i),wgsl:u,layoutKey:h,dynamicStride(p,d){const m=f(p,d),{alignment:g}=i[p];return Math.ceil(m/g)*g},dynamicOffsets(p,d){if(!Number.isInteger(p)||!s[p])throw new RangeError("无效动态偏移绑定组 "+p);const m=[];for(const{binding:g,buffer:v}of s[p].entries){if(!v?.hasDynamicOffset)continue;const y=s[p].names[g];if(!d||!Object.hasOwn(d,y)||!d[y])throw new Error(y+" 缺少动态偏移");const{baseOffset:x=0,offset:b,bufferSize:w,size:z}=d[y],S=f(y,z),{alignment:k}=i[y];if(![x,b].every(M=>Number.isSafeInteger(M)&&M>=0&&M%k===0)||b>4294967295)throw new RangeError(y+" 动态偏移无效，需要对齐 "+k);if(!Number.isSafeInteger(w)||w>a||x+b+S>w)throw new RangeError(y+" 动态偏移越界，缓冲大小 "+w);m.push(b)}for(const g of Object.keys(d))if(i[g]?.group!==p||!i[g].dynamic)throw new TypeError(g+" 不属于该组的动态绑定");return m}})}const of=new WeakMap,mt=new WeakMap,Hs=new WeakMap;let Oo=1;function Uo(r){let e=Hs.get(r);return e||Hs.set(r,e=Oo++),e}const as=new WeakMap,Nt=new WeakMap;class cf{constructor(e){this.device=e,this.serial=0,this.allocations=new Map,this.live=0,this.pending=0,this.peak=0,this.batch=0,this.categories={},this.count=0,this.peakLive=0,as.set(e,this)}add(e,t,s){this.categories[e]=(this.categories[e]??0)+s,this.live+=s,this.count++,this.peakLive=Math.max(this.live,this.peakLive),this.peak=Math.max(this.live+this.pending,this.peak);const i=++this.serial;this.allocations.set(i,{id:i,category:e,bytes:s}),Nt.set(t,{book:this,id:i,category:e,bytes:s})}remove(e,t,s){this.allocations.delete(e),this.categories[t]-=s,this.live-=s,this.pending+=s,this.count--,this.batch===0&&queueMicrotask(()=>{const i=this.batch;this.batch=0;const n=()=>{this.pending-=i};this.device.queue.onSubmittedWorkDone().then(n,n)}),this.batch+=s}snapshot(e){const t=mt.get(this.device);return t&&(t.resources=Array.from(this.allocations.values(),s=>({...s}))),{liveBytes:this.live,retiringBytes:this.pending,peakBytes:this.peak,peakLiveBytes:this.peakLive,allocations:this.count,byCategory:{...this.categories},overBudgetBytes:Math.max(this.live-e,0)}}}function se(r,e,t){const s=r.createBuffer(t);return as.get(r)?.add(e,s,s.size),s}function To(r){const{format:e,depthOrArrayLayers:t,sampleCount:s,mipLevelCount:i}=r,n=/^(bc[37]|etc2|astc)/.test(e)?4:1,a=n===4||e==="rgba32float"?16:e==="rgba16float"?8:e==="r8unorm"?1:e==="r16float"||e==="rg8unorm"?2:4;let o=0;for(let c=0;c<i;c++){const l=Math.max(1,r.width>>c),u=Math.max(1,r.height>>c);o+=Math.ceil(l/n)*Math.ceil(u/n)*a}return o*t*s}function Do(r,e,t){const s=r.createTexture(t),i=as.get(r);return i&&i.add(e,s,To(s)),s}function Co(...r){return r.flatMap(e=>{const t=e&&Nt.get(e);return t?[t.id]:[]})}function j(r){if(!r)return;const e=Nt.get(r);e&&(Nt.delete(r),e.book.remove(e.id,e.category,e.bytes)),r.destroy()}const gt=128,Ut=new WeakMap;function We(r,e){const t=Ut.get(r);if(!t)return{};if(t.names.length>=gt/2)return t.truncated=!0,{};const s=t.names.length*2;return t.names.push(e),{timestampWrites:{querySet:t.query,beginningOfPassWriteIndex:s,endOfPassWriteIndex:s+1}}}class lf{constructor(e){this.device=e,this.slots=[],this.frame=0,this.disposed=!1,this.latest=Promise.resolve(null),this.skipped=0}get bytes(){return this.slots.length*gt*16}begin(e){if(!this.device.features.has("timestamp-query"))return;let t=this.slots.find(s=>!s.busy);if(!t){if(this.slots.length>=3)return;t={query:this.device.createQuerySet({type:"timestamp",count:gt}),resolve:se(this.device,"profiling",{size:gt*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:se(this.device,"profiling",{size:gt*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),busy:!1,names:[],truncated:!1},this.slots.push(t)}t.names.length=0,t.truncated=!1,Ut.set(e,t)}submit(e,t){const s=Ut.get(e);Ut.delete(e);const i=(s?.names.length??0)*2;if(s&&i&&(e.resolveQuerySet(s.query,0,i,s.resolve,0),e.copyBufferToBuffer(s.resolve,0,s.read,0,i*8)),this.device.queue.submit([e.finish()]),t)return;const n=++this.frame;if(!s||!i){this.skipped++,this.latest=Promise.resolve(null);return}s.busy=!0,this.latest=s.read.mapAsync(GPUMapMode.READ).then(()=>{if(this.disposed)return null;const a=new BigUint64Array(s.read.getMappedRange()),o={};for(const[l,u]of s.names.entries()){const h=Number(a[l*2+1]-a[l*2])/1e6;if(h<0)return null;o[u]=(o[u]??0)+h}const c=Number(a[i-1]-a[0])/1e6;return c<0?null:{frame:n,totalMs:c,passMs:o,truncated:s.truncated}}).catch(()=>null).finally(()=>{!this.disposed&&s.read.mapState==="mapped"&&s.read.unmap(),s.busy=!1})}dispose(){this.disposed=!0;for(const e of this.slots)j(e.read),j(e.resolve),e.query.destroy();this.slots=[]}}const jo=`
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
`;function Zs(r,e,t){const s=[];let i=0,n=0;for(;r>1||e>1;)s.push({width:r,height:e,previous:i,offset:n}),r=Math.ceil(r/2),e=Math.ceil(e/2),i=n,n+=r*e;return{levels:s,dataBytes:Math.max(4,n*4),uniformBytes:Math.max(16,(s.length-1)*t+16)}}class Go{constructor(e){this.device=e,this.raw=new Uint32Array,this.floats=new Float32Array,this.reductions=[],this.uploadedBytes=0,this.builtLevels=0}get bytes(){return(this.pyramid?.size??0)+(this.constants?.size??0)+(this.input?.size??0)+(this.output?.size??0)}capacity(e){const t=Math.max(e,1),s=(this.output?.size??0)/20;return s>=t&&s<=2*t?s:t}supported(e,t,s,i=1/0){const n=this.device.limits;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<=0||t<=0||Math.max(e,t)>n.maxTextureDimension2D||!Number.isSafeInteger(s)||s<0||n.maxStorageBuffersPerShaderStage<3||n.maxComputeWorkgroupSizeX<64||n.maxComputeWorkgroupSizeY<8||n.maxComputeInvocationsPerWorkgroup<64||Math.max(Math.ceil(s/64),Math.ceil(e/16),Math.ceil(t/16))>n.maxComputeWorkgroupsPerDimension)return!1;const a=this.capacity(s),o=Math.min(n.maxStorageBufferBindingSize,n.maxBufferSize);if(16+32*a>o)return!1;let c=this.bytes;if(this.output?.size!==20*a&&(c+=16+52*a),this.depth?.width!==e||this.depth.height!==t){const{dataBytes:l,uniformBytes:u}=Zs(e,t,n.minUniformBufferOffsetAlignment);if(l>o||u>n.maxBufferSize)return!1;c+=l+u}return c<=i}prepare(e,t){const s=this.device,{width:i,height:n}=e;if(!this.build){const m=s.createShaderModule({label:"Hi-Z",code:jo});this.build=s.createComputePipeline({label:"Hi-Z build",layout:"auto",compute:{module:m,entryPoint:"build"}}),this.test=s.createComputePipeline({label:"Hi-Z test",layout:"auto",compute:{module:m,entryPoint:"test"}})}const a=this.capacity(t),o=this.depth?.width!==i||this.depth.height!==n,c=this.output?.size!==20*a;if(this.depth===e&&!c)return;const l=s.limits.minUniformBufferOffsetAlignment,{levels:u,dataBytes:h,uniformBytes:f}=Zs(i,n,l);if(o){j(this.pyramid),j(this.constants),this.pyramid=se(s,"compute",{label:"Hi-Z pyramid",size:h,usage:GPUBufferUsage.STORAGE}),this.constants=se(s,"compute",{label:"Hi-Z levels",size:f,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const m=new Uint32Array(this.constants.getMappedRange());u.forEach((g,v)=>m.set([g.width,g.height,g.previous,g.offset],v*l/4)),this.constants.unmap(),this.uploadedBytes+=u.length*16}c&&(j(this.input),j(this.output),this.raw=new Uint32Array(4+8*a),this.floats=new Float32Array(this.raw.buffer),this.input=se(s,"compute",{label:"Hi-Z input",size:this.raw.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.output=se(s,"compute",{label:"Hi-Z indirect",size:20*a,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC})),this.depth=e;const p=[{binding:0,resource:e.createView({mipLevelCount:1})},{binding:1,resource:{buffer:this.pyramid}},{binding:2,resource:{buffer:this.input}}],d=this.build.getBindGroupLayout(0);this.reductions=u.map((m,g)=>({x:Math.ceil(m.width/16),y:Math.ceil(m.height/16),group:s.createBindGroup({layout:d,entries:[...p,{binding:3,resource:{buffer:this.constants,offset:g*l,size:16}}]})})),this.tests=s.createBindGroup({layout:this.test.getBindGroupLayout(0),entries:[...p,{binding:4,resource:{buffer:this.output}}]})}encode(e,t,s,i=!1,n=1e-5){const{width:a,height:o}=t;if(t.format!=="depth32float"||t.sampleCount!==1||t.dimension!=="2d"||t.depthOrArrayLayers!==1||!(t.usage&GPUTextureUsage.TEXTURE_BINDING)||!this.supported(a,o,s.length))throw new RangeError("Unsupported Hi-Z input");if(this.uploadedBytes=0,this.builtLevels=0,this.prepare(t,s.length),!s.length)return this.output;const{raw:c,floats:l}=this;c[0]=Number(i),c[1]=s.length,l[2]=Number.isFinite(n)&&n>=0?Math.min(1,n):1,l[2]<n&&l[2]<1&&c[2]++;let u=0;for(let p=0;p<s.length;p++){const{rect:d,first:m,count:g}=s[p],v=4+8*p;if(m!==m>>>0||g!==g>>>0)throw new RangeError("Invalid Hi-Z draw range");d&&Number.isInteger(d.left)&&Number.isInteger(d.top)&&Number.isInteger(d.right)&&Number.isInteger(d.bottom)&&d.left>=0&&d.top>=0&&d.right<=a&&d.bottom<=o&&d.left<d.right&&d.top<d.bottom&&d.nearest>=0&&d.nearest<=1?(u=Math.max(u,d.right-d.left,d.bottom-d.top),c[v]=d.left,c[v+1]=d.top,c[v+2]=d.right,c[v+3]=d.bottom,l[v+4]=d.nearest,i&&l[v+4]<d.nearest&&c[v+4]++,!i&&l[v+4]>d.nearest&&c[v+4]--):c.fill(0,v,v+5),c[v+5]=g,c[v+6]=m}const h=16+32*s.length;for(this.device.queue.writeBuffer(this.input,0,c.buffer,0,h),this.uploadedBytes+=h;u>2*2**this.builtLevels;)this.builtLevels++;if(this.builtLevels){const p=e.beginComputePass({label:"Hi-Z build",...We(e,"hizBuild")});p.setPipeline(this.build);for(let d=0;d<this.builtLevels;d++){const{group:m,x:g,y:v}=this.reductions[d];p.setBindGroup(0,m),p.dispatchWorkgroups(g,v)}p.end()}const f=e.beginComputePass({label:"Hi-Z test",...We(e,"hizTest")});return f.setPipeline(this.test),f.setBindGroup(0,this.tests),f.dispatchWorkgroups(Math.ceil(s.length/64)),f.end(),this.output}dispose(){j(this.pyramid),j(this.constants),j(this.input),j(this.output),this.input=this.output=this.constants=this.pyramid=void 0,this.depth=this.tests=this.build=this.test=void 0,this.reductions=[],this.raw=new Uint32Array,this.floats=new Float32Array,this.uploadedBytes=0,this.builtLevels=0}}class No{constructor(e,t,{capacity:s=e.count,readback:i=!1,enabled:n=!0},a=!1,o=!1,c){if(this.mesh=e,this.occluder=a,this.requestInstances=o,this.cellAsset=c,this.length=0,this.first=0,this.commandOffset=null,this.idOffset=null,this.ordered=!1,this.hiZ=!1,this.perInstance=!1,this.occluded=null,!Number.isSafeInteger(s)||s<0||s>4294967295)throw new RangeError("可见表容量须为非负 32 位整数");this.enabled=n,this.readBytes=i?32+4*Math.min(e.count,s):0,this.report={indirect:!1,reason:n?"empty":"disabled",sourceId:e.id,version:e.instanceVersion,deviceGeneration:t,candidates:0,capacity:s,bytes:0,visible:null,drawn:null,overflow:null,ids:null,commands:null}}record(e,t,s,i,n,a,o,c=0,l=0){this.commandOffset=c,this.idOffset=l,Object.assign(this.report,{indirect:!0,reason:null,bytes:o+this.readBytes}),this.readBytes&&(this.length=a,this.first=n,this.read=se(e,"readback",{size:this.readBytes,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),t.copyBufferToBuffer(s,c,this.read,0,32),this.readBytes>32&&t.copyBufferToBuffer(i,l,this.read,32,this.readBytes-32))}async result(){const e=this.report;if(!this.read)return e;await this.read.mapAsync(GPUMapMode.READ);const t=new Uint32Array(this.read.getMappedRange()),[s,i,n,a,o,c,l,u]=t;if(s!==this.length||n!==this.first||a||o||!this.perInstance&&u||c+u>e.candidates||l!==+(c>e.capacity)||i!==(l?e.candidates:c))throw Error("无效的间接绘制命令");const h=Array.from(t.subarray(8,8+Math.min(c,e.capacity)));if(this.ordered&&new Set(h).size!==h.length)throw Error("重复的透明源槽");for(let f=0;f<h.length;f++)if(h[f]>=e.candidates||!this.ordered&&f&&h[f]<=h[f-1])throw Error("可见表源槽越界或乱序");return this.perInstance&&(this.occluded=u),Object.assign(e,{drawn:i,visible:c,overflow:!!l,ids:h,commands:Array.from(t.subarray(0,8))}),this.read.unmap(),e}dispose(){j(this.read)}}const cn=we({base:"vec4f",emission:"vec4f",factors:"vec4f"},"storage","BuiltinSurface"),Fo=cn.fields.map(r=>r.name+": "+r.wgslType+",").join(" "),Xs=48,xr=new WeakMap;function ln(r){let e=xr.get(r);return e||(e={},xr.set(r,e),r.onDispose(()=>{xr.delete(r)})),e}const Vo=we({tint:"vec4f"},"storage","BasicTint");class Wo{constructor(){this.records=new WeakMap}write(e,t,s,i){const{r:n,g:a,b:o}=e.color,c=Number(e.vertexColors),l=ln(e),u=this.records.get(e),h=u?.values;if(h&&u.token===l&&h[0]===Math.fround(n)&&h[1]===Math.fround(a)&&h[2]===Math.fround(o)&&h[3]===c){t.set(h,s),i.builtinMaterialReuses++;return}const f=new Float32Array(Vo.write({tint:[n,a,o,c]}).buffer);t.set(f,s),this.records.set(e,{token:l,values:f}),i.builtinMaterialPacks++}}class ff{constructor(){this.records=new WeakMap}write(e,t,s,i){const{r:n,g:a,b:o}=e.color,c=t?.emissiveIntensity??0,l=t?t.emissive.r*c:0,u=t?t.emissive.g*c:0,h=t?t.emissive.b*c:0,f=t?.roughness??1,p=t?.metalness??0,d=t?.aoMapIntensity??1,m=ln(e),g=this.records.get(e),v=g?.values;if(v&&g.token===m&&v[0]===Math.fround(n)&&v[1]===Math.fround(a)&&v[2]===Math.fround(o)&&v[3]===Math.fround(e.opacity)&&v[4]===Math.fround(l)&&v[5]===Math.fround(u)&&v[6]===Math.fround(h)&&v[8]===Math.fround(f)&&v[9]===Math.fround(p)&&v[10]===Math.fround(e.alphaTest)&&v[11]===Math.fround(d)){s.set(v,Xs),i.builtinMaterialReuses++;return}const y=cn.write({base:[n,a,o,e.opacity],emission:[l,u,h,0],factors:[f,p,e.alphaTest,d]}),x=new Float32Array(y.buffer);s.set(x,Xs),this.records.set(e,{token:m,values:x}),i.builtinMaterialPacks++}}const os=we({mvp:"mat4x4f",tint:"vec4f"},"uniform","ObjectData"),qo=os.size,uf=os.fields[1].offset/4;function hf(r){return nt([{name:"params",kind:"uniform",frequency:"object",visibility:1,group:0,binding:0,dynamic:!0,minBindingSize:qo,wgslType:"ObjectData"}],r)}const rr=64,Ks=`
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
`,df=r=>`
${os.wgsl}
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
`;function _o(r){if(r instanceof Ht)return"lambert";if(r instanceof qe)return"phong";if(r instanceof _e)return"toon";if(r instanceof Ye)return"matcap"}function pf(r,e){r instanceof qe&&e.set([r.shininess,r.specular.r,r.specular.g,r.specular.b],80),r instanceof _e&&(e[80]=r.bands),r instanceof Ye&&(e[80]=+!!r.matcap)}function Yo(r){if(!r)return"";const e="let view = unit(select(u.eye.xyz-input.world,u.viewDir.xyz,u.eye.w>0.));";return r==="matcap"?`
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
  rgb=light.direct+light.indirect;`}const Ho=`
@group(0) @binding(0) var<storage, read> edits: array<vec2u>;
@group(0) @binding(1) var<storage, read_write> destination: array<u32>;
@compute @workgroup_size(64)
fn scatter(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&edits)) {
    let edit = edits[id.x];
    destination[edit.x] = edit.y;
  }
}`,Zo=`
@group(0) @binding(0) var<storage, read> positions: array<u32>;
@group(0) @binding(1) var<storage, read_write> records: array<u32>;
@compute @workgroup_size(64)
fn updatePositions(@builtin(global_invocation_id) id: vec3u) {
  let src=id.x*3u;
  if (src>=arrayLength(&positions)) { return; }
  let base=id.x*16u;
  records[base+3u]=positions[src];
  records[base+7u]=positions[src+1u];
  records[base+11u]=positions[src+2u];
}`,Xo=`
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
}`,Ko=`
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
}`;class Jo{constructor(){this.buffers=[],this.scratch=new Uint32Array(0),this.limit=0,this.passes=[]}get count(){return+!!this.pipeline+ +!!this.translation+ +!!this.rotation+ +!!this.positions}get bytes(){return(this.buffers[0]?.size??0)+(this.buffers[1]?.size??0)}begin(e){this.passes.length=0,this.limit=Math.min(1024*1024,Math.floor(e/2)),this.buffers.some(t=>t&&t.size>this.limit)&&this.release()}encode(e,t,s,i,n,a,o,c=!1){const l=a===16&&(s.usage&GPUBufferUsage.VERTEX)===0?1:0,u=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize,e.limits.maxComputeWorkgroupsPerDimension*64*8);if(!c&&o.length<256||u<1024||s.size>e.limits.maxStorageBufferBindingSize)return;let h=0;for(let v=0;v<o.length;v+=2)h+=o[v+1]-o[v];if(!c&&h*a*4>i.length||h*8>u)return;const f=Math.min(Math.floor(u/8),h*a/4);this.scratch.length<2*f&&(this.scratch=new Uint32Array(2*f));const p=this.scratch;let d=0;for(let v=0;v<o.length;v+=2)for(let y=o[v];y<o[v+1];y++){const x=y*a+(c?12:0),b=x+(c?3:a);for(let w=x;w<b;w++)if(i[w]!==n[w]){if(d>=2*f)return;p[d++]=w,p[d++]=i[w]}}if(!d)return c?{bytes:0,writes:0}:void 0;const m=this.pipeline??=e.createComputePipeline({label:"Forward sparse updates",layout:"auto",compute:{module:e.createShaderModule({code:Ho}),entryPoint:"scatter"}}),g=this.dispatch(e,t,s,l,u,m,d,d/2);for(let v=0;v<d;v+=2)n[p[v]]=p[v+1];return g}moveInstances(e,t,s,i,n){const a=i.length/16,o=a*3,c=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize);if(a<16384||o*4>c||s.size>e.limits.maxStorageBufferBindingSize||a>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<o&&(this.scratch=new Uint32Array(o));const l=this.scratch;for(let f=0,p=0;f<i.length;f+=16){if(i[f+3]===n[f+3]&&i[f+7]===n[f+7]&&i[f+11]===n[f+11]||i[f]!==n[f]||i[f+1]!==n[f+1]||i[f+2]!==n[f+2]||i[f+4]!==n[f+4]||i[f+5]!==n[f+5]||i[f+6]!==n[f+6]||i[f+8]!==n[f+8]||i[f+9]!==n[f+9]||i[f+10]!==n[f+10]||i[f+12]!==n[f+12]||i[f+13]!==n[f+13]||i[f+14]!==n[f+14]||i[f+15]!==n[f+15])return;l[p++]=i[f+3],l[p++]=i[f+7],l[p++]=i[f+11]}const u=this.positions??=e.createComputePipeline({label:"Basic instance positions",layout:"auto",compute:{module:e.createShaderModule({code:Zo}),entryPoint:"updatePositions"}}),h=this.dispatch(e,t,s,0,c,u,o,a);return n.set(i),h}translate(e,t,s,i,n,a){const o=i.length/16-1,c=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize),l=17+a.length*(o+1);if(o<1024||l*4>c||s.size>e.limits.maxStorageBufferBindingSize||o>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<l&&(this.scratch=new Uint32Array(l));const u=this.scratch;u.set(i.subarray(0,16)),u[16]=a.length,u.set(a,17);let h=17+a.length,f=!1;for(let m=28;m<i.length;m+=16)for(let g=0;g<a.length;g++){const v=m+a[g];f||=i[v]!==n[v],u[h++]=i[v]}if(!f)return;const p=this.translation??=e.createComputePipeline({label:"Forward view translation",layout:"auto",compute:{module:e.createShaderModule({code:Xo}),entryPoint:"translate"}}),d=this.dispatch(e,t,s,1,c,p,l,o);return n.set(i),d}rotate(e,t,s,i,n,a){const o=i.length/16-1,c=a.length,l=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize),u=18+c*(o+1),h=1+3*c,f=Math.min(u+16*h,Math.floor(l/4));if(!c||c>3||o<1024||u+h>f||s.size>e.limits.maxStorageBufferBindingSize||o>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<f&&(this.scratch=new Uint32Array(f));const p=this.scratch;p.set(i.subarray(0,16)),p[16]=c,p[17]=o,p.set(a,18);let d=18+c,m=u,g=-1,v=!1;for(let b=0;b<o;b++){const w=16+b*16;let z=g>=0;for(let S=0;S<c;S++){const k=w+a[S],M=g+1+3*S;z&&=i[k]===p[M]&&i[k+4]===p[M+1]&&i[k+8]===p[M+2],v||=i[k]!==n[k]||i[k+4]!==n[k+4]||i[k+8]!==n[k+8]||i[k+12]!==n[k+12],p[d++]=i[k+12]}if(!z){if(m+h>f)return;g>=0&&(p[g]=b),g=m++;for(const S of a){const k=w+S;p[m++]=i[k],p[m++]=i[k+4],p[m++]=i[k+8]}}}if(!v)return;p[g]=o;const y=this.rotation??=e.createComputePipeline({label:"Forward view rotation",layout:"auto",compute:{module:e.createShaderModule({code:Ko}),entryPoint:"rotateView"}}),x=this.dispatch(e,t,s,1,l,y,m,o);return n.set(i),x}dispatch(e,t,s,i,n,a,o,c){const l=o*4;let u=this.buffers[i];const h=i?"viewPatches":"objectPatches";if(!u||u.size<l){const d=Math.min(Math.floor(n/4)*4,2**Math.ceil(Math.log2(l))),m=se(e,"objects",{label:h,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});j(u),this.buffers[i]=u=m}e.queue.writeBuffer(u,0,this.scratch,0,o);const f=e.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:u,size:l}},{binding:1,resource:{buffer:s}}]}),p=t.beginComputePass({...We(t,h),label:h});return p.setPipeline(a),p.setBindGroup(0,f),p.dispatchWorkgroups(Math.ceil(c/64)),p.end(),this.passes.push(h),{bytes:l,writes:1}}clearProgram(){this.pipeline=void 0,this.translation=void 0,this.rotation=void 0,this.positions=void 0}release(){for(const e of this.buffers)j(e);this.buffers.length=0,this.scratch=new Uint32Array(0)}}function zr(r,e,t,s){const i=r[t].material,n=r[s].material,a=e[t],o=e[s];return a&&o&&!o.separate&&i.transparent===n.transparent&&!r[s].mesh.hasDeformation&&o.length>=3&&a.specularAA===o.specularAA&&a.mirror===o.mirror&&a.pose===o.pose&&a.mod.key===o.mod.key&&i.side===n.side&&i.depthTest===n.depthTest&&i.depthWrite===n.depthWrite&&i.colorWrite===n.colorWrite&&(a.textures===o.textures||a.entries.every((c,l)=>c.resource===o.entries[l].resource))}function Qo(r,e){for(let t=12;t<=14;t++)if(Math.floor(r.matrixWorld.elements[t]/32)!==Math.floor(e.matrixWorld.elements[t]/32))return!1;return!0}function Js(r){return r.data.position.count*76+r.length*4<=64*1024}class gf{constructor(e){this.device=e,this.chunks=new Map,this.slots=new Uint32Array(0),this.orderedCount=0,this.validSlots=0,this.active=new Set,this.bytes=0,this.rebuilt=0,this.fallback=0,this.uploaded=0}begin(){this.active.clear(),this.orderedCount=0,this.rebuilt=this.fallback=this.uploaded=0}plan(e,t,s,i,n,a=0,o=0){const c=[],l=o>1&&(i==="instance"||i==="auto")&&this.device.limits.maxBindGroupsPlusVertexBuffers>=7&&o*4<=this.device.limits.maxBufferSize;for(let u=0;u<s.length;){const h=s[u],f=e[h],p=t[h];if(!p){u++;continue}let d=1,m,g;if(f.billboard&&p.length>=3)for(;u+d<s.length;){const v=s[u+d],y=e[v],x=t[v];if(v!==h+d||!x||!y.billboard||y.mesh!==f.mesh&&(y.material!==f.material||y.geometry!==f.geometry||x.start!==p.start||x.length!==p.length||x.slot!==p.slot+d||!zr(e,t,h,v)))break;d++}else if(l&&f.material.transparent&&!f.material.depthWrite&&p.mod.splitView&&p.mod.solidAlpha&&p.length>=3&&!f.mesh.hasDeformation&&!p.separate){for(;u+d<s.length;){const v=s[u+d],y=t[v];if(v!==h+d||y?.data!==p.data||y.surface!==p.surface||y.start!==p.start||y.length!==p.length||!zr(e,t,h,v))break;d++}if(d>1&&(g=this.orderedRun(h,d,t,o,a),!g)){this.fallback++;for(let v=0;v<d;v++)c.push({first:h+v,count:1});u+=d;continue}}else if(i!=="none"&&!p.separate&&p.length>=3&&!f.material.transparent&&!f.mesh.hasDeformation&&!(f.material instanceof qr)){const v=i==="instance"||i==="auto"&&t[h+1]?.data===p.data,y=i==="auto"&&!v,x=v?1/0:y&&!Js(p)?1:128;for(;u+d<s.length&&d<x;){const b=s[u+d];if(b!==h+d)break;if(v&&t[b]===p&&e[b].material===f.material){d++;continue}if(!zr(e,t,h,b)||y&&(!Js(t[b])||s[u+d+1]===b+1&&t[b+1]?.data===t[b].data)||(v?t[b].data!==p.data:!Qo(f,e[b])))break;d++}if(!v&&d>1&&n&&(m=this.merge(h,t.slice(h,h+d),n,a),!m)){this.fallback++;for(let b=0;b<d;b++)c.push({first:h+b,count:1});u+=d;continue}}c.push({first:h,count:d,merged:m,ordered:g}),u+=d}return c}orderedRun(e,t,s,i,n){const a=i*4;if(this.order&&this.order.size!==a&&this.releaseOrder(),!this.order){if(this.bytes+a>n)return;this.order=se(this.device,"batches",{size:a,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.bytes+=a,this.slots=new Uint32Array(i),this.rebuilt++}if(this.bytes>n)return;const o=this.orderedCount*4;for(let c=e;c<e+t;c++){const l=this.orderedCount++,u=s[c].slot;this.slots[l]!==u&&(this.validSlots=Math.min(this.validSlots,l),this.slots[l]=u)}return{buffer:this.order,offset:o}}releaseOrder(){this.order&&(this.bytes-=this.order.size,j(this.order),this.order=void 0,this.validSlots=0,this.slots=new Uint32Array(0))}release(e){const t=this.chunks.get(e);t&&(this.chunks.delete(e),this.bytes-=t.buffer.size,j(t.buffer))}merge(e,t,s,i){const n=this.chunks.get(e);if(n?.submitted&&this.bytes<=i&&n.members.length===t.length&&t.every((v,y)=>{const x=n.members[y];return v.data.vertices===x.vertices&&v.surface===x.surface&&v.start===x.start&&v.length===x.length}))return this.active.add(e),n;this.release(e);const a=t.reduce((v,y)=>v+y.data.position.count,0),o=t.reduce((v,y)=>v+y.length,0),c=a*24,l=c+a*48,u=l+a*4,h=u+o*4;if(h>this.device.limits.maxBufferSize||h+this.bytes>i)return;const f=se(this.device,"batches",{size:h,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),p=new Uint32Array(a+o);let d=0,m=a;for(const[v,y]of t.entries()){const{data:x,start:b,length:w,surface:z}=y,S=x.position.count;s.copyBufferToBuffer(x.vertices,0,f,d*24,S*24),s.copyBufferToBuffer(z,0,f,c+d*48,S*48),p.fill(v,d,d+S);for(let k=b;k<b+w;k++)p[m++]=d+(x.index?.array[k]??k);d+=S}this.device.queue.writeBuffer(f,l,p),this.uploaded+=p.byteLength;const g={buffer:f,surfaceOffset:c,slotOffset:l,indexOffset:u,indices:o,submitted:!1,members:t.map(({data:v,surface:y,start:x,length:b})=>({vertices:v.vertices,surface:y,start:x,length:b}))};return this.chunks.set(e,g),this.active.add(e),this.rebuilt++,this.bytes+=h,g}commit(){for(const e of this.chunks.values())e.submitted=!0}finish(){for(const e of this.chunks.keys())this.active.has(e)||this.release(e);if(this.orderedCount||this.releaseOrder(),this.order&&this.orderedCount>this.validSlots){const e=this.validSlots,t=this.orderedCount-e;this.device.queue.writeBuffer(this.order,e*4,this.slots,e,t),this.uploaded+=t*4,this.validSlots=this.orderedCount}}dispose(){this.releaseOrder();for(const e of this.chunks.keys())this.release(e)}}function Sr(r,e,t,s,i,n,a,o,c,l,u="auto"){const h=i*n;if(!Number.isInteger(i)||i<1||!Number.isInteger(n)||n<0||!Number.isInteger(a)||a<0||h>t.length||h>s.length||h*4>e.size)throw new RangeError("Invalid object upload range");const f=new Uint32Array(t.buffer,t.byteOffset,h);let p=0,d=0;const m=(w,z)=>{const S=w*i*4,k=(z-w)*i*4;r.writeBuffer(e,S,t.buffer,t.byteOffset+S,k),c?.push({offset:S,size:k}),s.set(f.subarray(w*i,z*i),w*i),p+=k,d++};if(o){let w=!0;for(let z=0;z<o.length;z++){const S=o[z];if(!Number.isInteger(S)||S<0||S>=n)throw new RangeError("Invalid object slot");z&&S<=o[z-1]&&(w=!1)}w||(o=Array.from(new Set(o)).sort((z,S)=>z-S))}if(!a&&n)return m(0,n),{bytes:p,writes:d};const g=i===16&&u==="auto"?1:0,v=(w,z)=>{if(o){for(let S=w*i;S<z*i;S++)if(f[S]!==s[S])return!1}return!0},y=[],x=Math.min(a,n),b=o?.length??x;for(let w=0;w<b;w++){const z=o?o[w]:w;if(z>=x)break;const S=(z+1)*i;for(let k=z*i;k<S;k++){if(f[k]===s[k])continue;const M=y[y.length-1];y.length&&z<=M+g&&v(M,z)?y[y.length-1]=z+1:y.push(z,z+1);break}}if(x<n){const w=y[y.length-1];y.length&&x<=w+g&&v(w,x)?y[y.length-1]=n:y.push(x,n)}if(u==="auto"&&l&&a===n&&!c&&y.length>=256){const w=l.patches.encode(l.device,l.encoder,e,f,s,i,y);if(w)return w}if(u==="full"&&y.length>0||u==="auto"&&i===16&&y.length>128){let w=n;for(let S=0;S<y.length;S+=2)w-=y[S+1]-y[S];if(u==="full"||w*i*4<=(y.length/2-1)*1024){let S=0,k=!0;for(let M=0;M<y.length&&k;M+=2)k=v(S,y[M]),S=y[M+1];if(k&&v(S,n))return m(0,n),{bytes:p,writes:d}}let z=2;for(let S=2;S<y.length;S+=2){const k=y[S],M=y[z-1];(k-M)*i*4<=1024&&v(M,k)?y[z-1]=y[S+1]:(y[z++]=k,y[z++]=y[S+1])}y.length=z}for(let w=0;w<y.length;w+=2)m(y[w],y[w+1]);return{bytes:p,writes:d}}const fn=`
struct ClusterTable {
  grid: vec4u,     // x tiles, y tiles, slices, tile width in pixels
  counts: vec4u,   // lights, local capacity, cell header base, index base
  slicing: vec4f,  // near, far, orthographic, padding
  pixel: vec4f,    // pixel to camera slope (perspective) or position (ortho)
  eye: vec4f,
  axisX: vec4f, axisY: vec4f, axisZ: vec4f,
  entries: array<u32>,
}
`,mf=`
${fn}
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
`,ec=`
${fn}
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
`;function Qs(r,e,t,s,i,n,a,o){const c=r.createBindGroup({layout:t.getBindGroupLayout(0),entries:s.map((u,h)=>({binding:h,resource:{buffer:u,...o?.[h]}}))}),l=e.beginComputePass({label:n,...We(e,a)});l.setPipeline(t),l.setBindGroup(0,c),l.dispatchWorkgroups(...i),l.end()}const ei=`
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
  return textureSampleCompareLevel(shadowAtlas,compareDepth,center/vec2f(textureDimensions(shadowAtlas)),i32(layer),v.z-s.split.z);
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
    return lamp.energy.rgb * (fogData.params.w * max(weight,0.) / (4.*PI));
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

`;function un(r){return`
${r?ei:ei.replace("rows: array<vec4f>","rows: array<vec4f,1>")}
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
`}const hn=un(!0),tc=un(!1);function vf(r,e){return e?r:r.replace(hn,tc)}function ti(r,e=!1){const t=e?["vec2f(0)"]:[],s=(r-t.length)/2;for(let i=0;i<s;i++){const n=(i+.5)*Math.PI*(Math.sqrt(5)-1),a=(i+.5)/s,o=e?a:Math.sqrt(a),c="vec2f("+(o*Math.cos(n)).toFixed(7)+","+(o*Math.sin(n)).toFixed(7)+")";t.push(c,"-"+c)}return t}const ri=Yn.flatMap(r=>[...ti(r.blockerSamples,!0),...ti(r.filterSamples)]),rc=`
const pcssDisk = array<vec2f,${ri.length}>(${ri.join(",")});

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
    let depth = textureLoad(shadowAtlas,vec2i(texel),i32(layer),0);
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
    let depth = textureLoad(shadowAtlas,vec2i(texel),i32(layer),0);
    shadowTaps.y += 1.;
    let reference = z + dot(texel + 0.5 - uv,slope) - s.split.z;
    visible += select(0.,1.,depth >= reference || depth == 1.);
  }
  return visible / f32(filterCount);
}
`,sc=`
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
    let z = textureLoad(shadowAtlas,pixel,index,0);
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
          let depth = textureLoad(shadowAtlas,neighbor,index,0);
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
`,si=`
// Per-fragment counters include both cascades in the blend interval.
var<private> shadowTaps: vec3f;
var<private> shadowRadius: f32;
`,ic=`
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
`,nc=`${Array.from({length:9},(r,e)=>`let center${e} = vec2f(c${e%3}.x,c${Math.floor(e/3)}.y);
  let ref${e} = v.z - s.split.z + dot(center${e}-uv,slope);
  let t${e} = textureSampleCompareLevel(shadowAtlas,compareDepth,center${e}/vec2f(textureDimensions(shadowAtlas)),i32(layer),ref${e});`).join(`
  `)}
  let rowsPCF = vec3f(t1,t4,t7) + mix(vec3f(t0,t3,t6),vec3f(t2,t5,t8),phase.x);`;function ac(r){return`
  let lo = vec2f(0.5);
  let hi = vec2f(s.sizes.x-0.5);
  let base = floor(uv);
  let phase = uv-base;
  let c0 = clamp(base-0.5,lo,hi);
  let c1 = clamp(base+0.5,lo,hi);
  let c2 = clamp(base+1.5,lo,hi);
  ${r?ic:nc}
  shadowTaps.y += 9.;
  return (rowsPCF.y + mix(rowsPCF.x,rowsPCF.z,phase.y))*0.25;
`}const ii=`
  let center = clamp(floor(uv)+0.5,vec2f(0.5),vec2f(s.sizes.x-0.5));
  let reference = v.z - s.split.z + dot(center-uv,slope);
  shadowTaps.y += 1.;
  return textureSampleCompareLevel(shadowAtlas,compareDepth,center/vec2f(textureDimensions(shadowAtlas)),i32(layer),reference);
`;function dn(r,e="full"){if(e==="environment"||e==="sun"||e==="points")return si;const t=e==="full",s=e==="pcfSingle"||e==="hardSingle",i=e==="hard"||e==="hardSingle";return`
${oc(r)}
${s?"@group("+r+") @binding(3) var<uniform> sunShadow: Shadow;":""}
${e==="pcfSingle"?"@group("+r+") @binding(4) var nearestDepth: sampler;":""}
${si}
${t?sc+rc:""}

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
  ${t?`if (s.sizes.z == 0.) { ${ii} }`:""}
  ${i?ii:ac(s)}
}

${t?`${cc}
// Invert the perspective x/y rows to obtain a ray with unit axial depth.
fn localRay(m: mat4x4f, uv: vec2f, size: f32) -> vec3f {
  let rows = transpose(m);
  let xy = (uv / size - 0.5) * vec2f(2,-2);
  let x = rows[0].xyz;
  let y = rows[1].xyz;
  return rows[3].xyz + x*(xy.x/dot(x,x)) + y*(xy.y/dot(y,y));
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
        let point = m * vec4f(origin + ray*(plane/denom),1);
        reference = point.z/point.w;
      }
      total += textureSampleCompareLevel(shadowAtlas,compareDepth,center/vec2f(textureDimensions(shadowAtlas)),i32(layer),reference-s.split.z);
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
  return vec2f(localShadow(first,face,cube,lamp.origin.xyz,p,n),f32(face));`:"return vec2f(1,0);"}`}
}
`}function oc(r){return`struct Shadow {
  matrix: mat4x4f, split: vec4f, sizes: vec4f, pcss: vec4f,
  clipToRelative: mat4x4f, taps: vec4f, padding: array<vec4f,4>
}
@group(${r}) @binding(0) var shadowAtlas: texture_depth_2d_array;
@group(${r}) @binding(1) var compareDepth: sampler_comparison;
@group(${r}) @binding(2) var<storage,read> shadows: array<Shadow>;
`}const cc=`fn cubeFace(d: vec3f) -> u32 {
  let a = abs(d);
  let axis = select(select(2u,1u,a.y>=a.z),0u,a.x>=max(a.y,a.z));
  return 2u*axis + select(0u,1u,d[axis]<0.);
}

`,lc=`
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

// Four-point Gauss-Legendre rule on each axis of the local [-1,1] square.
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
`,fc=`
@group(0) @binding(13) var<storage,read> probeGrid: array<vec4f>;

// The fourth lane distinguishes a valid black probe from a missing sample.
fn probeDiffuse(world: vec3f, n: vec3f) -> vec4f {
  let lower = probeGrid[0];
  if (lower.w == 0.) { return vec4f(0); }
  let upper = probeGrid[1].xyz;
  if (any(world < lower.xyz) || any(world > upper)) { return vec4f(0); }
  let size = vec3u(probeGrid[2].xyz);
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
    let weight = weights.x * weights.y * weights.z;
    if (weight == 0.) { continue; }
    let q = min(low + select(vec3u(0), vec3u(1), high), last);
    let i = 3u + 7u * (q.x + size.x * (q.y + size.y * q.z));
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
`,uc=`
fn reflectionBase() -> u32 {
  if (probeGrid[0].w == 0.) { return u32(probeGrid[0].x); }
  return u32(probeGrid[1].w);
}

// The environment prefilter stores wrapped longitude, clamped latitude.
// Each level quarters the number of pixels. The first offset is zero.
fn reflectionMip(start: u32, uv: vec2f, level: u32) -> vec3f {
  let w = 128u >> level;
  let h = w/2u;
  let base = start + (8192u-w*h)*4u/3u;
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

fn reflectionMap(start: u32, direction: vec3f, roughness: f32) -> vec3f {
  let d = unit(direction);
  var uCoord = 0.5;
  if (dot(d.xz,d.xz)>1e-14) { uCoord += atan2(d.z,d.x)/(2.*PI); }
  let uv = vec2f(uCoord,acos(clamp(d.y,-1.,1.))/PI);
  let lod = saturate(roughness)*4.;
  let lo = u32(lod);
  return mix(reflectionMip(start,uv,lo),reflectionMip(start,uv,min(lo+1u,4u)),fract(lod));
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
      sum += reflectionMap(u32(info.x),d,roughness)*(upper.w*w);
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
`,hc=[[.3120422,-.5834921,.265632,1.6387884,-2.5950996],[-.5200328,.4485613,-.4049691,-1.0618558,3.8726981],[.099862,-.2632028,.6681204,1.6595008,-.613442],[.1117403,.1921598,.3986485,-.1288532,-3.436179],[158e-6,.235172,.0351309,-2.0530737,-2.1155505]],dc=hc.map(([r,e,t,s,i],n)=>`let c${n} = ${r} + y*(${e} + y*(${t} + y*(${s} + y*${i})));`).join(`
  `);function pc(r){const e=t=>{const s=ye[r[t]];return`textureSample(${s},${s}Sampler,transformUV(input.uv,physicalParams.maps[${5+t}]))`};return`
  let sheenColor = physicalParams.sheen.rgb${r[0]<0?"":" * "+e(0)+".rgb"};
  let sheenRough = physicalParams.sheen.a${r[1]<0?"":" * "+e(1)+".a"};
  let polar = ${r[2]<0?"vec3f(1.,0.5,1.)":e(2)+".rgb"};
  let fabric = makeFabric(n,input.tangent,dx,dy,dpdx(input.uv.xy),dpdy(input.uv.xy),
    viewDirection(u.eye.xyz-input.world),surface.roughness,sheenColor,sheenRough,polar);`}const gc=`
struct Fabric {
  t: vec3f, b: vec3f, alpha: vec2f,
  color: vec3f, rough: f32, peak: f32, albedo: f32, baseWeight: f32,
}
fn sheenAlbedo(nv: f32, rough: f32) -> f32 {
  let x = nv/(rough + 0.25*nv) - 0.75;
  let y = sqrt(rough) - 0.6;
  ${dc}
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
`;function mc(r){const e="physicalParams.diffuse.row1.w";if(r<0)return`let diffuseRoughness = ${e};`;const t=ye[r];return`let diffuseRoughness = ${e} * textureSample(${t},${t}Sampler,transformUV(input.uv,physicalParams.diffuse)).r;`}const vc=`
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
`;function yc(r){const e=t=>{const s=ye[r[t]];return`textureSample(${s},${s}Sampler,transformUV(input.uv,physicalParams.maps[${8+t}]))`};return`
  let strength = physicalParams.film.x${r[0]<0?"":" * "+e(0)+".r"};
  let thickness = ${r[1]<0?"physicalParams.film.w":"mix(physicalParams.film.z,physicalParams.film.w,"+e(1)+".g)"};
  let film = vec2f(strength*smoothstep(0.,1.,thickness),thickness);`}const Ft=12,wc=[610,550,460],bc=[35,30,25],pn=Array.from({length:Ft},(r,e)=>{const t=6*(e+.5)/Ft-3;return[...wc.map((i,n)=>4*Math.PI/(i+bc[n]*t)),Math.exp(-.5*t*t)]}),xc=pn.reduce((r,e)=>r+e[3],0),zc=pn.map(([r,e,t,s])=>[r,e,t,s/xc]),Sc=`
const filmBands = array<vec4f, ${Ft}>(
  ${zc.map(r=>"vec4f("+r.join(",")+")").join(`,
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
  for (var i=0u; i<${Ft}u; i++) {
    let band = filmBands[i];
    let phase = 2.*cos(path*band.xyz);
    let throughS = ts/max(1.+s*(s+phase),vec3f(1e-8));
    let throughP = tp/max(1.+p*(p+phase),vec3f(1e-8));
    reflected += band.w*(1.-0.5*(throughS+throughP));
  }
  return saturate(mix(reflected,incoherent,smoothstep(2200.,3000.,path)));
}
`;function kc(r){return r==="pcf"||r==="pcfSingle"||r==="hard"||r==="hardSingle"}function yf(r,e){if(r.fog||r.lightProbeGrid||r.reflectionProbes.length)return"full";if(!e.length)return"environment";if(e.every(n=>n instanceof Br&&!(n instanceof Ir)&&!n.castShadow))return"points";const t=e[0];if(e.length!==1||!(t instanceof Er))return"full";if(!t.castShadow)return"sun";const{filter:s,contactLength:i}=t.shadow;return i||s!=="hard"&&s!=="pcf"?"full":t.shadow.cascades!==1?s:s==="pcf"?"pcfSingle":"hardSingle"}const wf=["color","normal","roughness","direct","indirect","depth","metalness","shadow","cascade","albedo","geometryNormal","emissive","ao","reprojectionError","shadowSamples","shadowRadius"],gn=`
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
`,mn=`
@group(0) @binding(2) var aoTexture: texture_2d<f32>;
fn screenAO(pixel: vec2i) -> f32 {
  let hi = vec2i(textureDimensions(aoTexture,0)) - vec2i(1);
  return textureLoad(aoTexture,clamp(pixel,vec2i(0),hi),0).r;
}
`,Mc=`
struct Clearcoat {
  normal: vec3f, strength: f32, rough: f32, a2: f32, nv: f32, baseWeight: f32,
}
fn makeClearcoat(n: vec3f, toEye: vec3f, strength: f32, roughness: f32) -> Clearcoat {
  let nv = saturate(dot(n,viewDirection(toEye)));
  let fresnel = 0.04 + 0.96*pow(1.-nv,5.);
  let r = clamp(roughness,0.05,1.);
  return Clearcoat(n,strength,r,r*r*r*r,nv,1.-strength*fresnel);
}
`,vn=`
const PI = 3.14159265359;
fn envUV(d: vec3f) -> vec2f {
  if (dot(d.xz,d.xz) < 1e-14) { return vec2f(0.5, select(1.,0.,d.y>=0.)); }
  return vec2f(0.5 + (atan2(d.z,d.x) - u.environment.y)/(2*PI), acos(clamp(d.y,-1.,1.))/PI);
}
`,Ec=vn+uc;function Bc(r){if(r==="environment")return"";const e="result.direct = result.visibility * surfaceResponse(lamp.energy.rgb,-lamp.axis.xyz,n,v,diffuse,lobe,rough*rough*rough*rough);";return r==="sun"?`let lamp = sunLight;
  `+e:`
  let lamp = sunLight;
  // GGX multiplies by saturate(N.L). Preserve visibility and tap counters
  // even on the dark side when a diagnostic view requests them.
  if (u.flags.z != 0. || dot(n,-lamp.axis.xyz) > 0.) {
    let shadowInfo = getShadow(lamp,world,geometric,receive);
    result.visibility = shadowInfo.x;
    result.level = shadowInfo.y;
    ${e}
  }`}const yn=(r,e=!1,t=!1,s=!1,i=!1,n=!1,a=!1,o="full")=>`
${o==="full"||o==="points"?ec:""}
${o==="full"?fc+hn+lc+Ec:vn}
${o==="sun"||kc(o)?"@group(0) @binding(5) var<uniform> sunLight: Light;":""}
struct SpecularLobe {
  f0: vec3f, f90: f32, diffuseF0: vec3f,${i?" film: vec2f,":""} viewLoss: vec3f,
}
fn standardLobe(f0: vec3f) -> SpecularLobe {
  return SpecularLobe(f0,1.,f0${i?",vec2f(0)":""},vec3f(0));
}
fn viewDirection(toEye: vec3f) -> vec3f {
  return unit(select(toEye,u.viewDir.xyz,u.eye.w > 0.));
}
${r?Mc:""}
${t?gc:""}
${i?Sc:""}
${a?vc:""}
${o==="full"?`fn directLight(lamp: Light, pos: vec3f, n: vec3f, v: vec3f, diffuse: ${a?"RoughDiffuse":"vec3f"}, lobe: SpecularLobe, a2: f32${r?", coat: Clearcoat":""}${t?", fabric: Fabric":""}) -> vec3f {
  if (lamp.origin.w == 4.) {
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
      let i = k%4u;
      let j = (k/4u)%4u;
      var uv = vec2f(areaNodes[i],areaNodes[j]);
      if (cells > 1u) {
        let cell = k/16u;
        let tile = vec2f(f32(cell%cells),f32(cell/cells));
        uv = (uv + 2.*tile + 1.) / f32(cells) - 1.;
      }
      let delta = center + shape.origin.xyz*uv.x + shape.energy.xyz*uv.y;
      let d2 = dot(delta,delta);
      var weight = jacobian*areaWeights[i]*areaWeights[j];
      if (shape.axis.x > 0.) {
        let ratio = d2/shape.axis.x;
        if (ratio>=1.) { continue; }
        weight *= 1. - ratio*ratio;
      }
      let inv = inverseSqrt(max(d2,1e-12));
      // cos(emission) / distance², multiplied by the differential area.
      let flux = lamp.energy.rgb*(weight*facing*inv*inv*inv);
      total += surfaceResponse(flux,delta*inv,n,v,diffuse,lobe,a2${r?",coat":""}${t?",fabric":""});
    }
    return total;
  }
  var l = -lamp.axis.xyz;
  var power = lamp.energy.rgb;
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
    ${s?"if (lamp.axis.w < 0. && (u32(-lamp.axis.w) & u32(u.normal[3].z)) != 0u) { continue; }":""}
    if (lamp.origin.w == 3.) {
      let skyWeight = saturate(0.5 + 0.5*dot(n,lamp.axis.xyz));
      hemisphere += mix(lamp.origin.xyz,lamp.energy.rgb,skyWeight);
      continue;
    }
    let shadowInfo = getShadow(lamp,world,geometric,receive);
    result.visibility *= shadowInfo.x;
    result.level = max(result.level,shadowInfo.y);
    result.direct += shadowInfo.x * directLight(lamp,world,n,v,${a?"substrate":"diffuse"},lobe,rough*rough*rough*rough${r?",coat":""}${t?",fabric":""});`}
  }`:Bc(o)}
  ${n?"diffuse *= diffuseAO;":""}
  let probe = ${o==="full"?"probeDiffuse(world,n)":"vec4f(0)"};
  var diffuseLoss = lobe.diffuseF0;
  let localBase = ${o==="full"?"reflectionBase()":"0u"};
  if (u.environment.x > 0. || localBase>0u) {
    // Keep the original scale and order of operations for unprobed scenes.
    let globalGain = select(1.,u.environment.x,localBase>0u);
    let gain = select(u.environment.x,1.,localBase>0u);
    var irradiance = vec3f(0);
    if (probe.w == 0.) { irradiance = textureSampleLevel(env,envSampler,envUV(n),5.).rgb*globalGain; }
    let reflection = ${t?"fabricReflection(n,v,rough,fabric)":"vec4f(reflect(-v,n),rough)"};
    let globalSpec = textureSampleLevel(env,envSampler,envUV(reflection.xyz),reflection.w*4.).rgb*globalGain;
    let radiance = ${o==="full"?"localReflection(localBase,world,reflection.xyz,reflection.w,globalSpec)":"globalSpec"};
    let brdf = textureSampleLevel(lut,lutSampler,vec2f(nv,reflection.w),0.).rg;
    // Reserve the split-sum integral before diffuse and sheen. F0 alone
    // double counts specular energy for smooth grazing-angle surfaces.
    ${i?"var":"let"} specEnergy = saturate(lobe.f0*brdf.x+lobe.f90*brdf.y);
    ${i?`
    if (film.x > 0.) {
      specEnergy = mix(specEnergy,spectral*saturate(brdf.x+brdf.y),film.x);
      diffuseLoss = mix(diffuseLoss,spectral,film.x);
    }`:""}
    diffuseLoss = max(diffuseLoss,specEnergy);
    result.indirect = (irradiance*diffuse*(1.-diffuseLoss) + radiance*specEnergy)*gain*occlusion;
    ${t?`
    let sheenIBL = irradiance*fabric.color*fabric.albedo*gain*occlusion;
    result.indirect = result.indirect*fabric.baseWeight + sheenIBL;`:""}
    ${r?`
    let coatRay = reflect(-v,coat.normal);
    let coatRadiance = localReflection(localBase,world,coatRay,coat.rough,
      textureSampleLevel(env,envSampler,envUV(coatRay),coat.rough*4.).rgb*globalGain);
    let coatBRDF = textureSampleLevel(lut,lutSampler,vec2f(coat.nv,coat.rough),0.).rg;
    let coatEnergy = coat.strength*saturate(0.04*coatBRDF.x+coatBRDF.y);
    let coatWeight = min(coat.baseWeight,1.-coatEnergy);
    result.indirect = result.indirect*coatWeight + coatRadiance*coatEnergy*gain*occlusion;`:""}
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
    default: { rgb *= exposure; }
  }
  return vec4f(rgb,select(1.,alpha,u.flags.w > 0.));
}
`,Ic=`
${gn}
struct ViewData {
  clipToRelative: mat4x4f, relativeToClip: mat4x4f,
  eye: vec4f, viewDir: vec4f, environment: vec4f, flags: vec4f,
}
@group(0) @binding(0) var<uniform> u: ViewData;
${mn}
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
`,bf=`
${Ic}
@group(0) @binding(1) var<storage,read> lights: array<Light>;
@group(0) @binding(5) var g2: texture_2d<f32>;
${dn(1)}
${yn(!1,!1,!1,!1,!1,!0)}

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
`,wn=`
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
`;function Dr(r,e,t){return`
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
`}const Rc=wn+`
@group(2) @binding(0) var<storage,read> pose: PoseData;
@group(2) @binding(1) var<storage,read> joints: array<mat4x4f>;
@group(2) @binding(2) var<storage,read> deformData: array<vec4f>;
`+Dr("deformVertex","pose","joints");class bn{constructor(e){this.device=e,this.shapes=new Map,this.palettes=new Map,this.instances=new Map,this.frame=0,this.disposed=!1,this.bytes=0,this.uploaded=0,this.poseUploads=0,this.poseReuses=0,this.reuse=!1,this.poses=new Map,this.resolved=new Map,this.layout=e.createBindGroupLayout({entries:bn.entries()}),this.empty=this.allocate(160);try{this.rigid=this.bind(this.empty,this.empty,this.empty)}catch(t){throw j(this.empty),t}}palette(e){let t=e;if(this.reuse){const s=this.resolved.get(e);if(s)t=s;else{const i=new Uint32Array(e.boneMatrices.buffer);let n=2166136261;for(const o of i)n=Math.imul(n^o,16777619);const a=this.poses.get(n)??[];t=a.find(o=>{const c=new Uint32Array(o.boneMatrices.buffer);return c.length===i.length&&c.every((l,u)=>l===i[u])})??e,t===e?(a.push(t),this.poses.set(n,a)):this.poseReuses++,this.resolved.set(e,t)}}return this.shared(this.palettes,t,t.boneMatrices,t.version)}static entries(){return[0,1,2].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}))}allocate(e){if(e>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("蒙皮或形变缓冲超过设备上限");const t=se(this.device,"deformation",{size:e,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.bytes+=e,t}bind(e,t,s){return this.device.createBindGroup({layout:this.layout,entries:[e,t,s].map((i,n)=>({binding:n,resource:{buffer:i}}))})}upload(e,t){this.device.queue.writeBuffer(e,0,t),this.uploaded+=t.byteLength}release(e,t){const s=e.get(t);s&&(e.delete(t),s.unsubscribe?.(),this.bytes-=s.buffer.size,j(s.buffer))}releaseShared(e,t){const s=e.get(t);if(s){for(const[i,n]of this.instances)(n.shape===s.buffer||n.palette===s.buffer)&&this.release(this.instances,i);this.release(e,t)}}shared(e,t,s,i){let n=e.get(t);if(n&&n.buffer.size!==s.byteLength&&(this.releaseShared(e,t),n=void 0),!n){const a=this.allocate(s.byteLength),o=t.onDispose(()=>this.releaseShared(e,t));n={buffer:a,frame:this.frame,version:void 0,unsubscribe:o},e.set(t,n)}return n.version!==i&&(this.upload(n.buffer,s),e===this.palettes&&this.poseUploads++,n.version=i),n.frame=this.frame,n.buffer}get(e){if(this.disposed)throw new Error("变形缓存已销毁");if(!e.hasDeformation)return this.release(this.instances,e),this.rigid;const t=Hn(e.geometry,e.id);if(!t.count)return this.rigid;const s=this.shared(this.shapes,e.geometry,t.vertices,t),i=e instanceof Xn?e:null,n=i?this.palette(i.skeleton):this.empty,a=e.morphTargetInfluences.length,o=144+Math.max(a,4)*4;let c=this.instances.get(e);if(!c||c.shape!==s||c.palette!==n||c.buffer.size!==o){this.release(this.instances,e);const l=this.allocate(o);try{c={buffer:l,shape:s,palette:n,version:void 0,frame:this.frame,group:this.bind(l,n,s)},this.instances.set(e,c)}catch(u){throw this.bytes-=l.size,j(l),u}}return e.poseVersion!==c.version&&(this.upload(c.buffer,Zn(e,t.count,t.maxJoint)),c.version=e.poseVersion),c.frame=this.frame,c.group}beginFrame(e=!1){this.reuse=e,this.resolved.clear(),this.poses.clear(),this.poseReuses=0,this.frame++,this.uploaded=this.poseUploads=0,this.sweep(this.instances),this.sweep(this.shapes),this.sweep(this.palettes)}sweep(e){for(const[t,s]of e)s.frame<this.frame-1&&this.release(e,t)}dispose(){if(!this.disposed){this.disposed=!0,this.poses.clear(),this.resolved.clear();for(const e of this.instances.keys())this.release(this.instances,e);for(const e of this.shapes.keys())this.release(this.shapes,e);for(const e of this.palettes.keys())this.release(this.palettes,e);j(this.empty),this.bytes=0}}}const St=we({displacement:"vec4f",displacementUV:Ne,vertexUser:{array:"vec4f",length:2}},"storage","Displacement"),Cr=St.size/4,Ac=jt(St),[Pc,Lc,$c]=St.fields.map(r=>r.offset/4),jr=St.fields[2].size/4;function xf(r,e,t){const s=r.displacementMap,{displacementScale:i,displacementBias:n}=r;if(!Number.isFinite(Math.fround(i))||!Number.isFinite(Math.fround(n)))throw new RangeError("Non-finite displacement");if(!Number.isInteger(t)||t<0||t%(St.align/4)||t+Cr>e.length)throw new RangeError("Expected an aligned displacement block");if(e.fill(0,t,t+Cr),s){if(s.semantic!=="data"||s.channel!==0&&s.channel!==1)throw new TypeError("Displacement requires data semantics and UV0 or UV1");e.set([i,n,1,0],t+Pc),Mi(r,s,e,t+Lc,"displacementMap")}r.vertexExtension&&Object.keys(r.vertexExtension.uniforms).length<=jr&&Oc(r,e,t+$c)}function Oc(r,e,t){if(!Number.isInteger(t)||t<0||t+jr>e.length)throw new RangeError("Invalid vertex uniform range");const s=Object.values(r.vertexExtension?.uniforms??{});if(s.length>32||t+s.length>e.length)throw new RangeError("Invalid vertex uniform range");e.fill(0,t,t+Math.max(jr,s.length)),s.forEach(({value:i,type:n},a)=>{if(n!=="f32"||!Number.isFinite(Math.fround(i)))throw new TypeError("Expected finite f32 vertex uniforms");e[t+a]=i})}function zf(r){const e=r.vertexExtension;return e?JSON.stringify([e.wgsl,Object.keys(e.uniforms)]):""}function cs(r){const e=r.vertexExtension;return e?`
    struct VertexInput { uv0: vec2f }
    struct VertexParams { ${Object.keys(e.uniforms).map(i=>i+": f32,").join(" ")||"dummy: f32,"} }
    ${e.wgsl.replace(/\bParams\b/g,"VertexParams")}
  `:""}function ls(r,e,t,s,i=0){if(!r.vertexExtension)return e;const a=Object.keys(r.vertexExtension.uniforms).map((o,c)=>s+"["+(i+(c>>2))+"]["+(c&3)+"]").join(", ")||"0.0";return"deform("+e+", VertexInput("+t+".xy), VertexParams("+a+"))"}function Uc(r,e=!1){const t=cs(r),s=ls(r,"local","uv",e?"nodeParams":"u.vertexUser",e?8:0);return`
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
  `}function xn(r){if(!r.iridescence)return;const e=[r.transmissionMap,r.thickness&&r.thicknessMap,r.diffuseRoughness&&r.diffuseRoughnessMap];let t=0;return Ge.map(s=>{if(!r[s])return-1;for(;e[t];)t++;if(t>=e.length)throw new RangeError("透射最多同时启用 3 张扩展贴图，无法绑定 "+s);return t++})}function Tc(r){if(!(r instanceof _t)||!r.sheen&&!r.anisotropy)return;let e=0;return Bi.map(t=>{if(!r[t]||!(t==="anisotropyMap"?r.anisotropy:r.sheen))return-1;for(;e<ye.length&&(e>=3||r.clearcoat)&&r[ye[e]];)e++;if(e>=ye.length)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 "+t);return e++})}function Dc(r,e){if(!(r instanceof _t)||!r.iridescence)return;let t=0;return Ge.map(s=>{if(!r[s])return-1;for(;t<ye.length&&(e?.includes(t)||(t>=3||r.clearcoat)&&r[ye[t]]);)t++;if(t>=ye.length)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 "+s);return t++})}function Cc(r,e,t){if(!r.diffuseRoughness)return;if(!r.diffuseRoughnessMap)return-1;const s=ye.findIndex((i,n)=>!e?.includes(n)&&!t?.includes(n)&&(!(n>=3||r.clearcoat)||!r[i]));if(s<0)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 diffuseRoughnessMap");return s}function jc(r,e,t,s){const{vertex:i,passes:n}=r.meshProgram;return`
struct MeshObject {
  mvp: mat4x4f, model: mat4x4f, reserved: array<vec4f, ${e/4-8}>
}
@group(0) @binding(0) var<storage,read> meshObjects: array<MeshObject>;
${r.bindings.layout.wgsl}
@group(1) @binding(20) var<uniform> meshParams: Params;
${t?"@group(3) @binding(0) var<uniform> meshLight: mat4x4f;":""}
fn meshClip(index:u32, local:vec3f)->vec4f {
  return ${t?"meshLight * (meshObjects[index].model * vec4f(local,1.))":"meshObjects[index].mvp * vec4f(local,1.)"};
}
${n.surface??""}
${i}
${s?n.depth:r.fragmentShader}
`}function zn(r){return`
@group(0) @binding(${r}) var<storage,read> sectionPlanes: array<array<vec4f,6>>;
fn outsideSection(slot:u32, local:vec3f) -> bool {
  for (var i=0u; i<6u; i++) {
    if (dot(sectionPlanes[slot][i],vec4f(local,1.)) < 0.) { return true; }
  }
  return false;
}`}const ni=new Map,Gc=["t0","s0","t1","s1","t2","s2","t3","s3","t4","s4","t5","s5","env","lut","envSampler","lutSampler","t6","s6","maskTex","maskSampler"].map((r,e)=>({name:r,frequency:"material",group:1,binding:e,visibility:e===16||e===17?1:2,kind:(e<12||e>=16?e%2===1:e>=14)?"sampler":"texture"}));function Nc(r="",e=!1,t=!1){const s=r+(t?":scene":"")+(e?":compare":"");let i=ni.get(s);if(!i){const n=Gc.slice();for(const[a,o]of Array.from(r).entries()){const c=o==="f"?"video":o==="a"||o==="v"?"data":"target";n.push({name:c+a,frequency:"material",group:1,binding:21+a,visibility:2,kind:o==="d"?"depth":"texture",dimension:o==="a"?"2d-array":o==="v"?"3d":"2d"})}e&&n.push({name:"depthSampler",frequency:"material",group:1,binding:23,visibility:2,kind:"comparison"}),t&&n.push({name:"sceneColor",frequency:"material",group:1,binding:24,visibility:2,kind:"texture"},{name:"sceneDepth",frequency:"material",group:1,binding:25,visibility:2,kind:"depth"}),i=nt(n,{maxBindGroups:4}),ni.set(s,i)}return i}const Gr={frequency:"material",group:1,visibility:2},Fc=nt([{...Gr,binding:20,name:"lightMap",kind:"texture"},{...Gr,binding:21,name:"lightSampler",kind:"sampler"}],{maxBindGroups:4}),Vc=nt([{...Gr,binding:20,name:"sceneDepth",kind:"depth"}],{maxBindGroups:4}),Sn=`
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f {
  let uv=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return vec4f(uv*2.-1.,0.,1.);
}
struct Settings { inverseProjection:mat4x4f, output:vec4f }
@group(0) @binding(0) var<uniform> settings: Settings;
`,Sf=Sn+`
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
`,kt=Sn+`
@group(0) @binding(1) var source:texture_2d<f32>;
fn pixel(p:vec2i)->vec3f {
  return textureLoad(source,clamp(p,vec2i(0),vec2i(textureDimensions(source))-1),0).rgb;
}
`,Vt=64,Wc=Array.from({length:Vt},(r,e)=>{const t=Math.sqrt((e+.5)/Vt),s=e*Math.PI*(3-Math.sqrt(5));return`vec2f(${t*Math.cos(s)},${t*Math.sin(s)})`}),kf=kt+`
@group(0) @binding(2) var depths:texture_depth_2d;
const disk = array<vec2f,${Vt}>(${Wc.join(",")});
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
  for (var i=0u;i<${Vt}u;i++) {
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
`,Mf=kt+`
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
`;function kn(r){return kt+`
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
`}const Ef=kn(!1),Bf=kn(!0),Nr="(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14)";function fs(r,e=!1,t,s=!1){return kt+`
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
  if (settings.output.y==1.) { c=c/(1.+c); }
  if (settings.output.y==2.) { c=${Nr}; }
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
`}const If=fs("off"),Rf=fs("vignette"),Af=fs("grading");function Mn(r){return kt+`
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
`}const Pf=Mn(!1),Lf=Mn(!0),Fr={frequency:"material",group:1,visibility:2},qc=ye.flatMap((r,e)=>[{...Fr,binding:21+2*e,name:r,kind:"texture"},{...Fr,binding:22+2*e,name:r+"Sampler",kind:"sampler"}]);function _c(r,e,t){const s=ye.length+(e||r?Bi.length:0)+(e?Ge.length:0),i=we({specular:"vec4f",optics:"vec4f",maps:{array:Ne,length:s},...e||r?{sheen:"vec4f",anisotropy:"vec4f"}:{},...e?{film:"vec4f"}:{},...t?{diffuse:Ne}:{}},"uniform","PhysicalParams"),n=nt([{...Fr,binding:20,name:"physicalParams",kind:"uniform",minBindingSize:i.size,wgslType:"PhysicalParams"},...qc],{maxBindGroups:4}),a=Object.fromEntries(i.fields.map(l=>[l.name,l.offset/4])),o=i.fields.find(l=>l.name==="maps").stride/4,c="struct PhysicalParams { "+jt(i)+` }
`+n.wgsl;return{layout:i,resources:n,offsets:a,stride:o,wgsl:c}}const Yc=[];function Hc(r,e,t){const s=(e?4:r?2:0)+Number(t);return Yc[s]??=_c(r,e,t)}const Zc=(r,e=!1,t=!1)=>`
${Hc(r,e,t).wgsl}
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
`,Xc=`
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
`,us={optics:"vec4f",attenuation:"vec4f",maps:{array:"mat2x4f",length:2},background:"vec4f"},at=we(us,"uniform","TransmissionParams"),sr=we({...us,diffuse:"mat2x4f"},"uniform","TransmissionParams"),Mt=we({...us,diffuse:"mat2x4f",film:"vec4f",filmMaps:{array:"mat2x4f",length:2}},"uniform","TransmissionParams"),Se={frequency:"material",group:1,visibility:2},Kc=[{...Se,binding:21,name:"opaqueColor",kind:"texture"},{...Se,binding:22,name:"opaqueDepth",kind:"depth"},{...Se,binding:23,name:"transmissionMap",kind:"texture"},{...Se,binding:24,name:"transmissionSampler",kind:"sampler"},{...Se,binding:25,name:"thicknessMap",kind:"texture"},{...Se,binding:26,name:"thicknessSampler",kind:"sampler"},{...Se,binding:27,name:"sceneSampler",kind:"sampler"}];function hs(r){const e=r.size;return nt([{...Se,binding:20,name:"glass",kind:"uniform",minBindingSize:e,wgslType:"TransmissionParams"},...Kc,...r!==at?[{...Se,binding:28,name:"diffuseRoughnessMap",kind:"texture"},{...Se,binding:29,name:"diffuseRoughnessSampler",kind:"sampler"}]:[]],{maxBindGroups:4})}const En=hs(at),Bn=hs(sr),Jc=hs(Mt),Tt=["transmissionMap","thicknessMap","diffuseRoughnessMap"],In=["transmissionSampler","thicknessSampler","diffuseRoughnessSampler"];function Qc(r){const e=t=>{const s=r[t],i=`UV(glass.filmMaps[${t}][0],glass.filmMaps[${t}][1])`;return`textureSample(${Tt[s]},${In[s]},transformUV(uv,${i}))`};return`
fn filmIndex() -> f32 { return glass.film.y; }
fn glassFilm(uv: vec4f) -> vec2f {
  let strength = glass.film.x${r[0]<0?"":" * "+e(0)+".r"};
  let nm = ${r[1]<0?"glass.film.w":"mix(glass.film.z,glass.film.w,"+e(1)+".g)"};
  return vec2f(strength*smoothstep(0.,1.,nm),nm);
}`}function el(r=!1,e=!1,t){const s=e?"vec3f":"vec2f";return`
${(t?Mt:e?sr:at).wgsl}
${(t?Jc:e?Bn:En).wgsl}
${t?Qc(t):""}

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
  return textureSampleLevel(env,envSampler,envUV(ray),rough*4.).rgb*u.environment.x;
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
`}const ds=`fn transformUV(coords: vec4f, m: UV) -> vec2f {
  let v = vec3f(select(coords.xy,coords.zw,m.row0.w > 0.5),1);
  return vec2f(dot(m.row0.xyz,v),dot(m.row1.xyz,v));
}`,bt=["map","roughnessMap","metalnessMap","normalMap","emissiveMap","aoMap"],ps=we({maps:{array:Ne,length:bt.length}},"storage","MaterialMaps"),ir=we({reference:"vec4f",range:"vec4f",maskUV:Ne},"storage","DistanceRows"),tl=we({lightUV:Ne,maskUV:Ne},"storage","LightRows"),rl=88,$f=ps.fields[0].stride/4,sl=rl+ps.size/4,gs=sl+Cr,Of=gs+ir.fields[1].offset/4+1,Uf=gs+ir.fields[2].offset/4,il=gs+ir.size/4;function Tf(r,e=!0,t,s=!1,i=!1,n=!1){const a=r instanceof xt,o=r.blending==="additive",c=_o(r),l=r.transparent&&r.premultipliedAlpha,u=a&&e&&r.softDistance>0,h=r instanceof qr?r:void 0;if(h&&(n=!1),n&&s)throw new Error("Mesh clipping uses the unsplit view layout");const f=r instanceof dt?r.extension:null,p=Rr(f),d=p?.outputs??[],m=p?.maps??[],g=p?.attributes??[],v=p?.varyings??[],y=(p?.uniformCount??0)>8||(Rr(r.vertexExtension)?.uniformCount??0)>8,x=r instanceof na?r:null,b=(f??x)?.uniforms??{},w=Object.keys(b),z=x?.bindings?.layout,S=!!x?.opaqueSnapshot,k=!!x?.depthCompare,M=x?.videoInput?"f":x?.dataInputs.length?x.dataInputs.map(Ie=>Ie.dimension==="3d"?"v":"a").join(""):x?.targetInputs.map(Ie=>Ie.format==="depth32float"?"d":"c").join("")??"";if(z&&w.length)throw new TypeError("不能同时指定 uniforms 和 bindings");if(w.length>8&&!p)throw new RangeError("当前版本最多支持八个标量 Uniform");const A=f?.wgsl??x?.fragmentShader??"",O=x?"custom":r instanceof dt?"standard":r instanceof er?"normal":r instanceof Qt?"depth":r instanceof it?"distance":r instanceof tr?"shadow":"basic",$=Uc(r,y),P=ra(r),G=P&&r.dispersion>0,_=P&&r.diffuseRoughness>0,W=P?xn(r):void 0,ae=!P&&sa(r),C=!P&&ia(r),V=C?Tc(r):void 0,J=C?Dc(r,V):void 0,Q=C?Cc(r,V,J):void 0,T=!P&&r instanceof dt&&!!r.lightMap;if((y||m.length)&&(x||P||C||T||r instanceof _t))throw new RangeError("Extended node bindings require a Basic or Standard material without lightMap");if(C&&T)throw new RangeError("lightMap 与扩展 Physical 参数组合超过 16 个片元采样纹理槽");const ie=(n?"section:":"")+(i?"rigid:":"")+JSON.stringify([O,c,l,w,A,f?.id,f?.version,$,h?.meshProgram])+(z?":"+z.layoutKey:"")+(M?":targets:"+M:"")+(k?":compare":"")+(S?":scene":""),re=t&&r instanceof dt&&!f&&!r.vertexExtension&&!ae&&!C&&!P&&!T,ce=re?bt.reduce((Ie,ot,Et)=>r[ot]?Ie|1<<Et:Ie,r.alphaMap?1<<bt.length:0):void 0,q=re?t:"full",Y=ie+(a?":billboard":"")+(u?":soft":"")+(ae?":clearcoat":"")+(C?":physical":"")+(T?":lightMap":"")+(V?":fabric:"+V.join(","):"")+(P?":transmission":"")+(G?":dispersion":"")+(J?":film:"+J.join(","):"")+(Q!==void 0?":diffuse:"+Q:"")+(_?":roughGlass":"")+(W?":filmGlass:"+W.join(","):""),pe=!n&&ce===0&&!r.vertexColors&&r.alphaTest===0&&!a;return{key:Y+(pe?":solidAlpha":"")+(ce!==void 0?":maps:"+ce:"")+(q==="full"?"":":light:"+q),baseKey:ie,simple:c,premultiply:l,surfaceKey:Y,solidAlpha:pe,mapMask:ce,lighting:q,splitView:s,sections:n,rigid:i,snapshot:S,billboard:a,additive:o,soft:u,clearcoat:ae,physical:C,fabric:V,film:J,diffuse:Q,lightMap:T,transmission:P,dispersion:G,roughGlass:_,filmGlass:W,kind:O,names:w,uniforms:b,code:A,displacement:$,layout:z,targets:M,comparison:k,raw:h,varyings:v,attributes:g,wide:y,nodeMaps:m,nodeFields:d}}const nl=r=>`
struct RigidRecord { ${r?"clip: mat4x4f, x: vec4f, y: vec4f, z: vec4f, nx: vec4f, ny: vec4f, nz: vec4f":"x: vec4f, y: vec4f, z: vec4f, tint: vec4f"} }
@group(2) @binding(0) var<storage,read> rigid: array<RigidRecord>;
@group(2) @binding(1) var<storage,read> visibleSlots: array<u32>;
@group(2) @binding(2) var<storage,read> drawCommand: array<u32>;
`;function Df(r,e=!1,t="legacy",s=!1,i=!1,n,a=!1,o=16,c=!1,l=!1){const u=e||t==="prepass";if(r.raw)return jc(r.raw,il,e,u);const h=t==="gbuffer",f=r.clearcoat&&!u&&!h,p=r.physical&&!u&&!h,d=r.transmission&&!u&&!h,m=p?r.fabric:void 0,g=p?r.film:void 0,v=p?r.diffuse:void 0,y=r.lightMap&&!u&&!h,x=y?"u.normal[3].x,u.normal[3].y":"u.range.y,u.range.z",{kind:b,names:w,code:z,varyings:S}=r,k=q=>r.nodeFields.includes(q),M=k("alphaTest")||k("opacity"),A=q=>"SurfaceInput(input.uv.xy,input.color.rgb,"+q+",input.world"+S.map(Y=>",input."+Y.name).join("")+")",O=w.length?w.map(q=>q+": f32,").join(" "):"dummy: f32,",$=w.map((q,Y)=>(r.wide?"nodeParams[":"u.user[")+Math.floor(Y/4)+"]["+Y%4+"]").join(", ")||"0.0",P=r.layout?"materialParams":"Params("+$+")",G=Nc(r.targets,r.comparison,r.snapshot).wgsl,_=r.snapshot?"FragmentInput(input.uv.xy,input.position,input.world)":"FragmentInput(input.uv.xy)",{lighting:W,mapMask:ae}=r,C=t==="aces"||t==="acesDisplay"||t==="linear",V=r.solidAlpha&&r.splitView&&C&&W!=="full",J=Math.min(8,o-S.length);if(S.length&&J<(V?8:r.sections?7:6))throw new RangeError("Node varyings exceed maxInterStageShaderVariables");const Q=q=>h||ae===void 0||!!(ae&1<<q),T=Q(3),ie=r.sections?"if (outsideSection(input.objectIndex,input.sectionPoint)) { discard; }":"",re=u||Q(bt.length),ce=bt.map((q,Y)=>Q(Y)?`let uv${Y} = transformUV(input.uv, u.maps[${Y}]);
     let tex${Y} = textureSample(t${Y}, s${Y}, uv${Y});`:`let tex${Y} = vec4f(1.);`).join(`
`);return`
${Kn.wgsl}
struct ObjectData {
  ${r.splitView?"":"mvp: mat4x4f,"} model: mat4x4f, normal: mat4x4f,
  ${Fo} eye: vec4f,
  environment: vec4f, flags: vec4f, normalInfo: vec4f, viewDir: vec4f,
  user: array<vec4f, 2>, ${jt(ps)}
  ${Ac}
  ${jt(y?tl:ir)}
}
${gn}
${r.soft&&!u?Vc.wgsl:""}
@group(0) @binding(0) var<storage,read> objects: array<ObjectData>;
${r.sections?zn(3):""}
${r.splitView&&!e?`struct ForwardView {
  eye: vec4f, environment: vec4f, flags: vec4f, viewDir: vec4f, clip: array<mat4x4f>,
}
@group(0) @binding(3) var<storage,read> cameraData: ForwardView;
struct CameraHeader { eye: vec4f, environment: vec4f, flags: vec4f, viewDir: vec4f }
@group(0) @binding(4) var<uniform> cameraHeader: CameraHeader;`:""}
var<private> u: ObjectData;
@group(0) @binding(1) var<storage,read> lights: array<Light>;
${t==="hdr"?mn:""}
${G}
${y?Fc.wgsl:""}
${re?`fn maskAlpha(uv: vec4f) -> f32 {
  return textureSample(maskTex,maskSampler,transformUV(uv,u.maskUV))[u32(u.maskUV.row1.w)];
}`:""}
${a?nl(a==="projected"):r.rigid?"":Rc}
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
  @location(5) @interpolate(flat) objectIndex: u32,${S.map((q,Y)=>`
  @location(`+(J+Y)+") "+q.name+": "+q.type+",").join("")}
  ${r.sections?"@location(6) sectionPoint: vec3f,":""}
  ${V?`@location(6) @interpolate(flat) surfaceData: vec4f,
  @location(7) @interpolate(flat) emission: vec4f,`:""}
}
${r.layout?r.layout.wgsl+`
@group(1) @binding(20) var<uniform> materialParams: Params;`:"struct Params { "+O+" }"}
struct SurfaceInput { uv0: vec2f, color: vec3f, normal: vec3f, position: vec3f${S.map(q=>", "+q.name+": "+q.type).join("")} }
struct FragmentInput { uv0: vec2f${r.snapshot?", position: vec4f, world: vec3f":""} }
${r.nodeFields.length?"var<private> node_pixel:vec2f; var<private> node_instance:f32; var<private> nodeNormalLocal:vec3f;":""}
${z}
@vertex fn vertexMain(@builtin(instance_index) instance:u32, ${s?"@location(5) slot:u32,":""}
    @builtin(vertex_index) vertexIndex:u32, @location(0) pos: vec3f, @location(1) color: vec3f,
    @location(2) normalAlpha: vec4f, @location(3) uv: vec4f, @location(4) tangent: vec4f${r.attributes.map((q,Y)=>", @location("+(6+Y)+") nodeAttr"+Y+":vec4f").join("")}) -> Varyings {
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
  ${S.length?"nodeNormalLocal = localNormal; node_instance = "+(a?"f32(source)":"u.normal[3].w")+";":""}
  ${S.map(q=>"o."+q.name+" = make"+q.name+"("+(a?"pos":"local.xyz")+",uv.xy,"+P+r.attributes.map((Y,pe)=>",nodeAttr"+pe).join("")+");").join(`
  `)}
  let world = u.model * local;
  o.position = ${e?"shadowMatrix * world":r.splitView?"cameraData.clip[o.objectIndex] * local":"u.mvp * local"};
  o.world = world.xyz;
  ${r.sections?"o.sectionPoint = local.xyz;":""}
  ${V?"o.surfaceData = vec4f(u.factors.xy,u.flags.w,u.viewDir.w); o.emission = u.emission;":""}
  o.normal = (u.normal * vec4f(localNormal,0)).xyz;
  o.color = u.base * mix(vec4f(1), vec4f(color, normalAlpha.w), u.flags.x);
  o.uv = ${r.billboard&&!u&&!a?"vec4f(u.user[0].xy + uv.xy * u.user[0].zw,uv.zw)":"uv"};
  o.tangent = vec4f((u.model * vec4f(localTangent.xyz,0)).xyz, localTangent.w * u.normalInfo.w);
  return o;
}
${ds}
${u||!T?"":`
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
${p?Zc(!!m,!!g,v!==void 0):""}
${u||h?"":dn(3,W)+yn(f,p||d,!!m,y,!!g||!!r.filmGlass,!1,v!==void 0||r.roughGlass,W)}
${d?el(r.dispersion,r.roughGlass,r.filmGlass):""}
${n==="weighted"?"struct WeightedOutput { @location(0) accum: vec4f, @location(1) opacity: f32 }":n?`@group(0) @binding(15) var opaqueDepth: texture_depth_2d;
@group(0) @binding(16) var previousDepth: texture_depth_2d;`:""}
${i?"struct SceneOutput { @location(0) color: vec4f, @location(1) normal: vec4f }":""}
${u?`@fragment fn fragmentMain(input: Varyings) {
  u = objects[input.objectIndex];
  let tex = textureSample(t0,s0,transformUV(input.uv,u.maps[0]));
  let alpha = ${b==="custom"?"shade("+_+", "+P+").a":"input.color.a * tex.a"};
  ${M?`node_pixel = input.position.xy;
  let coverageResult = apply(Surface(input.color.rgb*tex.rgb,0.,0.,vec3f(0)), ${A("normalize(input.normal)")}, ${P});`:""}
  if (alpha * maskAlpha(input.uv) ${k("opacity")?"* clamp(node_opacity,0.,1.)":""} < ${k("alphaTest")?"node_alphaTest":"u.factors.z"}) { discard; }
  ${ie}
}`:`@fragment fn fragmentMain(input: Varyings,@builtin(front_facing) front: bool) -> ${h?"GeometryOutput":i?"SceneOutput":n==="weighted"?"WeightedOutput":"@location(0) vec4f"} {
  ${V?`u.factors = vec4f(input.surfaceData.xy,0.,1.);
  u.flags.w = input.surfaceData.z;
  u.viewDir.w = input.surfaceData.w;
  u.emission = input.emission;`:"u = objects[input.objectIndex];"}
  ${r.splitView?`u.eye = cameraHeader.eye;
  u.environment = vec4f(cameraHeader.environment.xyz,u.environment.w);
  u.flags = vec4f(u.flags.x,cameraHeader.flags.yz,u.flags.w);
  u.viewDir = vec4f(cameraHeader.viewDir.xyz,u.viewDir.w);`:""}
  ${ce}
  let dx = dpdx(input.world);
  let dy = dpdy(input.world);
  ${T?`let du = dpdx(uv3);
  let dv = dpdy(uv3);`:""}
  let face = select(-1.,1.,front);
  let planeNormal = unit(cross(dy,dx));
  var n = unit(input.normal) * face;
  if (length(input.normal) < 0.00001) { n = planeNormal; }
  ${p?"let specular = sampleSpecular(input.uv);":""}
  ${f&&!k("clearcoat")?p?Xc:`let coat = makeClearcoat(n,u.eye.xyz-input.world,${x});`:""}
  ${y?"let baked = textureSample(lightMap,lightSampler,transformUV(input.uv,u.lightUV)).rgb * u.lightUV.row1.w;":""}
  ${T?`if (u.normalInfo.z > 0.) {
    n = mapNormal(n,input.tangent,dx,dy,du,dv,tex3.xyz,u.normalInfo.xy);
  }`:""}
  // Bilinear filtering happens in premultiplied space. Lighting and the
  // source-alpha blend stage consume straight RGB.
  var albedo = tex0;
  if (u.environment.w > 0.) { albedo = vec4f(tex0.rgb / max(tex0.a, 1e-7), tex0.a); }
  var base = input.color * albedo;
  ${b==="custom"?"base = shade("+_+", "+P+");":""}
  ${re?"base.a *= maskAlpha(input.uv);":""}
  ${r.soft?`let obstacle = textureLoad(sceneDepth,vec2i(input.position.xy),0);
  if (obstacle < 1.) {
    let projection = u.user[1];
    let distances = vec2f(obstacle,input.position.z);
    let viewZ = (projection.y - distances * projection.w) / (projection.x - distances * projection.z);
    base.a *= clamp((viewZ.x - viewZ.y) / u.normal[3].x,0.,1.);
  }`:""}
  var surface = Surface(base.rgb, u.factors.x*tex1.g, u.factors.y*tex2.b, u.emission.rgb*tex4.rgb);
  ${b==="standard"&&z?(r.nodeFields.length?"node_pixel = input.position.xy; ":"")+"surface = apply(surface, "+A("n")+", "+P+");":""}
  ${k("opacity")?"base.a *= clamp(node_opacity,0.,1.);":""}
  ${k("normal")?"n = unit(node_normal);":""}
  ${k("clearcoat")&&f?"let coat = makeClearcoat(n,u.eye.xyz-input.world,clamp(node_clearcoat,0.,1.),u.range.z);":""}
  ${m?pc(m):""}
  ${g?yc(g):""}
  ${v!==void 0?mc(v):""}
  ${d?"var factors = transmissionFactors(input.uv);"+(k("transmission")?" factors.x *= clamp(node_transmission,0.,1.);":""):""}
  ${d&&r.filmGlass?"let film = glassFilm(input.uv);":""}
  ${l?`// Filter GGX slope variance in screen space, bounded at silhouettes.
  let nxAA = dpdx(n);
  let nyAA = dpdy(n);
  let varianceAA = min(${l==="high"?".0025,.01":".0004,.002"}*(dot(nxAA,nxAA)+dot(nyAA,nyAA)));
  let roughAA = clamp(surface.roughness,0.,1.);
  surface.roughness = min(1.,sqrt(sqrt(roughAA*roughAA*roughAA*roughAA+varianceAA)));`:""}
  ${c?"let coverageAA = saturate(.5+(base.a-"+(k("alphaTest")?"node_alphaTest":"u.factors.z")+")/max(fwidth(base.a),.00392));":""}
  // Surface nodes and fabric maps use derivatives. Evaluate before divergent discard.
  ${ie}
  ${c?"if (coverageAA<=0.) { discard; }":r.solidAlpha&&!h?"":"if (base.a < "+(k("alphaTest")?"node_alphaTest":"u.factors.z")+") { discard; }"}
  let materialAO = mix(1.,tex5.r,u.factors.w)${k("ao")?" * clamp(node_ao,0.,1.)":""};
  ${h?`
  // G2.w = 0 for clear, 1 for unshadowed surfaces, 2 for receivers.
  return GeometryOutput(
    vec4f(surface.color,surface.metalness),
    vec4f(encodeNormal(n),surface.roughness,materialAO),
    vec4f(surface.emissive,1.+u.viewDir.w),
    encodeNormal(planeNormal)
  );`:`
  ${W==="full"?"shadowPixel = input.position.xyz;":""}
  let occlusion = materialAO${t==="hdr"?" * screenAO(vec2i(input.position.xy))":""};
  var rgb = surface.color;
  var light = Lighting(vec3f(0),vec3f(0),1.,0.);
  ${Yo(r.simple)}
  ${b==="depth"?"rgb = vec3f(1.-input.position.z);":""}
  ${b==="distance"?"rgb = vec3f(saturate((distance(input.world,u.reference.xyz)-u.reference.w)*u.range.x));":""}
  ${b==="normal"?"rgb = 0.5*n + 0.5;":""}
  ${b==="standard"?`
  light = ${d?`illuminateGlass(surface,input,n,planeNormal,front,occlusion,factors${r.filmGlass?",film":""})`:`illuminate(surface,input.world,u.eye.xyz-input.world,n,planeNormal,u.viewDir.w >= 1.,occlusion,input.position.xyz${f?",coat":""}${p?",specular":""}${m?",fabric":""}${g?",film":""}${v!==void 0?",diffuseRoughness,1.":""})`};
  ${y?`if (u.normal[3].z > 0.) {
    light.direct += baked * surface.color * (1. - surface.metalness) * (0.96 / PI);
  } else {
    light.indirect += baked * surface.color * (1. - surface.metalness) * (occlusion / PI)${f?" * coat.baseWeight":""};
  }`:""}
  rgb = light.direct + light.indirect + surface.emissive${f?" * coat.baseWeight":""};`:`
  if (u.flags.z == 7. || u.flags.z == 8. || u.flags.z == 14. || u.flags.z == 15. || ${b==="shadow"}) {
    for (var i=0u; i<u32(u.flags.y); i++) {
      let shadowInfo = getShadow(lights[i],input.world,planeNormal,u.viewDir.w >= 1.);
      light.visibility *= shadowInfo.x;
      light.level = max(light.level,shadowInfo.y);
    }
  }`}
  ${k("output")?"rgb = nodeFinal("+A("n")+","+P+",rgb,light.direct,light.indirect,light.visibility);":""}
  ${b==="shadow"?"base.a *= 1. - light.visibility;":""}
  ${W==="full"&&(b==="standard"||b==="basic"||b==="custom")?d?`if (u.flags.z == 0.) {
      // Reuse the snapshot contribution unchanged. Only the residual surface
      // needs camera attenuation and the missing fraction of in-scattering.
      let medium = fogTransport(input.world-u.eye.xyz,u.eye,u.viewDir.xyz);
      rgb = rgb*medium.a + snapshotRadiance*(1.-medium.a) + medium.rgb*(1.-snapshotWeight);
    }`:"if (u.flags.z == 0.) { rgb = applyFog(rgb,input.world-u.eye.xyz,u.eye,u.viewDir.xyz); }":""}
  ${C?"var resultColor = vec4f(rgb,select(1.,base.a,u.flags.w > 0.));":`var resultColor = outputColor(vec4f(rgb,base.a),surface,light,n,planeNormal,input.position.z,occlusion,
    ${t==="legacy"&&b!=="depth"&&b!=="distance"?"u.environment.z":"1."});`}
  ${c?"resultColor.a = coverageAA;":""}
  ${r.premultiply&&!n?"resultColor=vec4f(resultColor.rgb*resultColor.a,resultColor.a);":""}
  ${n==="weighted"?`let opacity = clamp(resultColor.a,0.,1.);
  let near = 1. - input.position.z;
  let weight = max(0.01,opacity) * (0.1 + 8. * near * near * near);
  return WeightedOutput(vec4f(resultColor.rgb,1.) * (opacity * weight),opacity);`:n?`let pixel = vec2i(input.position.xy);
  if (resultColor.a <= 0. || input.position.z >= textureLoad(opaqueDepth,pixel,0)
      || input.position.z ${n==="peel"?"<=":"<"} textureLoad(previousDepth,pixel,0)) { discard; }
  return vec4f(resultColor.rgb,min(1.,resultColor.a));`:t==="acesDisplay"?`
  let c = max(resultColor.rgb*u.environment.z,vec3f(0.));
  let mapped = saturate(${Nr});
  let srgb = select(1.055 * pow(mapped,vec3f(1./2.4))-0.055,12.92*mapped,mapped<=vec3f(0.0031308));
  return vec4f(srgb,resultColor.a);`:t==="aces"?`
  // Match the rgba16float store and load before exposure, even on f32-only devices.
  let c = max(quantizeToF16(resultColor.rgb)*u.environment.z,vec3f(0.));
  return vec4f(saturate(${Nr}),1.);`:i?"return SceneOutput(resultColor,vec4f(n,1.));":"return resultColor;"}`}
}`}
`}function Rn(r){return`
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
`}const al=Rn(!1),ol=`
${wn}
@group(1) @binding(0) var<storage,read> pose: PoseData;
@group(1) @binding(1) var<storage,read> joints: array<mat4x4f>;
@group(1) @binding(2) var<storage,read> deformData: array<vec4f>;
@group(1) @binding(3) var<storage,read> priorPose: PoseData;
@group(1) @binding(4) var<storage,read> priorJoints: array<mat4x4f>;
${Dr("deformCurrent","pose","joints")}
${Dr("deformPrior","priorPose","priorJoints")}
`;function cl(r,e,t){const s=(r?.alphaTest??0)>0,i=r?.vertexExtension||s,n=t?2:1,a=o=>{const c=t?(o?"deformPrior":"deformCurrent")+"(index,local,vec3f(0.),vec4f(0.)).position":"local";return r?ls(r,c,"uv",o?"surface.prior":"surface.current"):c};return`
${Rn(e)}
${t?ol:""}
${r&&i?`
${cs(r)}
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
${ds}`:""}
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
`}const Cf=cl(void 0,!1,!1),jf=`
${Ve.wgsl}
@group(0) @binding(0) var<uniform> meshParams: Params;
${ns}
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
}`;function Gf(r,e=!1,t=!1){const s=r.transparent||r.alphaTest>0;return`
${cs(r)}
${e?zn(5):""}
struct UV { row0: vec4f, row1: vec4f }
struct Coverage { map: UV, mask: UV, factors: vec4f, ${r.vertexExtension?"vertexUser:array<vec4f,8>,":""} }
@group(0) @binding(0) var<uniform> u: Coverage;
${s?`
@group(0) @binding(1) var colorTex: texture_2d<f32>;
@group(0) @binding(2) var colorSampler: sampler;
@group(0) @binding(3) var maskTex: texture_2d<f32>;
@group(0) @binding(4) var maskSampler: sampler;
${ds}`:""}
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
  let local = ${ls(r,"point","uv","u.vertexUser")};
  return Out(mat4x4f(c0,c1,c2,c3) * vec4f(local,1), slot+1u, ${t?"vec4f(tile.xy+uv.xy*tile.zw,uv.zw)":"uv"}, opacity${e?", local":""});
}
@fragment fn fs(in: Out) -> @location(0) u32 {
  ${s?`let base = textureSample(colorTex,colorSampler,transformUV(in.uv,u.map));
  let mask = textureSample(maskTex,maskSampler,transformUV(in.uv,u.mask));
  let alpha = in.alpha * base.a * mask[u32(u.mask.row1.w)];
  if (alpha < u.factors.y || min(1.,alpha) <= u.factors.z) { discard; }`:""}
  ${e?"if (outsideSection(in.id - 1u,in.sectionPoint)) { discard; }":""}
  return in.id;
}`}function Nf(r){if(r!==void 0&&(!Number.isFinite(r)||r<0||r>1))throw new RangeError("transparentThreshold must be between 0 and 1")}function Ff({geometry:r,material:e},t){const s=new Float32Array(20);for(const i of[e.map,e.alphaMap]){if(!i)continue;const n=r.getAttribute(i.channel===1?"uv1":"uv");if(i.channel!==0&&i.channel!==1||!n||n.itemSize<2||n.count!==r.getAttribute("position")?.count)throw new Error("Invalid pick UV set "+i.channel)}if(e.map&&e.writeUVTransform(e.map,s),e.alphaMap&&e.writeUVTransform(e.alphaMap,s,8,"rgba".indexOf(e.alphaMapChannel)),s.set([e.opacity,e.alphaTest,e.transparent?t:-1,Number(e.vertexColors)],16),!s.every(Number.isFinite))throw new RangeError("Invalid pick coverage parameters");return s}function ai(r){return[r.allocationKey,r.samplerKey,r.preserveAlphaCoverage,r.channel,r.offset.x,r.offset.y,r.center.x,r.center.y,r.rotation,r.uvTransformMode,r.repeat.x,r.repeat.y].join(":")}function Vf(r,e){const t=new Map,s=new Map,i=new Map,n=r.map(({mesh:o,geometry:c,material:l,group:u})=>{l instanceof ke&&!t.has(l)&&t.set(l,Ve.write(l.bindings.values)),i.has(l)||i.set(l,l.version);for(const P of[l.map,l.alphaMap])P&&!s.has(P)&&s.set(P,ai(P));const h=l instanceof ke?l.windEpoch:void 0,f=o instanceof Pe?o:null,p=f?.instanceVersion,d=c.version,m=c.getAttribute("uv"),g=c.getAttribute("uv1"),v=c.getAttribute("color"),y=m?.version,x=g?.version,b=v?.version,w=c.getAttribute("position"),z=w?.version,S=c.index?.version,k=o.morphTargetInfluences.length?o.morphTargetInfluences.slice():void 0,{start:M,count:A}=c.drawRange,O=o.poseVersion,$=o.clipping;return()=>l instanceof ke&&h!==l.windEpoch||o.clipping!==$||o.getMaterialAt(u?.materialIndex??0)!==l||o.geometry!==c||c.version!==d||c.drawRange.start!==M||c.drawRange.count!==A||o.poseVersion!==O||f?.instanceVersion!==p||m?.version!==y||g?.version!==x||v?.version!==b||w?.version!==z||c.index?.version!==S||(k?.length??0)!==o.morphTargetInfluences.length||!!k?.some((P,G)=>o.morphTargetInfluences[G]!==P)}),a=Array.from(s.keys(),o=>o.onDispose(e));return{stale(){for(const[o,c]of s)if(ai(o)!==c)return!0;for(const[o,c]of i)if(o.version!==c)return!0;for(const[o,c]of t)if(!o.supportsLeafVelocity||Ve.write(o.bindings.values).some((l,u)=>l!==c[u]))return!0;return n.some(o=>o())},dispose(){for(const o of a)o()}}}const ll=new Be(1053981),Pt=En.slots;function kr(r,e,t,s){const i=e==="diffuseRoughnessMap",n=r[e];if(!n||r.iridescence&&e==="thicknessMap"&&!r.thickness){s.fill(0),i&&(s[3]=-1,s[7]=r.diffuseRoughness);return}const a=t.getAttribute(n.channel?"uv1":"uv");if(n.channel!==0&&n.channel!==1||!a||a.itemSize<2)throw new Error(e+" 缺少可用 UV 集 "+n.channel);const o=i?"diffuse":e.startsWith("iridescence")?"filmMaps":"maps";Mi(r,n,s,0,"TransmissionParams."+o+"."+e,i?r.diffuseRoughness:1)}function Wf(r){if(r.iridescence&&xn(r),r.transparent||!r.depthTest||!r.depthWrite||!r.colorWrite)throw new Error("透射需要独立队列，关闭 transparent 并启用深度测试、深度写入与颜色写入");const{r:e,g:t,b:s}=r.specularColor;if(r.ior<1||r.lightMap||r.clearcoat||r.sheen||r.anisotropy||r.specularIntensity!==1||e!==1||t!==1||s!==1||r.specularColorMap||r.specularIntensityMap||r.extension&&!Rr(r.extension))throw new Error("透射需要 IOR ≥ 1，暂不支持 lightMap、清漆、织物、各向异性、自定义表面或非默认镜面层");const i=r.attenuationColor;if(![i.r,i.g,i.b].every(n=>n>=0&&n<=1))throw new RangeError("Invalid attenuationColor")}class qf{constructor(){this.records=new WeakMap,this.maps=Bt.map(()=>new Float32Array(8)),this.diffuse=new Float32Array(8),this.filmMaps=Ge.map(()=>new Float32Array(8))}release(e){this.records.delete(e)}get(e,t,s){const{r:i,g:n,b:a}=e.attenuationColor,o=s.background??ll,c=s.backgroundIntensity,l=(e.ior-1)*.025*e.dispersion,u=Math.max(1,e.ior-l),h=Math.min(34028234663852886e22,e.ior+l),f=1/e.attenuationDistance,p=this.maps;for(let z=0;z<Bt.length;z++)kr(e,Bt[z],t,p[z]);const d=e.diffuseRoughness>0,m=this.diffuse;d&&kr(e,"diffuseRoughnessMap",t,m);const g=e.iridescence>0,v=this.filmMaps;if(g){d||m.fill(0);for(let z=0;z<Ge.length;z++)kr(e,Ge[z],t,v[z])}const y=g?Mt:d?sr:at,x=this.records.get(e);if(x?.bytes.byteLength===y.size){const z=x.words;if(Lt(z,fl,e.transmission,e.thickness,e.ior,f)&&Lt(z,ul,i,n,a,u)&&Lt(z,dl,o.r*c,o.g*c,o.b*c,h)&&oi(z,p)&&(!(d||g)||An(z,gl,m))&&(!g||Lt(z,ml,e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum)&&oi(z,v,vl)))return x.bytes}const b={optics:[e.transmission,e.thickness,e.ior,f],attenuation:[i,n,a,u],maps:p,background:[o.r*c,o.g*c,o.b*c,h]},w=y.write(g?{...b,diffuse:m,filmMaps:v,film:[e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum]}:d?{...b,diffuse:m}:b);return this.records.set(e,{bytes:w,words:new Float32Array(w.buffer)}),w}bind(e,t,s,i,n,a,o,c){const l=this.get(e,t,s),u=Bn.slots,h=c||e.diffuseRoughness?Tt.length:Bt.length;for(let f=0;f<h;f++){const p=c?.indexOf(f)??-1,d=p<0?Tt[f]:Ge[p],g=d==="diffuseRoughnessMap"&&!e.diffuseRoughness||c&&d==="thicknessMap"&&!e.thickness?null:e[d];o.push({binding:u[Tt[f]].binding,resource:n.get(g,!1,d)},{binding:u[In[f]].binding,resource:n.sampler(g)})}o.push({binding:Pt.glass.binding,resource:a.upload(e,l)},{binding:Pt.opaqueColor.binding,resource:i.color},{binding:Pt.opaqueDepth.binding,resource:i.depth},{binding:Pt.sceneSampler.binding,resource:i.sampler})}}const[fl,ul,hl,dl]=at.fields.map(r=>r.offset/4),pl=at.fields[2].stride/4,gl=sr.fields[4].offset/4,ml=Mt.fields[5].offset/4,vl=Mt.fields[6].offset/4;function Lt(r,e,t,s,i,n){return Object.is(r[e],Math.fround(t))&&Object.is(r[e+1],Math.fround(s))&&Object.is(r[e+2],Math.fround(i))&&Object.is(r[e+3],Math.fround(n))}function An(r,e,t){for(let s=0;s<t.length;s++)if(!Object.is(r[e+s],t[s]))return!1;return!0}function oi(r,e,t=hl){for(let s=0;s<e.length;s++)if(!An(r,t+s*pl,e[s]))return!1;return!0}const Pn={arrayStride:48,attributes:[{shaderLocation:6,offset:16,format:"float32x2"}]};function Ln(r){return`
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
`}const ci=Ln(!1),$n=Ln(!0),li=Jn,Mr=new WeakMap;class On{constructor(e){this.device=e,this.textures=[],this.storage=[],this.bytes=0,this.allocations=0,this.reservationPeak=0,this.peakBytes=0}static isTransient(e){return Mr.has(e)}bufferAt(e){return this.storage[e]}get trace(){return mt.get(this.device)}reserve(e,t,s,i=!0,n=1/0,a=[]){const o=Math.ceil(t/2),c=Math.ceil(s/2);let l=0;for(const{format:p,samples:d,half:m}of e){const g=li[p];if(!g)throw Error("未知附件格式 "+p);l+=(m?o*c:t*s)*g*d}for(const p of a){if(p.bytes>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("临时存储缓冲超过设备上限 "+p.bytes);l+=p.bytes}if(l>n)throw new RangeError("临时附件超出预算 "+l+" B / "+n+" B");const u=this.textures.slice(),h=this.storage.slice(),f=[];try{const p=e.map(({format:g,samples:v,half:y=!1})=>{const x=y?o:t,b=y?c:s,w=i?u.findIndex(S=>S.format===g&&S.sampleCount===v&&S.width===x&&S.height===b&&Mr.get(S)===y):-1;if(w>=0)return u.splice(w,1)[0];const z=Do(this.device,"transient",{size:[x,b],format:g,sampleCount:v,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return Mr.set(z,y),f.push(z),z}),d=a.map(({bytes:g})=>{const v=i?h.findIndex(x=>x.size===g):-1;if(v>=0)return h.splice(v,1)[0];const y=se(this.device,"transient",{size:g,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});return f.push(y),y}),m=u.reduce((g,v)=>g+v.width*v.height*v.sampleCount*li[v.format],0)+h.reduce((g,v)=>g+v.size,0);this.reservationPeak=l+m,this.peakBytes=Math.max(this.peakBytes,this.reservationPeak);for(const g of u)j(g);for(const g of h)j(g);return this.storage=d,this.textures=p,this.bytes=l,this.allocations+=f.length,p}catch(p){for(const d of f)j(d);throw p}}dispose(){for(const e of this.storage)j(e);this.storage=[];for(const e of this.textures)j(e);this.textures=[],this.bytes=0}}const yl={describe(r){return{width:r.width,height:r.height,format:r.format,samples:r.sampleCount,dimension:r.dimension,layers:r.depthOrArrayLayers,levels:r.mipLevelCount,transient:On.isTransient(r),sampleable:!!(r.usage&GPUTextureUsage.TEXTURE_BINDING),renderable:!!(r.usage&GPUTextureUsage.RENDER_ATTACHMENT)}},view(r,e){return e?r.createView({dimension:"2d",baseMipLevel:e.mip,mipLevelCount:1,baseArrayLayer:e.layer,arrayLayerCount:1}):r.createView()}};class wl extends Qn{constructor(){super(yl)}}class bl{constructor(){this.view=new xe,this.source=-1,this.version=-1,this.changes=0,this.still=0}reset(){this.source=-1,this.changes=this.still=0}select(e,t){return(this.source!==e.id||this.version!==e.instanceVersion)&&this.reset(),this.changes<2?"cpu":Math.floor(t/3)*e.count>=4e6?"indirect":"direct"}observe(e,t,s,i){const n=this.source===e.id&&!t.elements.every((a,o)=>a===this.view.elements[o]);this.view.copy(t),this.source=e.id,this.version=e.instanceVersion,s?(this.changes=n&&i?Math.min(2,this.changes+1):0,this.still=0):n?this.still=0:++this.still>=8&&this.reset()}}const xl=`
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
}`;function Un(r,e){const t=Math.ceil(Math.log2(Math.max(1,r)));return e*t*(t+1)/2}class zl{constructor(e){this.device=e,this.layout=e.createBindGroupLayout({entries:[0,1,2,3,4].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:t===0||t===4?"uniform":t===2?"storage":"read-only-storage",hasDynamicOffset:t===4}}))}),this.pipeline=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[this.layout]}),compute:{module:e.createShaderModule({code:xl,label:"Visible instance ordering"}),entryPoint:"main"}})}get bytes(){return this.stages?.size??0}encode(e,t,s){const i=this.device.limits.minUniformBufferOffsetAlignment,n=Un(s,i);if(!n)return;if(!this.stages||this.stages.size<n){j(this.stages),this.stages=se(this.device,"parameters",{size:n,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const l=new Uint32Array(this.stages.getMappedRange());let u=0;for(let h=1;h<s;h*=2)for(let f=h;f>=1;f/=2)l.set([h,f],u),u+=i/4;this.stages.unmap()}const a=[...t,{buffer:this.stages,size:8}].map((l,u)=>({binding:u,resource:l})),o=this.device.createBindGroup({layout:this.layout,entries:a}),c=e.beginComputePass({label:"Back-to-front visible slots"});c.setPipeline(this.pipeline);for(let l=0;l<n;l+=i)c.setBindGroup(0,o,[l]),c.dispatchWorkgroups(Math.ceil(s/128));c.end()}dispose(){j(this.stages),this.stages=void 0}}const tt=128,Ce=tt/32,Dt=48,Tn=32,Dn=`
struct Record { x:vec4f, y:vec4f, z:vec4f, tint:vec4f }
@group(0) @binding(0) var<uniform> view: mat4x4f;
@group(0) @binding(1) var<storage,read> records: array<Record>;
`,Cn=Dn+`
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
`,Sl=r=>Dn+`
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

// Same mesh-local instance AABB as the CPU tree. Expand by the absolute
// dot-product terms before testing each clip plane, including cancellation.
fn visible(r: Record) -> bool {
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
  let pad = error * vec3f(dot(abs(r.x),span),dot(abs(r.y),span),dot(abs(r.z),span));
  let lo = vec3f(dot(min(x,u),one),dot(min(y,v),one),dot(min(z,w),one)) - pad;
  let hi = vec3f(dot(max(x,u),one),dot(max(y,v),one),dot(max(z,w),one)) + pad;
  let extent = max(abs(lo),abs(hi));
  let bias = error * (abs(view[0])*extent.x + abs(view[1])*extent.y + abs(view[2])*extent.z + abs(view[3]));
  var lowOutside = vec3<bool>(true);
  var highOutside = vec3<bool>(true);
  for (var i=0u; i<8u; i++) {
    let p = select(lo,hi,(vec3u(i) & vec3u(1,2,4)) != vec3u(0));
    let clip = view * vec4f(p,1.);
    let far = clip.w + bias.w;
    lowOutside = lowOutside & (clip.xyz + bias.xyz < vec3f(-far,-far,0.));
    highOutside = highOutside & (clip.xyz - bias.xyz > vec3f(far));
  }
  return !any(lowOutside | highOutside);
}

// Each bit belongs to one source ID. Atomic OR never determines draw order.
// WGSL workgroup variables start at zero, including for a partial last group.
var<workgroup> masks: array<atomic<u32>, ${Ce}>;
var<workgroup> occluded: atomic<u32>;
@compute @workgroup_size(${tt})
fn classify(@builtin(global_invocation_id) id:vec3u, @builtin(local_invocation_index) lane:u32,
    @builtin(workgroup_id) group:vec3u) {
  var keep = false;
  if (batch.keep != 0u && id.x < batch.count) { keep = visible(records[id.x]); }
  var hidden = false;
  ${r?`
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
    for (var i=0u; i<${Ce}u; i++) { total += countOneBits(atomicLoad(&masks[i])); }
    let rejected = atomicLoad(&occluded);
    if (batch.groups == 1u) { writeCommand(total,rejected); }
    else { scratch[group.x] = total | (rejected << 16u); }
  }
  if (batch.groups > 1u) {
    if (lane < ${Ce}u) {
      scratch[batch.groups + group.x*${Ce}u + lane] = atomicLoad(&masks[lane]);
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

@compute @workgroup_size(${tt})
fn scatter(@builtin(global_invocation_id) id:vec3u, @builtin(workgroup_id) group:vec3u) {
  if (id.x >= batch.count) { return; }
  let base = batch.groups + group.x*${Ce}u;
  let word = batch.groups + (id.x >> 5u);
  let bit = 1u << (id.x & 31u);
  let mask = scratch[word];
  if ((mask & bit) == 0u) { return; }
  var slot = scratch[group.x] + countOneBits(mask & (bit-1u));
  for (var i=base; i<word; i++) { slot += countOneBits(scratch[i]); }
  if (slot < batch.capacity) { ids[slot] = id.x; }
}
`;function fi(r,e){if(!r.length||tt>e.maxComputeWorkgroupSizeX||tt>e.maxComputeInvocationsPerWorkgroup||Ce*4+16>e.maxComputeWorkgroupStorageSize||e.maxStorageBuffersPerShaderStage<4||(e.maxStorageBuffersInVertexStage??3)<3||e.maxUniformBuffersPerShaderStage<2||e.maxUniformBufferBindingSize<64)return;const t=e.minUniformBufferOffsetAlignment??256,s=e.minStorageBufferOffsetAlignment??256,i=(u,h)=>Math.ceil(u/h)*h;let n=0,a=0,o=0,c=0;const l=[];for(const{count:u,capacity:h,objectIndex:f}of r){if(u!==u>>>0||h!==h>>>0)return;const p=Math.max(1,Math.ceil(u/tt)),d=rr*Math.max(u,1),m=p===1?4:p*(1+Ce)*4,g=Math.max(1,h)*4;if(p>e.maxComputeWorkgroupsPerDimension||d>e.maxBufferSize||Math.max(d,g,m)>e.maxStorageBufferBindingSize)return;const v=n+a+o+c,y=i(n,t),x=i(a,s),b=i(o,s),w=i(c,s);n=y+Dt,a=x+m,o=b+g;const z=Tn+(f===void 0?0:4);if(z>e.maxStorageBufferBindingSize||(c=w+z,Math.max(n,a,o,c)>e.maxBufferSize))return;const S=n+a+o+c-v;l.push({groups:p,recordSize:d,paramOffset:y,scratchOffset:x,scratchSize:m,idOffset:b,idSize:g,commandOffset:w,commandSize:z,bytes:S})}return{params:n,scratch:a,ids:o,commands:c,slices:l}}class kl{constructor(e){this.device=e,this.draws=new Map,this.values=new Uint32Array(Dt/4),this.floats=new Float32Array(this.values.buffer),this.previous=[],this.uploadedBytes=0,this.pipelineSets=0,this.inputs=[],this.outputs=[]}bind(e,t,s,i){const n=e[t];if(n?.owner===s&&n.resources.length===i.length&&i.every((o,c)=>{const l=n.resources[c];return l.buffer===o.buffer&&l.offset===o.offset&&l.size===o.size}))return n.group;const a=this.device.createBindGroup({layout:s.getBindGroupLayout(0),entries:i.map((o,c)=>({binding:c,resource:o}))});return e[t]={owner:s,resources:i,group:a},a}get pipelineCount(){return+!!this.order+(this.kernels?.length??0)+(this.gatedKernels?.length??0)+this.draws.size}get bytes(){return(this.order?.bytes??0)+(this.params?.size??0)+(this.commands?.size??0)+(this.scratch?.size??0)+(this.ids?.size??0)}supported(e,t,s=1/0){return this.supportedBatches([{count:e,capacity:t}],s)}supportedBatches(e,t=1/0){const s=this.requiredBytes(e);return Number.isFinite(s)&&s<=t}requiredBytes(e,t=!1){const s=fi(e,this.device.limits);if(!s)return 1/0;const i=(a,o)=>a?.size===o?0:o,n=t?Un(e[0].count,this.device.limits.minUniformBufferOffsetAlignment):0;return this.bytes+(n>(this.order?.bytes??0)?n:0)+i(this.ids,s.ids)+i(this.commands,s.commands)+i(this.scratch,s.scratch)+i(this.params,s.params)}createKernels(e=!1){const t=this.device,s=["uniform","read-only-storage","uniform","storage","storage","storage"];e&&s.push("read-only-storage");const i=t.createBindGroupLayout({entries:s.map((o,c)=>({binding:c,visibility:GPUShaderStage.COMPUTE,buffer:{type:o}}))}),n=t.createPipelineLayout({bindGroupLayouts:[i]}),a=t.createShaderModule({code:Sl(e),label:"Lumesh visibility"});return["classify","prefix","scatter"].map(o=>t.createComputePipeline({layout:n,compute:{module:a,entryPoint:o},label:"Lumesh visibility "+o}))}draw(e,t,s=!1,i=!1){const n=e+(i?"/sorted":"")+(t?"/reverse":"")+(s?"/cell":"");let a=this.draws.get(n);if(!a){const o=this.device.createShaderModule({code:s?$n:Cn,label:"Lumesh visible instances"});a=this.device.createRenderPipeline({layout:"auto",vertex:{module:o,entryPoint:"vertexMain",buffers:[{arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]},...s?[Pn]:[]]},fragment:{module:o,entryPoint:"fragmentMain",targets:[{format:e,blend:i?{color:{srcFactor:"constant",dstFactor:"one-minus-constant"},alpha:{srcFactor:"one",dstFactor:"zero"}}:void 0}]},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!i,depthCompare:t?"greater":"less"}}),this.draws.set(n,a)}return a}encode(e,t,s,i,n,a,o,c,l){return this.encodeBatches(e,[{records:t,box:i,count:n,capacity:a,first:o,length:c}],s,l)[0]}resize(e,t,s){if(e?.size===t)return e;const i=se(this.device,"compute",{size:t,usage:s});return j(e),i}encodeBatches(e,t,s,i,n=!1,a=!1){return this.encodeTables(e,t,s).map(({sources:o,outputs:c,...l},u)=>{a&&(this.order??=new zl(this.device),this.order.encode(e,[...o,...c],t[u].count),l.bytes+=this.order.bytes);const h=this.draw(i,n,t[u].cellMap,a),f=this.bind(this.outputs,u,h,[...o,...c]);return{...l,pipeline:h,group:f}})}encodeTables(e,t,s){const i=this.device,n=fi(t,i.limits);if(!n)throw new RangeError("Invalid visibility batch");const a=t.find(g=>g.perInstance)?.perInstance?.commands;for(const[g,v]of t.entries()){const{records:y,first:x,length:b,box:w}=v,z=v.perInstance??v.occlusion;if(z){const{commands:A,index:O}=z,$=v.perInstance?v.count:1;if(!Number.isSafeInteger(O)||O<0||(O+$)*20>A.size||(v.perInstance?v.occlusion||A!==a||i.limits.maxStorageBuffersPerShaderStage<5||A.size>i.limits.maxStorageBufferBindingSize||!(A.usage&GPUBufferUsage.STORAGE):!(A.usage&GPUBufferUsage.COPY_SRC)))throw new RangeError("Invalid visibility test range")}const S=v.view??s;if(!(y.usage&GPUBufferUsage.STORAGE)||y.size<n.slices[g].recordSize||!(S.usage&GPUBufferUsage.UNIFORM)||S.size<64||x!==x>>>0||b!==b>>>0)throw new RangeError("Invalid visibility batch");const{min:k,max:M}=w;if(w.isEmpty()||![k.x,k.y,k.z,M.x,M.y,M.z].every(A=>Number.isFinite(Math.fround(A))))throw new RangeError("Invalid visibility bounds")}const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC;(this.params?.size!==n.params||this.commands?.size!==n.commands)&&(this.previous.length=0);const c=this.params=this.resize(this.params,n.params,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),l=this.commands=this.resize(this.commands,n.commands,o|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST),u=this.scratch=this.resize(this.scratch,n.scratch,GPUBufferUsage.STORAGE),h=this.ids=this.resize(this.ids,n.ids,o),f=a?this.gatedKernels??=this.createKernels(!0):this.kernels??=this.createKernels();this.inputs.length=t.length,this.outputs.length>t.length&&(this.outputs.length=t.length),this.uploadedBytes=0;const p=t.map(({box:g,records:v,view:y,count:x,capacity:b,first:w,length:z,occlusion:S,perInstance:k,objectIndex:M},A)=>{const{groups:O,recordSize:$,paramOffset:P,scratchOffset:G,scratchSize:_,idOffset:W,idSize:ae,commandOffset:C,commandSize:V,bytes:J}=n.slices[A],{min:Q,max:T}=g;this.floats.set([Q.x,Q.y,Q.z],0),this.floats.set([T.x,T.y,T.z],4),this.values[3]=x,this.values.set([b,w,z,O,k?k.index+2:1],7);const ie=this.previous[A],re=ie??(this.previous[A]={words:new Uint32Array(this.values.length),offset:C});let ce=!ie;const q=S?11:12;for(let Oe=0;!ce&&Oe<q;Oe++)ce=re.words[Oe]!==this.values[Oe];ce&&(i.queue.writeBuffer(c,P,this.values),re.words.set(this.values),this.uploadedBytes+=Dt),S&&(re.words[11]=0,e.copyBufferToBuffer(S.commands,20*S.index+4,c,P+44,4)),M!==void 0&&(re.offset!==C||re.row!==M)&&(this.values[0]=M,i.queue.writeBuffer(l,C+Tn,this.values,0,1),this.uploadedBytes+=4),re.row=M,re.offset=C;const Y=[{buffer:y??s,size:64},{buffer:v,size:$}],pe=[{buffer:h,offset:W,size:ae},{buffer:l,offset:C,size:V}];return this.bind(this.inputs,A,f[0],[...Y,{buffer:c,offset:P,size:Dt},{buffer:u,offset:G,size:_},...pe,...a?[{buffer:a}]:[]]),{sources:Y,outputs:pe,commands:l,ids:h,commandOffset:C,idOffset:W,bytes:J}}),d=e.beginComputePass({...We(e,"visibility"),label:"Lumesh visibility"});this.pipelineSets=0;let m;for(const[g,v]of this.inputs.entries()){d.setBindGroup(0,v.group);for(const[y,x]of f.entries())if(m!==x&&(d.setPipeline(x),m=x,this.pipelineSets++),d.dispatchWorkgroups(y===1?1:n.slices[g].groups),n.slices[g].groups===1)break}return d.end(),p}dispose(){this.order?.dispose(),this.order=void 0,j(this.params),j(this.commands),j(this.scratch),j(this.ids),this.params=this.commands=this.scratch=this.ids=void 0,this.kernels=void 0,this.gatedKernels=void 0,this.draws.clear(),this.previous.length=0,this.inputs.length=this.outputs.length=this.pipelineSets=0,this.uploadedBytes=0}}function Ml(r,e){return Number.isSafeInteger(r)&&r>0&&Number.isSafeInteger(e)&&e>0}function El(r,e,t,s,i,n,a,o){return r=Math.max(0,r),e=Math.max(0,e),t=Math.min(n,t),s=Math.min(a,s),r>=t||e>=s||i>1?null:{left:r,top:e,right:t,bottom:s,nearest:o?1-i:i}}const Ke=2**-126,ui=2**-23;function jn(r,e,t,s,i=!1){if(!Ml(t,s)||r.isEmpty()||e.length<16)return null;const n=$=>$>0&&$<Ke?0:Math.min($,Math.fround($)),a=$=>-n(-$),{min:o,max:c}=r,l=n(o.x),u=n(o.y),h=n(o.z),f=a(c.x),p=a(c.y),d=a(c.z),m=Math.max(-l,f),g=Math.max(-u,p),v=Math.max(-h,d);for(let $=0;$<16;$++)if(!Number.isFinite(e[$])||e[$]!==0&&Math.abs(e[$])<Ke)return null;const y=$=>{const P=Math.abs(e[$])*m+Math.abs(e[4+$])*g+Math.abs(e[8+$])*v+Math.abs(e[12+$]),G=8*ui*P+16*Ke;return Number.isFinite(Math.fround(P+G))?G:1/0},x=y(0),b=y(1),w=y(2),z=y(3);if(!Number.isFinite(x+b+w+z))return null;let S=t,k=s,M=0,A=0,O=1/0;for(let $=0;$<8;$++){const P=$&1?f:l,G=$&2?p:u,_=$&4?d:h,W=e[3]*P+e[7]*G+e[11]*_+e[15],ae=e[2]*P+e[6]*G+e[10]*_+e[14],C=W-z,V=W+z,J=i?C-(ae+w):ae-w;if(!(J>Ke&&C>Ke))return null;const Q=e[0]*P+e[4]*G+e[8]*_+e[12],T=e[1]*P+e[5]*G+e[9]*_+e[13],ie=(Q-x)/(Q-x<0?C:V),re=(Q+x)/(Q+x>0?C:V),ce=(T-b)/(T-b<0?C:V),q=(T+b)/(T+b>0?C:V);S=Math.min(S,Math.floor((1+ie)*t/2)-1),M=Math.max(M,Math.ceil((1+re)*t/2)+1),k=Math.min(k,Math.floor((1-q)*s/2)-1),A=Math.max(A,Math.ceil((1-ce)*s/2)+1),O=Math.min(O,J/V*(1-4*ui))}return O<Ke?null:El(S,k,M,A,O,t,s,i)}const hi=new WeakMap;function Bl(r){const e=r.instanceBoundsVersion,t=hi.get(r);if(t?.revision===e)return t.box;const s=r.geometry.boundingBox;if(!s||!r.boundingBox||r.boundingBox.isEmpty())return null;const{min:i,max:n}=s,a=Math.max(Math.abs(i.x),Math.abs(n.x)),o=Math.max(Math.abs(i.y),Math.abs(n.y)),c=Math.max(Math.abs(i.z),Math.abs(n.z));let l=0;const u=r.records;for(let p=0;p<u.length;p+=16)for(let d=p;d<p+12;d+=4)l=Math.max(l,Math.abs(u[d])*a+Math.abs(u[d+1])*o+Math.abs(u[d+2])*c+Math.abs(u[d+3]));const h=l*8*2**-23+16*2**-126,f=Number.isFinite(Math.fround(l+h))?r.boundingBox.clone():null;if(f){const{min:p,max:d}=f;p.set(p.x-h,p.y-h,p.z-h),d.set(d.x+h,d.y+h,d.z+h)}return hi.set(r,{revision:e,box:f}),f}function Il(r,e,t,s,i,n,a,o=!1){const{min:c,max:l}=r;if(r.isEmpty())return null;const u=h=>h===0||Math.abs(h)>=2**-126;if(!u(c.x)||!u(c.y)||!u(c.z)||!u(l.x)||!u(l.y)||!u(l.z))return null;for(let h=0;h<3;h++){const f=t+4*h,p=e[f],d=e[f+1],m=e[f+2],g=e[f+3];if(!u(p)||!u(d)||!u(m))return null;const v=c.x*p,y=l.x*p,x=c.y*d,b=l.y*d,w=c.z*m,z=l.z*m,S=Math.max(Math.abs(v),Math.abs(y))+Math.max(Math.abs(x),Math.abs(b))+Math.max(Math.abs(w),Math.abs(z))+Math.abs(g),k=S*8*2**-23+16*2**-126;if(!Number.isFinite(Math.fround(S+k)))return null;const M=h===0?"x":h===1?"y":"z";a.min[M]=Math.min(v,y)+Math.min(x,b)+Math.min(w,z)+g-k,a.max[M]=Math.max(v,y)+Math.max(x,b)+Math.max(w,z)+g+k}return jn(a,s,i,n,o)}function Rl(r,e,t,s,i,n,a,o){const{width:c,height:l}=t,u=[],h=[];if(s.forEach((b,w)=>(b.occluder?u:h).push(w)),!u.length||!h.length)return;const f=h.reduce((b,w)=>b+s[w].mesh.count,0),p=o&&s[0].requestInstances&&r.supported(c,l,f,i);if(!p&&!r.supported(c,l,h.length,i))return;const d=[],m=[],g=new ea;for(const b of h){const{mesh:w}=s[b],z=n(b);if(m.push(d.length),p){const S=w.geometry.boundingBox;for(let k=0;k<w.count;k++){const M=Il(S,w.records,k*16,z,c,l,g);d.push({rect:M,indexed:!0,count:1,first:0})}}else{const S=Bl(w),k=S?jn(S,z,c,l):null;d.push({rect:k,indexed:!0,count:1,first:0})}}const v=e.beginRenderPass({...We(e,"hizDepth"),colorAttachments:[],depthStencilAttachment:{view:t.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const b of u)a(v,b);v.end();const y=r.encode(e,t,d),x=new Map;return h.forEach((b,w)=>{s[b].hiZ=!0,s[b].perInstance=p,x.set(b,{commands:y,index:m[w]})}),{flags:x,perInstance:p,walls:u.length,passes:r.builtLevels?["hizDepth","hizBuild","hizTest"]:["hizDepth","hizTest"]}}const Al=new Be(1053981),$t=8*2**-23,Re=1024,ms=[0,0,0];function Gn(r){const e=r.matrixWorld.elements;return Math.max(Math.abs(e[12]),Math.abs(e[13]),Math.abs(e[14]))<=Re?ms:[Math.round(e[12]),Math.round(e[13]),Math.round(e[14])]}function _f(r,e){if(!r.length)return!1;const t=r[0].geometry;if(t.getAttribute("color")?.itemSize===4)return!1;const s=e.matrixWorld.elements,i=Gn(r[0]),[n,a,o]=i;if(Math.max(Math.abs(s[12]-n),Math.abs(s[13]-a),Math.abs(s[14]-o))>Re)return!1;for(const c of r){if(c.geometry!==t||c.material.opacity!==1)return!1;if(c.mesh instanceof Pe){const{color:h,vertexColors:f}=c.material;if(r.length!==1||f||h.r!==1||h.g!==1||h.b!==1)return!1;if(i!==ms){const{min:p,max:d}=c.bounds;if(p.x<n-Re||d.x>n+Re||p.y<a-Re||d.y>a+Re||p.z<o-Re||d.z>o+Re)return!1}}const l=c.matrixWorld,u=l.elements;if(!l.isAffine()||!(l.determinant()>0)||Math.max(Math.abs(u[12]-n),Math.abs(u[13]-a),Math.abs(u[14]-o))>Re)return!1}return!0}class Pl{constructor(){this.frustum=new zs,this.active=new zs,this.hierarchy={intersectsBox:e=>this.active.intersectsBox(e,$t)},this.volume={intersectsBox:e=>this.frustum.intersectsBox(e,$t)},this.view=new xe,this.source=-1,this.spatialRevision=-1,this.treeRevision=-1,this.full=!1,this.ids=[],this.nextSlot=0,this.singles=0,this.scans=0,this.remapped=!1,this.collect=e=>{const t=this.nextSlot++;this.singles++,this.ids[t]!==e&&(this.remapped=!0,this.ids[t]=e)},this.collectRange=(e,t,s)=>{for(const n of this.active.planes)if(!this.inside(e,n))return!1;const i=this.nextSlot;if(this.ids[i]!==t||this.ids[i+s-1]!==t+s-1){this.remapped=!0;for(let n=0;n<s;n++)this.ids[i+n]=t+n}return this.nextSlot+=s,!0},this.data=new Float32Array(0)}inside(e,{normal:t,constant:s}){const{min:i,max:n}=e,a=t.x*(t.x<0?n.x:i.x),o=t.y*(t.y<0?n.y:i.y),c=t.z*(t.z<0?n.z:i.z),l=$t*(Math.abs(a)+Math.abs(o)+Math.abs(c)+Math.abs(s));return a+o+c+s>l}copy(e,t){const s=this.ids[t]*16;for(let i=0;i<16;i++)this.data[t*16+i]=e[s+i]}slotOf(e){if(this.inverse)return this.inverse[e]-1;let t=0,s=this.ids.length;const i=this.ids[0];if(s&&this.ids[s-1]===i+s-1)return e>=i&&e<i+s?e-i:-1;for(;t<s;){const n=t+s>>>1;this.ids[n]<e?t=n+1:s=n}return this.ids[t]===e?t:-1}recheckVolume(e){const t=e.instanceChangedAxes,s=e.boundingBox;if(!s||s.isEmpty())return this.volume;let i=!1;for(const n of this.frustum.planes)if(this.active.planes.includes(n)){const a=n.normal;(t&1&&a.x!==0||t&2&&a.y!==0||t&4&&a.z!==0)&&(i=!0)}else if(!this.inside(s,n))return this.volume;return i?this.hierarchy:null}pack(e,t,s){const i=this.source!==e.id||!t.elements.every((f,p)=>f===this.view.elements[p]),n=this.ids.length;if(this.treeRevision!==e.instanceTreeVersion&&(this.inverse=void 0),!i&&!this.inverse&&s&&s.length>=256&&e.count<=262144&&this.treeRevision===e.instanceTreeVersion&&n&&this.ids[n-1]!==this.ids[0]+n-1){this.inverse=new Int32Array(e.count);for(let f=0;f<n;f++)this.inverse[this.ids[f]]=f+1}let a;const o=!i&&!this.full&&this.spatialRevision!==e.instanceBoundsVersion&&this.treeRevision===e.instanceTreeVersion,c=o&&this.spatialRevision+1===e.instanceBoundsVersion?this.recheckVolume(e):this.volume;if(!c)this.spatialRevision=e.instanceBoundsVersion;else if(o&&s?.length){a=[];for(const f of s){const p=this.slotOf(f);if(e.intersectsInstance(f,c)!==p>=0){a=void 0;break}p>=0&&a.push(p)}a&&(this.spatialRevision=e.instanceBoundsVersion)}if(i||this.spatialRevision!==e.instanceBoundsVersion){this.frustum.setFromProjectionMatrix(t);const f=e.boundingBox;this.active.planes.length=0;for(const m of this.frustum.planes)(!f||f.isEmpty()||!this.inside(f,m))&&this.active.planes.push(m);const p=!this.active.planes.length;if(this.hierarchy.axisPlane=void 0,this.active.planes.length===1&&f&&!f.isEmpty()){const{normal:{x:m,y:g,z:v},constant:y}=this.active.planes[0];if(+(m!==0)+ +(g!==0)+ +(v!==0)==1){const x=m||g||v,b=(m?0:g?1:2)+(x<0?0:3);this.hierarchy.axisPlane={offset:b,scale:x,constant:y,tolerance:$t}}}this.nextSlot=0,this.singles=0,this.remapped=this.source!==e.id||this.full!==p;const d=this.hierarchy.axisPlane;(i||this.treeRevision!==e.instanceTreeVersion||!d)&&(this.scans=0),d&&(d.scan=this.scans>0),p||e.queryInstances(this.hierarchy,this.collect,this.collectRange),d?.scan?this.scans=this.remapped||this.nextSlot!==n?0:this.scans-1:d&&e.count>=4096&&this.singles*3>=e.count&&(this.scans=15),(this.remapped||this.nextSlot!==this.ids.length)&&(this.inverse=void 0,s=null),this.ids.length=this.nextSlot,this.full=p,this.source=e.id,this.spatialRevision=e.instanceBoundsVersion,this.treeRevision=e.instanceTreeVersion,this.view.copy(t)}if(this.full)return{data:e.records,count:e.count,candidates:s??void 0};const l=this.ids.length,u=this.ids[0];if(l&&this.ids[l-1]===u+l-1){const f=a??[];if(!a&&s)for(const p of s)p>=u&&p<u+l&&f.push(p-u);return{data:e.records.subarray(u*16,(u+l)*16),count:l,candidates:s?f:void 0}}if(!s){this.data.length<l*16&&(this.data=new Float32Array(l*16));for(let f=0;f<l;f++)this.copy(e.records,f);return{data:this.data,count:l,candidates:void 0}}const h=a??[];if(!a)for(const f of s){const p=this.slotOf(f);p>=0&&h.push(p)}for(const f of h)this.copy(e.records,f);return{data:this.data,count:l,candidates:h}}}class Ll{constructor(e,t){this.device=e,this.view=new xe,this.relative=new xe,this.viewData=new Float32Array(16),this.previousView=new Uint32Array(16),this.data=new Float32Array(0),this.previous=new Uint32Array(0),this.valid=0,this.sourceId=-1,this.revision=0,this.tints=new Wo,this.viewBuffer=se(e,"parameters",{size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.viewBuffer}}]})}get bytes(){return this.viewBuffer.size+(this.buffer?.size??0)}pack(e,t,s){this.data.length<e.length*16&&(this.data=new Float32Array(e.length*16));const i=this.data;for(let n=0;n<e.length;n++){const{matrixWorld:a,material:o}=e[n],c=a.elements,l=n*16;for(let u=0;u<3;u++){const h=l+u*4;i[h]=c[u],i[h+1]=c[u+4],i[h+2]=c[u+8],i[h+3]=c[u+12]-t[u]}this.tints.write(o,i,l+12,s)}return i}cards(e,t,s){const i=e.count*16;this.data.length<i&&(this.data=new Float32Array(i));const n=this.data,a=e.records,o=t.clone(),c=new xe;if(!o.tryInvert())throw new RangeError("Invalid billboard transform");for(let l=0;l<e.count;l++){const u=l*16;e.getMatrixAt(l,c).premultiply(t);const{opacity:h}=e.face(l,t,s,c),f=c.premultiply(o).elements;for(let p=0;p<3;p++){const d=u+4*p;n[d]=f[p],n[d+1]=f[p+4],n[d+2]=f[p+8],n[d+3]=a[d+3],n[u+12+p]=a[u+12+p]}n[u+15]=h}return n}upload(e,t,s,i,n,a=!1,o){const c=performance.now(),l=e[0].mesh,u=l instanceof Pe,h=u?ms:Gn(e[0]),f=t.matrixWorld.elements,p=u?this.relative.copy(e[0].matrixWorld):this.relative.identity(),d=this.view.copy(t.matrixWorldInverse).elements;for(let P=0;P<3;P++)p.elements[12+P]=(u?p.elements[12+P]:h[P])-f[12+P],d[12+P]=0;if(this.view.multiply(p).premultiply(t.projectionMatrix),n){this.viewData.set(this.view.elements);const P=Sr(this.device.queue,this.viewBuffer,this.viewData,this.previousView,16,1,this.valid);return{buffer:n.job.buffer,objects:{writes:0,bytes:0},view:P,instances:n.drawCount,objectPackMs:performance.now()-c}}const m=u&&s!=="none",g=u&&this.valid&&l.id===this.sourceId&&m===!!this.packed?l.editsSince(this.revision,l.instanceEditCapacity):null;m||(this.packed=void 0);const v=m?(this.packed??=new Pl).pack(l,this.view,g):void 0,y=v?.count??(u?l.count:e.length),x=Math.max(1,y)*rr;if(x>this.device.limits.maxBufferSize)throw new RangeError("实例缓冲超出设备限制");const b=a||!!o;if(!this.buffer||x>this.buffer.size||this.buffer.size>Math.max(65536,x*4)||b&&!(this.buffer.usage&GPUBufferUsage.STORAGE)){const P=se(this.device,"objects",{size:x,label:"Lumesh Basic instance records",usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST|(b?GPUBufferUsage.STORAGE:0)});j(this.buffer),this.buffer=P,this.data=new Float32Array(0),this.previous=new Uint32Array(x/4),this.valid=0}const w=a&&!m&&l instanceof yt,z=w?this.cards(l,e[0].matrixWorld,t):v?.data??(u?l.records:this.pack(e,h,i));this.viewData.set(this.view.elements);const S=performance.now()-c,k=this.device.queue,M=Sr(k,this.viewBuffer,this.viewData,this.previousView,16,1,this.valid),A=w?void 0:v?v.candidates:g??void 0,$=(o&&!A&&this.valid===y&&u&&this.sourceId===l.id&&l.instanceVersion-this.revision>=y?o.patches.moveInstances(this.device,o.encoder,this.buffer,new Uint32Array(z.buffer,z.byteOffset,y*16),this.previous):void 0)??Sr(k,this.buffer,z,this.previous,16,y,this.valid,A,void 0,o);return this.sourceId=u?l.id:-1,this.revision=u?l.instanceVersion:0,this.valid=y,{buffer:this.buffer,objects:$,view:M,instances:y,objectPackMs:S}}invalidate(){this.valid=0}dispose(){j(this.viewBuffer),j(this.buffer)}}const $l=[{arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]},{arrayStride:rr,stepMode:"instance",attributes:[{shaderLocation:2,offset:0,format:"float32x4"},{shaderLocation:3,offset:16,format:"float32x4"},{shaderLocation:4,offset:32,format:"float32x4"},{shaderLocation:5,offset:48,format:"float32x4"}]}];class Yf{constructor(e){this.device=e,this.patches=new Jo,this.routing=new bl,this.automaticTable=!1,this.slots=[],this.pipelines=new Map,this.shader=e.createShaderModule({code:Ks,label:"Lumesh Basic instances"});const t=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]});this.layout=e.createPipelineLayout({bindGroupLayouts:[t]}),this.groupLayout=t}invalidate(){this.routing.reset();for(const e of this.slots)e.invalidate()}get bytes(){return this.slots.reduce((e,t)=>e+t.bytes,this.patches.bytes)}get count(){return this.patches.count+this.pipelines.size+(this.visibility?.pipelineCount??0)+(this.pyramid?.bytes?2:0)}pipeline(e,t=!1){const s=e+(t?"/cell":"");let i=this.pipelines.get(s);if(!i){const n=t?this.device.createShaderModule({code:ci,label:"Lumesh cell instances"}):this.shader,a=t?this.device.createPipelineLayout({bindGroupLayouts:[this.groupLayout,this.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]})]}):this.layout;i=this.device.createRenderPipeline({layout:a,vertex:{module:n,entryPoint:"vertexMain",buffers:[...$l,...t?[Pn]:[]]},fragment:e==="depth"?void 0:{module:n,entryPoint:"fragmentMain",targets:[{format:e}]},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}}),this.pipelines.set(s,i)}return i}draw(e,t,s,i,n,a,o,c,l,u="none",h,f,p=1/0,d,m,g=!0,v){const y=ta(),x=i.format+"-srgb",b=d?e.map(L=>[L]):[e];for(;this.slots.length>b.length;)this.slots.pop().dispose();const w=b.map((L,ee)=>{const te=L[0].geometry,Z=a.get(te),{start:N,count:le}=te.drawRange,oe=Math.min(le,Z.count-N),fe=te.boundingBox,ge=d?.[ee]??f,He=ge?.cellAsset?.material.map,ue=He&&m?{surface:a.surface(te,Z),image:m.get(He,!1,"map"),sampler:m.sampler(He)}:void 0,ct=this.slots[ee]??=new Ll(this.device,this.groupLayout);return{set:L,slot:ct,frame:ge,data:Z,start:N,length:oe,box:fe,cell:ue}}),z=w[0],S=e[0].mesh,k=v&&!l&&!h&&!f&&!d&&u!=="none"&&e.length===1&&S instanceof Pe&&S.constructor===Pe&&S.count>=16384&&S.count*rr<=Math.min(v.maxBytes,this.device.limits.maxBufferSize)&&z.data.indices&&z.data.index&&z.length>=3&&z.box&&!z.box.isEmpty()&&!mt.get(this.device)?S:void 0;k||this.routing.reset();const M=k?this.routing.select(k,z.length):"cpu";M==="indirect"&&(f=z.frame=new No(k,v.generation,{}),f.report.candidates=k.count);const A=h?.sortedOpacity;h&&f&&(f.ordered=A!==void 0,f.report.candidates=h.drawCount,h.drawCount||(f.report.reason="empty"));let O,$=0;if(h?.drawCount!==0&&w.every(({frame:L,set:ee,data:te,length:Z,box:N})=>L?.enabled&&ee.length===1&&ee[0].mesh===L.mesh&&te.indices&&te.index&&Z>=3&&N&&!N.isEmpty())){const L=this.visibility??=new kl(this.device),ee=w.map(({frame:N})=>({count:h?.drawCount??N.mesh.count,capacity:N.report.capacity})),te=w.reduce((N,{frame:le})=>N+le.readBytes,0),Z=L.requiredBytes(ee,A!==void 0);if($=p-te-Z,Number.isFinite(Z)&&$>=0)O=L;else for(const{frame:N}of w)N.report.reason="limits"}if((f||d||this.automaticTable)&&!O&&this.visibility?.dispose(),this.automaticTable=!!O&&!!k,A!==void 0&&h?.drawCount&&!O)throw new RangeError("Sorted instance table exceeds budget or unsupported geometry");const P=O&&d?.some(L=>L.occluder)&&d.some(L=>!L.occluder);P||this.pyramid?.dispose();const G=this.count,_=this.device,W=_.createCommandEncoder();c&&!l&&o.begin(W);const ae=g&&!h&&!f&&!d&&e.length===1&&e[0].mesh instanceof Pe&&e[0].mesh.count>=512&&p>=2048&&_.limits.maxStorageBuffersPerShaderStage>=2;this.patches.begin(ae?p:0);const C=ae&&!l&&!mt.get(_)?{device:_,encoder:W,patches:this.patches}:void 0,V=w.map(({set:L,slot:ee})=>{try{return ee.upload(L,s,O||d||M==="direct"?"none":u,y,h,!!O,C)}catch(te){throw ee.invalidate(),te}}),J=t.background??Al;let Q=0;const T=P&&d?Rl(this.pyramid??=new Go(this.device),W,n,d,$,L=>w[L].slot.viewData,(L,ee)=>{const{slot:te,data:Z,start:N,length:le}=w[ee],{buffer:oe,instances:fe}=V[ee];L.setPipeline(this.pipeline("depth")),L.setBindGroup(0,te.group),L.setVertexBuffer(0,Z.vertices),L.setVertexBuffer(1,oe),L.setIndexBuffer(Z.indices,Z.index.array instanceof Uint16Array?"uint16":"uint32"),L.drawIndexed(le,fe,N),Q+=Math.floor(le/3)*fe},this.device.limits.maxStorageBuffersPerShaderStage>=5):void 0;T||this.pyramid?.dispose();let ie;const re=()=>{ie=O.encodeBatches(W,w.map(({slot:L,box:ee,frame:te,start:Z,length:N,cell:le},oe)=>({records:V[oe].buffer,view:L.viewBuffer,box:ee,count:V[oe].instances,capacity:te.report.capacity,first:Z,length:N,cellMap:!!le,occlusion:T?.perInstance?void 0:T?.flags.get(oe),perInstance:T?.perInstance?T.flags.get(oe):void 0})),w[0].slot.viewBuffer,x,!1,A!==void 0),ie.forEach(({commands:L,ids:ee,commandOffset:te,idOffset:Z,bytes:N},le)=>{const{frame:oe,start:fe,length:ge}=w[le];oe.record(this.device,W,L,ee,fe,ge,N,te,Z)})},ce=()=>{const L=W.beginRenderPass({...We(W,"forward"),colorAttachments:[{view:i.createView({format:x}),loadOp:"clear",storeOp:"store",clearValue:[J.r,J.g,J.b,1]}],depthStencilAttachment:{view:n.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:n.usage&GPUTextureUsage.COPY_SRC?"store":"discard"}});for(const[ee,{set:te,slot:Z,data:N,start:le,length:oe,cell:fe}]of w.entries()){const{instances:ge,buffer:He}=V[ee];if(oe<3||!ge)continue;const ue=ie?.[ee],ct=ue?.pipeline??this.pipeline(x,!!fe);L.setPipeline(ct),A!==void 0&&L.setBlendConstant([A,A,A,A]),L.setBindGroup(0,ue?.group??Z.group),L.setVertexBuffer(0,N.vertices),ue||L.setVertexBuffer(1,He),fe&&(L.setVertexBuffer(ue?1:2,fe.surface),L.setBindGroup(1,this.device.createBindGroup({layout:ct.getBindGroupLayout(1),entries:[{binding:0,resource:fe.image},{binding:1,resource:fe.sampler}]})),y.bindGroupSets++),N.indices&&N.index?(L.setIndexBuffer(N.indices,N.index.array instanceof Uint16Array?"uint16":"uint32"),ue?L.drawIndexedIndirect(ue.commands,ue.commandOffset):L.drawIndexed(oe,ge,le)):L.draw(oe,ge,le);const Ze=mt.get(this.device);if(Ze&&(!Ze.filter||Ze.filter==="forward")){const ys=Uo(ct);Ze.shaders&&(Ze.shaders[ys]=fe?ue?$n:ci:ue?Cn:Ks),Ze.draws.push({pass:"forward",pipeline:ys,shader:"basic",objects:te.map(lt=>lt.id),materials:te.map(lt=>lt.material.id),geometries:te.map(lt=>lt.geometry.id),buffers:Co(N.vertices,N.indices,He,Z.viewBuffer,ue?.ids,ue?.commands,fe?.surface),first:le,count:oe,indexed:!!N.indices,instances:ge,depthWrite:A===void 0,depthTest:!0,transparent:A!==void 0,mirrored:!1,side:"front"})}y.forwardDraws++,y.pipelineSets++,y.bindGroupSets+=ue?2:1,y.submittedTriangles+=Math.floor(oe/3)*ge,ge>1&&(y.instanceDraws++,y.batchedObjects+=ge)}L.end()};if(h){const{job:L,write:ee,readback:te}=h,Z="instances/"+ee.mesh.id+"/"+ee.version,N=new wl;N.add("compute",[],{[Z]:null},()=>L.dispatch(W)),O&&N.add("visibility",[Z],{commands:null},re),N.add("forward",O?[Z,"commands"]:[Z],{color:null},ce),te&&N.add("readback",["color",Z],{},()=>L.copy(W),{sideEffect:!0}),Object.assign(y,N.execute("color",new On(this.device),i.width,i.height))}else O&&re(),ce(),y.passes=O?[...T?.passes??[],"visibility","forward"]:["forward"];o.submit(W,l),k&&this.routing.observe(k,z.slot.view,!O&&M!=="direct",V[0].objects.bytes);const q=T?this.pyramid.builtLevels:0,Y=T?T.walls+T.passes.length-1:0,pe=this.patches.passes.length;pe&&y.passes.unshift("objectPatches"),y.pipelineSets+=Y+pe+(O?.pipelineSets??0),y.bindGroupSets+=pe,T&&(y.bindGroupSets+=T.walls+q+1),y.pipelineCreates=Math.max(0,this.count-G),y.pipelineHits=(O?4:1)*w.length+Y+pe-y.pipelineCreates,y.moduleCount=(T?4:O?2:1)+this.patches.count,w.some(L=>L.cell)&&w.some(L=>!L.cell)&&y.moduleCount++;let Oe=0,Ie=0,ot=0,Et=0;for(const L of V)Oe+=L.objectPackMs,Ie+=L.objects.writes,ot+=L.objects.bytes,Et+=L.view.bytes;return{...y,objectPackMs:Oe,calls:y.forwardDraws+(T?.walls??0),triangles:y.submittedTriangles,submittedTriangles:y.submittedTriangles+Q,objectWrites:Ie,objectUploadBytes:ot,shadowPasses:[],poseUploads:0,uploadedBytes:ot+Et+a.uploaded+(h?.job.uploadedBytes??0)+(O?.uploadedBytes??0)+(T?this.pyramid.uploadedBytes:0)}}dispose(){this.patches.release(),this.patches.clearProgram(),this.pyramid?.dispose(),this.visibility?.dispose();for(const e of this.slots)e.dispose();this.slots.length=0,this.pipelines.clear()}}function Nn(r,e){return r.bindings.map(({access:t},s)=>({binding:s,visibility:GPUShaderStage.COMPUTE,buffer:{type:t==="read"?"read-only-storage":t==="read_write"?"storage":"uniform",minBindingSize:e[s]}}))}function di(r,e,t){if(!e.maxComputeWorkgroupsPerDimension||!e.maxComputeInvocationsPerWorkgroup)throw new DOMException("当前设备不支持 GPU 计算","NotSupportedError");if(r.workgroups.some(s=>s>e.maxComputeWorkgroupsPerDimension))throw new RangeError("workgroups 超出单维上限 "+e.maxComputeWorkgroupsPerDimension);an(e,[{frequency:"task",entries:Nn(r,t)}]),r.bindings.forEach(({access:s,data:i},n)=>{const a=t[n],o=Math.min(e.maxBufferSize,s==="uniform"?e.maxUniformBufferBindingSize:e.maxStorageBufferBindingSize);if(!a||a%4||a>o)throw new RangeError("计算绑定 "+n+" 无效字节数 "+a+"，上限 "+o);if(i)for(let c=0;c<n;c++){const l=r.bindings[c];if(!(!l.data||s!=="read_write"&&l.access!=="read_write")&&i.buffer===l.data.buffer&&i.byteOffset<l.data.byteOffset+l.data.byteLength&&l.data.byteOffset<i.byteOffset+i.byteLength)throw new Error("计算绑定 "+c+" 与 "+n+" 的可写范围重叠")}})}async function Vr(r,e){r.pushErrorScope("validation"),r.pushErrorScope("out-of-memory");let t;try{t=e()}finally{const i=(await Promise.all([r.popErrorScope(),r.popErrorScope()])).find(Boolean);if(i)throw new Error("计算任务失败 "+i.message)}return t}async function Ol(r,e,t){let s;try{return await Vr(r,()=>{s=r.createShaderModule({label:e.entry,code:e.code});const i=r.createBindGroupLayout({entries:Nn(e,t)});return r.createComputePipeline({label:e.entry,layout:r.createPipelineLayout({bindGroupLayouts:[i]}),compute:{module:s,entryPoint:e.entry}})})}catch(i){const n=(await s?.getCompilationInfo())?.messages.find(a=>a.type==="error");throw n?new Error(e.entry+" compute ("+n.lineNum+":"+n.linePos+") "+n.message):i}}const je=class je{constructor(e,t){this.device=e,this.registry=t,this.resident=new Map,this.busy=new Set,this.programs=new WeakMap,this.lifetime=new AbortController,this.borrowed=new Set,t&&je.owners.set(t,this),e.lost.then(()=>this.dispose())}static borrow(e,t,s,i){const n=je.owners.get(e);if(n?.busy.has(s))throw new DOMException(i+" 的常驻计算尚未完成","InvalidStateError");const a=n?.resident.get(s)?.buffer;if(!n||n.device!==t||!a)throw Error(i+" 需要在当前设备上先完成计算");return n.borrowed.has(a)||(n.borrowed.add(a),queueMicrotask(()=>n.borrowed.delete(a))),a}write(e,t){const s=or(e);if(!ArrayBuffer.isView(t)||t.byteLength!==s.byteLength||t.byteLength>this.device.limits.maxBufferSize)throw new RangeError("Expected a full compute buffer");const i=this.resident.get(s);if(this.busy.has(s)||i&&this.borrowed.has(i.buffer))throw new DOMException("Compute buffer in use","InvalidStateError");const n=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),a=i?.buffer??this.allocate(s);this.device.queue.writeBuffer(a,0,n)}program(e,t){const s=this.programs.get(e);if(s?.sizes.every((n,a)=>n===t[a]))return s.pipeline;const i=Ol(this.device,e,t).catch(n=>{throw this.programs.get(e)?.sizes===t&&this.programs.delete(e),n});return this.programs.set(e,{sizes:t,pipeline:i}),i}allocate(e){const t=se(this.device,"compute",{size:e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),s=e.lifetime.signal,i=()=>{s.removeEventListener("abort",i),this.resident.delete(e),this.borrowed.has(t)?queueMicrotask(()=>j(t)):j(t)};return s.addEventListener("abort",i),this.resident.set(e,{buffer:t,release:i}),t}async batch(e,t){if(!e.length)throw new RangeError("Empty compute batch");const s=[this.lifetime.signal,...t?[t]:[]],i=new Set,{device:n}=this,a=e.map(l=>{if(!(l instanceof ks))throw new TypeError("Expected ComputeTask");s.push(l.signal);const u=l.bindings.map(d=>{if(!("buffer"in d)){if(d.access!=="uniform")throw new TypeError("Batch requires resident storage");return}const m=or(d.buffer);if(this.busy.has(m))throw new DOMException("Compute buffer in use","InvalidStateError");return i.has(m)||s.push(m.lifetime.signal),i.add(m),m}),h=l.bindings.map((d,m)=>{const g=u[m]?.byteLength??d.data.byteLength,v="buffer"in d?d.offset??0:0,y="buffer"in d?d.size??g-v:g;if(Ms(g,v,y,"batch"),v%n.limits.minStorageBufferOffsetAlignment||g>n.limits.maxBufferSize)throw new RangeError("Invalid compute batch range");return{offset:v,size:y}}),f=h.map(d=>d.size);di(l,n.limits,f);const p=l.bindings.map(d=>d.data&&new Uint8Array(d.data.buffer,d.data.byteOffset,d.data.byteLength).slice());return{task:l,storage:u,ranges:h,sizes:f,bytes:p}});for(const l of s)l.throwIfAborted();for(const l of i)this.busy.add(l);const o=[],c=[];try{const l=await Promise.all(a.map(({task:u,sizes:h})=>this.program(u,h)));for(const u of s)u.throwIfAborted();await Vr(n,()=>{const u=n.createCommandEncoder();a.forEach(({task:h,storage:f,ranges:p,bytes:d},m)=>{const g=f.map((v,y)=>{if(!v){const w=se(n,"compute",{size:d[y].byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return o.push(w),n.queue.writeBuffer(w,0,d[y]),w}const x=this.resident.get(v);if(x)return x.buffer;const b=this.allocate(v);return c.push(v),v.seed&&n.queue.writeBuffer(b,0,v.seed),b});Qs(n,u,l[m],g,h.workgroups,h.entry,"compute",p)}),n.queue.submit([u.finish()])})}catch(l){for(const u of c)this.resident.get(u)?.release();throw l}finally{for(const l of o)j(l);for(const l of i)this.busy.delete(l)}for(const l of s)l.throwIfAborted()}async run(e,{signal:t,readback:s=!0}={},i){if(!(e instanceof ks))throw new TypeError("需要 ComputeTask");const n=[this.lifetime.signal,e.signal];t&&n.push(t);const a=()=>n.find(M=>M.aborted);for(const M of n)M.throwIfAborted();const{device:o}=this,c=e.bindings.map(M=>"buffer"in M?or(M.buffer):void 0),l=c.filter(M=>!!M);for(const M of l){if(this.busy.has(M))throw new DOMException("请等待常驻计算缓冲的上一次调度完成","InvalidStateError");n.push(M.lifetime.signal)}const u=e.bindings.map((M,A)=>{if(!("buffer"in M))return{offset:0,size:M.data?.byteLength??M.byteLength};const O=c[A].byteLength,$=M.offset??0,P=M.size??O-$;if(Ms(O,$,P,"常驻计算绑定 "+A),$%o.limits.minStorageBufferOffsetAlignment||O>o.limits.maxBufferSize)throw new RangeError("常驻计算绑定 "+A+" 未按设备要求对齐或容量超过上限");return{offset:$,size:P}}),h=u.map(M=>M.size);di(e,o.limits,h);const f=i?.binding;if(i&&(s=i.readback),typeof s!="boolean")throw new TypeError("计算回读需要布尔值");if(i){if(f===void 0||!Number.isInteger(f)||e.bindings[f]?.access!=="read_write")throw new RangeError("实例计算需要有效的 read_write 绑定索引 "+f);if(c[f]&&h[f]!==c[f].byteLength)throw new RangeError("实例顶点输出需要绑定整个常驻计算缓冲");if(typeof i.draw!="function")throw new TypeError("无效的实例计算帧")}const p=performance.now(),d=e.bindings.map(({data:M},A)=>{const O=c[A];return O?this.resident.has(O)?void 0:O.seed:M&&new Uint8Array(M.buffer,M.byteOffset,M.byteLength).slice()}),m=d.reduce((M,A)=>M+(A?.byteLength??0),0),g=performance.now(),v=[],y=[];let x;const b=new Promise((M,A)=>{x=A}),w=()=>x(a()?.reason);let z;const S=[],k=()=>{for(const M of l)this.busy.delete(M)};for(const M of l)this.busy.add(M);for(const M of n)M.addEventListener("abort",w);try{const M=await Promise.race([this.program(e,h),b]);for(const G of n)G.throwIfAborted();const A=performance.now(),O=Vr(o,()=>{e.bindings.forEach(({access:C},V)=>{const J=d[V],Q=(C==="uniform"?GPUBufferUsage.UNIFORM:GPUBufferUsage.STORAGE)|(J?GPUBufferUsage.COPY_DST:0)|(s&&C==="read_write"?GPUBufferUsage.COPY_SRC:0)|(V===f?GPUBufferUsage.VERTEX:0),T=c[V];let ie;if(T){const re=this.resident.get(T);re||S.push(T),ie=re?.buffer??this.allocate(T)}else ie=se(o,"compute",{size:h[V],usage:Q});v.push(ie),J&&o.queue.writeBuffer(ie,0,J)});let G=!0,_;const W=C=>{if(!G||_)throw Error("计算任务必须在当帧调度一次");Qs(o,C,M,v,e.workgroups,e.entry,"compute",u),_=C},ae=C=>{if(s){if(!G||_!==C||y.length)throw Error("计算回读必须在同一编码器调度后执行一次");e.bindings.forEach(({access:V},J)=>{if(V!=="read_write")return;const Q=h[J],T=se(o,"readback",{size:Q,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});y.push(T),C.copyBufferToBuffer(v[J],u[J].offset,T,0,Q)})}};if(i&&f!==void 0){try{i.draw({buffer:v[f],uploadedBytes:m,dispatch:W,copy:ae})}finally{G=!1}if(!_||s&&!y.length)throw Error("实例绘制缺少计算调度或回读")}else{const C=o.createCommandEncoder();W(C),ae(C),o.queue.submit([C.finish()])}}),$=performance.now();z=S.length?O.catch(G=>{for(const _ of S)this.resident.get(_)?.release();throw G}):O,await Promise.race([z,b]),z=void 0;for(const G of n)G.throwIfAborted();y.length&&await Promise.race([Promise.all(y.map(G=>G.mapAsync(GPUMapMode.READ))),b]);for(const G of n)G.throwIfAborted();const P=y.map(G=>{const _=G.getMappedRange().slice(0);return G.unmap(),_});return{outputs:P,uploadedBytes:m,readbackBytes:P.reduce((G,_)=>G+_.byteLength,0),packMs:g-p,prepareMs:A-g,submitMs:$-A,readbackMs:performance.now()-$}}finally{for(const M of n)M.removeEventListener("abort",w);z&&S.length?z.then(k,k):k(),v.forEach((M,A)=>{c[A]||j(M)});for(const M of y)j(M)}}dispose(){this.registry&&je.owners.get(this.registry)===this&&je.owners.delete(this.registry),this.lifetime.abort(new DOMException("计算已取消，设备已丢失或渲染器已销毁","AbortError"));for(const e of this.resident.values())e.release();this.programs=new WeakMap}};je.owners=new WeakMap;let pi=je;function gi(r,e){let t=0,s=1;for(;r>0;)s/=e,t+=s*(r%e),r=Math.floor(r/e);return t}const mi=Array.from({length:8},(r,e)=>Object.freeze({x:gi(e+1,2)-.5,y:gi(e+1,3)-.5}));function Hf(r,e,t,s,i,n=1){if(!Number.isSafeInteger(e)||e<0)throw new RangeError("投影抖动需要非负整数逻辑帧号");if(t<=0||s<=0)throw new RangeError("无法抖动空视口");const a=mi[e%mi.length],o=n===1?a:{x:a.x*n,y:a.y*n},c=r.projectionMatrix,l=r.projectionMatrixInverse,u=c.clone(),h=l.clone();try{const f=c.elements;for(let p=0;p<16;p+=4)f[p]+=2*o.x/t*f[p+3],f[p+1]-=2*o.y/s*f[p+3];if(!l.copy(c).tryInvert())throw new RangeError("抖动投影矩阵不可逆");return i(o),o}finally{c.copy(u),l.copy(h)}}const vs=r=>Ve.fields.find(e=>e.name===r).offset,Ul=vs("bits"),vi=vs("wind"),Tl=vs("priorWind");function Zf(r){const{geometry:e,material:t}=r,s=e.getAttribute("position");return t instanceof ke&&t.supportsLeafVelocity&&!r.mesh.hasDeformation&&!!s&&["uv","uv1"].every(i=>{const n=e.getAttribute(i);return n?.itemSize===2&&n.count===s.count})}function Xf({material:r,mesh:e,geometry:t}){if(!(r instanceof ke))return;const s=r.bindings.values;return{id:r.id,epoch:r.windEpoch,topology:e.topologyVersion,uv:t.attributes.uv.version,phase:t.attributes.uv1.version,mip:s.mip,cutout:s.cutout,bytes:Ve.write(s)}}function Kf(r,e){if(!r&&!e)return null;if(!r||!e||e.id!==r.id||e.epoch!==r.epoch)return"pose-change";if(e.topology!==r.topology)return"entity-change";if(e.mip!==r.mip||e.uv!==r.uv||e.phase!==r.phase)return"geometry-change";if(e.cutout!==r.cutout)return"coverage-change";if(e.cutout){for(let t=Ul;t<e.bytes.length;t++)if(r.bytes[t]!==e.bytes[t])return"coverage-change"}return null}function Jf(r,e){if(!r)return;const t=r.bytes.slice();return t.set((e??r).bytes.subarray(vi,vi+8),Tl),t}const Qf=`
${al}
${Ve.wgsl}
@group(1) @binding(0) var<uniform> meshParams: Params;
${ns}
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
`;export{lc as $,Zt as A,Es as B,oo as C,io as D,Yr as E,tf as F,Bs as G,nf as H,af as I,Ro as J,Ql as K,j as L,Gl as M,Ri as N,se as O,Ar as P,st as Q,mt as R,tn as S,Uo as T,Co as U,Ii as V,mf as W,Qs as X,gn as Y,cc as Z,ec as _,Yl as a,Of as a$,ei as a0,oc as a1,al as a2,Df as a3,To as a4,Do as a5,We as a6,Sn as a7,Hc as a8,Sr as a9,wl as aA,ff as aB,qf as aC,Jo as aD,Nc as aE,bn as aF,gf as aG,an as aH,Vc as aI,Jc as aJ,Bn as aK,En as aL,Fc as aM,Tf as aN,Gf as aO,cl as aP,Ye as aQ,bt as aR,xf as aS,Oc as aT,gs as aU,yf as aV,kc as aW,Wf as aX,il as aY,Xs as aZ,it as a_,of as aa,kl as ab,Ll as ac,Rl as ad,$l as ae,Ks as af,Go as ag,pi as ah,Mf as ai,kf as aj,Lf as ak,Pf as al,Af as am,Rf as an,If as ao,Bf as ap,Ef as aq,Sf as ar,fs as as,vf as at,bf as au,wf as av,Ic as aw,fc as ax,Ec as ay,On as az,rs as b,pf as b0,rl as b1,Uf as b2,$f as b3,sl as b4,zf as b5,Xf as b6,Jf as b7,Zf as b8,Kf as b9,$r as bA,Xt as bB,Ra as bC,Xr as bD,Ai as bE,zt as bF,Os as bG,ma as bH,ga as bI,Qt as bJ,Ht as bK,er as bL,qe as bM,_e as bN,mo as bO,tr as bP,Zl as bQ,nt as bR,Ia as bS,Oi as bT,Wl as bU,Hl as bV,Nr as ba,Hf as bb,jf as bc,Nf as bd,ke as be,lf as bf,Vf as bg,Ve as bh,Ff as bi,Cf as bj,Qf as bk,Wo as bl,cf as bm,hf as bn,df as bo,qo as bp,Vl as bq,_f as br,No as bs,Yf as bt,uf as bu,jn as bv,rr as bw,va as bx,Pi as by,ba as bz,yr as c,et as d,Zi as e,ts as f,Kl as g,Qe as h,Nl as i,Fl as j,Di as k,Fe as l,Jl as m,It as n,Xl as o,wr as p,ef as q,Ea as r,Yi as s,ql as t,sf as u,fo as v,en as w,_l as x,rf as y,ro as z};
