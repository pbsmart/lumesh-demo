import{h as F,f as S,ah as G,I as R,D as C,w as T,r as B,M as z,q as W}from"./RenderGraph-Yeo7haJY.js";import{a as M,A as _,M as E,j as V,r as X}from"./NodeFrame-riHJ82IR.js";import{k as O,f as $}from"./ShadowViews-CDkDM7i-.js";import{s as Y}from"./StandardLighting-CxM8xus7.js";function j(s,o,t){const n=s.createProgram();if(!n)throw new Error("无法创建 WebGL2 程序");function i(e,r){const a=s.createShader(e);if(!a)throw new Error("无法创建 WebGL2 着色器");try{if(s.shaderSource(a,r),s.compileShader(a),!s.getShaderParameter(a,s.COMPILE_STATUS))throw new Error("GLSL 编译失败 "+s.getShaderInfoLog(a));s.attachShader(n,a)}finally{s.deleteShader(a)}}try{if(i(s.VERTEX_SHADER,o),i(s.FRAGMENT_SHADER,t),s.linkProgram(n),!s.getProgramParameter(n,s.LINK_STATUS))throw new Error("GLSL 链接失败 "+s.getProgramInfoLog(n));return n}catch(e){throw s.deleteProgram(n),e}}const w=64,J=`
uniform highp sampler2D deformShape;
uniform highp sampler2D deformPalette;
uniform ivec4 deformInfo; // vertex count, target count, skin enabled, morph base
uniform mat4 deformBind;
uniform mat4 deformBack;
uniform vec4 deformWeights[${w/4}];

vec4 deformRead(highp sampler2D source, int index) {
  int width = textureSize(source,0).x;
  return texelFetch(source,ivec2(index % width,index / width),0);
}
mat4 deformJoint(int id) {
  int i = id*4;
  return mat4(deformRead(deformPalette,i),deformRead(deformPalette,i+1),
              deformRead(deformPalette,i+2),deformRead(deformPalette,i+3));
}
vec3 deformUnit(vec3 v) { return v * inversesqrt(max(dot(v,v),1e-20)); }
void deformVertex(inout vec3 p, inout vec3 n, inout vec4 tangentValue) {
  if (deformInfo.x == 0) return;
  vec3 t = tangentValue.xyz;
  for (int i=0;i<deformInfo.y;i++) {
    float w = deformWeights[i/4][i%4];
    if (w == 0.) continue;
    int offset = deformInfo.w + (i*deformInfo.x + gl_VertexID)*3;
    p += w * deformRead(deformShape,offset).xyz;
    n += w * deformRead(deformShape,offset+1).xyz;
    t += w * deformRead(deformShape,offset+2).xyz;
  }
  if (deformInfo.z != 0) {
    ivec4 ids = ivec4(deformRead(deformShape,gl_VertexID*2));
    vec4 w = deformRead(deformShape,gl_VertexID*2+1);
    mat4 blended = deformJoint(ids.x)*w.x + deformJoint(ids.y)*w.y
                 + deformJoint(ids.z)*w.z + deformJoint(ids.w)*w.w;
    mat4 local = deformBack * blended * deformBind;
    p = (local * vec4(p,1.)).xyz;
    t = mat3(local) * t;
    vec3 a = local[0].xyz, b = local[1].xyz, c = local[2].xyz;
    mat3 cofactors = mat3(cross(b,c),cross(c,a),cross(a,b));
    float orientation = sign(dot(a,cofactors[0]));
    // A singular blend yields a zero vector and selects the geometric normal.
    n = (cofactors*n)*orientation;
    tangentValue.w *= orientation;
  }
  n = deformUnit(n);
  tangentValue.xyz = deformUnit(t-n*dot(n,t));
}
`;function q(s,o){const t=n=>s.getUniformLocation(o,n);return{info:t("deformInfo"),bind:t("deformBind"),back:t("deformBack"),weights:t("deformWeights[0]"),shape:t("deformShape"),palette:t("deformPalette"),active:!1}}class le{constructor(o){this.gl=o}gl;textures=new Map;bindings=new WeakMap;programs=new WeakMap;frame=0;limit;disposed=!1;weights=new Float32Array(w);bytes=0;uploaded=0;poseUploads=0;poseReuses=0;get allocations(){return this.textures.size}beginFrame(){if(this.disposed)throw new Error("WebGL2 变形缓存已销毁");this.uploaded=this.poseUploads=this.poseReuses=0;for(const[o,t]of this.textures)t.frame<this.frame&&this.release(o);this.frame++}release(o){const t=this.textures.get(o);t&&(this.textures.delete(o),t.stop(),this.gl.deleteTexture(t.texture),t.version=void 0,this.bytes-=t.width*t.height*16)}layout(o,t){const n=this.limit??=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),i=o.length/4;if(i>n*n)throw new RangeError("WebGL2 网格 "+t+" 蒙皮或 Morph 数据超出 "+n+"×"+n+" 纹理上限");const e=Math.min(n,i);return{width:e,height:Math.ceil(i/e)}}shared(o,t,n,{width:i,height:e},r){const{gl:a}=this,l=this.textures.get(o);if(l&&l.version===n)return r&&l.frame===this.frame&&this.poseReuses++,l.frame=this.frame,l;const c=l&&l.width===i&&l.height===e,f=c?l.texture:a.createTexture();if(!f)throw new Error("无法分配 WebGL2 变形贴图");try{a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,f),c||(a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,i,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST));const h=Math.floor(t.length/(4*i)),m=t.length/4-h*i;if(a.texSubImage2D(a.TEXTURE_2D,0,0,0,i,h,a.RGBA,a.FLOAT,t),m&&a.texSubImage2D(a.TEXTURE_2D,0,0,h,m,1,a.RGBA,a.FLOAT,t,h*i*4),!c){const p=a.getError();if(p!==a.NO_ERROR)throw new Error("WebGL2 变形贴图上传失败，GL 错误 "+p)}}catch(h){throw c||a.deleteTexture(f),h}if(this.uploaded+=t.byteLength,r&&this.poseUploads++,c)return l.version=n,l.frame=this.frame,l;this.release(o);const u=o.onDispose(()=>this.release(o)),d={texture:f,width:i,height:e,version:n,frame:this.frame,stop:u};return this.textures.set(o,d),this.bytes+=i*e*16,d}prepare(o){if(this.disposed)throw new Error("WebGL2 变形缓存已销毁");if(!o.hasDeformation)return;const t=this.bindings.get(o);if(t?.frame===this.frame)return;const{geometry:n,id:i,morphTargetInfluences:e}=o;if(n.morphTargetCount>w)throw new RangeError("WebGL2 网格 "+i+" Morph 目标 "+n.morphTargetCount+" 超出上限 "+w);if(e.length!==n.morphTargetCount)throw new RangeError("WebGL2 网格 "+i+" Morph 权重数量无效");const r=F(n,i);if(!r.count)return;const a=o instanceof S?o.skeleton:void 0;if(o instanceof S&&(!a?.version||r.maxJoint<0||r.maxJoint>=a.bones.length))throw new RangeError("WebGL2 网格 "+i+" 未绑定骨架或骨骼索引无效");const l=this.layout(r.vertices,i),c=a&&this.layout(a.boneMatrices,i),f=this.textures.has(n),u=this.shared(n,r.vertices,r,l,!1);let d;try{d=a&&c&&this.shared(a,a.boneMatrices,a.version,c,!0)}catch(h){throw f||this.release(n),h}t&&t.shape===u&&t.palette===d&&t.poseVersion===o.poseVersion?t.frame=this.frame:this.bindings.set(o,{frame:this.frame,poseVersion:o.poseVersion,shape:u,palette:d,record:G(o,r.count,r.maxJoint)})}bind(o,t){const{gl:n}=this,i=t.hasDeformation?this.bindings.get(t):void 0;if(t.hasDeformation&&(i?.frame!==this.frame||i.shape.version===void 0||i.palette&&i.palette.version===void 0))throw new Error("WebGL2 网格 "+t.id+" 变形数据尚未准备或已释放");let e=this.programs.get(o);if(!i){e?.active&&(n.uniform4i(e.info,0,0,0,0),n.uniform1i(e.shape,0),n.uniform1i(e.palette,0),e.active=!1);return}e||(e=q(n,o),this.programs.set(o,e));const{shape:r,palette:a,record:l}=i,c=new Uint32Array(l.buffer,128,4);n.uniform4i(e.info,c[0],c[1],c[2],c[3]),c[1]&&(this.weights.set(l.subarray(36)),n.uniform4fv(e.weights,this.weights,0,4*Math.ceil(c[1]/4))),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,r.texture),n.uniform1i(e.shape,4),a&&(n.uniformMatrix4fv(e.bind,!1,l,0,16),n.uniformMatrix4fv(e.back,!1,l,16,16),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,a.texture)),n.uniform1i(e.palette,a?5:0),n.activeTexture(n.TEXTURE0),e.active=!0}dispose(){this.disposed=!0;for(const o of this.textures.keys())this.release(o)}}const g=16*Float32Array.BYTES_PER_ELEMENT,y=Math.floor(2147483647/g),H=`
layout(location=4) in vec4 instanceRow0;
layout(location=5) in vec4 instanceRow1;
layout(location=6) in vec4 instanceRow2;
layout(location=7) in vec3 instanceColor;
uniform bool instanced;
vec3 instancePosition(vec3 position) {
  if (!instanced) return position;
  vec4 p = vec4(position,1.);
  return vec3(dot(instanceRow0,p),dot(instanceRow1,p),dot(instanceRow2,p));
}
vec3 instanceNormal(vec3 normal) {
  if (!instanced) return normal;
  // GLSL takes columns: assembling rows already transposes the local linear transform.
  return inverse(mat3(instanceRow0.xyz,instanceRow1.xyz,instanceRow2.xyz)) * normal;
}
vec3 instanceTint() { return instanced ? instanceColor : vec3(1.); }
`;function A(s){return s.mesh instanceof R&&s.instanceId===void 0&&!s.material.transparent}function I(s){if(!Number.isSafeInteger(s.count)||s.count<1||s.count>y)throw new RangeError("WebGL2 网格 "+s.id+" 实例数量 "+s.count+" 超出范围 1～"+y);const o=s instanceof C?s.capacity:s.count;if(o>y||o<s.count||s.records.byteLength!==o*g)throw new RangeError("WebGL2 网格 "+s.id+" 实例记录长度无效")}function fe(s){if(!s.some(t=>t.mesh instanceof R&&t.instanceId===void 0&&t.material.transparent))return s;const o=[];for(const t of s)if(t.mesh instanceof R&&t.instanceId===void 0&&t.material.transparent){I(t.mesh);for(let n=0;n<t.mesh.count;n++)L(t.mesh,n);for(const n of O([t]))o.push(n)}else o.push(t);return o}function L(s,o){const t=s.records,n=o*16;for(let e=n;e<n+15;e++)if(!Number.isFinite(t[e]))throw new RangeError("WebGL2 网格 "+s.id+" 实例 "+o+" 记录包含非有限值");if(!(t[n]*(t[n+5]*t[n+10]-t[n+6]*t[n+9])-t[n+1]*(t[n+4]*t[n+10]-t[n+6]*t[n+8])+t[n+2]*(t[n+4]*t[n+9]-t[n+5]*t[n+8])>0))throw new RangeError("WebGL2 网格 "+s.id+" 实例 "+o+" 矩阵须保持正行列式")}class ue{constructor(o){this.gl=o}gl;entries=new Map;bytes=0;uploadedBytes=0;uploads=0;get allocations(){return this.entries.size}begin(o,t=[]){this.uploadedBytes=this.uploads=0;const n=new Set;for(const r of[o,t])for(const a of r)A(a)&&n.add(a.mesh);const i=new Map;for(const r of n){I(r);const a=this.entries.get(r),l=a&&a.geometry===r.geometry?r.editsSince(a.version):null;if(l){if(!l.length)continue;for(const c of l)L(r,c)}else for(let c=0;c<r.count;c++)L(r,c);i.set(r,l)}for(const[r,a]of this.entries)(!n.has(r)||r.geometry!==a.geometry)&&a.dispose();const e=[];try{for(const[r,a]of i){const l=this.entries.get(r);l?this.update(r,l,a):e.push(this.allocate(r))}}catch(r){for(const a of e)a.dispose();throw r}}allocate(o){const{gl:t}=this,{geometry:n,records:i}=o,e=t.createBuffer(),r=i.byteLength;if(!e)throw new Error("WebGL2 无法分配网格 "+o.id+" 的实例缓冲");try{if(t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,i,t.DYNAMIC_DRAW),t.getBufferParameter(t.ARRAY_BUFFER,t.BUFFER_SIZE)!==r)throw new Error("WebGL2 网格 "+o.id+" 实例缓冲分配失败，需要 "+r+" B")}catch(f){throw t.deleteBuffer(e),f}this.bytes+=r,this.uploadedBytes+=r,this.uploads++;const a=()=>{l(),t.deleteBuffer(e),this.entries.delete(o),this.bytes-=r},l=n.onDispose(a),c={geometry:n,buffer:e,version:o.instanceVersion,dispose:a};return this.entries.set(o,c),c}update(o,t,n){const{gl:i}=this;i.bindBuffer(i.ARRAY_BUFFER,t.buffer);for(let e=0;e<(n?.length??1);e++){const r=n?.[e]??0;if(n)for(;n[e+1]===n[e]+1;)e++;const a=n?n[e]-r+1:o.count;i.bufferSubData(i.ARRAY_BUFFER,r*g,o.records,r*16,a*16),this.uploadedBytes+=a*g,this.uploads++}t.version=o.instanceVersion}draw(o,t,n){const{gl:i}=this,{index:e}=o.geometry,r=e?.array.BYTES_PER_ELEMENT,a=r===2?i.UNSIGNED_SHORT:i.UNSIGNED_INT;if(!A(o))return r?i.drawElements(i.TRIANGLES,n,a,t*r):i.drawArrays(i.TRIANGLES,t,n),1;const l=this.entries.get(o.mesh);if(!l||l.version!==o.mesh.instanceVersion)throw new Error("WebGL2 实例缓冲尚未同步");const c=o.mesh.count;i.bindBuffer(i.ARRAY_BUFFER,l.buffer);try{for(let f=4;f<=7;f++)i.enableVertexAttribArray(f),i.vertexAttribPointer(f,f===7?3:4,i.FLOAT,!1,g,(f-4)*16),i.vertexAttribDivisor(f,1);r?i.drawElementsInstanced(i.TRIANGLES,n,a,t*r,c):i.drawArraysInstanced(i.TRIANGLES,t,n,c)}finally{i.bindBuffer(i.ARRAY_BUFFER,null);for(let f=4;f<=7;f++)i.disableVertexAttribArray(f),i.vertexAttribDivisor(f,0),i.vertexAttribPointer(f,4,i.FLOAT,!1,0,0)}return c}dispose(){for(const o of this.entries.values())o.dispose()}}const v=["roughnessMap","metalnessMap","normalMap","emissiveMap","aoMap"],P=6,U=P+v.length,K={r:0,g:1,b:2,a:3};function Z(s,o,t){for(const n of v){const i=s[n];if(!i)continue;const e="WebGL2 材质 "+s.id+" 的 "+n+" 贴图 "+i.id+" ",{semantic:r,source:a,channel:l}=i;if(a.blocks||a.images.length!==1)throw new TypeError(e+"需要已解码的二维贴图");if(!(n==="emissiveMap"?r==="color"||r==="hdr":n==="normalMap"?r==="normal":r==="data")||r==="hdr"!=i.image.data instanceof Float32Array)throw new TypeError(e+"语义或像素格式无效 "+r);if(i.effectiveAnisotropy>1)throw new TypeError(e+"不支持各向异性过滤");if(Math.max(a.width,a.height)>t)throw new RangeError(e+"超出设备尺寸限制");const f=o.getAttribute(l?"uv1":"uv");if(l!==0&&l!==1||!f||f.itemSize<2)throw new TypeError(e+"缺少可用 UV 集 "+l)}}const Q=v.map(s=>"uniform highp sampler2D "+s+";").join(`
`);function ee(s,o){const t=l=>s.getUniformLocation(o,l),n=v.map(t),i=t("mapRows[0]"),e=t("mapInfo"),r=new Float32Array(v.length*8);let a=!1;return l=>{a||(n.forEach((c,f)=>s.uniform1i(c,P+f)),a=!0);for(let c=0;c<v.length;c++){const f=v[c],u=l[f];u&&T(l,u,r,8*c,f)}s.uniform4fv(i,r),s.uniform4f(e,l.normalScale.x,l.normalScale.y,+!!l.normalMap,l.aoMapIntensity)}}const te=(s,o,t)=>`#version 300 es
${s?`
layout(location=3) in vec3 normal;
layout(location=8) in vec4 tangent;
uniform mat4 model;
uniform mat3 normalMatrix;
uniform float orientation;
out vec3 world;
out vec3 worldNormal;
out vec4 worldTangent;
out vec4 mapUV;
`:""}
layout(location=0) in vec3 position;
layout(location=1) in vec4 color;
layout(location=2) in vec4 uv;
uniform mat4 mvp;
uniform vec4 tint;
uniform bool vertexColors;
uniform vec4 uvRows[2];
uniform vec4 maskRows[2];
uniform bool sectionLocal;
out vec3 sectionPoint;
out vec2 maskCoords;
out vec4 base;
out vec2 coords;
${J}
${H}
${o?.code??""}
${t?.varyings?"uniform float nodeInstanceBase; float node_instance; vec3 nodeNormalLocal;":""}
${t?.attributes?.map((n,i)=>"layout(location="+(9+i)+") in vec4 nodeAttr"+i+";").join(`
`)??""}
${t?.varyings?"uniform float nodeSurfaceParams["+Math.max(8,t.uniformCount)+`];
`+t.varyings.map(n=>"out "+n.glType+" "+n.name+`;
`+n.glsl).join(`
`):""}
void main() {
  vec3 localPosition = position;
  vec3 localNormal = ${s?"normal":"vec3(0.)"};
  vec4 localTangent = ${s?"tangent":"vec4(0.)"};
  deformVertex(localPosition,localNormal,localTangent);
  ${o?"localPosition = nodeDeform(localPosition,uv.xy);":""}
  ${t?.varyings?"node_instance = nodeInstanceBase + float(gl_InstanceID); nodeNormalLocal = localNormal;":""}
  ${t?.varyings?.map(n=>n.name+" = make"+n.name+"(localPosition,uv.xy);").join(`
  `)??""}
  // Local planes repeat per instance. World planes are pulled back to mesh space.
  vec3 sourcePosition = localPosition;
  localPosition = instancePosition(localPosition);
  sectionPoint = sectionLocal ? sourcePosition : localPosition;
  vec4 p = mvp * vec4(localPosition, 1.);
  // Camera matrices use WebGPU clip depth [0,w]. OpenGL clips to [-w,w].
  gl_Position = vec4(p.xy, 2. * p.z - p.w, p.w);
  ${s?`
  world = (model * vec4(localPosition,1.)).xyz;
  worldNormal = normalMatrix * instanceNormal(localNormal);
  vec3 direction = localTangent.xyz;
  if (instanced) direction = transpose(mat3(instanceRow0.xyz,instanceRow1.xyz,instanceRow2.xyz)) * direction;
  worldTangent = vec4(mat3(model)*direction,localTangent.w*orientation);
  mapUV = uv;
  `:""}
  base = vertexColors ? tint * color : tint;
  base.rgb *= instanceTint();
  vec3 v = vec3(uvRows[0].w > .5 ? uv.zw : uv.xy, 1.);
  coords = vec2(dot(v, uvRows[0].xyz), dot(v, uvRows[1].xyz));
  v = vec3(maskRows[0].w > .5 ? uv.zw : uv.xy, 1.);
  maskCoords = vec2(dot(v, maskRows[0].xyz), dot(v, maskRows[1].xyz));
}`,oe=(s,o)=>`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D colorMap;
uniform highp sampler2D alphaMap;
uniform int maskChannel;
uniform int sectionCount;
uniform vec4 sectionPlanes[6];
in vec3 sectionPoint;
in vec2 maskCoords;
${s?Q:""}
uniform float alphaTest;
uniform bool transparent;
uniform bool linearOutput;
in vec4 base;
in vec2 coords;
${o?`#define NODE_SURFACE
`+(o.outputs??[]).map(t=>"#define NODE_"+t+`
`).join("")+o.code:""}
${s?Y:""}
out vec4 outputColor;
void main() {
  vec4 texel = texture(colorMap, coords);
  if (transparent || alphaTest > 0.) texel.rgb /= max(texel.a, 1e-7);
  vec3 rgb = base.rgb * texel.rgb;
  ${s?"rgb = illuminate(rgb);":""}
  float alpha = base.a * texel.a;
  if (maskChannel>0) alpha *= texture(alphaMap,maskCoords)[maskChannel-1];
#ifdef NODE_opacity
  alpha *= clamp(node_opacity,0.,1.);
#endif
#ifdef NODE_alphaTest
  if (alpha < node_alphaTest) discard;
#else
  if (alpha < alphaTest) discard;
#endif
  for (int i=0; i<sectionCount; ++i) {
    if (dot(sectionPlanes[i],vec4(sectionPoint,1.))<0.) discard;
  }
  if (!linearOutput) {
    vec3 c = clamp(rgb, 0., 1.);
    rgb = mix(1.055 * pow(c, vec3(1./2.4)) - .055,
      12.92 * c, lessThanEqual(c, vec3(.0031308)));
  }
  outputColor = vec4(rgb, transparent ? alpha : 1.);
}`;function ne({mesh:s,material:o,geometry:t},n){if(s.directLightMap)throw new TypeError("WebGL2 不支持 mesh.directLightMap，请先解除直接光图集绑定");function i(l){throw new TypeError("WebGL2 不支持材质 "+o.id+" 的 "+l)}function e(l,c){const f=X(l);if(!f||f.slot!==c)return i(c+" 扩展 "+l.id+"（缺少匹配的 GLSL 实现）");f.outputs?.some(u=>u==="transmission"||u==="clearcoat")&&i("物理节点仅支持 WebGPU"),l.inputs.includes("uv0")&&!t.getAttribute("uv")&&i(c+" 节点缺少 UV 集 uv0");for(const u of f.maps??[])(u.source.blocks||u.source.images.length!==1||u.effectiveAnisotropy>1||Math.max(u.source.width,u.source.height)>n)&&i("节点贴图 "+u.id+" 需要已解码的二维贴图及普通过滤");for(let u=0;u<f.uniformCount;u++){const d=l.uniforms["n"+u].value;(!Number.isFinite(d)||!Number.isFinite(Math.fround(d)))&&i(c+" 参数 n"+u+" 不是有限 f32")}}if(o.constructor!==E&&o.constructor!==M&&!V(o)&&i(o.constructor.name+"（缺少 GLSL 实现）"),o instanceof M&&(o.extension&&e(o.extension,"surface"),o.lightMap&&i("贴图 lightMap"),Z(o,t,n)),o.vertexExtension&&e(o.vertexExtension,"positionLocal"),o.displacementMap&&i("位移贴图"),o.alphaMap){const l=o.alphaMap,c="alphaMap 贴图 "+l.id+" ";(l.source.blocks||l.source.images.length!==1||l.semantic!=="data"||l.image.data instanceof Float32Array)&&i(c+"需要 RGBA8 二维数据贴图"),l.effectiveAnisotropy>1&&i(c+"各向异性过滤"),Math.max(l.image.width,l.image.height)>n&&i(c+"超出设备尺寸限制");const f=t.getAttribute(l.channel?"uv1":"uv");(![0,1].includes(l.channel)||!f||f.itemSize<2)&&i(c+"缺少可用 UV 集 "+l.channel)}const r=o.map;if(!r)return;const a=o.constructor===E&&!o.transparent&&o.alphaTest===0&&!o.alphaMap&&r.semantic==="hdr"&&r.image.data instanceof Float32Array;(r.source.blocks||r.source.images.length!==1||r.semantic!=="color"&&!a)&&i("需要 RGBA8 sRGB 二维贴图，或不透明无光照 HDR 贴图"),r.effectiveAnisotropy>1&&(o.constructor!==E||o.transparent||o.alphaTest>0||o.alphaMap)&&i("当前仅不透明无光照颜色贴图支持各向异性过滤"),Math.max(r.image.width,r.image.height)>n&&i("超出设备尺寸限制的贴图"),(![0,1].includes(r.channel)||!t.getAttribute(r.channel?"uv1":"uv"))&&i("UV 集 "+r.channel)}class re{constructor(o,t=!1,n,i){if(this.gl=o,i?.varyings&&i.varyings.length+8>o.getParameter(o.MAX_VARYING_VECTORS))throw new RangeError("Node varyings exceed MAX_VARYING_VECTORS");if(i?.attributes&&i.attributes.length+9>o.getParameter(o.MAX_VERTEX_ATTRIBS))throw new RangeError("Node attributes exceed MAX_VERTEX_ATTRIBS");this.program=j(o,te(t,n,i),oe(t,i));const e=a=>o.getUniformLocation(this.program,a),r=(a,l)=>{if(!a?.uniformCount)return;const c=e(l+"[0]"),f=new Float32Array(a.uniformCount);return u=>{for(let d=0;d<f.length;d++)f[d]=u.uniforms["n"+d].value;o.uniform1fv(c,f)}};this.uniforms={vertex:r(n,"nodeVertexParams"),surface:r(i,"nodeSurfaceParams"),mvp:e("mvp"),tint:e("tint"),colors:e("vertexColors"),rows:e("uvRows[0]"),cutoff:e("alphaTest"),maskRows:e("maskRows[0]"),mask:e("alphaMap"),channel:e("maskChannel"),planes:e("sectionPlanes[0]"),count:e("sectionCount"),local:e("sectionLocal"),transparent:e("transparent"),linear:e("linearOutput"),instanced:e("instanced")},t&&(this.lighting={instance:e("nodeInstanceBase"),viewport:e("nodeViewport"),nodeMaps:i?.maps?.map((a,l)=>e("nodeMap"+l)),maps:ee(o,this.program),orientation:e("orientation"),model:e("model"),normal:e("normalMatrix"),eye:e("eye"),direction:e("viewDir"),emission:e("emission"),factors:e("factors"),exposure:e("exposure"),count:e("lightCount"),lamps:e("lamps[0]"),environment:e("environment"),envMap:e("envMap"),brdfLUT:e("brdfLUT"),shadowMap:e("shadowMap"),shadowIndex:e("shadowIndex"),receive:e("receive"),shadowMatrix:e("shadowMatrix"),shadowSplit:e("shadowSplit"),shadowSize:e("shadowSize"),transform:new B,data:new Float32Array(9)})}gl;program;mvp=new z;matrix=new Float32Array(16);uv=new Float32Array(8);planes=new Float32Array(24);clipped=!1;masked=!1;uniforms;lighting;setLights(o,t,n,i=null,e=null){const{gl:r,lighting:a}=this;if(!a)throw new Error("Basic 材质程序不接收灯光");const l=o.matrixWorld.elements;if(r.useProgram(this.program),r.uniform4f(a.eye,l[12],l[13],l[14],+(o instanceof W)),r.uniform3f(a.direction,l[8],l[9],l[10]),r.uniform1f(a.exposure,n),r.uniform1i(a.count,t.count),r.uniform4fv(a.lamps,t.data),r.uniform2f(a.environment,e?.intensity??0,e?.rotation??0),r.uniform1i(a.envMap,e?2:0),r.uniform1i(a.brdfLUT,e?3:0),e&&(r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,e.map),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,e.lut),r.activeTexture(r.TEXTURE0)),r.uniform1i(a.shadowIndex,i?.index??-1),r.uniform1i(a.shadowMap,i?1:0),i){const{view:c,texture:f,stats:u,bias:d,normalBias:h,size:m}=i;r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,f),r.activeTexture(r.TEXTURE0),this.matrix.set(c.matrix.elements),r.uniformMatrix4fv(a.shadowMatrix,!1,this.matrix),r.uniform4f(a.shadowSplit,c.end,c.blendStart,d,h),r.uniform3f(a.shadowSize,m,c.worldUnitsPerTexel,u.maxFilterRadius)}}bind(o,t,n,i=!1){const{material:e,matrixWorld:r,instanceColor:a,mesh:l}=o,{gl:c,uniforms:f}=this;e.vertexExtension&&f.vertex?.(e.vertexExtension),c.uniform1i(f.instanced,Number(A(o)));const{r:u,g:d,b:h}=e.color;this.matrix.set(this.mvp.multiplyMatrices(t,r).elements),c.uniformMatrix4fv(f.mvp,!1,this.matrix);const m=this.lighting;if(m&&e instanceof M){m.maps(e),e.extension&&(c.uniform1f(m.instance,o.instanceId??0),c.uniform2f(m.viewport,_[3],_[4]),m.nodeMaps?.forEach((N,D)=>c.uniform1i(N,U+1+D))),c.uniform1f(m.orientation,r.determinant()<0?-1:1),e.extension&&f.surface?.(e.extension),n=1,this.matrix.set(r.elements),m.data.set(m.transform.getNormalMatrix(r).elements),c.uniformMatrix4fv(m.model,!1,this.matrix),c.uniformMatrix3fv(m.normal,!1,m.data),c.uniform2f(m.factors,e.roughness,e.metalness);const x=e.emissive,b=e.emissiveIntensity;c.uniform3f(m.emission,x.r*b,x.g*b,x.b*b),c.uniform1i(m.receive,Number(l.receiveShadow))}c.uniform4f(f.tint,u*n*(a?.r??1),d*n*(a?.g??1),h*n*(a?.b??1),e.opacity),c.uniform1i(f.colors,+e.vertexColors),c.uniform1f(f.cutoff,e.alphaTest),c.uniform1i(f.transparent,Number(e.transparent)),c.uniform1i(f.linear,Number(i));const p=l.clipping;p?($(this.planes,0,p,r),c.uniform4fv(f.planes,this.planes),c.uniform1i(f.local,+(p.space==="local")),c.uniform1i(f.count,p.planes.length),this.clipped=!0):this.clipped&&(c.uniform1i(f.count,0),this.clipped=!1),e.alphaMap?(T(e,e.alphaMap,this.uv,0,"alphaMap"),c.uniform4fv(f.maskRows,this.uv),c.uniform1i(f.mask,U),c.uniform1i(f.channel,1+K[e.alphaMapChannel]),this.masked=!0):this.masked&&(c.uniform1i(f.mask,0),c.uniform1i(f.channel,0),this.masked=!1),e.map&&(T(e,e.map,this.uv,0,"map"),c.uniform4fv(f.rows,this.uv)),k(c,o)}dispose(){this.gl.useProgram(null),this.gl.deleteProgram(this.program)}}function k(s,{matrixWorld:o,material:t}){s.frontFace(o.determinant()<0?s.CW:s.CCW),t.side==="double"?s.disable(s.CULL_FACE):(s.enable(s.CULL_FACE),s.cullFace(t.side==="front"?s.BACK:s.FRONT)),s.depthFunc(t.depthTest?t.depthFunc==="less-equal"?s.LEQUAL:s.LESS:s.ALWAYS),s.depthMask(t.depthWrite),s.colorMask(t.colorWrite,t.colorWrite,t.colorWrite,t.colorWrite)}const me=Object.freeze(Object.defineProperty({__proto__:null,MaterialProgram:re,checkMaterial:ne,setRasterState:k},Symbol.toStringTag,{value:"Module"}));export{le as D,ue as I,re as M,U as a,v as b,w as c,ne as d,fe as e,P as f,me as g,A as i,j as l,K as m,k as s,y as w};
