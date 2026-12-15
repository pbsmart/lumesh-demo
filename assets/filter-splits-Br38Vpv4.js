const X="examples/textures/758px-Canestra_di_frutta_(Caravaggio).jpg",O=["#f00","#0f0","#00f","#400","#040","#004","#044","#404"];function Y(e,a){const s=document.createElement("canvas");s.width=s.height=e;const l=s.getContext("2d");return l.fillStyle="#444",l.fillRect(0,0,e,e),l.fillStyle=a,l.fillRect(0,0,e/2,e/2),l.fillRect(e/2,e/2,e/2,e/2),s}function U(e){const a=document.createElement("canvas");a.width=e.width,a.height=e.height;const s=a.getContext("2d",{willReadFrequently:!0});s.translate(0,a.height),s.scale(1,-1),s.drawImage(e,0,0);const l=s.getImageData(0,0,a.width,a.height);return{width:a.width,height:a.height,data:new Uint8Array(l.data)}}function Q(e,a,s,l,o){const x=new e.Color(o),n=new e.RawMeshMaterial({id:"parity-filter-display-fog",version:1,attributes:["position","uv"],maxDisplacement:0,vertex:"// GLSL-only",fragment:"// GLSL-only",passes:{depth:"// GLSL-only",shadow:"depth"},bindings:{schema:{repeatFactor:"f32",tintR:"f32",tintG:"f32",tintB:"f32"},values:{repeatFactor:l,tintR:x.r,tintG:x.g,tintB:x.b}}});return n.map=s,a.setMeshGLSL(n,{colorMap:!0,outputColorSpace:"display",vertex:`#version 300 es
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
precision highp float;void main(){}`}),n}const H=`
fn display(c:vec3f)->vec3f {
  return select(1.055*pow(max(c,vec3f(0.)),vec3f(.41666))-.055,12.92*c,c<=vec3f(.0031308));
}
fn linear(c:vec3f)->vec3f {
  return select(pow((max(c,vec3f(0.))+.055)/1.055,vec3f(2.4)),c/12.92,c<=vec3f(.04045));
}`;function V(e,a,s,l,o,x,n){const S=new e.Color(l),B=H+`
fn shade(input:FragmentInput,p:Params)->vec4f {
  let c=textureSample(t0,s0,input.uv0*p.repeats).rgb*p.tint;
  let ab=input.uv0-.5;
  let world=`+(o?"vec3f(ab.x*100000.,-1.117*p.height*.5,-ab.y*100000.)":"vec3f(ab.x*p.width,ab.y*p.height,0.)")+`;
  let depth=-dot(vec4f(world,1.),p.viewRow);
  return vec4f(linear(display(c)*(1.-smoothstep(1500.,4000.,depth))),1.);
}`;return new e.ShaderMaterial({map:a,inputs:["uv0"],fragmentShader:B,bindings:{schema:{tint:"vec3f",viewRow:"vec4f",repeats:"f32",width:"f32",height:"f32"},values:{tint:[S.r,S.g,S.b],viewRow:[0,0,1,-1500],repeats:s,width:x,height:n}}})}function Z(e){return new e.ShaderMaterial({opaqueSnapshot:!0,depthWrite:!0,depthFunc:"less-equal",fragmentShader:H+`
fn shade(input:FragmentInput,p:Params)->vec4f {
  let c=textureLoad(sceneColor,vec2i(input.position.xy),0);
  return vec4f(linear(display(c.rgb)*.25),1.);
}`})}async function $({L:e,engine:a,backend:s,root:l,renderer:o,scene:x,camera:n,canvas:S,info:B,manual:g}){const p=a==="three",P=!p&&s==="WebGPU";B.textContent=g?"Manual mipmap · 左三线性，右最近层级 / 最近像素":"Texture filters · 左线性，右最近邻";const J=new e.Scene,D=new e.Scene,I=[x,J],E=new e.Color(0),T=[];D.background=E;for(const t of I)t.background=new e.Color(0),p&&(t.fog=new e.Fog(0,1500,4e3));const b=g?O.map((t,i)=>Y(128>>i,t)):[Y(128,"#fff")];let r,f,M;p?(r=new e.CanvasTexture(b[0]),g&&(r.mipmaps=b),r.colorSpace=e.SRGBColorSpace,r.repeat.set(1e3,1e3),r.wrapS=r.wrapT=e.RepeatWrapping,f=await new e.TextureLoader().loadAsync(l+X),f.colorSpace=e.SRGBColorSpace,f.minFilter=f.magFilter=e.LinearFilter,M=f.image):(r=new e.Texture(g?new e.TextureSource({levels:b.map(U)}):U(b[0])),r.semantic="color",r.alphaWeightedMipmaps=!1,r.repeat.set(1e3,1e3),r.wrapS=r.wrapT="repeat",M=new Image,M.src=l+X,await M.decode(),f=new e.Texture(U(M)),f.semantic="color",f.generateMipmaps=!1);const m=r.clone(),F=f.clone();p?(m.magFilter=e.NearestFilter,m.minFilter=g?e.NearestMipmapNearestFilter:e.NearestFilter,F.minFilter=F.magFilter=e.NearestFilter):(m.minFilter=m.magFilter=m.mipmapFilter="nearest",F.minFilter=F.magFilter="nearest"),g||(m.generateMipmaps=!1);const C=M.width,w=M.height,R=new e.PlaneGeometry(100,100),N=(t,i,h,v=!1)=>{const d=p?new e.MeshBasicMaterial({map:t,color:h}):P?V(e,t,i,h,v,C,w):Q(e,o,t,i,h);return T.push(d),d};for(const[t,i]of I.entries()){const h=new e.Mesh(R,N(t?m:r,1e3,t?16764074:16777215,!0));h.rotation.x=-Math.PI/2,h.scale.set(1e3,1e3,1e3),h.position.y=-1.117*w/2;const v=new e.Mesh(R,N(t?F:f,1,t?16764074:16777215));v.scale.set(C/100,w/100,1);const d=new e.MeshBasicMaterial({color:0}),y=P?Z(e):new e.MeshBasicMaterial({color:0,opacity:.75,transparent:!0});p||(y.depthFunc="less-equal",y.depthWrite=!0),T.push(d,y);const c=new e.Mesh(R,d);c.position.z=-10,c.scale.set(1.1*C/100,1.1*w/100,1);const u=new e.Mesh(R,y);u.position.set(0,-1.1*w/2,-1.1*w/2),u.rotation.x=-Math.PI/2,u.scale.set(1.1*C/100,1.1*w/100,1),i.add(h,v,c,u)}let W=0,k=0,G=[];const q=t=>{const i=S.getBoundingClientRect();W=t.clientX-i.left-i.width/2,k=t.clientY-i.top-i.height/2};document.addEventListener("mousemove",q);function _(){n.lookAt(0,0,0)}function A(){n.position.x+=(W-n.position.x)*.05,n.position.y+=(200-k-n.position.y)*.05,_()}function j(t){n.position.set(0,0,1500);for(let i=0;i<t;i++)A();_()}j(0),p&&(o.autoClear=!1,o.setClearColor(0,1));function K(){const{width:t,height:i}=S,h=S.getBoundingClientRect(),v=t/Math.max(1,h.width),d=Math.floor(t/2),y=Math.max(0,Math.floor(d-2*v));if(p)o.setScissorTest(!1),o.clear(),o.setScissorTest(!0);else if(P){o.setScissor(null),o.render(D,n),n.updateWorldMatrix(!0,!1);const c=n.matrixWorldInverse.elements;for(const u of T)u.bindings?.values.viewRow&&(u.bindings.values.viewRow=[c[2],c[6],c[10],c[14]])}else o.clearCanvas(E);G=[];for(let c=0;c<2;c++){p?o.setScissor(c*d/v,0,y/v,i/v):o.setScissor(c*d,0,y,i),o.render(I[c],n);const u=p?o.info.render:o.readStats();G.push({calls:u.calls,triangles:u.triangles})}p?o.setScissorTest(!1):o.setScissor(null)}return{advance:A,pose:j,render:K,report:()=>({camera:n.position.toArray(),subviews:G,calls:G.reduce((t,i)=>t+i.calls,0),triangles:G.reduce((t,i)=>t+i.triangles,0),painting:[C,w],authoredLevels:g?b.map(t=>t.width):[],filters:g?["trilinear","nearest-mipmap-nearest"]:["trilinear","nearest-no-mip"]}),dispose(){document.removeEventListener("mousemove",q),R.dispose(),T.forEach(t=>t.dispose()),[r,m,f,F].forEach(t=>t.dispose())}}}export{$ as createFilterSplits};
