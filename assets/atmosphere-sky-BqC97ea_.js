import{raw as L}from"./indexed-wireframe-w3arDvnz.js";const F=[["turbidity",10,0,20,.1],["rayleigh",3,0,4,.001],["mieCoefficient",.005,0,.1,.001],["mieDirectionalG",.7,0,1,.001],["elevation",2,0,90,.1],["azimuth",180,-180,180,.1],["exposure",.5,0,1,1e-4],["showSunDisc",!0],["cloudCoverage",.4,0,1,.01,"coverage"],["cloudDensity",.4,0,1,.01,"density"],["cloudElevation",.5,0,1,.01,"elevation"]],M=["turbidity","rayleigh","mieCoefficient","mieDirectionalG","exposure","showSunDisc","cloudCoverage","cloudDensity","cloudElevation"],y=`#version 300 es
precision highp float;
`,Z=`
uniform float exposure;
vec3 aces(vec3 c){
 c=mat3(vec3(.59719,.076,.0284),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777))*(c*(exposure/.6));
 c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
 return clamp(mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602))*c,0.,1.);
}
vec3 display(vec3 c){return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,lessThanEqual(c,vec3(.0031308)));}`,J=`
struct SkyV{
 @builtin(position) clip:vec4f,
 @location(0) worldPos:vec3f,
 @location(1) sun:vec3f,
 @location(2) ray:vec3f,
 @location(3) mie:vec3f,
 @location(4) sunE:f32
};
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) pos:vec3f)->SkyV{
 let sunPos=vec3f(meshParams.sx,meshParams.sy,meshParams.sz);
 let sun=normalize(sunPos);
 let sunE=1000.*max(0.,1.-pow(2.71828182846,-((1.6110731556870734-acos(clamp(sun.y,-1.,1.)))/1.5)));
 let sunfade=1.-clamp(1.-exp(sunPos.y/450000.),0.,1.);
 let r=vec3f(5.804542996261093e-6,1.3562911419845635e-5,3.0265902468824876e-5)*(meshParams.rayleigh-(1.-sunfade));
 let m=(.434*((.2*meshParams.turbidity)*1e-17))*vec3f(1.8399918514433978e14,2.7798023919660528e14,4.0790479543861094e14)*meshParams.mieCoefficient;
 let p=meshClip(slot,pos);
 return SkyV(vec4f(p.xy,p.w,p.w),pos*450000.,sun,r,m,sunE);
}`,K=`
fn hash(p:vec2f)->f32{return fract(sin(dot(p,vec2f(127.1,311.7)))*43758.5453123);}
fn noise(p:vec2f)->f32{
 let i=floor(p);var f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2f(1.,0.)),f.x),mix(hash(i+vec2f(0.,1.)),hash(i+1.),f.x),f.y);
}
fn fbm(p:vec2f)->f32{
 var q=p;var s=0.;var a=.5;
 for(var i=0;i<5;i++){s+=a*noise(q);q*=2.;a*=.5;}
 return s;
}
fn aces(color:vec3f)->vec3f{
 var c=mat3x3f(vec3f(.59719,.076,.0284),vec3f(.35458,.90834,.13383),vec3f(.04823,.01566,.83777))*
   (color*(meshParams.exposure/.6));
 c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
 return clamp(mat3x3f(vec3f(1.60475,-.10208,-.00327),vec3f(-.53108,1.10813,-.07276),vec3f(-.07367,-.00605,1.07602))*c,vec3f(0.),vec3f(1.));
}
@fragment fn fragmentMain(v:SkyV)->@location(0) vec4f{
 let direction=normalize(v.worldPos-vec3f(meshParams.cx,meshParams.cy,meshParams.cz));
 let z=acos(max(0.,direction.y));
 let inverse=1./(cos(z)+.15*pow(93.885-z*180./3.141592653589793,-1.253));
 let ext=exp(-(v.ray*(8400.*inverse)+v.mie*(1250.*inverse)));
 let angle=dot(direction,v.sun);
 let rAngle=angle*.5+.5;
 let rp=.05968310365946075*(1.+pow(rAngle,2.));
 let g=meshParams.mieDirectionalG;
 let g2=g*g;
 let mp=.07957747154594767*((1.-g2)/pow(1.-2.*g*angle+g2,1.5));
 let k=v.sunE*((v.ray*rp+v.mie*mp)/(v.ray+v.mie));
 let lin=pow(k*(1.-ext),vec3f(1.5))*mix(vec3f(1.),pow(k*ext,vec3f(.5)),clamp(pow(1.-v.sun.y,5.),0.,1.));
 let disc=smoothstep(.99995667694644844,.99997667694644844,angle)*meshParams.showSunDisc;
 let night=.1*ext+v.sunE*19000.*ext*disc;
 var col=(lin+night)*.04+vec3f(0.,.0003,.00075);
 if(direction.y>0.&&meshParams.cloudCoverage>0.){
   let elevation=mix(1.,.1,meshParams.cloudElevation);
   let uv=direction.xz/(direction.y*elevation)*.0002+meshParams.time*.0001;
   let cloudNoise=(fbm(uv*1000.)+.5*fbm(uv*2000.+3.7))*.5+.5;
   let t=1.-meshParams.cloudCoverage;
   let mask=smoothstep(t,t+.3,cloudNoise)*smoothstep(0.,.1+.2*meshParams.cloudElevation,direction.y);
   let daylight=max(0.,v.sun.y*2.);
   let influence=(angle*.5+.5)*.5;
   let cloud=mix(mix(vec3f(.3),vec3f(1.),daylight),lin*.04+1.,influence)*v.sunE*.00002;
   col=mix(col,cloud,mask*meshParams.cloudDensity);
 }
 return vec4f(aces(col),1.);
}`;function O(t,h,v,s){const c=Object.fromEntries([...M,"sx","sy","sz","cx","cy","cz","time"].map(a=>[a,0])),o={id:"r184-sky-scattering",version:1,attributes:["position"],maxDisplacement:0,side:"back",bindings:{schema:Object.fromEntries(Object.keys(c).map(a=>[a,"f32"])),values:c}},r=s?new t.RawMeshMaterial({...o,vertex:J,fragment:K,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}}):new t.RawMeshMaterial({...o,vertex:"// GLSL only",fragment:"// GLSL only",passes:{depth:"// GLSL only",shadow:"depth"}});if(r.depthWrite=!1,r.depthFunc="less-equal",!s){const a=(l,S)=>l.replaceAll("varying",S).replaceAll("uniform vec3 up;","const vec3 up=vec3(0.,1.,0.);").replace("uniform vec3 sunPosition;",`uniform float sx,sy,sz;
#define sunPosition vec3(sx,sy,sz)`).replace("uniform float cloudScale;","const float cloudScale=.0002;").replace("uniform float cloudSpeed;","const float cloudSpeed=.0001;");h.setMeshGLSL(r,{vertex:y+`layout(location=0) in vec3 position;uniform mat4 mvp;
`+a(v.vertexShader,"out").replace("modelMatrix * vec4( position, 1.0 )","vec4( position*450000., 1.0 )").replace("projectionMatrix * modelViewMatrix * vec4( position, 1.0 )","mvp*vec4(position,1.)"),fragment:y+`uniform float cx,cy,cz;out vec4 pixel;
`+Z+a(v.fragmentShader,"in").replace("cameraPosition","vec3(cx,cy,cz)").replace("gl_FragColor = vec4( texColor, 1.0 );","pixel=vec4(display(aces(texColor)),1.);").replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>",""),depth:y+"void main(){}",outputColorSpace:"display"})}return r}function Q(t,h,v,s){const c=new h.GridHelper(1e4,2,16777215,16777215),o=new t.BufferGeometry().setAttribute("position",new t.BufferAttribute(c.geometry.attributes.position.array,3));c.geometry.dispose(),c.material.dispose();const r=s?new t.RawMeshMaterial({id:"r184-sky-grid",version:1,attributes:["position"],maxDisplacement:0,primitiveTopology:"line-list",bindings:{schema:{unused:"f32"},values:{unused:0}},vertex:"@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f)->@builtin(position) vec4f{return meshClip(slot,p);}",fragment:"@fragment fn fragmentMain()->@location(0) vec4f{return vec4f(1.);}",passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}}):L(t,v,"r184-sky-grid",y+"layout(location=0) in vec3 position;uniform mat4 modelView,projectionGL;void main(){gl_Position=projectionGL*modelView*vec4(position,1.);}",y+"out vec4 pixel;void main(){pixel=vec4(1.);}",{primitiveMode:"line-list"});return r.depthFunc="less-equal",new t.Mesh(o,r)}async function Y({L:t,engine:h,backend:v,renderer:s,scene:c,camera:o,canvas:r,root:a,webgpuOriginal:l=!1,host:S,info:_,refresh:k}){const i=h==="three",z=!i&&v==="WebGPU",x=i?t:await import(a+"build/three.module.js"),[{Sky:C,SkyMesh:I},{OrbitControls:T},{GUI:B}]=await Promise.all([import(a+"examples/jsm/objects/"+(i&&l?"SkyMesh.js":"Sky.js")),import(a+"examples/jsm/controls/OrbitControls.js"),import(a+"examples/jsm/libs/lil-gui.module.min.js")]),n=i?o:new x.PerspectiveCamera(60,1,100,2e6);n.position.set(0,100,2e3);const g=new T(n,r);g.enableZoom=!1,g.enablePan=!1;const m=i?l?new I:new C:new t.Mesh(new t.BoxGeometry(1,1,1),O(t,s,C.SkyShader,z));m.scale.setScalar(45e4);const w=l?null:i?new t.GridHelper(1e4,2,16777215,16777215):Q(t,x,s,z);w&&c.add(w),c.add(m),i&&(s.toneMapping=x.ACESFilmicToneMapping);const f=Object.fromEntries(F.map(([e,u])=>[e,u])),b=new B({container:S}),p=m.material.bindings?.values;let P=0;const d=new x.Vector3;function E(){i||(o.position.set(n.position.x,n.position.y,n.position.z),o.quaternion.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w),p.cx=o.position.x,p.cy=o.position.y,p.cz=o.position.z)}function j(){if(d.setFromSphericalCoords(1,(90-f.elevation)*Math.PI/180,f.azimuth*Math.PI/180),i){const e=l?m:m.material.uniforms;for(const u of M)u!=="exposure"&&(e[u].value=f[u]);e.sunPosition.value.copy(d),s.toneMappingExposure=f.exposure}else{for(const e of M)p[e]=Number(f[e]);p.sx=d.x,p.sy=d.y,p.sz=d.z}k?.()}let N;for(const[e,u,q,W,H,A]of F){const D=e.startsWith("cloud")?N??=b.addFolder("Clouds"):b,V=(q===void 0?D.add(f,e):D.add(f,e,q,W,H)).onChange(j);A&&V.name(A),V.domElement.dataset.sky=e}g.addEventListener("change",()=>{E(),k?.()}),E(),j(),_.textContent="Preetham 大气 · 11 项天空/云层参数 · 拖动切换视角";const R=performance.now();function G(e){P=e,i?l||(m.material.uniforms.time.value=e):p.time=e}function U(){const e=s._nodes.nodeFrame;e.time=P,e.frameId++,s.info.reset(),s.render(c,o)}return{pose:e=>G(e/60),advance(e,u){G(u?(e-(l?R:0))/1e3:P+1/60)},resized(){i||(n.aspect=o.aspect,n.updateProjectionMatrix())},...i&&l?{render:U}:{},report:()=>({sky:{...f},sun:d.toArray(),eye:n.position.toArray(),seconds:P}),dispose(){g.dispose(),b.destroy(),w?.geometry.dispose(),w?.material.dispose(),m.geometry.dispose(),m.material.dispose()}}}export{Y as createAtmosphere};
