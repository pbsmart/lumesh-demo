const l=`varying vec2 vUv;

			uniform float time;

			void main()	{

				vec2 p = - 1.0 + 2.0 * vUv;
				float a = time * 40.0;
				float d, e, f, g = 1.0 / 40.0 ,h ,i ,r ,q;

				e = 400.0 * ( p.x * 0.5 + 0.5 );
				f = 400.0 * ( p.y * 0.5 + 0.5 );
				i = 200.0 + sin( e * g + a / 150.0 ) * 20.0;
				d = 200.0 + cos( f * g / 2.0 ) * 18.0 + cos( e * g ) * 7.0;
				r = sqrt( pow( abs( i - e ), 2.0 ) + pow( abs( d - f ), 2.0 ) );
				q = f / r;
				e = ( r * cos( q ) ) - a / 2.0;
				f = ( r * sin( q ) ) - a / 2.0;
				d = sin( e * g ) * 176.0 + sin( e * g ) * 164.0 + r;
				h = ( ( f + d ) + a / 2.0 ) * g;
				i = cos( h + r * p.x / 1.3 ) * ( e + e + a ) + cos( q * g * 6.0 ) * ( r + h / 3.0 );
				h = sin( f * g ) * 144.0 - sin( e * g ) * 212.0 * p.x;
				h = ( h + ( f - e ) * q + sin( r - ( a + h ) / 7.0 ) * 10.0 + i / 4.0 ) * g;
				i += cos( h * 2.3 * sin( a / 350.0 - q ) ) * 184.0 * sin( q - ( r * 4.3 + a / 12.0 ) * g ) + tan( r * g + h ) * 184.0 * cos( r * g + h );
				i = mod( i / 5.6, 256.0 ) / 64.0;
				if ( i < 0.0 ) i += 4.0;
				if ( i >= 2.0 ) i = 4.0 - i;
				d = r / 350.0;
				d += sin( d * d * 8.0 ) * 0.52;
				f = ( sin( a * g ) + 1.0 ) / 2.0;
				gl_FragColor = vec4( vec3( f * i / 1.6, i / 2.0 + d / 13.0, i ) * d * p.x + vec3( i / 1.3 + d / 8.0, i / 2.0 + d / 18.0, i ) * d * ( 1.0 - p.x ), 1.0 );

			}`,x=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position,1.);}
`,y=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=2) in vec4 uv;
out vec2 vUv;
void main(){vUv=uv.xy;gl_Position=vec4(position,1.);}
`,w=`#version 300 es
precision highp float;
out vec4 value;
vec3 fromDisplay(vec3 rgb){
  vec3 c=clamp(rgb,0.,1.);
  return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,lessThanEqual(c,vec3(.04045)));
}
`+l.replace("varying vec2 vUv","in vec2 vUv").replace("gl_FragColor = vec4( vec3(","value = vec4( fromDisplay(vec3(").replace("1.0 - p.x ), 1.0 );","1.0 - p.x )), 1.0 );"),q=`
struct MonjoriVertex { @builtin(position) clip:vec4f, @location(0) uv:vec2f };
@vertex fn vertexMain(@location(0) p:vec3f,@location(3) uv:vec4f)->MonjoriVertex {
  return MonjoriVertex(vec4f(p.xy,0.,1.),uv.xy);
}`,M=`
fn decode(c:vec3f)->vec3f{
  let x=clamp(c,vec3f(0.),vec3f(1.));
  return select(pow((x+.055)/1.055,vec3f(2.4)),x/12.92,x<=vec3f(.04045));
}
@fragment fn fragmentMain(v:MonjoriVertex)->@location(0) vec4f {
  let p=-1.+2.*v.uv;
  let a=meshParams.time*40.;
  let g=1./40.;
  var e=400.*(p.x*.5+.5);
  var f=400.*(p.y*.5+.5);
  var i=200.+sin(e*g+a/150.)*20.;
  var d=200.+cos(f*g/2.)*18.+cos(e*g)*7.;
  let ri=i-e;let rd=d-f;
  let r=sqrt(ri*ri+rd*rd);
  let q=f/r;
  e=r*cos(q)-a/2.;
  f=r*sin(q)-a/2.;
  d=sin(e*g)*176.+sin(e*g)*164.+r;
  var h=((f+d)+a/2.)*g;
  i=cos(h+r*p.x/1.3)*(e+e+a)+cos(q*g*6.)*(r+h/3.);
  h=sin(f*g)*144.-sin(e*g)*212.*p.x;
  h=(h+(f-e)*q+sin(r-(a+h)/7.)*10.+i/4.)*g;
  i+=cos(h*2.3*sin(a/350.-q))*184.*sin(q-(r*4.3+a/12.)*g)+tan(r*g+h)*184.*cos(r*g+h);
  let cell=i/5.6;
  i=(cell-256.*floor(cell/256.))/64.;
  if (i<0.) { i+=4.; }
  if (i>=2.) { i=4.-i; }
  d=r/350.;
  d+=sin(d*d*8.)*.52;
  f=(sin(a*g)+1.)/2.;
  let rgb=vec3f(f*i/1.6,i/2.+d/13.,i)*d*p.x+vec3f(i/1.3+d/8.,i/2.+d/18.,i)*d*(1.-p.x);
  return vec4f(decode(rgb),1.);
}`;function b({L:o,engine:f,backend:p,renderer:g,scene:d,info:h}){const n=f==="three",r=!n&&p==="WebGPU",e=document.createElement("a");e.href="https://www.pouet.net/prod.php?which=52761",e.target="_blank",e.rel="noopener",e.textContent="Monjori by Mic",e.style.pointerEvents="auto",h.append("shader demo · ",e);const s=new o.PlaneGeometry(2,2),c={value:1},m={time:1},t=n?new o.ShaderMaterial({uniforms:{time:c},vertexShader:x,fragmentShader:l}):new o.RawMeshMaterial({id:r?"parity-monjori-webgpu":"parity-monjori-webgl2",version:1,attributes:["position","uv"],maxDisplacement:0,vertex:r?q:"// GLSL-only parity case",fragment:r?M:"// GLSL-only parity case",passes:{depth:r?"@fragment fn fragmentMain(){}":"// GLSL-only parity case",shadow:"depth"},bindings:{schema:{time:"f32"},values:m}});!n&&!r&&g.setMeshGLSL(t,{vertex:y,fragment:w,depth:`#version 300 es
precision highp float;
void main(){}
`}),d.add(new o.Mesh(s,t));let a=1;function v(i){a=i,n?c.value=i:t.bindings.values.time=i}return{advance(i,u){v(u?performance.now()/1e3:a+1/60)},pose(i){v(i/60)},report:()=>({time:a,effect:"Monjori"}),dispose(){s.dispose(),t.dispose()}}}export{b as createMonjori};
