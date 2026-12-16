import{raw as B}from"./indexed-wireframe-w3arDvnz.js";const j=[...Array.from({length:9},(t,i)=>"r"+i),"lift","cx","cy","cz"],M=j.slice(0,9),C=`#version 300 es
precision highp float;
`,N=C+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 mvp;
uniform float ${M.join(",")},lift;
out vec3 wPos,N;
void main(){
 mat3 rot=mat3(${M.join(",")});
 wPos=rot*position+vec3(0.,lift,0.);
 N=rot*normal;
 gl_Position=mvp*vec4(position,1.);
}`,q=`
float direct(vec3 L,float power,vec3 n,vec3 v){
 float irradiance=max(dot(L,n),0.)*power;
 vec3 h=normalize(L+v);
 float dotVH=clamp(dot(v,h),0.,1.);
 float fresnel=.005605391624202723+(1.-.005605391624202723)*exp2((-5.55473*dotVH-6.98316)*dotVH);
 float distribution=.3183098861837907*16.*pow(clamp(dot(n,h),0.,1.),30.);
 return irradiance*(.3183098861837907+.25*fresnel*distribution);
}`,F=C+q+`
in vec3 wPos,N;
uniform float cx,cy,cz;
out vec4 color;
void main(){
 vec3 n=normalize(N),v=normalize(vec3(cx,cy,cz)-wPos);
 float c=direct(normalize(vec3(500.)-wPos),3.,n,v)+direct(normalize(vec3(-500.)-wPos),1.,n,v);
 color=vec4(vec3(c<=.0031308?12.92*c:1.055*pow(c,.41666)-.055),1.);
}`,I=`
struct V{@builtin(position) clip:vec4f,@location(0) wp:vec3f,@location(1) norm:vec3f};
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(2) n:vec4f)->V{
 let rot=mat3x3f(${[0,3,6].map(t=>"vec3f("+M.slice(t,t+3).map(i=>"meshParams."+i).join(",")+")").join(",")});
 return V(meshClip(slot,p),rot*p+vec3f(0.,meshParams.lift,0.),rot*n.xyz);
}`,O=`
fn direct(L:vec3f,power:f32,n:vec3f,v:vec3f)->f32{
 let irr=max(dot(L,n),0.)*power;
 let h=normalize(L+v);
 let dotVH=clamp(dot(v,h),0.,1.);
 let fresnel=.005605391624202723+(1.-.005605391624202723)*exp2((-5.55473*dotVH-6.98316)*dotVH);
 let distribution=.3183098861837907*16.*pow(clamp(dot(n,h),0.,1.),30.);
 return irr*(.3183098861837907+.25*fresnel*distribution);
}
@fragment fn fragmentMain(i:V)->@location(0) vec4f{
 let v=normalize(vec3f(meshParams.cx,meshParams.cy,meshParams.cz)-i.wp);
 let n=normalize(i.norm);
 let c=direct(normalize(vec3f(500.)-i.wp),3.,n,v)+direct(normalize(vec3f(-500.)-i.wp),1.,n,v);
 return vec4f(vec3f(clamp(c,0.,1.)),1.);
}`;function R(t,i){const b=new i.SphereGeometry(200,20,10),d=b.toNonIndexed(),n=d.attributes.position.array,s=new Float32Array(n.length),a=new i.Vector3,m=new i.Vector3,x=new i.Vector3,o=new i.Vector3;for(let c=0;c<n.length;c+=9){a.fromArray(n,c),m.fromArray(n,c+3),x.fromArray(n,c+6),o.subVectors(m,a).cross(x.sub(a)).normalize();for(let p=0;p<3;p++)s.set([o.x,o.y,o.z],c+p*3)}return b.dispose(),d.dispose(),new t.BufferGeometry().setAttribute("position",new t.BufferAttribute(n,3)).setAttribute("normal",new t.BufferAttribute(s,3))}async function _({L:t,engine:i,backend:b,renderer:d,scene:n,camera:s,canvas:a,root:m,info:x}){const o=i==="three",c=!o&&b==="WebGPU",p=o?t:await import(m+"build/three.module.js"),[{AsciiEffect:k},{TrackballControls:H}]=await Promise.all([import(m+"examples/jsm/effects/AsciiEffect.js"),import(m+"examples/jsm/controls/TrackballControls.js")]),f=o?s:new p.PerspectiveCamera(70,1,1,1e3);f.position.set(0,150,500);const A=Object.fromEntries(j.map(e=>[e,0])),u=o?new t.MeshPhongMaterial({flatShading:!0}):c?new t.RawMeshMaterial({id:"r184-ascii-phong",version:1,attributes:["position","normal"],maxDisplacement:0,bindings:{schema:Object.fromEntries(j.map(e=>[e,"f32"])),values:A},vertex:I,fragment:O,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}}):B(t,d,"r184-ascii-phong",N,F,{attributes:["position","normal"],parameters:A,vertexStreams:[{attribute:"position",location:0,components:3},{attribute:"normal",location:1,components:3}]});o||(u.side="front",u.depthFunc="less-equal");const l=new t.Mesh(o?new t.SphereGeometry(200,20,10):R(t,p),u),v=new t.Mesh(new t.PlaneGeometry(400,400),new t.MeshBasicMaterial({color:14737632}));if(v.position.y=-200,v.rotation.x=-Math.PI/2,n.add(l,v),n.background=new t.Color(0),o)for(const[e,r]of[[500,3],[-500,1]]){const z=new t.PointLight(16777215,r,0,0);z.position.set(e,e,e),n.add(z)}const P=new k({domElement:a,setSize(){},render:(e,r)=>d.render(e,r)}," .:-+*=%@#",{invert:!0}),w=P.domElement;w.id="ascii-output",Object.assign(w.style,{position:"fixed",inset:"0",color:"white",backgroundColor:"black",overflow:"hidden"}),document.body.insertBefore(w,a.nextSibling),a.style.visibility="hidden";const g=new H(f,w);g.update();const E=performance.now();let V=0;function S(e){V=e,l.position.y=Math.abs(Math.sin(e*.002))*150,l.rotation.set(e*3e-4,0,e*2e-4),g.update()}function G(){if(!o){const e=f.position,r=f.quaternion;s.position.set(e.x,e.y,e.z),s.quaternion.set(r.x,r.y,r.z,r.w),l.updateMatrix();const z=l.matrix.elements,h=u.bindings.values;for(let y=0;y<9;y++)h[M[y]]=z[Math.floor(y/3)*4+y%3];h.lift=l.position.y,h.cx=e.x,h.cy=e.y,h.cz=e.z}}return x.textContent="实时 3D 转 ASCII · 左键旋转 · 滚轮缩放 · 右键平移",{pose:e=>S(e*1e3/60),advance(e,r){S(r?e-E:V+1e3/60)},resized(){o||(f.aspect=s.aspect,f.updateProjectionMatrix()),P.setSize(window.innerWidth,window.innerHeight),g.handleResize()},render(){G(),P.render(n,s)},report:()=>({eye:f.position.toArray(),lift:l.position.y,clock:V,asciiColumns:Math.floor(window.innerWidth*.15),asciiRows:Math.ceil(Math.floor(window.innerHeight*.15)/2)}),dispose(){w.remove(),a.style.visibility="",g.dispose(),l.geometry.dispose(),u.dispose(),v.geometry.dispose(),v.material.dispose()}}}export{_ as createAscii};
