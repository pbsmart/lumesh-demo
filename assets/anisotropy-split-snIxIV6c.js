const P="examples/textures/crate.gif",S=`#version 300 es
precision highp float;
`,L=S+`
layout(location=0) in vec3 position;
layout(location=2) in vec4 uv;
uniform mat4 mvp;
out vec2 texUV;
out vec3 world;
out float fogDepth;
void main(){
  gl_Position=mvp*vec4(position,1.);
  texUV=uv.xy*512.;
  world=vec3(position.x*1000.,0.,-position.y*1000.);
  fogDepth=gl_Position.w;
}`,U=S+`
uniform sampler2D colorMap;
uniform float cx,cy,cz;
in vec2 texUV;
in vec3 world;
in float fogDepth;
out vec4 result;
vec3 toSRGB(vec3 c){
  return mix(1.055*pow(c,vec3(.41666))-.055,12.92*c,lessThanEqual(c,vec3(.0031308)));
}
vec3 toLinear(vec3 c){return pow(c*.9478672986+.0521327014,vec3(2.4));}
void main(){
  vec3 l=vec3(.5773502691896258);
  vec3 v=normalize(vec3(cx,cy,cz)-world),h=normalize(v+l);
  vec3 lambert=texture(colorMap,texUV).rgb*.3183098861837907;
  float irradiance=6.*l.y;
  float vh=clamp(dot(v,h),0.,1.),nh=clamp(h.y,0.,1.);
  float fc=exp2((-5.55473*vh-6.98316)*vh);
  vec3 fresnel=toLinear(vec3(17./255.))*(1.-fc)+vec3(fc);
  float d=.3183098861837907*16.*pow(nh,30.);
  vec3 lit=irradiance*lambert+3.*toLinear(vec3(238.,240.,255.)/255.)*lambert+irradiance*fresnel*(.25*d);
  result=vec4(mix(toSRGB(lit),vec3(242.,247.,255.)/255.,smoothstep(1.,25000.,fogDepth)),1.);
}`;function W(i,d,g){const e=new i.RawMeshMaterial({id:"r184-anisotropy-phong-plane",version:1,attributes:["position","uv"],maxDisplacement:0,vertex:"// GLSL only",fragment:"// GLSL only",passes:{depth:"// GLSL only",shadow:"depth"},bindings:{schema:{cx:"f32",cy:"f32",cz:"f32"},values:{cx:0,cy:0,cz:1500}}});return e.map=g,d.setMeshGLSL(e,{vertex:L,fragment:U,depth:S+"void main(){}",colorMap:!0,outputColorSpace:"display"}),e}async function B({L:i,engine:d,backend:g,renderer:e,scene:p,camera:n,canvas:w,info:X,root:M}){const c=d==="three";if(!c&&g!=="WebGL2")throw Error("各向异性双屏当前只验收原生 WebGL2 采样");const b=w.getContext("webgl2"),E=b.getExtension("EXT_texture_filter_anisotropic"),h=E?b.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT):0;if(!c&&h>16)throw Error("本设备的硬件上限超过当前贴图 16× 上限，无法做原版最大值对照");const m=[Math.max(h,1),1],v=[];if(c){const t=new i.TextureLoader;for(let o=0;o<2;o++)v.push(await t.loadAsync(M+P))}else{const t=new Image;t.src=M+P,await t.decode();const o=Object.assign(document.createElement("canvas"),{width:t.width,height:t.height}),s=o.getContext("2d",{willReadFrequently:!0});s.translate(0,o.height),s.scale(1,-1),s.drawImage(t,0,0);const a=new i.Texture(s.getImageData(0,0,o.width,o.height));a.alphaWeightedMipmaps=!1,v.push(a,a.clone())}const T=[p,new i.Scene],x=[],C=new i.PlaneGeometry(100,100);for(const[t,o]of T.entries()){const s=v[t];if(s.anisotropy=m[t],s.repeat.set(512,512),o.background=new i.Color(15923199),c){o.fog=new i.Fog(15923199,1,25e3),o.add(new i.AmbientLight(15659263,3));const r=new i.DirectionalLight(16777215,6);r.position.set(1,1,1),o.add(r),s.colorSpace=i.SRGBColorSpace,s.wrapS=s.wrapT=i.RepeatWrapping}else s.wrapS=s.wrapT="repeat";const a=c?new i.MeshPhongMaterial({color:16777215,map:s}):W(i,e,s);x.push(a);const l=new i.Mesh(C,a);l.rotation.x=-Math.PI/2,l.scale.set(1e3,1e3,1e3),o.add(l)}n.position.set(0,0,1500),n.lookAt(p.position),X.textContent=h?"各向异性过滤：左 "+m[0]+"×，右 1×":"本机未提供各向异性过滤";let A=0,G=0,f=[],R=!1;const _=t=>{A=t.clientX-window.innerWidth/2,G=t.clientY-window.innerHeight/2};document.addEventListener("mousemove",_);const z=()=>{n.position.x+=(A-n.position.x)*.05,n.position.y=Math.min(1e3,Math.max(50,n.position.y+(200-G-n.position.y)*.05)),n.lookAt(p.position)},k=new i.Color(0);return c&&(e.autoClear=!1,e.setClearColor(0,1)),{advance:z,pose(t){n.position.set(0,0,1500),n.lookAt(p.position);for(let o=0;o<t;o++)z()},render(){const{width:t,height:o}=w,s=w.getBoundingClientRect(),a=t/Math.max(1,s.width),l=Math.floor(t/2),r=Math.floor(t/2-2*a);c?(e.setScissorTest(!1),e.clear(),e.setScissorTest(!0)):e.clearCanvas(R?p.background:k),f=[];for(const[u,I]of T.entries()){if(c)e.setScissor(u*l/a,0,r/a,o/a);else{e.setScissor(u*l,0,r,o);const y=x[u].bindings.values;y.cx=n.position.x,y.cy=n.position.y,y.cz=n.position.z}e.render(I,n);const D=c?e.info.render:e.readStats();f.push({calls:D.calls,triangles:D.triangles,crop:[u*l,0,r,o]})}c?e.setScissorTest(!1):e.setScissor(null),R=!0},report:()=>({maxAnisotropy:h,anisotropy:m,view:f,cam:n.position.toArray(),calls:f.reduce((t,o)=>t+o.calls,0),triangles:f.reduce((t,o)=>t+o.triangles,0)}),dispose(){document.removeEventListener("mousemove",_),C.dispose(),x.forEach(t=>t.dispose()),v.forEach(t=>t.dispose())}}}export{B as createAnisotropySplit};
