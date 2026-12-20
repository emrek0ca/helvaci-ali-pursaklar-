// Tahin ile pekmezin karıştığı an: imleçle karıştırılabilen WebGL ebru zemini.
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FRAG = `
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m; uniform float stir; uniform float night;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; mat2 R=mat2(.8,.6,-.6,.8); for(int i=0;i<5;i++){ v+=a*n(p); p=R*p*2.02; a*=.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / r.xy;
  vec2 p = (gl_FragCoord.xy - .5*r.xy) / min(r.x, r.y);
  // imleç girdabı
  vec2 d = p - m; float dl = length(d);
  float sw = stir * exp(-dl*dl*6.) * 2.4;
  float c = cos(sw), s = sin(sw);
  p = m + mat2(c,-s,s,c) * d;
  float tt = t * .045;
  vec2 q = vec2(fbm(p*1.4 + vec2(0., tt)), fbm(p*1.4 + vec2(5.2, -tt)));
  vec2 w = vec2(fbm(p*1.6 + 3.2*q + vec2(1.7, 9.2) + tt*.6), fbm(p*1.6 + 3.2*q + vec2(8.3, 2.8) - tt*.5));
  float f = fbm(p*1.3 + 3.6*w);
  float band = sin(f*14. + w.x*6.) * .5 + .5;
  vec3 tahin = mix(vec3(.953,.902,.812), vec3(.20,.12,.08), night*.86);
  vec3 cream = mix(vec3(.985,.95,.885), vec3(.27,.17,.11), night*.86);
  vec3 irmik = mix(vec3(.85,.60,.31), vec3(.78,.50,.22), night);
  vec3 pekmez = mix(vec3(.30,.15,.08), vec3(.55,.30,.14), night*.5);
  vec3 col = mix(tahin, cream, smoothstep(.2,.8,f));
  col = mix(col, irmik, smoothstep(.62,.92,band) * smoothstep(.35,.75,w.y) * (.55 - night*.15));
  col = mix(col, pekmez, smoothstep(.86,.99,band) * smoothstep(.45,.9,w.x) * .45);
  // kenarlara doğru sakinleş
  float vig = smoothstep(1.25, .2, length((uv-.5)*vec2(1.4,1.)));
  col = mix(tahin, col, .35 + .65*vig);
  col += (h(gl_FragCoord.xy + t) - .5) * .025;
  gl_FragColor = vec4(col, 1.);
}`;

export function mountEbru(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) { canvas.dataset.fallback = '1'; return; }
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.dataset.fallback = '1'; return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const uR = U('r'), uT = U('t'), uM = U('m'), uS = U('stir'), uN = U('night');

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scale = Math.min(devicePixelRatio || 1, 1.5) * 0.6; // yumuşak doku için düşük çözünürlük yeterli
  let w = 0, h = 0;
  const resize = () => {
    const b = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(b.width * scale)); h = Math.max(1, Math.round(b.height * scale));
    canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h);
  };
  new ResizeObserver(resize).observe(canvas); resize();

  const mouse = { x: 0.25, y: 0.05, tx: 0.25, ty: 0.05, stir: 0.6, target: 0.6 };
  const onMove = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    const s = Math.min(b.width, b.height);
    mouse.tx = (e.clientX - b.left - b.width / 2) / s;
    mouse.ty = -(e.clientY - b.top - b.height / 2) / s;
    mouse.target = Math.min(mouse.target + Math.hypot(e.movementX, e.movementY) * 0.012, 2.2);
  };
  canvas.parentElement?.addEventListener('pointermove', onMove, { passive: true });

  let visible = true, night = document.documentElement.dataset.theme === 'night' ? 1 : 0, nightT = night;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(canvas);
  new MutationObserver(() => { nightT = document.documentElement.dataset.theme === 'night' ? 1 : 0; if (reduce) { night = nightT; draw(20); } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const t0 = performance.now();
  let raf = 0;
  const draw = (t: number) => {
    mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
    mouse.target *= 0.985; mouse.stir += (mouse.target - mouse.stir) * 0.05;
    night += (nightT - night) * 0.05;
    gl.uniform2f(uR, w, h); gl.uniform1f(uT, t); gl.uniform2f(uM, mouse.x, mouse.y);
    gl.uniform1f(uS, mouse.stir + 0.35); gl.uniform1f(uN, night);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = () => {
    cancelAnimationFrame(raf);
    const tick = () => { if (!visible || document.hidden) return; draw((performance.now() - t0) / 1000); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  };
  if (reduce) { night = nightT; draw(20); } else { loop(); document.addEventListener('visibilitychange', () => !document.hidden && loop()); }
  canvas.dataset.ready = '1';
}
