import{S as H}from"./SceneDraws-BkFdy3fW.js";import{C as k,P as O,H as U,D as V,M as _,B as I,F as E,R as N}from"./NodeFrame-8Y1OJTOB.js";import"./leafVelocity-CfzvE1rK.js";import{O as T}from"./OrbitControls-4r2E7iyD.js";import{c as $,s as j}from"./multiple-canvas-dfg-DParmJWO.js";import{WebGLRenderer as J}from"./Lumesh.WebGL-BBtt0PNW.js";import"./ShadowViews-DR6ZctPN.js";import"./RenderTarget-3D02oGfi.js";function K(s){const e=Uint8Array.from(atob(s),a=>a.charCodeAt(0)),t=e.byteLength/2,i=new DataView(e.buffer),n=t/4,y=new Float32Array(n),x=new Float32Array(n);for(let a=0;a<n;a++)y[a]=i.getFloat32(a*4,!0),x[a]=i.getFloat32(t+a*4,!0);return{raw:e,geometry:new I().setAttribute("position",new E(y,3)).setAttribute("normal",new E(x,3))}}function Q(s){const e=t=>{t<0&&(t+=1),t>1&&(t-=1);const i=t<1/6?.5+.5*6*t:t<.5?1:t<2/3?.5+.5*6*(2/3-t):.5;return i<.04045?i*.0773993808:(i*.9478672986+.0521327014)**2.4};return s=(s%1+1)%1,new k().setRGB(e(s+1/3),e(s),e(s-1/3))}const R=`#version 300 es
precision highp float;
`,ee={baseR:"f32",baseG:"f32",baseB:"f32",eyeX:"f32",eyeY:"f32",eyeZ:"f32",yaw:"f32",sky:"f32",ground:"f32",light:"f32",roughness:"f32",metalness:"f32"},te=R+`
layout(location=0) in vec3 position;
uniform mat4 mvp;
uniform float yaw;
out vec3 world;
void main(){
 float c=cos(yaw),s=sin(yaw);
 world=vec3(c*position.x+s*position.z,position.y,-s*position.x+c*position.z);
 gl_Position=mvp*vec4(position,1.);
}`,ne=j.replace("const dfgStrip = array<vec2f,16>","const vec2 dfgStrip[16] = vec2[16]").replaceAll("vec2f","vec2"),oe=R+ne+`
in vec3 world;
uniform float baseR,baseG,baseB,eyeX,eyeY,eyeZ,sky,ground,light,roughness,metalness;
out vec4 pixel;
const float p=3.141592653589793;
vec2 splitSum(float x){
 x=clamp(x*16.-.5,0.,15.);
 int i=int(x);
 return mix(dfgStrip[i],dfgStrip[min(i+1,15)],fract(x));
}
vec3 encode(vec3 x){return mix(1.055*pow(x,vec3(.4166666667))-.055,12.92*x,lessThanEqual(x,vec3(.0031308)));}
void main(){
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 vec3 v=normalize(vec3(eyeX,eyeY,eyeZ)-world),l=normalize(vec3(1.)),h=normalize(l+v);
 float nv=clamp(dot(n,v),0.,1.),nl=clamp(dot(n,l),0.,1.),nh=clamp(dot(n,h),0.,1.),vh=clamp(dot(v,h),0.,1.);
 vec3 base=vec3(baseR,baseG,baseB),f0=mix(vec3(.04),base,metalness);
 float a=pow(roughness,4.),k=1.+nh*nh*(a-1.);
 float distribution=a/(p*k*k);
 float vis=.5/max(nl*sqrt(a+(1.-a)*nv*nv)+nv*sqrt(a+(1.-a)*nl*nl),1e-6);
 vec3 fresnel=mix(f0,vec3(1.),exp2((-5.55473*vh-6.98316)*vh));
 vec2 dv=splitSum(nv),dl=splitSum(nl);
 float loss=(1.-dv.x-dv.y)*(1.-dl.x-dl.y);
 vec3 fav=f0+(1.-f0)/21.;
 vec3 multi=(f0*dv.x+dv.y)*(f0*dl.x+dl.y)*fav*loss/(1.-loss*fav*fav+1e-6);
 vec3 diffuse=(1.-metalness)*base/p;
 float hemi=mix(ground,sky,.5+.5*n.y);
 pixel=vec4(encode(diffuse*hemi+light*nl*(diffuse+fresnel*(distribution*vis)+multi)),1.);
}`;function se(s,e,t,i){const n=new N({id:"r184-multiple-elements-webgl",version:1,attributes:["position"],vertex:"// WebGL2 GLSL entry",fragment:"// WebGL2 GLSL entry",passes:{depth:"// WebGL2 GLSL entry",shadow:"depth"},maxDisplacement:0,bindings:{schema:ee,values:{baseR:e.r,baseG:e.g,baseB:e.b,eyeX:0,eyeY:0,eyeZ:2,yaw:0,sky:t.color.r*t.intensity,ground:t.groundColor.r*t.intensity,light:i.color.r*i.intensity,roughness:.5,metalness:0}}});return s.setMeshGLSL(n,{vertex:te,fragment:oe,depth:R+"void main(){}",outputColorSpace:"display"}),n}async function ie(){const s=document.querySelector("#info"),e=document.querySelector("#c"),t=document.querySelector("#content"),i=new URLSearchParams(location.search),n=new J({canvas:e,canvasAntialias:i.has("single-sample")?"none":"native",blendColorSpace:"display"});await n.init();const y=e.getContext("webgl2"),x=new k(16777215),a=$.map(o=>K(o.packed).geometry),q=Array.from({length:40},(o,d)=>{const c=new H,w=document.createElement("div"),f=document.createElement("div");c.background=new k(14737632),w.className="list-item",f.setAttribute("aria-label","Orbit scene "+(d+1));const M=document.createElement("div");M.textContent="Scene "+(d+1),w.append(f,M),t.append(w);const l=new O(50,1,1,10);l.position.set(0,2*Math.cos(Math.PI/2),2);const p=new T(l,f);p.minDistance=2,p.maxDistance=5,p.enablePan=!1,p.enableZoom=!1;const C=Math.floor(Math.random()*a.length),r=Q(Math.random()),u=new U(11184810,4473924,3),h=new V(16777215,1.5);h.position.set(1,1,1),h.lookAt(0,0,0);const b=se(n,r,u,h),v=new _(a[C],b);return c.add(v),c.add(u),c.add(h),{scene:c,camera:l,controls:p,element:f,mesh:v}});let S=0,F=!0,L=0,g=0,m=0,B=[],z=[];const X=(o=Date.now()*.001)=>{const d=e.clientWidth,c=e.clientHeight;(d!==L||c!==g||devicePixelRatio!==m)&&(L=d,g=c,m=devicePixelRatio,n.setDrawingBufferSize(L,g,m)),e.style.transform=`translateY(${scrollY}px)`,n.clearCanvas(x),B=[],z=[];for(const[w,f]of q.entries()){const{scene:M,camera:l,element:p,mesh:C}=f;C.rotation.y=o;const r=p.getBoundingClientRect();if(r.bottom<=0||r.top>=g||r.right<=0||r.left>=L)continue;const u=Math.round(r.left*m),h=Math.round((g-r.bottom)*m),b=Math.round(r.width*m),v=Math.round(r.height*m),G=e.height-h-v,P=Math.max(u,0),W=Math.max(G,0),Y=Math.min(u+b,e.width)-P,Z=Math.min(G+v,e.height)-W;if(Y<=0||Z<=0)continue;const A=C.material.bindings.values;A.yaw=o,A.eyeX=l.position.x,A.eyeY=l.position.y,A.eyeZ=l.position.z,n.setCanvasViewport({x:u,y:G,width:b,height:v}).setScissor(P,W,Y,Z).render(M,l,f),B.push(w),z.push([u,G,b,v])}},D=()=>{if(F){F=!1,cancelAnimationFrame(S);for(const o of q)o.controls.dispose(),o.mesh.material.dispose();for(const o of a)o.dispose();n.dispose()}};if(!i.has("paused")){const o=()=>{if(F)try{n.deviceState==="ready"&&!y.isContextLost()&&X(),S=requestAnimationFrame(o)}catch(d){y.isContextLost()||n.deviceState==="lost"?S=requestAnimationFrame(o):(s.textContent=String(d),D())}};S=requestAnimationFrame(o)}window.addEventListener("pagehide",D,{once:!0})}ie().catch(s=>{const e=document.querySelector("#info");e&&(e.textContent="WebGL2 initialization failed: "+String(s))});
