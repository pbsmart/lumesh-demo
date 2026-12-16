import{raw as w}from"./indexed-wireframe-w3arDvnz.js";const U="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",b=`#version 300 es
precision highp float;
`,M=b+`layout(location=0) in vec3 position;layout(location=2) in vec4 uv;out vec2 vUv;
void main(){vUv=uv.xy;gl_Position=vec4(position.xy,-1.,1.);}`,S=`
highp float rand(const in vec2 uv){
 const highp float a=12.9898,b=78.233,c=43758.5453;
 highp float dt=dot(uv.xy,vec2(a,b)),sn=mod(dt,3.141592653589793);
 return fract(sin(sn)*c);
}`,V=`
struct V{@builtin(position) clip:vec4f,@location(0) uv:vec2f};
@vertex fn vertexMain(@location(0) p:vec3f,@location(3) uv:vec4f)->V{
 return V(vec4f(p.xy,0.,1.),uv.xy);
}`,A=`
fn rand(uv:vec2f)->f32{
 let dt=dot(uv,vec2f(12.9898,78.233));
 let pi=3.141592653589793;
 let sn=dt-pi*floor(dt/pi);
 return fract(sin(sn)*43758.5453);
}
fn fromDisplay(c:vec3f)->vec3f{
 return select(pow((c+.055)/1.055,vec3f(2.4)),c/12.92,c<=vec3f(.04045));
}`;function p(t,i){const s=i?"vec2f":"vec2",n=i?"vec3f":"vec3";if(t===1)return`${n}(rand(vUv))`;const a=v=>`rand(vUv+${s}(${v}))`,o=["rand(vUv)",a(".4,.6"),a(".6,.4")];return t===2?`mix(mix(${n}(1.),${n}(0.,0.,1.),${o[0]}),${n}(0.),${o[1]})`:`${n}(${o.join(",")})`}function D({L:t,engine:i,backend:s,renderer:n,scene:a,host:o,info:v,refresh:y}){const m=i==="three",$=s==="WebGPU",g=m?new t.PlaneGeometry(2,2):new t.BufferGeometry().setAttribute("position",new t.Float32BufferAttribute([-1,1,0,1,1,0,-1,-1,0,1,-1,0],3)).setAttribute("uv",new t.Float32BufferAttribute([0,1,1,1,0,0,1,0],2)).setIndex([0,2,1,2,3,1]),h="noiseRandom",u=[1,2,3].map(e=>m?new t.ShaderMaterial({vertexShader:U,fragmentShader:`#include <common>
varying vec2 vUv;void main(){gl_FragColor=vec4(${p(e,!1)},1.);}`}):$?new t.RawMeshMaterial({id:"r184-procedural-noise-"+e,version:1,attributes:["position","uv"],maxDisplacement:0,side:"double",vertex:V,fragment:A+`@fragment fn fragmentMain(v:V)->@location(0) vec4f{
     let vUv=v.uv;return vec4f(fromDisplay(${p(e,!0)}),1.);
   }`,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"},bindings:{schema:{unused:"f32"},values:{unused:0}}}):w(t,n,"r184-procedural-noise-"+e,M,b+S+`
   in vec2 vUv;out vec4 pixel;void main(){pixel=vec4(${p(e,!1)},1.);}
  `,{attributes:["position","uv"]})),l=new t.Mesh(g,u[2]);l.frustumCulled=!1,a.add(l);let f=3;const x=document.createElement("span");x.textContent="procedure";const d=[1,2,3].map(e=>{const r=document.createElement("button");return r.type="button",r.textContent=h+e+"D",r.setAttribute("aria-pressed",String(e===f)),r.onclick=()=>{f=e,l.material=u[e-1];for(let c=0;c<d.length;c++)d[c].setAttribute("aria-pressed",String(c+1===e));y()},r});return o.append(x,...d),v.textContent="原版全屏程序化着色 · 灰度、双色、RGB 三种随机通道",{pose(){},advance(){},report:()=>({procedure:h+f+"D"}),dispose(){g.dispose(),u.forEach(e=>e.dispose())}}}export{D as createProceduralNoise};
