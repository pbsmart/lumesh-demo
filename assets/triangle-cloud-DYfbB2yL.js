function S(){let e=324508639;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function A(e){const i=new Uint32Array(e.buffer);let p=2166136261;for(const u of i)p=Math.imul(p^u,16777619);return(p>>>0).toString(16).padStart(8,"0")}function G(e,i){const p=new Float32Array(144e4),u=new Float32Array(48e4*3),f=new Float32Array(48e4*4),r=new e.Vector3,v=new e.Vector3,m=new e.Vector3,c=new e.Vector3,d=new e.Vector3;for(let h=0;h<16e4;h++){const l=i()*800-400,a=i()*800-400,s=i()*800-400;r.set(l+i()*12-6,a+i()*12-6,s+i()*12-6),v.set(l+i()*12-6,a+i()*12-6,s+i()*12-6),m.set(l+i()*12-6,a+i()*12-6,s+i()*12-6),p.set([r.x,r.y,r.z,v.x,v.y,v.z,m.x,m.y,m.z],h*9),c.subVectors(m,v),d.subVectors(r,v),c.cross(d).normalize();const x=l/800+.5,y=a/800+.5,o=s/800+.5,t=i();for(let n=0;n<3;n++)u.set([c.x,c.y,c.z],h*9+n*3),f.set([x,y,o,t],h*12+n*4)}return{position:p,normal:u,color:f}}const M=`#version 300 es
precision highp float;
`,g=[...Array.from({length:9},(e,i)=>"m"+i),"px","py","pz","pw","cz"],j="mat3("+g.slice(0,9).join(",")+")",V=M+g.map(e=>"uniform float "+e+";").join("")+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 color;
out vec3 facingNormal,viewPosition;
out vec4 tint;
void main(){
  mat3 rotation=${j};
  vec3 view=rotation*position-vec3(0.,0.,cz);
  gl_Position=mat4(px,0.,0.,0.,0.,py,0.,0.,0.,0.,pz,-1.,0.,0.,pw,0.)*vec4(view,1.);
  viewPosition=-view;
  facingNormal=normalize(rotation*normal);
  tint=color;
}`,F=M+`
in vec3 facingNormal,viewPosition;
in vec4 tint;
out vec4 result;
vec3 toSRGB(vec3 v){
  return mix(pow(v,vec3(.4166667))*1.055-.055,v*12.92,vec3(lessThanEqual(v,vec3(.0031308))));
}
void light(vec3 L,float power,vec3 N,vec3 V,vec3 diffuse,inout vec3 direct,inout vec3 specular){
  float irradiance=clamp(dot(L,N),0.,1.)*power;
  direct+=diffuse*irradiance;
  vec3 H=normalize(L+V);
  float D=.3183098861837907*126.*pow(clamp(dot(N,H),0.,1.),250.);
  specular+=vec3(irradiance*(.25*D));
}
void main(){
  vec3 n=normalize(facingNormal)*(gl_FrontFacing?1.:-1.);
  vec3 view=normalize(viewPosition);
  // Each fixed white light has unit Fresnel response for the upstream white specular color.
  vec3 lambert=(tint.rgb*pow(vec3((213./255.)*.9478672986+.0521327014),vec3(2.4)))*.3183098861837907;
  vec3 direct=vec3(0.),specular=vec3(0.);
  light(vec3(.5773502691896258),1.5,n,view,lambert,direct,specular);
  light(vec3(0.,-1.,0.),4.5,n,view,lambert,direct,specular);
  vec3 ambient=lambert*pow(vec3((204./255.)*.9478672986+.0521327014),vec3(2.4));
  result=vec4(mix(toSRGB(direct+ambient+specular),vec3(5./255.),smoothstep(2000.,3500.,viewPosition.z)),tint.a);
}`;function P({L:e,engine:i,backend:p,renderer:u,scene:f,camera:r,info:v,seeded:m}){const c=i==="three";if(!c&&p!=="WebGL2")throw Error("顶点 Alpha 的双遍显示空间合成只验收 WebGL2");const d=G(e,m?S():Math.random),h=Object.fromEntries(Object.entries(d).map(([o,t])=>[o,A(t)])),l=new e.BufferGeometry,a=[],s=[];for(const[o,t]of Object.entries(d)){const n=new e.BufferAttribute(t,o==="color"?4:3);c&&n.onUpload(function(){this.array=null}),l.setAttribute(o,n)}if(f.background=new e.Color(328965),r.position.z=2750,c){l.computeBoundingSphere(),f.fog=new e.Fog(328965,2e3,3500);const o=new e.AmbientLight(13421772),t=new e.DirectionalLight(16777215,1.5),n=new e.DirectionalLight(16777215,4.5);t.position.set(1,1,1),n.position.set(0,-1,0),f.add(o,t,n),a.push(new e.MeshPhongMaterial({color:14013909,specular:16777215,shininess:250,side:e.DoubleSide,vertexColors:!0,transparent:!0}))}else for(const o of["back","front"]){const t=new e.RawMeshMaterial({id:"r184-triangle-cloud",version:1,attributes:["position","normal","color"],vertex:"// GLSL only",fragment:"// GLSL only",passes:{depth:"// GLSL only",shadow:"depth"},side:o,maxDisplacement:0,bindings:{schema:Object.fromEntries(g.map(n=>[n,"f32"])),values:Object.fromEntries(g.map(n=>[n,0]))}});t.transparent=!0,t.depthWrite=!0,t.depthFunc="less-equal",u.setMeshGLSL(t,{vertex:V,fragment:F,depth:M+"void main(){}",allowAlphaBlend:!0,outputColorSpace:"display",vertexStreams:[{attribute:"position",location:0,components:3},{attribute:"normal",location:1,components:3},{attribute:"color",location:2,components:4}]}),a.push(t)}for(const o of a){const t=new e.Mesh(l,o);s.push(t),f.add(t)}v.textContent="160,000 个随机三角形 · RGBA 顶点色 · Phong 两面依次提交";let x=0;const y=o=>{x=o;for(const t of s)t.rotation.set(o*25e-5,o*5e-4,0)};return{advance(o,t){y(t?Date.now():x+1e3/60)},pose(o){y(o*1e3/60)},render(){if(!c){s[0].updateMatrix();const o=s[0].matrix.elements,t=r.projectionMatrix.elements,{near:n,far:z}=r;for(const{bindings:{values:w}}of a){for(let b=0;b<9;b++)w[g[b]]=o[Math.floor(b/3)*4+b%3];w.px=t[0],w.py=t[5],w.pz=-(z+n)/(z-n),w.pw=-2*z*n/(z-n),w.cz=r.position.z}}u.render(f,r)},report:()=>({vertexCount:48e4,uniqueTriangles:16e4,hashes:h,angles:[s[0].rotation.x,s[0].rotation.y]}),dispose(){l.dispose();for(const o of a)o.dispose()}}}export{P as createTriangleCloud};
