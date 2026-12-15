import{h as D,f as L,ac as G,I as y,D as F,w as R,M as C,q as B,p as z}from"./RenderGraph-BstGOcHk.js";import{a as T,A as S,M as W,n as V,r as X}from"./NodeFrame-jFLMYDGW.js";import{e as O,b as $}from"./ShadowViews-I5C0B_En.js";import{s as Y}from"./StandardLighting-DP1Xjdr9.js";function j(s,i,t){const n=s.createProgram();if(!n)throw new Error("无法创建 WebGL2 程序");function a(e,r){const o=s.createShader(e);if(!o)throw new Error("无法创建 WebGL2 着色器");try{if(s.shaderSource(o,r),s.compileShader(o),!s.getShaderParameter(o,s.COMPILE_STATUS))throw new Error("GLSL 编译失败 "+s.getShaderInfoLog(o));s.attachShader(n,o)}finally{s.deleteShader(o)}}try{if(a(s.VERTEX_SHADER,i),a(s.FRAGMENT_SHADER,t),s.linkProgram(n),!s.getProgramParameter(n,s.LINK_STATUS))throw new Error("GLSL 链接失败 "+s.getProgramInfoLog(n));return n}catch(e){throw s.deleteProgram(n),e}}const g=64,J=`
uniform highp sampler2D deformShape;
uniform highp sampler2D deformPalette;
uniform ivec4 deformInfo; // vertex count, target count, skin enabled, morph base
uniform mat4 deformBind;
uniform mat4 deformBack;
uniform vec4 deformWeights[${g/4}];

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
`;function q(s,i){const t=n=>s.getUniformLocation(i,n);return{info:t("deformInfo"),bind:t("deformBind"),back:t("deformBack"),weights:t("deformWeights[0]"),shape:t("deformShape"),palette:t("deformPalette"),active:!1}}class fe{constructor(i){this.gl=i,this.textures=new Map,this.bindings=new WeakMap,this.programs=new WeakMap,this.frame=0,this.disposed=!1,this.weights=new Float32Array(g),this.bytes=0,this.uploaded=0,this.poseUploads=0,this.poseReuses=0}get allocations(){return this.textures.size}beginFrame(){if(this.disposed)throw new Error("WebGL2 变形缓存已销毁");this.uploaded=this.poseUploads=this.poseReuses=0;for(const[i,t]of this.textures)t.frame<this.frame&&this.release(i);this.frame++}release(i){const t=this.textures.get(i);t&&(this.textures.delete(i),t.stop(),this.gl.deleteTexture(t.texture),t.version=void 0,this.bytes-=t.width*t.height*16)}layout(i,t){const n=this.limit??=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),a=i.length/4;if(a>n*n)throw new RangeError("WebGL2 网格 "+t+" 蒙皮或 Morph 数据超出 "+n+"×"+n+" 纹理上限");const e=Math.min(n,a);return{width:e,height:Math.ceil(a/e)}}shared(i,t,n,{width:a,height:e},r){const{gl:o}=this,f=this.textures.get(i);if(f&&f.version===n)return r&&f.frame===this.frame&&this.poseReuses++,f.frame=this.frame,f;const c=f&&f.width===a&&f.height===e,l=c?f.texture:o.createTexture();if(!l)throw new Error("无法分配 WebGL2 变形贴图");try{o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,l),c||(o.texStorage2D(o.TEXTURE_2D,1,o.RGBA32F,a,e),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST));const h=Math.floor(t.length/(4*a)),u=t.length/4-h*a;if(o.texSubImage2D(o.TEXTURE_2D,0,0,0,a,h,o.RGBA,o.FLOAT,t),u&&o.texSubImage2D(o.TEXTURE_2D,0,0,h,u,1,o.RGBA,o.FLOAT,t,h*a*4),!c){const p=o.getError();if(p!==o.NO_ERROR)throw new Error("WebGL2 变形贴图上传失败，GL 错误 "+p)}}catch(h){throw c||o.deleteTexture(l),h}if(this.uploaded+=t.byteLength,r&&this.poseUploads++,c)return f.version=n,f.frame=this.frame,f;this.release(i);const m=i.onDispose(()=>this.release(i)),d={texture:l,width:a,height:e,version:n,frame:this.frame,stop:m};return this.textures.set(i,d),this.bytes+=a*e*16,d}prepare(i){if(this.disposed)throw new Error("WebGL2 变形缓存已销毁");if(!i.hasDeformation)return;const t=this.bindings.get(i);if(t?.frame===this.frame)return;const{geometry:n,id:a,morphTargetInfluences:e}=i;if(n.morphTargetCount>g)throw new RangeError("WebGL2 网格 "+a+" Morph 目标 "+n.morphTargetCount+" 超出上限 "+g);if(e.length!==n.morphTargetCount)throw new RangeError("WebGL2 网格 "+a+" Morph 权重数量无效");const r=D(n,a);if(!r.count)return;const o=i instanceof L?i.skeleton:void 0;if(i instanceof L&&(!o?.version||r.maxJoint<0||r.maxJoint>=o.bones.length))throw new RangeError("WebGL2 网格 "+a+" 未绑定骨架或骨骼索引无效");const f=this.layout(r.vertices,a),c=o&&this.layout(o.boneMatrices,a),l=this.textures.has(n),m=this.shared(n,r.vertices,r,f,!1);let d;try{d=o&&c&&this.shared(o,o.boneMatrices,o.version,c,!0)}catch(h){throw l||this.release(n),h}t&&t.shape===m&&t.palette===d&&t.poseVersion===i.poseVersion?t.frame=this.frame:this.bindings.set(i,{frame:this.frame,poseVersion:i.poseVersion,shape:m,palette:d,record:G(i,r.count,r.maxJoint)})}bind(i,t){const{gl:n}=this,a=t.hasDeformation?this.bindings.get(t):void 0;if(t.hasDeformation&&(a?.frame!==this.frame||a.shape.version===void 0||a.palette&&a.palette.version===void 0))throw new Error("WebGL2 网格 "+t.id+" 变形数据尚未准备或已释放");let e=this.programs.get(i);if(!a){e?.active&&(n.uniform4i(e.info,0,0,0,0),n.uniform1i(e.shape,0),n.uniform1i(e.palette,0),e.active=!1);return}e||(e=q(n,i),this.programs.set(i,e));const{shape:r,palette:o,record:f}=a,c=new Uint32Array(f.buffer,128,4);n.uniform4i(e.info,c[0],c[1],c[2],c[3]),c[1]&&(this.weights.set(f.subarray(36)),n.uniform4fv(e.weights,this.weights,0,4*Math.ceil(c[1]/4))),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,r.texture),n.uniform1i(e.shape,4),o&&(n.uniformMatrix4fv(e.bind,!1,f,0,16),n.uniformMatrix4fv(e.back,!1,f,16,16),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,o.texture)),n.uniform1i(e.palette,o?5:0),n.activeTexture(n.TEXTURE0),e.active=!0}dispose(){this.disposed=!0;for(const i of this.textures.keys())this.release(i)}}const w=16*Float32Array.BYTES_PER_ELEMENT,E=Math.floor(2147483647/w),H=`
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
`;function M(s){return s.mesh instanceof y&&s.instanceId===void 0&&!s.material.transparent}function U(s){if(!Number.isSafeInteger(s.count)||s.count<1||s.count>E)throw new RangeError("WebGL2 网格 "+s.id+" 实例数量 "+s.count+" 超出范围 1～"+E);const i=s instanceof F?s.capacity:s.count;if(i>E||i<s.count||s.records.byteLength!==i*w)throw new RangeError("WebGL2 网格 "+s.id+" 实例记录长度无效")}function le(s){if(!s.some(t=>t.mesh instanceof y&&t.instanceId===void 0&&t.material.transparent))return s;const i=[];for(const t of s)if(t.mesh instanceof y&&t.instanceId===void 0&&t.material.transparent){U(t.mesh);for(let n=0;n<t.mesh.count;n++)A(t.mesh,n);for(const n of O([t]))i.push(n)}else i.push(t);return i}function A(s,i){const t=s.records,n=i*16;for(let e=n;e<n+15;e++)if(!Number.isFinite(t[e]))throw new RangeError("WebGL2 网格 "+s.id+" 实例 "+i+" 记录包含非有限值");if(!(t[n]*(t[n+5]*t[n+10]-t[n+6]*t[n+9])-t[n+1]*(t[n+4]*t[n+10]-t[n+6]*t[n+8])+t[n+2]*(t[n+4]*t[n+9]-t[n+5]*t[n+8])>0))throw new RangeError("WebGL2 网格 "+s.id+" 实例 "+i+" 矩阵须保持正行列式")}class ue{constructor(i){this.gl=i,this.entries=new Map,this.bytes=0,this.uploadedBytes=0,this.uploads=0}get allocations(){return this.entries.size}begin(i,t=[]){this.uploadedBytes=this.uploads=0;const n=new Set;for(const r of[i,t])for(const o of r)M(o)&&n.add(o.mesh);const a=new Map;for(const r of n){U(r);const o=this.entries.get(r),f=o&&o.geometry===r.geometry?r.editsSince(o.version):null;if(f){if(!f.length)continue;for(const c of f)A(r,c)}else for(let c=0;c<r.count;c++)A(r,c);a.set(r,f)}for(const[r,o]of this.entries)(!n.has(r)||r.geometry!==o.geometry)&&o.dispose();const e=[];try{for(const[r,o]of a){const f=this.entries.get(r);f?this.update(r,f,o):e.push(this.allocate(r))}}catch(r){for(const o of e)o.dispose();throw r}}allocate(i){const{gl:t}=this,{geometry:n,records:a}=i,e=t.createBuffer(),r=a.byteLength;if(!e)throw new Error("WebGL2 无法分配网格 "+i.id+" 的实例缓冲");try{if(t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,a,t.DYNAMIC_DRAW),t.getBufferParameter(t.ARRAY_BUFFER,t.BUFFER_SIZE)!==r)throw new Error("WebGL2 网格 "+i.id+" 实例缓冲分配失败，需要 "+r+" B")}catch(l){throw t.deleteBuffer(e),l}this.bytes+=r,this.uploadedBytes+=r,this.uploads++;const o=()=>{f(),t.deleteBuffer(e),this.entries.delete(i),this.bytes-=r},f=n.onDispose(o),c={geometry:n,buffer:e,version:i.instanceVersion,dispose:o};return this.entries.set(i,c),c}update(i,t,n){const{gl:a}=this;a.bindBuffer(a.ARRAY_BUFFER,t.buffer);for(let e=0;e<(n?.length??1);e++){const r=n?.[e]??0;if(n)for(;n[e+1]===n[e]+1;)e++;const o=n?n[e]-r+1:i.count;a.bufferSubData(a.ARRAY_BUFFER,r*w,i.records,r*16,o*16),this.uploadedBytes+=o*w,this.uploads++}t.version=i.instanceVersion}draw(i,t,n){const{gl:a}=this,{index:e}=i.geometry,r=e?.array.BYTES_PER_ELEMENT,o=r===2?a.UNSIGNED_SHORT:a.UNSIGNED_INT;if(!M(i))return r?a.drawElements(a.TRIANGLES,n,o,t*r):a.drawArrays(a.TRIANGLES,t,n),1;const f=this.entries.get(i.mesh);if(!f||f.version!==i.mesh.instanceVersion)throw new Error("WebGL2 实例缓冲尚未同步");const c=i.mesh.count;a.bindBuffer(a.ARRAY_BUFFER,f.buffer);try{for(let l=4;l<=7;l++)a.enableVertexAttribArray(l),a.vertexAttribPointer(l,l===7?3:4,a.FLOAT,!1,w,(l-4)*16),a.vertexAttribDivisor(l,1);r?a.drawElementsInstanced(a.TRIANGLES,n,o,t*r,c):a.drawArraysInstanced(a.TRIANGLES,t,n,c)}finally{a.bindBuffer(a.ARRAY_BUFFER,null);for(let l=4;l<=7;l++)a.disableVertexAttribArray(l),a.vertexAttribDivisor(l,0),a.vertexAttribPointer(l,4,a.FLOAT,!1,0,0)}return c}dispose(){for(const i of this.entries.values())i.dispose()}}const v=["roughnessMap","metalnessMap","normalMap","emissiveMap","aoMap"],I=6,_=I+v.length,K={r:0,g:1,b:2,a:3};function Z(s,i,t){for(const n of v){const a=s[n];if(!a)continue;const e="WebGL2 材质 "+s.id+" 的 "+n+" 贴图 "+a.id+" ",{semantic:r,source:o,channel:f}=a;if(o.blocks||o.images.length!==1)throw new TypeError(e+"需要已解码的二维贴图");if(!(n==="emissiveMap"?r==="color"||r==="hdr":n==="normalMap"?r==="normal":r==="data")||r==="hdr"!=a.image.data instanceof Float32Array)throw new TypeError(e+"语义或像素格式无效 "+r);if(a.effectiveAnisotropy>1)throw new TypeError(e+"不支持各向异性过滤");if(Math.max(o.width,o.height)>t)throw new RangeError(e+"超出设备尺寸限制");const l=i.getAttribute(f?"uv1":"uv");if(f!==0&&f!==1||!l||l.itemSize<2)throw new TypeError(e+"缺少可用 UV 集 "+f)}}const Q=v.map(s=>"uniform highp sampler2D "+s+";").join(`
`);function ee(s,i){const t=f=>s.getUniformLocation(i,f),n=v.map(t),a=t("mapRows[0]"),e=t("mapInfo"),r=new Float32Array(v.length*8);let o=!1;return f=>{o||(n.forEach((c,l)=>s.uniform1i(c,I+l)),o=!0);for(let c=0;c<v.length;c++){const l=v[c],m=f[l];m&&R(f,m,r,8*c,l)}s.uniform4fv(a,r),s.uniform4f(e,f.normalScale.x,f.normalScale.y,+!!f.normalMap,f.aoMapIntensity)}}const te=(s,i,t)=>`#version 300 es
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
${i?.code??""}
${t?.varyings?"uniform float nodeInstanceBase; float node_instance; vec3 nodeNormalLocal;":""}
${t?.attributes?.map((n,a)=>"layout(location="+(9+a)+") in vec4 nodeAttr"+a+";").join(`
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
  ${i?"localPosition = nodeDeform(localPosition,uv.xy);":""}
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
}`,oe=(s,i)=>`#version 300 es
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
${i?`#define NODE_SURFACE
`+(i.outputs??[]).map(t=>"#define NODE_"+t+`
`).join("")+i.code:""}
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
}`;function ne({mesh:s,material:i,geometry:t},n){if(s.directLightMap)throw new TypeError("WebGL2 不支持 mesh.directLightMap，请先解除直接光图集绑定");function a(o){throw new TypeError("WebGL2 不支持材质 "+i.id+" 的 "+o)}function e(o,f){const c=X(o);if(!c||c.slot!==f)return a(f+" 扩展 "+o.id+"（缺少匹配的 GLSL 实现）");c.outputs?.some(l=>l==="transmission"||l==="clearcoat")&&a("物理节点仅支持 WebGPU"),o.inputs.includes("uv0")&&!t.getAttribute("uv")&&a(f+" 节点缺少 UV 集 uv0");for(const l of c.maps??[])(l.source.blocks||l.source.images.length!==1||l.effectiveAnisotropy>1||Math.max(l.source.width,l.source.height)>n)&&a("节点贴图 "+l.id+" 需要已解码的二维贴图及普通过滤");for(let l=0;l<c.uniformCount;l++){const m=o.uniforms["n"+l].value;(!Number.isFinite(m)||!Number.isFinite(Math.fround(m)))&&a(f+" 参数 n"+l+" 不是有限 f32")}}if(i.constructor!==W&&i.constructor!==T&&!V(i)&&a(i.constructor.name+"（缺少 GLSL 实现）"),i instanceof T&&(i.extension&&e(i.extension,"surface"),i.lightMap&&a("贴图 lightMap"),Z(i,t,n)),i.vertexExtension&&e(i.vertexExtension,"positionLocal"),i.displacementMap&&a("位移贴图"),i.alphaMap){const o=i.alphaMap,f="alphaMap 贴图 "+o.id+" ";(o.source.blocks||o.source.images.length!==1||o.semantic!=="data"||o.image.data instanceof Float32Array)&&a(f+"需要 RGBA8 二维数据贴图"),o.effectiveAnisotropy>1&&a(f+"各向异性过滤"),Math.max(o.image.width,o.image.height)>n&&a(f+"超出设备尺寸限制");const c=t.getAttribute(o.channel?"uv1":"uv");(![0,1].includes(o.channel)||!c||c.itemSize<2)&&a(f+"缺少可用 UV 集 "+o.channel)}const r=i.map;r&&((r.source.blocks||r.source.images.length!==1||r.semantic!=="color")&&a("非 RGBA8 sRGB 二维贴图"),r.effectiveAnisotropy>1&&a("各向异性过滤"),Math.max(r.image.width,r.image.height)>n&&a("超出设备尺寸限制的贴图"),(![0,1].includes(r.channel)||!t.getAttribute(r.channel?"uv1":"uv"))&&a("UV 集 "+r.channel))}class ie{constructor(i,t=!1,n,a){if(this.gl=i,this.mvp=new C,this.matrix=new Float32Array(16),this.uv=new Float32Array(8),this.planes=new Float32Array(24),this.clipped=!1,this.masked=!1,a?.varyings&&a.varyings.length+8>i.getParameter(i.MAX_VARYING_VECTORS))throw new RangeError("Node varyings exceed MAX_VARYING_VECTORS");if(a?.attributes&&a.attributes.length+9>i.getParameter(i.MAX_VERTEX_ATTRIBS))throw new RangeError("Node attributes exceed MAX_VERTEX_ATTRIBS");this.program=j(i,te(t,n,a),oe(t,a));const e=o=>i.getUniformLocation(this.program,o),r=(o,f)=>{if(!o?.uniformCount)return;const c=e(f+"[0]"),l=new Float32Array(o.uniformCount);return m=>{for(let d=0;d<l.length;d++)l[d]=m.uniforms["n"+d].value;i.uniform1fv(c,l)}};this.uniforms={vertex:r(n,"nodeVertexParams"),surface:r(a,"nodeSurfaceParams"),mvp:e("mvp"),tint:e("tint"),colors:e("vertexColors"),rows:e("uvRows[0]"),cutoff:e("alphaTest"),maskRows:e("maskRows[0]"),mask:e("alphaMap"),channel:e("maskChannel"),planes:e("sectionPlanes[0]"),count:e("sectionCount"),local:e("sectionLocal"),transparent:e("transparent"),linear:e("linearOutput"),instanced:e("instanced")},t&&(this.lighting={instance:e("nodeInstanceBase"),viewport:e("nodeViewport"),nodeMaps:a?.maps?.map((o,f)=>e("nodeMap"+f)),maps:ee(i,this.program),orientation:e("orientation"),model:e("model"),normal:e("normalMatrix"),eye:e("eye"),direction:e("viewDir"),emission:e("emission"),factors:e("factors"),exposure:e("exposure"),count:e("lightCount"),lamps:e("lamps[0]"),environment:e("environment"),envMap:e("envMap"),brdfLUT:e("brdfLUT"),shadowMap:e("shadowMap"),shadowIndex:e("shadowIndex"),receive:e("receive"),shadowMatrix:e("shadowMatrix"),shadowSplit:e("shadowSplit"),shadowSize:e("shadowSize"),transform:new B,data:new Float32Array(9)})}setLights(i,t,n,a=null,e=null){const{gl:r,lighting:o}=this;if(!o)throw new Error("Basic 材质程序不接收灯光");const f=i.matrixWorld.elements;if(r.useProgram(this.program),r.uniform4f(o.eye,f[12],f[13],f[14],+(i instanceof z)),r.uniform3f(o.direction,f[8],f[9],f[10]),r.uniform1f(o.exposure,n),r.uniform1i(o.count,t.count),r.uniform4fv(o.lamps,t.data),r.uniform2f(o.environment,e?.intensity??0,e?.rotation??0),r.uniform1i(o.envMap,e?2:0),r.uniform1i(o.brdfLUT,e?3:0),e&&(r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,e.map),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,e.lut),r.activeTexture(r.TEXTURE0)),r.uniform1i(o.shadowIndex,a?.index??-1),r.uniform1i(o.shadowMap,a?1:0),a){const{view:c,texture:l,stats:m,bias:d,normalBias:h,size:u}=a;r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,l),r.activeTexture(r.TEXTURE0),this.matrix.set(c.matrix.elements),r.uniformMatrix4fv(o.shadowMatrix,!1,this.matrix),r.uniform4f(o.shadowSplit,c.end,c.blendStart,d,h),r.uniform3f(o.shadowSize,u,c.worldUnitsPerTexel,m.maxFilterRadius)}}bind(i,t,n,a=!1){const{material:e,matrixWorld:r,instanceColor:o,mesh:f}=i,{gl:c,uniforms:l}=this;e.vertexExtension&&l.vertex?.(e.vertexExtension),c.uniform1i(l.instanced,Number(M(i)));const{r:m,g:d,b:h}=e.color;this.matrix.set(this.mvp.multiplyMatrices(t,r).elements),c.uniformMatrix4fv(l.mvp,!1,this.matrix);const u=this.lighting;if(u&&e instanceof T){u.maps(e),e.extension&&(c.uniform1f(u.instance,i.instanceId??0),c.uniform2f(u.viewport,S[3],S[4]),u.nodeMaps?.forEach((N,k)=>c.uniform1i(N,_+1+k))),c.uniform1f(u.orientation,r.determinant()<0?-1:1),e.extension&&l.surface?.(e.extension),n=1,this.matrix.set(r.elements),u.data.set(u.transform.getNormalMatrix(r).elements),c.uniformMatrix4fv(u.model,!1,this.matrix),c.uniformMatrix3fv(u.normal,!1,u.data),c.uniform2f(u.factors,e.roughness,e.metalness);const x=e.emissive,b=e.emissiveIntensity;c.uniform3f(u.emission,x.r*b,x.g*b,x.b*b),c.uniform1i(u.receive,Number(f.receiveShadow))}c.uniform4f(l.tint,m*n*(o?.r??1),d*n*(o?.g??1),h*n*(o?.b??1),e.opacity),c.uniform1i(l.colors,+e.vertexColors),c.uniform1f(l.cutoff,e.alphaTest),c.uniform1i(l.transparent,Number(e.transparent)),c.uniform1i(l.linear,Number(a));const p=f.clipping;p?($(this.planes,0,p,r),c.uniform4fv(l.planes,this.planes),c.uniform1i(l.local,+(p.space==="local")),c.uniform1i(l.count,p.planes.length),this.clipped=!0):this.clipped&&(c.uniform1i(l.count,0),this.clipped=!1),e.alphaMap?(R(e,e.alphaMap,this.uv,0,"alphaMap"),c.uniform4fv(l.maskRows,this.uv),c.uniform1i(l.mask,_),c.uniform1i(l.channel,1+K[e.alphaMapChannel]),this.masked=!0):this.masked&&(c.uniform1i(l.mask,0),c.uniform1i(l.channel,0),this.masked=!1),e.map&&(R(e,e.map,this.uv,0,"map"),c.uniform4fv(l.rows,this.uv)),P(c,i)}dispose(){this.gl.useProgram(null),this.gl.deleteProgram(this.program)}}function P(s,{matrixWorld:i,material:t}){s.frontFace(i.determinant()<0?s.CW:s.CCW),t.side==="double"?s.disable(s.CULL_FACE):(s.enable(s.CULL_FACE),s.cullFace(t.side==="front"?s.BACK:s.FRONT)),s.depthFunc(t.depthTest?s.LESS:s.ALWAYS),s.depthMask(t.depthWrite),s.colorMask(t.colorWrite,t.colorWrite,t.colorWrite,t.colorWrite)}const me=Object.freeze(Object.defineProperty({__proto__:null,MaterialProgram:ie,checkMaterial:ne,setRasterState:P},Symbol.toStringTag,{value:"Module"}));export{fe as D,ue as I,ie as M,_ as a,v as b,g as c,ne as d,le as e,I as f,me as g,M as i,j as l,K as m,P as s,E as w};
