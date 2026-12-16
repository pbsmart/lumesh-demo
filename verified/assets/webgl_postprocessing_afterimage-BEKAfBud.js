import{S as g,M as v}from"./SceneDraws-BkFdy3fW.js";import{P as w,C as h,M as x}from"./NodeFrame-8Y1OJTOB.js";import{B as y}from"./BoxGeometry-Ct-UkDUK.js";import{W as b}from"./WebGPURenderer-DDGSPhuO.js";import{g as M}from"./lil-gui.module.min-DqZR5HPe.js";import"./Texture-CJaQm7iS.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";const P=`
fn effect(p:vec2i)->vec4f {
  let old=select(vec4f(0.),textureLoad(src1,p,0),passData[0].z>0.);
  if(passData[1].y==0.) { return old; } // Original bypass stops writing to AfterimagePass's history.
  let damped=old*(passData[1].x*select(vec4f(0.),vec4f(1.),old>vec4f(.1)));
  return max(textureLoad(src0,p,0),damped);
}`,L=`
fn effect(p:vec2i)->vec4f {
  if(passData[1].x==0.) { return textureLoad(src0,p,0); }
  return textureLoad(src1,p,0);
}`;async function z(){const t=document.createElement("canvas");document.body.append(t);const e=new b({canvas:t,antialias:"none",postProcessing:{toneMapping:"none"}});await e.init();const n=new w(70,innerWidth/innerHeight,1,1e3);n.position.z=400;const s=new g;s.background=new h(0);const p=new y(150,150,150,2,2,2),m=new v,i=new x(p,m);s.add(i);const a={damp:.96,enable:!0},c=new M({title:"Damp setting"});c.add(a,"damp",0,1).step(.001),c.add(a,"enable");const l=e.addPass({name:"r184-afterimage-history",stage:"beforeToneMapping",reads:["color","history"],writes:"r184Accumulation",execute({draw:r,historyValid:o}){r(P,[a.damp,a.enable?1:0,o?1:0])}}),u=e.addPass({name:"r184-afterimage-output",stage:"beforeToneMapping",reads:["color","r184Accumulation"],writes:"color",execute({draw:r}){r(L,[a.enable?1:0])}}),f=(r=1)=>{for(let o=0;o<r;o++)i.rotation.x+=.005,i.rotation.y+=.01,e.render(s,n)},d=()=>{n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),e.setDrawingBufferSize(innerWidth,innerHeight,devicePixelRatio)};addEventListener("resize",d),d(),e.setAnimationLoop(()=>f()),addEventListener("pagehide",()=>{removeEventListener("resize",d),c.destroy(),u(),l(),p.dispose(),m.dispose(),e.dispose()},{once:!0})}z().catch(t=>{document.getElementById("error").textContent=String(t),console.error(t)});
