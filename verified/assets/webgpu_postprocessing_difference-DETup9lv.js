import{S as b}from"./SceneDraws-BkFdy3fW.js";import{C as y,P as k,f as P,M as L}from"./NodeFrame-8Y1OJTOB.js";import{T as S}from"./Texture-CJaQm7iS.js";import{B as C}from"./BoxGeometry-Ct-UkDUK.js";import{W as E}from"./WebGPURenderer-DDGSPhuO.js";import{O as z}from"./OrbitControls-4r2E7iyD.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";const g="vec3f(.2126,.7152,.0722)",s=new y(296930),M="vec3f("+[s.r,s.g,s.b].join(",")+")",B=`
fn effect(p:vec2i)->vec4f {
  let raw=textureLoad(src0,p,0).rgb;
  // r184 linear Fog uses view Z with smoothstep, not distance from the
  // camera along the off-axis ray. Apply it before the previous-frame copy.
  let d=textureLoad(src2,p,0);
  let distance=100./(100.-99.*d);
  let fogged=mix(raw,${M},smoothstep(7.,25.,distance));
  // Both operands must have the same half-float storage precision. Otherwise
  // the 1000x difference also amplifies pure quantization in a static pixel.
  let current=vec3f(unpack2x16float(pack2x16float(fogged.rg)),unpack2x16float(pack2x16float(vec2f(fogged.b,0.))).x);
  let previous=select(vec3f(0.),textureLoad(src1,p,0).rgb,passData[0].z>0.);
  let amount=clamp(dot(abs(previous-current),${g})*1000.,0.,3.);
  return vec4f(current,amount);
}`,D=`
fn effect(p:vec2i)->vec4f {
  let packed=textureLoad(src0,p,0);
  // Match r184's Neutral transform on the signed saturation result. The
  // engine's usual pre-map nonnegative clamp is not appropriate in this case.
  let rgb=mix(vec3f(dot(packed.rgb,${g})),packed.rgb,packed.a);
  let x=min(rgb.x,min(rgb.y,rgb.z));
  let c=rgb-select(.04,x-6.25*x*x,x<.08);
  let peak=max(c.x,max(c.y,c.z));
  if(peak<.76){return vec4f(c,1.);}
  let newPeak=1.-.0576/(peak-.52);
  return vec4f(mix(c*(newPeak/peak),vec3f(newPeak),1.-1./(1.+.15*(peak-newPeak))),1.);
}`;async function O(){const r=await fetch(new URL("../../reference/examples/textures/crate.gif",document.baseURI));if(!r.ok)throw new Error("Original crate texture failed to load");const t=await createImageBitmap(await r.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});try{const a=new OffscreenCanvas(t.width,t.height).getContext("2d");return a.drawImage(t,0,0),new S(a.getImageData(0,0,t.width,t.height))}finally{t.close()}}async function W(){const r=new URLSearchParams(location.search),t=document.querySelector("#speed"),f=document.querySelector("#speed-value");t.addEventListener("input",()=>{f.value=Number(t.value).toFixed(2)});const a=document.createElement("canvas");document.body.append(a);const o=new E({canvas:a,antialias:"none",postProcessing:{toneMapping:"none"}});await o.init();const c=new b;c.background=s;const i=new k(50,innerWidth/innerHeight,1,100);i.position.set(1,2,3);const n=new z(i,a);n.minDistance=2,n.maxDistance=10,n.enableDamping=!0,n.dampingFactor=.01,n.update();const m=e=>{e.buttons&&n.update()};a.addEventListener("pointermove",m);const d=new P({map:await O()}),p=new L(new C,d);c.add(p);const h=o.addPass({name:"difference-source-history",stage:"beforeToneMapping",reads:["color","history","depth"],writes:"differenceSource",execute({draw:e,historyValid:u}){e(B,[])}}),v=o.addPass({name:"difference-saturation",stage:"beforeToneMapping",reads:["differenceSource"],writes:"color",execute({draw:e}){e(D)}}),x=e=>{n.update(),p.rotation.y+=e*5*Number(t.value),o.render(c,i)},l=()=>{o.setDrawingBufferSize(innerWidth,innerHeight,devicePixelRatio),i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix()};if(addEventListener("resize",l),l(),!r.has("paused")){let e=null;o.setAnimationLoop(u=>{if(document.hidden){e=null;return}const w=e===null?0:(u-e)/1e3;e=u,x(w)})}addEventListener("pagehide",()=>{removeEventListener("resize",l),a.removeEventListener("pointermove",m),n.dispose(),v(),h(),d.map?.dispose(),d.dispose(),p.geometry.dispose(),o.dispose()},{once:!0})}W().catch(r=>{document.getElementById("info").textContent="WebGPU initialization failed: "+String(r),console.error(r)});
