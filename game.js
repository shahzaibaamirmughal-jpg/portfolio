// Easter egg: pixel "?" -> emergency code card -> glitch -> pixel rocket shooter that drops my work as loot.
(() => {
const CODE = 'PLAYER2';
const IMG = 'https://res.cloudinary.com/exsneqjm/image/upload/';
const WORK = [
  ['caltally','Cal Tally','AI nutrition app UI','https://www.figma.com/proto/FBnRBfy7Cqy2ZES3fIxgPi/Design-Test-For-Wixpa--cal-tally-?node-id=1-2&page-id=0%3A1&t=ArU9yjstm7Vyh78x-1'],
  ['neza','Neza Bazi','Pixel game UI','https://www.figma.com/proto/n2QQkxNxKPECTPeGSwPaKD/NEZA-BAZI-UI?node-id=24-2&p=f&viewport=83%2C325%2C0.08&t=QIuFjG0kZVcA390D-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=24%3A2&page-id=0%3A1'],
  ['voice','Voice Cloner','AI app UI','https://www.figma.com/proto/xYILLVY8m3KI5y4yOra0ou/voice-clone-app?node-id=1-2&page-id=0%3A1&starting-point-node-id=1%3A2&t=CEMQzKx0sB24NQpM-1'],
  ['bloom','Daily Bloom','Gamified habit app','https://www.figma.com/proto/ZZuZ9MS0kJi0CnkgEM6ZZi/My-Portfolio?node-id=84-659&viewport=-113%2C232%2C0.17&t=HpUcPuLHEyp9PvTH-1&scaling=scale-down&content-scaling=fixed&page-id=84%3A658']
].map(([id,name,kind,url]) => ({id, name, kind, url, src: IMG + 'c_fill,w_96,h_72,f_png/portfolio/egg-' + id, big: IMG + 'c_fill,w_480,h_360,q_auto,f_auto/portfolio/egg-' + id}));
const NEED = 1; // catches to unlock each piece
const caught = WORK.map(() => 0);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// three.js is loaded only when someone heads for the game; without WebGL the game falls back to the flat pixel version
let THREE = null, threeP = null;
const hasGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (_) { return false; } })();
let FXM = null;   // bloom post-processing, optional: the game still runs in 3D without it
const loadThree = () => threeP || (threeP = (hasGL ? import('/three.module.min.js') : Promise.reject()).then(m => { THREE = m;
  return Promise.all(['EffectComposer','RenderPass','UnrealBloomPass','OutputPass'].map(n => import('/three-fx/postprocessing/' + n + '.js')))
    .then(ms => { FXM = Object.assign({}, ...ms); }).catch(() => { FXM = null; }); }).catch(() => null));

