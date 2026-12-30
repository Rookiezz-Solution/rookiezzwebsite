(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,99150,e=>{"use strict";var t=e.i(32009);function o(e,o){let i=new t.Ox({roughness:.16,metalness:.1,clearcoat:1,clearcoatRoughness:.04,envMap:e,...o});return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>",`vec3 k = gl_FragColor.rgb * 0.95;
       k = clamp((k * (2.51 * k + 0.03)) / (k * (2.43 * k + 0.59) + 0.14), 0.0, 1.0);
       gl_FragColor.rgb = pow(k, vec3(1.0 / 2.2));`)},i}function i(){let e=new t.Ow;return e.moveTo(47,33),e.lineTo(318,33),e.bezierCurveTo(398,33,457,98,457,180),e.bezierCurveTo(457,250,416,302,355,322),e.lineTo(463,479),e.lineTo(366,479),e.quadraticCurveTo(359,479,354,472),e.lineTo(196,247),e.lineTo(285,247),e.bezierCurveTo(330,247,358,221,358,183),e.bezierCurveTo(358,145,330,118,285,118),e.lineTo(114,118),e.quadraticCurveTo(107,118,103,112),e.getPoints(18)}e.s(["J",0,function(e,a,s){let n,r,l,c,f,v,h,p=((n=new t.P6).background=new t.Es(1706556),(r=(e,o,i,a,s,r,l)=>{let c=new t.kE(new t.CQ(a,s),new t.p$({color:new t.Es(r).multiplyScalar(l),side:t.Vs}));c.position.set(e,o,i),c.lookAt(0,0,0),n.add(c)})(0,9,3,9,5,0xffffff,6),r(-9,2,3,3,11,0xe3b4ff,8),r(9,1,1,3,11,0x9a6dff,9),r(0,1,-9,14,8,0xd98cff,4),r(3,-8,4,9,4,8006624,3),r(-4,4,9,2.5,5,0xffffff,3.5),c=(l=new t.hu(e)).fromScene(n,.02),l.dispose(),n.traverse(e=>{e instanceof t.kE&&(e.geometry.dispose(),e.material.dispose())}),c),m=new t.C9,d=new t.C9,u=a?48:80,x=o(p.texture,{color:0xd9c4f2,roughness:.2}),w=o(p.texture,{color:5903560}),g=o(p.texture,{color:9060276}),y=o(p.texture,{color:9402552,metalness:1,roughness:.28}),b=o(p.texture,{color:1312824,roughness:.05}),M=(e,o,i=!0)=>{let a=e.map(([e,o])=>new t.wq(e,o)),s=new t.kE(new t.rj(i?new t.p(a).getPoints(60):a,u),o);return d.add(s),s},z=e=>.5*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(e-.05)/(e>.05?1.62:2.3),2.1))),C=(e,t,o=0)=>Array.from({length:40},(o,i)=>e+(t-e)*i/39).map(e=>[Math.max(0,z(e)+o),e]),k=M(C(-1.02,.86),x,!1),T=M(C(.88,1.67),g,!1),[S,P]=[.87,-.72].map(e=>{let o=new t.kE(new t.fa(z(e)+.004,.022,14,u),y);return o.rotation.x=Math.PI/2,o.position.y=e,d.add(o),o}),U=M([[.22,-.98],[.27,-1.08],[.34,-1.3],[.31,-1.3],[.24,-1.1],[.16,-1]],y,!1),E=new t.kE(new t.Gu(.2,40,24),b);E.scale.z=.4,E.position.set(0,.42,z(.42)-.035);let $=new t.kE(new t.fa(.215,.05,20,60),w);for(let e of($.position.set(0,.42,z(.42)-.01),[E,$]))e.rotation.x=-.09;let A=new t.kE(function(){let e=i(),o=e.length,a=[],s=[],n=[],r=new Map,l=446/56,c=Array.from({length:3249},(t,i)=>((t,i)=>{let a=1/0,s=0,n=0,r=!1;for(let l=0,c=o-1;l<o;c=l++){let o=e[c],f=e[l],v=f.x-o.x,h=f.y-o.y,p=Math.max(0,Math.min(1,((t-o.x)*v+(i-o.y)*h)/(v*v+h*h||1))),m=o.x+p*v,d=o.y+p*h,u=(t-m)**2+(i-d)**2;u<a&&([a,s,n]=[u,m,d]),o.y>i!=f.y>i&&t<o.x+v*(i-o.y)/h&&(r=!r)}return{d:Math.sqrt(a),bx:s,by:n,inside:r}})(32+i%57*l,32+Math.floor(i/57)*l)),f=e=>{let t=r.get(e);if(t)return t;let o=c[e],i=!o.inside||o.d<.35*l,n=i?o.bx:32+e%57*l,f=i?o.by:32+Math.floor(e/57)*l,v=i?0:Math.min(1,o.d/43),h=46*Math.sqrt(1-(1-v)**2),p=32+e%57*l,m=32+Math.floor(e/57)*l,d=(o.inside?-1:1)/(o.d||1),u=1-v,x=Math.sqrt(1-u*u),w=(p-o.bx)*d*u,g=-(m-o.by)*d*u,y=e=>(s.push(w,g,e*x),a.push((n-256)/446,(256-f)/446,e*h/446)/3-1),b=y(1),M=[b,i?b:y(-1)];return r.set(e,M),M};for(let e=0;e<56;e++)for(let t=0;t<56;t++){let o=57*e+t,i=[o,o+1,o+56+2,o+56+1];if(!i.some(e=>c[e].inside&&c[e].d>=.35*l))continue;let[a,s,r,v]=i.map(f);n.push(a[0],v[0],s[0],s[0],v[0],r[0],a[1],s[1],v[1],s[1],r[1],v[1])}let v=new t.ld;return v.setAttribute("position",new t.ki(a,3)),v.setAttribute("normal",new t.ki(s,3)),v.setIndex(n),v}(),w);A.scale.set(.42,.42,.5),A.position.set(0,-.26,z(-.26)-.02),d.add(E,$,A);let R=new t.Ow;R.moveTo(0,.62),R.bezierCurveTo(.34,.42,.56,.1,.56,-.5),R.quadraticCurveTo(.55,-.62,.46,-.52),R.bezierCurveTo(.36,-.36,.2,-.3,0,-.28);let _=new t.Jy(R,{depth:.05,bevelSize:.035,bevelThickness:.035,bevelSegments:6,curveSegments:24});_.translate(0,0,-.025);let q=[0,1,2,3].map(e=>{let o=new t.kE(_,g),i=e*Math.PI/2+Math.PI/4;return o.position.set(.36*Math.cos(i),-.72,-(.36*Math.sin(i))),o.rotation.y=i,d.add(o),o}),F=(f={time:{value:0},light:{value:0},power:{value:1}},v=new t.Zg({uniforms:f,transparent:!0,depthWrite:!1,side:t.Vs,blending:t.UM,blendSrc:t.Vt,blendDst:t.oL,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),(h=new t.CQ(2.6,2.4)).translate(0,-1.2,0),{mesh:new t.kE(h,v),uniforms:f}),H=function(e){let o=new Float32Array(3*e),i=e=>Math.abs(43758.5453*Math.sin(127.1*e+311.7))%1;for(let t=0;t<e;t++)o.set([2*i(3*t)-1,i(3*t+1),i(3*t+2)],3*t);let a=new t.ld;a.setAttribute("position",new t.f5(o,3));let s={time:{value:0},light:{value:0},scale:{value:1},power:{value:1}},n=new t.Zg({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),r=new t.sy(a,n);return r.frustumCulled=!1,{points:r,uniforms:s}}(a?40:90);F.mesh.position.y=H.points.position.y=-1.2,F.mesh.renderOrder=.4,H.points.renderOrder=.5;let O=new t.C9;for(let[e,o,i,a,s]of(O.add(d,F.mesh,H.points),O.scale.setScalar(.84),m.add(O),[[4,6,7,0xffffff,1.8],[-6,3,2,0xe08cff,2.5],[6,-2,-4,0x9a6dff,4]])){let n=new t.ya(a,s);n.position.set(e,o,i),m.add(n)}let L=e=>{F.uniforms.light.value=H.uniforms.light.value=+!!e};return L(s),H.uniforms.scale.value=a?3:2.4,{group:m,pose(e,t,o,i){d.rotation.y=.55*o+.18*Math.sin(.6*e),O.rotation.set(.1*i,0,(-.2-.14*o)*(1-t)),O.position.set(0,.035*Math.sin(1.3*e)+.004*Math.sin(31*e),0),F.uniforms.time.value=H.uniforms.time.value=e,F.mesh.scale.y=1+.05*Math.sin(13*e)+t},setTheme:L,dispose:()=>{m.traverse(e=>{(e instanceof t.kE||e instanceof t.sy)&&(e.geometry.dispose(),e.material.dispose())}),p.dispose()},tilt:O,ship:d,parts:{nose:T,upperRing:S,hull:k,pane:E,frame:$,letter:A,lowerRing:P,engine:U,fins:q},fire:{flame:F.mesh,sparks:H.points,set(e,t,o){F.uniforms.time.value=H.uniforms.time.value=e,F.uniforms.power.value=H.uniforms.power.value=t,F.mesh.scale.y=o,F.mesh.visible=H.points.visible=t>.01}}}},"W",0,i])},62578,e=>{"use strict";var t=e.i(32009),o=e.i(99150);let i=e=>Math.min(1,Math.max(0,e)),a=(e,t,o)=>{let a=i((o-e)/(t-e));return a*a*(3-2*a)},s=`
  precision highp float;
  varying vec2 vUv;
  uniform vec2 size;
  uniform float time, light, sceneH, horizon, zoom;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  // Three curtains of light: a bright lower edge, rays rising from it, fading from orchid to violet.
  vec3 curtains(vec2 a) {
    vec3 c = vec3(0);
    for (int i = 0; i < 3; i++) {
      float f = float(i), x = a.x * (1.0 + 0.13 * f) + f * 1.7;
      float edge = 0.125 + 0.05 * f + 0.05 * sin(x * 2.6 + f * 2.0 + time * 0.21) + 0.035 * sin(x * 5.3 + 1.0 + f - time * 0.27)
        + 0.055 * (noise(vec2(x * 3.0, f * 9.0)) - 0.5) + (i == 1 ? -0.07 * a.x : 0.05 * a.x);
      float d = a.y - edge, above = max(d, 0.0);
      float ray = 0.35 + 0.65 * noise(vec2(x * 34.0 + d * 2.0 + time * 0.35, f * 3.0 + time * 0.22));
      ray *= 0.55 + 0.6 * noise(vec2(x * 95.0 + d * 3.0 - time * 0.5, f + time * 0.3));
      float slow = smoothstep(0.15, 0.75, noise(vec2(x * 2.1 + f * 4.0 + time * 0.16, f * 7.0 + 2.0 + time * 0.1)));
      float below = exp(min(d, 0.0) * (24.0 + 26.0 * noise(vec2(x * 4.0, f * 5.0 + 9.0))));
      float power = exp(-above * (6.6 + 2.0 * f)) * below * mix(ray, 1.0, exp(-above * 16.0) * 0.4) * (0.3 + 0.95 * slow) * (1.0 - 0.2 * f);
      float t = clamp(d * 3.4, 0.0, 1.0);
      c += power * mix(mix(vec3(0.84, 0.44, 1.0), vec3(0.62, 0.24, 0.86), smoothstep(0.0, 0.22, t)), vec3(0.30, 0.09, 0.78), smoothstep(0.2, 0.9, t));
    }
    return c;
  }
  void main() {
    vec2 px = vec2((vUv.x - 0.5) * size.x, (1.0 - vUv.y) * size.y);
    vec2 a = vec2(px.x, horizon - px.y) / sceneH * zoom;
    float e = clamp(a.y * 1.35, 0.0, 1.0);
    vec3 glow = curtains(a), c;
    if (light < 0.5) {
      c = mix(vec3(0.165, 0.075, 0.40), vec3(0.045, 0.022, 0.15), smoothstep(0.0, 0.55, e));
      c = mix(c, vec3(0.035, 0.016, 0.09), smoothstep(0.5, 1.0, e));
      c += vec3(0.20, 0.06, 0.27) * exp(-length((a - vec2(-0.75, 0.62)) * vec2(1.1, 1.5)) * 2.2) + glow * 1.08;
      vec2 g = a * 170.0, id = floor(g);
      float r = hash(id);
      float star = smoothstep(0.975, 1.0, r) * smoothstep(0.36, 0.0, length(fract(g) - 0.5 - (vec2(hash(id + 3.0), hash(id + 8.0)) - 0.5) * 0.5));
      c += star * (0.72 + 0.28 * sin(time * 1.7 + r * 900.0)) * vec3(0.99, 0.94, 1.1) * smoothstep(0.02, 0.25, a.y);
      c = 1.0 - exp(-c * 1.25);
    } else {
      c = mix(vec3(0.985, 0.90, 0.985), vec3(0.80, 0.74, 0.97), smoothstep(0.0, 0.5, e));
      c = mix(c, vec3(0.74, 0.66, 0.95), smoothstep(0.45, 1.0, e));
      c = mix(c, vec3(0.76, 0.42, 0.95), clamp(glow.r * 0.85, 0.0, 0.8));
      c = mix(c, vec3(0.66, 0.50, 0.98), clamp((glow.b - glow.r) * 0.5, 0.0, 0.35));
    }
    float top = smoothstep(0.0, 0.13, px.y / sceneH); // melts into the section above
    gl_FragColor = vec4(c * top, top);
  }`;e.s(["createLandingScene",0,function(e,n,r,l,c){let f,v=new t.ED({canvas:e,alpha:!0,antialias:!1,powerPreference:"low-power"}),h={size:{value:new t.wq(1,1)},time:{value:0},light:{value:+!!c},sceneH:{value:1},horizon:{value:0},zoom:{value:1}},p=new t.Zg({uniforms:h,fragmentShader:s,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",toneMapped:!1,depthTest:!1}),m=new t.kE(new t.CQ(2,2),p),d=new t.P6,u=new t.Sc(-1,1,1,-1,0,1);d.add(m);try{f=new t.ED({canvas:n,alpha:!0,antialias:!0})}catch(e){throw v.dispose(),e}let x=new t.P6,w=new t.zm(15,.62,.1,60);w.setViewOffset(868,1400,-200,-60,1268,2500),w.position.set(0,-.35,10.2),w.lookAt(0,.13,0);let g=(0,o.J)(f,l,c),y=new t.p$,b=g.parts.pane.material;g.parts.pane.material=y,b.dispose(),x.add(g.group);let M=r.getContext("2d"),z=document.createElement("canvas");z.width=z.height=128;let C=e=>{h.light.value=+!!e,g.setTheme(e),g.fire.flame.material.uniforms.light.value=1;let t=z.getContext("2d"),o=t.createRadialGradient(64,64,0,64,64,64),i=e?"255 252 255":"214 176 255";[.5,.2,0].forEach((e,t)=>o.addColorStop([0,.45,1][t],`rgb(${i} / ${e})`)),t.clearRect(0,0,128,128),t.fillStyle=o,t.fillRect(0,0,128,128),k=e},k=c;C(c);let T=e=>Math.abs(43758.5453*Math.sin(127.1*e+311.7))%1,S=Math.min(window.devicePixelRatio,2),P=1,U=!1,E=0,$=0;return{resize(e){({tall:P,phone:U}=e),v.setPixelRatio(l?1:Math.min(.8,1500/e.w)),v.setSize(e.w,e.skyH,!1),h.size.value.set(e.w,e.skyH),h.sceneH.value=e.sceneH,h.horizon.value=e.horizon,h.zoom.value=e.zoom;let t=P/1334,o=1268*t,i=2500*t,a=621.5*t;f.setPixelRatio(S),f.setSize(o,i,!1),n.style.width=`${o}px`,n.style.height=`${i}px`,n.style.marginLeft=`${-a}px`,n.style.top=`${e.base-P-102*t}px`,n.style.transformOrigin=`${a}px ${769*t}px`,E=r.clientWidth,$=r.clientHeight,r.width=E*S,r.height=$*S},render(e,t){h.time.value=1.5*e+4,v.render(d,u);let o=i((t-.3)/(3.1-.3)),s=(1-o)**2.3*1e3,r=1-a(0,330,s),l=1-a(2.98,3.1+.55,t),c=a(3.1+.45,4.15,t);if(t<=6.5){let e=(U?330:175)*a(40*!U,U?520:330,s)*(1+s/2600),i=(U?15:9)*a(10,420,s);n.style.transform=`translate(${(e+3*Math.sin(2.1*t)*(1-o)).toFixed(2)}px, ${(-s).toFixed(2)}px) rotate(${i.toFixed(3)}deg)`,g.ship.rotation.y=-.34-1.5*(1-o)**1.6,g.fire.set(t,l,(.95-.45*r)*(1+.05*Math.sin(13*t))*(.35+.65*l)),y.color.setRGB(.1+.9*c,.05+.92*c,.24+.76*c),f.render(x,w),(e=>{M.setTransform(S,0,0,S,0,0),M.clearRect(0,0,E,$);let t=.8*$;for(let o=0;o<90;o++){let i=(e-(2.35+1.05*T(o)))/(1.1+1.3*T(o+90));if(i<=0||i>=1)continue;let a=1-(1-i)**3,s=(.12+a*(.25+.5*T(o+30)))*P*(o%2?1:-1),n=P*(.1+.34*a)*(.6+.7*T(o+60));M.globalAlpha=Math.sin(Math.PI*i**.55)*(k?.8:.5),M.drawImage(z,E/2+s-n/2,t-.42*n-a*P*.07*T(o+12),n,.62*n)}})(t)}let p=.9+.1*Math.sin(2.2*e);return{snow:Math.max(o>0?r*l:0,a(3.1+.2,4.1,t)*p),flame:r*l,window:c*p}},setTheme(e){C(e)},dispose(){g.dispose(),y.dispose(),m.geometry.dispose(),p.dispose(),v.dispose(),f.dispose()}}}])}]);