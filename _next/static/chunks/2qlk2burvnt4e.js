(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,99150,e=>{"use strict";var t=e.i(32009);function o(e,o){let a=new t.Ox({roughness:.16,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMap:e,...o});return a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>",`vec3 k = gl_FragColor.rgb * 0.95;
       k = clamp((k * (2.51 * k + 0.03)) / (k * (2.43 * k + 0.59) + 0.14), 0.0, 1.0);
       gl_FragColor.rgb = pow(k, vec3(1.0 / 2.2));`)},a}function a(){let e=new t.Ow;return e.moveTo(47,33),e.lineTo(318,33),e.bezierCurveTo(398,33,457,98,457,180),e.bezierCurveTo(457,250,416,302,355,322),e.lineTo(463,479),e.lineTo(366,479),e.quadraticCurveTo(359,479,354,472),e.lineTo(196,247),e.lineTo(285,247),e.bezierCurveTo(330,247,358,221,358,183),e.bezierCurveTo(358,145,330,118,285,118),e.lineTo(114,118),e.quadraticCurveTo(107,118,103,112),e.getPoints(18)}e.s(["J",0,function(e,i,r){let n,s,l,c,v,d,f,h=((n=new t.P6).background=new t.Es(1706556),(s=(e,o,a,i,r,s,l)=>{let c=new t.kE(new t.CQ(i,r),new t.p$({color:new t.Es(s).multiplyScalar(l),side:t.Vs}));c.position.set(e,o,a),c.lookAt(0,0,0),n.add(c)})(0,9,3,9,5,0xffffff,6),s(-9,2,3,3,11,0xe3b4ff,8),s(9,1,1,3,11,0x9a6dff,9),s(0,1,-9,14,8,0xd98cff,4),s(3,-8,4,9,4,8006624,3),s(-4,4,9,2.5,5,0xffffff,3.5),c=(l=new t.hu(e)).fromScene(n,.02),l.dispose(),n.traverse(e=>{e instanceof t.kE&&(e.geometry.dispose(),e.material.dispose())}),c),p=new t.C9,m=new t.C9,u=i?48:80,w=o(h.texture,{color:0xd9c4f2,roughness:.2}),g=o(h.texture,{color:5903560}),x=o(h.texture,{color:9060276}),y=o(h.texture,{color:9402552,metalness:1,roughness:.28}),M=o(h.texture,{color:1312824,roughness:.05}),b=(e,o,a=!0)=>{let i=e.map(([e,o])=>new t.wq(e,o)),r=new t.kE(new t.rj(a?new t.p(i).getPoints(60):i,u),o);return m.add(r),r},C=e=>.5*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(e-.05)/(e>.05?1.62:2.3),2.1))),k=(e,t,o=0)=>Array.from({length:40},(o,a)=>e+(t-e)*a/39).map(e=>[Math.max(0,C(e)+o),e]),T=b(k(-1.02,.86),w,!1),S=b(k(.88,1.67),x,!1),[P,U]=[.87,-.72].map(e=>{let o=new t.kE(new t.fa(C(e)+.004,.022,14,u),y);return o.rotation.x=Math.PI/2,o.position.y=e,m.add(o),o}),E=b([[.22,-.98],[.27,-1.08],[.34,-1.3],[.31,-1.3],[.24,-1.1],[.16,-1]],y,!1),z=new t.kE(new t.Gu(.2,40,24),M);z.scale.z=.4,z.position.set(0,.42,C(.42)-.035);let A=new t.kE(new t.fa(.215,.05,20,60),g);for(let e of(A.position.set(0,.42,C(.42)-.01),[z,A]))e.rotation.x=-.09;let _=new t.kE(function(){let e=a(),o=e.length,i=[],r=[],n=[],s=new Map,l=446/56,c=Array.from({length:3249},(t,a)=>((t,a)=>{let i=1/0,r=0,n=0,s=!1;for(let l=0,c=o-1;l<o;c=l++){let o=e[c],v=e[l],d=v.x-o.x,f=v.y-o.y,h=Math.max(0,Math.min(1,((t-o.x)*d+(a-o.y)*f)/(d*d+f*f||1))),p=o.x+h*d,m=o.y+h*f,u=(t-p)**2+(a-m)**2;u<i&&([i,r,n]=[u,p,m]),o.y>a!=v.y>a&&t<o.x+d*(a-o.y)/f&&(s=!s)}return{d:Math.sqrt(i),bx:r,by:n,inside:s}})(32+a%57*l,32+Math.floor(a/57)*l)),v=e=>{let t=s.get(e);if(t)return t;let o=c[e],a=!o.inside||o.d<.35*l,n=a?o.bx:32+e%57*l,v=a?o.by:32+Math.floor(e/57)*l,d=a?0:Math.min(1,o.d/43),f=46*Math.sqrt(1-(1-d)**2),h=32+e%57*l,p=32+Math.floor(e/57)*l,m=(o.inside?-1:1)/(o.d||1),u=1-d,w=Math.sqrt(1-u*u),g=(h-o.bx)*m*u,x=-(p-o.by)*m*u,y=e=>(r.push(g,x,e*w),i.push((n-256)/446,(256-v)/446,e*f/446)/3-1),M=y(1),b=[M,a?M:y(-1)];return s.set(e,b),b};for(let e=0;e<56;e++)for(let t=0;t<56;t++){let o=57*e+t,a=[o,o+1,o+56+2,o+56+1];if(!a.some(e=>c[e].inside&&c[e].d>=.35*l))continue;let[i,r,s,d]=a.map(v);n.push(i[0],d[0],r[0],r[0],d[0],s[0],i[1],r[1],d[1],r[1],s[1],d[1])}let d=new t.ld;return d.setAttribute("position",new t.ki(i,3)),d.setAttribute("normal",new t.ki(r,3)),d.setIndex(n),d}(),g);_.scale.set(.42,.42,.5),_.position.set(0,-.26,C(-.26)-.02),m.add(z,A,_);let q=new t.Ow;q.moveTo(0,.62),q.bezierCurveTo(.34,.42,.56,.1,.56,-.5),q.quadraticCurveTo(.55,-.62,.46,-.52),q.bezierCurveTo(.36,-.36,.2,-.3,0,-.28);let F=new t.Jy(q,{depth:.05,bevelSize:.035,bevelThickness:.035,bevelSegments:6,curveSegments:24});F.translate(0,0,-.025);let L=[0,1,2,3].map(e=>{let o=new t.kE(F,x),a=e*Math.PI/2+Math.PI/4;return o.position.set(.36*Math.cos(a),-.72,-(.36*Math.sin(a))),o.rotation.y=a,m.add(o),o}),O=(v={time:{value:0},light:{value:0},power:{value:1}},d=new t.Zg({uniforms:v,transparent:!0,depthWrite:!1,side:t.Vs,blending:t.UM,blendSrc:t.Vt,blendDst:t.oL,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform float time, light, power;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        float down = 1.0 - vUv.y;
        float n = noise(vec2(vUv.x * 5.0, down * 4.0 - time * 5.0)) * 0.6 + noise(vec2(vUv.x * 11.0, down * 9.0 - time * 9.0)) * 0.4;
        float x = abs(vUv.x - 0.5) * 2.0 + (n - 0.5) * 0.55 * down;
        float wide = mix(0.36, 0.62, smoothstep(0.0, 0.3, down)) * (1.0 - pow(down, 1.7) * 0.92);
        float body = smoothstep(wide, wide * 0.25, x) * smoothstep(1.0, 0.45, down + (n - 0.5) * 0.35);
        float core = smoothstep(wide * 0.62, 0.0, x) * smoothstep(0.62, 0.0, down);
        vec3 c = mix(vec3(0.36, 0.10, 0.80), vec3(0.88, 0.42, 1.0), body);
        c = mix(c, vec3(1.0, 0.95, 1.0), core);
        float halo = exp(-pow((vUv.x - 0.5) * 3.6, 2.0)) * exp(-pow(down * 1.9 - 0.35, 2.0)) * 0.75 * smoothstep(0.0, 0.16, down) * smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x) * smoothstep(1.0, 0.8, down);
        float a = clamp(body, 0.0, 1.0) * power;
        gl_FragColor = vec4(c * a + vec3(0.62, 0.25, 0.95) * halo * power * (1.0 - a), a * mix(0.75, 1.0, light) + halo * light * 0.6 * (1.0 - a));
      }`}),(f=new t.CQ(2.6,2.4)).translate(0,-1.2,0),{mesh:new t.kE(f,d),uniforms:v}),j=function(e){let o=new Float32Array(3*e),a=e=>Math.abs(43758.5453*Math.sin(127.1*e+311.7))%1;for(let t=0;t<e;t++)o.set([2*a(3*t)-1,a(3*t+1),a(3*t+2)],3*t);let i=new t.ld;i.setAttribute("position",new t.f5(o,3));let r={time:{value:0},light:{value:0},scale:{value:1},power:{value:1}},n=new t.Zg({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time, scale;
      varying float vLife;
      void main() {
        float life = fract(position.y + time * (0.25 + position.z * 0.35));
        vLife = life;
        vec3 p = vec3(position.x * (0.12 + life * 0.90), -life * 2.60, (position.z - 0.5) * life * 0.90);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = scale * (1.5 + position.z * 3.5) * (1.0 - life * 0.6);
      }`,fragmentShader:`
      uniform float light, power;
      varying float vLife;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.1, d) * smoothstep(0.0, 0.08, vLife) * (1.0 - vLife) * power;
        gl_FragColor = vec4(mix(vec3(1.0, 0.86, 1.0), vec3(0.50, 0.16, 0.86), light), a);
      }`}),s=new t.sy(i,n);return s.frustumCulled=!1,{points:s,uniforms:r}}(i?40:90);O.mesh.position.y=j.points.position.y=-1.2,O.mesh.renderOrder=.4,j.points.renderOrder=.5;let V=new t.C9;for(let[e,o,a,i,r]of(V.add(m,O.mesh,j.points),V.scale.setScalar(.84),p.add(V),[[4,6,7,0xffffff,1.8],[-6,3,2,0xe08cff,2.5],[6,-2,-4,0x9a6dff,4]])){let n=new t.ya(i,r);n.position.set(e,o,a),p.add(n)}let R=e=>{O.uniforms.light.value=j.uniforms.light.value=+!!e};return R(r),j.uniforms.scale.value=i?3:2.4,{group:p,pose(e,t,o,a){m.rotation.y=.55*o+.18*Math.sin(.6*e),V.rotation.set(.1*a,0,(-.2-.14*o)*(1-t)),V.position.set(0,.035*Math.sin(1.3*e)+.004*Math.sin(31*e),0),O.uniforms.time.value=j.uniforms.time.value=e,O.mesh.scale.y=1+.05*Math.sin(13*e)+t},setTheme:R,dispose:()=>{p.traverse(e=>{(e instanceof t.kE||e instanceof t.sy)&&(e.geometry.dispose(),e.material.dispose())}),h.dispose()},tilt:V,ship:m,parts:{nose:S,upperRing:P,hull:T,pane:z,frame:A,letter:_,lowerRing:U,engine:E,fins:L},fire:{flame:O.mesh,sparks:j.points,set(e,t,o){O.uniforms.time.value=j.uniforms.time.value=e,O.uniforms.power.value=j.uniforms.power.value=t,O.mesh.scale.y=o,O.mesh.visible=j.points.visible=t>.01}}}},"W",0,a])},40033,e=>{"use strict";var t=e.i(32009),o=e.i(99150),a=e.i(2763);let i=2*Math.PI,r=[{y:.62,from:0,count:5,start:.63},{y:-.86,from:5,count:5,start:1.258+i/5}],n=(e,t,o)=>e+(t-e)*o,s=`
  varying vec2 vUv;
  uniform float t, light, wide;
  float ss(float a, float b, float x) { return smoothstep(a, b, x); }
  float line(float d, float at, float w) { float x = (d - at) / w; return exp(-x * x); }
  void main() {
    vec2 p = vUv;
    p.x = 0.889 + (p.x - 0.5) * 1.778 * wide; // narrow screens show the middle part, not a squeezed whole
    float d1 = 0.60 + 0.27 * sin(p.x * 3.1 + 4.5 + t) + 0.10 * sin(p.x * 5.3 - 1.0 + t * 1.3) - p.y;
    float d2 = 0.33 + 0.30 * sin(p.x * 2.5 + 0.15 - t * 0.7) + 0.05 * sin(p.x * 6.0 + t) - p.y;
    vec3 base = mix(vec3(0.040, 0.016, 0.085), vec3(0.965, 0.935, 0.990), light);
    vec3 violet = mix(vec3(0.40, 0.13, 0.62), vec3(0.80, 0.64, 0.94), light);
    vec3 orchid = mix(vec3(0.62, 0.27, 0.78), vec3(0.88, 0.66, 0.95), light);
    vec3 indigo = mix(vec3(0.27, 0.07, 0.62), vec3(0.62, 0.46, 0.93), light);
    vec3 edge = mix(vec3(0.93, 0.80, 0.98), vec3(1.0), light);
    vec3 c = mix(base, violet, ss(-0.03, 0.16, d1));
    c = mix(c, edge, 0.62 * line(d1, 0.035, 0.055));
    c = mix(c, mix(indigo, orchid, ss(0.0, 1.7, p.x)), ss(0.10, 0.48, d1) * 0.8);
    c = mix(c, edge, 0.30 * line(d2, 0.02, 0.07) * ss(0.0, 0.3, d1));
    c = mix(c, indigo * mix(0.75, 1.12, light), ss(0.05, 0.4, d2) * 0.75);
    c *= mix(mix(0.38, 1.0, ss(-0.05, 0.4, p.y)) * mix(1.0, 0.75, ss(0.5, 1.1, p.y)), 1.0, light);
    gl_FragColor = vec4(c, 1.0);
  }`,l={vertexShader:`
    attribute vec2 local;
    varying vec2 vUv, vLocal;
    void main() {
      vUv = uv;
      vLocal = local;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D map;
    uniform float alpha;
    varying vec2 vUv, vLocal;
    void main() {
      vec2 q = abs(vLocal) - vec2(${.86}, ${.5375}) + 0.139;
      float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.139;
      float aa = fwidth(d);
      float inside = 1.0 - smoothstep(-aa, 0.0, d);
      if (gl_FrontFacing) {
        float rim = smoothstep(-0.014 - aa, -0.014, d);
        gl_FragColor = vec4(mix(texture2D(map, vUv).rgb, vec3(1.0), rim * 0.55), inside * alpha);
      } else {
        gl_FragColor = vec4(0.54, 0.31, 0.75, inside * alpha * 0.26);
      }
    }`};async function c(e,c,v){let d,f=new t.H5,h=async e=>{let t=await f.loadAsync(e);return t.anisotropy=8,t},p=new t.ED({canvas:e,antialias:!0,powerPreference:"high-performance"});p.setPixelRatio(Math.min(window.devicePixelRatio,c?1.75:2)),p.outputColorSpace=t.Rg;let m=new t.P6,u=new t.zm(28,1,.1,60),w=new t.Zg({depthTest:!1,depthWrite:!1,uniforms:{t:{value:0},light:{value:+!!v},wide:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:s}),g=new t.kE(new t.CQ(2,2),w);g.frustumCulled=!1,g.renderOrder=-10,m.add(g);let[x,y]=await Promise.all([h("/brand/hero-cards.webp"),h("/brand/hero-gate.webp")]),M=new t.C9;m.add(M);let b=(0,o.J)(p,c,v);m.add(b.group);let C=new t.C9;C.rotation.set(.13,0,-.07),M.add(C);let k=r.flatMap(e=>Array.from({length:e.count},(o,a)=>{let r=e.from+a,n={map:{value:9===r?y:x},alpha:{value:1}},s=new t.Zg({...l,uniforms:n,transparent:!0,side:t.Vs}),c=new t.kE(function(e){let o=new t.CQ(1.72,1.075,24,1),a=o.attributes.position,i=o.attributes.uv,r=new Float32Array(2*a.count);for(let t=0;t<a.count;t++){let o=a.getX(t),n=o/3.05;r.set([o,a.getY(t)],2*t),a.setXYZ(t,3.05*Math.sin(n),a.getY(t),3.05*Math.cos(n)-3.05),9!==e&&i.setXY(t,(e%3+i.getX(t))/3,1-(Math.floor(e/3)+1-i.getY(t))/3)}return o.setAttribute("local",new t.f5(r,2)),o}(r),s);return C.add(c),{mesh:c,gate:9===r,alpha:n.alpha,angle:a/e.count*i+e.start,y:e.y}})),T=r.map((e,o)=>{let a=Array.from({length:180},(o,a)=>new t.cE(3.05*Math.sin(a/180*i),e.y,3.05*Math.cos(a/180*i))),r=new t.NQ({transparent:!0}),n=new t.XK(new t.ld().setFromPoints(a),r);return C.add(n),{m:r,strength:o?.25:.4}}),S=e=>T.forEach(t=>t.m.color.set(e?8338081:0xf0dcff));S(v);let P=k.find(e=>e.gate).mesh,U=new t.cE,E=e=>(U.set(3.05*Math.sin(e/3.05),0,3.05*Math.cos(e/3.05)-3.05),P.localToWorld(U).project(u),{x:(U.x+1)/2*A.w,y:(1-U.y)/2*A.h}),z=!1,A={w:1,h:1};return{resize(e,t){A.w=e,A.h=t,p.setSize(e,t,!1),u.aspect=e/t,u.updateProjectionMatrix(),w.uniforms.wide.value=e<t?.5:1;let o=e/t<.7?.56:e/t<1?n(.56,1,(e/t-.7)/.3):1;C.scale.setScalar(.93*o),C.position.y=n(-1.95,-1.62,(o-.56)/.44)},setTheme(e,t){z||(w.uniforms.light.value=+!!e,S(e),b.setTheme(e),t?.())},render(e,t,o,r){let s=(0,a.C)(.16,.5,e),l=1-(0,a.C)(.5,.66,e);w.uniforms.t.value=2.2*e+.35*t;let c=Math.floor(t),v=1.258+(c-1+(0,a.C)(.5,1,t-c))*i/5,f=n(v,1.258+Math.round((v-1.258)/i)*i,(0,a.C)(0,.33,e));for(let e of k){let t=e.angle-f;e.mesh.position.set(3.05*Math.sin(t),e.y,3.05*Math.cos(t)),e.mesh.rotation.y=t,e.mesh.renderOrder=Math.cos(t)>0?5+Math.cos(t):-2+Math.cos(t),e.alpha.value=e.gate?1:l}T.forEach(e=>e.m.opacity=e.strength*l),M.rotation.set(.03*r,.07*o,0);let h=performance.now()/1e3,g=(0,a.C)(.09,.38,e);d??=h,b.group.position.set(0,-1.55+g*g*11,0),b.group.visible=g<1,b.pose(h-d+2.2,g,o,r);let x=n(0,-1.35,s);u.position.set(0,x,n(14,10.6,s)),u.lookAt(0,x,0),p.render(m,u);let y=E(-.86),C=E(.86),S=E(0);return{x:S.x,y:S.y,w:Math.hypot(C.x-y.x,C.y-y.y),tilt:Math.atan2(C.y-y.y,C.x-y.x)}},dispose(){z=!0,m.traverse(e=>{(e instanceof t.kE||e instanceof t.DL)&&(e.geometry.dispose(),e.material.dispose())}),x.dispose(),y.dispose(),b.dispose(),p.dispose()}}}e.s(["createHeroScene",0,c])}]);