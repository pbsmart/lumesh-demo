import{raw as K}from"./indexed-wireframe-w3arDvnz.js";const A=Array.from({length:9},(e,s)=>"r"+s),U=`#version 300 es
precision highp float;
`,Q=e=>U+`
layout(location=0) in vec3 position;
${e?"layout(location=1) in vec3 normal; layout(location=2) in vec3 color; out vec3 N,C;":""}
${e?"uniform mat4 mvp;uniform float "+A.join(",")+";":"uniform mat4 modelView,projectionGL;"}
out vec3 P;
void main(){
 ${e?`mat3 r=mat3(${A.join(",")});
 P=r*position-vec3(0.,0.,2750.);N=r*normal;C=color;gl_Position=mvp*vec4(position,1.);`:"vec4 p=modelView*vec4(position,1.); P=p.xyz;gl_Position=projectionGL*p;"}
}`,L=e=>`
struct V { @builtin(position) clip:vec4f,@location(0) P:vec3f${e?",@location(1) N:vec3f,@location(2) C:vec3f":""} };
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f${e?",@location(1) C:vec3f,@location(2) n:vec4f":""}) -> V {
 let m=meshObjects[slot].model;
 return V(meshClip(slot,p),(m*vec4f(p,1.)).xyz-vec3f(0.,0.,2750.)${e?",(m*vec4f(n.xyz,0.)).xyz,C":""});
}`,ee=(e,s,d)=>U+`
in vec3 P;${e?"in vec3 N,C;":""}
out vec4 pixel;
vec3 srgb(vec3 c){return mix(1.055*pow(max(c,vec3(0.)),vec3(.41666))-.055,12.92*c,lessThanEqual(c,vec3(.0031308)));}
vec3 direct(vec3 l,float power,vec3 n,vec3 v,vec3 diffuse){
 float irr=clamp(dot(n,l),0.,1.)*power;
 float nh=clamp(dot(n,normalize(l+v)),0.,1.);
 return irr*(diffuse*.3183098861837907+.25*(.3183098861837907*126.*pow(nh,250.)));
}
void main(){
 vec3 c=vec3(1.);
 ${e?`vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(-P);
 vec3 diffuse=C*${s};
 c=srgb(${d}*(diffuse*.3183098861837907)+direct(normalize(vec3(1.)),1.5,n,v,diffuse)+direct(vec3(0.,-1.,0.),4.5,n,v,diffuse));`:""}
 pixel=vec4(mix(c,vec3(5./255.),smoothstep(2000.,3500.,-P.z)),1.);
}`,te=(e,s,d)=>`
fn srgb(c:vec3f)->vec3f{return select(1.055*pow(max(c,vec3f(0.)),vec3f(.41666))-.055,12.92*c,c<=vec3f(.0031308));}
fn linear(c:vec3f)->vec3f{return select(pow((c+.055)/1.055,vec3f(2.4)),c/12.92,c<=vec3f(.04045));}
fn direct(l:vec3f,power:f32,n:vec3f,v:vec3f,diffuse:vec3f)->vec3f{
 let irr=clamp(dot(n,l),0.,1.)*power;
 let nh=clamp(dot(n,normalize(l+v)),0.,1.);
 return irr*(diffuse*.3183098861837907+.25*(.3183098861837907*126.*pow(nh,250.)));
}
@fragment fn fragmentMain(i:V,@builtin(front_facing) front:bool)->@location(0) vec4f {
 var c=vec3f(1.);
 ${e?`let n=normalize(i.N)*select(-1.,1.,front);let v=normalize(-i.P);
 let diffuse=i.C*${s};
 c=srgb(${d}*(diffuse*.3183098861837907)+direct(normalize(vec3f(1.)),1.5,n,v,diffuse)+direct(vec3f(0.,-1.,0.),4.5,n,v,diffuse));`:""}
 return vec4f(linear(clamp(mix(c,vec3f(5./255.),smoothstep(2000.,3500.,-i.P.z)),vec3f(0.),vec3f(1.))),1.);
}`;function oe(){let e=1558290820;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}async function ie({L:e,engine:s,backend:d,renderer:_,scene:l,camera:P,root:X,info:Y,seeded:H,refresh:Z}){const w=s==="three",N=d==="WebGPU",i=w?e:await import(X+"build/three.module.js"),f=H?oe():Math.random,g=new Float32Array(45e3),k=new Float32Array(45e3),D=new Float32Array(45e3),M=new i.Vector3,z=new i.Vector3,V=new i.Vector3,J=new i.Vector3,E=new i.Vector3;for(let t=0;t<g.length;t+=9){const n=f()*800-400,a=f()*800-400,r=f()*800-400;for(const o of[M,z,V])o.set(n+f()*120-60,a+f()*120-60,r+f()*120-60);E.subVectors(V,z).cross(J.subVectors(M,z)).normalize();for(const[o,c]of[M,z,V].entries())c.toArray(g,t+o*3),E.toArray(k,t+o*3),D.set([n/800+.5,a/800+.5,r/800+.5],t+o*3)}const x=new e.BufferGeometry,v=new e.BufferGeometry,h=(t,n,a,r)=>t.setAttribute(a,new n.BufferAttribute(r,3));h(x,e,"position",g),h(x,e,"normal",k),h(x,e,"color",D),h(v,e,"position",new Float32Array(12));const R=new i.Color(11184810).r,S=new i.Color(4473924).r*3;function $(t){if(w)return t?new e.MeshPhongMaterial({color:11184810,specular:16777215,shininess:250,side:e.DoubleSide,vertexColors:!0}):new e.LineBasicMaterial({color:16777215,transparent:!0});const n="r184-interactive-face-"+(t?"phong":"outline"),a=t?["position","normal","color"]:["position"],r=N?new e.RawMeshMaterial({id:n,version:1,attributes:a,maxDisplacement:0,side:"double",...t?{}:{primitiveTopology:"line-strip"},bindings:{schema:{unused:"f32"},values:{unused:0}},vertex:L(t),fragment:te(t,R,S),passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}}):K(e,_,n,Q(t),ee(t,R,S),{attributes:a,...t?{parameters:Object.fromEntries(A.map(o=>[o,0])),vertexStreams:["position","normal","color"].map((o,c)=>({attribute:o,location:c,components:3}))}:{primitiveMode:"line-strip",vertexStreams:[{attribute:"position",location:0,components:3}]}});return r.depthFunc="less-equal",r}const p=new e.Mesh(x,$(!0)),m=w?new e.Line(v,$(!1)):new e.Mesh(v,$(!1));if(m.frustumCulled=!1,m.visible=!1,l.add(p,m),l.background=new e.Color(328965),P.position.z=2750,w){l.fog=new e.Fog(328965,2e3,3500),l.add(new e.AmbientLight(4473924,3));for(const[t,n,a,r]of[[1.5,1,1,1],[4.5,0,-1,0]]){const o=new e.DirectionalLight(16777215,t);o.position.set(n,a,r),l.add(o)}}const F=new i.BufferGeometry;h(F,i,"position",g);const W=new i.MeshBasicMaterial({side:i.DoubleSide}),b=new i.Mesh(F,W),O=new i.Raycaster,j=new i.Vector2,y=new i.PerspectiveCamera(27,1,1,3500);y.position.z=2750,y.updateMatrixWorld();let C=0,q=null,u=null;const B=new Float32Array(12);function I(t){O.setFromCamera(j,y);const n=O.intersectObject(b)[0];if(p.rotation.set(...t),b.rotation.set(...t),b.updateMatrixWorld(),!w&&!N){const a=b.matrix.elements,r=p.material.bindings.values;for(let o=0;o<9;o++)r[A[o]]=a[(o/3|0)*4+o%3]}if(m.visible=!!n,q=n?.faceIndex??null,n){const a=[n.face.a,n.face.b,n.face.c,n.face.a],r=v.attributes.position;a.forEach((o,c)=>M.fromArray(g,3*o).applyMatrix4(b.matrix).toArray(B,3*c)),B.some((o,c)=>o!==r.array[c])&&(r.array.set(B),r.needsUpdate=!0)}}function G(t,n){C=t,u={angles:[C*15e-5,C*25e-5,0],settle:n}}function T(t){j.set(t.clientX/window.innerWidth*2-1,1-t.clientY/window.innerHeight*2)}return document.addEventListener("pointermove",T),Y.textContent="5,000 个双面 Phong 三角形 · 指针射线拾取 · 原版雾与高亮轮廓",{pose(t){G(t*1e3/60,!0)},seek(t){G(t*1e3,!0),Z?.()},advance(t,n){G(n?Date.now():C+1e3/60,!1)},resized(){y.aspect=P.aspect,y.updateProjectionMatrix()},render(){u&&(I(u.angles),u.settle&&I(u.angles),u=null),_.render(l,P)},report:()=>({triangles:5e3,hit:q,outline:m.visible?Array.from(v.attributes.position.array):null,angles:[p.rotation.x,p.rotation.y],pointer:j.toArray()}),dispose(){document.removeEventListener("pointermove",T),x.dispose(),v.dispose(),p.material.dispose(),m.material.dispose(),F.dispose(),W.dispose()}}}export{ie as createInteractiveFaces};
