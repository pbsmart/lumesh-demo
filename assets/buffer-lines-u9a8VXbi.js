import{raw as S}from"./indexed-wireframe-w3arDvnz.js";function $(o,y,r){const g=[],f=[],m=[],v=[];if(y){let t=function(s){g.push(s.x,s.y,s.z),f.push(r()*.5+.5,r()*.5+.5,1)},l=function(s,p,i){if(i===0){const h=g.length/3;t(p),m.push(h-1,h);return}const c=p.clone().sub(s).multiplyScalar(1/3),a=Math.atan2(p.y-s.y,p.x-s.x)+Math.PI/3,M=s.clone().add(c),e=M.clone(),w=M.clone().add(c);e.x+=Math.cos(a)*c.length(),e.y+=Math.sin(a)*c.length(),l(s,M,i-1),l(M,e,i-1),l(e,w,i-1),l(w,p,i-1)},u=function(s,p){const i=s.map(([c,a])=>new o.Vector3(c,a,0));for(let c=0;c<4;c++){t(i[0]);for(let a=1;a<i.length;a++)l(i[a-1],i[a],c);p&&l(i.at(-1),i[0],c);for(const a of i)a.x+=600}};u([[0,0],[500,0]],!1),u([[0,600],[250,1e3],[500,600]],!0),u([[0,1200],[500,1200],[500,1700],[0,1700]],!0),u([[250,2200],[500,2200],[250,2200],[250,2450],[250,2200],[0,2200],[250,2200],[250,1950],[250,2200]],!1)}else{for(let t=0;t<3e4;t++){const l=r()*800-400;g.push(l),f.push(l/800+.5)}for(let t=0;t<3e4;t++)v.push(r()*800-400)}return{positions:g,colors:f,indices:m,targets:v}}function j(o,y,r,g){const f=r?["position","color"]:["position","color","normal"],m=r?"line-list":"line-strip",v="r184-buffer-"+m;if(g)return new o.RawMeshMaterial({id:v,version:1,attributes:f,maxDisplacement:r?0:1400,primitiveTopology:m,bindings:{schema:{weight:"f32"},values:{weight:0}},vertex:`
struct V { @builtin(position) clip:vec4f, @location(0) rgb:vec3f }
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(1) color:vec3f${r?"":",@location(2) otherPos:vec4f"})->V{
  let position=${r?"p":"p*(1.-meshParams.weight)+otherPos.xyz*meshParams.weight"};
  return V(meshClip(slot,position),color);
}`,fragment:"@fragment fn fragmentMain(v:V)->@location(0) vec4f{return vec4f(v.rgb,1.);}",passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}});const t=`#version 300 es
precision highp float;
`;return S(o,y,v,t+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
${r?"":"layout(location=2) in vec3 target;uniform float weight;"}
uniform mat4 modelView,projectionGL;
out vec3 rgb;
void main(){
  vec3 p=${r?"position":"position*(1.-weight)+target*weight"};
  rgb=color;gl_Position=projectionGL*(modelView*vec4(p,1.));
}`,t+`
in vec3 rgb;out vec4 pixel;
void main(){
  pixel=vec4(mix(1.055*pow(rgb,vec3(.41666))-.055,12.92*rgb,lessThanEqual(rgb,vec3(.0031308))),1.);
}`,{attributes:f,primitiveMode:m,parameters:{weight:0},maxDisplacement:r?0:1400,vertexStreams:f.map((l,u)=>({attribute:l,location:u,components:3}))})}function D({L:o,engine:y,backend:r,renderer:g,scene:f,camera:m,info:v,indexed:t,seeded:l}){const u=y==="three";let s=184;const p=l?()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296:Math.random,{positions:i,colors:c,indices:a,targets:M}=$(o,t,p),e=new o.BufferGeometry;e.setAttribute("position",new o.Float32BufferAttribute(i,3)),e.setAttribute("color",new o.Float32BufferAttribute(c,3));const w=new o.Float32BufferAttribute(M,3);t?e.setIndex(a):u?(w.name="target1",e.morphAttributes.position=[w]):e.setAttribute("normal",w),e.computeBoundingSphere();const h=u?new o.LineBasicMaterial({vertexColors:!0}):j(o,g,t,r==="WebGPU");u||(h.depthFunc="less-equal");const P=u?t?new o.LineSegments(e,h):new o.Line(e,h):new o.Mesh(e,h),b=t?new o.Group:P;t&&(P.position.set(-1200,-1200,0),b.add(P)),f.add(b),f.background=new o.Color(0),m.position.z=t?9e3:2750,v.textContent=t?"Koch 雪花 · 4 组 × 4 级 · 索引线段":"10,000 点形变折线 · 单一目标";const C=n=>new Uint8Array(n.buffer,n.byteOffset,n.byteLength).reduce((B,F)=>Math.imul(B^F,16777619)>>>0,2166136261),G=[e.attributes.position,e.attributes.color,t?e.index:w].map(n=>({count:n.count,hash:C(n.array)}));let x=0,A=null,V=0;function z(n){x=n,t?b.rotation.z=n*.5:(b.rotation.set(n*.25,n*.5,0),V=Math.abs(Math.sin(.5*n)),u?P.morphTargetInfluences[0]=V:h.bindings.values.weight=V)}return{playingChanged(){A=null},pose(n){A=null,z(n/60)},advance(n,B){z(B&&t?Date.now()/1e3:x+(B&&A!==null?(n-A)/1e3:1/60)),A=B?n:null},report:()=>({inputs:G,segments:t?a.length/2:i.length/3-1,rotation:[b.rotation.x,b.rotation.y,b.rotation.z],weight:V}),dispose(){e.dispose(),h.dispose()}}}export{D as createBufferLines};
