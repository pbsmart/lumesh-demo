import{h as q,b as R,s as T,r as G,g as B}from"./terrain-inputs-DN8TaiOR.js";const C=Math.PI/180,L=[100,800,-800],K=[-100,810,-800],U=15716789,I=.0025;function z(n,u,t){const d=new n.Vector3,f=new n.Vector3,w=new Set,i=new Map,D=new Set(["KeyW","KeyS","KeyA","KeyD","KeyR","KeyF","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);let S=0,l=0,g=0,x=0,h=null;const k=e=>{t.focus(),t.setPointerCapture(e.pointerId),i.set(e.pointerId,{button:e.button,touch:e.pointerType==="touch"}),h=[e.pageX,e.pageY],g=x=0},M=e=>{h&&i.has(e.pointerId)&&(g=e.pageX-h[0],x=e.pageY-h[1])},s=e=>{t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),i.delete(e.pointerId),i.size||(h=null),g=x=0},P=e=>{D.has(e.code)&&w.add(e.code)},y=e=>w.delete(e.code),p=()=>{w.clear();for(const e of i.keys())t.hasPointerCapture(e)&&t.releasePointerCapture(e);i.clear(),h=null,g=x=0},b=e=>e.preventDefault();window.addEventListener("keydown",P),window.addEventListener("keyup",y),window.addEventListener("blur",p),t.addEventListener("pointerdown",k),t.addEventListener("pointermove",M),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("contextmenu",b),t.style.touchAction="none";const r=(...e)=>e.some(a=>w.has(a));function c(e,a,o){d.set(e,a,o).applyQuaternion(u.quaternion),u.position.add(d)}return{reset(){p(),u.position.set(...L),u.lookAt(...K),d.set(0,0,-1).applyQuaternion(u.quaternion),S=Math.atan2(d.x,d.z)/C,l=90-Math.acos(Math.max(-1,Math.min(1,d.y/d.length())))/C},update(e){const a=150*e,o=[...i.values()],v=o.filter(E=>E.touch).length;(r("KeyW","ArrowUp")||v===1||o.some(E=>!E.touch&&E.button===0))&&c(0,0,-a),(r("KeyS","ArrowDown")||v>=2||o.some(E=>!E.touch&&E.button===2))&&c(0,0,a),r("KeyA","ArrowLeft")&&c(-a,0,0),r("KeyD","ArrowRight")&&c(a,0,0),r("KeyR")&&c(0,a,0),r("KeyF")&&c(0,-a,0),h&&(S-=g*.1*e,l-=x*.1*e),l=Math.max(-85,Math.min(85,l));const A=(90-l)*C,m=S*C,F=Math.sin(A);f.set(F*Math.sin(m),Math.cos(A),F*Math.cos(m)).add(u.position),u.lookAt(f)},dispose(){p(),window.removeEventListener("keydown",P),window.removeEventListener("keyup",y),window.removeEventListener("blur",p),t.removeEventListener("pointerdown",k),t.removeEventListener("pointermove",M),t.removeEventListener("pointerup",s),t.removeEventListener("pointercancel",s),t.removeEventListener("contextmenu",b),t.style.touchAction=""}}}function W(n,u,t,d){if(d)return new n.ShaderMaterial({map:t,inputs:["uv0","fragmentPosition"],bindings:{schema:{density:"f32"},values:{density:I}},fragmentShader:`
fn encode(c:vec3f)->vec3f { return select(1.055*pow(c,vec3f(.41666))-.055,c*12.92,c<=vec3f(.0031308)); }
fn decode(c:vec3f)->vec3f { return select(pow((c+.055)/1.055,vec3f(2.4)),c/12.92,c<=vec3f(.04045)); }
fn shade(input:FragmentInput,p:Params)->vec4f {
  let color=encode(textureSample(t0,s0,input.uv0).rgb);
  let viewDepth=1./input.position.w;
  let fog=1.-exp(-p.density*p.density*viewDepth*viewDepth);
  let display=mix(color,vec3f(239.,209.,181.)/255.,fog);
  return vec4f(decode(display),1.);
}`});const f=new n.RawMeshMaterial({id:"r184-terrain-fogexp2",version:1,attributes:["position","uv"],maxDisplacement:0,vertex:"// GLSL-only",fragment:"// GLSL-only",passes:{depth:"// GLSL-only",shadow:"depth"},bindings:{schema:{density:"f32"},values:{density:I}}});return f.map=t,u.setMeshGLSL(f,{colorMap:!0,vertex:`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=2) in vec4 uv;
uniform mat4 mvp;
out vec2 vUv;
out float vDepth;
void main(){
  gl_Position=mvp*vec4(position,1.);
  vUv=uv.xy;
  vDepth=gl_Position.w; // perspective view-space depth, not radial distance
}`,fragment:`#version 300 es
precision highp float;
uniform sampler2D colorMap;
uniform float density;
in vec2 vUv;
in float vDepth;
out vec4 value;
vec3 encode(vec3 c){return mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,lessThanEqual(c,vec3(.0031308)));}
vec3 decode(vec3 c){return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,lessThanEqual(c,vec3(.04045)));}
void main(){
  vec3 color=encode(texture(colorMap,vUv).rgb);
  float fog=1.-exp(-density*density*vDepth*vDepth);
  vec3 display=mix(color,vec3(239.,209.,181.)/255.,fog);
  value=vec4(decode(display),1.); // preserve original post-sRGB fog blend
}`,depth:`#version 300 es
precision highp float;void main(){}`}),f}async function X({L:n,engine:u,backend:t,root:d,renderer:f,scene:w,camera:i,canvas:D,info:S}){const l=u==="three",g=!l&&t==="WebGPU";S.textContent="terrain + fog · 左键前进 / 右键后退 / WASD · R/F 升降",w.background=new n.Color(U),l&&(w.fog=new n.FogExp2(U,I));const x=l?(await import(d+"examples/jsm/math/ImprovedNoise.js")).ImprovedNoise:void 0;let h=Math.PI/4;const k=()=>{const o=Math.sin(h++)*1e4;return o-Math.floor(o)},M=q(k,x),{sheet:s,c:P}=R(M,k,n);let y,p,b;if(l){y=new n.PlaneGeometry(T,T,G-1,G-1).rotateX(-Math.PI/2);for(let o=0;o<M.length;o++)y.attributes.position.array[3*o+1]=M[o]*10;p=new n.CanvasTexture(P),p.colorSpace=n.SRGBColorSpace,b=new n.MeshBasicMaterial({map:p})}else{const o=B(M);y=new n.BufferGeometry().setAttribute("position",new n.Float32BufferAttribute(o.positions,3)).setAttribute("uv",new n.Float32BufferAttribute(o.uv,2)).setIndex(o.indices);const v=s.width*4,A=new Uint8Array(s.data.length);for(let m=0;m<s.height;m++)A.set(s.data.subarray(m*v,(m+1)*v),(s.height-1-m)*v);p=new n.Texture({data:A,width:s.width,height:s.height}),p.semantic="color",p.alphaWeightedMipmaps=!1,b=W(n,f,p,g)}w.add(new n.Mesh(y,b)),D.tabIndex=0;let r,c=null;if(l){const{FirstPersonControls:o}=await import(d+"examples/jsm/controls/FirstPersonControls.js");i.position.set(...L),i.lookAt(...K),r=new o(i,D),r.movementSpeed=150,r.lookSpeed=.1}else r=z(n,i,D);function e(){c=null,l?(i.position.set(...L),r.lookAt(...K)):r.reset()}const a=()=>{c=null};return document.addEventListener("visibilitychange",a),e(),{advance(o,v){const A=v?c===null?0:Math.max(0,(o-c)/1e3):.016666666666666666;c=v?o:null,r.update(A)},pose:e,playingChanged:a,report:()=>({terrainTriangles:130050,textureSize:[s.width,s.height],fogDensity:I,camera:i.position.toArray(),orientation:[i.quaternion.x,i.quaternion.y,i.quaternion.z,i.quaternion.w]}),dispose(){document.removeEventListener("visibilitychange",a),r.dispose(),y.dispose(),p.dispose(),b.dispose()}}}export{X as createTerrainFlight};
