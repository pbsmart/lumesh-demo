import{raw as k}from"./indexed-wireframe-w3arDvnz.js";const p=5e5;function x(e,d){let i=e+d>>>0;return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>8)/16777216}const w=e=>e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4,y=`#version 300 es
precision highp float;
`,A=y+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
uniform mat4 modelView, projectionGL;
uniform float height;
out vec3 rgb; out float depth;
void main(){
  vec4 view=modelView*vec4(position,1.);
  gl_Position=projectionGL*view;
  depth=-view.z;rgb=color;
  gl_PointSize=15.*((height*.5)/depth);
}`,B=y+`
in vec3 rgb;in float depth;out vec4 pixel;
void main(){
  vec3 c=mix(1.055*pow(rgb,vec3(.41666))-.055,12.92*rgb,lessThanEqual(rgb,vec3(.0031308)));
  pixel=vec4(mix(c,vec3(5./255.),smoothstep(2000.,3500.,depth)),1.);
}`,F=`
struct V{@builtin(position) clip:vec4f,@location(0) rgb:vec3f,@location(1) depth:f32};
const corners=array<vec2f,6>(vec2f(-1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,1.));
fn cloudSample(k:u32)->f32{
 var x=k+u32(meshParams.seed);
 x=(x^(x>>16u))*0x7feb352du;
 x=(x^(x>>15u))*0x846ca68bu;
 return f32((x^(x>>16u))>>8u)/16777216.;
}
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@builtin(vertex_index) vi:u32)->V{
 let k=(vi/6u)*3u;
 let a=vec3f(cloudSample(k),cloudSample(k+1u),cloudSample(k+2u));
 let center=meshClip(slot,a*1000.-500.);
 if(center.w<=0.||center.z<0.||center.z>center.w||any(abs(center.xy)>vec2f(center.w))){
   return V(vec4f(2.,2.,2.,1.),a,0.);
 }
 let size=max(1.,15.*((meshParams.height*.5)/center.w));
 let offset=corners[vi%6u]*size*center.w/vec2f(meshParams.width,meshParams.height);
 return V(vec4f(center.xy+offset,center.zw),a,center.w);
}`,G=`
@fragment fn fragmentMain(v:V)->@location(0) vec4f{
 let x=mix(v.rgb,vec3f(5./255.),smoothstep(2000.,3500.,v.depth));
 return vec4f(select(pow((x+.055)/1.055,vec3f(2.4)),x/12.92,x<=vec3f(.04045)),1.);
}`;function _(e){return e?184:1+Math.floor(Math.random()*16e6)}function D({L:e,engine:d,backend:i,renderer:z,scene:h,camera:P,canvas:b,info:V,seeded:C}){const s=d==="three",l=!s&&i==="WebGPU",a=_(C),c=new e.BufferGeometry;let n;if(l)c.setDrawRange(0,6*p),n=new e.RawMeshMaterial({id:"r184-color-cloud-quads",version:1,attributes:[],vertexID:!0,maxDisplacement:0,side:"double",bindings:{schema:{height:"f32",width:"f32",seed:"f32"},values:{height:1,width:1,seed:a}},vertex:F,fragment:G,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}});else{const t=new Float32Array(3*p),r=new Float32Array(3*p),f=new e.Color;for(let o=0;o<t.length;o+=3){const v=x(o,a),m=x(o+1,a),g=x(o+2,a);t[o]=v*1e3-500,t[o+1]=m*1e3-500,t[o+2]=g*1e3-500,s?(f.setRGB(v,m,g,e.SRGBColorSpace),r.set([f.r,f.g,f.b],o)):(r[o]=w(v),r[o+1]=w(m),r[o+2]=w(g))}c.setAttribute("position",new e.BufferAttribute(t,3)).setAttribute("color",new e.BufferAttribute(r,3)),c.computeBoundingSphere(),s?(n=new e.PointsMaterial({size:15,vertexColors:!0}),h.fog=new e.Fog(328965,2e3,3500)):n=k(e,z,"r184-color-cloud-points",A,B,{attributes:["position","color"],primitiveMode:"points",parameters:{height:1},vertexStreams:[{attribute:"position",location:0,components:3},{attribute:"color",location:1,components:3}]})}s||(n.depthFunc="less-equal");const u=s?new e.Points(c,n):new e.Mesh(c,n);h.add(u),h.background=new e.Color(328965),P.position.z=2750,V.textContent="500,000 个彩色点 · 透视点径 · 距离雾"+(l?" · 程序化方形精灵":" · 原生点");let S=0;function M(t){S=t,u.rotation.set(t*.25,t*.5,0)}return{pose:t=>M(t/60),advance(t,r){M(r?Date.now()/1e3:S+1/60)},resized(){s||(n.bindings.values.height=b.height,l&&(n.bindings.values.width=b.width))},report:()=>({points:p,lane:l?"procedural quads":"POINTS",seed:a,rotation:[u.rotation.x,u.rotation.y]}),dispose(){n.dispose(),c.dispose()}}}export{D as createCloudPoints,x as sampleCloud};
