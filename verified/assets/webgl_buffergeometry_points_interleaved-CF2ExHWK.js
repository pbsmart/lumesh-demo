import{S as z}from"./SceneDraws-BkFdy3fW.js";import{I as m,d as f,B as C,P,C as G,R as M,M as F}from"./NodeFrame-8Y1OJTOB.js";import"./leafVelocity-CfzvE1rK.js";import{WebGLRenderer as A}from"./Lumesh.WebGL-BBtt0PNW.js";import{S as D}from"./stats.module--VATS4Kh.js";import"./ShadowViews-DR6ZctPN.js";import"./RenderTarget-3D02oGfi.js";const u=5e5,s=1e3,l=new ArrayBuffer(u*16),h=new Float32Array(l),w=new Uint8Array(l),B=e=>e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4);for(let e=0;e<u;e++){const x=e*4,L=e*16+12;for(let n=0;n<3;n++){const v=Math.random()*s-s/2;h[x+n]=v,w[L+n]=255*B(v/s+.5)}}const a=new m(new f(h,4),3,0),t=new m(new f(w,16),3,12,!0),R=new C().setAttribute("position",a).setAttribute("color",t),g=document.querySelector("#container"),S=document.createElement("canvas");g.append(S);const b=new D;g.append(b.dom);const o=new A({canvas:S,antialias:"none",blendColorSpace:"display",culling:"none"});await o.init();const r=new P(27,innerWidth/innerHeight,5,3500);r.position.z=2750;const p=new z;p.background=new G(328965);const i=new M({id:"r184-points-interleaved",version:1,attributes:["position","color"],maxDisplacement:0,vertex:"// WebGL2-only GLSL",fragment:"// WebGL2-only GLSL",passes:{shadow:"depth",depth:"// no shadow pass"},bindings:{schema:{pixelSize:"f32",viewScale:"f32"},values:{pixelSize:15,viewScale:1}}});i.depthFunc="less-equal";o.setMeshGLSL(i,{primitiveMode:"points",vertexStreams:"point16-rgb8",outputColorSpace:"display",vertex:`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 color;
uniform mat4 modelView,projectionGL;
uniform float pixelSize,viewScale;
out vec3 vColor;
out float vFogDepth;
void main(){
  vec4 viewPosition=modelView*vec4(position,1.);
  gl_Position=projectionGL*viewPosition;
  vFogDepth=-viewPosition.z;
  gl_PointSize=pixelSize*(viewScale/vFogDepth);
  vColor=color;
}`,fragment:`#version 300 es
precision highp float;
in vec3 vColor;
in float vFogDepth;
out vec4 c;
void main(){
  vec3 srgb=mix(pow(vColor,vec3(.41666))*1.055-.055,vColor*12.92,lessThanEqual(vColor,vec3(.0031308)));
  c=vec4(mix(srgb,vec3(5./255.),smoothstep(2000.,3500.,vFogDepth)),1.);
}`,depth:`#version 300 es
precision highp float;
void main(){}`});const c=new F(R,i);p.add(c);function y(){const e=devicePixelRatio;r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix(),o.setPixelRatio(e),o.setSize(innerWidth,innerHeight),i.bindings.values.pixelSize=15*e,i.bindings.values.viewScale=innerHeight*.5}y();addEventListener("resize",y);function d(){const e=Date.now()*.001;c.rotation.x=e*.25,c.rotation.y=e*.5,o.render(p,r),b.update()}new URLSearchParams(location.search).has("manual")?Object.assign(window,{pointsFrame:d,pointsInput:()=>({bytes:l.byteLength,sameBacking:a.array.buffer===t.array.buffer,position:[a.data.stride*4,a.offset*4],color:[t.data.stride,t.offset,t.normalized]})}):o.setAnimationLoop(d);
