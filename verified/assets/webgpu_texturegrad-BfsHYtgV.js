import{S as v}from"./SceneDraws-BkFdy3fW.js";import{S as w,R as b,e as y,C as m,M as f,B as M,a as h}from"./NodeFrame-8Y1OJTOB.js";import{T as S}from"./Texture-CJaQm7iS.js";import{W as G}from"./WebGPURenderer-DDGSPhuO.js";import{WebGLRenderer as L}from"./Lumesh.WebGL-BBtt0PNW.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";import"./RenderTarget-3D02oGfi.js";async function k(){const e=new Image;e.src=new URL("../../reference/examples/textures/uv_grid_opengl.jpg",document.baseURI).href,await e.decode();const a=new OffscreenCanvas(e.naturalWidth,e.naturalHeight),n=a.getContext("2d");n.translate(0,a.height),n.scale(1,-1),n.drawImage(e,0,0);const s=n.getImageData(0,0,a.width,a.height),r=new S(s);return r.semantic="data",r}function C(){return new M().setAttribute("position",new h(new Float32Array([-.5,.5,0,.5,.5,0,-.5,-.5,0,.5,-.5,0]),3)).setAttribute("uv",new h(new Float32Array([0,1,1,1,0,0,1,0]),2)).setIndex([0,2,1,2,3,1])}const P=`
fn shade(i:FragmentInput,p:Params)->vec4f {
 let u=i.uv0;let k=(.0625-cos(u.x*20.+p.phase))*.0625;
 let b=k*k;let o=b*.5;let grad=select(vec2f(b),vec2f(0.),u.y>.5);
 let c=textureSampleGrad(t0,s0,u+vec2f(o,o),grad,grad)*.25
      +textureSampleGrad(t0,s0,u+vec2f(o,-o),grad,grad)*.25
      +textureSampleGrad(t0,s0,u+vec2f(-o,o),grad,grad)*.25
      +textureSampleGrad(t0,s0,u+vec2f(-o,-o),grad,grad)*.25;
 return select(c,vec4f(1.),u.y>.497&&u.y<.503);
}`,R=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=2) in vec4 uv;
uniform mat4 mvp;
out vec2 vUV;
void main(){vUV=uv.xy;gl_Position=mvp*vec4(position,1.);}
`,W=`#version 300 es
precision highp float;
uniform sampler2D colorMap;
uniform float phase;
in vec2 vUV;
out vec4 o;
vec3 srgb(vec3 x){return mix(1.055*pow(x,vec3(1./2.4))-.055,x*12.92,lessThanEqual(x,vec3(.0031308)));}
void main(){
 vec2 u=vUV;
 float k=(.0625-cos(u.x*20.+phase))*.0625;
 float b=k*k;
 vec2 g=u.y>.5?vec2(0.):vec2(b);
 float s=b*.5;
 vec4 c=textureGrad(colorMap,u+vec2(s,s),g,g)*.25
       +textureGrad(colorMap,u+vec2(s,-s),g,g)*.25
       +textureGrad(colorMap,u+vec2(-s,s),g,g)*.25
       +textureGrad(colorMap,u+vec2(-s,-s),g,g)*.25;
 if(u.y>.497&&u.y<.503)c=vec4(1.);
 o=vec4(srgb(c.rgb),c.a);
}
`;async function A(){const e=await k(),a=C(),n=document.createElement("canvas"),s=document.createElement("canvas");n.dataset.backend="webgpu",s.dataset.backend="webgl2",s.className="gl",document.body.append(n,s);const r=new G({canvas:n,antialias:"none",postProcessing:{toneMapping:"none"}}),i=new L({canvas:s,canvasAntialias:"none",blendColorSpace:"display"});await Promise.all([r.init(),i.init()]);const l=new w({map:e,inputs:["uv0"],fragmentShader:P,bindings:{schema:{phase:"f32"},values:{phase:0}}}),c=new b({id:"r184-texture-gradient-webgl2",version:1,attributes:["position","uv"],maxDisplacement:0,vertex:"// WebGL2 explicit",fragment:"// WebGL2 explicit",passes:{depth:"// WebGL2 explicit",shadow:"depth"},bindings:{schema:{phase:"f32"},values:{phase:0}}});c.map=e,i.setMeshGLSL(c,{vertex:R,fragment:W,depth:`#version 300 es
void main(){}`,outputColorSpace:"display",colorMap:"linear-data"});const o=new y(-1,1,1,-1,.1,2e3);o.position.z=2;const u=new v,d=new v;u.background=new m(3223857),d.background=new m(2171169),u.add(new f(a,l)),d.add(new f(a,c));const p=()=>{const t=innerWidth*.5;r.setDrawingBufferSize(t,innerHeight,devicePixelRatio),i.setDrawingBufferSize(t,innerHeight,devicePixelRatio),o.left=-t/innerHeight,o.right=t/innerHeight,o.updateProjectionMatrix()};p(),addEventListener("resize",p);const x=t=>{l.bindings.values.phase=t,c.bindings.values.phase=t,r.render(u,o),i.render(d,o)};{let t=null;r.setAnimationLoop(g=>{t===null&&(t=g),x((g-t)*.001)})}addEventListener("pagehide",()=>{removeEventListener("resize",p),a.dispose(),l.dispose(),c.dispose(),e.dispose(),r.dispose(),i.dispose()},{once:!0})}A().catch(e=>{document.querySelector("#info").textContent=String(e),console.error(e)});
