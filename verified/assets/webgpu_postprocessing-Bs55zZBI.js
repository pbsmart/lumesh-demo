import{S as v}from"./SceneDraws-BkFdy3fW.js";import{C as m,R as h,P as u,M as x,B as w,a as g}from"./NodeFrame-8Y1OJTOB.js";import{G as b}from"./Group-DVsby_7T.js";import{W as M}from"./WebGPURenderer-DDGSPhuO.js";import"./Texture-CJaQm7iS.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";const P=new m(13421772).r,y=new m(1118481).r,d=new h({id:"r184-post-phong-fog",version:1,attributes:["position"],maxDisplacement:0,bindings:{schema:{projection:"mat4x4f"},values:{projection:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}},vertex:`
 struct V { @builtin(position) clip:vec4f,@location(0) viewPos:vec3f }
 @vertex fn vertexMain(@location(0) p:vec3f,@builtin(instance_index) i:u32)->V {
    let w=meshObjects[i].model*vec4f(p,1.);
    let v=w-vec4f(0.,0.,400.,0.);
    return V(meshParams.projection*v,v.xyz);
 }`,fragment:`
 @fragment fn fragmentMain(i:V)->@location(0) vec4f {
  let n=normalize(-cross(dpdx(i.viewPos),dpdy(i.viewPos)));
  let v=normalize(-i.viewPos);
  let l=normalize(vec3f(1.));
  let h=normalize(l+v);
  let nh=clamp(dot(n,h),0.,1.);let vh=clamp(dot(v,h),0.,1.);
  let f=exp2((-5.55473*vh-6.98316)*vh);
  let fresnel=${y}*(1.-f)+f;
  let direct=3.*clamp(dot(n,l),0.,1.);
  let diffuse=(direct+${P})*.3183098862;
  let spec=direct*fresnel*.25*(16.*.3183098862)*pow(nh,30.);
  return vec4f(vec3f((diffuse+spec)*(1.-smoothstep(1.,1000.,-i.viewPos.z))),1.);
 }`,passes:{depth:"@fragment fn fragmentMain() {}",shadow:"depth"}});function z(){const s=[],t=[];for(let r=0;r<=4;r++)for(let o=0;o<=4;o++){const c=r/4*Math.PI,i=o/4*(2*Math.PI),n=Math.sin(c);if(s.push(-Math.cos(i)*n,Math.cos(c),Math.sin(i)*n),o<4&&r<4){const l=5*r+o,p=l+1,f=l+5,e=f+1;r>0&&t.push(p,l,e),r<3&&t.push(l,f,e)}}return new w().setAttribute("position",new g(new Float32Array(s),3)).setIndex(t)}const L=`
fn effect(p:vec2i)->vec4f {
 let c=textureLoad(src0,p,0);
 let tex=vec2f(p)+.5;
 let cs=cos(1.57);let sn=sin(1.57);
 let point=vec2f(cs*tex.x-sn*tex.y,sn*tex.x+cs*tex.y)*.3;
 return vec4f(vec3f((c.r+c.g+c.b)/3.*10.-5.+sin(point.x)*sin(point.y)*4.),c.a);
}`,S=`
fn tap(p:vec2f)->vec4f {
 let lo=vec2i(floor(p));let hi=vec2i(textureDimensions(src0))-1;let f=fract(p);
 let a=textureLoad(src0,clamp(lo,vec2i(0),hi),0);
 let b=textureLoad(src0,clamp(lo+vec2i(1,0),vec2i(0),hi),0);
 return mix(a,b,f.x);
}
fn effect(p:vec2i)->vec4f {
 let dx=vec2f(f32(textureDimensions(src0).x)*.001,0.);
 let a=tap(vec2f(p)+dx);let b=textureLoad(src0,p,0);let c=tap(vec2f(p)-dx);
 return vec4f(a.r,b.g,c.b,b.a);
}`;async function j(){new URLSearchParams(location.search);const s=document.querySelector("canvas"),t=new M({canvas:s,antialias:"none",culling:"frustum",postProcessing:{toneMapping:"none"}});await t.init();const r=z(),o=new b,c=new v,i=new u(70,innerWidth/innerHeight,1,1e3);c.background=new m(0),c.add(o),i.position.z=400;const n=Math.random;for(let e=0;e<100;e++){const a=new x(r,d);a.position.set(n()-.5,n()-.5,n()-.5).normalize().multiplyScalar(n()*400),a.rotation.set(n()*2,n()*2,n()*2),a.scale.setScalar(n()*50),o.add(a)}const l=[t.addPass({name:"r184-dot-screen",stage:"beforeToneMapping",reads:["color"],writes:"dotColor",execute({draw:e}){e(L)}}),t.addPass({name:"r184-rgb-shift",stage:"beforeToneMapping",reads:["dotColor"],writes:"color",execute({draw:e}){e(S)}})],p=()=>{t.setDrawingBufferSize(innerWidth,innerHeight,devicePixelRatio),i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix()},f=(e=1)=>{for(let a=0;a<e;a++)o.rotation.x+=.005,o.rotation.y+=.01;d.bindings.values.projection=Array.from(i.projectionMatrix.elements),t.render(c,i)};p(),addEventListener("resize",p),t.setAnimationLoop(()=>f()),addEventListener("pagehide",()=>{l.reverse().forEach(e=>e()),r.dispose(),d.dispose(),t.dispose(),removeEventListener("resize",p)},{once:!0})}j().catch(s=>{document.querySelector("#info").textContent=String(s),console.error(s)});
