const h=`
void main(){
  vec4 shaded=vec4(vColor);
  shaded.r+=sin(vPosition.x*10.0+time)*0.5;
  FRAG=shaded;
}`,C=`
precision mediump float;
precision mediump int;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
attribute vec3 position;
attribute vec4 color;
varying vec3 vPosition;
varying vec4 vColor;
void main(){
  vPosition=position;
  vColor=color;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}`,A=`
precision mediump float;
precision mediump int;
uniform float time;
varying vec3 vPosition;
varying vec4 vColor;
`+h.replace("FRAG","gl_FragColor"),G=`#version 300 es
precision mediump float;
precision mediump int;
uniform mat4 mvp;
layout(location=0) in vec3 position;
layout(location=1) in vec4 color;
out vec3 vPosition;
out vec4 vColor;
void main(){vPosition=position;vColor=color;gl_Position=mvp*vec4(position,1.0);}
`,M=`#version 300 es
precision mediump float;
precision mediump int;
uniform float time;
in vec3 vPosition;
in vec4 vColor;
out vec4 value;
`+h.replace("FRAG","value");function S({L:t,engine:w,backend:g,renderer:b,scene:m,camera:y,info:x}){const i=w==="three";if(!i&&g!=="WebGL2")throw Error("透明 RawShader 只验证 Lumesh WebGL2");x.textContent="raw shader · 双面透明三角形",m.background=new t.Color(1052688),y.position.z=2;let u=2771852407;const p=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,r=600,v=new Float32Array(r*3),s=new Uint8Array(r*4);for(let e=0;e<r;e++){for(let o=0;o<3;o++)v[e*3+o]=p()-.5;for(let o=0;o<4;o++)s[e*4+o]=p()*255}const n=new t.BufferGeometry;n.setAttribute("position",new t.Float32BufferAttribute(v,3)),n.setAttribute("color",i?new t.Uint8BufferAttribute(s,4,!0):new t.BufferAttribute(s,4,!0));const d={value:1},l=i?new t.RawShaderMaterial({vertexShader:C,fragmentShader:A,side:t.DoubleSide,transparent:!0,uniforms:{time:d}}):(()=>{const e=new t.RawMeshMaterial({id:"r184-raw-triangle-alpha",version:1,attributes:["position","color"],vertex:"// GLSL-only",fragment:"// GLSL-only",passes:{depth:"// GLSL-only",shadow:"depth"},maxDisplacement:0,side:"double",bindings:{schema:{time:"f32"},values:{time:1}}});return e.transparent=!0,e.depthWrite=!0,e.depthFunc="less-equal",b.setMeshGLSL(e,{vertex:G,fragment:M,allowAlphaBlend:!0,outputColorSpace:"display",depth:`#version 300 es
precision mediump float;void main(){}`}),e})(),f=new t.Mesh(n,l);m.add(f);let a=0;function c(e){a=e;const o=e*.005;f.rotation.y=e*5e-4,i?d.value=o:l.bindings.values.time=o}return c(0),{advance(e,o){c(o?performance.now():a+1e3/60)},pose(e){c(e*1e3/60)},report:()=>({faces:200,vertexCount:r,time:a*.005,angle:a*5e-4,rgbaType:"normalized uint8"}),dispose(){l.dispose(),n.dispose()}}}export{S as createRawTriangles};
