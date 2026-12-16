import{S as y}from"./SceneDraws-BkFdy3fW.js";import{C as A,P as M,B as G,a as w,R as P,M as W}from"./NodeFrame-8Y1OJTOB.js";import"./leafVelocity-CfzvE1rK.js";import{WebGLRenderer as E}from"./Lumesh.WebGL-BBtt0PNW.js";import{O as q}from"./OrbitControls-4r2E7iyD.js";import"./ShadowViews-DR6ZctPN.js";import"./RenderTarget-3D02oGfi.js";const B=new URLSearchParams(location.search),C=B.get("t"),a=document.createElement("canvas"),F=document.querySelector("#status"),u=document.querySelector("#stats");document.body.prepend(a);const m=a.getContext("webgl2",{antialias:!1,depth:!0,alpha:!1,premultipliedAlpha:!0}),_=m?.getExtension("WEBGL_clip_cull_distance");if(!m||!_)F.textContent="WEBGL_clip_cull_distance not supported",u.hidden=!0;else{let h=function(){n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),o.setPixelRatio(devicePixelRatio),o.setSize(innerWidth,innerHeight)},f=function(){u.textContent=d?p.toFixed(1)+" ms":Math.round(1e3/Math.max(p,1))+" FPS"},v=function(e){x||=e,c&&(p=e-c),c=e,++S%15===0&&f(),L.update(),t.bindings.values.time=C===null?(e-x)/1e3:Number(C),o.render(s,n),requestAnimationFrame(v)};const o=new E({canvas:a,antialias:"none",blendColorSpace:"display"});await o.init(),m.enable(_.CLIP_DISTANCE0_WEBGL);const s=new y;s.background=new A(0);const n=new M(50,innerWidth/innerHeight,1,10);n.position.z=2;const L=new q(n,a),r=new G,l=600,g=new Float32Array(l*3),b=new Uint8Array(l*4);for(let e=0;e<l;e++){for(let i=0;i<3;i++)g[e*3+i]=Math.random()-.5;for(let i=0;i<4;i++)b[e*4+i]=Math.random()*255}r.setAttribute("position",new w(g,3)),r.setAttribute("color",new w(b,4,!0));const t=new P({id:"webgl-clip-cull-distance",version:1,attributes:["position","color"],vertex:"// This example requires native WebGL2 clip distance.",fragment:"// WebGPU is not declared or used in this example.",maxDisplacement:0,passes:{shadow:"depth",depth:"// no shadow pass in the example"},side:"double",bindings:{schema:{time:"f32"},values:{time:0}}});t.transparent=!0,t.blending="alpha",t.depthFunc="less-equal",t.depthWrite=!0,o.setMeshGLSL(t,{vertex:`#version 300 es
#extension GL_ANGLE_clip_cull_distance : require
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec4 color;
uniform mat4 mvp;
uniform float time;
out vec4 vColor;
void main() {
  vColor=color;
  gl_ClipDistance[0]=position.x-sin(time)*0.5;
  gl_Position=mvp*vec4(position,1.0);
}`,fragment:`#version 300 es
precision highp float;
in vec4 vColor;
out vec4 outColor;
void main(){outColor=vColor;}`,depth:`#version 300 es
precision highp float;
void main(){}`,outputColorSpace:"display",allowAlphaBlend:!0}),s.add(new W(r,t)),addEventListener("resize",h),h();let x=0,c=0,p=0,S=0,d=!1;u.onclick=()=>{d=!d,f()},requestAnimationFrame(v)}
