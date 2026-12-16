import{S as D}from"./SceneDraws-BkFdy3fW.js";import{B as U,a as s,P as _,C as I,R as O,M as T}from"./NodeFrame-8Y1OJTOB.js";import"./leafVelocity-CfzvE1rK.js";import{WebGLRenderer as J}from"./Lumesh.WebGL-BBtt0PNW.js";import{S as K}from"./stats.module--VATS4Kh.js";import"./ShadowViews-DR6ZctPN.js";import"./RenderTarget-3D02oGfi.js";const m=new URLSearchParams(location.search),v=m.has("manual")&&m.get("streams")==="float32",g=5e5*3,o=new Float32Array(g*3),c=new Int16Array(g*3),l=new Uint8Array(g*3);for(let e=0;e<o.length;e+=9){const n=Math.random()*800-400,a=Math.random()*800-400,t=Math.random()*800-400,z=n+Math.random()*12-6,A=a+Math.random()*12-6,S=t+Math.random()*12-6,h=n+Math.random()*12-6,u=a+Math.random()*12-6,f=t+Math.random()*12-6,q=n+Math.random()*12-6,L=a+Math.random()*12-6,C=t+Math.random()*12-6;o[e]=z,o[e+1]=A,o[e+2]=S,o[e+3]=h,o[e+4]=u,o[e+5]=f,o[e+6]=q,o[e+7]=L,o[e+8]=C;const F=q-h,P=L-u,N=C-f,R=z-h,W=A-u,G=S-f,y=P*G-N*W,x=N*R-F*G,w=F*W-P*R,b=1/(Math.sqrt(y*y+x*x+w*w)||1);for(let r=e;r<e+9;r+=3)c[r]=y*b*32767,c[r+1]=x*b*32767,c[r+2]=w*b*32767,l[r]=(n/800+.5)*255,l[r+1]=(a/800+.5)*255,l[r+2]=(t/800+.5)*255}const Q=new U().setAttribute("position",new s(o,3)).setAttribute("normal",v?new s(Float32Array.from(c,e=>e/32767),3):new s(c,3,!0)).setAttribute("color",v?new s(Float32Array.from(l,e=>e/255),3):new s(l,3,!0)),d=new _(27,innerWidth/innerHeight,1,3500);d.position.z=2750;const M=new D;M.background=new I(328965);const B=document.createElement("canvas"),j=document.querySelector("#container");j.append(B);const E=new K;j.append(E.dom);const i=new J({canvas:B,antialias:"none",canvasAntialias:m.has("manual")&&m.get("aa")==="off"?"none":"native",blendColorSpace:"display",culling:"none"});await i.init();const p=new O({id:"r184-normalized-integer-triangles",version:1,attributes:["position","color"],vertex:"// WebGL2 shader",fragment:"// WebGL2 shader",passes:{shadow:"depth",depth:"// no shadow"},side:"double",maxDisplacement:0,bindings:{schema:{cx:"f32",sx:"f32",cy:"f32",sy:"f32"},values:{cx:1,sx:0,cy:1,sy:0}}});p.depthFunc="less-equal";i.setMeshGLSL(p,{outputColorSpace:"display",vertexStreams:[{attribute:"position",location:0,components:3},{attribute:"color",location:1,components:3,format:v?void 0:"unorm8"},{attribute:"normal",location:2,components:3,format:v?void 0:"snorm16"}],vertex:`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
layout(location=2) in vec3 normal;
uniform mat4 mvp;
uniform float cx,sx,cy,sy;
out vec3 vColor,vNormal,vView;
vec3 rotate(vec3 p){
  vec3 q=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);
  return vec3(q.x,cx*q.y-sx*q.z,sx*q.y+cx*q.z);
}
void main(){
  gl_Position=mvp*vec4(position,1.);
  vNormal=normalize(rotate(normal));vColor=color;vView=vec3(0.,0.,2750.)-rotate(position);
}`,fragment:`#version 300 es
precision highp float;
in vec3 vColor,vNormal,vView;
out vec4 c;
vec3 irradiance(vec3 d,float intensity,vec3 n,vec3 v,vec3 albedo){
  float NL=clamp(dot(n,d),0.,1.);
  float nh=clamp(dot(n,normalize(d+v)),0.,1.);
  return intensity*NL*.3183098861837907*(albedo+vec3(.25*126.*pow(nh,250.)));
}
void main(){
  vec3 n=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
  vec3 diffuse=vColor*0.665387298282272;
  vec3 v=normalize(vView);
  vec3 rgb=.3183098861837907*0.6038273388553378*diffuse+
     irradiance(normalize(vec3(1.,1.,1.)),1.5,n,v,diffuse)+irradiance(vec3(0.,-1.,0.),4.5,n,v,diffuse);
  vec3 srgb=mix(pow(rgb,vec3(.41666))*1.055-.055,rgb*12.92,lessThanEqual(rgb,vec3(.0031308)));
  c=vec4(mix(srgb,vec3(5./255.),smoothstep(2000.,3500.,vView.z)),1.);
}`,depth:`#version 300 es
precision highp float;
void main(){}`});const H=new T(Q,p);M.add(H);function k(){d.aspect=innerWidth/innerHeight,d.updateProjectionMatrix(),i.setPixelRatio(devicePixelRatio),i.setSize(innerWidth,innerHeight)}k();addEventListener("resize",k);function V(){const e=Date.now()*.001,n=e*.25,a=e*.5;H.rotation.set(n,a,0);const t=p.bindings.values;t.cx=Math.cos(n),t.sx=Math.sin(n),t.cy=Math.cos(a),t.sy=Math.sin(a),i.render(M,d),E.update()}m.has("manual")?Object.assign(window,{uintFrame:V}):i.setAnimationLoop(V);
