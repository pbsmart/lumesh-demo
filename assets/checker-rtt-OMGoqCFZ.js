const y=14.333333333333334,F=Array.from({length:43},(s,m)=>(.39894*Math.exp(-.5*m*m/(y*y))/y).toPrecision(14)),V=`
fn shade(i:FragmentInput,p:Params)->vec4f{
 let uv=i.uv0*p.scale*2.;
 let cell=u32(floor(uv.x)+floor(uv.y));
 let c=f32(cell%2u);
 return vec4f(c,c,c,1.);
}`,T="fn targetUV(uv:vec2f)->vec2f{return vec2f(uv.x,1.-uv.y);}",$=T+`
const weights=array<f32,43>(${F.join(",")});
fn shade(i:FragmentInput,p:Params)->vec4f{
 let at=targetUV(i.uv0);
 let direction=vec2f(p.x,p.y)*p.amount/512.;
 var s=textureSampleLevel(target0,s0,at,0.)*weights[0];
 for(var j=1u;j<43u;j++){
    let delta=direction*f32(j);
    s+=(textureSampleLevel(target0,s0,at+delta,0.)+textureSampleLevel(target0,s0,at-delta,0.))*weights[j];
 }
 return s;
}`,z=T+`
fn shade(i:FragmentInput,_p:Params)->vec4f{
 return vec4f(textureSampleLevel(target0,s0,targetUV(i.uv0),0.).rgb,1.);
}`;async function A({L:s,engine:m,backend:N,renderer:l,scene:d,camera:i,root:j,host:U,info:C,refresh:k}){if(N!=="WebGPU")throw new Error("该案例需要 WebGPU 的 16 位浮点离屏纹理与 Mesh 采样，无 WebGL2 替代。");const E=m==="three",G={scale:"uv scale ( before rtt )",amount:"blur amount ( after rtt )",auto:"auto update"},t={scale:4,amount:.5,auto:!0};let g,b,x,w=0,v=null,h=0;i.position.z=1,d.background=new s.Color(0);const c=[],M=[],P=[];let S;function f(e,n,r){const o=new s.PlaneGeometry(n,n),a=new s.Mesh(o,r);a.frustumCulled=!1,e.add(a),M.push(r),P.push(o)}if(E){const[{checker:e,uv:n,uniform:r,convertToTexture:o},{gaussianBlur:a}]=await Promise.all([import(j+"build/three.tsl.js"),import(j+"examples/jsm/tsl/display/GaussianBlurNode.js")]);b=r(t.scale),x=r(t.amount),g=o(e(n().mul(b)),512,512);const p=new s.MeshBasicNodeMaterial;p.colorNode=a(g,x,20),f(d,1,p),S=()=>{const u=g.textureNeedsUpdate||t.auto;b.value=t.scale,x.value=t.amount,g.autoUpdate=t.auto,l.render(d,i),u&&(v=t.scale,w++),h=u?4:3}}else{for(let u=0;u<3;u++)c.push(new s.RenderTarget(512,512,{colors:["rgba16float"]}));const e=new s.OrthographicCamera(-1,1,1,-1,0,2);e.position.z=1;const n=[new s.Scene,new s.Scene,new s.Scene],r=new s.ShaderMaterial({fragmentShader:V,bindings:{schema:{scale:"f32"},values:{scale:t.scale}}}),o=(u,I,R)=>new s.ShaderMaterial({targetInputs:[u.textures[0]],fragmentShader:$,bindings:{schema:{x:"f32",y:"f32",amount:"f32"},values:{x:I,y:R,amount:t.amount}}}),a=o(c[0],1,0),p=o(c[1],0,1);f(n[0],2,r),f(n[1],2,a),f(n[2],2,p),f(d,1,new s.ShaderMaterial({targetInputs:[c[2].textures[0]],fragmentShader:z})),S=()=>{h=3;try{if(t.auto||v===null){if(r.bindings.values.scale=t.scale,l.setRenderTarget(c[0]),l.render(n[0],e),l.getTargetVersion(c[0].textures[0])?.version==null)throw Error("棋盘格离屏 pass 未写入");v=t.scale,w++,h++}a.bindings.values.amount=p.bindings.values.amount=t.amount;for(const u of[1,2])l.setRenderTarget(c[u]),l.render(n[u],e)}finally{l.setRenderTarget(null)}l.render(d,i)}}for(const[e,n,r]of[["scale",1,10],["amount",0,2],["auto"]]){const o=document.createElement("label"),a=document.createElement("input");o.dataset.checker=e,o.append(document.createTextNode(G[e]),a),e==="auto"?(a.type="checkbox",a.checked=t.auto):Object.assign(a,{type:"number",step:"any",min:String(n),max:String(r),value:String(t[e])}),a.addEventListener("change",()=>{e==="auto"?t.auto=a.checked:t[e]=Math.max(n,Math.min(r,Number.isFinite(a.valueAsNumber)?a.valueAsNumber:t[e])),e!=="auto"&&(a.value=String(t[e])),k()}),U.append(o)}return C.textContent="512×512 半浮点棋盘格 · 水平及垂直高斯模糊 · 自动更新可冻结棋盘格",{advance(){},pose(){},seek(){k()},resized(){i.left=-i.aspect,i.right=i.aspect,i.updateProjectionMatrix()},render:S,report:()=>({checker:{...t,bakedScale:v,writes:w,passes:h,side:512,filterTaps:85}}),dispose(){for(const e of c)e.dispose();for(const e of M)e.dispose();for(const e of P)e.dispose()}}}export{A as createCheckerRtt};
