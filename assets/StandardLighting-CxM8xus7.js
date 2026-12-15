import{S as u,c as v,l as f,P as w}from"./RenderGraph-Yeo7haJY.js";import{p as y,w as h,j as x}from"./ShadowViews-CDkDM7i-.js";import{m}from"./NodeFrame-riHJ82IR.js";function p(n){const o=n.environment;if(!o)return;const{source:r,semantic:e}=o,t="WebGL2 环境贴图 scene.environment "+o.id+" ";if(r.blocks)throw new TypeError(t+"需要先解码压缩数据");if(r.images.length===1&&r.width!==2*r.height)throw new RangeError(t+"需要 2:1 全景图或六面立方体");if(e!==(r.images[0].data instanceof Float32Array?"hdr":"color"))throw new TypeError(t+"需要 HDR 或 sRGB 颜色语义");if(!Number.isFinite(n.environmentRotation)||!Number.isFinite(n.environmentIntensity)||n.environmentIntensity<0)throw new RangeError(t+"旋转角度或强度无效")}class _{constructor(o,r){this.gl=o,this.resources=r}gl;resources;entry;get allocations(){return this.entry?2:0}upload(o,r){const{gl:e}=this,t=e.createTexture();if(!t)throw new Error("无法创建 WebGL2 环境贴图");try{e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,o.length,e.RGBA16F,o[0].width,o[0].height),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,r?e.REPEAT:e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o.length>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,o.length-1);let i=0;o.forEach(({width:a,height:s,data:d},c)=>{e.texSubImage2D(e.TEXTURE_2D,c,0,0,a,s,e.RGBA,e.HALF_FLOAT,d),i+=d.byteLength});const l=e.getError();if(l!==e.NO_ERROR)throw new Error("WebGL2 环境贴图上传失败，GL 错误 "+l);return{handle:t,bytes:i}}catch(i){throw e.deleteTexture(t),i}}replace(o){const{gl:r,entry:e,resources:t}=this,{levels:i,brdf:l}=y(o),a=this.upload(i.map(c=>m(c,"hdr",!1)[0]),!0);let s;try{s=e?.lut??this.upload(m(l,"hdr",!1),!1)}catch(c){throw r.deleteTexture(a.handle),c}const d=a.bytes+(e?0:s.bytes);return t.textureUploads+=e?1:2,t.textureUploadedBytes+=d,t.textureBytes+=d-(e?.map.bytes??0),e&&(e.stop(),r.deleteTexture(e.map.handle)),{owner:o,version:o.version,map:a,lut:s,stop:o.onDispose(()=>this.dispose())}}prepare(o){if(!o?.environment)return this.dispose(),null;p(o);const r=o.environment;if(!this.entry||this.entry.owner.source!==r.source||this.entry.version!==r.version)try{this.entry=this.replace(r)}catch(e){throw new Error("WebGL2 环境贴图 scene.environment "+r.id+" 预处理失败："+(e instanceof Error?e.message:String(e)),{cause:e})}else this.entry.owner!==r&&(this.entry.stop(),this.entry.owner=r,this.entry.stop=r.onDispose(()=>this.dispose()));return{map:this.entry.map.handle,lut:this.entry.lut.handle,intensity:o.environmentIntensity,rotation:o.environmentRotation}}dispose(){if(!this.entry)return;const{map:o,lut:r,stop:e}=this.entry;e(),this.gl.deleteTexture(o.handle),this.gl.deleteTexture(r.handle),this.resources.textureBytes-=o.bytes+r.bytes,this.entry=void 0}}function g(n){if(n.fog)throw new TypeError("WebGL2 不支持雾 scene.fog");if(n.sky)throw new TypeError("WebGL2 不支持解析天空 scene.sky")}function E(n,o){if(p(n),n.lightProbeGrid)throw new TypeError("WebGL2 不支持光照探针 scene.lightProbeGrid");if(n.reflectionProbes.length)throw new TypeError("WebGL2 不支持局部反射 scene.reflectionProbes");const r=[];let e=null;for(const t of o){if(!Number.isFinite(t.intensity)||t.intensity<0)throw new RangeError("灯光 "+t.id+" 的光强无效");if(t.intensity!==0){if(t instanceof u&&t.ies!==null)throw new TypeError("WebGL2 不支持 IES 配光，灯光 "+t.id);if(t.castShadow){if(t instanceof v)throw new TypeError("WebGL2 半球灯不支持投影，灯光 "+t.id);if(!(t instanceof f))throw new TypeError("WebGL2 不支持局部灯光 "+t.id+" 的阴影投射");if(e)throw new TypeError("WebGL2 阴影仅支持 1 盏投影方向光");if(t.shadow.contactLength!==0)throw new TypeError("WebGL2 不支持屏幕空间接触阴影，灯光 "+t.id);if(t.shadow.cascades!==1)throw new TypeError("WebGL2 不支持级联阴影，灯光 "+t.id);if(!["hard","pcf"].includes(t.shadow.filter))throw new TypeError("WebGL2 不支持阴影过滤 "+t.shadow.filter+"，灯光 "+t.id);e={light:t,index:r.length}}if(!(t instanceof f||t instanceof w||t instanceof v))throw new TypeError("WebGL2 不支持灯光 "+t.id+" 的类型 "+t.constructor.name);r.push(t)}}if(r.length>h)throw new RangeError("WebGL2 有效直接灯数量 "+r.length+" 超出上限 "+h);return{count:r.length,data:x(r),shadow:e}}const b=`
in vec3 world;
in vec3 worldNormal;
in vec4 worldTangent;
in vec4 mapUV;
uniform vec4 mapRows[10];
uniform vec4 mapInfo; // normalScale.xy, normal map enabled, AO intensity
uniform vec4 eye;
uniform vec3 viewDir;
uniform vec3 emission;
uniform vec2 factors;
uniform float exposure;
uniform int lightCount;
uniform vec4 lamps[${h*4}];
uniform highp sampler2D shadowMap;
uniform int shadowIndex;
uniform bool receive;
uniform mat4 shadowMatrix;
uniform vec4 shadowSplit; // end, blend start, depth bias, normal bias
uniform vec3 shadowSize; // width, world units per texel, PCF radius
uniform highp sampler2D envMap;
uniform highp sampler2D brdfLUT;
uniform vec2 environment; // intensity, rotation

const float PI = 3.14159265359;
vec3 unit(vec3 v) { return v * inversesqrt(max(dot(v,v),1e-20)); }
float sat(float x) { return clamp(x,0.,1.); }

vec2 materialUV(int row) {
  vec3 p = vec3(mapRows[row].w>.5 ? mapUV.zw : mapUV.xy,1.);
  return vec2(dot(mapRows[row].xyz,p),dot(mapRows[row+1].xyz,p));
}

vec3 mappedNormal(vec3 n, vec3 dx, vec3 dy, vec2 coord) {
  vec2 du = dFdx(coord), dv = dFdy(coord);
  // Both the determinant and cross-derivative numerator change sign when
  // screen Y is reversed, so the same tangent frame works for WebGPU and GL.
  float orientation = sign(du.x*dv.y-dv.x*du.y);
  bool authored = length(worldTangent.xyz)>0.;
  vec3 t = authored ? worldTangent.xyz : (dx*dv.y-dy*du.y)*orientation;
  t = unit(t-n*dot(n,t));
  vec3 b = authored ? cross(n,t)*worldTangent.w : unit((dy*du.x-dx*dv.x)*orientation);
  vec3 ts = (texture(normalMap,coord).xyz*2.-1.)*vec3(mapInfo.xy,1.);
  vec3 value = t*ts.x+b*ts.y+n*ts.z;
  if (dot(t,t)>1e-8 && dot(b,b)>1e-8 && dot(value,value)>1e-8) return unit(value);
  return n;
}

vec2 envUV(vec3 d) {
  if (dot(d.xz,d.xz)<1e-14) return vec2(.5,d.y>=0. ? 0. : 1.);
  return vec2(.5 + (atan(d.z,d.x)-environment.y)/(2.*PI),acos(clamp(d.y,-1.,1.))/PI);
}

float visibility(vec3 n) {
  float depth = dot(eye.xyz-world,viewDir);
  if (depth > shadowSplit.x) return 1.;
  vec3 v = (shadowMatrix * vec4(world + shadowSplit.w*n,1.)).xyz;
  if (any(greaterThan(abs(v.xy),vec2(1.00001))) || v.z<0. || v.z>1.) return 1.;
  // Match the reference's top-left texel rounding before flipping the fetch row.
  float size = shadowSize.x;
  vec2 uv = (vec2(.5,-.5)*v.xy+.5)*size;
  mat3 rows = transpose(mat3(shadowMatrix));
  vec2 slope = vec2(0.);
  float normalZ = dot(normalize(rows[2]),n);
  if (abs(normalZ)>.0001) {
    vec2 localN = vec2(dot(normalize(rows[0]),n),-dot(normalize(rows[1]),n));
    slope = -localN * (shadowSize.y*length(rows[2])/normalZ);
  }
  int r = int(shadowSize.z);
  // Match the directional PCF tent in shadow.ts. At a texel boundary
  // one outer weight reaches zero, so crossing it does not jump a tap.
  vec2 phase = fract(uv);
  vec3 wx = vec3(1.-phase.x,1.,phase.x);
  vec3 wy = vec3(1.-phase.y,1.,phase.y);
  float sum = 0.;
  for (int y=-r; y<=r; y++) {
    for (int x=-r; x<=r; x++) {
      vec2 p = floor(clamp(uv+vec2(x,y),vec2(.5),vec2(size-.5)));
      float reference = v.z-shadowSplit.z+dot(p+.5-uv,slope);
      float stored = texelFetch(shadowMap,ivec2(p.x,size-1.-p.y),0).r;
      sum += wx[x+1]*wy[y+1]*step(reference,stored);
    }
  }
  float average = r==0 ? sum : sum*.25;
  return mix(average,1.,smoothstep(shadowSplit.y,shadowSplit.x,depth));
}

vec3 directLight(int i, vec3 n, vec3 v, vec3 diffuse, vec3 f0, float a2, vec3 viewLoss) {
  vec4 origin = lamps[i];
  vec4 energy = lamps[i+1];
  vec3 axis = lamps[i+2].xyz;
  vec2 cone = lamps[i+3].xy;
  vec3 l = -axis;
  vec3 power = energy.rgb;
  if (origin.w > 0.) {
    vec3 delta = origin.xyz - world;
    float d2 = max(dot(delta,delta),1e-6);
    l = unit(delta);
    power /= d2;
    if (energy.w > 0.) {
      float r2 = d2 / (energy.w * energy.w);
      power *= max(1. - r2*r2,0.);
    }
    if (origin.w == 2.) {
      float c = dot(-l,axis);
      power *= cone.x == cone.y ? step(cone.x,c) : smoothstep(cone.x,cone.y,c);
    }
  }
  vec3 h = unit(v+l);
  float nl = sat(dot(n,l));
  float nv = max(dot(n,v),.0001);
  float nh = sat(dot(n,h));
  vec3 fresnel = f0 + (1. - f0)*pow(1. - sat(dot(v,h)),5.);
  float d = nh*nh*(a2-1.)+1.;
  float distribution = a2 / (PI*d*d);
  float vis = .5 / max(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2),.00001);
  return nl * power * ((1.-max(fresnel,viewLoss))*diffuse/PI + fresnel*distribution*vis);
}

vec3 illuminate(vec3 color) {
  // Window y runs upwards, reversing WebGPU's derivative order.
  vec3 dx = dFdx(world), dy = dFdy(world);
  vec3 plane = unit(cross(dx,dy));
  vec3 n = unit(worldNormal) * (gl_FrontFacing ? 1. : -1.);
  if (length(worldNormal) < .00001) n = plane;
  if (mapInfo.z>0.) n = mappedNormal(n,dx,dy,materialUV(4));
  vec3 v = unit(eye.w > 0. ? viewDir : eye.xyz-world);
  vec2 materialFactors = factors * vec2(texture(roughnessMap,materialUV(0)).g,texture(metalnessMap,materialUV(2)).b);
  vec3 emitted = emission * texture(emissiveMap,materialUV(6)).rgb;
  float occlusion = mix(1.,texture(aoMap,materialUV(8)).r,mapInfo.w);
#ifdef NODE_SURFACE
  node_pixel = vec2(gl_FragCoord.x,nodeViewport.y-gl_FragCoord.y);
  nodeSurface(color,materialFactors.x,materialFactors.y,emitted,mapUV.xy,base.rgb,n,world);
#endif
#ifdef NODE_normal
  n = unit(node_normal);
#endif
#ifdef NODE_ao
  occlusion *= clamp(node_ao,0.,1.);
#endif
  float r = clamp(materialFactors.x,.05,1.);
  vec3 f0 = mix(vec3(.04),color,materialFactors.y);
  float nv = sat(dot(n,v));
  vec3 viewLoss = f0 + (1.-f0)*pow(1.-nv,5.);
  // Match the geometric hemisphere check in deferred.ts.
  float aligned = smoothstep(0.,.05,dot(n,plane));
  viewLoss *= max(smoothstep(-.05,0.,dot(n,v)),aligned);
  vec3 diffuse = color * (1.-materialFactors.y);
  float nodeVisibility = 1.;
  vec3 direct = vec3(0.);
  vec3 hemisphere = vec3(0.);
  for (int j=0; j<lightCount; j++) {
    if (lamps[j*4].w==3.) {
      float sky = sat(.5+.5*dot(n,lamps[j*4+2].xyz));
      hemisphere += mix(lamps[j*4].xyz,lamps[j*4+1].rgb,sky);
      continue;
    }
    float weight = receive && j==shadowIndex ? visibility(plane) : 1.;
    nodeVisibility *= weight;
    direct += weight * directLight(j*4,n,v,diffuse,f0,r*r*r*r,viewLoss);
  }
  vec3 indirect = vec3(0.);
  if (environment.x>0.) {
    vec3 irradiance = textureLod(envMap,envUV(n),5.).rgb;
    vec3 radiance = textureLod(envMap,envUV(reflect(-v,n)),r*4.).rgb;
    vec2 brdf = textureLod(brdfLUT,vec2(nv,r),0.).rg;
    vec3 specEnergy = clamp(f0*brdf.x+brdf.y,0.,1.);
    indirect = (irradiance*diffuse*(1.-max(f0,specEnergy)) + radiance*specEnergy)*environment.x*occlusion;
  }
  indirect += hemisphere/PI * diffuse * occlusion;
  vec3 result = direct + indirect + emitted;
#ifdef NODE_output
  result = nodeFinal(mapUV.xy,base.rgb,n,world,result,direct,indirect,nodeVisibility);
#endif
  return result * exposure;
}
`,z=Object.freeze(Object.defineProperty({__proto__:null,checkAtmosphere:g,directLights:E,standardLighting:b},Symbol.toStringTag,{value:"Module"}));export{_ as E,z as S,g as c,E as d,b as s};
