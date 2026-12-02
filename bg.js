// Contour-line background: light topographic lines on the dark ground.
// Lines drift slowly; around the cursor they swell and ripple.
(() => {
const cv = document.getElementById('bg');
const gl = cv.getContext('webgl', {antialias:false, alpha:false, premultipliedAlpha:false});
if (!gl) return;
const ext = gl.getExtension('OES_standard_derivatives');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const vs = 'attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }';
const fs = `
${ext ? '#extension GL_OES_standard_derivatives : enable' : ''}
precision highp float;
uniform vec2 uRes, uMouse; uniform float uT, uHover, uVel, uPix;
vec2 h2(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3))); return -1.+2.*fract(sin(p)*43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f*f*(3.-2.*f);
  return mix(mix(dot(h2(i),f), dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),
             mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)), dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<2;i++){ s+=a*noise(p); p=p*2.03+vec2(1.7,9.2); a*=.35; } return s; }
void main(){
  float cell = uRes.y / 110.;
  vec2 fc = uPix > .5 ? (floor(gl_FragCoord.xy / cell) + .5) * cell : gl_FragCoord.xy;
  vec2 uv = fc / uRes.y;
  vec2 m = uMouse / uRes.y;
  float t = uT * .035;
  // stretch horizontally so bands run sideways like the reference
  vec2 q = vec2(uv.x*.5, uv.y*1.35);
  float n = fbm(q*1.25 + vec2(t, t*.5)) + .3*uv.y;
  // cursor: a soft swell that ripples outward
  float d = distance(uv, m);
  float fall = exp(-d*d/.028) * uHover;
  n += fall * (.22 + .25*uVel) * (1. + .35*sin(d*38. - uT*4.));
  float v = n * 24.;
  float f = abs(fract(v) - .5);
  float w = uPix > .5 ? .2 : ${ext ? 'fwidth(v)' : '.06'};
  float line = 1. - smoothstep(w*.6, w*1.6, f);
  float a = (uPix > .5 ? .13 : .075) + fall*.11;
  vec3 ink = vec3(.086,.082,.059), paper = vec3(.925,.906,.863);
  gl_FragColor = vec4(mix(ink, paper, line*a), 1.);
}`;
const sh = (t,s) => { const o = gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); return o; };
let uRes, uMouse, uT, uHover, uVel, uPix, ready = false;
function setup(){
const pr = gl.createProgram();
gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
gl.linkProgram(pr);
if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
const loc = gl.getAttribLocation(pr,'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const U = n => gl.getUniformLocation(pr, n);
uRes = U('uRes'); uMouse = U('uMouse'); uT = U('uT'); uHover = U('uHover'); uVel = U('uVel'); uPix = U('uPix');
return true;
}
if (!setup()) return;
ready = true;
// if the GPU resets, keep the canvas and rebuild instead of going blank for good
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; });
cv.addEventListener('webglcontextrestored', () => { ready = setup(); size(); });

let W = 0, H = 0, dpr = 1;
function size(){
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  W = cv.width = Math.round(innerWidth*dpr); H = cv.height = Math.round(innerHeight*dpr);
  gl.viewport(0,0,W,H);
}
size(); addEventListener('resize', size);

// mouse: smoothed position, hover strength and speed
const target = {x: innerWidth*.5, y: innerHeight*.5}, m = {x: target.x, y: target.y};
let hover = 0, hoverTarget = 0, vel = 0, lastMove = 0;
function move(x, y){
  const dx = x - target.x, dy = y - target.y;
  vel = Math.min(1, vel + Math.hypot(dx, dy) / 300);
  target.x = x; target.y = y; hoverTarget = 1; lastMove = performance.now();
}
addEventListener('pointermove', e => move(e.clientX, e.clientY), {passive:true});
document.addEventListener('pointerleave', () => hoverTarget = 0);
addEventListener('blur', () => hoverTarget = 0);

const t0 = performance.now();
function frame(now){
  // pause while a project covers the screen or the tab is hidden
  // pause while a project is open, the game runs, or a page transition is drawing (frees the GPU for it)
  const covered = !document.getElementById('project').hidden || !!document.getElementById('game') || document.documentElement.classList.contains('rippling');
  if (ready && !covered && !document.hidden && !gl.isContextLost()) {
    m.x += (target.x - m.x) * .08; m.y += (target.y - m.y) * .08;
    if (now - lastMove > 2500) hoverTarget = .35;           // settle, but keep a faint swell
    hover += (hoverTarget - hover) * .05;
    vel *= .94;
    gl.uniform2f(uRes, W, H);
    gl.uniform2f(uMouse, m.x*dpr, (innerHeight - m.y)*dpr);
    gl.uniform1f(uT, reduce ? 0 : (now - t0)/1000);
    gl.uniform1f(uHover, hover); gl.uniform1f(uVel, vel); gl.uniform1f(uPix, window.__eightBit ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  if (!reduce) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
if (reduce) { // one static frame, redrawn on resize
  addEventListener('resize', () => requestAnimationFrame(frame));
}
})();
