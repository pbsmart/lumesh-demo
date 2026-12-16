import{a as Kt,b as Zt,c as Jt,d as Qt,M as Fi,e as Ni,f as _i,g as Wi,l as be,h as ei,L as $e}from"./SceneDraws-BkFdy3fW.js";import{ac as ti,t as oe,ad as Yi,R as ii,ae as Xi,af as ae,q as Hi,r as Ki,D as Zi,a8 as Ji,a9 as Qi,$ as er,ag as tr,a3 as ir,ah as de,ai as qe,aj as ri,ak as ue,Y as lt,al as si,i as Ue,am as tt,an as rr,ao as sr,ap as ar,aq as nr,u as or,S as lr,g as xe,C as ai,ar as Ae,as as cr,at as fr,h as ge,b as ur,au as dr,z as pr,j as zt,a7 as hr}from"./NodeFrame-8Y1OJTOB.js";const vr=[[1,"vertex"],[2,"fragment"],[4,"compute"]];function gr(i,e,t=0){function r(l,n,o){const f=i[n];if(f!==void 0&&(!Number.isSafeInteger(f)||f<0||o>f))throw new RangeError(l+" 超出 "+n+"，需要 "+o+"，上限 "+f)}r("绑定组 "+e.map(l=>l.frequency).join("/"),"maxBindGroups",e.length),r("绑定组与顶点流","maxBindGroupsPlusVertexBuffers",e.length+t);const s=new Map;function a(l,n,o){const f=n+o,d=(s.get(f)??0)+1;r(l+" "+n+" 绑定数",o,d),s.set(f,d)}for(const[l,n]of e.entries()){const o=new Set;for(const{binding:f,visibility:d,buffer:c,texture:h,sampler:p}of n.entries){const v=(n.frequencies?.[f]??(n.objectTable===f?"object":n.frequency))+"."+(n.names?.[f]??"bindings["+f+"]")+" @group("+l+") @binding("+f+")";if(o.has(f))throw new Error(v+" 重复绑定");o.add(f),r(v+" 绑定数","maxBindingsPerBindGroup",f+1);const g=c?.type==="storage"||c?.type==="read-only-storage";c&&(c.hasDynamicOffset&&a(v,"pipeline",g?"maxDynamicStorageBuffersPerPipelineLayout":"maxDynamicUniformBuffersPerPipelineLayout"),c.minBindingSize&&r(v,g?"maxStorageBufferBindingSize":"maxUniformBufferBindingSize",c.minBindingSize));for(const[m,x]of vr)d&m&&(h&&a(v,x,"maxSampledTexturesPerShaderStage"),p&&a(v,x,"maxSamplersPerShaderStage"),c&&(a(v,x,g?"maxStorageBuffersPerShaderStage":"maxUniformBuffersPerShaderStage"),g&&x==="vertex"&&a(v,x,"maxStorageBuffersInVertexStage"),g&&x==="fragment"&&a(v,x,"maxStorageBuffersInFragmentStage")))}}}const St=["view","material","object","task"],mr=["2d","2d-array","3d","cube","cube-array"],ni=i=>Number.isSafeInteger(i)&&i>=0&&i%4===0;function xr(i,e){const{name:t,kind:r,visibility:s,dimension:a="2d",dynamic:l=!1,minBindingSize:n=0}=i,o=i.frequency+"."+t,f={binding:e,visibility:s};if(!Number.isInteger(s)||s<1||s>7||r==="read_write"&&s&1)throw new RangeError(o+" 无效 visibility "+s);if(i.dimension!==void 0&&r!=="texture"&&r!=="depth")throw new TypeError(o+" 不支持 dimension");if(r==="uniform"||r==="read"||r==="read_write"){if(typeof l!="boolean"||!ni(n))throw new RangeError(o+" 无效 dynamic 或 minBindingSize");const h=r==="uniform",p=i.wgslType??(h?"u32":"array<u32>"),u=typeof p=="string"&&/^array<([A-Za-z][A-Za-z0-9_]*)(?:,\s*[1-9][0-9]*)?>$/.exec(p);if(u&&h)throw new TypeError(o+" uniform 数组请使用已对齐的结构体");const v=u?u[1]:p;if(ti(v,o+".wgslType"),v==="bool"||v==="array")throw new TypeError(o+" 无效缓冲类型 "+p);const g=Object.freeze({type:h?"uniform":r==="read"?"read-only-storage":"storage",hasDynamicOffset:l,...n?{minBindingSize:n}:{}}),m=h?"uniform":"storage, "+r;return{entry:{...f,buffer:g},declaration:"var<"+m+"> "+t+": "+p+";"}}if(i.dynamic!==void 0||i.minBindingSize!==void 0||i.wgslType!==void 0)throw new TypeError(o+" 不是缓冲区，不能指定 dynamic、minBindingSize 或 wgslType");if(r==="texture"||r==="depth"){if(!mr.includes(a)||r==="depth"&&a==="3d")throw new TypeError(o+" 无效纹理维度 "+a);const h=r==="depth",p=Object.freeze({sampleType:h?"depth":"float",viewDimension:a}),u=a.replace("-","_");return{entry:{...f,texture:p},declaration:"var "+t+": texture_"+(h?"depth_"+u:u+"<f32>")+";"}}if(r!=="sampler"&&r!=="comparison")throw new TypeError(o+" 无效资源 kind "+r);const d=r==="comparison",c=Object.freeze({type:d?"comparison":"filtering"});return{entry:{...f,sampler:c},declaration:"var "+t+": "+(d?"sampler_comparison":"sampler")+";"}}function yr(i,e){const t=e.maxBindingsPerBindGroup??1e3,r=Math.min(e.maxBindGroups??4,e.maxBindGroupsPlusVertexBuffers??1/0);if(![r,t].every(c=>Number.isSafeInteger(c)&&c>=0&&c<=4294967295))throw new RangeError("无效 maxBindGroups 或 maxBindingsPerBindGroup");const s=new Set,a=St.filter(c=>i.some(h=>h?.frequency===c)),l=i.map(c=>{if(!c||!St.includes(c.frequency))throw new TypeError("无效资源 frequency "+c?.name);if(ti(c.name,c.name),s.has(c.name))throw new Error("重复资源名 "+c.name);s.add(c.name);const h=c.frequency+"."+c.name;if(!r||c.group!==void 0&&(!Number.isInteger(c.group)||c.group<0||c.group>=r))throw new RangeError(h+" 超出 maxBindGroups，组索引 "+(c.group??0)+"，上限 "+r);if(!t||c.binding!==void 0&&(!Number.isInteger(c.binding)||c.binding<0||c.binding>=t))throw new RangeError(h+" 超出 maxBindingsPerBindGroup，绑定 "+(c.binding??0)+"，上限 "+t);return{d:c,group:c.group,binding:c.binding}}),n=new Map,o=new Map;function f(c,h){const{d:p,binding:u}=c,v=n.get(h)??new Set,g=o.get(h)??0;if(u!==void 0&&v.has(u))throw new Error(p.frequency+"."+p.name+" 重复绑定 @group("+h+") @binding("+u+")");if(g>=t)throw new RangeError(p.name+" 超出 maxBindingsPerBindGroup，上限 "+t);u!==void 0&&v.add(u),n.set(h,v),o.set(h,g+1),c.group=h}for(const c of l)c.group!==void 0&&f(c,c.group);function d(c,h=new Set){const p=a.indexOf(c.d.frequency)%r,u=[];for(let v=0;v<r;v++){const g=(p+v)%r;if(!(h.has(g)||c.binding!==void 0&&n.get(g)?.has(c.binding))){if((o.get(g)??0)<t)return f(c,g),!0;u.push(g)}}for(const v of u)if(!h.has(v)){h.add(v);for(const g of l)if(!(g.group!==v||g.d.group!==void 0||!d(g,h)))return g.binding!==void 0&&n.get(v).delete(g.binding),o.set(v,t-1),f(c,v),!0}return!1}for(const c of[!0,!1])for(const h of l)if(!(h.group!==void 0||h.binding!==void 0!==c)&&!d(h))throw new RangeError(h.d.name+" 无空闲绑定，maxBindGroups "+r+"，maxBindingsPerBindGroup "+t);return l.map(({d:c,group:h,binding:p})=>{if(p===void 0){const u=n.get(h);for(p=0;u.has(p);)p++;u.add(p)}return{d:c,group:h,binding:p}}).sort((c,h)=>c.group-h.group||c.binding-h.binding)}function ze(i,e){if(!Array.isArray(i))throw new TypeError("资源描述需要数组");const t=yr(i,e),r=[],s=Object.create(null),a=[],l=e.maxBufferSize??Number.MAX_SAFE_INTEGER,n=e.maxUniformBufferBindingSize??l,o=e.maxStorageBufferBindingSize??l;let f=0;for(let p=0;f<t.length;p++){const u={},v={},g=[];for(;t[f]?.group===p;){const{d:m,binding:x}=t[f++],{name:y,frequency:k,kind:z,dynamic:w=!1,minBindingSize:S=0}=m,{entry:b,declaration:M}=xr(m,x),$=w?z==="uniform"?e.minUniformBufferOffsetAlignment:e.minStorageBufferOffsetAlignment:1;if(!$||!Number.isSafeInteger($)||$<1||$>4294967295||$&$-1)throw new RangeError(y+" 动态偏移对齐无效 "+$);if(S>l)throw new RangeError(y+" 超出 maxBufferSize，上限 "+l);u[x]=y,v[x]=k,s[y]=Object.freeze({group:p,binding:x,frequency:k,kind:z,dynamic:w,alignment:$,minBindingSize:S}),g.push(Object.freeze(b)),a.push("@group("+p+") @binding("+x+") "+M)}r.push(Object.freeze({frequency:v[g[0]?.binding]??"view",entries:Object.freeze(g),names:Object.freeze(u),frequencies:Object.freeze(v)}))}gr(e,r);const d=a.join(`
`)+(a.length?`
`:""),c=JSON.stringify([r,d]);function h(p,u){const v=s[p];if(!v?.dynamic)throw new TypeError(p+" 不是动态缓冲绑定");const g=u??v.minBindingSize,m=v.kind==="uniform"?n:o;if(!ni(g)||!g||g<v.minBindingSize||g>m||g>l)throw new RangeError(p+" 无效绑定大小 "+g+"，下限 "+v.minBindingSize+"，上限 "+Math.min(m,l));return g}return Object.freeze({groups:Object.freeze(r),slots:Object.freeze(s),wgsl:d,layoutKey:c,dynamicStride(p,u){const v=h(p,u),{alignment:g}=s[p];return Math.ceil(v/g)*g},dynamicOffsets(p,u){if(!Number.isInteger(p)||!r[p])throw new RangeError("无效动态偏移绑定组 "+p);const v=[];for(const{binding:g,buffer:m}of r[p].entries){if(!m?.hasDynamicOffset)continue;const x=r[p].names[g];if(!u||!Object.hasOwn(u,x)||!u[x])throw new Error(x+" 缺少动态偏移");const{baseOffset:y=0,offset:k,bufferSize:z,size:w}=u[x],S=h(x,w),{alignment:b}=s[x];if(![y,k].every(M=>Number.isSafeInteger(M)&&M>=0&&M%b===0)||k>4294967295)throw new RangeError(x+" 动态偏移无效，需要对齐 "+b);if(!Number.isSafeInteger(z)||z>l||y+k+S>z)throw new RangeError(x+" 动态偏移越界，缓冲大小 "+z);v.push(k)}for(const g of Object.keys(u))if(s[g]?.group!==p||!s[g].dynamic)throw new TypeError(g+" 不属于该组的动态绑定");return v}})}const Ca=new WeakMap,Pe=new WeakMap,kt=new WeakMap;let br=1;function wr(i){let e=kt.get(i);return e||kt.set(i,e=br++),e}const ct=new WeakMap,Fe=new WeakMap;class Da{constructor(e){this.device=e,ct.set(e,this)}device;serial=0;allocations=new Map;live=0;pending=0;peak=0;batch=0;categories={};retiring={};batchCategories={};atPeak={};count=0;peakLive=0;warm;get liveBytes(){return this.live}add(e,t,r){if(this.categories[e]=(this.categories[e]??0)+r,this.live+=r,this.count++,this.peakLive=Math.max(this.live,this.peakLive),this.live+this.pending>this.peak){this.peak=this.live+this.pending;for(const a in this.categories){const l=a;this.atPeak[l]=this.categories[l]+(this.retiring[l]??0)}}const s=++this.serial;this.allocations.set(s,{id:s,category:e,bytes:r}),Fe.set(t,{book:this,id:s,category:e,bytes:r})}warmWorkDone(){if(this.warm)return this.warm.promise;let e,t;const r=new Promise((a,l)=>{e=a,t=l}),s=this.warm={promise:r,resolve:e,reject:t};return queueMicrotask(()=>{this.warm===s&&this.flushWarm()}),r}flushWarm(){const e=this.warm;if(e){this.warm=void 0;try{e.resolve(this.submittedWorkDone())}catch(t){e.reject(t)}}}submittedWorkDone(){const e=this.device.queue.onSubmittedWorkDone();if(this.warm&&(this.warm.resolve(e),this.warm=void 0),this.batch){const t=this.batch,r=this.batchCategories;this.batchCategories={},this.batch=0;const s=()=>{this.pending-=t;for(const a in r){const l=a;this.retiring[l]-=r[l]}};e.then(s,s)}return e}remove(e,t,r,s){if(this.allocations.delete(e),this.categories[t]-=r,this.live-=r,this.count--,s==="mapped")return;if(this.pending+=r,this.retiring[t]=(this.retiring[t]??0)+r,s){const l=()=>{this.pending-=r,this.retiring[t]-=r};s.then(l,l);return}const a=this.batchCategories;a[t]=(a[t]??0)+r,this.batch||queueMicrotask(()=>{a===this.batchCategories&&this.batch&&this.submittedWorkDone()}),this.batch+=r}snapshot(e){const t=Pe.get(this.device);return t&&(t.resources=Array.from(this.allocations.values(),r=>({...r}))),{liveBytes:this.live,retiringBytes:this.pending,peakBytes:this.peak,peakLiveBytes:this.peakLive,allocations:this.count,byCategory:{...this.categories},retiringByCategory:{...this.retiring},atPeakByCategory:{...this.atPeak},overBudgetBytes:Math.max(this.live-e,0)}}}function K(i,e,t){const r=i.createBuffer(t);return ct.get(i)?.add(e,r,r.size),r}function zr(i){const{format:e,depthOrArrayLayers:t,sampleCount:r,mipLevelCount:s}=i,a=/^(bc[37]|etc2|astc)/.test(e)?4:1,l=a===4||e==="rgba32float"?16:e==="rgba16float"?8:e==="r8unorm"?1:e==="r16float"||e==="rg8unorm"?2:4;let n=0;for(let o=0;o<s;o++){const f=Math.max(1,i.width>>o),d=Math.max(1,i.height>>o);n+=Math.ceil(f/a)*Math.ceil(d/a)*l}return n*t*r}function Sr(i,e,t){const r=i.createTexture(t),s=ct.get(i);return s&&s.add(e,r,zr(r)),r}function kr(...i){return i.flatMap(e=>{const t=e&&Fe.get(e);return t?[t.id]:[]})}function C(i,e){if(!i)return;const t=Fe.get(i);if(t){Fe.delete(i);const r=t.category==="readback"&&"mapState"in i&&i.mapState==="mapped";t.book.remove(t.id,t.category,t.bytes,r?"mapped":e)}i.destroy()}const Be=128,Oe=new WeakMap;function we(i,e){const t=Oe.get(i);if(!t)return{};if(t.names.length>=Be/2)return t.truncated=!0,{};const r=t.names.length*2;return t.names.push(e),{timestampWrites:{querySet:t.query,beginningOfPassWriteIndex:r,endOfPassWriteIndex:r+1}}}class Ta{constructor(e){this.device=e}device;slots=[];frame=0;disposed=!1;latest=Promise.resolve(null);skipped=0;get bytes(){return this.slots.length*Be*16}begin(e){if(!this.device.features.has("timestamp-query"))return;let t=this.slots.find(r=>!r.busy);if(!t){if(this.slots.length>=3)return;t={query:this.device.createQuerySet({type:"timestamp",count:Be}),resolve:K(this.device,"profiling",{size:Be*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:K(this.device,"profiling",{size:Be*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),busy:!1,names:[],truncated:!1},this.slots.push(t)}t.names.length=0,t.truncated=!1,Oe.set(e,t)}submit(e,t){const r=Oe.get(e);Oe.delete(e);const s=(r?.names.length??0)*2;if(r&&s&&(e.resolveQuerySet(r.query,0,s,r.resolve,0),e.copyBufferToBuffer(r.resolve,0,r.read,0,s*8)),this.device.queue.submit([e.finish()]),t)return;const a=++this.frame;if(!r||!s){this.skipped++,this.latest=Promise.resolve(null);return}r.busy=!0,this.latest=r.read.mapAsync(GPUMapMode.READ).then(()=>{if(this.disposed)return null;const l=new BigUint64Array(r.read.getMappedRange()),n={};for(const[f,d]of r.names.entries()){const c=Number(l[f*2+1]-l[f*2])/1e6;if(c<0)return null;n[d]=(n[d]??0)+c}const o=Number(l[s-1]-l[0])/1e6;return o<0?null:{frame:a,totalMs:o,passMs:n,truncated:r.truncated}}).catch(()=>null).finally(()=>{!this.disposed&&r.read.mapState==="mapped"&&r.read.unmap(),r.busy=!1})}dispose(){this.disposed=!0;for(const e of this.slots)C(e.read),C(e.resolve),e.query.destroy();this.slots=[]}}const Mr=`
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
`;function Mt(i,e,t){const r=[];let s=0,a=0;for(;i>1||e>1;)r.push({width:i,height:e,previous:s,offset:a}),i=Math.ceil(i/2),e=Math.ceil(e/2),s=a,a+=i*e;return{levels:r,dataBytes:Math.max(4,a*4),uniformBytes:Math.max(16,(r.length-1)*t+16)}}class Br{constructor(e){this.device=e}device;pyramid;constants;input;output;raw=new Uint32Array;floats=new Float32Array;depth;build;test;reductions=[];tests;uploadedBytes=0;builtLevels=0;get bytes(){return(this.pyramid?.size??0)+(this.constants?.size??0)+(this.input?.size??0)+(this.output?.size??0)}capacity(e){const t=Math.max(e,1),r=(this.output?.size??0)/20;return r>=t&&r<=2*t?r:t}supported(e,t,r,s=1/0){const a=this.device.limits;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<=0||t<=0||Math.max(e,t)>a.maxTextureDimension2D||!Number.isSafeInteger(r)||r<0||a.maxStorageBuffersPerShaderStage<3||a.maxComputeWorkgroupSizeX<64||a.maxComputeWorkgroupSizeY<8||a.maxComputeInvocationsPerWorkgroup<64||Math.max(Math.ceil(r/64),Math.ceil(e/16),Math.ceil(t/16))>a.maxComputeWorkgroupsPerDimension)return!1;const l=this.capacity(r),n=Math.min(a.maxStorageBufferBindingSize,a.maxBufferSize);if(16+32*l>n)return!1;let o=this.bytes;if(this.output?.size!==20*l&&(o+=16+52*l),this.depth?.width!==e||this.depth.height!==t){const{dataBytes:f,uniformBytes:d}=Mt(e,t,a.minUniformBufferOffsetAlignment);if(f>n||d>a.maxBufferSize)return!1;o+=f+d}return o<=s}prepare(e,t){const r=this.device,{width:s,height:a}=e;if(!this.build){const v=r.createShaderModule({label:"Hi-Z",code:Mr});this.build=r.createComputePipeline({label:"Hi-Z build",layout:"auto",compute:{module:v,entryPoint:"build"}}),this.test=r.createComputePipeline({label:"Hi-Z test",layout:"auto",compute:{module:v,entryPoint:"test"}})}const l=this.capacity(t),n=this.depth?.width!==s||this.depth.height!==a,o=this.output?.size!==20*l;if(this.depth===e&&!o)return;const f=r.limits.minUniformBufferOffsetAlignment,{levels:d,dataBytes:c,uniformBytes:h}=Mt(s,a,f);if(n){C(this.pyramid),C(this.constants),this.pyramid=K(r,"compute",{label:"Hi-Z pyramid",size:c,usage:GPUBufferUsage.STORAGE}),this.constants=K(r,"compute",{label:"Hi-Z levels",size:h,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const v=new Uint32Array(this.constants.getMappedRange());d.forEach((g,m)=>v.set([g.width,g.height,g.previous,g.offset],m*f/4)),this.constants.unmap(),this.uploadedBytes+=d.length*16}o&&(C(this.input),C(this.output),this.raw=new Uint32Array(4+8*l),this.floats=new Float32Array(this.raw.buffer),this.input=K(r,"compute",{label:"Hi-Z input",size:this.raw.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.output=K(r,"compute",{label:"Hi-Z indirect",size:20*l,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_SRC})),this.depth=e;const p=[{binding:0,resource:e.createView({mipLevelCount:1})},{binding:1,resource:{buffer:this.pyramid}},{binding:2,resource:{buffer:this.input}}],u=this.build.getBindGroupLayout(0);this.reductions=d.map((v,g)=>({x:Math.ceil(v.width/16),y:Math.ceil(v.height/16),group:r.createBindGroup({layout:u,entries:[...p,{binding:3,resource:{buffer:this.constants,offset:g*f,size:16}}]})})),this.tests=r.createBindGroup({layout:this.test.getBindGroupLayout(0),entries:[...p,{binding:4,resource:{buffer:this.output}}]})}encode(e,t,r,s=!1,a=1e-5){const{width:l,height:n}=t;if(t.format!=="depth32float"||t.sampleCount!==1||t.dimension!=="2d"||t.depthOrArrayLayers!==1||!(t.usage&GPUTextureUsage.TEXTURE_BINDING)||!this.supported(l,n,r.length))throw new RangeError("Unsupported Hi-Z input");if(this.uploadedBytes=0,this.builtLevels=0,this.prepare(t,r.length),!r.length)return this.output;const{raw:o,floats:f}=this;o[0]=Number(s),o[1]=r.length,f[2]=Number.isFinite(a)&&a>=0?Math.min(1,a):1,f[2]<a&&f[2]<1&&o[2]++;let d=0;for(let p=0;p<r.length;p++){const{rect:u,first:v,count:g}=r[p],m=4+8*p;if(v!==v>>>0||g!==g>>>0)throw new RangeError("Invalid Hi-Z draw range");u&&Number.isInteger(u.left)&&Number.isInteger(u.top)&&Number.isInteger(u.right)&&Number.isInteger(u.bottom)&&u.left>=0&&u.top>=0&&u.right<=l&&u.bottom<=n&&u.left<u.right&&u.top<u.bottom&&u.nearest>=0&&u.nearest<=1?(d=Math.max(d,u.right-u.left,u.bottom-u.top),o[m]=u.left,o[m+1]=u.top,o[m+2]=u.right,o[m+3]=u.bottom,f[m+4]=u.nearest,s&&f[m+4]<u.nearest&&o[m+4]++,!s&&f[m+4]>u.nearest&&o[m+4]--):o.fill(0,m,m+5),o[m+5]=g,o[m+6]=v}const c=16+32*r.length;for(this.device.queue.writeBuffer(this.input,0,o.buffer,0,c),this.uploadedBytes+=c;d>2*2**this.builtLevels;)this.builtLevels++;this.reduce(e);const h=e.beginComputePass({label:"Hi-Z test",...we(e,"hizTest")});return h.setPipeline(this.test),h.setBindGroup(0,this.tests),h.dispatchWorkgroups(Math.ceil(r.length/64)),h.end(),this.output}encodeLevels(e,t){return this.uploadedBytes=0,this.prepare(t,1),this.device.queue.writeBuffer(this.input,0,new Uint32Array(4)),this.uploadedBytes+=16,this.builtLevels=Math.min(5,this.reductions.length),this.reduce(e),{buffer:this.pyramid,width:t.width,height:t.height}}reduce(e){if(this.builtLevels){const t=e.beginComputePass({label:"Hi-Z build",...we(e,"hizBuild")});t.setPipeline(this.build);for(let r=0;r<this.builtLevels;r++){const{group:s,x:a,y:l}=this.reductions[r];t.setBindGroup(0,s),t.dispatchWorkgroups(a,l)}t.end()}}dispose(){C(this.pyramid),C(this.constants),C(this.input),C(this.output),this.input=this.output=this.constants=this.pyramid=void 0,this.depth=this.tests=this.build=this.test=void 0,this.reductions=[],this.raw=new Uint32Array,this.floats=new Float32Array,this.uploadedBytes=0,this.builtLevels=0}}class $r{constructor(e,t,{capacity:r=e.count,readback:s=!1,enabled:a=!0},l=!1,n=!1,o){if(this.mesh=e,this.occluder=l,this.requestInstances=n,this.cellAsset=o,!Number.isSafeInteger(r)||r<0||r>4294967295)throw new RangeError("可见表容量须为非负 32 位整数");this.enabled=a,this.readBytes=s?32+4*Math.min(e.count,r):0,this.report={indirect:!1,reason:a?"empty":"disabled",sourceId:e.id,version:e.instanceVersion,deviceGeneration:t,candidates:0,capacity:r,bytes:0,visible:null,drawn:null,overflow:null,ids:null,commands:null}}mesh;occluder;requestInstances;cellAsset;computed;report;enabled;readBytes;read;length=0;first=0;commandOffset=null;idOffset=null;ordered=!1;hiZ=!1;perInstance=!1;occluded=null;record(e,t,r,s,a,l,n,o=0,f=0){this.commandOffset=o,this.idOffset=f,Object.assign(this.report,{indirect:!0,reason:null,bytes:n+this.readBytes}),this.readBytes&&(this.length=l,this.first=a,this.read=K(e,"readback",{size:this.readBytes,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),t.copyBufferToBuffer(r,o,this.read,0,32),this.readBytes>32&&t.copyBufferToBuffer(s,f,this.read,32,this.readBytes-32))}async result(){const e=this.report;if(!this.read)return e;await this.read.mapAsync(GPUMapMode.READ);const t=new Uint32Array(this.read.getMappedRange()),[r,s,a,l,n,o,f,d]=t;if(r!==this.length||a!==this.first||l||n||!this.perInstance&&d||o+d>e.candidates||f!==+(o>e.capacity)||s!==(f?e.candidates:o))throw Error("无效的间接绘制命令");const c=Array.from(t.subarray(8,8+Math.min(o,e.capacity)));if(this.ordered&&new Set(c).size!==c.length)throw Error("重复的透明源槽");for(let h=0;h<c.length;h++)if(c[h]>=e.candidates||!this.ordered&&h&&c[h]<=c[h-1])throw Error("可见表源槽越界或乱序");return this.perInstance&&(this.occluded=d),Object.assign(e,{drawn:s,visible:o,overflow:!!f,ids:c,commands:Array.from(t.subarray(0,8))}),e}dispose(){C(this.read)}}const oi=oe({base:"vec4f",emission:"vec4f",factors:"vec4f"},"storage","BuiltinSurface"),Pr=oi.fields.map(i=>i.name+": "+i.wgslType+",").join(" "),Bt=48,He=new WeakMap;function li(i){let e=He.get(i);return e||(e={},He.set(i,e),i.onDispose(()=>{He.delete(i)})),e}const Lr=oe({tint:"vec4f"},"storage","BasicTint");class Rr{records=new WeakMap;write(e,t,r,s){const{r:a,g:l,b:n}=e.color,o=Number(e.vertexColors),f=li(e),d=this.records.get(e),c=d?.values;if(c&&d.token===f&&c[0]===Math.fround(a)&&c[1]===Math.fround(l)&&c[2]===Math.fround(n)&&c[3]===o){t.set(c,r),s.builtinMaterialReuses++;return}const h=new Float32Array(Lr.write({tint:[a,l,n,o]}).buffer);t.set(h,r),this.records.set(e,{token:f,values:h}),s.builtinMaterialPacks++}}class Ua{records=new WeakMap;write(e,t,r,s){const{r:a,g:l,b:n}=e.color,o=t?.emissiveIntensity??0,f=t?t.emissive.r*o:0,d=t?t.emissive.g*o:0,c=t?t.emissive.b*o:0,h=t?.roughness??1,p=t?.metalness??0,u=t?.aoMapIntensity??1,v=li(e),g=this.records.get(e),m=g?.values;if(m&&g.token===v&&m[0]===Math.fround(a)&&m[1]===Math.fround(l)&&m[2]===Math.fround(n)&&m[3]===Math.fround(e.opacity)&&m[4]===Math.fround(f)&&m[5]===Math.fround(d)&&m[6]===Math.fround(c)&&m[8]===Math.fround(h)&&m[9]===Math.fround(p)&&m[10]===Math.fround(e.alphaTest)&&m[11]===Math.fround(u)){r.set(m,Bt),s.builtinMaterialReuses++;return}const x=oi.write({base:[a,l,n,e.opacity],emission:[f,d,c,0],factors:[h,p,e.alphaTest,u]}),y=new Float32Array(x.buffer);r.set(y,Bt),this.records.set(e,{token:v,values:y}),s.builtinMaterialPacks++}}const ft=oe({mvp:"mat4x4f",tint:"vec4f"},"uniform","ObjectData"),Cr=ft.size,Aa=ft.fields[1].offset/4;function Ga(i){return ze([{name:"params",kind:"uniform",frequency:"object",visibility:1,group:0,binding:0,dynamic:!0,minBindingSize:Cr,wgslType:"ObjectData"}],i)}const We=64,$t=`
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
`,ja=i=>`
${ft.wgsl}
${i}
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
`,Dr=["float32","float32x2","float32x3","float32x4"];function Ia(i){const{stride:e,offsets:t}=Yi(i);return{arrayStride:e,attributes:i.map(({size:r},s)=>({shaderLocation:6+s,offset:t[s],format:Dr[r-1]}))}}class ci{constructor(e){this.split=e,this.positionStride=e?12:24,this.buffers=e?[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]},{arrayStride:12,attributes:[{shaderLocation:1,offset:0,format:"float32x3"}]}]:[{arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]}],this.nextSlot=this.buffers.length}split;buffers;positionStride;nextSlot;bind(e,t,r=t.size){if(this.split){const s=r===4?0:r/2;e.setVertexBuffer(0,t,0,s),e.setVertexBuffer(1,t,s,s)}else e.setVertexBuffer(0,t,0,r)}}const fi=new ci(!1),Tr=new ci(!0);function Ur({limits:i}){return i.maxVertexBuffers>=4&&i.maxBindGroupsPlusVertexBuffers>=8?Tr:fi}function Ar(i){if(i instanceof Kt)return"lambert";if(i instanceof Zt)return"phong";if(i instanceof Jt)return"toon";if(i instanceof Qt)return"matcap"}function Oa(i,e){i instanceof Kt&&e.set([i.emissive.r,i.emissive.g,i.emissive.b],80),i instanceof Zt&&e.set([i.shininess,i.specular.r,i.specular.g,i.specular.b],80),i instanceof Jt&&(e[80]=i.bands),i instanceof Qt&&(e[80]=+!!i.matcap)}function Gr(i){if(!i)return"";const e="let view = unit(select(u.eye.xyz-input.world,u.viewDir.xyz,u.eye.w>0.));";return i==="matcap"?`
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
    ${i==="phong"?"response+=u.user[0].yzw*pow(saturate(dot(view,reflect(-l,n))),u.user[0].x)*cosine;":""}
    ${i==="toon"?"let bands=u.user[0].x-1.; response=rgb*round(cosine*bands)/(bands*PI);":""}
    light.direct+=power*response*visibility;
  }
  rgb=light.direct+light.indirect${i==="lambert"?" + u.user[0].xyz":""};`}const me=128;function Pt(i,e,t){return i[t]===e[t]&&i[t+1]===e[t+1]&&i[t+2]===e[t+2]&&i[t+4]===e[t+4]&&i[t+5]===e[t+5]&&i[t+6]===e[t+6]&&i[t+8]===e[t+8]&&i[t+9]===e[t+9]&&i[t+10]===e[t+10]&&i[t+12]===e[t+12]&&i[t+13]===e[t+13]&&i[t+14]===e[t+14]&&i[t+15]===e[t+15]}const jr=`
@group(0) @binding(0) var<storage, read> edits: array<vec2u>;
@group(0) @binding(1) var<storage, read_write> destination: array<u32>;
@compute @workgroup_size(64)
fn scatter(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&edits)) {
    let edit = edits[id.x];
    destination[edit.x] = edit.y;
  }
}`,Ir=`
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
}`,Or=`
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
}`,Vr=`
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
}`;class Er{pipeline;positions;translation;rotation;buffers=[];groups=[];scratch=new Uint32Array(0);limit=0;passes=[];get count(){return+!!this.pipeline+ +!!this.translation+ +!!this.rotation+ +!!this.positions}get bytes(){return(this.buffers[0]?.size??0)+(this.buffers[1]?.size??0)}begin(e){this.passes.length=0,this.limit=Math.min(1024*1024,Math.floor(e/2)),this.buffers.some(t=>t&&t.size>this.limit)&&this.release()}scatterLimit(e){return Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize,e.limits.maxComputeWorkgroupsPerDimension*64*8)}encodeCandidates(e,t,r,s,a,l){const n=this.scatterLimit(e),o=s.length/16;if(n<1024||r.size>e.limits.maxStorageBufferBindingSize||l.length*8>n||l.length*2>o/4||l[l.length-1]-l[0]<(me-1)*3)return;const f=Math.min(Math.floor(n/8),l.length*4)*2;this.scratch.length<f&&(this.scratch=new Uint32Array(f));const d=this.scratch,c=this.packSparsePositions(s,a,l,n);if(c){const m=d[0]>>>3,x=d[0]&7,y=this.dispatch(e,t,r,0,n,this.positionPipeline(e),c,m,!0);for(let k=1;k<c;){const z=d[k++]*16;x&1&&(a[z+3]=d[k++]),x&2&&(a[z+7]=d[k++]),x&4&&(a[z+11]=d[k++])}return y}let h=0,p=0,u=0,v=-3;for(let m=0;m<l.length;m++){const x=l[m],y=x*16,k=h;for(let z=y;z<y+16;z++)if(s[z]!==a[z]){if(h>=f)return;d[h++]=z,d[h++]=s[z]}h!==k&&(p++,x-v>2&&u++,v=x)}if(!h)return{bytes:0,writes:0};const g=p+(p-u);if(!(u<me||h/2>p*4||g*8>n))return this.scatter(e,t,r,a,0,n,h)}packSparsePositions(e,t,r,s){const a=this.scratch,l=Math.min(a.length,Math.floor(s/4));let n=0,o=1,f=0,d=-3,c=0;for(let h=0;h<r.length;h++){const p=r[h],u=p*16,v=+(e[u+3]!==t[u+3])|+(e[u+7]!==t[u+7])<<1|+(e[u+11]!==t[u+11])<<2;if(!Pt(e,t,u))return 0;if(v){if(!n){if((v&v-1)===0)return 0;n=v}if(v!==n||o+(n===7?4:3)>l)return 0;p-d>2&&c++,d=p,f++,a[o++]=p,n&1&&(a[o++]=e[u+3]),n&2&&(a[o++]=e[u+7]),n&4&&(a[o++]=e[u+11])}}return c<me||(2*f-c)*8>s?0:(a[0]=f<<3|n,o)}encode(e,t,r,s,a,l,n,o=!1){const f=l===16&&(r.usage&GPUBufferUsage.VERTEX)===0?1:0,d=this.scatterLimit(e);if(!o&&n.length<me*2||d<1024||r.size>e.limits.maxStorageBufferBindingSize)return;let c=0;for(let v=0;v<n.length;v+=2)c+=n[v+1]-n[v];if(!o&&c*l*4>s.length||c*8>d)return;const h=Math.min(Math.floor(d/8),c*l/4);this.scratch.length<2*h&&(this.scratch=new Uint32Array(2*h));const p=this.scratch;let u=0;for(let v=0;v<n.length;v+=2)for(let g=n[v];g<n[v+1];g++){const m=g*l+(o?12:0),x=m+(o?3:l);for(let y=m;y<x;y++)if(s[y]!==a[y]){if(u>=2*h)return;p[u++]=y,p[u++]=s[y]}}return u?this.scatter(e,t,r,a,f,d,u):o?{bytes:0,writes:0}:void 0}scatter(e,t,r,s,a,l,n){const o=this.scratch,f=this.pipeline??=e.createComputePipeline({label:"Forward sparse updates",layout:"auto",compute:{module:e.createShaderModule({code:jr}),entryPoint:"scatter"}}),d=this.dispatch(e,t,r,a,l,f,n,n/2);for(let c=0;c<n;c+=2)s[o[c]]=o[c+1];return d}moveInstances(e,t,r,s,a){const l=s.length/16,n=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize);if(l<16384||(l+1)*4>n||r.size>e.limits.maxStorageBufferBindingSize||l>e.limits.maxComputeWorkgroupsPerDimension*64)return;let o=0,f=1,d=this.scratch;for(let h=0;h<s.length;h+=16){const p=+(s[h+3]!==a[h+3])|+(s[h+7]!==a[h+7])<<1|+(s[h+11]!==a[h+11])<<2;if(!p||!Pt(s,a,h))return;if(p&~o){o|=p;const u=1+l*((o&1)+(o>>1&1)+(o>>2));if(u*4>n)return;d.length<u&&(d=this.scratch=new Uint32Array(u)),d[0]=o,f=1;for(let v=0;v<h;v+=16)o&1&&(d[f++]=s[v+3]),o&2&&(d[f++]=s[v+7]),o&4&&(d[f++]=s[v+11])}o&1&&(d[f++]=s[h+3]),o&2&&(d[f++]=s[h+7]),o&4&&(d[f++]=s[h+11])}const c=this.dispatch(e,t,r,0,n,this.positionPipeline(e),f,l);return a.set(s),c}positionPipeline(e){return this.positions??=e.createComputePipeline({label:"Basic instance positions",layout:"auto",compute:{module:e.createShaderModule({code:Ir}),entryPoint:"updatePositions"}})}translate(e,t,r,s,a,l){const n=s.length/16-1,o=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize),f=17+l.length*(n+1);if(n<1024||f*4>o||r.size>e.limits.maxStorageBufferBindingSize||n>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<f&&(this.scratch=new Uint32Array(f));const d=this.scratch;d.set(s.subarray(0,16)),d[16]=l.length,d.set(l,17);let c=17+l.length,h=!1;for(let v=28;v<s.length;v+=16)for(let g=0;g<l.length;g++){const m=v+l[g];h||=s[m]!==a[m],d[c++]=s[m]}if(!h)return;const p=this.translation??=e.createComputePipeline({label:"Forward view translation",layout:"auto",compute:{module:e.createShaderModule({code:Or}),entryPoint:"translate"}}),u=this.dispatch(e,t,r,1,o,p,f,n);return a.set(s),u}rotate(e,t,r,s,a,l){const n=s.length/16-1,o=l.length,f=Math.min(this.limit,e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize),d=18+o*(n+1),c=1+3*o,h=Math.min(d+16*c,Math.floor(f/4));if(!o||o>3||n<1024||d+c>h||r.size>e.limits.maxStorageBufferBindingSize||n>e.limits.maxComputeWorkgroupsPerDimension*64)return;this.scratch.length<h&&(this.scratch=new Uint32Array(h));const p=this.scratch;p.set(s.subarray(0,16)),p[16]=o,p[17]=n,p.set(l,18);let u=18+o,v=d,g=-1,m=!1;for(let k=0;k<n;k++){const z=16+k*16;let w=g>=0;for(let S=0;S<o;S++){const b=z+l[S],M=g+1+3*S;w&&=s[b]===p[M]&&s[b+4]===p[M+1]&&s[b+8]===p[M+2],m||=s[b]!==a[b]||s[b+4]!==a[b+4]||s[b+8]!==a[b+8]||s[b+12]!==a[b+12],p[u++]=s[b+12]}if(!w){if(v+c>h)return;g>=0&&(p[g]=k),g=v++;for(const S of l){const b=z+S;p[v++]=s[b],p[v++]=s[b+4],p[v++]=s[b+8]}}}if(!m)return;p[g]=n;const x=this.rotation??=e.createComputePipeline({label:"Forward view rotation",layout:"auto",compute:{module:e.createShaderModule({code:Vr}),entryPoint:"rotateView"}}),y=this.dispatch(e,t,r,1,f,x,v,n);return a.set(s),y}dispatch(e,t,r,s,a,l,n,o,f=!1){const d=n*4;let c=this.buffers[s];const h=s?"viewPatches":"objectPatches";if(!c||c.size<d){const g=Math.min(Math.floor(a/4)*4,2**Math.ceil(Math.log2(d))),m=K(e,"objects",{label:h,size:g,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});C(c),this.buffers[s]=c=m}e.queue.writeBuffer(c,0,this.scratch,0,n);const p=f?c.size:d;let u=this.groups[s];if(!u||u.buffer!==c||u.target!==r||u.pipeline!==l||u.size!==p){const g=e.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:c,size:p}},{binding:1,resource:{buffer:r}}]});this.groups[s]=u={buffer:c,target:r,pipeline:l,size:p,group:g}}const v=t.beginComputePass({...we(t,h),label:h});return v.setPipeline(l),v.setBindGroup(0,u.group),v.dispatchWorkgroups(Math.ceil(o/64)),v.end(),this.passes.push(h),{bytes:d,writes:1}}clearProgram(){this.pipeline=void 0,this.translation=void 0,this.rotation=void 0,this.positions=void 0}release(){this.groups.length=0;for(const e of this.buffers)C(e);this.buffers.length=0,this.scratch=new Uint32Array(0)}}function Lt(i){return!!i?.data&&!!i.surface}function qr(i,e){const{first:t,count:r,start:s,length:a}=i;if(r<=Math.max(32,a)||a>16384)return;const l=e.slice(s,s+a).sort(),n=[];for(let p=1;p<a;p++){const u=l[p-1]+1,v=l[p];v-u>=8&&n.push({from:u,to:v})}if(!n.length)return;n.length>15&&(n.sort((p,u)=>u.to-u.from-(p.to-p.from)),n.length=15,n.sort((p,u)=>p.from-u.from));let o=t,f=0;const d=[];for(const p of n)d.push({first:o,count:p.from-o,offset:f}),f+=p.from-o,o=p.to;d.push({first:o,count:t+r-o,offset:f});const c=f+t+r-o;if(c*2>r)return;const h=new Uint32Array(a);for(let p=0;p<a;p++){const u=e[s+p];for(const v of d)if(u<v.first+v.count){h[p]=v.offset+u-v.first;break}}i.count=c,i.compact={runs:d,indices:h}}function Rt(i,e,t,r,s){const{span:a,data:l,surface:n}=s;function o(f,d,c){l.colorOffset?(i.copyBufferToBuffer(l.vertices,f*12,e,d*12,c*12),i.copyBufferToBuffer(l.vertices,l.colorOffset+f*12,e,t/2+d*12,c*12)):i.copyBufferToBuffer(l.vertices,f*24,e,d*24,c*24),i.copyBufferToBuffer(n,f*48,e,t+d*48,c*48)}if(a?.compact)for(const f of a.compact.runs)o(f.first,r+f.offset,f.count);else o(a?.first??0,r,a?.count??l.position.count)}function Ct(i,e,t,r){const s=r.span?.compact,a=s?.indices??r.data.index?.array,l=s?0:r.start,n=s?0:r.span?.first??0;for(let o=0;o<r.length;o++)i[e+o]=t+(a?.[l+o]??l+o)-n}function Ke(i,e,t,r){const s=i[t].material,a=i[r].material,l=e[t],n=e[r];return l&&n&&!n.separate&&s.transparent===a.transparent&&!i[r].mesh.hasDeformation&&n.length>=3&&l.specularAA===n.specularAA&&l.mirror===n.mirror&&l.pose===n.pose&&l.mod.key===n.mod.key&&s.side===a.side&&s.depthTest===a.depthTest&&s.depthWrite===a.depthWrite&&s.colorWrite===a.colorWrite&&(l.textures===n.textures||l.entries.every((o,f)=>o.resource===n.entries[f].resource))}function Fr(i,e){for(let t=12;t<=14;t++)if(Math.floor(i.matrixWorld.elements[t]/32)!==Math.floor(e.matrixWorld.elements[t]/32))return!1;return!0}function Dt(i){return(i.span?.count??i.data.position.count)*76+i.length*4}function Tt(i){return{vertices:i.data.vertices,surface:i.surface,start:i.start,length:i.length,contentRevision:i.data.contentRevision,indexRevision:i.data.indexRevision,count:i.span?.count??i.data.position.count,span:i.span}}function Ze(i,e){return i.vertices===e.data.vertices&&i.surface===e.surface&&i.contentRevision===e.data.contentRevision&&i.indexRevision===e.data.indexRevision&&i.start===e.start&&i.length===e.length&&i.span===e.span}class Va{constructor(e){this.device=e}device;spans=new WeakMap;chunks=new Map;order;slots=new Uint32Array(0);orderedCount=0;validSlots=0;next=new Map;anchors=new Map;spares=new Map;spareBytes=0;recycled=0;bytes=0;rebuilt=0;patched=0;relocated=0;fallback=0;uploaded=0;groupSpan(e,t,r,s){let a=this.spans.get(e);(!a||a.revision!==e.indexRevision)&&this.spans.set(e,a={revision:e.indexRevision,ranges:new Map});const{ranges:l}=a,n=l.get(t);if(n&&n.start===r&&n.length===s)return n;let o=r,f=s;if(e.index){const c=e.index.array;let h=c[r],p=h;for(let u=r+1;u<r+s;u++)h=Math.min(h,c[u]),p=Math.max(p,c[u]);o=h,f=p-h+1}const d={start:r,length:s,first:o,count:f};return e.index&&qr(d,e.index.array),l.set(t,d),d}begin(){this.anchors.clear();for(const[e,t]of this.chunks){if(!t.submitted||t.members.length<64)continue;const r=t.members[0].vertices;this.anchors.set(r,this.anchors.has(r)?-1:e)}this.orderedCount=0,this.recycled=this.rebuilt=this.patched=this.relocated=this.fallback=this.uploaded=0}anchor(e){const t=this.anchors.get(e.data.vertices);if(t===void 0||t<0)return;const r=this.chunks.get(t);if(r&&Ze(r.members[0],e))return t}plan(e,t,r,s,a,l=0,n=0){const o=[],f=n>1&&(s==="instance"||s==="auto")&&this.device.limits.maxBindGroupsPlusVertexBuffers>=7&&n*4<=this.device.limits.maxBufferSize;for(let d=0;d<r.length;){const c=r[d],h=e[c],p=t[c];if(!p){d++;continue}if(!Lt(p)){o.push({first:c,count:1}),d++;continue}let u=1,v,g;if(h.billboard&&p.length>=3)for(;d+u<r.length;){const m=r[d+u],x=e[m],y=t[m];if(m!==c+u||!y||!x.billboard||x.mesh!==h.mesh&&(x.material!==h.material||x.geometry!==h.geometry||y.start!==p.start||y.length!==p.length||y.slot!==p.slot+u||!Ke(e,t,c,m)))break;u++}else if(f&&h.material.transparent&&!h.material.depthWrite&&p.mod.splitView&&p.mod.solidAlpha&&p.length>=3&&!h.mesh.hasDeformation&&!p.separate){for(;d+u<r.length;){const m=r[d+u],x=t[m];if(m!==c+u||!x||x.data!==p.data||x.surface!==p.surface||x.start!==p.start||x.length!==p.length||!Ke(e,t,c,m))break;u++}if(u>1&&(g=this.orderedRun(c,u,t,n,l),!g)){this.fallback++;for(let m=0;m<u;m++)o.push({first:c+m,count:1});d+=u;continue}}else if(s!=="none"&&!p.separate&&p.length>=3&&!h.material.transparent&&!h.mesh.hasDeformation&&!(h.material instanceof ii)){const m=s==="instance"||s==="auto"&&!p.span&&r[d+1]===c+1&&t[c+1]?.data===p.data&&!t[c+1]?.span,x=s==="auto"&&!m,y=!m&&this.anchors.size?this.anchor(p)??c:c;let k=x?Dt(p):0;const z=m?1/0:k>64*1024?1:128,w=x?Math.min(this.device.limits.maxBufferSize,l-this.bytes+this.spareBytes+(this.chunks.get(y)?.buffer.size??0)):0;for(;d+u<r.length&&u<z;){const S=r[d+u];if(S!==c+u||!!p.span!=!!t[S]?.span||m&&p.span)break;if(m&&t[S]===p&&e[S].material===h.material){u++;continue}const b=t[S];if(!Lt(b)||!Ke(e,t,c,S)||(m?b.data!==p.data:!Fr(h,e[S])))break;if(!m&&this.anchors.size&&p.data!==b.data){const M=this.anchor(b);if(M!==void 0&&M!==y)break}if(x){const M=Dt(b);if(M>64*1024||!p.span&&r[d+u+1]===S+1&&!t[S+1]?.span&&t[S+1]?.data===b.data||k+M>w&&u>1)break;k+=M}u++}if(!m&&u>1&&a&&(v=this.merge(c,y,u,t,a,l),!v)){this.fallback++;for(let S=0;S<u;S++)o.push({first:c+S,count:1});d+=u;continue}}o.push({first:c,count:u,merged:v,ordered:g}),d+=u}return o}orderedRun(e,t,r,s,a){this.spareBytes&&this.trim();const l=s*4;if(this.order&&this.order.size!==l&&this.releaseOrder(),!this.order){if(this.bytes+l>a)return;this.order=K(this.device,"batches",{size:l,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.bytes+=l,this.slots=new Uint32Array(s),this.rebuilt++}if(this.bytes>a)return;const n=this.orderedCount*4;for(let o=e;o<e+t;o++){const f=this.orderedCount++,d=r[o].slot;this.slots[f]!==d&&(this.validSlots=Math.min(this.validSlots,f),this.slots[f]=d)}return{buffer:this.order,offset:n}}releaseOrder(){this.order&&(this.bytes-=this.order.size,C(this.order),this.order=void 0,this.validSlots=0,this.slots=new Uint32Array(0))}release(e,t=!1){const r=this.chunks.get(e);if(r){if(this.chunks.delete(e),t&&r.submitted){const s=r.buffer.size;let a=this.spares.get(s);a||this.spares.set(s,a=[]),a.push(r.buffer),this.spareBytes+=s;return}this.bytes-=r.buffer.size,C(r.buffer)}}trim(){for(const e of this.spares.values())for(const t of e)C(t);this.spares.clear(),this.bytes-=this.spareBytes,this.spareBytes=0}reuse(e,t,r,s){const a=e.members;let l=0;for(let f=0;f<a.length;f++){const d=r[t+f],c=a[f];if(!Ze(c,d)&&(c.length!==d.length||c.count!==(d.span?.count??d.data.position.count)||++l>Math.min(8,Math.ceil(a.length/4))))return!1}if(!l)return!0;e.submitted=!1;let n=0,o=0;for(let f=0;f<a.length;f++){const d=r[t+f],c=a[f];if(!Ze(c,d)){if(Rt(s,e.buffer,e.surfaceOffset,n,d),d.data.vertices!==c.vertices||d.data.indexRevision!==c.indexRevision||d.start!==c.start||d.span!==c.span){const h=new Uint32Array(d.length);Ct(h,0,n,d),this.device.queue.writeBuffer(e.buffer,e.indexOffset+o*4,h),this.uploaded+=h.byteLength}a[f]=Tt(d),this.patched++}n+=c.count,o+=c.length}return!0}merge(e,t,r,s,a,l){const n=this.chunks.get(t);if(n?.submitted&&this.bytes-this.spareBytes<=l&&n.members.length===r&&this.reuse(n,e,s,a))return this.chunks.delete(t),this.next.set(e,n),t!==e&&this.relocated++,n;this.release(t,!0);const o=s.slice(e,e+r),f=o.reduce((k,z)=>k+(z.span?.count??z.data.position.count),0),d=o.reduce((k,z)=>k+z.length,0),c=f*24,h=c+f*48,p=h+f*4,u=p+d*4;if(u>this.device.limits.maxBufferSize||u+this.bytes-this.spareBytes>l)return;let v=this.spares.get(u)?.pop();v?(this.spareBytes-=u,this.recycled++):(u+this.bytes>l&&this.trim(),v=K(this.device,"batches",{size:u,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),this.bytes+=u);const g={buffer:v,surfaceOffset:c,slotOffset:h,indexOffset:p,indices:d,submitted:!1,members:o.map(Tt)};this.next.set(e,g);const m=new Uint32Array(f+d);let x=0,y=f;for(const[k,z]of o.entries()){const w=g.members[k].count;Rt(a,v,c,x,z),m.fill(k,x,x+w),Ct(m,y,x,z),y+=z.length,x+=w}return this.device.queue.writeBuffer(v,h,m),this.uploaded+=m.byteLength,this.rebuilt++,g}commit(){for(const e of this.chunks.values())e.submitted=!0}finish(){this.trim();for(const t of this.chunks.keys())this.release(t);const e=this.chunks;if(this.chunks=this.next,this.next=e,this.anchors.clear(),this.orderedCount||this.releaseOrder(),this.order&&this.orderedCount>this.validSlots){const t=this.validSlots,r=this.orderedCount-t;this.device.queue.writeBuffer(this.order,t*4,this.slots,t,r),this.uploaded+=r*4,this.validSlots=this.orderedCount}}dispose(){this.trim(),this.releaseOrder();for(const e of this.chunks.keys())this.release(e);for(const e of this.next.values())C(e.buffer);this.next.clear(),this.anchors.clear(),this.bytes=0}}function Je(i,e,t,r,s,a,l,n,o,f,d="auto",c=0){const h=s*a;if(!Number.isInteger(s)||s<1||!Number.isInteger(a)||a<0||!Number.isInteger(l)||l<0||h>t.length||!Number.isSafeInteger(c)||c<0||c%4||h>r.length||c+h*4>e.size)throw new RangeError("Invalid object upload range");c&&(f=void 0);const p=new Uint32Array(t.buffer,t.byteOffset,h);let u=0,v=0;const g=(w,S)=>{const b=w*s*4,M=(S-w)*s*4;i.writeBuffer(e,c+b,t.buffer,t.byteOffset+b,M),o?.push({offset:c+b,size:M}),r.set(p.subarray(w*s,S*s),w*s),u+=M,v++};if(n){let w=!0;for(let S=0;S<n.length;S++){const b=n[S];if(!Number.isInteger(b)||b<0||b>=a)throw new RangeError("Invalid object slot");S&&b<=n[S-1]&&(w=!1)}if(w||(n=Array.from(new Set(n)).sort((S,b)=>S-b)),f&&d==="auto"&&!o&&l===a&&s===16&&n.length>=me&&(e.usage&GPUBufferUsage.VERTEX)!==0){const S=f.patches.encodeCandidates(f.device,f.encoder,e,p,r,n);if(S)return S}}if(!l&&a)return g(0,a),{bytes:u,writes:v};const m=s===16&&d==="auto"?1:0,x=(w,S)=>{if(n){for(let b=w*s;b<S*s;b++)if(p[b]!==r[b])return!1}return!0},y=[],k=Math.min(l,a),z=n?.length??k;for(let w=0;w<z;w++){const S=n?n[w]:w;if(S>=k)break;const b=(S+1)*s;for(let M=S*s;M<b;M++){if(p[M]===r[M])continue;const $=y[y.length-1];y.length&&S<=$+m&&x($,S)?y[y.length-1]=S+1:y.push(S,S+1);break}}if(k<a){const w=y[y.length-1];y.length&&k<=w+m&&x(w,k)?y[y.length-1]=a:y.push(k,a)}if(d==="auto"&&f&&l===a&&!o&&y.length>=me*2){const w=f.patches.encode(f.device,f.encoder,e,p,r,s,y);if(w)return w}if(d==="full"&&y.length>0||d==="auto"&&s===16&&y.length>128){let w=a;for(let b=0;b<y.length;b+=2)w-=y[b+1]-y[b];if(d==="full"||w*s*4<=(y.length/2-1)*1024){let b=0,M=!0;for(let $=0;$<y.length&&M;$+=2)M=x(b,y[$]),b=y[$+1];if(M&&x(b,a))return g(0,a),{bytes:u,writes:v}}let S=2;for(let b=2;b<y.length;b+=2){const M=y[b],$=y[S-1];(M-$)*s*4<=1024&&x($,M)?y[S-1]=y[b+1]:(y[S++]=M,y[S++]=y[b+1])}y.length=S}for(let w=0;w<y.length;w+=2)g(y[w],y[w+1]);return{bytes:u,writes:v}}const ui=`
struct ClusterTable {
  grid: vec4u,     // x tiles, y tiles, slices, tile width in pixels
  counts: vec4u,   // lights, local capacity, cell header base, index base
  slicing: vec4f,  // near, far, orthographic, padding
  pixel: vec4f,    // pixel to camera slope (perspective) or position (ortho)
  eye: vec4f,
  axisX: vec4f, axisY: vec4f, axisZ: vec4f,
  entries: array<u32>,
}
`,Ea=`
${ui}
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
`,Nr=`
${ui}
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
`;function Ut(i,e=!1){const t=e?["vec2f(0)"]:[],r=(i-t.length)/2;for(let s=0;s<r;s++){const a=(s+.5)*Math.PI*(Math.sqrt(5)-1),l=(s+.5)/r,n=e?l:Math.sqrt(l),o="vec2f("+(n*Math.cos(a)).toFixed(7)+","+(n*Math.sin(a)).toFixed(7)+")";t.push(o,"-"+o)}return t}const At=Xi.flatMap(i=>[...Ut(i.blockerSamples,!0),...Ut(i.filterSamples)]),_r=`
const pcssDisk = array<vec2f,${At.length}>(${At.join(",")});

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
`,Wr=`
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
`,Gt=`
// Per-fragment counters include both cascades in the blend interval.
var<private> shadowTaps: vec3f;
var<private> shadowRadius: f32;
`,Yr=`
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
`,Xr=i=>`${Array.from({length:9},(e,t)=>`let center${t} = vec2f(c${t%3}.x,c${Math.floor(t/3)}.y);
  let ref${t} = v.z - s.split.z + dot(center${t}-uv,slope);
  let t${t} = ${i?`shadowCompare(layer,center${t},ref${t})`:`textureSampleCompareLevel(shadowAtlas,compareDepth,center${t}/vec2f(textureDimensions(shadowAtlas)),i32(layer),ref${t})`};`).join(`
  `)}
  let rowsPCF = vec3f(t1,t4,t7) + mix(vec3f(t0,t3,t6),vec3f(t2,t5,t8),phase.x);`;function Hr(i,e){return`
  let lo = vec2f(0.5);
  let hi = vec2f(s.sizes.x-0.5);
  let base = floor(uv);
  let phase = uv-base;
  let c0 = clamp(base-0.5,lo,hi);
  let c1 = clamp(base+0.5,lo,hi);
  let c2 = clamp(base+1.5,lo,hi);
  ${i?Yr:Xr(e)}
  shadowTaps.y += 9.;
  return (rowsPCF.y + mix(rowsPCF.x,rowsPCF.z,phase.y))*0.25;
`}const jt=`
  let center = clamp(floor(uv)+0.5,vec2f(0.5),vec2f(s.sizes.x-0.5));
  let reference = v.z - s.split.z + dot(center-uv,slope);
  shadowTaps.y += 1.;
  return shadowCompare(layer,center,reference);
`;function di(i,e="full"){if(e==="environment"||e==="sun"||e==="points")return Gt;const t=e==="full",r=e==="pcfSingle"||e==="hardSingle",s=e==="hard"||e==="hardSingle";return`
${Zr(i,t||s)}
${r?"@group("+i+") @binding(3) var<uniform> sunShadow: Shadow;":""}
${e==="pcfSingle"?"@group("+i+") @binding(4) var nearestDepth: sampler;":""}
${Gt}
${t?Wr+_r:""}

fn sampleShadow(layer: u32, p: vec3f, n: vec3f) -> f32 {
  let s = ${r?"sunShadow":"shadows[layer]"};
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
  ${t?`if (s.sizes.z == 0.) { ${jt} }`:""}
  ${s?jt:Hr(r,t)}
}

${t?`${Jr}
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
  let tent = !cube && r==1 && s.padding[0].z>0.;
  let base = floor(uv);
  var wx = vec3f(1.);
  var wy = vec3f(1.);
  if (tent) {
    let phase = uv-base;
    wx = vec3f(1.-phase.x,1.,phase.x);
    wy = vec3f(1.-phase.y,1.,phase.y);
  }
  let plane = dot(receiver-origin,n);
  var total = 0.;
  for (var y = -r; y<=r; y++) {
    for (var x = -r; x<=r; x++) {
      var center = base+vec2f(f32(x),f32(y))+0.5;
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
      // At a texel crossing, the outgoing tap weight reaches zero and
      // overlapping physical taps keep their weights. Both axes sum to two.
      let coverage = select(0.,1.,visible);
      if (tent) { total+=coverage*wx[x+1]*wy[y+1]; }
      else { total+=coverage; }
      shadowTaps.y += 1.;
    }
  }
  return total/select(f32((2*r+1)*(2*r+1)),4.,tent);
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
  ${r?`let depth = dot(u.eye.xyz-p,u.viewDir.xyz);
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
`}const Kr=new WeakSet;function qa(i,e){return Kr.has(e)?i.replace(/\/\/ shadow-group-(\d+)/,(t,r)=>`
@group(${r}) @binding(5) var smallShadowAtlas:texture_depth_2d_array;
@group(${r}) @binding(6) var contactAtlas:texture_depth_2d_array;`).replace("// grouped-compare",`
  let address=shadows[layer].padding[0].xy;
  slot=i32(address.y);
  if(address.x==1.) {
    return textureSampleCompareLevel(smallShadowAtlas,compareDepth,center/vec2f(textureDimensions(smallShadowAtlas)),slot,threshold);
  }`).replace("// grouped-read",`
  let address=shadows[layer].padding[0].xy;
  slot=i32(address.y);
  if(address.x==1.) { return textureLoad(smallShadowAtlas,pixel,slot,0); }
  if(address.x==2.) { return textureLoad(contactAtlas,pixel,0,0); }`):i}function Zr(i,e=!0){return`struct Shadow {
  matrix: mat4x4f, split: vec4f, sizes: vec4f, pcss: vec4f,
  clipToRelative: mat4x4f, taps: vec4f, padding: array<vec4f,4>
}
@group(${i}) @binding(0) var shadowAtlas: texture_depth_2d_array;
@group(${i}) @binding(1) var compareDepth: sampler_comparison;
@group(${i}) @binding(2) var<storage,read> shadows: array<Shadow>;
${e?`// shadow-group-${i}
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
`}const Jr=`fn cubeFace(d: vec3f) -> u32 {
  let a = abs(d);
  let axis = select(select(2u,1u,a.y>=a.z),0u,a.x>=max(a.y,a.z));
  return 2u*axis + select(0u,1u,d[axis]<0.);
}

`,It=`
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

`;function pi(i){return`
${i?It:It.replace("rows: array<vec4f>","rows: array<vec4f,1>")}
@group(0) @binding(14) var<${i?"storage,read":"uniform"}> fogData: FogData;
${i?`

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
  ${i?`if (fogData.rows[0].w>0.) {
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
`}const hi=pi(!0),Qr=pi(!1);function Fa(i,e){return e?i:i.replace(hi,Qr)}const vi=`fn noiseHash(p:vec2f)->f32 {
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
`;function Na(i,e=!1){return`
struct SkyView {
  inverse: mat4x4f,
  zenith: vec4f, horizon: vec4f, ground: vec4f,
  sun: vec4f, direction: vec4f,
  ${i?"eye:vec4f, layer:vec4f, wind:vec4f,":""}
}
@group(0) @binding(0) var<uniform> sky: SkyView;
${i?`
${vi}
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
  ${i?"let source=sky.eye.xyz+select(vec3f(0.),a.xyz/a.w,sky.eye.w>0.);":""}
  return vec4f(${i?"cloudLayer(color,ray,source)":"color"}*sky.zenith.w,1);
}
`}const es=`
${vi}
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
`,ts=`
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
`,is=`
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
`,rs=[[.3120422,-.5834921,.265632,1.6387884,-2.5950996],[-.5200328,.4485613,-.4049691,-1.0618558,3.8726981],[.099862,-.2632028,.6681204,1.6595008,-.613442],[.1117403,.1921598,.3986485,-.1288532,-3.436179],[158e-6,.235172,.0351309,-2.0530737,-2.1155505]],ss=rs.map(([i,e,t,r,s],a)=>`let c${a} = ${i} + y*(${e} + y*(${t} + y*(${r} + y*${s})));`).join(`
  `);function as(i){const e=t=>{const r=ae[i[t]];return`textureSample(${r},${r}Sampler,transformUV(input.uv,physicalParams.maps[${5+t}]))`};return`
  let sheenColor = physicalParams.sheen.rgb${i[0]<0?"":" * "+e(0)+".rgb"};
  let sheenRough = physicalParams.sheen.a${i[1]<0?"":" * "+e(1)+".a"};
  let polar = ${i[2]<0?"vec3f(1.,0.5,1.)":e(2)+".rgb"};
  let fabric = makeFabric(n,input.tangent,dx,dy,dpdx(input.uv.xy),dpdy(input.uv.xy),
    viewDirection(u.eye.xyz-input.world),surface.roughness,sheenColor,sheenRough,polar);`}const ns=`
struct Fabric {
  t: vec3f, b: vec3f, alpha: vec2f,
  color: vec3f, rough: f32, peak: f32, albedo: f32, baseWeight: f32,
}
fn sheenAlbedo(nv: f32, rough: f32) -> f32 {
  let x = nv/(rough + 0.25*nv) - 0.75;
  let y = sqrt(rough) - 0.6;
  ${ss}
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
`;function os(i){const e="physicalParams.diffuse.row1.w";if(i<0)return`let diffuseRoughness = ${e};`;const t=ae[i];return`let diffuseRoughness = ${e} * textureSample(${t},${t}Sampler,transformUV(input.uv,physicalParams.diffuse)).r;`}const ls=`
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
`;function cs(i){const e=t=>{const r=ae[i[t]];return`textureSample(${r},${r}Sampler,transformUV(input.uv,physicalParams.maps[${8+t}]))`};return`
  let strength = physicalParams.film.x${i[0]<0?"":" * "+e(0)+".r"};
  let thickness = ${i[1]<0?"physicalParams.film.w":"mix(physicalParams.film.z,physicalParams.film.w,"+e(1)+".g)"};
  let film = vec2f(strength*smoothstep(0.,1.,thickness),thickness);`}const Ne=12,fs=[610,550,460],us=[35,30,25],gi=Array.from({length:Ne},(i,e)=>{const t=6*(e+.5)/Ne-3;return[...fs.map((s,a)=>4*Math.PI/(s+us[a]*t)),Math.exp(-.5*t*t)]}),ds=gi.reduce((i,e)=>i+e[3],0),ps=gi.map(([i,e,t,r])=>[i,e,t,r/ds]),hs=`
const filmBands = array<vec4f, ${Ne}>(
  ${ps.map(i=>"vec4f("+i.join(",")+")").join(`,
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
  for (var i=0u; i<${Ne}u; i++) {
    let band = filmBands[i];
    let phase = 2.*cos(path*band.xyz);
    let throughS = ts/max(1.+s*(s+phase),vec3f(1e-8));
    let throughP = tp/max(1.+p*(p+phase),vec3f(1e-8));
    reflected += band.w*(1.-0.5*(throughS+throughP));
  }
  return saturate(mix(reflected,incoherent,smoothstep(2200.,3000.,path)));
}
`;function vs(i){return i==="pcf"||i==="pcfSingle"||i==="hard"||i==="hardSingle"}function _a(i,e){if(i.fog||i.lightProbeGrid||i.reflectionProbes.length)return"full";if(!e.length)return"environment";if(e.every(a=>a instanceof Hi&&!(a instanceof Ki)&&!a.castShadow))return"points";const t=e[0];if(e.length!==1||!(t instanceof Zi)||Ji.get(t)?.clouds||Qi.has(t))return"full";if(!t.castShadow)return"sun";const{filter:r,contactLength:s}=t.shadow;return s||r!=="hard"&&r!=="pcf"?"full":t.shadow.cascades!==1?r:r==="pcf"?"pcfSingle":"hardSingle"}const Wa=["color","normal","roughness","direct","indirect","depth","metalness","shadow","cascade","albedo","geometryNormal","emissive","ao","reprojectionError","shadowSamples","shadowRadius","indirectSpecular","indirectDiffuse","specularVisibility"],mi=`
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
`,xi=`
@group(0) @binding(2) var aoTexture: texture_2d<f32>;
fn screenAO(pixel: vec2i) -> f32 {
  let hi = vec2i(textureDimensions(aoTexture,0)) - vec2i(1);
  return textureLoad(aoTexture,clamp(pixel,vec2i(0),hi),0).r;
}
`,gs=`
struct Clearcoat {
  normal: vec3f, strength: f32, rough: f32, a2: f32, nv: f32, baseWeight: f32,
}
fn makeClearcoat(n: vec3f, toEye: vec3f, strength: f32, roughness: f32) -> Clearcoat {
  let nv = saturate(dot(n,viewDirection(toEye)));
  let fresnel = 0.04 + 0.96*pow(1.-nv,5.);
  let r = clamp(roughness,0.05,1.);
  return Clearcoat(n,strength,r,r*r*r*r,nv,1.-strength*fresnel);
}
`,yi=`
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
`,ms=yi+is;function xs(i){if(i==="environment")return"";const e="result.direct = result.visibility * surfaceResponse(lamp.energy.rgb,-lamp.axis.xyz,n,v,diffuse,lobe,rough*rough*rough*rough);";return i==="sun"?`let lamp = sunLight;
  `+e:`
  let lamp = sunLight;
  // GGX multiplies by saturate(N.L). Preserve visibility and tap counters
  // even on the dark side when a diagnostic view requests them.
  if (u.flags.z != 0. || dot(n,-lamp.axis.xyz) > 0.) {
    let shadowInfo = getShadow(lamp,world,geometric,receive);
    result.visibility = shadowInfo.x;
    result.level = shadowInfo.y;
    ${e}
  }`}const bi=(i,e=!1,t=!1,r=!1,s=!1,a=!1,l=!1,n="full",o=!1)=>`
${n==="full"||n==="points"?Nr:""}
${n==="full"?ts+hi+es+ms:yi}
${n==="sun"||vs(n)?"@group(0) @binding(5) var<uniform> sunLight: Light;":""}
struct SpecularLobe {
  f0: vec3f, f90: f32, diffuseF0: vec3f,${s?" film: vec2f,":""} viewLoss: vec3f,
}
fn standardLobe(f0: vec3f) -> SpecularLobe {
  return SpecularLobe(f0,1.,f0${s?",vec2f(0)":""},vec3f(0));
}
fn viewDirection(toEye: vec3f) -> vec3f {
  return unit(select(toEye,u.viewDir.xyz,u.eye.w > 0.));
}
${i?gs:""}
${t?ns:""}
${s?hs:""}
${l?ls:""}
${n==="full"?`var<private> panelVisibility:f32;
fn directLight(lamp: Light, pos: vec3f, n: vec3f, v: vec3f, geometric:vec3f, receive:bool, diffuse: ${l?"RoughDiffuse":"vec3f"}, lobe: SpecularLobe, a2: f32${i?", coat: Clearcoat":""}${t?", fabric: Fabric":""}) -> vec3f {
  if (lamp.origin.w == 4.) {
    panelVisibility=1.;
    var areaCoverage=vec2f(0);
    let center = lamp.origin.xyz-pos;
    let facing = dot(-center,lamp.axis.xyz);
    if (facing<=0.) { return vec3f(0); }
    if (lamp.energy.w>0. && dot(center,center)>lamp.energy.w*lamp.energy.w) { return vec3f(0); }
    let shape = lights[u32(lamp.axis.w)];
    ${!l&&!e&&!i&&!t&&!s?`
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
      total += surfaceResponse(flux,delta*inv,n,v,diffuse,lobe,a2${i?",coat":""}${t?",fabric":""});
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
  return surfaceResponse(power,l,n,v,diffuse,lobe,a2${i?",coat":""}${t?",fabric":""});
}`:""}
fn surfaceResponse(power: vec3f, l: vec3f, n: vec3f, v: vec3f, ${l?"substrate: RoughDiffuse":"diffuse: vec3f"}, lobe: SpecularLobe, a2: f32${i?", coat: Clearcoat":""}${t?", fabric: Fabric":""}) -> vec3f {
  let h = unit(v+l);
  ${l?"let diffuse = roughResponse(substrate,saturate(dot(n,l)),dot(l,v));":""}
  let base = ${t?"fabricLight(power,l,h,n,v,diffuse,lobe,a2,fabric)":"directGGX(power,l,h,n,v,diffuse,lobe,a2)"};
  ${i?`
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
  ${s?"var":"let"} fresnel = lobe.f0 + (lobe.f90 - lobe.f0)*schlick;
  ${s?"var":"let"} reflected = ${e?"lobe.diffuseF0 + (lobe.f90 - lobe.diffuseF0)*schlick":"fresnel"};
  ${s?`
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
              receive: bool, occlusion: f32, fragment: vec3f${a?", diffuseAO: f32"+(o?", splitMetallicPixel: bool":""):""}${i?", coat: Clearcoat":""}${e?", specular: vec4f":""}${t?", fabric: Fabric":""}${s?", film: vec2f":""}${l?", diffuseRoughness: f32, residual: f32":""}) -> Lighting {
  let rough = clamp(surface.roughness,0.05,1.);
  let v = viewDirection(toEye);
  let nv = saturate(dot(n,v));
  var lobe = ${s?"physicalLobe(surface,specular,film)":e?"physicalLobe(surface,specular)":"standardLobe(mix(vec3f(0.04),surface.color,surface.metalness))"};
  // V.H alone underestimates the diffuse loss under a hemisphere of
  // lights at grazing angles. Reserve the view Fresnel once per fragment.
  lobe.viewLoss = lobe.diffuseF0 + (lobe.f90-lobe.diffuseF0)*pow(1.-nv,5.);
  ${s?`var spectral = vec3f(0);
  if (film.x > 0.) {
    spectral = filmFresnel(lobe.f0,nv,film.y);
    lobe.viewLoss = mix(lobe.viewLoss,spectral,film.x);
  }`:""}
  // Only compensate reversed shading normals. At a smooth silhouette
  // N.V alone can become negative through interpolation. Restoring diffuse
  // there produces a bright rim that moves with subpixel rasterization.
  let aligned = smoothstep(0.,.05,dot(n,geometric));
  lobe.viewLoss *= max(smoothstep(-.05,0.,dot(n,v)),aligned);
  ${l?"let substrate = roughSubstrate(surface,diffuseRoughness,nv,residual); let diffuse = substrate.indirect;":"var diffuse = surface.color * (1.-surface.metalness);"}
  var result = Lighting(vec3f(0),vec3f(0),1.,0.);
  var hemisphere = vec3f(0);
  ${n==="full"||n==="points"?`let span = clusterSpan(fragment.xy,toEye);
  var local = 0u;
  var globalIndex = 0u;
  for (var j=0u; j<span.y+span.z; j++) {
    var i = j;
    ${n==="points"?`if (span.x != 0u && span.z == 0u) {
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
    ${n==="points"?`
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
    ${r?"if (lamp.axis.w < 0. && (u32(-lamp.axis.w) & u32(max(u.normal[3].z,0.))) != 0u) { continue; }":""}
    if (lamp.origin.w == 3.) {
      let skyWeight = saturate(0.5 + 0.5*dot(n,lamp.axis.xyz));
      hemisphere += mix(lamp.origin.xyz,lamp.energy.rgb,skyWeight);
      continue;
    }
    let panel=lamp.origin.w==4.;
    let shadowInfo = getShadow(lamp,world,geometric,receive && !panel);
    result.visibility *= shadowInfo.x;
    result.level = max(result.level,shadowInfo.y);
    result.direct += shadowInfo.x * directLight(lamp,world,n,v,geometric,receive,${l?"substrate":"diffuse"},lobe,rough*rough*rough*rough${i?",coat":""}${t?",fabric":""});
    if(panel) { result.visibility*=panelVisibility; }`}
  }`:xs(n)}
  ${a?"diffuse *= diffuseAO;":""}
  ${n==="full"&&r?`// A valid black sample suppresses the probe and global diffuse only.
  var probe=vec4f(0.,0.,0.,1.);
  if (u.normal[3].z >= 0. || probeGrid[0].w != 2.) { probe=probeDiffuse(world,n); }`:n==="full"?"let probe=probeDiffuse(world,n);":"let probe=vec4f(0);"}
  var diffuseLoss = lobe.diffuseF0;
  let localBase = ${n==="full"?"reflectionBase()":"0u"};
  if (u.environment.x > 0. || localBase>0u) {
    // Keep the original scale and order of operations for unprobed scenes.
    let globalGain = select(1.,u.environment.x,localBase>0u);
    let gain = select(u.environment.x,1.,localBase>0u);
    var irradiance = vec3f(0);
    if (probe.w == 0.) { irradiance = textureSampleLevel(env,envSampler,envUV(n),f32(textureNumLevels(env)-1u)).rgb*globalGain; }
    let reflection = ${t?"fabricReflection(n,v,rough,fabric)":"vec4f(reflect(-v,n),rough)"};
    let globalSpec = textureSampleLevel(env,envSampler,envUV(reflection.xyz),envLOD(reflection.w)).rgb*globalGain;
    let radiance = ${n==="full"?"localReflection(localBase,world,reflection.xyz,reflection.w,globalSpec)":"globalSpec"};
    let brdf = textureSampleLevel(lut,lutSampler,vec2f(nv,reflection.w),0.);
    // Reserve the split-sum integral before diffuse and sheen. F0 alone
    // double counts specular energy for smooth grazing-angle surfaces.
    ${s||o?"var":"let"} specEnergy = saturate(lobe.f0*brdf.x+lobe.f90*brdf.y);
    ${s?`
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
      ${o?"var":"let"} extra=multipleScattering(specEnergy,brdf,lobe.f0,lobe.f90);
      diffuseLoss=max(diffuseLoss,specEnergy+extra);${o?`
      let m=surface.metalness;
      if(${a?"splitMetallicPixel":"fract(u.viewDir.w)>=.5"} && brdf.z>.5 &&
         m>0. && m<1. && probe.w==0. && localBase==0u && u.flags.y==0. &&
         all(surface.color>=vec3f(0)) && all(surface.color<=vec3f(1))) {
        // Diffuse already contains (1-m); reserve only dielectric energy.
        // Saturate each single scatter before mixing (the LUT can sum just
        // above one), and mix the nonlinear multiple scatter separately.
        let dielectric=vec3f(.04);
        let sd=saturate(dielectric*brdf.x+brdf.y);
        let sm=saturate(surface.color*brdf.x+brdf.y);
        let ed=multipleScattering(sd,brdf,dielectric,1.);
        let em=multipleScattering(sm,brdf,surface.color,1.);
        specEnergy=mix(sd,sm,m);
        extra=mix(ed,em,m);
        diffuseLoss=max(dielectric,sd+ed);
      }`:""}
      var bounce=select(irradiance*gain,probe.rgb,probe.w>0.);
      ${n==="full"?"if(localBase>0u && probe.w==0. && brdf.z>0.) { bounce=localReflection(localBase,world,n,1.,bounce); }":""}
      result.indirect=irradiance*diffuse*(1.-diffuseLoss)*gain*occlusion +
        radiance*specEnergy*gain*specAO + bounce*extra*occlusion;
    }
    indirectSpecular=radiance*specEnergy*gain*specAO;
    ${t?`
    indirectSpecular*=fabric.baseWeight;
    let sheenIBL = irradiance*fabric.color*fabric.albedo*gain*occlusion;
    result.indirect = result.indirect*fabric.baseWeight + sheenIBL;`:""}
    ${i?`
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
  result.indirect += (ambient*fabric.baseWeight + sheenAmbient)*occlusion`:"result.indirect += ambient*occlusion"}${i?"*coat.baseWeight":""};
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
`,ys=`
${mi}
struct ViewData {
  clipToRelative: mat4x4f, relativeToClip: mat4x4f,
  eye: vec4f, viewDir: vec4f, environment: vec4f, flags: vec4f,
}
@group(0) @binding(0) var<uniform> u: ViewData;
${xi}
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
`,bs=(i=!1)=>`
${ys}
@group(0) @binding(1) var<storage,read> lights: array<Light>;
@group(0) @binding(5) var g2: texture_2d<f32>;
${di(1)}
${bi(!1,!1,!1,!1,!1,!0,!1,"full",i)}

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
  let light = illuminate(surface,world,-relative,n,geometric,${i?"floor(emission.w) >= 2.":"emission.w > 1.5"},
    select(occlusion,params.w,u.environment.w > 0.),pos.xyz,select(1.,ao,u.environment.w > 0.)${i?",fract(emission.w)>=.5":""});
  var rgb = light.direct + light.indirect + surface.emissive;
  if (u.flags.z == 0.) { rgb = applyFog(rgb,relative,u.eye,u.viewDir.xyz); }
  return outputColor(vec4f(rgb,1),surface,light,n,geometric,depth,occlusion,1.);
}
`,Ya=bs(),wi=`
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
`;function it(i,e,t){return`
fn ${i}(vertex: u32, position: vec3f, normal: vec3f, tangent: vec4f) -> PosedVertex {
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
`}const ws=wi+`
@group(2) @binding(0) var<storage,read> pose: PoseData;
@group(2) @binding(1) var<storage,read> joints: array<mat4x4f>;
@group(2) @binding(2) var<storage,read> deformData: array<vec4f>;
`+it("deformVertex","pose","joints");class zi{constructor(e){this.device=e,this.layout=e.createBindGroupLayout({entries:zi.entries()}),this.empty=this.allocate(160);try{this.rigid=this.bind(this.empty,this.empty,this.empty)}catch(t){throw C(this.empty),t}}device;layout;shapes=new Map;palettes=new Map;instances=new Map;empty;rigid;frame=0;disposed=!1;bytes=0;uploaded=0;poseUploads=0;poseReuses=0;reuse=!1;poses=new Map;resolved=new Map;palette(e){let t=e;if(this.reuse){const r=this.resolved.get(e);if(r)t=r;else{const s=new Uint32Array(e.boneMatrices.buffer);let a=2166136261;for(const n of s)a=Math.imul(a^n,16777619);const l=this.poses.get(a)??[];t=l.find(n=>{const o=new Uint32Array(n.boneMatrices.buffer);return o.length===s.length&&o.every((f,d)=>f===s[d])})??e,t===e?(l.push(t),this.poses.set(a,l)):this.poseReuses++,this.resolved.set(e,t)}}return this.shared(this.palettes,t,t.boneMatrices,t.version)}static entries(){return[0,1,2].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}))}allocate(e){if(e>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("蒙皮或形变缓冲超过设备上限");const t=K(this.device,"deformation",{size:e,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.bytes+=e,t}bind(e,t,r){return this.device.createBindGroup({layout:this.layout,entries:[e,t,r].map((s,a)=>({binding:a,resource:{buffer:s}}))})}upload(e,t){this.device.queue.writeBuffer(e,0,t),this.uploaded+=t.byteLength}release(e,t){const r=e.get(t);r&&(e.delete(t),r.unsubscribe?.(),this.bytes-=r.buffer.size,C(r.buffer))}releaseShared(e,t){const r=e.get(t);if(r){for(const[s,a]of this.instances)(a.shape===r.buffer||a.palette===r.buffer)&&this.release(this.instances,s);this.release(e,t)}}shared(e,t,r,s){let a=e.get(t);if(a&&a.buffer.size!==r.byteLength&&(this.releaseShared(e,t),a=void 0),!a){const l=this.allocate(r.byteLength),n=t.onDispose(()=>this.releaseShared(e,t));a={buffer:l,frame:this.frame,version:void 0,unsubscribe:n},e.set(t,a)}return a.version!==s&&(this.upload(a.buffer,r),e===this.palettes&&this.poseUploads++,a.version=s),a.frame=this.frame,a.buffer}get(e){if(this.disposed)throw new Error("变形缓存已销毁");if(!e.hasDeformation)return this.release(this.instances,e),this.rigid;const t=er(e.geometry,e.id);if(!t.count)return this.rigid;const r=this.shared(this.shapes,e.geometry,t.vertices,t),s=e instanceof ir?e:null,a=s?this.palette(s.skeleton):this.empty,l=e.morphTargetInfluences.length,n=144+Math.max(l,4)*4;let o=this.instances.get(e);if(!o||o.shape!==r||o.palette!==a||o.buffer.size!==n){this.release(this.instances,e);const f=this.allocate(n);try{o={buffer:f,shape:r,palette:a,version:void 0,frame:this.frame,group:this.bind(f,a,r)},this.instances.set(e,o)}catch(d){throw this.bytes-=f.size,C(f),d}}return e.poseVersion!==o.version&&(this.upload(o.buffer,tr(e,t.count,t.maxJoint)),o.version=e.poseVersion),o.frame=this.frame,o.group}beginFrame(e=!1){this.reuse=e,this.resolved.clear(),this.poses.clear(),this.poseReuses=0,this.frame++,this.uploaded=this.poseUploads=0,this.sweep(this.instances),this.sweep(this.shapes),this.sweep(this.palettes)}sweep(e){for(const[t,r]of e)r.frame<this.frame-1&&this.release(e,t)}dispose(){if(!this.disposed){this.disposed=!0,this.poses.clear(),this.resolved.clear();for(const e of this.instances.keys())this.release(this.instances,e);for(const e of this.shapes.keys())this.release(this.shapes,e);for(const e of this.palettes.keys())this.release(this.palettes,e);C(this.empty),this.bytes=0}}}const Re=oe({displacement:"vec4f",displacementUV:de,vertexUser:{array:"vec4f",length:2}},"storage","Displacement"),rt=Re.size/4,zs=qe(Re),[Ss,ks,Ms]=Re.fields.map(i=>i.offset/4),st=Re.fields[2].size/4;function Xa(i,e,t){const r=i.displacementMap,{displacementScale:s,displacementBias:a}=i;if(!Number.isFinite(Math.fround(s))||!Number.isFinite(Math.fround(a)))throw new RangeError("Non-finite displacement");if(!Number.isInteger(t)||t<0||t%(Re.align/4)||t+rt>e.length)throw new RangeError("Expected an aligned displacement block");if(e.fill(0,t,t+rt),r){if(r.semantic!=="data"||r.channel!==0&&r.channel!==1)throw new TypeError("Displacement requires data semantics and UV0 or UV1");e.set([s,a,1,0],t+Ss),ri(i,r,e,t+ks,"displacementMap")}i.vertexExtension&&Object.keys(i.vertexExtension.uniforms).length<=st&&Bs(i,e,t+Ms)}function Bs(i,e,t){if(!Number.isInteger(t)||t<0||t+st>e.length)throw new RangeError("Invalid vertex uniform range");const r=Object.values(i.vertexExtension?.uniforms??{});if(r.length>32||t+r.length>e.length)throw new RangeError("Invalid vertex uniform range");e.fill(0,t,t+Math.max(st,r.length)),r.forEach(({value:s,type:a},l)=>{if(a!=="f32"||!Number.isFinite(Math.fround(s)))throw new TypeError("Expected finite f32 vertex uniforms");e[t+l]=s})}function Ha(i){const e=i.vertexExtension;return e?JSON.stringify([e.wgsl,Object.keys(e.uniforms)]):""}function ut(i){const e=i.vertexExtension;return e?`
    struct VertexInput { uv0: vec2f }
    struct VertexParams { ${Object.keys(e.uniforms).map(s=>s+": f32,").join(" ")||"dummy: f32,"} }
    ${e.wgsl.replace(/\bParams\b/g,"VertexParams")}
  `:""}function dt(i,e,t,r,s=0){if(!i.vertexExtension)return e;const l=Object.keys(i.vertexExtension.uniforms).map((n,o)=>r+"["+(s+(o>>2))+"]["+(o&3)+"]").join(", ")||"0.0";return"deform("+e+", VertexInput("+t+".xy), VertexParams("+l+"))"}function $s(i,e=!1){const t=ut(i),r=dt(i,"local","uv",e?"nodeParams":"u.vertexUser",e?8:0);return`
    ${t}
    fn displaceVertex(pos: vec3f, normal: vec3f, uv: vec4f) -> vec3f {
      var local = pos;
      if (u.displacement.z > 0.0) {
        let height = textureSampleLevel(t6, s6, transformUV(uv, u.displacementUV), 0.0).r;
        let direction = normal * inverseSqrt(max(dot(normal, normal), 1e-20));
        local += direction * (height * u.displacement.x + u.displacement.y);
      }
      return ${r};
    }
  `}function Si(i){if(!i.iridescence)return;const e=[i.transmissionMap,i.thickness&&i.thicknessMap,i.diffuseRoughness&&i.diffuseRoughnessMap];let t=0;return ue.map(r=>{if(!i[r])return-1;for(;e[t];)t++;if(t>=e.length)throw new RangeError("透射最多同时启用 3 张扩展贴图，无法绑定 "+r);return t++})}function Ps(i){if(!(i instanceof lt)||!i.sheen&&!i.anisotropy)return;let e=0;return si.map(t=>{if(!i[t]||!(t==="anisotropyMap"?i.anisotropy:i.sheen))return-1;for(;e<ae.length&&(e>=3||i.clearcoat)&&i[ae[e]];)e++;if(e>=ae.length)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 "+t);return e++})}function Ls(i,e){if(!(i instanceof lt)||!i.iridescence)return;let t=0;return ue.map(r=>{if(!i[r])return-1;for(;t<ae.length&&(e?.includes(t)||(t>=3||i.clearcoat)&&i[ae[t]]);)t++;if(t>=ae.length)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 "+r);return t++})}function Rs(i,e,t){if(!i.diffuseRoughness)return;if(!i.diffuseRoughnessMap)return-1;const r=ae.findIndex((s,a)=>!e?.includes(a)&&!t?.includes(a)&&(!(a>=3||i.clearcoat)||!i[s]));if(r<0)throw new RangeError("Physical 同时启用的扩展贴图不能超过 5 张，无法绑定 diffuseRoughnessMap");return r}function Cs(i,e,t,r){const{vertex:s,passes:a}=i.meshProgram;return`
struct MeshObject {
  mvp: mat4x4f, model: mat4x4f, reserved: array<vec4f, ${e/4-8}>
}
@group(0) @binding(0) var<storage,read> meshObjects: array<MeshObject>;
${i.bindings.layout.wgsl}
@group(1) @binding(20) var<uniform> meshParams: Params;
${t?"@group(3) @binding(0) var<uniform> meshLight: mat4x4f;":""}
fn meshClip(index:u32, local:vec3f)->vec4f {
  return ${t?"meshLight * (meshObjects[index].model * vec4f(local,1.))":"meshObjects[index].mvp * vec4f(local,1.)"};
}
${a.surface??""}
${s}
${r?a.depth:i.fragmentShader}
`}function ki(i,e=!1){return`
${e?`
@group(0) @binding(${i}) var<storage,read> sectionData: array<vec4f>;
fn sectionProjection(slot:u32) -> mat4x4f {
  let k = 4u + slot*4u;
  return mat4x4f(sectionData[k],sectionData[k+1u],sectionData[k+2u],sectionData[k+3u]);
}`:`@group(0) @binding(${i}) var<storage,read> sectionPlanes: array<array<vec4f,6>>;`}
fn outsideSection(slot:u32, local:vec3f) -> bool {
  ${e?"let base = 4u + 4u*((arrayLength(&sectionData)-4u)/10u) + slot*6u;":""}
  for (var i=0u; i<6u; i++) {
    if (dot(${e?"sectionData[base+i]":"sectionPlanes[slot][i]"},vec4f(local,1.)) < 0.) { return true; }
  }
  return false;
}`}const Ot=new Map,Ds=["t0","s0","t1","s1","t2","s2","t3","s3","t4","s4","t5","s5","env","lut","envSampler","lutSampler","t6","s6","maskTex","maskSampler"].map((i,e)=>({name:i,frequency:"material",group:1,binding:e,visibility:e===16||e===17?1:2,kind:(e<12||e>=16?e%2===1:e>=14)?"sampler":"texture"}));function Ts(i="",e=!1,t=!1){const r=i+(t?":scene":"")+(e?":compare":"");let s=Ot.get(r);if(!s){const a=Ds.slice();for(const[l,n]of Array.from(i).entries()){const o=n==="f"?"video":n==="a"||n==="v"?"data":"target";a.push({name:o+l,frequency:"material",group:1,binding:21+l,visibility:2,kind:n==="d"?"depth":"texture",dimension:n==="a"?"2d-array":n==="v"?"3d":"2d"})}e&&a.push({name:"depthSampler",frequency:"material",group:1,binding:23,visibility:2,kind:"comparison"}),t&&a.push({name:"sceneColor",frequency:"material",group:1,binding:24,visibility:2,kind:"texture"},{name:"sceneDepth",frequency:"material",group:1,binding:25,visibility:2,kind:"depth"}),s=ze(a,{maxBindGroups:4}),Ot.set(r,s)}return s}const at={frequency:"material",group:1,visibility:2},Us=ze([{...at,binding:20,name:"lightMap",kind:"texture"},{...at,binding:21,name:"lightSampler",kind:"sampler"}],{maxBindGroups:4}),As=ze([{...at,binding:20,name:"sceneDepth",kind:"depth"}],{maxBindGroups:4}),Mi=`
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f {
  let uv=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return vec4f(uv*2.-1.,0.,1.);
}
struct Settings { inverseProjection:mat4x4f, output:vec4f, balance:mat3x3f }
@group(0) @binding(0) var<uniform> settings: Settings;
`,Ka=Mi+`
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
`,Ce=Mi+`
@group(0) @binding(1) var source:texture_2d<f32>;
fn pixel(p:vec2i)->vec3f {
  return textureLoad(source,clamp(p,vec2i(0),vec2i(textureDimensions(source))-1),0).rgb;
}
`,_e=64,Gs=Array.from({length:_e},(i,e)=>{const t=Math.sqrt((e+.5)/_e),r=e*Math.PI*(3-Math.sqrt(5));return`vec2f(${t*Math.cos(r)},${t*Math.sin(r)})`}),Za=Ce+`
@group(0) @binding(2) var depths:texture_depth_2d;
const disk = array<vec2f,${_e}>(${Gs.join(",")});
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
  for (var i=0u;i<${_e}u;i++) {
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
`,Ja=Ce+`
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
`;function Bi(i){return Ce+`
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f {
  var glow = vec3f(0.);
  for(var i=-3;i<=3;i++) {
    for(var j=-3;j<=3;j++) {
      let weight = f32((4-abs(i))*(4-abs(j)))/256.;
      let c = pixel(vec2i(p.xy)+vec2i(i,j));
      glow+=max(c-1.,vec3f(0.))*weight;
    }
  }
  ${i?`
  let value=textureLoad(source,vec2i(p.xy),0);
  let halo=glow*0.35;
  // Source-over coverage for the halo. Transparent black remains untouched.
  let amount=saturate(max(halo.r,max(halo.g,halo.b)));
  return vec4f(value.rgb+halo,value.a+(1.-value.a)*amount);`:"return vec4f(pixel(vec2i(p.xy))+glow*0.35,1.);"}
}
`}const Qa=Bi(!1),en=Bi(!0),nt="(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14)";function pt(i,e=!1,t,r=!1){return Ce+`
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
${i==="off"?"":"@group(0) @binding(2) var<uniform> gradingParams:vec2f;"}
${i==="grading"?`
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
  ${i==="off"?"":`
  // Elliptic falloff in normalized screen space. Work before the tone curve.
  let q=p.xy/vec2f(textureDimensions(source))*2.-1.;
  c*=1.-gradingParams.y*smoothstep(.1,1.,.5*dot(q,q));`}
  c=max(settings.balance*c,vec3f(0.));
  if (settings.output.y==3.) { c=neutralTone(c); }
  if (settings.output.y==4.) { c=agxTone(c); }
  if (settings.output.y==1.) { c=c/(1.+c); }
  if (settings.output.y==2.) { c=${nt}; }
  ${i==="grading"?`
  c=mix(saturate(c),lookup(saturate(c)),gradingParams.x);`:""}
  ${r?`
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
`}const tn=pt("off"),rn=pt("vignette"),sn=pt("grading");function $i(i){return Ce+`
@group(0) @binding(2) var linearSampler:sampler;
fn luma(c:vec4f)->f32 {return dot(c.rgb,vec3f(.299,.587,.114))${i?"+c.a*.25":""};}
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
  if(high-low<max(.0312,high*.125)) {return ${i?"c":"vec4f(c.rgb,1.)"};}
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
  return ${i?"filtered":"vec4f(filtered.rgb,1.)"};
}
`}const an=$i(!1),nn=$i(!0),ot={frequency:"material",group:1,visibility:2},js=ae.flatMap((i,e)=>[{...ot,binding:21+2*e,name:i,kind:"texture"},{...ot,binding:22+2*e,name:i+"Sampler",kind:"sampler"}]);function Is(i,e,t){const r=ae.length+(e||i?si.length:0)+(e?ue.length:0),s=oe({specular:"vec4f",optics:"vec4f",maps:{array:de,length:r},...e||i?{sheen:"vec4f",anisotropy:"vec4f"}:{},...e?{film:"vec4f"}:{},...t?{diffuse:de}:{}},"uniform","PhysicalParams"),a=ze([{...ot,binding:20,name:"physicalParams",kind:"uniform",minBindingSize:s.size,wgslType:"PhysicalParams"},...js],{maxBindGroups:4}),l=Object.fromEntries(s.fields.map(f=>[f.name,f.offset/4])),n=s.fields.find(f=>f.name==="maps").stride/4,o="struct PhysicalParams { "+qe(s)+` }
`+a.wgsl;return{layout:s,resources:a,offsets:l,stride:n,wgsl:o}}const Os=[];function Vs(i,e,t){const r=(e?4:i?2:0)+Number(t);return Os[r]??=Is(i,e,t)}const Es=(i,e=!1,t=!1)=>`
${Vs(i,e,t).wgsl}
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
`,qs=`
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
`,ht={optics:"vec4f",attenuation:"vec4f",maps:{array:"mat2x4f",length:2},background:"vec4f"},Se=oe(ht,"uniform","TransmissionParams"),Ye=oe({...ht,diffuse:"mat2x4f"},"uniform","TransmissionParams"),De=oe({...ht,diffuse:"mat2x4f",film:"vec4f",filmMaps:{array:"mat2x4f",length:2}},"uniform","TransmissionParams"),le={frequency:"material",group:1,visibility:2},Fs=[{...le,binding:21,name:"opaqueColor",kind:"texture"},{...le,binding:22,name:"opaqueDepth",kind:"depth"},{...le,binding:23,name:"transmissionMap",kind:"texture"},{...le,binding:24,name:"transmissionSampler",kind:"sampler"},{...le,binding:25,name:"thicknessMap",kind:"texture"},{...le,binding:26,name:"thicknessSampler",kind:"sampler"},{...le,binding:27,name:"sceneSampler",kind:"sampler"}];function vt(i){const e=i.size;return ze([{...le,binding:20,name:"glass",kind:"uniform",minBindingSize:e,wgslType:"TransmissionParams"},...Fs,...i!==Se?[{...le,binding:28,name:"diffuseRoughnessMap",kind:"texture"},{...le,binding:29,name:"diffuseRoughnessSampler",kind:"sampler"}]:[]],{maxBindGroups:4})}const Pi=vt(Se),Li=vt(Ye),Ns=vt(De),Ve=["transmissionMap","thicknessMap","diffuseRoughnessMap"],Ri=["transmissionSampler","thicknessSampler","diffuseRoughnessSampler"];function _s(i){const e=t=>{const r=i[t],s=`UV(glass.filmMaps[${t}][0],glass.filmMaps[${t}][1])`;return`textureSample(${Ve[r]},${Ri[r]},transformUV(uv,${s}))`};return`
fn filmIndex() -> f32 { return glass.film.y; }
fn glassFilm(uv: vec4f) -> vec2f {
  let strength = glass.film.x${i[0]<0?"":" * "+e(0)+".r"};
  let nm = ${i[1]<0?"glass.film.w":"mix(glass.film.z,glass.film.w,"+e(1)+".g)"};
  return vec2f(strength*smoothstep(0.,1.,nm),nm);
}`}function Ws(i=!1,e=!1,t){const r=e?"vec3f":"vec2f";return`
${(t?De:e?Ye:Se).wgsl}
${(t?Ns:e?Li:Pi).wgsl}
${t?_s(t):""}

fn transmissionFactors(uv: vec4f) -> ${r} {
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
                   front: bool, occlusion: f32, factors: ${r}${t?", film: vec2f":""}) -> Lighting {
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
  ${i?`if (factors.y > 0. && ior > 1.) {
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
`}const gt=`fn transformUV(coords: vec4f, m: UV) -> vec2f {
  let v = vec3f(select(coords.xy,coords.zw,m.row0.w > 0.5),1);
  return vec2f(dot(m.row0.xyz,v),dot(m.row1.xyz,v));
}`,Le=["map","roughnessMap","metalnessMap","normalMap","emissiveMap","aoMap"],mt=oe({maps:{array:de,length:Le.length}},"storage","MaterialMaps"),Xe=oe({reference:"vec4f",range:"vec4f",maskUV:de},"storage","DistanceRows"),Ys=oe({lightUV:de,maskUV:de},"storage","LightRows"),Xs=88,on=mt.fields[0].stride/4,Hs=Xs+mt.size/4,xt=Hs+rt,ln=xt+Xe.fields[1].offset/4+1,cn=xt+Xe.fields[2].offset/4,Ks=xt+Xe.size/4;function fn(i,e=!0,t,r=!1,s=!1,a=!1){const l=i instanceof or,n=i.blending==="additive",o=Ar(i),f=i.transparent&&i.premultipliedAlpha,d=l&&e&&i.softDistance>0,c=i instanceof ii?i:void 0;c&&(a=!1);const h=i instanceof Ue?i.extension:null,p=tt(h),u=p?.outputs??[],v=p?.maps??[],g=p?.attributes??[],m=p?.varyings??[],x=(p?.uniformCount??0)>8||(tt(i.vertexExtension)?.uniformCount??0)>8,y=i instanceof lr?i:null,k=(h??y)?.uniforms??{},z=Object.keys(k),w=y?.bindings?.layout,S=!!y?.opaqueSnapshot,b=!!y?.inputs.includes("fragmentPosition"),M=!!y?.depthCompare,$=y?.videoInput?"f":y?.dataInputs.length?y.dataInputs.map(Y=>Y.dimension==="3d"?"v":"a").join(""):y?.targetInputs.map(Y=>Y.format==="depth32float"?"d":"c").join("")??"";if(w&&z.length)throw new TypeError("不能同时指定 uniforms 和 bindings");if(z.length>8&&!p)throw new RangeError("当前版本最多支持八个标量 Uniform");const B=h?.wgsl??y?.fragmentShader??"",L=y?"custom":i instanceof Ue?"standard":i instanceof Fi?"normal":i instanceof Ni?"depth":i instanceof _i?"distance":i instanceof Wi?"shadow":"basic",R=$s(i,x),G=rr(i),X=G&&i.dispersion>0,I=G&&i.diffuseRoughness>0,Z=G?Si(i):void 0,N=!G&&sr(i),T=!G&&ar(i),_=T?Ps(i):void 0,W=T?Ls(i,_):void 0,D=T?Rs(i,_,W):void 0,F=!G&&i instanceof Ue&&!!i.lightMap;if((x||v.length)&&(y||G||T||F||i instanceof lt))throw new RangeError("Extended node bindings require a Basic or Standard material without lightMap");if(T&&F)throw new RangeError("lightMap 与扩展 Physical 参数组合超过 16 个片元采样纹理槽");const ie=(a?"section:":"")+(s?"rigid:":"")+JSON.stringify([L,o,f,z,B,h?.id,h?.version,R,c?.meshProgram])+(w?":"+w.layoutKey:"")+($?":targets:"+$:"")+(M?":compare":"")+(S?":scene":"")+(b?":frag-position":"")+(g.length?":attributes:"+g.map(Y=>Y.size).join(","):""),J=t&&i instanceof Ue&&!h&&!i.vertexExtension&&!N&&!T&&!G&&!F,q=J?Le.reduce((Y,Te,P)=>i[Te]?Y|1<<P:Y,i.alphaMap?1<<Le.length:0):void 0,re=J?t:"full",ne=ie+(l?":billboard":"")+(d?":soft":"")+(N?":clearcoat":"")+(T?":physical":"")+(F?":lightMap":"")+(_?":fabric:"+_.join(","):"")+(G?":transmission":"")+(X?":dispersion":"")+(W?":film:"+W.join(","):"")+(D!==void 0?":diffuse:"+D:"")+(I?":roughGlass":"")+(Z?":filmGlass:"+Z.join(","):""),U=!a&&q===0&&!i.vertexColors&&i.alphaTest===0&&!l;return{key:ne+(U?":solidAlpha":"")+(q!==void 0?":maps:"+q:"")+(re==="full"?"":":light:"+re),baseKey:ie,simple:o,premultiply:f,surfaceKey:ne,solidAlpha:U,mapMask:q,lighting:re,splitView:r,sections:a,rigid:s,snapshot:S,fragmentPosition:b,billboard:l,additive:n,soft:d,clearcoat:N,physical:T,fabric:_,film:W,diffuse:D,lightMap:F,transmission:G,dispersion:X,roughGlass:I,filmGlass:Z,kind:L,names:z,uniforms:k,code:B,displacement:R,layout:w,targets:$,comparison:M,raw:c,varyings:m,attributes:g,wide:x,nodeMaps:v,nodeFields:u}}const Zs=i=>`
struct RigidRecord { ${i?"clip: mat4x4f, x: vec4f, y: vec4f, z: vec4f, nx: vec4f, ny: vec4f, nz: vec4f":"x: vec4f, y: vec4f, z: vec4f, tint: vec4f"} }
@group(2) @binding(0) var<storage,read> rigid: array<RigidRecord>;
@group(2) @binding(1) var<storage,read> visibleSlots: array<u32>;
@group(2) @binding(2) var<storage,read> drawCommand: array<u32>;
`;function un(i,e=!1,t="legacy",r=!1,s=!1,a,l=!1,n=16,o=!1,f=!1,d=!1){const c=e||t==="prepass";if(i.raw)return Cs(i.raw,Ks,e,c);const h=t==="gbuffer",p=i.clearcoat&&!c&&!h,u=i.physical&&!c&&!h,v=i.transmission&&!c&&!h,g=u?i.fabric:void 0,m=u?i.film:void 0,x=u?i.diffuse:void 0,y=i.lightMap&&!c&&!h,k=y?"u.normal[3].x,u.normal[3].y":"u.range.y,u.range.z",{kind:z,names:w,code:S,varyings:b}=i,M=i.attributes.map(({size:U},j)=>", @location("+(6+j)+") nodeAttr"+j+":"+(U===1?"f32":"vec"+U+"f")).join(""),$=i.attributes.map(({size:U},j)=>U===4?",nodeAttr"+j:",vec4f(nodeAttr"+j+",0.".repeat(4-U)+")").join(""),B=U=>i.nodeFields.includes(U),L=B("alphaTest")||B("opacity"),R=U=>"SurfaceInput(input.uv.xy,input.color.rgb,"+U+",input.world"+b.map(j=>",input."+j.name).join("")+")",G=w.length?w.map(U=>U+": f32,").join(" "):"dummy: f32,",X=w.map((U,j)=>(i.wide?"nodeParams[":"u.user[")+Math.floor(j/4)+"]["+j%4+"]").join(", ")||"0.0",I=i.layout?"materialParams":"Params("+X+")",Z=Ts(i.targets,i.comparison,i.snapshot).wgsl,N=i.snapshot?"FragmentInput(input.uv.xy,input.position,input.world)":i.fragmentPosition?"FragmentInput(input.uv.xy,input.position)":"FragmentInput(input.uv.xy)",{lighting:T,mapMask:_}=i,W=t==="aces"||t==="acesDisplay"||t==="linear",D=i.solidAlpha&&i.splitView&&W&&T!=="full",F=Math.min(8,n-b.length);if(b.length&&F<(D?8:i.sections?7:6))throw new RangeError("Node varyings exceed maxInterStageShaderVariables");const ie=U=>h||_===void 0||!!(_&1<<U),J=ie(3),q=i.sections?"if (outsideSection(input.objectIndex,input.sectionPoint)) { discard; }":"",re=c||ie(Le.length),ne=Le.map((U,j)=>ie(j)?`let uv${j} = transformUV(input.uv, u.maps[${j}]);
     let tex${j} = textureSample(t${j}, s${j}, uv${j});`:`let tex${j} = vec4f(1.);`).join(`
`);return`
${nr.wgsl}
struct ObjectData {
  ${i.splitView?"":"mvp: mat4x4f,"} model: mat4x4f, normal: mat4x4f,
  ${Pr} eye: vec4f,
  environment: vec4f, flags: vec4f, normalInfo: vec4f, viewDir: vec4f,
  user: array<vec4f, 2>, ${qe(mt)}
  ${zs}
  ${qe(y?Ys:Xe)}
}
${mi}
${i.soft&&!c?As.wgsl:""}
@group(0) @binding(0) var<storage,read> objects: array<ObjectData>;
${i.sections?ki(3,i.splitView):""}
${i.splitView&&!e&&!i.sections?`struct ForwardView {
  eye: vec4f, environment: vec4f, flags: vec4f, viewDir: vec4f, clip: array<mat4x4f>,
}
@group(0) @binding(3) var<storage,read> cameraData: ForwardView;`:""}
${i.splitView&&!e?`struct CameraHeader { eye: vec4f, environment: vec4f, flags: vec4f, viewDir: vec4f }
@group(0) @binding(4) var<uniform> cameraHeader: CameraHeader;`:""}
var<private> u: ObjectData;
@group(0) @binding(1) var<storage,read> lights: array<Light>;
${t==="hdr"?xi:""}
${Z}
${y?Us.wgsl:""}
${re?`fn maskAlpha(uv: vec4f) -> f32 {
  return textureSample(maskTex,maskSampler,transformUV(uv,u.maskUV))[u32(u.maskUV.row1.w)];
}`:""}
${l?Zs(l==="projected"):i.rigid?"":ws}
${i.wide?"@group(1) @binding(20) var<uniform> nodeParams: array<vec4f,16>;":""}
${i.rigid?"":i.displacement}
${e?"@group(3) @binding(0) var<uniform> shadowMatrix: mat4x4f;":""}
struct Varyings {
  @builtin(position) position: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) color: vec4f,
  @location(3) uv: vec4f,
  @location(4) tangent: vec4f,
  @location(5) @interpolate(flat) objectIndex: u32,${b.map((U,j)=>`
  @location(`+(F+j)+") "+U.name+": "+U.type+",").join("")}
  ${i.sections?"@location(6) sectionPoint: vec3f,":""}
  ${D?`@location(6) @interpolate(flat) surfaceData: vec4f,
  @location(7) @interpolate(flat) emission: vec4f,`:""}
}
${i.layout?i.layout.wgsl+`
@group(1) @binding(20) var<uniform> materialParams: Params;`:"struct Params { "+G+" }"}
struct SurfaceInput { uv0: vec2f, color: vec3f, normal: vec3f, position: vec3f${b.map(U=>", "+U.name+": "+U.type).join("")} }
struct FragmentInput { uv0: vec2f${i.snapshot?", position: vec4f, world: vec3f":i.fragmentPosition?", position: vec4f":""} }
${i.nodeFields.length?"var<private> node_pixel:vec2f; var<private> node_instance:f32; var<private> nodeNormalLocal:vec3f;":""}
${S}
@vertex fn vertexMain(@builtin(instance_index) instance:u32, ${r?"@location(5) slot:u32,":""}
    @builtin(vertex_index) vertexIndex:u32, @location(0) pos: vec3f, @location(1) color: vec3f,
    @location(2) normalAlpha: vec4f, @location(3) uv: vec4f, @location(4) tangent: vec4f${M}) -> Varyings {
  var o: Varyings;
  ${l?`
  o.objectIndex = drawCommand[8];
  u = objects[o.objectIndex];
  var source = instance;
  // Shadows use their own cascade visibility and the full source range.
  ${e?"":"if (drawCommand[6] == 0u) { source = visibleSlots[instance]; }"}
  let rec = rigid[source];
  ${l==="projected"?`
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
  u.base = vec4f(u.base.rgb * rec.tint.rgb,u.base.a${i.billboard?" * rec.tint.a":""});
  `}
  `:`
  o.objectIndex = ${r==="ordered"?"slot":r?"instance + slot":"instance"};
  u = objects[o.objectIndex];
  ${i.rigid?`let local = vec4f(pos,1);
  let localNormal = normalAlpha.xyz;
  let localTangent = tangent;`:`let posed = deformVertex(vertexIndex,pos,normalAlpha.xyz,tangent);
  let local = vec4f(displaceVertex(posed.position,posed.normal,uv),1);
  let localNormal = posed.normal;
  let localTangent = posed.tangent;`}
  `}
  ${b.length?"nodeNormalLocal = localNormal; node_instance = "+(l?"f32(source)":"u.normal[3].w")+";":""}
  ${b.map(U=>"o."+U.name+" = make"+U.name+"("+(l?"pos":"local.xyz")+",uv.xy,"+I+$+");").join(`
  `)}
  let world = u.model * local;
  o.position = ${e?"shadowMatrix * world":i.splitView?i.sections?"sectionProjection(o.objectIndex) * local":"cameraData.clip[o.objectIndex] * local":"u.mvp * local"};
  o.world = world.xyz;
  ${i.sections?"o.sectionPoint = local.xyz;":""}
  ${D?"o.surfaceData = vec4f(u.factors.xy,u.flags.w,u.viewDir.w); o.emission = u.emission;":""}
  o.normal = (u.normal * vec4f(localNormal,0)).xyz;
  o.color = u.base * mix(vec4f(1), vec4f(color, normalAlpha.w), u.flags.x);
  o.uv = ${i.billboard&&!c&&!l?"vec4f(u.user[0].xy + uv.xy * u.user[0].zw,uv.zw)":"uv"};
  o.tangent = vec4f((u.model * vec4f(localTangent.xyz,0)).xyz, localTangent.w * u.normalInfo.w);
  return o;
}
${gt}
${c||!J?"":`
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
${u?Es(!!g,!!m,x!==void 0):""}
${c||h?"":di(3,T)+bi(p,u||v,!!g,y,!!m||!!i.filmGlass,!1,x!==void 0||i.roughGlass,T,d)}
${v?Ws(i.dispersion,i.roughGlass,i.filmGlass):""}
${a==="weighted"?"struct WeightedOutput { @location(0) accum: vec4f, @location(1) opacity: f32 }":a?`@group(0) @binding(15) var opaqueDepth: texture_depth_2d;
@group(0) @binding(16) var previousDepth: texture_depth_2d;`:""}
${s?"struct SceneOutput { @location(0) color: vec4f, @location(1) normal: vec4f }":""}
${c?`@fragment fn fragmentMain(input: Varyings) {
  u = objects[input.objectIndex];
  let tex = textureSample(t0,s0,transformUV(input.uv,u.maps[0]));
  let alpha = ${z==="custom"?"shade("+N+", "+I+").a":"input.color.a * tex.a"};
  ${L?`node_pixel = input.position.xy;
  let coverageResult = apply(Surface(input.color.rgb*tex.rgb,0.,0.,vec3f(0)), ${R("normalize(input.normal)")}, ${I});`:""}
  if (alpha * maskAlpha(input.uv) ${B("opacity")?"* clamp(node_opacity,0.,1.)":""} < ${B("alphaTest")?"node_alphaTest":"u.factors.z"}) { discard; }
  ${q}
}`:`@fragment fn fragmentMain(input: Varyings,@builtin(front_facing) front: bool) -> ${h?"GeometryOutput":s?"SceneOutput":a==="weighted"?"WeightedOutput":"@location(0) vec4f"} {
  ${D?`u.factors = vec4f(input.surfaceData.xy,0.,1.);
  u.flags.w = input.surfaceData.z;
  u.viewDir.w = input.surfaceData.w;
  u.emission = input.emission;`:"u = objects[input.objectIndex];"}
  ${i.splitView?`u.eye = cameraHeader.eye;
  u.environment = vec4f(cameraHeader.environment.xyz,u.environment.w);
  u.flags = vec4f(u.flags.x,cameraHeader.flags.yz,u.flags.w);
  u.viewDir = vec4f(cameraHeader.viewDir.xyz,u.viewDir.w);`:""}
  ${ne}
  let dx = dpdx(input.world);
  let dy = dpdy(input.world);
  ${J?`let du = dpdx(uv3);
  let dv = dpdy(uv3);`:""}
  let face = select(-1.,1.,front);
  let planeNormal = unit(cross(dy,dx));
  var n = unit(input.normal) * face;
  if (length(input.normal) < 0.00001) { n = planeNormal; }
  ${u?"let specular = sampleSpecular(input.uv);":""}
  ${p&&!B("clearcoat")?u?qs:`let coat = makeClearcoat(n,u.eye.xyz-input.world,${k});`:""}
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
  ${z==="custom"?"base = shade("+N+", "+I+");":""}
  ${re?"base.a *= maskAlpha(input.uv);":""}
  ${i.soft?`let obstacle = textureLoad(sceneDepth,vec2i(input.position.xy),0);
  if (obstacle < 1.) {
    let projection = u.user[1];
    let distances = vec2f(obstacle,input.position.z);
    let viewZ = (projection.y - distances * projection.w) / (projection.x - distances * projection.z);
    base.a *= clamp((viewZ.x - viewZ.y) / u.normal[3].x,0.,1.);
  }`:""}
  var surface = Surface(base.rgb, u.factors.x*tex1.g, u.factors.y*tex2.b, u.emission.rgb*tex4.rgb);
  ${z==="standard"&&S?(i.nodeFields.length?"node_pixel = input.position.xy; ":"")+"surface = apply(surface, "+R("n")+", "+I+");":""}
  ${B("opacity")?"base.a *= clamp(node_opacity,0.,1.);":""}
  ${B("normal")?"n = unit(node_normal);":""}
  ${B("clearcoat")&&p?"let coat = makeClearcoat(n,u.eye.xyz-input.world,clamp(node_clearcoat,0.,1.),u.range.z);":""}
  ${g?as(g):""}
  ${m?cs(m):""}
  ${x!==void 0?os(x):""}
  ${v?"var factors = transmissionFactors(input.uv);"+(B("transmission")?" factors.x *= clamp(node_transmission,0.,1.);":""):""}
  ${v&&i.filmGlass?"let film = glassFilm(input.uv);":""}
  ${f?`// Filter GGX slope variance in screen space, bounded at silhouettes.
  let nxAA = dpdx(n);
  let nyAA = dpdy(n);
  let varianceAA = min(${f==="high"?".0025,.01":".0004,.002"}*(dot(nxAA,nxAA)+dot(nyAA,nyAA)));
  let roughAA = clamp(surface.roughness,0.,1.);
  surface.roughness = min(1.,sqrt(sqrt(roughAA*roughAA*roughAA*roughAA+varianceAA)));`:""}
  ${o?"let coverageAA = saturate(.5+(base.a-"+(B("alphaTest")?"node_alphaTest":"u.factors.z")+")/max(fwidth(base.a),.00392));":""}
  // Surface nodes and fabric maps use derivatives. Evaluate before divergent discard.
  ${q}
  ${o?"if (coverageAA<=0.) { discard; }":i.solidAlpha&&!h?"":"if (base.a < "+(B("alphaTest")?"node_alphaTest":"u.factors.z")+") { discard; }"}
  let materialAO = mix(1.,tex5.r,u.factors.w)${B("ao")?" * clamp(node_ao,0.,1.)":""};
  ${h?`
  // G2.w = 0 for clear, 1 for unshadowed surfaces, 2 for receivers.
  return GeometryOutput(
    vec4f(surface.color,surface.metalness),
    vec4f(encodeNormal(n),surface.roughness,materialAO),
    vec4f(surface.emissive,1.+u.viewDir.w),
    encodeNormal(planeNormal)
  );`:`
  ${T==="full"?"shadowPixel = input.position.xyz;":""}
  let occlusion = materialAO${t==="hdr"?" * screenAO(vec2i(input.position.xy))":""};
  var rgb = surface.color;
  var light = Lighting(vec3f(0),vec3f(0),1.,0.);
  ${Gr(i.simple)}
  ${z==="depth"?"rgb = vec3f(1.-input.position.z);":""}
  ${z==="distance"?"rgb = vec3f(saturate((distance(input.world,u.reference.xyz)-u.reference.w)*u.range.x));":""}
  ${z==="normal"?"rgb = 0.5*n + 0.5;":""}
  ${z==="standard"?`
  light = ${v?`illuminateGlass(surface,input,n,planeNormal,front,occlusion,factors${i.filmGlass?",film":""})`:`illuminate(surface,input.world,u.eye.xyz-input.world,n,planeNormal,u.viewDir.w >= 1.,occlusion,input.position.xyz${p?",coat":""}${u?",specular":""}${g?",fabric":""}${m?",film":""}${x!==void 0?",diffuseRoughness,1.":""})`};
  ${y?`if (u.normal[3].z > 0.) {
    light.direct += baked * surface.color * (1. - surface.metalness) * (0.96 / PI);
  } else {
    light.indirect += baked * surface.color * (1. - surface.metalness) * (occlusion / PI)${p?" * coat.baseWeight":""};
  }`:""}
  rgb = light.direct + light.indirect + surface.emissive${p?" * coat.baseWeight":""};`:`
  if (u.flags.z == 7. || u.flags.z == 8. || u.flags.z == 14. || u.flags.z == 15. || ${z==="shadow"}) {
    for (var i=0u; i<u32(u.flags.y); i++) {
      let shadowInfo = getShadow(lights[i],input.world,planeNormal,u.viewDir.w >= 1.);
      light.visibility *= shadowInfo.x;
      light.level = max(light.level,shadowInfo.y);
    }
  }`}
  ${B("output")?"rgb = nodeFinal("+R("n")+","+I+",rgb,light.direct,light.indirect,light.visibility);":""}
  ${z==="shadow"?"base.a *= 1. - light.visibility;":""}
  ${T==="full"&&(z==="standard"||z==="basic"||z==="custom")?v?`if (u.flags.z == 0.) {
      // Reuse the snapshot contribution unchanged. Only the residual surface
      // needs camera attenuation and the missing fraction of in-scattering.
      let medium = fogTransport(input.world-u.eye.xyz,u.eye,u.viewDir.xyz);
      rgb = rgb*medium.a + snapshotRadiance*(1.-medium.a) + medium.rgb*(1.-snapshotWeight);
    }`:"if (u.flags.z == 0.) { rgb = applyFog(rgb,input.world-u.eye.xyz,u.eye,u.viewDir.xyz); }":""}
  ${W?"var resultColor = vec4f(rgb,select(1.,base.a,u.flags.w > 0.));":`var resultColor = outputColor(vec4f(rgb,base.a),surface,light,n,planeNormal,input.position.z,occlusion,
    ${t==="legacy"&&z!=="depth"&&z!=="distance"?"u.environment.z":"1."});`}
  ${o?"resultColor.a = coverageAA;":""}
  ${i.premultiply&&!a?"resultColor=vec4f(resultColor.rgb*resultColor.a,resultColor.a);":""}
  ${a==="weighted"?`let opacity = clamp(resultColor.a,0.,1.);
  let near = 1. - input.position.z;
  let weight = max(0.01,opacity) * (0.1 + 8. * near * near * near);
  return WeightedOutput(vec4f(resultColor.rgb,1.) * (opacity * weight),opacity);`:a?`let pixel = vec2i(input.position.xy);
  if (resultColor.a <= 0. || input.position.z >= textureLoad(opaqueDepth,pixel,0)
      || input.position.z ${a==="peel"?"<=":"<"} textureLoad(previousDepth,pixel,0)) { discard; }
  return vec4f(resultColor.rgb,min(1.,resultColor.a));`:t==="acesDisplay"?`
  let c = max(resultColor.rgb*u.environment.z,vec3f(0.));
  let mapped = saturate(${nt});
  let srgb = select(1.055 * pow(mapped,vec3f(1./2.4))-0.055,12.92*mapped,mapped<=vec3f(0.0031308));
  return vec4f(srgb,resultColor.a);`:t==="aces"?`
  // Match the rgba16float store and load before exposure, even on f32-only devices.
  let c = max(quantizeToF16(resultColor.rgb)*u.environment.z,vec3f(0.));
  return vec4f(saturate(${nt}),1.);`:s?"return SceneOutput(resultColor,vec4f(n,1.));":"return resultColor;"}`}
}`}
`}function Ci(i){return`
struct Matrices {
  current: mat4x4f,
  previous: mat4x4f,
  delta: mat4x4f,
  jitter: vec4f,
  ${i?"planes:array<vec4f,6>, priorPlanes:array<vec4f,6>,":""}
}
@group(0) @binding(0) var<uniform> matrices: Matrices;
fn screenVelocity(delta:vec4f,old:vec4f,inverseW:f32)->vec4f {
  if (old.w <= 0. || old.z < 0. || old.z > old.w || any(abs(old.xy) > vec2f(old.w))) {
    return vec4f(2., 2., 0., -1.);
  }
  let shift = delta.xy - (old.xy / old.w) * delta.w;
  return vec4f(shift * inverseW * vec2f(0.5, -0.5), 1. - old.z / old.w, 1.);
}
`}const Js=Ci(!1),Qs=`
${wi}
@group(1) @binding(0) var<storage,read> pose: PoseData;
@group(1) @binding(1) var<storage,read> joints: array<mat4x4f>;
@group(1) @binding(2) var<storage,read> deformData: array<vec4f>;
@group(1) @binding(3) var<storage,read> priorPose: PoseData;
@group(1) @binding(4) var<storage,read> priorJoints: array<mat4x4f>;
${it("deformCurrent","pose","joints")}
${it("deformPrior","priorPose","priorJoints")}
`;function ea(i,e,t){const r=(i?.alphaTest??0)>0,s=i?.vertexExtension||r,a=t?2:1,l=n=>{const o=t?(n?"deformPrior":"deformCurrent")+"(index,local,vec3f(0.),vec4f(0.)).position":"local";return i?dt(i,o,"uv",n?"surface.prior":"surface.current"):o};return`
${Ci(e)}
${t?Qs:""}
${i&&s?`
${ut(i)}
struct UV { row0: vec4f, row1: vec4f }
struct MotionSurface {
  map: UV, mask: UV, factors: vec4f,
  current: array<vec4f,8>, prior: array<vec4f,8>,
}
@group(${a}) @binding(0) var<uniform> surface: MotionSurface;
${r?`
@group(${a}) @binding(1) var colorTex:texture_2d<f32>;
@group(${a}) @binding(2) var colorSampler:sampler;
@group(${a}) @binding(3) var maskTex:texture_2d<f32>;
@group(${a}) @binding(4) var maskSampler:sampler;
${gt}`:""}
`:""}
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) delta: vec4f,
  @location(1) previous: vec4f,
  ${e?"@location(2) localPoint:vec3f, @location(5) priorPoint:vec3f,":""}
  ${s?"@location(3) uv:vec4f, @location(4) alpha:f32,":""}
}
@vertex fn vertexMain(@builtin(vertex_index) index:u32, @location(0) local:vec3f
  ${s?", @location(2) alpha:f32, @location(3) uv:vec4f":""}) -> VertexOutput {
  let p = vec4f(${l(!1)},1.);
  let q = ${s||t?"vec4f("+l(!0)+",1.)":"p"};
  let clip = matrices.current * p;
  // Split the matrix and local displacements to retain small movements far from the origin.
  let delta = matrices.delta * p${s||t?" + matrices.previous * (p-q)":""};
  return VertexOutput(clip + matrices.jitter * clip.w, delta, matrices.previous * q${e?",p.xyz,q.xyz":""}
    ${s?",uv,surface.factors.x * mix(1.,alpha,surface.factors.w)":""});
}

@fragment fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
  ${r?`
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
`}const dn=ea(void 0,!1,!1),pn=`
${be.wgsl}
@group(0) @binding(0) var<uniform> meshParams: Params;
${ei}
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
}`;function hn(i,e=!1,t=!1){const r=i.transparent||i.alphaTest>0;return`
${ut(i)}
${e?ki(5):""}
struct UV { row0: vec4f, row1: vec4f }
struct Coverage { map: UV, mask: UV, factors: vec4f, ${i.vertexExtension?"vertexUser:array<vec4f,8>,":""} }
@group(0) @binding(0) var<uniform> u: Coverage;
${r?`
@group(0) @binding(1) var colorTex: texture_2d<f32>;
@group(0) @binding(2) var colorSampler: sampler;
@group(0) @binding(3) var maskTex: texture_2d<f32>;
@group(0) @binding(4) var maskSampler: sampler;
${gt}`:""}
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
  let local = ${dt(i,"point","uv","u.vertexUser")};
  return Out(mat4x4f(c0,c1,c2,c3) * vec4f(local,1), slot+1u, ${t?"vec4f(tile.xy+uv.xy*tile.zw,uv.zw)":"uv"}, opacity${e?", local":""});
}
@fragment fn fs(in: Out) -> @location(0) u32 {
  ${r?`let base = textureSample(colorTex,colorSampler,transformUV(in.uv,u.map));
  let mask = textureSample(maskTex,maskSampler,transformUV(in.uv,u.mask));
  let alpha = in.alpha * base.a * mask[u32(u.mask.row1.w)];
  if (alpha < u.factors.y || min(1.,alpha) <= u.factors.z) { discard; }`:""}
  ${e?"if (outsideSection(in.id - 1u,in.sectionPoint)) { discard; }":""}
  return in.id;
}`}function vn(i){if(i!==void 0&&(!Number.isFinite(i)||i<0||i>1))throw new RangeError("transparentThreshold must be between 0 and 1")}function gn({geometry:i,material:e},t){const r=new Float32Array(20);for(const s of[e.map,e.alphaMap]){if(!s)continue;const a=i.getAttribute(s.channel===1?"uv1":"uv");if(s.channel!==0&&s.channel!==1||!a||a.itemSize<2||a.count!==i.getAttribute("position")?.count)throw new Error("Invalid pick UV set "+s.channel)}if(e.map&&e.writeUVTransform(e.map,r),e.alphaMap&&e.writeUVTransform(e.alphaMap,r,8,"rgba".indexOf(e.alphaMapChannel)),r.set([e.opacity,e.alphaTest,e.transparent?t:-1,Number(e.vertexColors)],16),!r.every(Number.isFinite))throw new RangeError("Invalid pick coverage parameters");return r}function Vt(i){return[i.allocationKey,i.samplerKey,i.preserveAlphaCoverage,i.channel,i.offset.x,i.offset.y,i.center.x,i.center.y,i.rotation,i.uvTransformMode,i.repeat.x,i.repeat.y].join(":")}function mn(i,e){const t=new Map,r=new Map,s=new Map,a=i.map(({mesh:n,geometry:o,material:f,group:d})=>{f instanceof $e&&!t.has(f)&&t.set(f,be.write(f.bindings.values)),s.has(f)||s.set(f,f.version);for(const R of[f.map,f.alphaMap])R&&!r.has(R)&&r.set(R,Vt(R));const c=f instanceof $e?f.windEpoch:void 0,h=n instanceof xe?n:null,p=h?.instanceVersion,u=o.version,v=o.getAttribute("uv"),g=o.getAttribute("uv1"),m=o.getAttribute("color"),x=v?.version,y=g?.version,k=m?.version,z=o.getAttribute("position"),w=z?.version,S=o.index?.version,b=n.morphTargetInfluences.length?n.morphTargetInfluences.slice():void 0,{start:M,count:$}=o.drawRange,B=n.poseVersion,L=n.clipping;return()=>f instanceof $e&&c!==f.windEpoch||n.clipping!==L||n.getMaterialAt(d?.materialIndex??0)!==f||n.geometry!==o||o.version!==u||o.drawRange.start!==M||o.drawRange.count!==$||n.poseVersion!==B||h?.instanceVersion!==p||v?.version!==x||g?.version!==y||m?.version!==k||z?.version!==w||o.index?.version!==S||(b?.length??0)!==n.morphTargetInfluences.length||!!b?.some((R,G)=>n.morphTargetInfluences[G]!==R)}),l=Array.from(r.keys(),n=>n.onDispose(e));return{stale(){for(const[n,o]of r)if(Vt(n)!==o)return!0;for(const[n,o]of s)if(n.version!==o)return!0;for(const[n,o]of t)if(!n.supportsLeafVelocity||be.write(n.bindings.values).some((f,d)=>f!==o[d]))return!0;return a.some(n=>n())},dispose(){for(const n of l)n()}}}const ta=new ai(1053981),Ge=Pi.slots;function Qe(i,e,t,r){const s=e==="diffuseRoughnessMap",a=i[e];if(!a||i.iridescence&&e==="thicknessMap"&&!i.thickness){r.fill(0),s&&(r[3]=-1,r[7]=i.diffuseRoughness);return}const l=t.getAttribute(a.channel?"uv1":"uv");if(a.channel!==0&&a.channel!==1||!l||l.itemSize<2)throw new Error(e+" 缺少可用 UV 集 "+a.channel);const n=s?"diffuse":e.startsWith("iridescence")?"filmMaps":"maps";ri(i,a,r,0,"TransmissionParams."+n+"."+e,s?i.diffuseRoughness:1)}function xn(i){if(i.iridescence&&Si(i),i.transparent||!i.depthTest||!i.depthWrite||!i.colorWrite)throw new Error("透射需要独立队列，关闭 transparent 并启用深度测试、深度写入与颜色写入");const{r:e,g:t,b:r}=i.specularColor;if(i.ior<1||i.lightMap||i.clearcoat||i.sheen||i.anisotropy||i.specularIntensity!==1||e!==1||t!==1||r!==1||i.specularColorMap||i.specularIntensityMap||i.extension&&!tt(i.extension))throw new Error("透射需要 IOR ≥ 1，暂不支持 lightMap、清漆、织物、各向异性、自定义表面或非默认镜面层");const s=i.attenuationColor;if(![s.r,s.g,s.b].every(a=>a>=0&&a<=1))throw new RangeError("Invalid attenuationColor")}class yn{records=new WeakMap;maps=Ae.map(()=>new Float32Array(8));diffuse=new Float32Array(8);filmMaps=ue.map(()=>new Float32Array(8));release(e){this.records.delete(e)}get(e,t,r){const{r:s,g:a,b:l}=e.attenuationColor,n=r.background??ta,o=r.backgroundIntensity,f=(e.ior-1)*.025*e.dispersion,d=Math.max(1,e.ior-f),c=Math.min(34028234663852886e22,e.ior+f),h=1/e.attenuationDistance,p=this.maps;for(let w=0;w<Ae.length;w++)Qe(e,Ae[w],t,p[w]);const u=e.diffuseRoughness>0,v=this.diffuse;u&&Qe(e,"diffuseRoughnessMap",t,v);const g=e.iridescence>0,m=this.filmMaps;if(g){u||v.fill(0);for(let w=0;w<ue.length;w++)Qe(e,ue[w],t,m[w])}const x=g?De:u?Ye:Se,y=this.records.get(e);if(y?.bytes.byteLength===x.size){const w=y.words;if(je(w,ia,e.transmission,e.thickness,e.ior,h)&&je(w,ra,s,a,l,d)&&je(w,aa,n.r*o,n.g*o,n.b*o,c)&&Et(w,p)&&(!(u||g)||Di(w,oa,v))&&(!g||je(w,la,e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum)&&Et(w,m,ca)))return y.bytes}const k={optics:[e.transmission,e.thickness,e.ior,h],attenuation:[s,a,l,d],maps:p,background:[n.r*o,n.g*o,n.b*o,c]},z=x.write(g?{...k,diffuse:v,filmMaps:m,film:[e.iridescence,e.iridescenceIOR,e.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum]}:u?{...k,diffuse:v}:k);return this.records.set(e,{bytes:z,words:new Float32Array(z.buffer)}),z}bind(e,t,r,s,a,l,n,o){const f=this.get(e,t,r),d=Li.slots,c=o||e.diffuseRoughness?Ve.length:Ae.length;for(let h=0;h<c;h++){const p=o?.indexOf(h)??-1,u=p<0?Ve[h]:ue[p],g=u==="diffuseRoughnessMap"&&!e.diffuseRoughness||o&&u==="thicknessMap"&&!e.thickness?null:e[u];n.push({binding:d[Ve[h]].binding,resource:a.get(g,!1,u)},{binding:d[Ri[h]].binding,resource:a.sampler(g)})}n.push({binding:Ge.glass.binding,resource:l.upload(e,f)},{binding:Ge.opaqueColor.binding,resource:s.color},{binding:Ge.opaqueDepth.binding,resource:s.depth},{binding:Ge.sceneSampler.binding,resource:s.sampler})}}const[ia,ra,sa,aa]=Se.fields.map(i=>i.offset/4),na=Se.fields[2].stride/4,oa=Ye.fields[4].offset/4,la=De.fields[5].offset/4,ca=De.fields[6].offset/4;function je(i,e,t,r,s,a){return Object.is(i[e],Math.fround(t))&&Object.is(i[e+1],Math.fround(r))&&Object.is(i[e+2],Math.fround(s))&&Object.is(i[e+3],Math.fround(a))}function Di(i,e,t){for(let r=0;r<t.length;r++)if(!Object.is(i[e+r],t[r]))return!1;return!0}function Et(i,e,t=sa){for(let r=0;r<e.length;r++)if(!Di(i,t+r*na,e[r]))return!1;return!0}const Ti={arrayStride:48,attributes:[{shaderLocation:6,offset:16,format:"float32x2"}]};function Ui(i){return`
struct Record { x:vec4f, y:vec4f, z:vec4f, tint:vec4f }
@group(0) @binding(0) var<uniform> view: mat4x4f;
${i?`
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
    ${i?"@builtin(instance_index) slot:u32":`
    @location(2) x:vec4f, @location(3) y:vec4f, @location(4) z:vec4f, @location(5) tint:vec4f`}) -> VertexOutput {
  ${i?`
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
`}const qt=Ui(!1),Ai=Ui(!0),Ft=cr,et=new WeakMap;class Gi{constructor(e){this.device=e}device;static isTransient(e){return et.has(e)}textures=[];storage=[];bufferAt(e){return this.storage[e]}bytes=0;allocations=0;reservationPeak=0;peakBytes=0;get trace(){return Pe.get(this.device)}reserve(e,t,r,s=!0,a=1/0,l=[]){const n=Math.ceil(t/2),o=Math.ceil(r/2);let f=0;for(const{format:p,samples:u,half:v}of e){const g=Ft[p];if(!g)throw Error("未知附件格式 "+p);f+=(v?n*o:t*r)*g*u}for(const p of l){if(p.bytes>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("临时存储缓冲超过设备上限 "+p.bytes);f+=p.bytes}if(f>a)throw new RangeError("临时附件超出预算 "+f+" B / "+a+" B");const d=this.textures.slice(),c=this.storage.slice(),h=[];try{const p=e.map(({format:g,samples:m,half:x=!1})=>{const y=x?n:t,k=x?o:r,z=s?d.findIndex(S=>S.format===g&&S.sampleCount===m&&S.width===y&&S.height===k&&et.get(S)===x):-1;if(z>=0)return d.splice(z,1)[0];const w=Sr(this.device,"transient",{size:[y,k],format:g,sampleCount:m,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return et.set(w,x),h.push(w),w}),u=l.map(({bytes:g})=>{const m=s?c.findIndex(y=>y.size===g):-1;if(m>=0)return c.splice(m,1)[0];const x=K(this.device,"transient",{size:g,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});return h.push(x),x}),v=d.reduce((g,m)=>g+m.width*m.height*m.sampleCount*Ft[m.format],0)+c.reduce((g,m)=>g+m.size,0);this.reservationPeak=f+v,this.peakBytes=Math.max(this.peakBytes,this.reservationPeak);for(const g of d)C(g);for(const g of c)C(g);return this.storage=u,this.textures=p,this.bytes=f,this.allocations+=h.length,p}catch(p){for(const u of h)C(u);throw p}}dispose(){for(const e of this.storage)C(e);this.storage=[];for(const e of this.textures)C(e);this.textures=[],this.bytes=0}}const fa={describe(i){return{width:i.width,height:i.height,format:i.format,samples:i.sampleCount,dimension:i.dimension,layers:i.depthOrArrayLayers,levels:i.mipLevelCount,transient:Gi.isTransient(i),sampleable:!!(i.usage&GPUTextureUsage.TEXTURE_BINDING),renderable:!!(i.usage&GPUTextureUsage.RENDER_ATTACHMENT)}},view(i,e){return e?i.createView({dimension:"2d",baseMipLevel:e.mip,mipLevelCount:1,baseArrayLayer:e.layer,arrayLayerCount:1}):i.createView()}};class ua extends fr{constructor(){super(fa)}}class da{view=new ge;source=-1;version=-1;changes=0;still=0;reset(){this.source=-1,this.changes=this.still=0}select(e,t){return(this.source!==e.id||this.version!==e.instanceVersion)&&this.reset(),this.changes<2?"cpu":Math.floor(t/3)*e.count>=4e6?"indirect":"direct"}observe(e,t,r,s){const a=this.source===e.id&&!t.elements.every((l,n)=>l===this.view.elements[n]);this.view.copy(t),this.source=e.id,this.version=e.instanceVersion,r?(this.changes=a&&s?Math.min(2,this.changes+1):0,this.still=0):a?this.still=0:++this.still>=8&&this.reset()}}const pa=`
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
}`;function ji(i,e){const t=Math.ceil(Math.log2(Math.max(1,i)));return e*t*(t+1)/2}class ha{constructor(e){this.device=e,this.layout=e.createBindGroupLayout({entries:[0,1,2,3,4].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:t===0||t===4?"uniform":t===2?"storage":"read-only-storage",hasDynamicOffset:t===4}}))}),this.pipeline=e.createComputePipeline({layout:e.createPipelineLayout({bindGroupLayouts:[this.layout]}),compute:{module:e.createShaderModule({code:pa,label:"Visible instance ordering"}),entryPoint:"main"}})}device;pipeline;layout;stages;get bytes(){return this.stages?.size??0}encode(e,t,r){const s=this.device.limits.minUniformBufferOffsetAlignment,a=ji(r,s);if(!a)return;if(!this.stages||this.stages.size<a){C(this.stages),this.stages=K(this.device,"parameters",{size:a,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});const f=new Uint32Array(this.stages.getMappedRange());let d=0;for(let c=1;c<r;c*=2)for(let h=c;h>=1;h/=2)f.set([c,h],d),d+=s/4;this.stages.unmap()}const l=[...t,{buffer:this.stages,size:8}].map((f,d)=>({binding:d,resource:f})),n=this.device.createBindGroup({layout:this.layout,entries:l}),o=e.beginComputePass({label:"Back-to-front visible slots"});o.setPipeline(this.pipeline);for(let f=0;f<a;f+=s)o.setBindGroup(0,n,[f]),o.dispatchWorkgroups(Math.ceil(r/128));o.end()}dispose(){C(this.stages),this.stages=void 0}}const ye=128,fe=ye/32,Ee=48,Ii=32,Oi=`
struct Record { x:vec4f, y:vec4f, z:vec4f, tint:vec4f }
@group(0) @binding(0) var<uniform> view: mat4x4f;
@group(0) @binding(1) var<storage,read> records: array<Record>;
`,Vi=Oi+`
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
`,va=`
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
`,ga=(i,e)=>Oi+`
struct Batch {
  lo:vec3f, count:u32,
  hi:vec3f, capacity:u32,
  first:u32, length:u32, groups:u32, keep:u32,
}
@group(0) @binding(2) var<uniform> batch: Batch;
@group(0) @binding(3) var<storage,read_write> scratch: array<u32>;
@group(0) @binding(4) var<storage,read_write> ids: array<u32>;
@group(0) @binding(5) var<storage,read_write> command: array<u32>;
${i?"@group(0) @binding(6) var<storage,read> tests: array<u32>;":""}
${e?va:""}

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
var<workgroup> masks: array<atomic<u32>, ${fe}>;
var<workgroup> occluded: atomic<u32>;
@compute @workgroup_size(${ye})
fn classify(@builtin(global_invocation_id) id:vec3u, @builtin(local_invocation_index) lane:u32,
    @builtin(workgroup_id) group:vec3u) {
  var result = 0u;
  if (batch.keep != 0u && id.x < batch.count) { result = classifyBox(records[id.x]); }
  var keep = result==1u;
  var hidden = result==2u;
  ${i&&!e?`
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
    for (var i=0u; i<${fe}u; i++) { total += countOneBits(atomicLoad(&masks[i])); }
    let rejected = atomicLoad(&occluded);
    if (batch.groups == 1u) { writeCommand(total,rejected); }
    else { scratch[group.x] = total | (rejected << 16u); }
  }
  if (batch.groups > 1u) {
    if (lane < ${fe}u) {
      scratch[batch.groups + group.x*${fe}u + lane] = atomicLoad(&masks[lane]);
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

@compute @workgroup_size(${ye})
fn scatter(@builtin(global_invocation_id) id:vec3u, @builtin(workgroup_id) group:vec3u) {
  if (id.x >= batch.count) { return; }
  let base = batch.groups + group.x*${fe}u;
  let word = batch.groups + (id.x >> 5u);
  let bit = 1u << (id.x & 31u);
  let mask = scratch[word];
  if ((mask & bit) == 0u) { return; }
  var slot = scratch[group.x] + countOneBits(mask & (bit-1u));
  for (var i=base; i<word; i++) { slot += countOneBits(scratch[i]); }
  if (slot < batch.capacity) { ids[slot] = id.x; }
}
`;function Nt(i,e){if(!i.length||ye>e.maxComputeWorkgroupSizeX||ye>e.maxComputeInvocationsPerWorkgroup||fe*4+16>e.maxComputeWorkgroupStorageSize||e.maxStorageBuffersPerShaderStage<4||(e.maxStorageBuffersInVertexStage??3)<3||e.maxUniformBuffersPerShaderStage<2||e.maxUniformBufferBindingSize<64)return;const t=e.minUniformBufferOffsetAlignment??256,r=e.minStorageBufferOffsetAlignment??256,s=(d,c)=>Math.ceil(d/c)*c;let a=0,l=0,n=0,o=0;const f=[];for(const{count:d,capacity:c,objectIndex:h}of i){if(d!==d>>>0||c!==c>>>0)return;const p=Math.max(1,Math.ceil(d/ye)),u=We*Math.max(d,1),v=p===1?4:p*(1+fe)*4,g=Math.max(1,c)*4;if(p>e.maxComputeWorkgroupsPerDimension||u>e.maxBufferSize||Math.max(u,g,v)>e.maxStorageBufferBindingSize)return;const m=a+l+n+o,x=s(a,t),y=s(l,r),k=s(n,r),z=s(o,r);a=x+Ee,l=y+v,n=k+g;const w=Ii+(h===void 0?0:4);if(w>e.maxStorageBufferBindingSize||(o=z+w,Math.max(a,l,n,o)>e.maxBufferSize))return;const S=a+l+n+o-m;f.push({groups:p,recordSize:u,paramOffset:x,scratchOffset:y,scratchSize:v,idOffset:k,idSize:g,commandOffset:z,commandSize:w,bytes:S})}return{params:a,scratch:l,ids:n,commands:o,slices:f}}class ma{constructor(e,t=fi){this.device=e,this.meshLayout=t}device;meshLayout;params;scratch;ids;commands;order;kernels;gatedKernels;depthKernels;draws=new Map;values=new Uint32Array(Ee/4);floats=new Float32Array(this.values.buffer);previous=[];uploadedBytes=0;pipelineSets=0;inputs=[];outputs=[];bind(e,t,r,s){const a=e[t];if(a?.owner===r&&a.resources.length===s.length&&s.every((n,o)=>{const f=a.resources[o];return f.buffer===n.buffer&&f.offset===n.offset&&f.size===n.size}))return a.group;const l=this.device.createBindGroup({layout:r.getBindGroupLayout(0),entries:s.map((n,o)=>({binding:o,resource:n}))});return e[t]={owner:r,resources:s,group:l},l}get pipelineCount(){return+!!this.order+(this.kernels?.length??0)+(this.gatedKernels?.length??0)+(this.depthKernels?.length??0)+this.draws.size}get bytes(){return(this.order?.bytes??0)+(this.params?.size??0)+(this.commands?.size??0)+(this.scratch?.size??0)+(this.ids?.size??0)}supported(e,t,r=1/0){return this.supportedBatches([{count:e,capacity:t}],r)}supportedBatches(e,t=1/0){const r=this.requiredBytes(e);return Number.isFinite(r)&&r<=t}requiredBytes(e,t=!1){const r=Nt(e,this.device.limits);if(!r)return 1/0;const s=(l,n)=>l?.size===n?0:n,a=t?ji(e[0].count,this.device.limits.minUniformBufferOffsetAlignment):0;return this.bytes+(a>(this.order?.bytes??0)?a:0)+s(this.ids,r.ids)+s(this.commands,r.commands)+s(this.scratch,r.scratch)+s(this.params,r.params)}createKernels(e=!1,t=!1){const r=this.device,s=["uniform","read-only-storage","uniform","storage","storage","storage"];e&&s.push("read-only-storage");const a=r.createBindGroupLayout({entries:s.map((o,f)=>({binding:f,visibility:GPUShaderStage.COMPUTE,buffer:{type:o}}))}),l=r.createPipelineLayout({bindGroupLayouts:[a]}),n=r.createShaderModule({code:ga(e,t),label:"Lumesh visibility"});return["classify","prefix","scatter"].map(o=>r.createComputePipeline({layout:l,compute:{module:n,entryPoint:o},label:"Lumesh visibility "+o}))}draw(e,t,r=!1,s=!1){const a=e+(s?"/sorted":"")+(t?"/reverse":"")+(r?"/cell":"");let l=this.draws.get(a);if(!l){const n=this.device.createShaderModule({code:r?Ai:Vi,label:"Lumesh visible instances"});l=this.device.createRenderPipeline({layout:"auto",vertex:{module:n,entryPoint:"vertexMain",buffers:[...this.meshLayout.buffers,...r?[Ti]:[]]},fragment:{module:n,entryPoint:"fragmentMain",targets:[{format:e,blend:s?{color:{srcFactor:"constant",dstFactor:"one-minus-constant"},alpha:{srcFactor:"one",dstFactor:"zero"}}:void 0}]},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!s,depthCompare:t?"greater":"less"}}),this.draws.set(a,l)}return l}encode(e,t,r,s,a,l,n,o,f){return this.encodeBatches(e,[{records:t,box:s,count:a,capacity:l,first:n,length:o}],r,f)[0]}resize(e,t,r){if(e?.size===t)return e;const s=K(this.device,"compute",{size:t,usage:r});return C(e),s}encodeBatches(e,t,r,s,a=!1,l=!1){return this.encodeTables(e,t,r).map(({sources:n,outputs:o,...f},d)=>{l&&(this.order??=new ha(this.device),this.order.encode(e,[...n,...o],t[d].count),f.bytes+=this.order.bytes);const c=this.draw(s,a,t[d].cellMap,l),h=this.bind(this.outputs,d,c,[...n,...o]);return{...f,pipeline:c,group:h}})}encodeTables(e,t,r){const s=this.device,a=Nt(t,s.limits);if(!a)throw new RangeError("Invalid visibility batch");const l=t.find(m=>m.levels)?.levels,n=l?.buffer??t.find(m=>m.perInstance)?.perInstance?.commands;for(const[m,x]of t.entries()){const{records:y,first:k,length:z,box:w}=x,S=x.perInstance??x.occlusion;if(l&&(S||x.levels&&x.levels!==l))throw new RangeError("Mixed visibility sources");if(S){const{commands:B,index:L}=S,R=x.perInstance?x.count:1;if(!Number.isSafeInteger(L)||L<0||(L+R)*20>B.size||(x.perInstance?x.occlusion||B!==n||s.limits.maxStorageBuffersPerShaderStage<5||B.size>s.limits.maxStorageBufferBindingSize||!(B.usage&GPUBufferUsage.STORAGE):!(B.usage&GPUBufferUsage.COPY_SRC)))throw new RangeError("Invalid visibility test range")}const b=x.view??r;if(!(y.usage&GPUBufferUsage.STORAGE)||y.size<a.slices[m].recordSize||!(b.usage&GPUBufferUsage.UNIFORM)||b.size<64||k!==k>>>0||z!==z>>>0)throw new RangeError("Invalid visibility batch");const{min:M,max:$}=w;if(w.isEmpty()||![M.x,M.y,M.z,$.x,$.y,$.z].every(B=>Number.isFinite(Math.fround(B))))throw new RangeError("Invalid visibility bounds")}const o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC;(this.params?.size!==a.params||this.commands?.size!==a.commands)&&(this.previous.length=0);const f=this.params=this.resize(this.params,a.params,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),d=this.commands=this.resize(this.commands,a.commands,o|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST),c=this.scratch=this.resize(this.scratch,a.scratch,GPUBufferUsage.STORAGE),h=this.ids=this.resize(this.ids,a.ids,o),p=l?this.depthKernels??=this.createKernels(!0,!0):n?this.gatedKernels??=this.createKernels(!0):this.kernels??=this.createKernels();this.inputs.length=t.length,this.outputs.length>t.length&&(this.outputs.length=t.length),this.uploadedBytes=0;const u=t.map(({box:m,records:x,view:y,count:k,capacity:z,first:w,length:S,occlusion:b,perInstance:M,objectIndex:$},B)=>{const{groups:L,recordSize:R,paramOffset:G,scratchOffset:X,scratchSize:I,idOffset:Z,idSize:N,commandOffset:T,commandSize:_,bytes:W}=a.slices[B],{min:D,max:F}=m;this.floats.set([D.x,D.y,D.z],0),this.floats.set([F.x,F.y,F.z],4),this.values[3]=k;const ie=l&&t[B].levels?l.width+65536*l.height:M?M.index+2:1;this.values.set([z,w,S,L,ie],7);const J=this.previous[B],q=J??(this.previous[B]={words:new Uint32Array(this.values.length),offset:T});let re=!J;const ne=b?11:12;for(let Y=0;!re&&Y<ne;Y++)re=q.words[Y]!==this.values[Y];re&&(s.queue.writeBuffer(f,G,this.values),q.words.set(this.values),this.uploadedBytes+=Ee),b&&(q.words[11]=0,e.copyBufferToBuffer(b.commands,20*b.index+4,f,G+44,4)),$!==void 0&&(q.offset!==T||q.row!==$)&&(this.values[0]=$,s.queue.writeBuffer(d,T+Ii,this.values,0,1),this.uploadedBytes+=4),q.row=$,q.offset=T;const U=[{buffer:y??r,size:64},{buffer:x,size:R}],j=[{buffer:h,offset:Z,size:N},{buffer:d,offset:T,size:_}];return this.bind(this.inputs,B,p[0],[...U,{buffer:f,offset:G,size:Ee},{buffer:c,offset:X,size:I},...j,...n?[{buffer:n}]:[]]),{sources:U,outputs:j,commands:d,ids:h,commandOffset:T,idOffset:Z,bytes:W}}),v=e.beginComputePass({...we(e,"visibility"),label:"Lumesh visibility"});this.pipelineSets=0;let g;for(const[m,x]of this.inputs.entries()){v.setBindGroup(0,x.group);for(const[y,k]of p.entries())if(g!==k&&(v.setPipeline(k),g=k,this.pipelineSets++),v.dispatchWorkgroups(y===1?1:a.slices[m].groups),a.slices[m].groups===1)break}return v.end(),u}dispose(){this.order?.dispose(),this.order=void 0,C(this.params),C(this.commands),C(this.scratch),C(this.ids),this.params=this.commands=this.scratch=this.ids=void 0,this.kernels=void 0,this.gatedKernels=void 0,this.depthKernels=void 0,this.draws.clear(),this.previous.length=0,this.inputs.length=this.outputs.length=this.pipelineSets=0,this.uploadedBytes=0}}function xa(i,e){return Number.isSafeInteger(i)&&i>0&&Number.isSafeInteger(e)&&e>0}function ya(i,e,t,r,s,a,l,n){return i=Math.max(0,i),e=Math.max(0,e),t=Math.min(a,t),r=Math.min(l,r),i>=t||e>=r||s>1?null:{left:i,top:e,right:t,bottom:r,nearest:n?1-s:s}}const ve=2**-126,_t=2**-23;function Ei(i,e,t,r,s=!1){if(!xa(t,r)||i.isEmpty()||e.length<16)return null;const a=L=>L>0&&L<ve?0:Math.min(L,Math.fround(L)),l=L=>-a(-L),{min:n,max:o}=i,f=a(n.x),d=a(n.y),c=a(n.z),h=l(o.x),p=l(o.y),u=l(o.z),v=Math.max(-f,h),g=Math.max(-d,p),m=Math.max(-c,u);for(let L=0;L<16;L++)if(!Number.isFinite(e[L])||e[L]!==0&&Math.abs(e[L])<ve)return null;const x=L=>{const R=Math.abs(e[L])*v+Math.abs(e[4+L])*g+Math.abs(e[8+L])*m+Math.abs(e[12+L]),G=8*_t*R+16*ve;return Number.isFinite(Math.fround(R+G))?G:1/0},y=x(0),k=x(1),z=x(2),w=x(3);if(!Number.isFinite(y+k+z+w))return null;let S=t,b=r,M=0,$=0,B=1/0;for(let L=0;L<8;L++){const R=L&1?h:f,G=L&2?p:d,X=L&4?u:c,I=e[3]*R+e[7]*G+e[11]*X+e[15],Z=e[2]*R+e[6]*G+e[10]*X+e[14],N=I-w,T=I+w,_=s?N-(Z+z):Z-z;if(!(_>ve&&N>ve))return null;const W=e[0]*R+e[4]*G+e[8]*X+e[12],D=e[1]*R+e[5]*G+e[9]*X+e[13],F=(W-y)/(W-y<0?N:T),ie=(W+y)/(W+y>0?N:T),J=(D-k)/(D-k<0?N:T),q=(D+k)/(D+k>0?N:T);S=Math.min(S,Math.floor((1+F)*t/2)-1),M=Math.max(M,Math.ceil((1+ie)*t/2)+1),b=Math.min(b,Math.floor((1-q)*r/2)-1),$=Math.max($,Math.ceil((1-J)*r/2)+1),B=Math.min(B,_/T*(1-4*_t))}return B<ve?null:ya(S,b,M,$,B,t,r,s)}const Wt=new WeakMap;function ba(i){const e=i.instanceBoundsVersion,t=Wt.get(i);if(t?.revision===e)return t.box;const r=i.geometry.boundingBox;if(!r||!i.boundingBox||i.boundingBox.isEmpty())return null;const{min:s,max:a}=r,l=Math.max(Math.abs(s.x),Math.abs(a.x)),n=Math.max(Math.abs(s.y),Math.abs(a.y)),o=Math.max(Math.abs(s.z),Math.abs(a.z));let f=0;const d=i.records;for(let p=0;p<d.length;p+=16)for(let u=p;u<p+12;u+=4)f=Math.max(f,Math.abs(d[u])*l+Math.abs(d[u+1])*n+Math.abs(d[u+2])*o+Math.abs(d[u+3]));const c=f*8*2**-23+16*2**-126,h=Number.isFinite(Math.fround(f+c))?i.boundingBox.clone():null;if(h){const{min:p,max:u}=h;p.set(p.x-c,p.y-c,p.z-c),u.set(u.x+c,u.y+c,u.z+c)}return Wt.set(i,{revision:e,box:h}),h}function wa(i,e,t,r,s,a,l,n=!1){const{min:o,max:f}=i;if(i.isEmpty())return null;const d=c=>c===0||Math.abs(c)>=2**-126;if(!d(o.x)||!d(o.y)||!d(o.z)||!d(f.x)||!d(f.y)||!d(f.z))return null;for(let c=0;c<3;c++){const h=t+4*c,p=e[h],u=e[h+1],v=e[h+2],g=e[h+3];if(!d(p)||!d(u)||!d(v))return null;const m=o.x*p,x=f.x*p,y=o.y*u,k=f.y*u,z=o.z*v,w=f.z*v,S=Math.max(Math.abs(m),Math.abs(x))+Math.max(Math.abs(y),Math.abs(k))+Math.max(Math.abs(z),Math.abs(w))+Math.abs(g),b=S*8*2**-23+16*2**-126;if(!Number.isFinite(Math.fround(S+b)))return null;const M=c===0?"x":c===1?"y":"z";l.min[M]=Math.min(m,x)+Math.min(y,k)+Math.min(z,w)+g-b,l.max[M]=Math.max(m,x)+Math.max(y,k)+Math.max(z,w)+g+b}return Ei(l,r,s,a,n)}function za(i,e,t,r,s,a,l,n){const{width:o,height:f}=t,d=[],c=[];if(r.forEach((b,M)=>(b.occluder?d:c).push(M)),!d.length||!c.length)return;const h=c.reduce((b,M)=>b+r[M].mesh.count,0),p=n&&r[0].requestInstances,u=p&&h>=1024&&Math.max(o,f)>1&&Math.max(o,f)<=65535&&t.format==="depth32float"&&t.sampleCount===1&&!!(t.usage&GPUTextureUsage.TEXTURE_BINDING)&&i.supported(o,f,1,s)&&c.every(b=>{const M=a(b),$=r[b],B=$.mesh.geometry.boundingBox;if($.computed||!B)return!1;const{min:L,max:R}=B;return M.every(G=>Math.abs(G)<=1e8)&&[L.x,L.y,L.z,R.x,R.y,R.z].every(G=>Math.abs(G)<=1e8)}),v=p&&(u||i.supported(o,f,h,s));if(!v&&!i.supported(o,f,c.length,s))return;const g=[],m=[],x=new ur;if(!u)for(const b of c){const{mesh:M}=r[b],$=a(b);if(m.push(g.length),v){const B=M.geometry.boundingBox;for(let L=0;L<M.count;L++){const R=wa(B,M.records,L*16,$,o,f,x);g.push({rect:R,indexed:!0,count:1,first:0})}}else{const B=ba(M),L=B?Ei(B,$,o,f):null;g.push({rect:L,indexed:!0,count:1,first:0})}}const y=e.beginRenderPass({...we(e,"hizDepth"),colorAttachments:[],depthStencilAttachment:{view:t.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const b of d)l(y,b);y.end();const k=u?i.encodeLevels(e,t):void 0,z=u?void 0:i.encode(e,t,g),w=new Map;c.forEach((b,M)=>{r[b].hiZ=!0,r[b].perInstance=v,z&&w.set(b,{commands:z,index:m[M]})});const S=["hizDepth"];return i.builtLevels&&S.push("hizBuild"),u||S.push("hizTest"),{flags:w,levels:k,perInstance:v,walls:d.length,passes:S}}const Sa=new ai(1053981),Ie=8*2**-23,ce=1024,yt=[0,0,0];function qi(i){const e=i.matrixWorld.elements;return Math.max(Math.abs(e[12]),Math.abs(e[13]),Math.abs(e[14]))<=ce?yt:[Math.round(e[12]),Math.round(e[13]),Math.round(e[14])]}function bn(i,e){if(!i.length)return!1;const t=i[0].geometry;if(t.getAttribute("color")?.itemSize===4)return!1;const r=e.matrixWorld.elements,s=qi(i[0]),[a,l,n]=s;if(Math.max(Math.abs(r[12]-a),Math.abs(r[13]-l),Math.abs(r[14]-n))>ce)return!1;for(const o of i){if(o.geometry!==t||o.material.opacity!==1)return!1;if(o.mesh instanceof xe){const{color:c,vertexColors:h}=o.material;if(i.length!==1||h||c.r!==1||c.g!==1||c.b!==1)return!1;if(s!==yt){const{min:p,max:u}=o.bounds;if(p.x<a-ce||u.x>a+ce||p.y<l-ce||u.y>l+ce||p.z<n-ce||u.z>n+ce)return!1}}const f=o.matrixWorld,d=f.elements;if(!f.isAffine()||!(f.determinant()>0)||Math.max(Math.abs(d[12]-a),Math.abs(d[13]-l),Math.abs(d[14]-n))>ce)return!1}return!0}class ka{frustum=new zt;active=new zt;hierarchy={intersectsBox:e=>this.active.intersectsBox(e,Ie)};volume={intersectsBox:e=>this.frustum.intersectsBox(e,Ie)};view=new ge;source=-1;spatialRevision=-1;treeRevision=-1;full=!1;ids=[];inverse;nextSlot=0;singles=0;scans=0;remapped=!1;collect=e=>{const t=this.nextSlot++;this.singles++,this.ids[t]!==e&&(this.remapped=!0,this.ids[t]=e)};collectRange=(e,t,r)=>{for(const a of this.active.planes)if(!this.inside(e,a))return!1;const s=this.nextSlot;if(this.ids[s]!==t||this.ids[s+r-1]!==t+r-1){this.remapped=!0;for(let a=0;a<r;a++)this.ids[s+a]=t+a}return this.nextSlot+=r,!0};data=new Float32Array(0);inside(e,{normal:t,constant:r}){const{min:s,max:a}=e,l=t.x*(t.x<0?a.x:s.x),n=t.y*(t.y<0?a.y:s.y),o=t.z*(t.z<0?a.z:s.z),f=Ie*(Math.abs(l)+Math.abs(n)+Math.abs(o)+Math.abs(r));return l+n+o+r>f}copy(e,t){const r=this.ids[t]*16;for(let s=0;s<16;s++)this.data[t*16+s]=e[r+s]}slotOf(e){if(this.inverse)return this.inverse[e]-1;let t=0,r=this.ids.length;const s=this.ids[0];if(r&&this.ids[r-1]===s+r-1)return e>=s&&e<s+r?e-s:-1;for(;t<r;){const a=t+r>>>1;this.ids[a]<e?t=a+1:r=a}return this.ids[t]===e?t:-1}recheckVolume(e){const t=e.instanceChangedAxes,r=e.boundingBox;if(!r||r.isEmpty())return this.volume;let s=!1;for(const a of this.frustum.planes)if(this.active.planes.includes(a)){const l=a.normal;(t&1&&l.x!==0||t&2&&l.y!==0||t&4&&l.z!==0)&&(s=!0)}else if(!this.inside(r,a))return this.volume;return s?this.hierarchy:null}pack(e,t,r,s,a){const l=this.source!==e.id||!t.elements.every((u,v)=>u===this.view.elements[v]);!l&&hr(t)&&this.frustum.setFromProjectionMatrix(t,s,a);const n=this.ids.length;if(this.treeRevision!==e.instanceTreeVersion&&(this.inverse=void 0),!l&&!this.inverse&&r&&r.length>=256&&e.count<=262144&&this.treeRevision===e.instanceTreeVersion&&n&&this.ids[n-1]!==this.ids[0]+n-1){this.inverse=new Int32Array(e.count);for(let u=0;u<n;u++)this.inverse[this.ids[u]]=u+1}let o;const f=!l&&!this.full&&this.spatialRevision!==e.instanceBoundsVersion&&this.treeRevision===e.instanceTreeVersion,d=f&&this.spatialRevision+1===e.instanceBoundsVersion?this.recheckVolume(e):this.volume;if(!d)this.spatialRevision=e.instanceBoundsVersion;else if(f&&r?.length){o=[];for(const u of r){const v=this.slotOf(u);if(e.intersectsInstance(u,d)!==v>=0){o=void 0;break}v>=0&&o.push(v)}o&&(this.spatialRevision=e.instanceBoundsVersion)}if(l||this.spatialRevision!==e.instanceBoundsVersion){this.frustum.setFromProjectionMatrix(t,s,a);const u=e.boundingBox;this.active.planes.length=0;for(const m of this.frustum.planes)(!u||u.isEmpty()||!this.inside(u,m))&&this.active.planes.push(m);const v=!this.active.planes.length;if(this.hierarchy.axisPlane=void 0,this.active.planes.length===1&&u&&!u.isEmpty()){const{normal:{x:m,y:x,z:y},constant:k}=this.active.planes[0];if(+(m!==0)+ +(x!==0)+ +(y!==0)==1){const z=m||x||y,w=(m?0:x?1:2)+(z<0?0:3);this.hierarchy.axisPlane={offset:w,scale:z,constant:k,tolerance:Ie}}}this.nextSlot=0,this.singles=0,this.remapped=this.source!==e.id||this.full!==v;const g=this.hierarchy.axisPlane;(l||this.treeRevision!==e.instanceTreeVersion||!g)&&(this.scans=0),g&&(g.scan=this.scans>0),v||e.queryInstances(this.hierarchy,this.collect,this.collectRange),g?.scan?this.scans=this.remapped||this.nextSlot!==n?0:this.scans-1:g&&e.count>=4096&&this.singles*3>=e.count&&(this.scans=15),(this.remapped||this.nextSlot!==this.ids.length)&&(this.inverse=void 0,r=null),this.ids.length=this.nextSlot,this.full=v,this.source=e.id,this.spatialRevision=e.instanceBoundsVersion,this.treeRevision=e.instanceTreeVersion,this.view.copy(t)}if(this.full)return{data:e.records,count:e.count,candidates:r??void 0};const c=this.ids.length,h=this.ids[0];if(c&&this.ids[c-1]===h+c-1){const u=o??[];if(!o&&r)for(const v of r)v>=h&&v<h+c&&u.push(v-h);return{data:e.records.subarray(h*16,(h+c)*16),count:c,candidates:r?u:void 0}}if(!r){this.data.length<c*16&&(this.data=new Float32Array(c*16));for(let u=0;u<c;u++)this.copy(e.records,u);return{data:this.data,count:c,candidates:void 0}}const p=o??[];if(!o)for(const u of r){const v=this.slotOf(u);v>=0&&p.push(v)}for(const u of p)this.copy(e.records,u);return{data:this.data,count:c,candidates:p}}}class Ma{constructor(e,t){this.device=e,this.viewBuffer=K(e,"parameters",{size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.viewBuffer}}]})}device;view=new ge;relative=new ge;localView=new ge;viewData=new Float32Array(16);previousView=new Uint32Array(16);viewBuffer;group;buffer;data=new Float32Array(0);previous=new Uint32Array(0);valid=0;sourceId=-1;revision=0;packed;get bytes(){return this.viewBuffer.size+(this.buffer?.size??0)}tints=new Rr;pack(e,t,r){this.data.length<e.length*16&&(this.data=new Float32Array(e.length*16));const s=this.data;for(let a=0;a<e.length;a++){const{matrixWorld:l,material:n}=e[a],o=l.elements,f=a*16;for(let d=0;d<3;d++){const c=f+d*4;s[c]=o[d],s[c+1]=o[d+4],s[c+2]=o[d+8],s[c+3]=o[d+12]-t[d]}this.tints.write(n,s,f+12,r)}return s}cards(e,t,r){const s=e.count*16;this.data.length<s&&(this.data=new Float32Array(s));const a=this.data,l=e.records,n=t.clone(),o=new ge;if(!n.tryInvert())throw new RangeError("Invalid billboard transform");for(let f=0;f<e.count;f++){const d=f*16;e.getMatrixAt(f,o).premultiply(t);const{opacity:c}=e.face(f,t,r,o),h=o.premultiply(n).elements;for(let p=0;p<3;p++){const u=d+4*p;a[u]=h[p],a[u+1]=h[p+4],a[u+2]=h[p+8],a[u+3]=l[u+3],a[d+12+p]=l[d+12+p]}a[d+15]=c}return a}upload(e,t,r,s,a,l=!1,n){const o=performance.now(),f=e[0].mesh,d=f instanceof xe,c=d?yt:qi(e[0]),h=t.matrixWorld.elements,p=d?this.relative.copy(e[0].matrixWorld):this.relative.identity(),u=this.localView.copy(t.matrixWorldInverse).elements;for(let R=0;R<3;R++)p.elements[12+R]=(d?p.elements[12+R]:c[R])-h[12+R],u[12+R]=0;if(this.localView.multiply(p),this.view.multiplyMatrices(t.projectionMatrix,this.localView),a){this.viewData.set(this.view.elements);const R=Je(this.device.queue,this.viewBuffer,this.viewData,this.previousView,16,1,this.valid);return{buffer:a.job.buffer,objects:{writes:0,bytes:0},view:R,instances:a.drawCount,objectPackMs:performance.now()-o}}const v=d&&r!=="none",g=d&&this.valid&&f.id===this.sourceId&&v===!!this.packed?f.editsSince(this.revision,f.instanceEditCapacity):null;v||(this.packed=void 0);const m=v?(this.packed??=new ka).pack(f,this.view,g,t.projectionMatrix,this.localView):void 0,x=m?.count??(d?f.count:e.length),y=Math.max(1,x)*We;if(y>this.device.limits.maxBufferSize)throw new RangeError("实例缓冲超出设备限制");const k=l||!!n;if(!this.buffer||y>this.buffer.size||this.buffer.size>Math.max(65536,y*4)||k&&!(this.buffer.usage&GPUBufferUsage.STORAGE)){const R=K(this.device,"objects",{size:y,label:"Lumesh Basic instance records",usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST|(k?GPUBufferUsage.STORAGE:0)});C(this.buffer),this.buffer=R,this.data=new Float32Array(0),this.previous=new Uint32Array(y/4),this.valid=0}const z=l&&!v&&f instanceof pr,w=z?this.cards(f,e[0].matrixWorld,t):m?.data??(d?f.records:this.pack(e,c,s));this.viewData.set(this.view.elements);const S=performance.now()-o,b=this.device.queue,M=Je(b,this.viewBuffer,this.viewData,this.previousView,16,1,this.valid),$=z?void 0:m?m.candidates:g??void 0,L=(n&&!$&&this.valid===x&&d&&this.sourceId===f.id&&f.instanceVersion-this.revision>=x?n.patches.moveInstances(this.device,n.encoder,this.buffer,new Uint32Array(w.buffer,w.byteOffset,x*16),this.previous):void 0)??Je(b,this.buffer,w,this.previous,16,x,this.valid,$,void 0,n);return this.sourceId=d?f.id:-1,this.revision=d?f.instanceVersion:0,this.valid=x,{buffer:this.buffer,objects:L,view:M,instances:x,objectPackMs:S}}invalidate(){this.valid=0}dispose(){C(this.viewBuffer),C(this.buffer)}}function Ba(i){return[...Ur(i).buffers,{arrayStride:We,stepMode:"instance",attributes:[{shaderLocation:2,offset:0,format:"float32x4"},{shaderLocation:3,offset:16,format:"float32x4"},{shaderLocation:4,offset:32,format:"float32x4"},{shaderLocation:5,offset:48,format:"float32x4"}]}]}class wn{constructor(e){this.device=e,this.shader=e.createShaderModule({code:$t,label:"Lumesh Basic instances"});const t=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]});this.layout=e.createPipelineLayout({bindGroupLayouts:[t]}),this.groupLayout=t}device;patches=new Er;routing=new da;automaticTable=!1;invalidate(){this.routing.reset();for(const e of this.slots)e.invalidate()}slots=[];groupLayout;shader;layout;pipelines=new Map;visibility;pyramid;get bytes(){return this.slots.reduce((e,t)=>e+t.bytes,this.patches.bytes)}get count(){return this.patches.count+this.pipelines.size+(this.visibility?.pipelineCount??0)+(this.pyramid?.bytes?2:0)}pipeline(e,t=!1){const r=e+(t?"/cell":"");let s=this.pipelines.get(r);if(!s){const a=t?this.device.createShaderModule({code:qt,label:"Lumesh cell instances"}):this.shader,l=t?this.device.createPipelineLayout({bindGroupLayouts:[this.groupLayout,this.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]})]}):this.layout;s=this.device.createRenderPipeline({layout:l,vertex:{module:a,entryPoint:"vertexMain",buffers:[...Ba(this.device),...t?[Ti]:[]]},fragment:e==="depth"?void 0:{module:a,entryPoint:"fragmentMain",targets:[{format:e}]},primitive:{cullMode:"back"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}}),this.pipelines.set(r,s)}return s}draw(e,t,r,s,a,l,n,o,f,d="none",c,h,p=1/0,u,v,g=!0,m){const x=dr(),y=s.format+"-srgb",k=u?e.map(P=>[P]):[e];for(;this.slots.length>k.length;)this.slots.pop().dispose();const z=k.map((P,E)=>{const V=P[0].geometry,O=l.get(V),{start:A,count:Q}=V.drawRange,H=Math.min(Q,O.count-A),ee=V.boundingBox,se=u?.[E]??h,pe=se?.cellAsset?.material.map,te=pe&&v?{surface:l.surface(V,O),image:v.get(pe,!1,"map"),sampler:v.sampler(pe)}:void 0,ke=this.slots[E]??=new Ma(this.device,this.groupLayout);return{set:P,slot:ke,frame:se,data:O,start:A,length:H,box:ee,cell:te}}),w=z[0],S=e[0].mesh,b=m&&!f&&!c&&!h&&!u&&d!=="none"&&e.length===1&&S instanceof xe&&S.constructor===xe&&S.count>=16384&&S.count*We<=Math.min(m.maxBytes,this.device.limits.maxBufferSize)&&w.data.indices&&w.data.index&&w.length>=3&&w.box&&!w.box.isEmpty()&&!Pe.get(this.device)?S:void 0;b||this.routing.reset();const M=b?this.routing.select(b,w.length):"cpu";M==="indirect"&&(h=w.frame=new $r(b,m.generation,{}),h.report.candidates=b.count);const $=c?.sortedOpacity;c&&h&&(h.ordered=$!==void 0,h.report.candidates=c.drawCount,c.drawCount||(h.report.reason="empty"));let B,L=0;if(c?.drawCount!==0&&z.every(({frame:P,set:E,data:V,length:O,box:A})=>P?.enabled&&E.length===1&&E[0].mesh===P.mesh&&V.indices&&V.index&&O>=3&&A&&!A.isEmpty())){const P=this.visibility??=new ma(this.device,l.layout),E=z.map(({frame:A})=>({count:c?.drawCount??A.mesh.count,capacity:A.report.capacity})),V=z.reduce((A,{frame:Q})=>A+Q.readBytes,0),O=P.requiredBytes(E,$!==void 0);if(L=p-V-O,Number.isFinite(O)&&L>=0)B=P;else for(const{frame:A}of z)A.report.reason="limits"}if((h||u||this.automaticTable)&&!B&&this.visibility?.dispose(),this.automaticTable=!!B&&!!b,$!==void 0&&c?.drawCount&&!B)throw new RangeError("Sorted instance table exceeds budget or unsupported geometry");const R=B&&u?.some(P=>P.occluder)&&u.some(P=>!P.occluder);R||this.pyramid?.dispose();const G=this.count,X=this.device,I=X.createCommandEncoder();o&&!f&&n.begin(I);const Z=g&&!c&&!h&&!u&&e.length===1&&e[0].mesh instanceof xe&&e[0].mesh.count>=512&&p>=2048&&X.limits.maxStorageBuffersPerShaderStage>=2;this.patches.begin(Z?p:0);const N=Z&&!f&&!Pe.get(X)?{device:X,encoder:I,patches:this.patches}:void 0,T=z.map(({set:P,slot:E})=>{try{return E.upload(P,r,B||u||M==="direct"?"none":d,x,c,!!B,N)}catch(V){throw E.invalidate(),V}}),_=t.background??Sa;let W=0;const D=R&&u?za(this.pyramid??=new Br(this.device),I,a,u,L,P=>z[P].slot.viewData,(P,E)=>{const{slot:V,data:O,start:A,length:Q}=z[E],{buffer:H,instances:ee}=T[E];P.setPipeline(this.pipeline("depth")),P.setBindGroup(0,V.group),l.layout.bind(P,O.vertices),P.setVertexBuffer(l.layout.nextSlot,H),P.setIndexBuffer(O.indices,O.index.array instanceof Uint16Array?"uint16":"uint32"),P.drawIndexed(Q,ee,A),W+=Math.floor(Q/3)*ee},this.device.limits.maxStorageBuffersPerShaderStage>=5):void 0;D||this.pyramid?.dispose();let F;const ie=()=>{F=B.encodeBatches(I,z.map(({slot:P,box:E,frame:V,start:O,length:A,cell:Q},H)=>({records:T[H].buffer,view:P.viewBuffer,box:E,count:T[H].instances,capacity:V.report.capacity,first:O,length:A,cellMap:!!Q,occlusion:D?.perInstance?void 0:D?.flags.get(H),perInstance:D?.perInstance?D.flags.get(H):void 0,levels:V.occluder?void 0:D?.levels})),z[0].slot.viewBuffer,y,!1,$!==void 0),F.forEach(({commands:P,ids:E,commandOffset:V,idOffset:O,bytes:A},Q)=>{const{frame:H,start:ee,length:se}=z[Q];H.record(this.device,I,P,E,ee,se,A,V,O)})},J=()=>{const P=I.beginRenderPass({...we(I,"forward"),colorAttachments:[{view:s.createView({format:y}),loadOp:"clear",storeOp:"store",clearValue:[_.r,_.g,_.b,1]}],depthStencilAttachment:{view:a.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:a.usage&GPUTextureUsage.COPY_SRC?"store":"discard"}});for(const[E,{set:V,slot:O,data:A,start:Q,length:H,cell:ee}]of z.entries()){const{instances:se,buffer:pe}=T[E];if(H<3||!se)continue;const te=F?.[E],ke=te?.pipeline??this.pipeline(y,!!ee);P.setPipeline(ke),$!==void 0&&P.setBlendConstant([$,$,$,$]),P.setBindGroup(0,te?.group??O.group),l.layout.bind(P,A.vertices),te||P.setVertexBuffer(l.layout.nextSlot,pe),ee&&(P.setVertexBuffer(l.layout.nextSlot+(te?0:1),ee.surface),P.setBindGroup(1,this.device.createBindGroup({layout:ke.getBindGroupLayout(1),entries:[{binding:0,resource:ee.image},{binding:1,resource:ee.sampler}]})),x.bindGroupSets++),A.indices&&A.index?(P.setIndexBuffer(A.indices,A.index.array instanceof Uint16Array?"uint16":"uint32"),te?P.drawIndexedIndirect(te.commands,te.commandOffset):P.drawIndexed(H,se,Q)):P.draw(H,se,Q);const he=Pe.get(this.device);if(he&&(!he.filter||he.filter==="forward")){const wt=wr(ke);he.shaders&&(he.shaders[wt]=ee?te?Ai:qt:te?Vi:$t),he.draws.push({pass:"forward",pipeline:wt,shader:"basic",objects:V.map(Me=>Me.id),materials:V.map(Me=>Me.material.id),geometries:V.map(Me=>Me.geometry.id),buffers:kr(A.vertices,A.indices,pe,O.viewBuffer,te?.ids,te?.commands,ee?.surface),first:Q,count:H,indexed:!!A.indices,instances:se,depthWrite:$===void 0,depthTest:!0,transparent:$!==void 0,mirrored:!1,side:"front"})}x.forwardDraws++,x.pipelineSets++,x.bindGroupSets+=te?2:1,x.submittedTriangles+=Math.floor(H/3)*se,se>1&&(x.instanceDraws++,x.batchedObjects+=se)}P.end()};if(c){const{job:P,write:E,readback:V}=c,O="instances/"+E.mesh.id+"/"+E.version,A=new ua;A.add("compute",[],{[O]:null},()=>P.dispatch(I)),B&&A.add("visibility",[O],{commands:null},ie),A.add("forward",B?[O,"commands"]:[O],{color:null},J),V&&A.add("readback",["color",O],{},()=>P.copy(I),{sideEffect:!0}),Object.assign(x,A.execute("color",new Gi(this.device),s.width,s.height))}else B&&ie(),J(),x.passes=B?[...D?.passes??[],"visibility","forward"]:["forward"];n.submit(I,f),b&&this.routing.observe(b,w.slot.view,!B&&M!=="direct",T[0].objects.bytes);const q=D?this.pyramid.builtLevels:0,re=D?D.walls+D.passes.length-1:0,ne=this.patches.passes.length;ne&&x.passes.unshift("objectPatches"),x.pipelineSets+=re+ne+(B?.pipelineSets??0),x.bindGroupSets+=ne,D&&(x.bindGroupSets+=D.walls+q+ +!D.levels),x.pipelineCreates=Math.max(0,this.count-G),x.pipelineHits=(B?4:1)*z.length+re+ne-x.pipelineCreates,x.moduleCount=(D?4:B?2:1)+this.patches.count,z.some(P=>P.cell)&&z.some(P=>!P.cell)&&x.moduleCount++;let U=0,j=0,Y=0,Te=0;for(const P of T)U+=P.objectPackMs,j+=P.objects.writes,Y+=P.objects.bytes,Te+=P.view.bytes;return{...x,objectPackMs:U,calls:x.forwardDraws+(D?.walls??0),triangles:x.submittedTriangles,submittedTriangles:x.submittedTriangles+W,objectWrites:j,objectUploadBytes:Y,shadowPasses:[],poseUploads:0,uploadedBytes:Y+Te+l.uploaded+(c?.job.uploadedBytes??0)+(B?.uploadedBytes??0)+(D?this.pyramid.uploadedBytes:0)}}dispose(){this.patches.release(),this.patches.clearProgram(),this.pyramid?.dispose(),this.visibility?.dispose();for(const e of this.slots)e.dispose();this.slots.length=0,this.pipelines.clear()}}function Yt(i,e){let t=0,r=1;for(;i>0;)r/=e,t+=r*(i%e),i=Math.floor(i/e);return t}const Xt=Array.from({length:8},(i,e)=>Object.freeze({x:Yt(e+1,2)-.5,y:Yt(e+1,3)-.5}));function zn(i,e,t,r,s,a=1){if(!Number.isSafeInteger(e)||e<0)throw new RangeError("投影抖动需要非负整数逻辑帧号");if(t<=0||r<=0)throw new RangeError("无法抖动空视口");const l=Xt[e%Xt.length],n=a===1?l:{x:l.x*a,y:l.y*a},o=i.projectionMatrix,f=i.projectionMatrixInverse,d=o.clone(),c=f.clone();try{const h=o.elements;for(let p=0;p<16;p+=4)h[p]+=2*n.x/t*h[p+3],h[p+1]-=2*n.y/r*h[p+3];if(!f.copy(o).tryInvert())throw new RangeError("抖动投影矩阵不可逆");return s(n),n}finally{o.copy(d),f.copy(c)}}const bt=i=>be.fields.find(e=>e.name===i).offset,$a=bt("bits"),Ht=bt("wind"),Pa=bt("priorWind");function Sn(i){const{geometry:e,material:t}=i,r=e.getAttribute("position");return t instanceof $e&&t.supportsLeafVelocity&&!i.mesh.hasDeformation&&!!r&&["uv","uv1"].every(s=>{const a=e.getAttribute(s);return a?.itemSize===2&&a.count===r.count})}function kn({material:i,mesh:e,geometry:t}){if(!(i instanceof $e))return;const r=i.bindings.values;return{id:i.id,epoch:i.windEpoch,topology:e.topologyVersion,uv:t.attributes.uv.version,phase:t.attributes.uv1.version,mip:r.mip,cutout:r.cutout,bytes:be.write(r)}}function Mn(i,e){if(!i&&!e)return null;if(!i||!e||e.id!==i.id||e.epoch!==i.epoch)return"pose-change";if(e.topology!==i.topology)return"entity-change";if(e.mip!==i.mip||e.uv!==i.uv||e.phase!==i.phase)return"geometry-change";if(e.cutout!==i.cutout)return"coverage-change";if(e.cutout){for(let t=$a;t<e.bytes.length;t++)if(i.bytes[t]!==e.bytes[t])return"coverage-change"}return null}function Bn(i,e){if(!i)return;const t=i.bytes.slice();return t.set((e??i).bytes.subarray(Ht,Ht+8),Pa),t}const $n=`
${Js}
${be.wgsl}
@group(1) @binding(0) var<uniform> meshParams: Params;
${ei}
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
`;export{Va as $,$t as A,gr as B,Ja as C,Za as D,nn as E,an as F,sn as G,Br as H,Ma as I,rn as J,tn as K,en as L,Qa as M,Ka as N,pt as O,Fa as P,Ya as Q,bs as R,Wa as S,ys as T,ts as U,ma as V,ms as W,Gi as X,ua as Y,Ts as Z,zi as _,Pe as a,Ua as a0,yn as a1,Er as a2,As as a3,Ns as a4,Li as a5,Pi as a6,Us as a7,fn as a8,hn as a9,Ta as aA,mn as aB,gn as aC,dn as aD,$n as aE,Da as aF,Ga as aG,ja as aH,Rr as aI,Cr as aJ,bn as aK,$r as aL,wn as aM,Aa as aN,Ei as aO,We as aP,Ca as aQ,ea as aa,Ia as ab,Le as ac,Xa as ad,Bs as ae,xt as af,_a as ag,vs as ah,xn as ai,Ks as aj,Bt as ak,ln as al,Oa as am,Xs as an,cn as ao,on as ap,Hs as aq,Ha as ar,kn as as,Bn as at,Sn as au,Mn as av,nt as aw,zn as ax,pn as ay,vn as az,kr as b,we as c,Ea as d,Sr as e,Jr as f,Nr as g,es as h,It as i,Zr as j,qa as k,Na as l,Js as m,un as n,zr as o,wr as p,Mi as q,C as r,mi as s,K as t,Vs as u,Ur as v,Je as w,Kr as x,za as y,Ba as z};