const css = `
#qm{display:inline-flex;align-items:center;gap:12px;margin-top:22px;padding:0;border:0;background:none;color:var(--dim);font:12px "Silkscreen",monospace;cursor:pointer}
#qm svg{width:40px;height:40px;image-rendering:pixelated}
#scroll-cue{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:12;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 12px 6px;background:var(--ink);font:11px "Silkscreen",monospace;color:var(--dim);pointer-events:none;transition:opacity .3s}
#scroll-cue i{font-style:normal;animation:cueB 1s steps(2) infinite}
@keyframes cueB{50%{transform:translateY(4px)}}
#scroll-cue.off{opacity:0}
@media (max-width:640px),(hover:none){#scroll-cue{display:none}}
#about{padding-bottom:90px}
#qm:hover{color:var(--paper)}
#qm:hover svg{transform:translateY(-2px)}
#qm:hover rect{fill:#ee3e23}
.qm-card{position:fixed;inset:0;z-index:96;display:grid;place-items:center;background:rgba(10,10,8,.72)}
.qm-card[hidden]{display:none}
.qm-box{width:min(360px,calc(100vw - 40px));background:var(--ink);color:var(--paper);padding:22px 22px 20px;font-family:"Silkscreen",monospace;
  box-shadow:0 -4px 0 var(--paper),0 4px 0 var(--paper),-4px 0 0 var(--paper),4px 0 0 var(--paper),8px 8px 0 #ee3e23;animation:qmIn .25s steps(4)}
@keyframes qmIn{from{transform:scale(.6);opacity:0}}
.qm-box h3{font-weight:400;font-size:18px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center}
.qm-box h3 button{font:inherit;background:none;border:0;color:var(--dim);cursor:pointer;font-size:14px}
.qm-box p{font-size:10px;color:var(--dim);margin-bottom:16px;line-height:1.6}
.qm-row{display:flex;gap:8px}
.qm-code{font-weight:400;color:#7cff6b;background:#000;padding:1px 6px;letter-spacing:.1em}
.qm-box input{flex:1;min-width:0;background:#000;border:0;outline:0;color:#7cff6b;font:16px "Silkscreen",monospace;letter-spacing:.12em;padding:10px 10px;text-transform:uppercase;box-shadow:inset 0 0 0 2px #3a382f}
.qm-box input:focus{box-shadow:inset 0 0 0 2px var(--paper)}
.qm-box .go{font:inherit;font-size:12px;background:var(--paper);color:var(--ink);border:0;padding:0 14px;cursor:pointer}
.qm-box .go:hover{background:#7cff6b}
.qm-msg{height:14px;margin-top:10px;font-size:10px;color:#ee3e23}
.qm-box.no{animation:qmShake .3s steps(3)}
@keyframes qmShake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
html.glitching body>*:not(#gw):not(canvas){animation:glJ .12s steps(2) infinite}
@keyframes glJ{0%{transform:translate(6px,-3px) skewX(4deg);filter:hue-rotate(90deg) contrast(1.6)}50%{transform:translate(-8px,2px);filter:invert(1) saturate(3)}100%{transform:none;filter:none}}
#gw{position:fixed;inset:0;z-index:97;pointer-events:none;mix-blend-mode:screen;
  background:repeating-linear-gradient(0deg,rgba(255,0,60,.22) 0 2px,transparent 2px 5px),repeating-linear-gradient(90deg,rgba(0,255,200,.12) 0 3px,transparent 3px 9px);animation:glS .1s steps(2) infinite}
@keyframes glS{50%{transform:translateY(7px);opacity:.5}}
#game{position:fixed;inset:0;z-index:95;background:#0d0c09;font-family:"Silkscreen",monospace;color:var(--paper)}
#game[hidden]{display:none}
#game{touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#game canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;touch-action:none}
.g-hud{position:absolute;left:16px;right:16px;top:14px;display:flex;justify-content:space-between;align-items:center;font-size:12px;pointer-events:none}
.g-hp{display:flex;align-items:center;gap:8px}
.g-hp span.bar{width:120px;height:10px;border:1px solid var(--paper);padding:1px;display:block}
.g-hp i{display:block;height:100%;background:repeating-linear-gradient(90deg,#7cff6b 0 8px,transparent 8px 10px);transition:width .2s steps(4)}
.g-loot{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:6px;pointer-events:none}
.g-loot b{width:36px;height:27px;display:block;box-shadow:0 0 0 2px #3a382f;background:#000 center/cover;image-rendering:pixelated;opacity:.25}
.g-loot b.half{opacity:.6;box-shadow:0 0 0 2px #f9a21b}
.g-loot b.got{opacity:1;box-shadow:0 0 0 2px #7cff6b}
.g-loot b{width:48px;height:36px}
.g-pop{width:min(800px,calc(100vw - 32px));background:rgba(13,12,9,.94);padding:28px 24px;box-shadow:0 0 0 2px #3a382f;max-height:calc(100vh - 120px);overflow:auto}
.g-pop .sub{color:var(--dim);font-size:11px;max-width:440px;margin:0 auto}
.g-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0 16px;text-align:left}
@media (max-width:700px){.g-cards{grid-template-columns:repeat(2,1fr)}}
.g-card{display:block;color:var(--paper);text-decoration:none;font-size:10px;line-height:1.5}
.g-card img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;box-shadow:0 0 0 2px #3a382f;margin-bottom:8px;background:#000}
.g-card b{display:block;font-weight:400;font-size:11px}
.g-card span{color:var(--dim)}
a.g-card:hover img{box-shadow:0 0 0 2px #7cff6b}
a.g-card:hover b{color:#7cff6b}
.g-card.locked img{filter:grayscale(1) brightness(.25) contrast(.8)}
.g-card.locked b{color:var(--dim)}
.g-help{position:absolute;left:16px;bottom:16px;font-size:10px;color:var(--dim);pointer-events:none}
@media (max-width:900px){.g-help{display:none}}
.g-x{position:absolute;right:16px;bottom:12px;font:12px "Silkscreen",monospace;background:none;border:0;color:var(--paper);cursor:pointer}
.g-pop{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);text-align:center;font-size:12px;line-height:1.8}
.g-pop[hidden]{display:none}
.g-pop h2{font-weight:400;font-size:clamp(26px,5vw,48px);margin-bottom:6px}
.g-pop .list{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:14px auto;max-width:560px}
.g-pop .list a{font-size:10px;color:var(--ink);background:var(--paper);padding:6px 8px;text-decoration:none}
.g-pop .list a:hover{background:#7cff6b}
.g-pop button{font:inherit;background:#ee3e23;color:var(--paper);border:0;padding:10px 16px;cursor:pointer;margin:4px}
.g-pop.hangar{top:40%;width:min(720px,calc(100vw - 32px));background:rgba(13,12,9,.82)}
.g-skins{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin:18px 0 10px}
@media (max-width:700px){.g-skins{grid-template-columns:repeat(3,1fr)}}
.g-pop .g-skin{margin:0;padding:12px 6px 10px;background:#16150f;box-shadow:0 0 0 2px #3a382f;color:var(--paper);display:flex;flex-direction:column;align-items:center;gap:8px;font-size:10px}
.g-pop .g-skin img{width:66px;height:58px;image-rendering:pixelated}
.g-pop .g-skin b{font-weight:400}
.g-skin i{display:flex;gap:2px}.g-skin u{width:9px;height:9px;display:block}
.g-pop .g-skin:hover{box-shadow:0 0 0 2px var(--paper)}
.g-pop .g-skin.on{box-shadow:0 0 0 2px #7cff6b;background:#1d2a18}
.g-who{font-size:11px;color:#7cff6b;min-height:18px;margin-bottom:6px}
#game.picking .g-loot,#game.picking .g-help{opacity:.25}
.g-snd{position:absolute;right:120px;bottom:12px;font:12px "Silkscreen",monospace;background:none;border:0;color:var(--dim);cursor:pointer}.g-snd:hover{color:var(--paper)}
@media (max-width:700px){.g-snd{right:16px;bottom:auto;top:36px}}
.g-hurt{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 120px 30px rgba(238,62,35,.8)}
.g-hurt.on{animation:gHurt .45s ease-out}
@keyframes gHurt{0%{opacity:1}100%{opacity:0}}
.g-lb{margin:14px auto 4px;max-width:560px;text-align:left}
.g-lb form{display:flex;gap:6px;justify-content:center;margin-bottom:10px}
.g-lb input{font:12px "Silkscreen",monospace;background:#16150f;color:var(--paper);border:0;box-shadow:0 0 0 2px #3a382f;padding:9px 10px;width:170px;outline:none;text-transform:uppercase}
.g-lb input:focus{box-shadow:0 0 0 2px #7cff6b}
.g-lb form button{margin:0}
.g-lb .msg{text-align:center;font-size:10px;color:var(--dim);min-height:16px}
.g-lb .msg.ok{color:#7cff6b}.g-lb .msg.err{color:#ee3e23}
.g-lb h4{font-weight:400;font-size:11px;text-align:center;color:#f9a21b;margin:6px 0}
.g-lb ol{list-style:none;display:grid;grid-template-columns:1fr 1fr;column-gap:22px;font-size:10px;line-height:1}
@media (max-width:600px){.g-lb ol{grid-template-columns:1fr}}
.g-lb li{display:flex;align-items:center;gap:8px;padding:5px 4px;border-bottom:1px solid #26241d}
.g-lb li i{font-style:normal;color:var(--dim);width:18px}
.g-lb li img{width:17px;height:15px;image-rendering:pixelated}
.g-lb li b{font-weight:400;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.g-lb li u{text-decoration:none;color:#f9a21b;font-size:8px}
.g-lb li.me{background:#1d2a18}.g-lb li.me b{color:#7cff6b}
.g-lb .stat{text-align:center;font-size:9px;color:var(--dim);margin-top:8px}
.g-best{font-size:10px;color:#f9a21b;min-height:16px}
.g-hire{margin:16px auto 6px;max-width:560px;padding:14px 16px;box-shadow:0 0 0 2px #7cff6b;background:#121a0f}
.g-hire h4{font-weight:400;font-size:13px;color:#7cff6b;margin:0 0 4px}
.g-hire p{font-size:10px;color:var(--dim);margin:0 0 10px}
.g-hire form{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.g-hire input{font:11px "Silkscreen",monospace;background:#16150f;color:var(--paper);border:0;box-shadow:0 0 0 2px #3a382f;padding:9px 10px;flex:1 1 180px;min-width:0;outline:none}
.g-hire input:focus{box-shadow:0 0 0 2px #7cff6b}
.g-hire form button{margin:0}
.g-hire .msg{font-size:10px;min-height:16px;margin-top:6px}.g-hire .msg.ok{color:#7cff6b}.g-hire .msg.err{color:#ee3e23}
.g-toast{position:absolute;left:50%;top:60px;transform:translateX(-50%);font-size:12px;color:#7cff6b;opacity:0;transition:opacity .2s}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- sound: tiny synth, no files ---------- */
const SFX = (() => {
  let ac = null, out = null, on = true;
  try { on = localStorage.getItem('rocketSound') !== 'off'; } catch (_) {}
  const A = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); out = ac.createGain(); out.gain.value = .32; out.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(f, f2, t, type = 'square', v = .2, d = 0){
    if (!on) return; const a = A(); if (!a) return; const t0 = a.currentTime + d, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + t);
    g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0008, t0 + t); o.connect(g).connect(out); o.start(t0); o.stop(t0 + t + .03);
  }
  let nb = null;
  function noise(t, v, f, f2, d = 0){
    if (!on) return; const a = A(); if (!a) return; const t0 = a.currentTime + d;
    if (!nb) { nb = a.createBuffer(1, a.sampleRate, a.sampleRate); const ch = nb.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random()*2 - 1; }
    const n = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); n.buffer = nb; fl.type = 'lowpass';
    fl.frequency.setValueAtTime(f, t0); fl.frequency.exponentialRampToValueAtTime(f2, t0 + t);
    g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.0008, t0 + t); n.connect(fl).connect(g).connect(out); n.start(t0); n.stop(t0 + t + .03);
  }
  const notes = (fs, step, type, v) => fs.forEach((f, i) => tone(f, 0, step*1.6, type, v, i*step));
  return {
    get on(){ return on; },
    toggle(){ on = !on; try { localStorage.setItem('rocketSound', on ? 'on' : 'off'); } catch (_) {} if (on) this.select(); return on; },
    wake(){ if (on) A(); },
    shoot(){ tone(1150, 300, .07, 'square', .045); },
    tick(){ tone(420, 160, .06, 'square', .07); },
    boom(big){ noise(big ? .55 : .32, big ? .5 : .32, 2200, 90); tone(big ? 140 : 190, 40, big ? .4 : .22, 'triangle', .25); },
    hurt(){ noise(.4, .55, 900, 60); tone(200, 50, .35, 'sawtooth', .18); },
    loot(){ notes([660, 990], .06, 'square', .08); },
    unlock(){ notes([523, 659, 784, 1047, 1319], .07, 'square', .09); },
    select(){ tone(1400, 1700, .05, 'square', .05); },
    launch(){ noise(.9, .35, 300, 4000); tone(160, 900, .8, 'sawtooth', .07); },
    glitch(){ for (let i = 0; i < 6; i++) tone(200 + Math.random()*1800, 80 + Math.random()*300, .09, 'square', .06, i*.13); noise(.9, .12, 6000, 400); },
    over(){ notes([440, 349, 262, 175], .16, 'triangle', .16); },
    win(){ notes([523, 659, 784, 1047, 784, 1047, 1319], .1, 'square', .09); }
  };
})();

/* ---------- pixel "?" button ---------- */
const Q = ['..XXXX..','.XX..XX.','.XX..XX.','....XX..','...XX...','...XX...','........','...XX...'];
const qSvg = '<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">' +
  Q.flatMap((r,y) => [...r].map((c,x) => c === 'X' ? `<rect x="${x}" y="${y}" width="1" height="1" fill="#ece7dc"/>` : '')).join('') + '</svg>';
const qm = document.createElement('button');
qm.id = 'qm'; qm.type = 'button'; qm.setAttribute('aria-label', 'Emergency code'); qm.dataset.cursor = '???';
qm.innerHTML = qSvg + '<span>Emergency?</span>';
const about = document.getElementById('about'), hint = about.querySelector('.hint');
(hint ? hint.parentNode : about).insertBefore(qm, hint ? hint.nextSibling : null);

/* ---------- scroll cue on About ---------- */
const cue = document.createElement('div'); cue.id = 'scroll-cue'; cue.setAttribute('aria-hidden', 'true');
cue.innerHTML = '<span>Scroll</span><i>\u2193</i>'; document.body.appendChild(cue);
const cueCheck = () => {
  const end = about.scrollTop > 40 || about.scrollTop + about.clientHeight >= about.scrollHeight - 40;   // a hint only: gone once you start scrolling, so it never sits on the text
  cue.classList.toggle('off', about.hidden || end);
};
about.addEventListener('scroll', cueCheck, {passive:true});
addEventListener('resize', cueCheck); addEventListener('hashchange', () => setTimeout(cueCheck, 60));
new MutationObserver(cueCheck).observe(about, {attributes:true, attributeFilter:['hidden']});
setTimeout(cueCheck, 300);

/* ---------- emergency code card ---------- */
const card = document.createElement('div');
card.className = 'qm-card'; card.hidden = true;
card.innerHTML = `<form class="qm-box" role="dialog" aria-label="Emergency code">
  <h3>Emergency code <button type="button" class="qm-close" aria-label="Close">x</button></h3>
  <p>Bugs, deadlines and endless revisions are eating my portfolio. Enter the code <b class="qm-code">${CODE}</b> to help us fight back.</p>
  <div class="qm-row"><input maxlength="12" autocomplete="off" spellcheck="false" aria-label="Code" placeholder="Enter code"><button class="go" type="submit">Enter</button></div>
  <div class="qm-msg" aria-live="polite"></div></form>`;
document.body.appendChild(card);
const box = card.querySelector('.qm-box'), input = card.querySelector('input'), msg = card.querySelector('.qm-msg');
const openCard = () => { loadThree(); card.hidden = false; msg.textContent = ''; input.value = ''; setTimeout(() => input.focus(), 30); };
const closeCard = () => { card.hidden = true; };
qm.addEventListener('click', openCard);
card.addEventListener('click', e => { if (e.target === card) closeCard(); });
card.querySelector('.qm-close').addEventListener('click', closeCard);
box.addEventListener('submit', e => {
  e.preventDefault();
  const v = input.value.trim().toUpperCase().replace(/\s+/g, '');
  if (v === CODE) { SFX.wake(); SFX.glitch(); msg.style.color = '#7cff6b'; msg.textContent = 'Access granted'; setTimeout(() => { closeCard(); glitch(() => Promise.race([loadThree(), new Promise(r => setTimeout(r, 2500))]).then(startGame)); }, 350); }
  else { msg.style.color = ''; msg.textContent = 'Access denied'; box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); input.select(); }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden) { e.stopImmediatePropagation(); closeCard(); } }, true);

/* ---------- glitch transition ---------- */
function glitch(done){
  if (reduce) return done();
  const gw = document.createElement('div'); gw.id = 'gw'; document.body.appendChild(gw);
  document.documentElement.classList.add('glitching');
  setTimeout(() => { document.documentElement.classList.remove('glitching'); gw.remove(); done(); }, 1100);
}

/* ---------- ship skins: each one wears a character's colours ---------- */
const SKINS = [
  {id:'classic', name:'Classic',  who:'Pixel white', body:'#ece7dc', A:'#8a857a', R:'#ee3e23', fl:'#f9a21b', fl2:'#ee3e23', shot:'#fff6e0'},
  {id:'wizard',  name:'Wizard',   who:'Wizard Shahzaib', body:'#d9c454', A:'#e5e6e4', R:'#ee3e23', fl:'#f6cf6a', fl2:'#c5b248', shot:'#f6cf6a'},
  {id:'mecha',   name:'Mecha 20', who:'Mecha 20', body:'#9d96cf', A:'#f091ae', R:'#d8649e', fl:'#ff8fc5', fl2:'#d8649e', shot:'#ff8fc5'},
  {id:'dutch',   name:'Dutch Wan', who:'Dutch Wan', body:'#9a6a55', A:'#df7d37', R:'#e6d4ba', fl:'#ffa24d', fl2:'#df7d37', shot:'#ffa24d'},
  {id:'witch',   name:'Witch V1', who:'Witch V1', body:'#5f8f60', A:'#6db093', R:'#d38363', fl:'#9be2a2', fl2:'#6db093', shot:'#9be2a2'},
  {id:'takeshi', name:'Takeshi V', who:'Takeshi V', body:'#66894a', A:'#91bc47', R:'#c6ef5a', fl:'#c6ef5a', fl2:'#76993c', shot:'#c6ef5a'}
];
let skin = SKINS.find(k => { try { return k.id === localStorage.getItem('rocketSkin'); } catch (_) { return false; } }) || SKINS[0];
const shipMap = k => ({A:k.A, R:k.R}), flameMap = k => ({Y:k.fl, R:k.fl2});
// the fighter (3D and the hangar): X body, L light edge, D shade, K deep shade, A accent stripe, C/c cockpit glass, G fins, E engines
const FIGHTER = [
  '...............L...............',
  '..............LXL..............',
  '..............LXL..............',
  '.........G....LXL....G.........',
  '.........G...LXCXL...G.........',
  '........GG..LXCcCXL..GG........',
  '........G...LXCcCXL...G........',
  '.....L..G..LXXCCCXXL..G..L.....',
  '.....LL.G..LXXDDDXXL..G.LL.....',
  '....LLX...LXXXCCCXXXL...XLL....',
  '....LXX...LXXXCcCXXXL...XXL....',
  '....LXX..LXXXXDDDXXXXL..XXL....',
  'L...LXX..LXAXXXXXXXAXL..XXL...L',
  'LL..LXXLLXXAXXXXXXXAXXLLXXL..LL',
  'LXL.LXXXXXXAXXXXXXXAXXXXXXL.LXL',
  'LXXLLXXXXXXXXDDXDDXXXXXXXXLLXXL',
  'XXXXXXXXXXXXDXXDXXDXXXXXXXXXXXX',
  'DXXXXXXXXXXDXKKXKKXDXXXXXXXXXXD',
  '.DXXDDXXXXDXKXXKXXKXDXXXXDDXXD.',
  '.DXDKKDXXDXXDKKXKKDXXDXXDKKDXD.',
  '..DKEEKDDDXXXDDXDDXXXDDDKEEKD..',
  '...DEED..DDXDKEKEKDXDD..DEED...',
  '....DD....DXDEEEEEDXD....DD....',
  '............D.E.E.D............'];
const mix = (a, b, t) => { const p = h => [1,3,5].map(i => parseInt(h.slice(i, i+2), 16)), x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const fighterMap = k => ({X:k.body, L:mix(k.body, '#ffffff', .38), D:mix(k.body, '#000000', .42), K:mix(k.body, '#000000', .68),
  A:k.A, C:k.R, c:mix(k.R, '#ffffff', .6), G:mix(k.A, '#8a857a', .55), E:k.fl});


/* ---------- sprites (X = body, A = accent, R = cockpit/red, Y = yellow, W = white, K = dark) ---------- */
const PAL = {R:'#ee3e23', Y:'#f9a21b', W:'#ece7dc', K:'#16150f', A:'#8a857a'};
const SPR = {
  ship: ['.....X.....','....XRX....','....XRX....','...XXXXX...','...XAXAX...','..XXXXXXX..','.AXXXXXXXA.','AA.XXXXX.AA','A..XX.XX..A'],
  flame:['....Y.Y....','....R.R....'],
  // monsters: a one-eyed crab, a brain-in-a-jar walker, and the winged crab
  m1: [['.......KKKKK.......','.....KKLLLLLKK.....','....KLLLXXXLLLK....','...KLLXXXXXXXLLK...','...KLXXXXXXXXXLK...','..KLXXXKKKKKXXXLK..','..KLXXKWWWWWKXXLK..','..KXXKWWgHgWWKXXK..','.KLXXKWgGGGgWKXXLK.','.KXXKWWgGGGgWWKXXK.','.KXXKWWgGPGgWWKXXK.','.KXXKWWgGPGgWWKXXK.','.KXXXKWWgGgWWKXXXK.','.KDXXKWWWgWWWKXXDK.','KDDXXXKKWWWKKXXXDDK','KDDDXXXXKKKXXXXDDDK','KDDDDXXXXXXXXXDDDDK','.KKDDDDDDDDDDDDDKK.','..KKKKKKKKKKKKKKK..','..KRK..KRKRK..KRK..','.KRRK.KRRKRRK.KRRK.','KRK.KRRK...KRRK.KRK','KRK.KR.......RK.KRK','.KK..KK.....KK..KK.'],
       ['.......KKKKK.......','.....KKLLLLLKK.....','....KLLLXXXLLLK....','...KLLXXXXXXXLLK...','...KLXXXXXXXXXLK...','..KLXXXKKKKKXXXLK..','..KLXXKWWWWWKXXLK..','..KXXKWWgHgWWKXXK..','.KLXXKWgGGGgWKXXLK.','.KXXKWWgGGGgWWKXXK.','.KXXKWWGPPPGWWKXXK.','.KXXKWWgPPPgWWKXXK.','.KXXXKWWgGgWWKXXXK.','.KDXXKWWWgWWWKXXDK.','KDDXXXKKWWWKKXXXDDK','KDDDXXXXKKKXXXXDDDK','KDDDDXXXXXXXXXDDDDK','.KKDDDDDDDDDDDDDKK.','..KKKKKKKKKKKKKKK..','...KRK.KRKRK.KRK...','..KRRK.KRKRK.KRRK..','.KRK..KRRKRRK..KRK.','KRRK..KRK.KRK..KRRK','KK....KK...KK....KK']],
  m2: [['........KKKKK........','......KKllrllKK......','.....KllrKKKrllK.....','....KllrrKcKrrllK....','....KcrrrrwrrrrcK....','...KcrrrrrwrrrrrcK...','...KcrrrwrwrwrrrcK...','...KlrrwrrwrrwrrlK...','...KlrwrrrwrrrwrlK...','...KlrwrrwwwrrwrlK...','...KlrwrwrwrwrwrlK...','...KdrrwrwrwrwrrdK...','...KddwrrwrwrrwddK...','...KddrwwwrwwwrddK...','..KKKKKKKKKKKKKKKKK..','..KSSSSSSSSSSSSSSSK..','.KsssssKKtttKKsssssK.','KrKmssssKtttKssssmKrK','KmKKmmmmmKtKmmmmmKKmK','KmK.KKKKKKKKKKKKK.KmK','KmK.KrK.......KrK.KmK','.KmKKmK.......KmKKmK.','..KK.KmK.....KmK.KK..','.....KmK.....KmK.....'],
       ['........KKKKK........','......KKllrllKK......','.....KllrKKKrllK.....','....KllrrKcKrrllK....','....KcrrrrwrrrrcK....','...KcrrrrrwrrrrrcK...','...KcrrrwrwrwrrrcK...','...KlrrwrrwrrwrrlK...','...KlrwrrrwrrrwrlK...','...KlrwrrwwwrrwrlK...','...KlrwrwrwrwrwrlK...','...KdrrwrwrwrwrrdK...','...KddwrrwrwrrwddK...','...KddrwwwrwwwrddK...','..KKKKKKKKKKKKKKKKK..','..KSSSSSSSSSSSSSSSK..','.KsssssKKtttKKsssssK.','KrKmssssKtttKssssmKrK','KmKKmmmmmKtKmmmmmKKmK','KmK.KKKKKKKKKKKKK.KmK','.KmKKrK.......KrKKmK.','..KKKmK.......KmKKK..','...KmK.........KmK...','...KmK.........KmK...']],
  m3: [['.................KKKKK.................','...............KKLLLLLKK...............','..............KLLLXXXLLLK..............','K............KLLXXXXXXXLLK............K','KK...........KLXXXXXXXXXLK...........KK','KuK.........KLXXXKKKKKXXXLK.........KuK','KuuKK.......KLXXKWWWWWKXXLK.......KKuuK','KuuuuKK.....KXXKWWgHgWWKXXK.....KKuuuuK','KvuuuuuKK..KLXXKWgGGGgWKXXLK..KKuuuuuvK','KvvuuuuuuK.KXXKWWgGGGgWWKXXK.KuuuuuuvvK','.KvvvuuuuK.KXXKWWgGPGgWWKXXK.KuuuuvvvK.','.KVvvvvuuK.KXXKWWgGPGgWWKXXK.KuuvvvvVK.','..KVVvvvvK.KXXXKWWgGgWWKXXXK.KvvvvVVK..','...KKVVvvK.KDXXKWWWgWWWKXXDK.KvvVVKK...','.....KKKVKKDDXXXKKWWWKKXXXDDKKVKKK.....','........KKKDDDXXXXKKKXXXXDDDKKK........','..........KDDDDXXXXXXXXXDDDDK..........','...........KKDDDDDDDDDDDDDKK...........','............KKKKKKKKKKKKKKK............','............KRK..KRKRK..KRK............','...........KRRK.KRRKRRK.KRRK...........','..........KRK.KRRK...KRRK.KRK..........','..........KRK.KR.......RK.KRK..........','...........KK..KK.....KK..KK...........'],
       ['.................KKKKK.................','...............KKLLLLLKK...............','..............KLLLXXXLLLK..............','.............KLLXXXXXXXLLK.............','.............KLXXXXXXXXXLK.............','............KLXXXKKKKKXXXLK............','............KLXXKWWWWWKXXLK............','............KXXKWWgHgWWKXXK............','......KKKK.KLXXKWgGGGgWKXXLK.KKKK......','...KKKuuuK.KXXKWWgGGGgWWKXXK.KuuuKKK...','.KKuuuuuuK.KXXKWWGPPPGWWKXXK.KuuuuuuKK.','KuuuuuvvvK.KXXKWWgPPPgWWKXXK.KvvvuuuuuK','KvvvvvVVVK.KXXXKWWgGgWWKXXXK.KVVVvvvvvK','.KVVVVKKKK.KDXXKWWWgWWWKXXDK.KKKKVVVVK.','..KKKK....KDDXXXKKWWWKKXXXDDK....KKKK..','..........KDDDXXXXKKKXXXXDDDK..........','..........KDDDDXXXXXXXXXDDDDK..........','...........KKDDDDDDDDDDDDDKK...........','............KKKKKKKKKKKKKKK............','.............KRK.KRKRK.KRK.............','............KRRK.KRKRK.KRRK............','...........KRK..KRRKRRK..KRK...........','..........KRRK..KRK.KRK..KRRK..........','..........KK....KK...KK....KK..........']]
};
const MCOL = { m1:'#c070d6', m2:'#ff5a6e', m3:'#7ce0d0' };
const MU = .8;   // monster pixels are finer than the old sprites: each one is .55 of a game unit
const MOBPAL = { X:'#8c3fa0', L:'#c470d6', D:'#5c2468', K:'#2e1036', W:'#f0ece6', G:'#7cff6b', g:'#3caa3c', P:'#100a14', R:'#d66ad8', H:'#ffffff',
  r:'#e8465a', l:'#ff8c96', d:'#aa1e37', w:'#6e1423', s:'#8c8c96', S:'#c8c8d2', m:'#50505c', t:'#ff3246', c:'#ffdcdc',
  v:'#6ec8be', V:'#3c828c', u:'#aaf0e6' };
function drawSpr(ctx, rows, x, y, col, map){
  for (let r = 0; r < rows.length; r++) for (let c = 0; c < rows[r].length; c++) {
    const ch = rows[r][c]; if (ch === '.') continue;
    ctx.fillStyle = ch === 'X' ? col : (map && map[ch]) || PAL[ch] || col;
    ctx.fillRect(x + c, y + r, 1, 1);
  }
}


/* ---------- 3D renderer: the same game, drawn as voxels in a tilted space ---------- */
function make3D(T, root){
  const PS = 2;                                   // render at half resolution and scale up: chunky pixels, cheap on phones
  const renderer = new T.WebGLRenderer({antialias:false, powerPreference:'high-performance'});
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b0812, 1);
  const canvas = renderer.domElement;
  const scene = new T.Scene(); scene.fog = new T.Fog(0x0b0812, 160, 420);
  const cam = new T.PerspectiveCamera(46, 1, 1, 1200);
  scene.add(new T.HemisphereLight(0xfff2dc, 0x241a30, 1.15));
  const sun = new T.DirectionalLight(0xffffff, 2.1); sun.position.set(-60, 140, 90); scene.add(sun);
  const rim = new T.DirectionalLight(0x7cff6b, .5); rim.position.set(80, 40, -120); scene.add(rim);

  // voxel geometry from a sprite: every pixel becomes a block, 2 deep
  const cube = new T.BoxGeometry(1, 1, 1).toNonIndexed(), cp = cube.attributes.position.array, cn = cube.attributes.normal.array;
  function vox(rows, col, depth = 2.4, map){
    const h = rows.length, w = rows[0].length, base = new T.Color(col), P = [], N = [], C = [], cc = {};
    const COLS = ch => cc[ch] || (cc[ch] = new T.Color(ch === 'X' ? col : (map && map[ch]) || PAL[ch] || col));
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const ch = rows[r][c]; if (ch === '.') continue;
      const k = COLS(ch), ox = c - w/2 + .5, oz = r - h/2 + .5;
      for (let i = 0; i < cp.length; i += 3) {
        P.push(cp[i] + ox, cp[i+1] * depth + depth/2, cp[i+2] + oz); N.push(cn[i], cn[i+1], cn[i+2]); C.push(k.r, k.g, k.b);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
    return g;
  }
  // the fighter is built finer (0.45 blocks) and in relief: fins stand tall, the canopy bulges, edges sit lower
  const FH = {X:1.3, L:1.0, D:1.1, K:.8, A:1.55, C:2.0, c:2.15, G:3.0, E:.9};
  function fvox(k){
    const map = fighterMap(k), rows = FIGHTER, h = rows.length, w = rows[0].length, U = .5, P = [], N = [], C = [], cc = {};
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const ch = rows[r][c]; if (ch === '.') continue;
      const col = cc[ch] || (cc[ch] = new T.Color(map[ch])), hh = FH[ch] || 1.2, ox = (c - w/2 + .5) * U, oz = (r - h/2 + .5) * U;
      for (let i = 0; i < cp.length; i += 3) { P.push(cp[i]*U + ox, cp[i+1]*hh + hh/2, cp[i+2]*U + oz); N.push(cn[i], cn[i+1], cn[i+2]); C.push(col.r, col.g, col.b); }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
    return g;
  }
  const mat = new T.MeshLambertMaterial({vertexColors:true});
  const glow = new T.MeshLambertMaterial({vertexColors:true, emissive:0xf9a21b, emissiveIntensity:.9});
  const GEO = { ship: fvox(skin) };
  // monsters in relief: eyes and lights bulge out and glow (a second, unlit mesh so the bloom picks them up)
  const MH = {K:.9, X:1.7, L:1.9, D:1.5, W:2.1, g:2.3, G:2.4, P:2.5, H:2.6, R:1.1, r:2.7, l:2.9, d:2.3, w:2.8, c:3.0, s:1.3, S:1.5, m:1.1, t:1.8, v:.6, V:.5, u:.7};
  const GLOWS = 'GgHct';
  function mvox(rows){
    const h = rows.length, w = rows[0].length, out = [[[], [], []], [[], [], []]], cc = {};
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const ch = rows[r][c]; if (ch === '.') continue;
      const gl = GLOWS.includes(ch) ? 1 : 0, col = cc[ch] || (cc[ch] = new T.Color(MOBPAL[ch]).multiplyScalar(gl ? 1.7 : 1));
      const hh = MH[ch] || 1.4, ox = (c - w/2 + .5) * MU, oz = (r - h/2 + .5) * MU, [P, N, C] = out[gl];
      for (let i = 0; i < cp.length; i += 3) { P.push(cp[i]*MU + ox, cp[i+1]*hh + hh/2, cp[i+2]*MU + oz); N.push(cn[i], cn[i+1], cn[i+2]); C.push(col.r, col.g, col.b); }
    }
    return out.map(([P, N, C]) => { const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return g; });
  }
  const glowMat = new T.MeshBasicMaterial({vertexColors:true});
  for (const k of ['m1','m2','m3']) GEO[k] = SPR[k].map(mvox);
  const ADD = {transparent:true, blending:T.AdditiveBlending, depthWrite:false};
  const bGeo = new T.BoxGeometry(.8, .8, 5), bMat = new T.MeshBasicMaterial({color:new T.Color(skin.shot).multiplyScalar(1.8)});
  const bHalo = new T.MeshBasicMaterial({color:skin.shot, opacity:.35, ...ADD});
  const eGeo = new T.IcosahedronGeometry(1.2, 0), eMat = new T.MeshBasicMaterial({color:new T.Color('#ff3b3b').multiplyScalar(1.6)}), eHalo = new T.MeshBasicMaterial({color:0xff2a50, opacity:.4, ...ADD});
  // fx: sparks (instanced), shock rings and flashes
  const MAXF = 900, fxm = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial(ADD), MAXF);
  fxm.instanceMatrix.setUsage(T.DynamicDrawUsage); fxm.count = 0; fxm.frustumCulled = false; scene.add(fxm);
  const sparks = [], rings = [], ringGeo = new T.RingGeometry(.82, 1, 40), flashGeo = new T.IcosahedronGeometry(1, 1);
  const muzzle = new T.PointLight(skin.shot, 0, 60, 1.6); scene.add(muzzle);
  function spark(x, y, z, col, n, sp, life, size, up = 0){
    for (let i = 0; i < n && sparks.length < MAXF; i++) { const a = Math.random()*6.283, e = (Math.random() - .3)*1.2, v = sp*(.4 + Math.random()*.8);
      sparks.push({x, y, z, vx:Math.cos(a)*Math.cos(e)*v, vy:Math.sin(e)*v + up, vz:Math.sin(a)*Math.cos(e)*v, life:life*(.6 + Math.random()*.6), max:life, s:size*(.6 + Math.random()*.7), c:new T.Color(col)}); }
  }
  function ring(x, y, z, col, r1, life, flat = true){
    const m = new T.Mesh(ringGeo, new T.MeshBasicMaterial({color:col, opacity:.9, side:T.DoubleSide, ...ADD}));
    m.position.set(x, y, z); if (flat) m.rotation.x = -Math.PI/2; scene.add(m); rings.push({m, r1, life, max:life});
  }
  function flash(x, y, z, col, r1, life){
    const m = new T.Mesh(flashGeo, new T.MeshBasicMaterial({color:col, opacity:1, ...ADD})); m.position.set(x, y, z); scene.add(m); rings.push({m, r1, life, max:life, ball:true});
  }
  const lootGeo = new T.BoxGeometry(16, 3, 12), lootSide = new T.MeshLambertMaterial({color:0x7cff6b, emissive:0x1f6b18});
  const lootMats = [];

  const ship = new T.Mesh(GEO.ship, mat); scene.add(ship);
  // jet streams: a flickering core at each engine plus a stream of glowing blocks that peel off behind
  const EMIT = [[-5.25, .6, 5.4, .8], [5.25, .6, 5.4, .8], [0, .6, 6.3, 1.25]];
  const coreMat = new T.MeshBasicMaterial({color:0xfff8ec, transparent:true, opacity:.6, blending:T.AdditiveBlending, depthWrite:false});
  const haloMat = new T.MeshBasicMaterial({color:skin.fl, transparent:true, opacity:.5, blending:T.AdditiveBlending, depthWrite:false});
  const coreGeo = new T.OctahedronGeometry(1, 0);
  const cores = EMIT.map(([x, y, z, s]) => { const g = new T.Group(); g.position.set(x, y, z);
    const halo = new T.Mesh(coreGeo, haloMat), core = new T.Mesh(coreGeo, coreMat); halo.scale.set(1.05*s, .6*s, 2.2*s); core.scale.set(.5*s, .35*s, 1.1*s);
    halo.position.z = core.position.z = 1.2*s; g.add(halo, core); g.userData = {halo, core, s}; ship.add(g); return g; });
  const MAXJ = 520, jet = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({transparent:true, blending:T.AdditiveBlending, depthWrite:false}), MAXJ);
  jet.instanceMatrix.setUsage(T.DynamicDrawUsage); jet.count = 0; jet.frustumCulled = false; scene.add(jet);
  const jets = [], jv = new T.Vector3(), jc = new T.Color(), white = new T.Color('#ffffff'); let flameC = new T.Color(skin.fl), flameC2 = new T.Color(skin.fl2);
  const shadow = new T.Mesh(new T.CircleGeometry(5, 16), new T.MeshBasicMaterial({color:0x000000, transparent:true, opacity:.35}));
  shadow.rotation.x = -Math.PI/2; scene.add(shadow);

  // depth cues: a scrolling floor grid and three layers of stars far below the play field
  const grid = new T.GridHelper(1200, 120, 0x5a3a7a, 0x2a1d3c); grid.position.y = -14; scene.add(grid);
  // nebula far below: soft purple and teal clouds drawn once on a canvas
  const nb = document.createElement('canvas'); nb.width = nb.height = 512; { const x = nb.getContext('2d'); x.fillStyle = '#0b0812'; x.fillRect(0, 0, 512, 512);
    [['#5a2a8a', 140, 160, 220], ['#1d5a6a', 380, 300, 240], ['#8a2a6a', 300, 90, 160], ['#2a3a8a', 90, 420, 200], ['#5a2a8a', 460, 480, 180]].forEach(([c, cx, cy, r]) => {
      for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const g = x.createRadialGradient(cx+ox, cy+oy, 0, cx+ox, cy+oy, r); g.addColorStop(0, c + 'aa'); g.addColorStop(1, c + '00'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); } }); }
  const nbTex = new T.CanvasTexture(nb); nbTex.wrapS = nbTex.wrapT = T.RepeatWrapping; nbTex.repeat.set(2, 2); nbTex.colorSpace = T.SRGBColorSpace;
  const nebula = new T.Mesh(new T.PlaneGeometry(2400, 2400), new T.MeshBasicMaterial({map:nbTex, fog:false, transparent:true, opacity:.85}));
  nebula.rotation.x = -Math.PI/2; nebula.position.y = -220; scene.add(nebula);
  const stars = [];
  for (const [n, y, size, col] of [[260, -40, 2, 0x8a857a], [360, -90, 2, 0x5a564c], [500, -160, 3, 0x3a382f]]) {
    const a = new Float32Array(n*3); for (let i = 0; i < n; i++) { a[i*3] = (Math.random()-.5)*900; a[i*3+1] = y + Math.random()*20; a[i*3+2] = (Math.random()-.5)*700; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3));
    const p = new T.Points(g, new T.PointsMaterial({color:col, size, sizeAttenuation:false})); scene.add(p); stars.push(p);
  }
  // explosion debris: one instanced mesh of small cubes
  const MAXP = 700, deb = new T.InstancedMesh(new T.BoxGeometry(1.2, 1.2, 1.2), new T.MeshLambertMaterial(), MAXP);
  deb.instanceMatrix.setUsage(T.DynamicDrawUsage); deb.count = 0; scene.add(deb);
  const dm = new T.Matrix4(), dq = new T.Quaternion(), dv = new T.Vector3(), ds = new T.Vector3(), de = new T.Euler(), dc = new T.Color();

  const pool = new Set(); let tick = 0;
  function use(o, make){ if (!o._m) { o._m = make(); scene.add(o._m); pool.add(o._m); } o._m.userData.t = tick; return o._m; }

  // bloom: bright things (bolts, flames, eyes, explosions) glow
  let composer = null;
  if (FXM) { try { composer = new FXM.EffectComposer(renderer); composer.addPass(new FXM.RenderPass(scene, cam));
    composer.addPass(new FXM.UnrealBloomPass(new T.Vector2(512, 512), .7, .45, .78)); composer.addPass(new FXM.OutputPass()); } catch (_) { composer = null; } }
  const api = { canvas, pxAtShip: 3 };
  api.setSkin = k => {
    ship.geometry.dispose(); ship.geometry = fvox(k);
    haloMat.color.set(k.fl); flameC = new T.Color(k.fl); flameC2 = new T.Color(k.fl2); bMat.color.set(k.shot).multiplyScalar(1.8); bHalo.color.set(k.shot); muzzle.color.set(k.shot); spin = 1.2;
  };
  let spin = 0;
  let W = 300, H = 200, fitK = 1, shipZ = 0;
  const target = new T.Vector3(), dir = new T.Vector3();
  const proj = new T.Vector3();
  function placeCam(k, out){ out.copy(target).addScaledVector(dir, k); }
  api.size = S => {
    W = S.W; H = S.H; shipZ = S.G - 17.5 - H/2;
    renderer.setSize(Math.ceil(innerWidth/PS), Math.ceil(innerHeight/PS), false);
    if (composer) { composer.setSize(Math.ceil(innerWidth/PS), Math.ceil(innerHeight/PS)); }
    cam.aspect = innerWidth/innerHeight; cam.updateProjectionMatrix();
    target.set(0, 0, -H*.08);
    const portrait = innerHeight > innerWidth, el = portrait ? 1.22 : 1.0;   // phones look down more steeply so the tall field still fits close up
    dir.set(0, Math.sin(el), Math.cos(el));
    // pull the camera back until the whole field (ship row wide, far edge high) is in frame
    const pts = [[-W/2+4, shipZ+6], [W/2-4, shipZ+6], [-W/2+10, -H/2-4], [W/2-10, -H/2-4], [0, -H/2-10]];
    for (fitK = 60; fitK < 2000; fitK += 4) {
      placeCam(fitK, cam.position); cam.lookAt(target); cam.updateMatrixWorld();
      if (pts.every(([x, z]) => { proj.set(x, 0, z).project(cam); return Math.abs(proj.x) < .97 && proj.y < .9 && proj.y > -.86; })) break;
    }
    scene.fog.near = fitK * .95; scene.fog.far = fitK * 2.8;
    // css px per game unit at the ship row, for touch dragging
    proj.set(0, 0, shipZ).project(cam); const a = proj.x; proj.set(10, 0, shipZ).project(cam);
    api.pxAtShip = (proj.x - a) / 2 * innerWidth / 10;
  };
  const ray = new T.Raycaster(), nd = new T.Vector2(), hitP = new T.Vector3(), plane = new T.Plane(new T.Vector3(0, 0, 1), 0);
  api.toX = (cx, cy, S) => {
    nd.set(cx/innerWidth*2-1, -(cy/innerHeight)*2+1); ray.setFromCamera(nd, cam);
    plane.constant = -shipZ; return ray.ray.intersectPlane(plane, hitP) ? hitP.x + W/2 : S.x;
  };
  let lastX = null, bank = 0, scroll = 0;
  api.draw = (S, dt, icons) => {
    tick++; const t = S.t, f = Math.floor(t*4) % 2, X = x => x - W/2, Z = y => y - H/2;
    // camera: a slow drift and a kick when hit
    placeCam(fitK, cam.position);
    cam.position.x += Math.sin(t*.35) * W*.02 + (S.x - W/2) * .06;
    if (S.shake > 0) { S.shake -= dt; const a = S.shake * 6; cam.position.x += (Math.random()-.5)*a; cam.position.y += (Math.random()-.5)*a; }
    cam.lookAt(target);
    // ship banks into its turns
    const vx = lastX == null ? 0 : (S.x - lastX) / Math.max(dt, 1e-3); lastX = S.x;
    bank += ((-vx * .006) - bank) * Math.min(1, dt*10); bank = Math.max(-.6, Math.min(.6, bank));
    ship.visible = (!S.over || S.pick) && (S.inv <= 0 || Math.floor(t*12) % 2 === 1);
    if (spin > 0) spin = Math.max(0, spin - dt);
    const sc = ship.scale.x + ((S.pick ? 1.9 : 1) - ship.scale.x) * Math.min(1, dt*6); ship.scale.setScalar(sc);
    const pz = S.pick ? shipZ - H*.16 : shipZ - 1;   // in the hangar the ship floats up into view
    ship.position.set(S.pick ? 0 : X(S.x), 2.2 + Math.sin(t*3) * .6 + (S.pick ? 6 : 0), ship.position.z + (pz - ship.position.z) * Math.min(1, dt*5));
    ship.rotation.set(-.08 + (S.pick ? .5 : 0), (S.pick ? Math.sin(t*1.1) * .35 : 0) + spin * 5.2, S.pick ? Math.sin(t*.9) * .12 : bank);
    // engines: cores flicker; streams spawn in world space so they bend when the ship slides
    const thrust = S.pick ? 1.15 : (S.firing || S.keys[' '] ? 1.35 : 1);
    ship.updateMatrixWorld();
    for (let e = 0; e < cores.length; e++) {
      const g = cores[e], s = g.userData.s, fl = .75 + Math.random()*.5;
      g.userData.halo.scale.z = 2.2*s*fl*thrust; g.userData.core.scale.z = 1.2*s*(.8 + Math.random()*.4)*thrust;
      g.visible = ship.visible;
      if (!ship.visible || jets.length > MAXJ - 6) continue;
      const n = e === 2 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        jv.set(EMIT[e][0] + (Math.random()-.5)*.5*s, EMIT[e][1], EMIT[e][2] + 1.6*s + Math.random()*.6); ship.localToWorld(jv);
        const sc = ship.scale.x, life = .16 + Math.random()*.14;
        jets.push({x:jv.x, y:jv.y, z:jv.z, vx:(Math.random()-.5)*4*sc, vy:(Math.random()-.5)*2*sc, vz:(26 + Math.random()*14)*sc*thrust, life, max:life, s:(.75 + Math.random()*.35)*s*sc});
      }
    }
    let jn = 0;
    for (let i = jets.length - 1; i >= 0; i--) {
      const j = jets[i]; j.life -= dt; if (j.life <= 0) { jets.splice(i, 1); continue; }
      j.x += j.vx*dt; j.y += j.vy*dt; j.z += j.vz*dt;
      const u = j.life / j.max, sz = j.s * (.15 + u*u*1.1);
      if (u > .86) jc.copy(white).lerp(flameC, (1 - u) / .14).multiplyScalar(.8); else jc.copy(flameC).lerp(flameC2, 1 - u/.86).multiplyScalar(.15 + u*.75);
      dv.set(j.x, j.y, j.z); dq.identity(); ds.set(sz, sz, sz*1.6); dm.compose(dv, dq, ds); jet.setMatrixAt(jn, dm); jet.setColorAt(jn, jc); jn++;
    }
    jet.count = jn; jet.instanceMatrix.needsUpdate = true; if (jet.instanceColor) jet.instanceColor.needsUpdate = true;
    shadow.position.set(X(S.x), -13.9, shipZ); shadow.visible = ship.visible;
    for (const m of S.mobs) {
      const o = use(m, () => { const g = new T.Group(); g.add(new T.Mesh(GEO[m.k][0][0], mat), new T.Mesh(GEO[m.k][0][1], glowMat)); return g; });
      const ff = m.k === 'm3' ? Math.floor(t*7 + m.ph) % 2 : f;   // wings beat faster
      o.children[0].geometry = GEO[m.k][ff][0]; o.children[1].geometry = GEO[m.k][ff][1];
      o.position.set(X(m.x + m.w/2), 3 + Math.sin(t*2.4 + m.ph) * 2, Z(m.y + m.h/2));
      o.rotation.set(Math.sin(t*1.7 + m.ph) * .25, Math.sin(t*1.1 + m.ph) * .35, Math.sin(t*2 + m.ph) * .2);
    }
    // bolts: a hot core in a soft halo that leaves glitter behind
    for (const b of S.bullets) { const o = use(b, () => { const m = new T.Mesh(bGeo, bMat), h = new T.Mesh(bGeo, bHalo); h.scale.set(3, 3, 1.5); m.add(h); return m; });
      o.position.set(X(b.x + .5), 3.5, Z(b.y + 2)); if (Math.random() < .6) spark(o.position.x, 3.5, o.position.z + 2.5, skin.shot, 1, 3, .18, .55); }
    for (const b of S.ebul) { const o = use(b, () => { const m = new T.Mesh(eGeo, eMat), h = new T.Mesh(eGeo, eHalo); h.scale.setScalar(2.2); m.add(h); return m; });
      o.position.set(X(b.x), 3, Z(b.y + 1.5)); o.rotation.set(t*5, t*7, 0); o.children[0].scale.setScalar(2 + Math.sin(t*18) * .5); }
    // events from the game: muzzle flashes, hits, kills, pickups
    for (const e of S.fx) {
      if (e.t === 'shot') { const nz = ship.position.z - 6.5*ship.scale.x; flash(ship.position.x, 3.6, nz, skin.shot, 2.6, .09); spark(ship.position.x, 3.6, nz, skin.shot, 4, 24, .12, .5); muzzle.position.set(ship.position.x, 6, nz); muzzle.intensity = 160; }
      else if (e.t === 'hit') { spark(X(e.x), 3.5, Z(e.y), '#ffffff', 6, 34, .18, .55); spark(X(e.x), 3.5, Z(e.y), e.col, 6, 22, .26, .7); flash(X(e.x), 3.5, Z(e.y), e.col, 3, .12); }
      else if (e.t === 'kill') { const x = X(e.x), z = Z(e.y), k = e.big ? 1.6 : 1;
        flash(x, 4, z, '#ffffff', 5*k, .14); flash(x, 4, z, e.col, 9*k, .3); ring(x, 2, z, e.col, 18*k, .45); ring(x, 2, z, '#ffffff', 10*k, .25);
        spark(x, 4, z, e.col, 26*k, 55*k, .55, .9, 20); spark(x, 4, z, '#fff3c4', 12*k, 70, .3, .6); if (e.big) S.shake = Math.max(S.shake || 0, .18); }
      else if (e.t === 'loot') { ring(X(e.x), 3, Z(e.y), '#7cff6b', 16, .5); spark(X(e.x), 5, Z(e.y), '#7cff6b', 24, 40, .6, .7, 25); flash(X(e.x), 5, Z(e.y), '#b6ffad', 6, .2); }
      else if (e.t === 'hurt') { ring(ship.position.x, 2, ship.position.z, '#ee3e23', 22, .4); spark(ship.position.x, 4, ship.position.z, '#ee3e23', 20, 50, .45, .8, 15); }
    }
    muzzle.intensity *= Math.pow(.0005, dt);
    for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.life -= dt; const u = 1 - Math.max(0, r.life) / r.max;
      if (r.life <= 0) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1); continue; }
      r.m.scale.setScalar(r.ball ? r.r1 * (.4 + u*.6) : r.r1 * (.15 + (1 - (1 - u)*(1 - u)) * .85)); r.m.material.opacity = (1 - u) * (r.ball ? 1 : .9); }
    let fn = 0;
    for (let i = sparks.length - 1; i >= 0; i--) { const p = sparks[i]; p.life -= dt; if (p.life <= 0) { sparks.splice(i, 1); continue; }
      const dr = Math.pow(.04, dt); p.vx *= dr; p.vz *= dr; p.vy = p.vy*dr - 40*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.z += p.vz*dt;
      const u = p.life / p.max, sz = p.s * Math.min(1, u*1.6); dv.set(p.x, p.y, p.z); dq.identity(); ds.set(sz, sz, sz);
      dm.compose(dv, dq, ds); fxm.setMatrixAt(fn, dm); fxm.setColorAt(fn, jc.copy(p.c).multiplyScalar(.4 + u*1.2)); fn++; }
    fxm.count = fn; fxm.instanceMatrix.needsUpdate = true; if (fxm.instanceColor) fxm.instanceColor.needsUpdate = true;
    for (const d of S.drops) {
      const o = use(d, () => {
        if (!lootMats[d.i]) { const tx = new T.Texture(icons[d.i]); tx.colorSpace = T.SRGBColorSpace; tx.magFilter = T.NearestFilter;
          const top = new T.MeshBasicMaterial({map:tx, color:0xb8b8b8}); const upd = () => { tx.needsUpdate = true; };
          if (icons[d.i].complete && icons[d.i].naturalWidth) upd(); else icons[d.i].addEventListener('load', upd, {once:true});
          lootMats[d.i] = [lootSide, lootSide, top, lootSide, lootSide, lootSide]; }
        return new T.Mesh(lootGeo, lootMats[d.i]);
      });
      o.position.set(X(d.x + 8), 5 + Math.sin(t*4 + d.i) * 1.5, Z(d.y + 6)); o.rotation.set(.35, Math.sin(t*2 + d.i) * .4, Math.sin(t*3) * .12);
    }
    for (const o of pool) if (o.userData.t !== tick) { scene.remove(o); pool.delete(o); }
    // debris flies up and falls back down in 3D
    let n = 0;
    for (const p of S.parts) {
      if (p.h == null) { p.h = 3; p.vh = 25 + Math.random()*55; p.rx = Math.random()*6; }
      p.vh -= 140*dt; p.h += p.vh*dt; p.rx += dt*9;
      if (n >= MAXP) continue;
      const s = Math.max(.2, Math.min(1.3, p.life * 2.2));
      dv.set(X(p.x), p.h, Z(p.y)); de.set(p.rx, p.rx*.7, 0); dq.setFromEuler(de); ds.set(s, s, s);
      dm.compose(dv, dq, ds); deb.setMatrixAt(n, dm); deb.setColorAt(n, dc.set(p.col)); n++;
    }
    deb.count = n; deb.instanceMatrix.needsUpdate = true; if (deb.instanceColor) deb.instanceColor.needsUpdate = true;
    // the world streams towards you
    scroll += dt * (S.over ? 6 : 22);
    grid.position.z = (scroll % 10);
    stars.forEach((p, i) => { p.position.z = (scroll * (1.6 - i*.45)) % 350; });
    nbTex.offset.set(t*.004, -scroll*.0006);
    if (composer) composer.render(); else renderer.render(scene, cam);
  };
  api.dispose = () => { if (composer) composer.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (_) {} };
  return api;
}

/* ---------- game ---------- */
let G = null;
const LB = {
  get: () => fetch('/api/score', {cache:'no-store'}).then(r => r.ok ? r.json() : Promise.reject(new Error('off'))),
  post: body => fetch('/api/score', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)})
    .then(r => r.json().catch(() => ({})).then(d => r.ok ? d : Promise.reject(new Error(d.error || 'Could not save'))))
};
function startGame(){
  if (G) return;
  const root = document.createElement('div'); root.id = 'game';
  root.innerHTML = `<canvas></canvas>
    <div class="g-hud"><div class="g-hp">HP <span class="bar"><i></i></span></div><div class="g-score">Score 0000</div></div>
    <div class="g-loot">${WORK.map(w => `<b title="${w.name}" style="background-image:url(${w.src})"></b>`).join('')}</div>
    <div class="g-help">Move: arrows / A D / mouse &nbsp; Fire: space / click</div>
    <button class="g-x" type="button">Exit (esc)</button><button class="g-snd" type="button"></button>
    <div class="g-toast"></div><div class="g-hurt"></div><div class="g-pop" hidden></div>`;
  document.body.appendChild(root);
  const T = THREE, D3 = T ? make3D(T, root) : null;
  if (D3) root.querySelector('canvas').replaceWith(D3.canvas);
  const cv = root.querySelector('canvas'), ctx = D3 ? null : cv.getContext('2d');
  const hpBar = root.querySelector('.g-hp i'), scoreEl = root.querySelector('.g-score'), lootEls = [...root.querySelectorAll('.g-loot b')],
        pop = root.querySelector('.g-pop'), toastEl = root.querySelector('.g-toast'), hurtEl = root.querySelector('.g-hurt');
  const icons = WORK.map(w => { const i = new Image(); i.crossOrigin = 'anonymous'; i.src = w.src; return i; });
  const S = { W:0, H:200, G:200, px:0, x:0, keys:{}, mouseX:null, bullets:[], ebul:[], mobs:[], drops:[], parts:[], stars:[],
              hp:5, score:0, t:0, last:performance.now(), spawn:0, cool:0, firing:false, over:true, pick:true, raf:0, inv:0, fx:[] };
  function size(){
    // landscape: fixed 200px-tall field. portrait phones: size the field by width (~150px) so sprites stay small
    if (innerHeight > innerWidth * 1.15) { S.px = Math.max(2, innerWidth / 150); S.H = Math.round(innerHeight / S.px); }
    else { S.H = 200; S.px = Math.max(2, innerHeight / S.H); }
    S.W = Math.round(innerWidth / S.px);
    if (D3) S.W = Math.round(S.W * (innerHeight > innerWidth ? 1 : .74));   // in 3D the near row spans the screen, so a narrower field keeps sprites big
    // keep the ship clear of the project bar at the bottom (~70 css px)
    S.G = S.H - Math.max(0, Math.ceil(70 / S.px) - 12);
    S.x = Math.max(6, Math.min(S.W - 6, S.x || S.W / 2));
    if (D3) D3.size(S); else { cv.width = S.W; cv.height = S.H; ctx.imageSmoothingEnabled = false; }
    S.stars = Array.from({length: Math.round(S.W*S.H/180)}, () => ({x: Math.random()*S.W, y: Math.random()*S.H, s: Math.random()*.6+.2}));
  }
  size(); addEventListener('resize', size);
  const say = t => { toastEl.textContent = t; toastEl.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => toastEl.style.opacity = 0, 1400); };
  const key = e => {
    if (!G) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return endGame(); }
    if (e.target && e.target.tagName === 'INPUT') return;
    if ([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); }
    S.keys[e.key.toLowerCase()] = e.type === 'keydown';
    if (e.type === 'keydown' && e.key.toLowerCase() === 'm') { SFX.toggle(); sndB.textContent = 'Sound ' + (SFX.on ? 'on' : 'off') + ' (m)'; }
    if (S.pick && e.type === 'keydown') { const i = SKINS.indexOf(skin);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setSkin(SKINS[(i + (e.key === 'ArrowRight' ? 1 : SKINS.length - 1)) % SKINS.length]);
      if (e.key === 'Enter' || e.key === ' ') go(); return; }
    if (e.type === 'keydown' && e.key.toLowerCase() === 'r' && S.over && !S.pick) restart();
    if (e.type === 'keydown' && e.key.toLowerCase() === 'c' && S.over && S.won) keepPlaying();
  };
  addEventListener('keydown', key, true); addEventListener('keyup', key, true);
  // mouse: the ship follows the pointer. touch: drag anywhere to slide the ship (relative, so the finger never hides it), hold to fire
  let drag = null;
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); if (S.pick) return; S.firing = true;
    if (e.pointerType === 'mouse') S.mouseX = D3 ? D3.toX(e.clientX, e.clientY, S) : e.clientX / S.px;
    else { drag = {id: e.pointerId, x0: e.clientX, s0: S.x}; S.mouseX = S.x; try { cv.setPointerCapture(e.pointerId); } catch(_){} }
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { S.mouseX = D3 ? D3.toX(e.clientX, e.clientY, S) : e.clientX / S.px; return; }
    if (drag && e.pointerId === drag.id) {
      e.preventDefault();
      let t = drag.s0 + (e.clientX - drag.x0) / (D3 ? D3.pxAtShip : S.px) * 1.4;
      if (t < 6 || t > S.W - 6) { t = Math.max(6, Math.min(S.W - 6, t)); drag.x0 = e.clientX; drag.s0 = t; }  // no dead zone when reversing at the edge
      S.mouseX = t;
    }
  });
  const lift = e => { if (drag && e.pointerId === drag.id) { drag = null; S.firing = false; } };
  cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
  cv.addEventListener('touchmove', e => e.preventDefault(), {passive:false});
  const up = () => S.firing = false; addEventListener('pointerup', up);
  root.querySelector('.g-x').addEventListener('click', endGame);
  const sndB = root.querySelector('.g-snd'), sndL = () => sndB.textContent = 'Sound ' + (SFX.on ? 'on' : 'off') + ' (m)';
  sndL(); sndB.addEventListener('click', () => { SFX.toggle(); sndL(); });

  function restart(){
    if (caught.every(c => c >= NEED)) caught.fill(0);
    Object.assign(S, {bullets:[], ebul:[], mobs:[], drops:[], parts:[], hp:5, score:0, spawn:0, over:false, pick:false, t:0, inv:0, endless:false, won:false});
    S.run0 = performance.now(); S.sent = false;
    pop.hidden = true; hud();
  }
  // hangar: pick a skin before take-off (in 3D the real ship turns in place while you choose)
  const shipPic = k => { const c = document.createElement('canvas'); c.width = 33; c.height = 29; const x = c.getContext('2d');
    drawSpr(x, FIGHTER, 1, 0, k.body, fighterMap(k));
    x.fillStyle = k.fl; [[5,25],[25,25],[15,26],[15,27]].forEach(([a,b]) => x.fillRect(a, b, 1 + (b < 27 ? 1 : 0), 1)); return c.toDataURL(); };
  function setSkin(k){
    if (skin !== k) SFX.select();
    skin = k; try { localStorage.setItem('rocketSkin', k.id); } catch (_) {}
    if (D3) D3.setSkin(k);
    pop.querySelectorAll('.g-skin').forEach(b => b.classList.toggle('on', b.dataset.k === k.id));
    const n = pop.querySelector('.g-who'); if (n) n.textContent = k.name + ' \u00b7 ' + (k.id === 'classic' ? 'the original' : k.who + "'s colours");
  }
  function go(){ SFX.launch(); restart(); LB.post({type:'play'}).catch(() => {}); say(matchMedia('(pointer:coarse)').matches ? 'Drag to move. Hold to fire.' : 'Shoot the bugs, deadlines and revisions. Catch the hidden work.'); }
  function hangar(){
    Object.assign(S, {over:true, pick:true, mobs:[], bullets:[], ebul:[], drops:[]});
    root.classList.add('picking');
    pop.innerHTML = `<h2>Choose your ship</h2><p class="sub">Every skin wears the colours of one of my characters.</p>
      <div class="g-skins">${SKINS.map(k => `<button type="button" class="g-skin" data-k="${k.id}" aria-label="${k.name}"><img src="${shipPic(k)}" alt=""><b>${k.name}</b><i>${[k.body, k.A, k.R, k.fl].map(c => `<u style="background:${c}"></u>`).join('')}</i></button>`).join('')}</div>
      <p class="g-who"></p><p class="g-best"></p><button type="button" data-go>Launch</button>`;
    pop.classList.add('hangar'); pop.hidden = false;
    pop.querySelectorAll('.g-skin').forEach(b => { const k = SKINS.find(s => s.id === b.dataset.k); b.onclick = () => setSkin(k); b.onmouseenter = () => setSkin(k); });
    pop.querySelector('[data-go]').onclick = () => { root.classList.remove('picking'); pop.classList.remove('hangar'); go(); };
    setSkin(skin);
    LB.get().then(d => { const el = pop.querySelector('.g-best'); if (!el || !d.top || !d.top.length) return;
      el.textContent = `High score ${d.top[0].s} by ${d.top[0].n}` + (d.plays ? `  \u00b7  played ${d.plays} ${d.plays === 1 ? 'time' : 'times'}` : ''); }).catch(() => {});
  }
  function hud(){
    hpBar.style.width = (S.hp/5*100) + '%';
    scoreEl.textContent = 'Score ' + String(S.score).padStart(4,'0');
    lootEls.forEach((b,i) => { b.classList.toggle('got', caught[i] >= NEED); b.classList.toggle('half', caught[i] > 0 && caught[i] < NEED); });
  }
  function boom(x, y, col, n=14){ for (let i=0;i<n;i++){ const a=Math.random()*6.28, v=Math.random()*60+20; S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.5+Math.random()*.4,col}); } }
  function spawnMob(){
    const kinds = ['m1','m2','m3'], k = kinds[Math.floor(Math.random()*Math.min(3, 1 + S.score/150))];
    const w = SPR[k][0][0].length * MU, h = SPR[k][0].length * MU;
    S.mobs.push({k, w, h, x: 6 + Math.random()*(S.W - w - 12), y:-h - 2, ph: Math.random()*6.28,
      vy: 10 + Math.random()*8 + S.score/40, hp: k === 'm3' ? 3 : k === 'm2' ? 2 : 1, fire: 1 + Math.random()*2});
  }
  function finish(win){
    S.over = true; (win ? SFX.win : SFX.over).call(SFX);
    const cards = WORK.map((w,i) => caught[i] >= NEED
      ? `<a class="g-card" href="${w.url}" target="_blank" rel="noopener"><img src="${w.big}" alt=""><b>${w.name} \u2197</b><span>${w.kind}</span></a>`
      : `<div class="g-card locked"><img src="${w.big}" alt=""><b>Locked</b><span>Catch it to unlock</span></div>`).join('');
    const got = caught.filter(c => c >= NEED).length;
    S.won = win;
    pop.innerHTML = (win ? `<h2>Stage clear</h2>Score ${S.score} &middot; All work unlocked<br>` : `<h2>Game over</h2>Score ${S.score}${S.endless ? ' &middot; Endless mode' : ''} &middot; Unlocked ${got}/${WORK.length}<br>`) +
      `<p class="sub">${got ? 'These links open work I haven\u2019t shown on the site. Open them and explore.' : 'Catch the falling work to unlock links to projects I haven\u2019t shown on the site.'}</p>` +
      (win || S.endless ? `<div class="g-hire"></div>` : '') +
      `<div class="g-lb"></div>` +
      `<div class="g-cards">${cards}</div>` +
      (win ? `<button type="button" data-c>Keep playing (C)</button><button type="button" data-r>Play again</button><button type="button" data-s>Change ship</button><button type="button" data-x>Back to portfolio</button>` : `<button type="button" data-r>Retry (R)</button><button type="button" data-s>Change ship</button><button type="button" data-x>Exit</button>`);
    pop.hidden = false;
    pop.querySelector('[data-r]').onclick = restart;
    if (win) pop.querySelector('[data-c]').onclick = keepPlaying;
    pop.querySelector('[data-x]').onclick = endGame;
    pop.querySelector('[data-s]').onclick = hangar;
    board(pop.querySelector('.g-lb'));
    hire(pop.querySelector('.g-hire'));
  }
  // ---------- leaderboard (api/score on Vercel + Upstash Redis) ----------
  const shipIcon = {}; const iconOf = id => shipIcon[id] || (shipIcon[id] = shipPic(SKINS.find(k => k.id === id) || SKINS[0]));
  const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function listHTML(d, me){
    if (!d.top || !d.top.length) return '<h4>No scores yet. Be the first.</h4>';
    return `<h4>Top 10</h4><ol>${d.top.map((r,i) => `<li class="${me && r.n.toLowerCase() === me.toLowerCase() ? 'me' : ''}"><i>${i+1}</i><img src="${iconOf(r.k)}" alt=""><b>${esc(r.n)}</b>${r.e ? '<u>endless</u>' : ''}<span>${r.s}</span></li>`).join('')}</ol>` +
      `<p class="stat">${d.plays} ${d.plays === 1 ? 'game' : 'games'} played · ${d.players} ${d.players === 1 ? 'player' : 'players'}</p>`;
  }
  function board(el){
    if (!el) return;
    const canSave = S.score > 0 && !S.sent;
    let saved = ''; try { saved = localStorage.getItem('rocketName') || ''; } catch (_) {}
    el.innerHTML = (canSave ? `<form><input maxlength="12" placeholder="Your name" value="${esc(saved)}" aria-label="Your name"><button type="submit">Save score</button></form>` : '') + `<p class="msg"></p><div class="lb-list"></div>`;
    const msg = el.querySelector('.msg'), list = el.querySelector('.lb-list');
    LB.get().then(d => list.innerHTML = listHTML(d, saved)).catch(() => { el.hidden = true; });
    const f = el.querySelector('form'); if (!f) return;
    f.onsubmit = e => { e.preventDefault(); const name = f.querySelector('input').value.trim();
      if (!/^[A-Za-z0-9 ._-]{2,12}$/.test(name)) { msg.className = 'msg err'; msg.textContent = 'Name: 2-12 letters or numbers'; return; }
      f.querySelector('button').disabled = true; msg.className = 'msg'; msg.textContent = 'Saving...';
      LB.post({type:'score', name, score:S.score, ship:skin.id, endless:!!S.endless, dur:(performance.now() - S.run0)/1000})
        .then(d => { S.sent = true; try { localStorage.setItem('rocketName', name); } catch (_) {}
          f.remove(); msg.className = 'msg ok'; msg.textContent = d.best ? (d.rank ? `Saved. You're #${d.rank}` : 'Saved') : `Your best is still higher · rank #${d.rank}`;
          list.innerHTML = listHTML(d, name); SFX.select(); })
        .catch(err => { f.querySelector('button').disabled = false; msg.className = 'msg err'; msg.textContent = err.message || 'Could not save'; });
    };
  }
  // "let's talk": shown to players who cleared the stage. Emails stay private (read at /api/leads).
  function hire(el){
    if (!el) return;
    let done = false; try { done = localStorage.getItem('rocketHire') === '1'; } catch (_) {}
    if (done) { el.innerHTML = `<h4>Thanks, I'll be in touch.</h4>`; return; }
    LB.get().catch(() => { el.hidden = true; });
    el.innerHTML = `<h4>Liked the hidden work? Let's talk.</h4><p>Leave your email and I'll reach out about your project or role. Only used to contact you about work. Never shared.</p>
      <form><input type="email" required placeholder="Your email" aria-label="Your email"><input maxlength="60" placeholder="Company or role (optional)" aria-label="Company or role"><button type="submit">Send</button></form><div class="msg"></div>`;
    const f = el.querySelector('form'), msg = el.querySelector('.msg');
    f.onsubmit = e => { e.preventDefault(); const [em, ab] = f.querySelectorAll('input');
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(em.value.trim())) { msg.className = 'msg err'; msg.textContent = 'Check your email'; return; }
      let name = ''; try { name = localStorage.getItem('rocketName') || ''; } catch (_) {}
      f.querySelector('button').disabled = true; msg.className = 'msg'; msg.textContent = 'Sending...';
      LB.post({type:'lead', email:em.value.trim(), about:ab.value.trim(), name, score:S.score})
        .then(() => { try { localStorage.setItem('rocketHire', '1'); } catch (_) {} el.innerHTML = `<h4>Thanks, I'll be in touch.</h4>`; SFX.unlock(); })
        .catch(err => { f.querySelector('button').disabled = false; msg.className = 'msg err'; msg.textContent = err.message || 'Could not send'; });
    };
  }
  // after a clear, carry on in the same run: same score and health, monsters keep getting faster
  function keepPlaying(){
    if (!S.won) return;
    Object.assign(S, {over:false, won:false, endless:true, inv:1.5, ebul:[], sent:false});
    pop.hidden = true; hud(); SFX.launch(); say('Endless mode. How long can you last?');
  }
  function frame(now){
    const dt = Math.min(.05, (now - S.last) / 1000); S.last = now; S.t += dt;
    if (!S.over) step(dt);
    if (D3) D3.draw(S, dt, icons); else draw();
    S.fx.length = 0;
    S.raf = requestAnimationFrame(frame);
  }
  function step(dt){
    const k = S.keys, sp = 120;
    if (k['arrowleft'] || k['a']) { S.x -= sp*dt; S.mouseX = null; }
    if (k['arrowright'] || k['d']) { S.x += sp*dt; S.mouseX = null; }
    if (S.mouseX != null) S.x += (S.mouseX - S.x) * Math.min(1, dt*12);
    S.x = Math.max(6, Math.min(S.W - 6, S.x));
    S.cool -= dt;
    if ((k[' '] || S.firing) && S.cool <= 0) { S.bullets.push({x: Math.round(S.x), y: S.G - 22}); S.cool = .18; SFX.shoot(); S.fx.push({t:'shot'}); }
    S.bullets.forEach(b => b.y -= 220*dt); S.bullets = S.bullets.filter(b => b.y > -4);
    S.spawn -= dt;
    if (S.spawn <= 0) { spawnMob(); S.spawn = Math.max(.35, 1.4 - S.score/400); }
    S.inv -= dt;
    for (const m of S.mobs) {
      m.y += m.vy*dt; m.x += Math.sin(S.t*2 + m.ph) * 18 * dt;
      m.fire -= dt; if (m.fire <= 0 && m.y > 0) { S.ebul.push({x: m.x + m.w/2, y: m.y + m.h}); m.fire = 2 + Math.random()*2.5; }
      for (const b of S.bullets) if (!b.dead && b.x >= m.x && b.x <= m.x + m.w && b.y >= m.y && b.y <= m.y + m.h) {
        b.dead = true; m.hp--; boom(b.x, b.y, '#ece7dc', 4); if (m.hp > 0) { SFX.tick(); S.fx.push({t:'hit', x:b.x, y:b.y, col:MCOL[m.k]}); }
        if (m.hp <= 0) { m.dead = true; SFX.boom(m.k === 'm3'); S.fx.push({t:'kill', x:m.x + m.w/2, y:m.y + m.h/2, col:MCOL[m.k], big:m.k === 'm3'}); S.score += m.k === 'm3' ? 30 : m.k === 'm2' ? 20 : 10; boom(m.x + m.w/2, m.y + 4, MCOL[m.k]); dropLoot(m); }
      }
      if (!m.dead && m.y > S.H) { m.dead = true; hit(); }
      if (!m.dead && Math.abs(m.x + m.w/2 - S.x) < m.w/2 + 4 && m.y + m.h > S.G - 22 && m.y < S.G - 10) { m.dead = true; boom(S.x, S.G-16, '#ee3e23'); hit(); }
    }
    S.bullets = S.bullets.filter(b => !b.dead); S.mobs = S.mobs.filter(m => !m.dead);
    S.ebul.forEach(b => b.y += 90*dt);
    for (const b of S.ebul) if (Math.abs(b.x - S.x) < 5 && b.y > S.G - 22 && b.y < S.G - 10) { b.dead = true; hit(); }
    S.ebul = S.ebul.filter(b => !b.dead && b.y < S.H + 4);
    for (const d of S.drops) {
      d.y += 40*dt;
      if (Math.abs(d.x + 8 - S.x) < 12 && d.y + 12 > S.G - 22 && d.y < S.G - 8) {
        d.dead = true; S.score += 50; S.fx.push({t:'loot', x:d.x + 8, y:d.y + 6});
        if (caught[d.i] < NEED) { caught[d.i]++; (caught[d.i] >= NEED ? SFX.unlock : SFX.loot).call(SFX); say(caught[d.i] >= NEED ? 'Unlocked: ' + WORK[d.i].name : WORK[d.i].name + ' ' + caught[d.i] + '/' + NEED); }
        hud(); if (!S.endless && caught.every(c => c >= NEED)) finish(true);
      }
    }
    S.drops = S.drops.filter(d => !d.dead && d.y < S.H);
    S.parts.forEach(p => { p.x += p.vx*dt; p.y += p.vy*dt; p.life -= dt; }); S.parts = S.parts.filter(p => p.life > 0);
    hud();
  }
  function dropLoot(m){
    if (Math.random() > .4) return;
    const left = WORK.map((_,i) => i).filter(i => caught[i] < NEED && !S.drops.some(d => d.i === i));
    const pool = left.length ? left : WORK.map((_,i) => i);
    S.drops.push({x: m.x + m.w/2 - 8, y: m.y, i: pool[Math.floor(Math.random()*pool.length)]});
  }
  function hit(){
    if (S.inv > 0) return;
    S.hp--; S.inv = 1; S.shake = .35; SFX.hurt(); S.fx.push({t:'hurt'}); hurtEl.classList.remove('on'); void hurtEl.offsetWidth; hurtEl.classList.add('on'); boom(S.x, S.G - 16, '#ee3e23', 18); hud();
    if (S.hp <= 0) finish(false);
  }
  function draw(){
    ctx.fillStyle = '#0d0c09'; ctx.fillRect(0, 0, S.W, S.H);
    for (const s of S.stars) { s.y += s.s * .4; if (s.y > S.H) { s.y = 0; s.x = Math.random()*S.W; } ctx.fillStyle = s.s > .6 ? '#8a857a' : '#3a382f'; ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1); }
    const f = Math.floor(S.t*4) % 2;
    for (const m of S.mobs) { ctx.save(); ctx.translate(Math.round(m.x), Math.round(m.y)); ctx.scale(MU, MU); drawSpr(ctx, SPR[m.k][f], 0, 0, MOBPAL.X, MOBPAL); ctx.restore(); }
    ctx.fillStyle = skin.shot; for (const b of S.bullets) ctx.fillRect(b.x, Math.round(b.y), 1, 4);
    ctx.fillStyle = '#ee3e23'; for (const b of S.ebul) ctx.fillRect(Math.round(b.x)-1, Math.round(b.y), 2, 3);
    for (const d of S.drops) {
      const x = Math.round(d.x), y = Math.round(d.y), bob = Math.round(Math.sin(S.t*6)*1);
      ctx.fillStyle = '#7cff6b'; ctx.fillRect(x-1, y-1+bob, 18, 14);
      if (icons[d.i].complete && icons[d.i].naturalWidth) ctx.drawImage(icons[d.i], x, y+bob, 16, 12); else { ctx.fillStyle = '#16150f'; ctx.fillRect(x, y+bob, 16, 12); }
    }
    for (const p of S.parts) { ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    if ((!S.over || S.pick) && (S.inv <= 0 || Math.floor(S.t*12) % 2)) {
      const sx = Math.round(S.x) - 5, sy = S.G - 22;
      drawSpr(ctx, SPR.ship, sx, sy, skin.body, shipMap(skin));
      if (f || S.keys[' '] || S.firing) drawSpr(ctx, SPR.flame.slice(0, f+1), sx, sy + 9, skin.fl, flameMap(skin));
    }
  }
  G = { root, key, S, size, up, D3 };
  hud(); S.last = performance.now(); S.raf = requestAnimationFrame(frame);
  hangar();
}
function endGame(){
  if (!G) return;
  cancelAnimationFrame(G.S.raf);
  removeEventListener('keydown', G.key, true); removeEventListener('keyup', G.key, true); removeEventListener('resize', G.size); removeEventListener('pointerup', G.up);
  if (G.D3) G.D3.dispose();
  G.root.remove(); G = null;
}
})();
