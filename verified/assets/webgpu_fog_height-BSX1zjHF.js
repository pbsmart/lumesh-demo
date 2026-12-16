import{S as w}from"./SceneDraws-BkFdy3fW.js";import{C as g,P as x,R as P,g as z,O as M,c as S}from"./NodeFrame-8Y1OJTOB.js";import{B as D}from"./BoxGeometry-Ct-UkDUK.js";import{W as L}from"./WebGPURenderer-DDGSPhuO.js";import{O as E}from"./OrbitControls-4r2E7iyD.js";import"./Texture-CJaQm7iS.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";const s=i=>{const t=new g(i);return[t.r,t.g,t.b]},W=`
struct V{@builtin(position) clip:vec4f,@location(0) world:vec3f,@location(1) normal:vec3f};
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(2) n:vec4f)->V{
  return V(meshClip(slot,p),(meshObjects[slot].model*vec4f(p,1.)).xyz,n.xyz);
}`,C=`
@fragment fn fragmentMain(p:V)->@location(0) vec4f{
  let eye=meshParams.eye-p.world;
  let n=normalize(p.normal);
  let v=normalize(eye);
  let l=normalize(vec3f(-1.,1.,1.));
  let h=normalize(l+v);
  const pi=3.141592653589793;
  let nl=clamp(dot(n,l),0.,1.);
  let nh=clamp(dot(n,h),0.,1.);
  let vh=clamp(dot(v,h),0.,1.);
  let f=mix(meshParams.specular,vec3f(1.),exp2((-5.55473*vh-6.98316)*vh));
  let blinn=f*(.25*16./pi)*pow(nh,30.);
  let lambert=meshParams.body/pi;
  let lit=2.*meshParams.sun*nl*(lambert+blinn)+meshParams.ambient*lambert;
  // r184 uses the distance below a Y threshold times view-space Z. This
  // specific scene fog is not an exponential world-ray integration.
  let viewZ=dot(-eye,meshParams.forward);
  let m=max(meshParams.height-p.world.y,0.)*viewZ*meshParams.density;
  let factor=1.-exp(-m*m);
  return vec4f(mix(lit,meshParams.fog,factor),1.);
}`;async function q(){const i=new URLSearchParams(location.search),t=document.createElement("canvas");document.body.append(t);const h=document.querySelector("#density"),f=document.querySelector("#height");for(const e of[h,f]){const o=()=>{document.querySelector("#"+e.id+"-value").value=e.value};o(),e.addEventListener("input",o)}const r=new L({canvas:t,antialias:i.has("single-sample")?"none":"msaa4",batching:"instance"});await r.init();const c=new w;c.background=new g(16768961);const a=new x(45,innerWidth/innerHeight,1,600);a.position.set(20,10,25);const n=new E(a,t);n.minDistance=7,n.maxDistance=100,n.maxPolarAngle=Math.PI/2,n.enableDamping=!0,n.update();const u=e=>{e.buttons&&n.update()};t.addEventListener("pointermove",u);const m=new P({id:"r184-height-fog-phong",version:1,vertex:W,fragment:C,attributes:["position","normal"],maxDisplacement:0,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"},bindings:{schema:{eye:"vec3f",forward:"vec3f",specular:"vec3f",body:"vec3f",sun:"vec3f",ambient:"vec3f",fog:"vec3f",density:"f32",height:"f32"},values:{eye:[20,10,25],forward:[0,0,-1],specular:s(1118481),body:s(13473178),sun:s(16761035),ambient:s(13421772),fog:s(16768961),density:.04,height:2}}}),v=new D(1,25,1),l=new z(v,m,100),d=new M;l.position.y=-10;for(let e=0;e<10;e++)for(let o=0;o<10;o++)d.position.set(-18+e*4,0,-18+o*4),d.updateMatrix(),l.setMatrixAt(e*10+o,d.matrix);c.add(l);const y=new S,b=()=>{n.update();const e=m.bindings.values;e.eye=a.position.toArray(),e.forward=a.getWorldDirection(y).toArray(),e.density=Number(h.value),e.height=Number(f.value),r.render(c,a)},p=()=>{r.setDrawingBufferSize(innerWidth,innerHeight,devicePixelRatio),a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()};addEventListener("resize",p),p(),i.has("paused")||r.setAnimationLoop(b),addEventListener("pagehide",()=>{removeEventListener("resize",p),t.removeEventListener("pointermove",u),n.dispose(),m.dispose(),v.dispose(),r.dispose()},{once:!0})}q().catch(i=>{document.querySelector("#info").textContent="WebGPU initialization failed: "+String(i),console.error(i)});
