const u=Array.from({length:9},(n,x)=>"b"+x),l=[...u,"px","py","pz","pw","cz"];async function D({L:n,engine:x,backend:j,root:S,renderer:h,scene:d,camera:m,info:z}){const c=x==="three",V=!c&&j==="WebGPU",b=await fetch(S+"examples/webgl_buffergeometry_attributes_none.html");if(!b.ok)throw Error("无法加载固定 r184 原始着色器");const O=new DOMParser().parseFromString(await b.text(),"text/html"),v=["vertexShader","fragmentShader"].map(e=>O.getElementById(e)?.textContent);if(!v[0]?.includes("gl_VertexID")||!v[1]?.includes("fColor"))throw Error("r184 着色器内容不符");const[w,g]=v,p=new n.BufferGeometry;p.setDrawRange(0,3e4),m.position.z=4,d.background=new n.Color(328965),c&&(d.fog=new n.Fog(328965,2e3,3500)),z.textContent="GPU 生成 10,000 个三角形 · 无顶点属性或索引缓冲";let o;if(c)o=new n.RawShaderMaterial({vertexShader:w,fragmentShader:g,glslVersion:n.GLSL3,side:n.DoubleSide,uniforms:{seed:{value:42}}});else if(V){const e=Object.fromEntries(l.map(i=>[i,"f32"])),t=Object.fromEntries(l.map(i=>[i,0]));o=new n.RawMeshMaterial({id:"r184-no-vertex-stream-wgsl",version:1,attributes:[],vertexID:!0,side:"double",maxDisplacement:0,bindings:{schema:e,values:t},passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"},vertex:`
struct VertexOut { @builtin(position) clip:vec4f, @location(0) rgb:vec3f }
fn hash(i:u32)->u32 {
  var x=i;
  x+=x<<10u; x^=x>>6u; x+=x<<3u; x^=x>>11u; x+=x<<15u;
  return x;
}
fn noise(a:u32,b:u32)->f32 {
  let m=hash(bitcast<u32>(f32(a))^hash(bitcast<u32>(f32(b))));
  return bitcast<f32>((m&0x007fffffu)|0x3f800000u)-1.0;
}
fn random3(lower:f32, upper:f32, i:u32)->vec3f {
  return vec3f(lower)+(upper-lower)*vec3f(noise(i,0u),noise(i,1u),noise(i,2u));
}
@vertex fn vertexMain(@builtin(vertex_index) id:u32)->VertexOut {
  let m=meshParams;
  let modelView=mat4x4f(vec4f(m.b0,m.b1,m.b2,0.),vec4f(m.b3,m.b4,m.b5,0.),
    vec4f(m.b6,m.b7,m.b8,0.),vec4f(0.,0.,-m.cz,1.));
  let projection=mat4x4f(vec4f(m.px,0.,0.,0.),vec4f(0.,m.py,0.,0.),vec4f(0.,0.,m.pz,-1.),vec4f(0.,0.,m.pw,0.));
  let p=random3(-1.,1.,id/3u)+random3(-1.,1.,id)*(1./64.);
  var clip=projection*(modelView*vec4f(p,1.));
  clip.z=(clip.z+clip.w)*.5;
  return VertexOut(clip,random3(.25,1.,id/3u));
}`,fragment:`@fragment fn fragmentMain(v:VertexOut)->@location(0) vec4f {
  return vec4f(pow((v.rgb+vec3f(.055))/1.055,vec3f(2.4)),1.);
}`})}else{const e=`#version 300 es
precision highp float; precision highp int;
`,t="mat4(px,0.,0.,0.,0.,py,0.,0.,0.,0.,pz,-1.,0.,0.,pw,0.)",i="mat4("+u.slice(0,3).join(",")+",0.,"+u.slice(3,6).join(",")+",0.,"+u.slice(6).join(",")+",0.,0.,0.,-cz,1.)",a=e+l.map(r=>"uniform float "+r+";").join("")+`
#define modelViewMatrix `+i+`
#define projectionMatrix `+t+`
`+w.replace(/uniform mat4 (modelViewMatrix|projectionMatrix);/g,""),f=Object.fromEntries(l.map(r=>[r,0]));o=new n.RawMeshMaterial({id:"r184-no-vertex-stream",version:1,attributes:["position"],side:"double",vertex:"// GLSL only",fragment:"// GLSL only",passes:{depth:"// GLSL only",shadow:"depth"},maxDisplacement:0,bindings:{schema:Object.fromEntries(l.map(r=>[r,"f32"])),values:f}}),h.setMeshGLSL(o,{vertex:a,fragment:`#version 300 es
`+g,depth:e+"void main(){}",outputColorSpace:"display",vertexID:!0})}const s=new n.Mesh(p,o);c&&(s.frustumCulled=!1),d.add(s);let M=0;function y(e){M=e,s.rotation.set(e/1e3*.25,e/1e3*.5,0)}return{advance(e,t){y(t?e:M+1e3/60)},pose(e){y(e*1e3/60)},render(){if(!c){s.updateMatrix();const e=s.matrix.elements,t=o.bindings.values,i=m.projectionMatrix.elements,{near:a,far:f}=m;for(let r=0;r<9;r++)t[u[r]]=e[Math.floor(r/3)*4+r%3];t.px=i[0],t.py=i[5],t.pz=-(f+a)/(f-a),t.pw=-2*f*a/(f-a),t.cz=m.position.z}h.render(d,m)},report:()=>({vertexCount:3e4,attributes:Object.keys(p.attributes),indexed:!!p.index,angles:[s.rotation.x,s.rotation.y]}),dispose(){p.dispose(),o.dispose()}}}export{D as createVertexID};
