import{S}from"./SceneDraws-BkFdy3fW.js";import{C as P,R as V,P as A,c as m,M as q,B,a as M}from"./NodeFrame-8Y1OJTOB.js";import{W as C}from"./WebGPURenderer-DDGSPhuO.js";import{O as D}from"./OrbitControls-4r2E7iyD.js";import{g as E}from"./lil-gui.module.min-DqZR5HPe.js";import"./Texture-CJaQm7iS.js";import"./ShadowViews-DR6ZctPN.js";import"./leafVelocity-CfzvE1rK.js";function H(){const i=new B,p=new Float32Array(257*33*3),x=new Float32Array(p.length),v=new Uint16Array(256*32*6),a=new m,u=new m,t=new m,n=new m,g=new m,c=new m,f=new m,r=(e,l)=>{const o=2+Math.cos(1.5*e);l.set(o*.5*Math.cos(e),o*Math.sin(e)*.5,Math.sin(1.5*e)*.5)};let h=0;for(let e=0;e<=256;e++){const l=e/256*2*Math.PI*2;r(l,a),r(l+.01,u),g.subVectors(u,a),t.addVectors(u,a),n.crossVectors(g,t),t.crossVectors(n,g),n.multiplyScalar(1/Math.sqrt(n.lengthSq())),t.multiplyScalar(1/Math.sqrt(t.lengthSq()));for(let o=0;o<=32;o++){const b=o/32*Math.PI*2,w=-.3*Math.cos(b),y=.3*Math.sin(b);c.set(a.x+(w*t.x+y*n.x),a.y+(w*t.y+y*n.y),a.z+(w*t.z+y*n.z)),f.subVectors(c,a),f.multiplyScalar(1/Math.sqrt(f.lengthSq())),p.set([c.x,c.y,c.z],h),x.set([f.x,f.y,f.z],h),h+=3}}h=0;for(let e=1;e<=256;e++)for(let l=1;l<=32;l++){const o=33*(e-1)+l-1,b=33*e+l-1;v.set([o,b,o+1,b,b+1,o+1],h),h+=6}return i.setAttribute("position",new M(p,3)).setAttribute("normal",new M(x,3)).setIndex(new M(v,1))}const R=new P(15198183).r,z=new P(1118481).r,L=new V({id:"three-r184-sobel-blinn",version:1,attributes:["position","normal"],maxDisplacement:0,bindings:{schema:{eye:"vec3f"},values:{eye:[0,1,3]}},vertex:`
    struct V { @builtin(position) clip:vec4f, @location(0) pos:vec3f, @location(1) normal:vec3f }
    @vertex fn vertexMain(@location(0) p:vec3f,@location(2) n:vec4f,@builtin(instance_index) index:u32)->V {
      return V(meshClip(index,p),p,n.xyz);
    }`,fragment:`
    @fragment fn fragmentMain(i:V)->@location(0) vec4f {
      let delta=meshParams.eye-i.pos;
      let l=normalize(delta);
      let n=normalize(i.normal);
      let dotNL=clamp(dot(n,l),0.,1.);
      let dotNH=dotNL;
      let irradiance=20.*dotNL/max(dot(delta,delta),.01);
      // The point light rides on the camera: H=V=L. Use r184 Blinn-Phong conventions.
      let F=${z}+ (1.-${z})*exp2(-12.53789);
      let D=(16./3.14159265359)*pow(dotNH,30.);
      let diffuse=vec3f(1.,1.,0.)*(irradiance+${R})/3.14159265359;
      return vec4f(diffuse+vec3f(irradiance*F*.25*D),1.);
    }`,passes:{depth:"@fragment fn fragmentMain() {}",shadow:"depth"}}),W=`
fn effect(p:vec2i)->vec4f {
  let c=textureLoad(src0,p,0);
  return vec4f(vec3f(dot(c.rgb,vec3f(.2126,.7152,.0722))),c.a);
}`,k=`
fn tap(p:vec2f)->f32 {
  let hi=vec2i(textureDimensions(src0))-1;
  let b=vec2i(floor(p));let f=fract(p);
  let a=textureLoad(src0,clamp(b,vec2i(0),hi),0).r;
  let x=textureLoad(src0,clamp(b+vec2i(1,0),vec2i(0),hi),0).r;
  let y=textureLoad(src0,clamp(b+vec2i(0,1),vec2i(0),hi),0).r;
  let z=textureLoad(src0,clamp(b+1,vec2i(0),hi),0).r;
  return mix(mix(a,x,f.x),mix(y,z,f.x),f.y);
}
fn effect(p:vec2i)->vec4f {
  let d=vec2f(textureDimensions(src0))/passData[1].xy;
  let c=vec2f(p);
  let tl=tap(c+vec2f(-1.,-1.)*d);let t=tap(c+vec2f(0.,-1.)*d);let tr=tap(c+vec2f(1.,-1.)*d);
  let l=tap(c+vec2f(-1.,0.)*d);let r=tap(c+vec2f(1.,0.)*d);
  let bl=tap(c+vec2f(-1.,1.)*d);let b=tap(c+vec2f(0.,1.)*d);let br=tap(c+vec2f(1.,1.)*d);
  let x=-tl+tr-2.*l+2.*r-bl+br;
  let y=-tl-2.*t-tr+bl+2.*b+br;
  let g=clamp(length(vec2f(x,y)),0.,1.);
  // r184 writes Sobel G straight to its canvas without OutputPass. Undo our normal sRGB output transfer.
  let linear=select(pow((g+.055)/1.055,2.4),g/12.92,g<=.04045);
  return vec4f(vec3f(linear),1.);
}`;async function N(){const s=document.createElement("canvas");document.body.append(s);const d=new C({canvas:s,antialias:"none",postProcessing:{toneMapping:"none"}});await d.init();const i=new A(70,innerWidth/innerHeight,.1,100);i.position.set(0,1,3),i.lookAt(new m);const p=new D(i,s);p.enableZoom=!1,p.update();const x=r=>{r.buttons&&p.update()};s.addEventListener("pointermove",x);const v=new S;v.background=new P(0);const a=H();v.add(new q(a,L));const u={enable:!0},t=new E;let n=[];const g=()=>{for(const r of n.reverse())r();n=[],u.enable&&(n=[d.addPass({name:"r184-sobel-luminance",stage:"beforeToneMapping",reads:["color"],writes:"sobelLuminance",execute({draw:r}){r(W)}}),d.addPass({name:"r184-sobel-gradient",stage:"beforeToneMapping",reads:["sobelLuminance"],writes:"color",execute({draw:r}){r(k,[innerWidth*devicePixelRatio,innerHeight*devicePixelRatio])}})])};t.add(u,"enable").onChange(g),t.open(),g();const c=()=>{d.setDrawingBufferSize(innerWidth,innerHeight,devicePixelRatio),i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix()};addEventListener("resize",c),c();const f=()=>{L.bindings.values.eye=i.position.toArray(),d.render(v,i)};d.setAnimationLoop(f),addEventListener("pagehide",()=>{removeEventListener("resize",c),s.removeEventListener("pointermove",x);for(const r of n.reverse())r();p.dispose(),t.destroy(),a.dispose(),L.dispose(),d.dispose()},{once:!0})}N().catch(s=>{document.getElementById("error").textContent=String(s),console.error(s)});
