import{R as o}from"./NodeFrame-8Y1OJTOB.js";import"./SceneDraws-BkFdy3fW.js";import"./leafVelocity-CfzvE1rK.js";import{s as f}from"./multiple-canvas-dfg-DParmJWO.js";const m=`
struct V{@builtin(position) clip:vec4f,@location(0) world:vec3f,@location(1) face:vec3f};
@vertex fn vertexMain(@builtin(instance_index) slot:u32,@location(0) p:vec3f,@location(2) f:vec4f)->V{
 return V(meshClip(slot,p),(meshObjects[slot].model*vec4f(p,1.)).xyz,f.xyz);
}`,c=f+`
fn dfg(c:f32)->vec2f {
 let q=clamp(c*16.-.5,0.,15.);
 let j=u32(q);
 return mix(dfgStrip[j],dfgStrip[min(15u,j+1u)],fract(q));
}
@fragment fn fragmentMain(p:V)->@location(0) vec4f{
 // The fixture is rigid and identity-model; analytic derivative normal only
 // falls back to the geometric face normal for nonfinite edge fragments.
 let raw=cross(dpdx(p.world),dpdy(p.world));
 let size=dot(raw,raw);
 let unitRaw=raw*inverseSqrt(max(1e-12,size));
 let n=select(p.face,select(-unitRaw,unitRaw,dot(unitRaw,p.face)>=0.),size>1e-12);
 let v=normalize(meshParams.eye-p.world);
 let l=normalize(meshParams.lightDirection);
 let h=normalize(v+l);
 let nl=clamp(dot(n,l),0.,1.);
 let nv=clamp(dot(n,v),0.,1.);
 let nh=clamp(dot(n,h),0.,1.);
 let vh=clamp(dot(v,h),0.,1.);
 let alpha=meshParams.roughness*meshParams.roughness;
 let a2=alpha*alpha;
 let d=nh*nh*(a2-1.)+1.;
 const pi=3.141592653589793;
 let distribution=a2/(pi*d*d);
 let vis=.5/max(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2),1e-6);
 let f0=mix(vec3f(.04),meshParams.base,meshParams.metalness);
 let fresnel=mix(f0,vec3f(1.),exp2((-5.55473*vh-6.98316)*vh));
 let dv=dfg(nv);
 let dl=dfg(nl);
 let lost=(1.-dv.x-dv.y)*(1.-dl.x-dl.y);
 let fav=f0+(1.-f0)/21.;
 let multi=(f0*dv.x+dv.y)*(f0*dl.x+dl.y)*fav*lost/(1.-lost*fav*fav+1e-6);
 let diffuse=meshParams.base*(1.-meshParams.metalness)/pi;
 let hemisphere=mix(meshParams.ground,meshParams.sky,clamp(.5+.5*n.y,0.,1.));
 let light=meshParams.lightColor*nl;
 return vec4f(hemisphere*diffuse+light*(diffuse+fresnel*distribution*vis+multi),1.);
}`;function u(i,s,r,a,e){const t=(l,n)=>[l.r*n,l.g*n,l.b*n];return new o({id:"r184-multiple-canvas-direct",version:1,vertex:m,fragment:c,attributes:["position","normal"],maxDisplacement:0,passes:{depth:"@fragment fn fragmentMain(){}",shadow:"depth"},bindings:{schema:{eye:"vec3f",base:"vec3f",roughness:"f32",metalness:"f32",sky:"vec3f",ground:"vec3f",lightDirection:"vec3f",lightColor:"vec3f"},values:{eye:[0,0,2],base:t(i,1),roughness:s,metalness:r,sky:t(e.color,e.intensity),ground:t(e.groundColor,e.intensity),lightDirection:a.position.toArray(),lightColor:t(a.color,a.intensity)}}})}export{u as r};
