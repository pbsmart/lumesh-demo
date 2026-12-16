import{S as R}from"./SceneDraws-BkFdy3fW.js";import{C as W,e as q}from"./NodeFrame-8Y1OJTOB.js";import{W as Z,C as E,a as z}from"./WebGPURenderer-DDGSPhuO.js";import{g as G}from"./lil-gui.module.min-DqZR5HPe.js";import"./Texture-CJaQm7iS.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";const h=16384,N=64,v=128,B=h*4,x=[{algo:1,span:128}],D=[];for(let o=2;o<=h;o*=2){D.push({algo:3,span:o});for(let a=o/2;a>1;a/=2)D.push({algo:4,span:a});if(!(o<=v)){x.push({algo:3,span:o});for(let a=o/2;a>v;a/=2)x.push({algo:4,span:a});x.push({algo:2,span:v})}}const T=`
 fn pair(id:u32,span:u32,flip:bool)->vec2u{
  let half=span/2u;let i=id%half;let base=(2u*id/span)*span;
  return vec2u(base+i,base+select(i+half,span-i-1u,flip));
 }`,O=`
 @group(0) @binding(0) var<storage,read> src:array<u32>;
 @group(0) @binding(1) var<storage,read_write> dst:array<u32>;
 @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) i:vec3u){dst[i.x]=src[i.x];}`,F=T+`
 @group(0) @binding(0) var<storage,read> src:array<u32>;
 @group(0) @binding(1) var<storage,read_write> dst:array<u32>;
 @group(0) @binding(2) var<uniform> info:vec4u;
 @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) i:vec3u){
  let p=pair(i.x,info.y,info.x==3u);let a=src[p.x];let b=src[p.y];
  dst[p.x]=min(a,b);dst[p.y]=max(a,b);
 }`,J=T+`
 @group(0) @binding(0) var<storage,read_write> data:array<u32>;
 @group(0) @binding(1) var<uniform> info:vec4u;
 var<workgroup> work:array<u32,128>;
 fn exchange(t:u32,span:u32,flip:bool){
  let p=pair(t,span,flip);let a=work[p.x];let b=work[p.y];work[p.x]=min(a,b);work[p.y]=max(a,b);
 }
 @compute @workgroup_size(64) fn main(@builtin(local_invocation_index) t:u32,@builtin(workgroup_id) g:vec3u){
  let base=g.x*128u;work[t*2u]=data[base+t*2u];work[t*2u+1u]=data[base+t*2u+1u];workgroupBarrier();
  if(info.x==1u){
   for(var h=2u;h<=128u;h*=2u){
    exchange(t,h,true);workgroupBarrier();
    for(var s=h/2u;s>1u;s/=2u){exchange(t,s,false);workgroupBarrier();}
   }
  }else{
   for(var s=128u;s>1u;s/=2u){exchange(t,s,false);workgroupBarrier();}
  }
  data[base+t*2u]=work[t*2u];data[base+t*2u+1u]=work[t*2u+1u];
 }`,K=`
 fn effect(p:vec2i)->vec4f {
  let dimensions=passData[0].xy;let side=dimensions.y*.5;
  let u=(vec2f(p)+.5-(dimensions-side)*.5)/side;
  if(any(u<vec2f(0.))||any(u>=vec2f(1.))){return textureLoad(src0,p,0);}
  let uv=vec2f(u.x,1.-u.y);
  let xy=vec2u(floor(uv*128.));
  let i=xy.y*128u+xy.x;
  let gray=1.-f32(bitcast<u32>(buffer0[min(i,16383u)]))/16384.;
  let mode=u32(passData[1].y);let h=u32(passData[1].z);let local=passData[1].w==1.;
  let highlight=passData[1].x==1. && select(mode!=0u,mode!=1u,local);
  if(highlight && h>1u){
   let left=i%h<h/2u;return vec4f(select(0.,gray,left),select(gray,0.,left),select(0.,1.,mode<=2u),1.);
  }
  return vec4f(vec3f(gray),1.);
 }`,Q=`
 @group(0) @binding(0) var<storage,read> src:array<u32>;
 @group(0) @binding(1) var<storage,read_write> dst:array<u32>;
 @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) i:vec3u){dst[i.x]=src[i.x];}`;function V(o){const a=Uint32Array.from({length:h},(s,c)=>c);for(let s=h;s>0;){const c=Math.floor(o()*s--);[a[s],a[c]]=[a[c],a[s]]}return a}function X(o,a,s,c){const u=s?x:D,l=new E(a),r=new E(a),n=new E(B),p=new R;p.background=new W(s?3223857:2171169);const e=new q(-1,1,1,-1,0,2);e.position.z=1;const f=t=>({access:"read",buffer:t}),w=t=>({access:"read_write",buffer:t}),d=(t,i)=>new z({code:O,bindings:[f(t),w(i)],workgroups:[h/N]}),k=d(l,r),_=d(n,r);let g=0,m=r,S=!1,b=null;const C=new Map;for(const t of u)for(const i of[r,n]){const y=i===r?n:r,A={access:"uniform",data:new Uint32Array([t.algo,t.span,0,0])},U=t.algo<=2;C.set(t.algo+":"+t.span+":"+ +(i===n),new z({code:U?J:F,bindings:U?[w(i),A]:[f(i),w(y),A],workgroups:[h/v]}))}const j=s?s?{algo:1,span:128}:{algo:3,span:2}:{algo:0,span:0},M=()=>u[g]??j,H=o.addPass({name:"r184-bitonic-display",stage:"beforeToneMapping",reads:["color"],writes:"color",buffers:[{buffer:r,offset:0,size:B}],execute:({draw:t})=>{const i=M();t(K,[Number(c()),i.algo,i.span,Number(s)])}}),P=()=>{S||o.render(p,e)},I=()=>b||(b=(async()=>{if(g===u.length)await o.computeBatch([k]),m=r,g=0;else{const t=u[g],y=[C.get(t.algo+":"+t.span+":"+ +(m===n))];t.algo>=3&&(m=m===r?n:r,s||(y.push(_),m=r)),s&&g+1===u.length&&m===n&&(y.push(_),m=r),await o.computeBatch(y),g++}P()})().finally(()=>{b=null}),b),L=new z({code:Q,bindings:[f(r),{access:"read_write",byteLength:B}],workgroups:[h/N]});return{draw:P,step:I,init:()=>o.computeBatch([k]),state:()=>({cursor:g,steps:u.length,info:M(),initial:[...a.slice(0,16)]}),read:async()=>new Uint32Array((await o.compute(L)).outputs[0]),dispose(){S=!0,H();for(const t of[...C.values(),k,_,L,l,r,n])t.dispose()}}}async function Y(){new URLSearchParams(location.search);const a=Array.from(document.querySelectorAll("canvas")).map(e=>new Z({canvas:e,antialias:"none",postProcessing:{toneMapping:"none"}}));await Promise.all(a.map(e=>e.init()));const s={"Display Mode":"Swap Zone Highlight"},c=new G,u=Math.random,l=a.map((e,f)=>X(e,V(u),f===0,()=>s["Display Mode"]!=="Elements"));await Promise.all(l.map(e=>e.init())),c.add(s,"Display Mode",["Elements","Swap Zone Highlight"]).onChange(()=>l.forEach(e=>e.draw()));const r=()=>{a.forEach(e=>e.setDrawingBufferSize(innerWidth*.5,innerHeight,devicePixelRatio)),l.forEach(e=>e.draw())},n=[];let p=!1;r(),addEventListener("resize",r),l.forEach((e,f)=>{const w=async()=>{if(!p)try{if(await e.step(),!p){const d=e.state();n[f]=window.setTimeout(w,d.cursor===d.steps?1e3:100)}}catch(d){p||console.error(d)}};w()}),addEventListener("pagehide",()=>{p=!0,removeEventListener("resize",r),n.forEach(clearTimeout),c.destroy(),l.forEach(e=>e.dispose()),a.forEach(e=>e.dispose())},{once:!0})}Y().catch(o=>{document.querySelector("#info").textContent=String(o),console.error(o)});
