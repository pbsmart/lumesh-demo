const _="examples/textures/758px-Canestra_di_frutta_(Caravaggio).jpg",H=["#f00","#0f0","#00f","#400","#040","#004","#044","#404"];function A(t,a){const n=document.createElement("canvas");n.width=n.height=t;const r=n.getContext("2d");return r.fillStyle="#444",r.fillRect(0,0,t,t),r.fillStyle=a,r.fillRect(0,0,t/2,t/2),r.fillRect(t/2,t/2,t/2,t/2),n}function E(t){const a=document.createElement("canvas");a.width=t.width,a.height=t.height;const n=a.getContext("2d",{willReadFrequently:!0});n.translate(0,a.height),n.scale(1,-1),n.drawImage(t,0,0);const r=n.getImageData(0,0,a.width,a.height);return{width:a.width,height:a.height,data:new Uint8Array(r.data)}}function J(t,a,n,r,i){const y=new t.Color(i),l=new t.RawMeshMaterial({id:"parity-filter-display-fog",version:1,attributes:["position","uv"],maxDisplacement:0,vertex:"// GLSL-only",fragment:"// GLSL-only",passes:{depth:"// GLSL-only",shadow:"depth"},bindings:{schema:{repeatFactor:"f32",tintR:"f32",tintG:"f32",tintB:"f32"},values:{repeatFactor:r,tintR:y.r,tintG:y.g,tintB:y.b}}});return l.map=n,a.setMeshGLSL(l,{colorMap:!0,outputColorSpace:"display",vertex:`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=2) in vec4 uv;
uniform mat4 mvp;
uniform float repeatFactor;
out vec2 vUv;
out float vDepth;
void main(){
  gl_Position=mvp*vec4(position,1.);
  vUv=uv.xy*repeatFactor;
  vDepth=gl_Position.w;
}`,fragment:`#version 300 es
precision highp float;
uniform sampler2D colorMap;
uniform float tintR;
uniform float tintG;
uniform float tintB;
in vec2 vUv;
in float vDepth;
out vec4 value;
void main(){
  vec3 c=texture(colorMap,vUv).rgb*vec3(tintR,tintG,tintB);
  vec3 display=mix(1.055*pow(c,vec3(1./2.4))-.055,12.92*c,lessThanEqual(c,vec3(.0031308)));
  value=vec4(display*(1.-smoothstep(1500.,4000.,vDepth)),1.);
}`,depth:`#version 300 es
precision highp float;void main(){}`}),l}async function K({L:t,engine:a,backend:n,root:r,renderer:i,scene:y,camera:l,canvas:b,info:q,manual:m}){const c=a==="three";if(!c&&n!=="WebGL2")throw Error("只验证 Lumesh WebGL2");q.textContent=m?"Manual mipmap · 左三线性，右最近层级 / 最近像素":"Texture filters · 左线性，右最近邻";const j=new t.Scene,T=[y,j],X=new t.Color(0),B=[];for(const e of T)e.background=new t.Color(0),c&&(e.fog=new t.Fog(0,1500,4e3));const F=m?H.map((e,o)=>A(128>>o,e)):[A(128,"#fff")];let s,p,v;c?(s=new t.CanvasTexture(F[0]),m&&(s.mipmaps=F),s.colorSpace=t.SRGBColorSpace,s.repeat.set(1e3,1e3),s.wrapS=s.wrapT=t.RepeatWrapping,p=await new t.TextureLoader().loadAsync(r+_),p.colorSpace=t.SRGBColorSpace,p.minFilter=p.magFilter=t.LinearFilter,v=p.image):(s=new t.Texture(m?new t.TextureSource({levels:F.map(E)}):E(F[0])),s.semantic="color",s.alphaWeightedMipmaps=!1,s.repeat.set(1e3,1e3),s.wrapS=s.wrapT="repeat",v=new Image,v.src=r+_,await v.decode(),p=new t.Texture(E(v)),p.semantic="color",p.generateMipmaps=!1);const g=s.clone(),M=p.clone();c?(g.magFilter=t.NearestFilter,g.minFilter=m?t.NearestMipmapNearestFilter:t.NearestFilter,M.minFilter=M.magFilter=t.NearestFilter):(g.minFilter=g.magFilter=g.mipmapFilter="nearest",M.minFilter=M.magFilter="nearest"),m||(g.generateMipmaps=!1);const G=v.width,d=v.height,C=new t.PlaneGeometry(100,100),D=(e,o,h)=>{const f=c?new t.MeshBasicMaterial({map:e,color:h}):J(t,i,e,o,h);return B.push(f),f};for(const[e,o]of T.entries()){const h=new t.Mesh(C,D(e?g:s,1e3,e?16764074:16777215));h.rotation.x=-Math.PI/2,h.scale.set(1e3,1e3,1e3),h.position.y=-1.117*d/2;const f=new t.Mesh(C,D(e?M:p,1,e?16764074:16777215));f.scale.set(G/100,d/100,1);const S=new t.MeshBasicMaterial({color:0}),w=new t.MeshBasicMaterial({color:0,opacity:.75,transparent:!0});c||(w.depthFunc="less-equal",w.depthWrite=!0),B.push(S,w);const u=new t.Mesh(C,S);u.position.z=-10,u.scale.set(1.1*G/100,1.1*d/100,1);const x=new t.Mesh(C,w);x.position.set(0,-1.1*d/2,-1.1*d/2),x.rotation.x=-Math.PI/2,x.scale.set(1.1*G/100,1.1*d/100,1),o.add(h,f,u,x)}let N=0,I=0,R=[];const k=e=>{const o=b.getBoundingClientRect();N=e.clientX-o.left-o.width/2,I=e.clientY-o.top-o.height/2};document.addEventListener("mousemove",k);function P(){l.lookAt(0,0,0)}function U(){l.position.x+=(N-l.position.x)*.05,l.position.y+=(200-I-l.position.y)*.05,P()}function W(e){l.position.set(0,0,1500);for(let o=0;o<e;o++)U();P()}W(0),c&&(i.autoClear=!1,i.setClearColor(0,1));function Y(){const{width:e,height:o}=b,h=b.getBoundingClientRect(),f=e/Math.max(1,h.width),S=Math.floor(e/2),w=Math.max(0,Math.floor(S-2*f));c?(i.setScissorTest(!1),i.clear(),i.setScissorTest(!0)):i.clearCanvas(X),R=[];for(let u=0;u<2;u++){c?i.setScissor(u*S/f,0,w/f,o/f):i.setScissor(u*S,0,w,o),i.render(T[u],l);const x=c?i.info.render:i.readStats();R.push({calls:x.calls,triangles:x.triangles})}c?i.setScissorTest(!1):i.setScissor(null)}return{advance:U,pose:W,render:Y,report:()=>({camera:l.position.toArray(),subviews:R,calls:R.reduce((e,o)=>e+o.calls,0),triangles:R.reduce((e,o)=>e+o.triangles,0),painting:[G,d],authoredLevels:m?F.map(e=>e.width):[],filters:m?["trilinear","nearest-mipmap-nearest"]:["trilinear","nearest-no-mip"]}),dispose(){document.removeEventListener("mousemove",k),C.dispose(),B.forEach(e=>e.dispose()),[s,g,p,M].forEach(e=>e.dispose())}}}export{K as createFilterSplits};
