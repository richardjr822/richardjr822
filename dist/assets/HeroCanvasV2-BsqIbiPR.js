import{r as C,s as A,j as V}from"./index-CvOJdkkm.js";import{Scene as W,OrthographicCamera as Y,WebGLRenderer as j,PlaneGeometry as G,ShaderMaterial as q,Vector2 as X,Mesh as K,Vector3 as $}from"./three-d0yTp6cH.js";const J=`
  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
  vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
    vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
    vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
    float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
    vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;
    vec4 sh=-step(h,vec4(0.));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
    return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
`,Q=`
  varying vec2 vUv;
  void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
`,Z=`
  uniform float uTime;
  uniform vec2  uMouse;       // [-1, 1]
  uniform float uMousePace;   // [0, ~1] eased mouse velocity
  uniform float uAspect;      // viewport.width / viewport.height
  uniform float uDarkMix;     // 0 = light/cream, 1 = dark/navy
  uniform vec3  uBgLight;     // --shader-bg-light
  uniform vec3  uLineLight;   // --shader-line-light
  uniform vec3  uBgDark;      // --shader-bg-dark
  uniform vec3  uLineDark;    // --shader-line-dark
  varying vec2 vUv;
  ${J}

  // Tuning constants. Names mirror landonorris.com so the teardown maps 1:1.
  // Tuned from full-HD screenshots of landonorris.com - the contours are
  // BIG sweeping curves (only 2-4 visible across a 1920px viewport), not
  // dense topographic detail. SCALE drives that.
  const float SCALE             = 0.72;  // base noise scale - LOWER = larger cells = fewer, sparser blobs across the viewport
  const float NOISE_DETAIL      = 3.0;   // number of contour bands per noise cell - LOWER = fewer parallel lines (less busy / fewer blobs)
  const float DISTORT_SCALE     = 0.55;  // size of the slow underlying blobs
  const float DISTORT_INTENSITY = 0.50;  // how much the slow blobs warp the contours
  const float HAIRLINE_PIXELS   = 1.5;   // contour line width in screen pixels (fwidth-driven)
  const float CURSOR_SCALE      = 1.5;   // falloff sharpness around the cursor
  const float CURSOR_INTENSITY  = 0.05;  // how much the cursor drags contour UVs

  // Near-isotropic noise sampling — contours form in all directions like a
  // real topographic map. NOT stretched into horizontal stripes.
  const vec2  ANISOTROPY        = vec2(1.0, 1.0);

  void main(){
    // Aspect-corrected UV so contours stay circular at any window ratio.
    vec2 uv = vUv;
    uv.x *= uAspect;

    // Mouse in the same UV space as the noise sample.
    vec2 mouse = uMouse * 0.5 + 0.5;
    mouse.x *= uAspect;
    float cursor = 1.0 - distance(mouse, uv) * CURSOR_SCALE;
    cursor *= uMousePace;
    cursor = clamp(cursor, 0.0, 1.0);

    // Layer 1: slow, large-scale noise.
    float noiseDistort = 0.5 + snoise(vec3(uv * DISTORT_SCALE, uTime * 0.1)) * 0.5;

    // Layer 2: low-frequency noise whose UV is warped by layer 1 + the cursor.
    // Dark theme runs the denser topography (more closed blobs, 2px lines);
    // light keeps the sparse sweep. Eased by uDarkMix with the colours.
    vec2 warpedUv = (uv + cursor * CURSOR_INTENSITY + noiseDistort * DISTORT_INTENSITY) * mix(SCALE, 0.85, uDarkMix) * ANISOTROPY;
    float n = snoise(vec3(warpedUv, uTime));

    // Multiply by NOISE_DETAIL BEFORE fract() — this is the topographic-map
    // trick. With NOISE_DETAIL = 1, fract(n) wraps once per noise cell and
    // produces small closed loops around peaks/valleys. With NOISE_DETAIL = 4,
    // fract wraps four times per cell, producing FOUR PARALLEL contours that
    // flow along the noise gradient over long distances — exactly what makes
    // Lando's lines look like real elevation contours instead of pebbles.
    float bands = (n * 0.5 + 0.5) * mix(NOISE_DETAIL, 4.0, uDarkMix);

    // Hairline contour lines using GLSL derivatives (fwidth) - resolution
    // independent. fwidth(bands) tracks per-pixel change in bands, so the
    // line stays HAIRLINE_PIXELS thick regardless of NOISE_DETAIL or SCALE.
    float contour = fract(bands);
    float dist    = abs(contour - 0.5);
    float w       = fwidth(bands) * mix(HAIRLINE_PIXELS, 2.0, uDarkMix) * 0.5;
    float line    = 1.0 - smoothstep(0.0, w, dist);

    // Theme colors come from the --shader-* tokens (tokens.css), so a palette
    // change reaches the page ground: cream + grey contours, navy ink + white.
    vec3 bg      = mix(uBgLight, uBgDark, uDarkMix);
    vec3 lineCol = mix(uLineLight, uLineDark, uDarkMix);

    // Tiny cursor-velocity highlight so flicks leave a faint glow.
    lineCol += cursor * 0.04;

    // Line opacity: soft, tonal beige hairlines (per Kenneth) - lower alpha so
    // the contours read as a warm beige tint rather than stark black. The lower
    // contrast also hides most of the half-res upscale aliasing. Dark sections
    // use white lines on navy, kept legible at a similar low alpha.
    float lineAlpha = line * mix(0.55, 0.28, uDarkMix);
    vec3 color = mix(bg, lineCol, lineAlpha);

    // Static film grain on the dark ground, baked here instead of a blend layer
    // over the animating canvas (no compositing cost). Triangular noise, mean 0.
    vec2 gp = floor(gl_FragCoord.xy);
    float g = fract(sin(dot(gp, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(gp, vec2(39.3468, 11.135))) * 24634.6345) - 1.0;
    color *= 1.0 + g * 0.32 * uDarkMix;

    gl_FragColor = vec4(color, 1.0);
  }
`;function ne(){const g=C.useRef(null);return C.useEffect(()=>{const l=g.current;if(!l)return;const z=window.matchMedia("(prefers-reduced-motion: reduce)").matches,_="ontouchstart"in window||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;if(z||_)return;const f=new W,y=new Y(-1,1,1,-1,0,10);y.position.z=1;const o=new j({antialias:!1});o.setSize(window.innerWidth,window.innerHeight),o.setPixelRatio(Math.min(window.devicePixelRatio,1)),l.appendChild(o.domElement);const E=new X(0,0),i={value:A()==="dark"?1:0};let L=i.value;const n=(e,r)=>{const v=(getComputedStyle(document.documentElement).getPropertyValue(e).trim()||r).replace("#","");return new $(...[0,2,4].map(c=>parseInt(v.slice(c,c+2),16)/255))},a={uBgLight:{value:n("--shader-bg-light","#F4F4ED")},uLineLight:{value:n("--shader-line-light","#757575")},uBgDark:{value:n("--shader-bg-dark","#12100E")},uLineDark:{value:n("--shader-line-dark","#FFFFFF")}},N=()=>{a.uBgLight.value=n("--shader-bg-light","#F4F4ED"),a.uLineLight.value=n("--shader-line-light","#757575"),a.uBgDark.value=n("--shader-bg-dark","#12100E"),a.uLineDark.value=n("--shader-line-dark","#FFFFFF")};o.setClearColor(i.value?1183758:16053485,1);const b=()=>{const e=A()==="dark";L=e?1:0,N(),o.setClearColor(e?1183758:16053485,1)};window.addEventListener("themechange",b);const k=new G(2,2),s=new q({vertexShader:Q,fragmentShader:Z,uniforms:{uTime:{value:0},uMouse:{value:E},uMousePace:{value:0},uAspect:{value:window.innerWidth/window.innerHeight},uDarkMix:i,...a}}),F=new K(k,s);f.add(F);let u={x:0,y:0},t={x:0,y:0};const S=e=>{u.x=e.clientX/window.innerWidth*2-1,u.y=-(e.clientY/window.innerHeight)*2+1};window.addEventListener("mousemove",S);const D=()=>{o.setSize(window.innerWidth,window.innerHeight),s.uniforms.uAspect.value=window.innerWidth/window.innerHeight};window.addEventListener("resize",D);let d=document.visibilityState!=="hidden";const T=()=>{const e=document.visibilityState!=="hidden";e&&!d?(d=!0,h=requestAnimationFrame(x)):d=e};document.addEventListener("visibilitychange",T);let h,I=0,m=performance.now();const O=1e3/30,P=.09;let M=0,R=0,p=0;function x(e=performance.now()){if(!d||(h=requestAnimationFrame(x),e-m<O-1))return;const r=Math.min(.05,(e-m)/1e3);m=e,I+=P*r;const w=1-Math.exp(-4*r);t.x+=(u.x-t.x)*w,t.y+=(u.y-t.y)*w,E.set(t.x,t.y);const v=(t.x-M)/Math.max(r,.001),c=(t.y-R)/Math.max(r,.001),U=Math.min(1,Math.sqrt(v*v+c*c)*.4),B=1-Math.exp(-8*r);p+=(U-p)*B,M=t.x,R=t.y;const H=1-Math.exp(-7*r);i.value+=(L-i.value)*H,s.uniforms.uTime.value=I,s.uniforms.uMousePace.value=p,o.render(f,y)}return x(),()=>{cancelAnimationFrame(h),document.removeEventListener("visibilitychange",T),window.removeEventListener("mousemove",S),window.removeEventListener("themechange",b),window.removeEventListener("resize",D),o.dispose(),l.contains(o.domElement)&&l.removeChild(o.domElement),k.dispose(),s.dispose()}},[]),V.jsx("div",{ref:g,className:"hero-canvas","aria-hidden":"true"})}export{ne as default};
