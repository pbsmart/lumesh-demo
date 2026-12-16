import{r as X}from"./indexed-wireframe-REOkbzYr.js";const S=`#version 300 es
precision highp float;
`,ie=S+`
layout(location=0)in vec3 position;layout(location=1)in vec3 normal;
uniform mat4 mvp;uniform float centerX,centerY,centerZ;
out vec3 world,n;
void main(){world=position+vec3(centerX,centerY,centerZ);n=normalize(normal);gl_Position=mvp*vec4(position,1.);}
`,ae=S+`
in vec3 world,n;out vec4 pixel;
uniform float lx,ly,lz,red,green,blue,ambient;
uniform sampler2D colorMap;
vec3 srgb(vec3 c){return mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,lessThanEqual(c,vec3(.0031308)));}
void main(){
 vec3 l=vec3(lx,ly,lz)-world;float dist=length(l),d=dist/800.;
 float cutoff=clamp(1.-d*d*d*d,0.,1.);
 float u=dot(normalize(l),normalize(n))*.5+.5;
 float gradient=texture(colorMap,vec2(u,0.)).r;
 pixel=vec4(srgb(vec3(red,green,blue)*((ambient+2.*cutoff*cutoff*gradient)/3.141592653589793)),1.);
}
`,se=`
struct V{@builtin(position) p:vec4f,@location(0) world:vec3f,@location(1) n:vec3f};
@vertex fn vertexMain(@builtin(instance_index) i:u32,@location(0)p:vec3f,@location(2)n:vec4f)->V{
 let world=(meshObjects[i].model*vec4f(p,1.)).xyz;
 return V(meshClip(i,p),world,normalize(n.xyz));
}
`,re=`
@fragment fn fragmentMain(v:V)->@location(0) vec4f{
 let l=vec3f(meshParams.lx,meshParams.ly,meshParams.lz)-v.world;let d=length(l)/800.;
 let cutoff=clamp(1.-d*d*d*d,0.,1.);
 let u=dot(normalize(l),normalize(v.n))*.5+.5;
 let gradient=meshSampleMap(vec2f(u,0.)).r;
 let rgb=vec3f(meshParams.red,meshParams.green,meshParams.blue);
 return vec4f(rgb*((meshParams.ambient+2.*cutoff*cutoff*gradient)/3.141592653589793),1.);
}
`,le=S+`
layout(location=0)in vec3 position;layout(location=1)in vec3 normal;uniform mat4 mvp;
void main(){vec4 p=mvp*vec4(position,1.);vec4 p2=mvp*vec4(position-normal,1.);
 gl_Position=p+normalize(p-p2)*.003*p.w;}
`,ce=`
fn clipGL(p:vec4f)->vec4f{return vec4f(p.xy,2.*p.z-p.w,p.w);}
@vertex fn vertexMain(@builtin(instance_index) i:u32,@location(0)p:vec3f,@location(2)n:vec4f)->@builtin(position) vec4f{
 let gl=clipGL(meshClip(i,p));
 let gl2=clipGL(meshClip(i,p-n.xyz));
 let q=gl+normalize(gl-gl2)*.003*gl.w;
 return vec4f(q.xy,.5*(q.z+q.w),q.w);
}
`,Y=[{attribute:"position",location:0,components:3},{attribute:"normal",location:1,components:3}],Z={depth:"@fragment fn fragmentMain(){}",shadow:"depth"},I=i=>{let x=2166136261;for(const w of i)for(const p of new Uint8Array(w.buffer,w.byteOffset,w.byteLength))x=Math.imul(x^p,16777619);return(x>>>0).toString(16).padStart(8,"0")};async function fe({L:i,engine:x,backend:w,renderer:p,scene:v,camera:h,canvas:W,root:b,info:L,refresh:j}){const a=x==="three",C=w==="WebGPU",[r,{OrbitControls:J},{FontLoader:K},{TextGeometry:N}]=await Promise.all([a?i:import(b+"build/three.module.js"),import(b+"examples/jsm/controls/OrbitControls.js"),import(b+"examples/jsm/loaders/FontLoader.js"),import(b+"examples/jsm/geometries/TextGeometry.js")]),Q=await new K().loadAsync(b+"examples/fonts/gentilis_regular.typeface.json"),m=a?h:new r.PerspectiveCamera(40,1,1,2500);m.position.set(0,400,1400);const y=new J(m,W);y.minDistance=200,y.maxDistance=2e3,v.background=new i.Color(4473992);const F=new Set,u=e=>(F.add(e),e),O=[],P=[],M=[],G=[],D=[],V=[],T=[];function A(e){if(D.push([e.attributes.position.count,e.index?.count??null]),V.push(I([e.attributes.position.array,e.attributes.normal.array,...e.index?[e.index.array]:[]])),a)return u(e);const t=new i.BufferGeometry;for(const[s,o]of Object.entries(e.attributes))t.setAttribute(s,new i.BufferAttribute(o.array,o.itemSize));return e.index&&t.setIndex(e.index.array),e.dispose(),u(t)}const $=A(new r.SphereGeometry(32,32,16)),z=a?null:u(C?new i.RawMeshMaterial({id:"r184-toon-backface-outline",version:1,attributes:["position","normal"],side:"back",maxDisplacement:9,vertex:ce,fragment:"@fragment fn fragmentMain()->@location(0) vec4f{return vec4f(0.,0.,0.,1.);}",passes:Z,bindings:{schema:{unused:"f32"},values:{unused:0}}}):X(i,p,"r184-toon-backface-outline",le,S+"out vec4 pixel;void main(){pixel=vec4(0.,0.,0.,1.);}",{attributes:["position","normal"],vertexStreams:Y,maxDisplacement:9}));z&&(z.side="back",z.depthFunc="less-equal");function k(e,t,s,o,l){const n=new i.Mesh(e,t);if(n.position.set(s,o,l),v.add(n),P.push(n),!a){const c=new i.Mesh(e,z);c.position.copy(n.position),M.push(c)}return n}const ee=new r.Color(12698049).r*3;for(let e=0,t=0;e<=1;e+=.2,t++){const s=Uint8Array.from({length:t+2},(l,n)=>256*n/(t+2));G.push(Array.from(s));let o;if(a)o=u(new r.DataTexture(s,s.length,1,r.RedFormat));else{const l=new Uint8ClampedArray(s.length*4);for(let n=0;n<s.length;n++)l.set([s[n],0,0,255],n*4);o=u(new i.Texture(new ImageData(l,s.length,1))),o.semantic="data",o.minFilter=o.magFilter="nearest",o.generateMipmaps=!1}a&&(o.needsUpdate=!0);for(let l=0;l<=1;l+=.2)for(let n=0;n<=1;n+=.2){const c=new r.Color().setHSL(e,.5,n*.5+.1).multiplyScalar(1-l*.2),U=e*400-200,B=l*400-200,H=n*400-200;T.push(c.r,c.g,c.b);let f;const q={lx:0,ly:0,lz:0,red:c.r,green:c.g,blue:c.b,ambient:ee};a?f=new r.MeshToonMaterial({color:c,gradientMap:o}):C?f=new i.RawMeshMaterial({id:"r184-toon-gradient",version:1,attributes:["position","normal","uv"],side:"front",maxDisplacement:0,vertex:se,fragment:re,passes:Z,bindings:{schema:Object.fromEntries(Object.keys(q).map(oe=>[oe,"f32"])),values:q}}):f=X(i,p,"r184-toon-gradient",ie,ae,{attributes:["position","normal","uv"],parameters:{...q,centerX:U,centerY:B,centerZ:H},colorMap:"linear-data",vertexStreams:[...Y,{attribute:"uv",location:2,components:2}]}),a||(f.side="front",f.depthFunc="less-equal",f.map=o,O.push(f.bindings.values)),k($,u(f),U,B,H)}}function _(){const e=new i.MeshBasicMaterial({color:16777215});return a||(e.depthFunc="less-equal"),u(e)}for(const[e,t,s,o]of[["-gradientMap",-350,0,0],["+gradientMap",350,0,0],["-diffuse",0,0,-300],["+diffuse",0,0,300]])k(A(new N(e,{font:Q,size:20,depth:1,curveSegments:1})),_(),t,s,o);const d=k(A(new r.SphereGeometry(4,8,8)),_(),0,0,0);let E;if(a){d.add(new r.PointLight(16777215,2,800,0)),v.add(new r.AmbientLight(12698049,3));const{OutlineEffect:e}=await import(b+"examples/jsm/effects/OutlineEffect.js");p.info.autoReset=!1,E=new e(p)}else for(const e of M)v.add(e);let g=0,R=[];const te=I([new Float32Array(T)]);function ne(){const e=g*25e-5;if(d.position.set(Math.sin(e*7)*300,Math.cos(e*5)*400,Math.cos(e*3)*300),a)p.info.reset(),E.render(v,h);else{h.position.copy(m.position),h.quaternion.copy(m.quaternion),M.at(-1).position.copy(d.position);for(const t of O)t.lx=d.position.x,t.ly=d.position.y,t.lz=d.position.z;p.render(v,h)}R=m.position.toArray()}return L.textContent="216 个色阶球 · 六张真实梯度 · 移动点光 · 背面倒壳描边",y.addEventListener("change",j),{render:ne,advance(e,t){g=t?Date.now():g+1e3/60},pose(e){g=e*1e3/60},seek(e){g=e,j()},resized(){m.aspect=h.aspect,m.updateProjectionMatrix()},report:()=>({toonOutline:{clock:g,eye:R,light:d.position.toArray(),spheres:216,front:P.length,hull:a?P.length:M.length,taps:G,counts:D,shapeHashes:V,paletteHash:te}}),dispose(){y.removeEventListener("change",j),y.dispose();for(const e of F)e.dispose()}}}export{fe as createToonOutline};
