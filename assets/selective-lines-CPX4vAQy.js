import{raw as T}from"./indexed-wireframe-w3arDvnz.js";const k=`#version 300 es
precision highp float;
`,V=`attribute float visible;attribute vec3 vertColor;
varying float vVisible;varying vec3 vColor;
void main(){vColor=vertColor;vVisible=visible;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,E="varying float vVisible;varying vec3 vColor;void main(){if(vVisible>0.)gl_FragColor=vec4(vColor,1.);else discard;}",h=2e4;function G(o,r){o=(o%1+1)%1;const l=r<=.5?r*2:r+1-r,a=2*r-l;return[o+1/3,o,o-1/3].map(n=>(n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(l-a)*6*n:n<.5?l:n<2/3?a+(l-a)*6*(2/3-n):a))}function q(o,r,l,a){return l?new o.ShaderMaterial({vertexShader:V,fragmentShader:E}):a?new o.RawMeshMaterial({id:"r184-selective-lines",version:1,attributes:["position","color","uv"],maxDisplacement:0,primitiveTopology:"line-list",bindings:{schema:{unused:"f32"},values:{unused:0}},vertex:`
struct V{@builtin(position) pos:vec4f,@location(0) rgb:vec3f,@location(1) show:f32};
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(1) color:vec3f,@location(3) uvs:vec4f)->V{
  return V(meshClip(slot,p),color,uvs.x);
}`,fragment:`
@fragment fn fragmentMain(v:V)->@location(0) vec4f{
 if(v.show<=0.){discard;}
 let x=clamp(v.rgb,vec3f(0.),vec3f(1.));
 return vec4f(select(pow((x+.055)/1.055,vec3f(2.4)),x/12.92,x<=vec3f(.04045)),1.);
}`,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"}}):T(o,r,"r184-selective-lines",k+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 vertColor;
layout(location=2) in float visible;
uniform mat4 modelView,projectionGL;
`+V.slice(V.indexOf("varying")).replaceAll("varying","out").replace("projectionMatrix*modelViewMatrix","projectionGL*modelView"),k+`out vec4 pixel;
`+E.replaceAll("varying","in").replace("gl_FragColor","pixel"),{attributes:["position","color"],primitiveMode:"line-list",vertexStreams:[{attribute:"position",location:0,components:3},{attribute:"color",location:1,components:3},{attribute:"visible",location:2,components:1}]})}function H({L:o,engine:r,backend:l,renderer:a,scene:n,camera:U,info:B,host:N,seeded:D,refresh:O}){const p=r==="three",b=!p&&l==="WebGPU";let S=184;const M=D?()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296:Math.random,A=new Float32Array(h*6),x=new Float32Array(h*6),c=b?2:1,s=new Float32Array(h*2*c);for(let e=0;e<100;e++)for(let t=0;t<200;t++){const i=M()*Math.PI/50+e/100*Math.PI,j=M()*Math.PI/50+t/200*2*Math.PI,C=(e*200+t)*6;A.set([Math.sin(i)*Math.cos(j),Math.cos(i),Math.sin(i)*Math.sin(j)],C+3),x.set(G(i/Math.PI,.2),C),x.set(G(i/Math.PI,.7),C+3)}for(let e=0;e<s.length;e+=c)s[e]=1;const v=new o.BufferGeometry,w=(e,t,i)=>v.setAttribute(e,new o.BufferAttribute(t,i));w("position",A,3),w(p?"vertColor":"color",x,3);const P=b?"uv":"visible";w(P,s,c),v.computeBoundingSphere();const f=q(o,a,p,b);p||(f.depthFunc="less-equal");const m=p?new o.LineSegments(v,f):new o.Mesh(v,f);n.add(m),n.background=new o.Color(0),U.position.z=3.5;const u=document.createElement("a");u.href="https://callum.com",u.target="_blank",u.rel="noopener",u.textContent="原例作者",u.style.pointerEvents="auto";const d=document.createElement("div");d.className="method-options";function F(e,t){const i=document.createElement("button");i.type="button",i.textContent=e,i.onclick=t,d.append(i)}F("随机隐藏线段",()=>y(!1)),F("显示全部线段",()=>y(!0)),N.append(d);let g=0,I=0;function y(e){e&&(g=0);for(let t=0;t<s.length;t+=2*c)(e||M()>.75)&&(!e&&s[t]&&g++,s[t]=s[t+c]=Number(e));v.getAttribute(P).needsUpdate=!0,B.replaceChildren("1 次绘制 · 20,000 段 · 已隐藏 "+g.toLocaleString("en-US")+" · ",u),O?.()}y(!0);function _(e){I=e,m.rotation.set(e*.25,e*.5,0)}return{pose:e=>_(e/60),advance(e,t){_(t?Date.now()/1e3:I+1/60)},report:()=>({segments:h,hidden:g,rotation:[m.rotation.x,m.rotation.y],visibilityHash:s.reduce((e,t,i)=>i%c?e:Math.imul(e^t,16777619)>>>0,2166136261)}),dispose(){d.remove(),v.dispose(),f.dispose()}}}export{H as createSelectiveLines};
