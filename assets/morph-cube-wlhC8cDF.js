import{raw as j}from"./indexed-wireframe-w3arDvnz.js";const X=["base","sphere","twist","eyeX","eyeY","eyeZ"],V=`#version 300 es
precision highp float;
`,Y=V+`
layout(location=0) in vec3 position;layout(location=1) in vec3 t0;layout(location=2) in vec3 t1;
uniform mat4 mvp;
uniform float base,sphere,twist;
out vec3 P;
void main(){
 P=position*base+t0*sphere+t1*twist;
 gl_Position=mvp*vec4(P,1.);
}`,O=(e,s)=>V+`
in vec3 P;
uniform float eyeX,eyeY,eyeZ;
out vec4 pixel;
vec3 srgb(vec3 c){return mix(1.055*pow(max(c,vec3(0.)),vec3(.41666))-.055,12.92*c,lessThanEqual(c,vec3(.0031308)));}
void main(){
 vec3 n=normalize(cross(dFdx(P),dFdy(P)));
 vec3 delta=vec3(eyeX,eyeY,eyeZ)-P;
 float r=length(delta);
 vec3 l=delta/r;
 float nl=clamp(dot(n,l),0.,1.);
 float irr=nl*200./max(r*r,.01);
 float phong=.25*${s}*(16.*pow(nl,30.));
 pixel=vec4(srgb((irr*(vec3(1.,0.,0.)+vec3(phong))+vec3(${e},0.,0.))*.3183098861837907),1.);
}`,T=`
struct V{@builtin(position) clip:vec4f,@location(0) p:vec3f};
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(1) t0:vec3f,@location(2) t1:vec4f)->V{
 let w=meshParams.sphere;let t=meshParams.twist;
 let displaced=p*meshParams.base+t0*w+t1.xyz*t;
 return V(meshClip(slot,displaced),displaced);
}`,I=(e,s)=>`
@fragment fn fragmentMain(i:V)->@location(0) vec4f{
 let n=normalize(cross(dpdy(i.p),dpdx(i.p)));
 let delta=vec3f(meshParams.eyeX,meshParams.eyeY,meshParams.eyeZ)-i.p;
 let r=length(delta);
 let l=delta/r;
 let nl=clamp(dot(n,l),0.,1.);
 let irr=nl*200./max(r*r,.01);
 let phong=.25*${s}*(16.*pow(nl,30.));
 return vec4f((irr*(vec3f(1.,0.,0.)+vec3f(phong))+vec3f(${e},0.,0.))*.3183098861837907,1.);
}`;function N(e,s){const i=s.array,b=new Float32Array(i.length),d=new Float32Array(i.length),u=new e.Vector3(1,0,0),P=new e.Vector3;for(let a=0;a<i.length;a+=3){const n=i[a],r=i[a+1],t=i[a+2];b.set([n*Math.sqrt(1-r*r/2-t*t/2+r*r*t*t/3),r*Math.sqrt(1-t*t/2-n*n/2+t*t*n*n/3),t*Math.sqrt(1-n*n/2-r*r/2+n*n*r*r/3)],a),P.set(n*2,r,t).applyAxisAngle(u,Math.PI*n/2).toArray(d,a)}return[b,d]}function $(e){let s=2166136261;for(const i of new Uint8Array(e.buffer,e.byteOffset,e.byteLength))s=Math.imul(s^i,16777619);return(s>>>0).toString(16).padStart(8,"0")}async function k({L:e,engine:s,backend:i,renderer:b,scene:d,camera:u,canvas:P,root:a,host:n,info:r,refresh:t}){const w=s==="three",q=i==="WebGPU",l=w?e:await import(a+"build/three.module.js"),{OrbitControls:z}=await import(a+"examples/jsm/controls/OrbitControls.js"),c=w?u:new l.PerspectiveCamera(45,1,1,20);c.position.z=10;const x=new z(c,P);x.enableZoom=!1;const h=new l.BoxGeometry(2,2,2,32,32,32),A=h.attributes.position,[M,C]=N(l,A),E=[A.array,M,C,h.index.array].map($),F={base:1,sphere:0,twist:0,eyeX:0,eyeY:0,eyeZ:10};d.background=new e.Color(9419988);let y,f;if(w)d.add(u),u.add(new l.PointLight(16777215,200)),d.add(new l.AmbientLight(9419988,1.5)),h.morphAttributes.position=[new l.BufferAttribute(M,3),new l.BufferAttribute(C,3)],y=h,f=new l.MeshPhongMaterial({color:16711680,flatShading:!0});else{y=new e.BufferGeometry().setAttribute("position",new e.BufferAttribute(A.array,3)).setAttribute("color",new e.BufferAttribute(M,3)).setAttribute("normal",new e.BufferAttribute(C,3)).setIndex(new e.BufferAttribute(h.index.array,1));const o=1.5*new l.Color(9419988).r,g=new l.Color(1118481).r,v=g+(1-g)*2**(-5.55473-6.98316),m=["position","color","normal"];f=q?new e.RawMeshMaterial({id:"r184-morph-cube-wgsl",version:1,attributes:m,maxDisplacement:6,side:"front",bindings:{schema:Object.fromEntries(X.map(B=>[B,"f32"])),values:F},vertex:T,fragment:I(o,v),passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}}):j(e,b,"r184-morph-cube-glsl",Y,O(o,v),{attributes:m,parameters:F,maxDisplacement:6,vertexStreams:m.map((B,Z)=>({attribute:B,location:Z,components:3}))}),f.side="front",f.depthFunc="less-equal",h.dispose()}const S=new e.Mesh(y,f);d.add(S);const p=[0,0];for(const[o,g]of["Spherify","Twist"].entries()){const v=document.createElement("label"),m=document.createElement("input");v.dataset.morph=g,v.append(document.createTextNode(g),m),Object.assign(m,{type:"number",min:"0",max:"1",step:".01",value:"0"}),m.addEventListener("change",()=>{p[o]=Math.round(100*Math.min(1,Math.max(0,Number.isFinite(m.valueAsNumber)?m.valueAsNumber:p[o])))/100,m.value=String(p[o]),t()}),n.append(v)}return x.addEventListener("change",t),r.textContent="细分立方体 · 球形与扭曲两个顶点目标，可叠加 · 拖动旋转",{advance(){},pose(){},seek(){t()},resized(){c.aspect=u.aspect,c.updateProjectionMatrix()},render(){if(w)S.morphTargetInfluences[0]=p[0],S.morphTargetInfluences[1]=p[1];else{u.position.copy(c.position),u.quaternion.copy(c.quaternion);const o=f.bindings.values;o.base=1-(p[0]+p[1]),o.sphere=p[0],o.twist=p[1],o.eyeX=c.position.x,o.eyeY=c.position.y,o.eyeZ=c.position.z}b.render(d,u)},report:()=>({weights:p.slice(),eye:c.position.toArray(),vertices:A.count,indexCount:y.index.count,geometryHashes:E}),dispose(){x.removeEventListener("change",t),x.dispose(),y.dispose(),f.dispose()}}}export{k as createMorphCube};
