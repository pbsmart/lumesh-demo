const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./OrbitControls-DyIUdgce.js","./RenderGraph-Yeo7haJY.js","./NodeFrame-riHJ82IR.js","./MathUtils-Bpj_h3C-.js","./leafVelocity-bNQiou-3.js","./Texture-NvG8xKjB.js"])))=>i.map(i=>d[i]);
import{_ as Q}from"./runner-DDBalNAy.js";import{h as L,b as ee,r as R,s as H,g as te,a as oe}from"./terrain-inputs-DN8TaiOR.js";import"./modulepreload-polyfill-B5Qt9EMX.js";function ne(e){const d=new e.ConeGeometry(20,100,3),u=d.attributes.position.array,l=d.attributes.normal.array;for(let t=0;t<u.length;t+=3){const h=Math.fround(u[t+1]+50),n=u[t+2];u[t+1]=Math.fround(h*Math.cos(Math.PI/2)-n),u[t+2]=Math.fround(h+n*Math.cos(Math.PI/2));const c=l[t+1],x=l[t+2];l[t+1]=Math.fround(c*Math.cos(Math.PI/2)-x),l[t+2]=Math.fround(c+x*Math.cos(Math.PI/2))}return d.attributes.position.needsUpdate=!0,d.attributes.normal.needsUpdate=!0,d}function re(e,d,u,l){d.setAttribute("color",new e.Float32BufferAttribute(d.attributes.normal.array,3));const t=Array.from({length:9},(i,a)=>"n"+a),h=Object.fromEntries(t.map(i=>[i,"f32"])),n=Object.fromEntries(t.map((i,a)=>[i,a%4===0?1:0])),c=`
struct NormalInput { @builtin(position) clip:vec4f, @location(0) localNormal:vec3f }
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(1) n:vec3f)->NormalInput {
  return NormalInput(meshClip(slot,p),n);
}`,x=`
@fragment fn fragmentMain(input:NormalInput)->@location(0) vec4f {
  let n=mat3x3f(${[0,3,6].map(i=>"vec3f("+t.slice(i,i+3).map(a=>"meshParams."+a).join(",")+")").join(",")})*input.localNormal;
  let c=vec3f(.5)+.5*normalize(n);
  return vec4f(select(pow((c+.055)/1.055,vec3f(2.4)),c/12.92,c<=vec3f(.04045)),1.);
}`,b=new e.RawMeshMaterial({id:l?"r184-terrain-oriented-cone-wgsl":"r184-terrain-oriented-cone",version:1,attributes:["position","color"],vertex:l?c:"// GLSL-only",fragment:l?x:"// GLSL-only",passes:{depth:l?"@fragment fn fragmentMain(){}":"// GLSL-only",shadow:"depth"},maxDisplacement:0,bindings:{schema:h,values:n}}),r=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec4 encodedNormal;
uniform mat4 mvp;
${t.map(i=>"uniform float "+i+";").join(`
`)}
out vec3 vNormal;
void main(){
  gl_Position=mvp*vec4(position,1.);
  vNormal=normalize(mat3(${t.join(",")})*encodedNormal.xyz);
}
`;l||u.setMeshGLSL(b,{vertex:r,fragment:`#version 300 es
precision highp float;
in vec3 vNormal;
out vec4 result;
void main(){
  vec3 c=vec3(.5)+.5*normalize(vNormal);
  result=vec4(mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,lessThanEqual(c,vec3(.04045))),1.);
}`,depth:`#version 300 es
precision highp float;void main(){}`});const S=new e.Matrix4,P=new e.Matrix3;return{material:b,update(i,a){a.updateWorldMatrix(!0,!1),S.multiplyMatrices(i.matrixWorldInverse,a.matrixWorld),P.getNormalMatrix(S);for(let s=0;s<9;s++)b.bindings.values[t[s]]=P.elements[s]}}}async function le({L:e,engine:d,backend:u,root:l,renderer:t,scene:h,camera:n,canvas:c,info:x,refresh:b}){const r=d==="three",O=!r&&u==="WebGPU",{OrbitControls:S}=r?await import(l+"examples/jsm/controls/OrbitControls.js"):await Q(()=>import("./OrbitControls-DyIUdgce.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),P=r?(await import(l+"examples/jsm/math/ImprovedNoise.js")).ImprovedNoise:void 0;x.textContent="terrain raycasting",h.background=new e.Color(12571109);const i=oe(),a=L(i,P),{sheet:s,c:Y}=ee(a,i,e),m=new S(n,c),j=a[128+128*R]+500;m.minDistance=1e3,m.maxDistance=1e4,m.maxPolarAngle=Math.PI/2,m.target.y=j,n.position.set(2e3,j+2e3,0),m.update();let f,y;if(r){f=new e.PlaneGeometry(H,H,R-1,R-1).rotateX(-Math.PI/2);for(let o=0;o<a.length;o++)f.attributes.position.array[3*o+1]=a[o]*10;y=new e.CanvasTexture(Y),y.colorSpace=e.SRGBColorSpace}else{const o=te(a);f=new e.BufferGeometry().setAttribute("position",new e.Float32BufferAttribute(o.positions,3)).setAttribute("uv",new e.Float32BufferAttribute(o.uv,2)).setIndex(o.indices);const p=new Uint8Array(s.data.length),w=s.width*4;for(let g=0;g<s.height;g++)p.set(s.data.subarray(w*g,w*(g+1)),w*(s.height-1-g));y=new e.Texture({width:s.width,height:s.height,data:p}),y.semantic="color",y.alphaWeightedMipmaps=!1}const A=new e.MeshBasicMaterial({map:y}),D=new e.Mesh(f,A);h.add(D);const C=r?new e.ConeGeometry(20,100,3).translate(0,50,0).rotateX(Math.PI/2):ne(e),F=r?null:re(e,C,t,O),v=new e.Mesh(C,r?new e.MeshNormalMaterial:F.material);h.add(v);const k=r?new e.Raycaster:null,J=r?null:new e.Scene().add(new e.Mesh(f,A)),G=r?null:new e.SceneWorld;G&&G.update(J);const U=new e.Vector3,T=new e.Vector3,X=new e.Vector3,z=new e.Vector3;function _(o,p,w){w.set(o.getX(p),o.getY(p),o.getZ(p))}let E=null;function I(){r?n.updateMatrixWorld():(n.updateWorldMatrix(!0,!1),F.update(n,v))}function Z(o){const p=c.getBoundingClientRect(),w=2*(o.clientX-p.left)/p.width-1,g=1-2*(o.clientY-p.top)/p.height;I();let M;if(r)k.setFromCamera(new e.Vector2(w,g),n),M=k.intersectObject(D)[0];else{const N=n.unproject(new e.Vector3(w,g,1));N&&(M=G.raycast(new e.Ray(n.position,N.sub(n.position).normalize()),{camera:n})[0])}if(M){if(r)z.copy(M.face.normal);else{const N=M.faceIndex*3,W=f.index.array,B=f.attributes.position;_(B,W[N],U),_(B,W[N+1],T),_(B,W[N+2],X),z.crossVectors(X.sub(T),U.sub(T)).normalize()}v.position.set(0,0,0),v.lookAt(z),v.position.copy(M.point),E={point:M.point.toArray(),normal:z.toArray(),face:M.faceIndex},I(),b()}}const K=()=>{I(),b()},$=m.zoomSpeed;let V;const q=o=>{m.zoomSpeed=$*(-10*Math.log(.95))*(o.deltaMode===2?100/Math.max(c.clientHeight,1):1),clearTimeout(V),V=setTimeout(()=>{m.zoomSpeed=$},0)};return r||c.addEventListener("wheel",q,{capture:!0,passive:!0}),m.addEventListener("change",K),c.addEventListener("pointermove",Z),I(),{advance(){I()},pose(){m.target.set(0,j,0),n.position.set(2e3,j+2e3,0),m.update(),E=null,v.position.set(0,0,0),v.rotation.set(0,0,0),I()},report:()=>({terrainTriangles:130050,textureSize:[s.width,s.height],terrainHit:E}),dispose(){clearTimeout(V),c.removeEventListener("pointermove",Z),c.removeEventListener("wheel",q,!0),m.dispose(),f.dispose(),A.dispose(),y.dispose(),C.dispose(),v.material.dispose()}}}export{le as createTerrainRaycast};
