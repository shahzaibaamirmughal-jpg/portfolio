// Easter egg: pixel "?" -> emergency code card -> glitch -> pixel rocket shooter that drops my work as loot.
(() => {
const CODE = 'PLAYER2';
const IMG = 'https://res.cloudinary.com/exsneqjm/image/upload/';
const WORK = [
  ['wizards','Wizards Anarchy','Game UI','https://www.figma.com/proto/sx6r2Oakef3mLVFZTLLx63/Wizards-Anarchy?node-id=13-63&page-id=0%3A1&starting-point-node-id=0%3A3&scaling=scale-down&content-scaling=fixed&t=Q8hzFJJdpPRX3qoN-1'],
  ['neza','Neza Bazi','Pixel game UI','https://www.figma.com/proto/n2QQkxNxKPECTPeGSwPaKD/NEZA-BAZI-UI?node-id=24-2&p=f&viewport=83%2C325%2C0.08&t=QIuFjG0kZVcA390D-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=24%3A2&page-id=0%3A1'],
  ['voice','Voice Cloner','AI app UI','https://www.figma.com/proto/xYILLVY8m3KI5y4yOra0ou/voice-clone-app?node-id=1-2&page-id=0%3A1&starting-point-node-id=1%3A2&t=CEMQzKx0sB24NQpM-1'],
  ['bloom','Daily Bloom','Gamified habit app','https://www.figma.com/proto/ZZuZ9MS0kJi0CnkgEM6ZZi/My-Portfolio?node-id=84-659&viewport=-113%2C232%2C0.17&t=HpUcPuLHEyp9PvTH-1&scaling=scale-down&content-scaling=fixed&page-id=84%3A658']
].map(([id,name,kind,url]) => ({id, name, kind, url, src: IMG + 'c_fill,w_96,h_72,f_png/portfolio/egg-' + id, big: IMG + 'c_fill,w_480,h_360,q_auto,f_auto/portfolio/egg-' + id}));
const NEED = 1; // catches to unlock each piece
const caught = WORK.map(() => 0);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const css = `
#qm{display:inline-flex;align-items:center;gap:12px;margin-top:22px;padding:0;border:0;background:none;color:var(--dim);font:12px "Silkscreen",monospace;cursor:pointer}
#qm svg{width:40px;height:40px;image-rendering:pixelated}
#scroll-cue{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:12;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 12px 6px;background:var(--ink);font:11px "Silkscreen",monospace;color:var(--dim);pointer-events:none;transition:opacity .3s}
#scroll-cue i{font-style:normal;animation:cueB 1s steps(2) infinite}
@keyframes cueB{50%{transform:translateY(4px)}}
#scroll-cue.off{opacity:0}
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
.g-toast{position:absolute;left:50%;top:60px;transform:translateX(-50%);font-size:12px;color:#7cff6b;opacity:0;transition:opacity .2s}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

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
  <p>Monsters are eating my portfolio. Enter the code <b class="qm-code">${CODE}</b> to help us fight back.</p>
  <div class="qm-row"><input maxlength="12" autocomplete="off" spellcheck="false" aria-label="Code" placeholder="Enter code"><button class="go" type="submit">Enter</button></div>
  <div class="qm-msg" aria-live="polite"></div></form>`;
document.body.appendChild(card);
const box = card.querySelector('.qm-box'), input = card.querySelector('input'), msg = card.querySelector('.qm-msg');
const openCard = () => { card.hidden = false; msg.textContent = ''; input.value = ''; setTimeout(() => input.focus(), 30); };
const closeCard = () => { card.hidden = true; };
qm.addEventListener('click', openCard);
card.addEventListener('click', e => { if (e.target === card) closeCard(); });
card.querySelector('.qm-close').addEventListener('click', closeCard);
box.addEventListener('submit', e => {
  e.preventDefault();
  const v = input.value.trim().toUpperCase().replace(/\s+/g, '');
  if (v === CODE) { msg.style.color = '#7cff6b'; msg.textContent = 'Access granted'; setTimeout(() => { closeCard(); glitch(startGame); }, 350); }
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

/* ---------- sprites (X = body, R = red, G = green, Y = yellow) ---------- */
const SPR = {
  ship: ['.....X.....','....XXX....','....XRX....','...XXXXX...','...XXXXX...','..XXXXXXX..','.XXXXXXXXX.','XX.XXXXX.XX','X..XX.XX..X'],
  flame:['....Y.Y....','....R.R....'],
  m1: [['..X.....X..','...X...X...','..XXXXXXX..','.XX.XXX.XX.','XXXXXXXXXXX','X.XXXXXXX.X','X.X.....X.X','...XX.XX...'],
       ['..X.....X..','X..X...X..X','X.XXXXXXX.X','XXX.XXX.XXX','XXXXXXXXXXX','.XXXXXXXXX.','..X.....X..','.X.......X.']],
  m2: [['...XX...','..XXXX..','.XXXXXX.','XX.XX.XX','XXXXXXXX','..X..X..','.X.XX.X.','X.X..X.X'],
       ['...XX...','..XXXX..','.XXXXXX.','XX.XX.XX','XXXXXXXX','.X.XX.X.','X......X','.X....X.']],
  m3: [['....XXXX....','.XXXXXXXXXX.','XXXXXXXXXXXX','XXX..XX..XXX','XXXXXXXXXXXX','...XX..XX...','..XX.XX.XX..','XX........XX'],
       ['....XXXX....','.XXXXXXXXXX.','XXXXXXXXXXXX','XXX..XX..XXX','XXXXXXXXXXXX','..XXX..XXX..','.XX..XX..XX.','..XX....XX..']]
};
const MCOL = { m1:'#7cff6b', m2:'#f9a21b', m3:'#ee3e23' };
function drawSpr(ctx, rows, x, y, col){
  for (let r = 0; r < rows.length; r++) for (let c = 0; c < rows[r].length; c++) {
    const ch = rows[r][c]; if (ch === '.') continue;
    ctx.fillStyle = ch === 'R' ? '#ee3e23' : ch === 'Y' ? '#f9a21b' : col;
    ctx.fillRect(x + c, y + r, 1, 1);
  }
}

/* ---------- game ---------- */
let G = null;
function startGame(){
  if (G) return;
  const root = document.createElement('div'); root.id = 'game';
  root.innerHTML = `<canvas></canvas>
    <div class="g-hud"><div class="g-hp">HP <span class="bar"><i></i></span></div><div class="g-score">Score 0000</div></div>
    <div class="g-loot">${WORK.map(w => `<b title="${w.name}" style="background-image:url(${w.src})"></b>`).join('')}</div>
    <div class="g-help">Move: arrows / A D / mouse &nbsp; Fire: space / click</div>
    <button class="g-x" type="button">Exit (esc)</button>
    <div class="g-toast"></div><div class="g-pop" hidden></div>`;
  document.body.appendChild(root);
  const cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
  const hpBar = root.querySelector('.g-hp i'), scoreEl = root.querySelector('.g-score'), lootEls = [...root.querySelectorAll('.g-loot b')],
        pop = root.querySelector('.g-pop'), toastEl = root.querySelector('.g-toast');
  const icons = WORK.map(w => { const i = new Image(); i.crossOrigin = 'anonymous'; i.src = w.src; return i; });
  const S = { W:0, H:200, G:200, px:0, x:0, keys:{}, mouseX:null, bullets:[], ebul:[], mobs:[], drops:[], parts:[], stars:[],
              hp:5, score:0, t:0, last:performance.now(), spawn:0, cool:0, firing:false, over:false, raf:0, inv:0 };
  function size(){
    // landscape: fixed 200px-tall field. portrait phones: size the field by width (~150px) so sprites stay small
    if (innerHeight > innerWidth * 1.15) { S.px = Math.max(2, innerWidth / 150); S.H = Math.round(innerHeight / S.px); }
    else { S.H = 200; S.px = Math.max(2, innerHeight / S.H); }
    S.W = Math.round(innerWidth / S.px);
    // keep the ship clear of the project bar at the bottom (~70 css px)
    S.G = S.H - Math.max(0, Math.ceil(70 / S.px) - 12);
    S.x = Math.max(6, Math.min(S.W - 6, S.x || S.W / 2));
    cv.width = S.W; cv.height = S.H; ctx.imageSmoothingEnabled = false;
    S.stars = Array.from({length: Math.round(S.W*S.H/180)}, () => ({x: Math.random()*S.W, y: Math.random()*S.H, s: Math.random()*.6+.2}));
  }
  size(); addEventListener('resize', size);
  const say = t => { toastEl.textContent = t; toastEl.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => toastEl.style.opacity = 0, 1400); };
  const key = e => {
    if (!G) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return endGame(); }
    if ([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); }
    S.keys[e.key.toLowerCase()] = e.type === 'keydown';
    if (e.type === 'keydown' && e.key.toLowerCase() === 'r' && S.over) restart();
  };
  addEventListener('keydown', key, true); addEventListener('keyup', key, true);
  // mouse: the ship follows the pointer. touch: drag anywhere to slide the ship (relative, so the finger never hides it), hold to fire
  let drag = null;
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); S.firing = true;
    if (e.pointerType === 'mouse') S.mouseX = e.clientX / S.px;
    else { drag = {id: e.pointerId, x0: e.clientX, s0: S.x}; S.mouseX = S.x; try { cv.setPointerCapture(e.pointerId); } catch(_){} }
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { S.mouseX = e.clientX / S.px; return; }
    if (drag && e.pointerId === drag.id) {
      e.preventDefault();
      let t = drag.s0 + (e.clientX - drag.x0) / S.px * 1.4;
      if (t < 6 || t > S.W - 6) { t = Math.max(6, Math.min(S.W - 6, t)); drag.x0 = e.clientX; drag.s0 = t; }  // no dead zone when reversing at the edge
      S.mouseX = t;
    }
  });
  const lift = e => { if (drag && e.pointerId === drag.id) { drag = null; S.firing = false; } };
  cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
  cv.addEventListener('touchmove', e => e.preventDefault(), {passive:false});
  const up = () => S.firing = false; addEventListener('pointerup', up);
  root.querySelector('.g-x').addEventListener('click', endGame);

  function restart(){
    if (caught.every(c => c >= NEED)) caught.fill(0);
    Object.assign(S, {bullets:[], ebul:[], mobs:[], drops:[], parts:[], hp:5, score:0, spawn:0, over:false, t:0, inv:0});
    pop.hidden = true; hud();
  }
  function hud(){
    hpBar.style.width = (S.hp/5*100) + '%';
    scoreEl.textContent = 'Score ' + String(S.score).padStart(4,'0');
    lootEls.forEach((b,i) => { b.classList.toggle('got', caught[i] >= NEED); b.classList.toggle('half', caught[i] > 0 && caught[i] < NEED); });
  }
  function boom(x, y, col, n=14){ for (let i=0;i<n;i++){ const a=Math.random()*6.28, v=Math.random()*60+20; S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.5+Math.random()*.4,col}); } }
  function spawnMob(){
    const kinds = ['m1','m2','m3'], k = kinds[Math.floor(Math.random()*Math.min(3, 1 + S.score/150))];
    const w = SPR[k][0][0].length;
    S.mobs.push({k, w, h:8, x: 6 + Math.random()*(S.W - w - 12), y:-10, ph: Math.random()*6.28,
      vy: 10 + Math.random()*8 + S.score/40, hp: k === 'm3' ? 3 : k === 'm2' ? 2 : 1, fire: 1 + Math.random()*2});
  }
  function finish(win){
    S.over = true;
    const cards = WORK.map((w,i) => caught[i] >= NEED
      ? `<a class="g-card" href="${w.url}" target="_blank" rel="noopener"><img src="${w.big}" alt=""><b>${w.name} \u2197</b><span>${w.kind}</span></a>`
      : `<div class="g-card locked"><img src="${w.big}" alt=""><b>Locked</b><span>Catch it to unlock</span></div>`).join('');
    const got = caught.filter(c => c >= NEED).length;
    pop.innerHTML = (win ? `<h2>Stage clear</h2>` : `<h2>Game over</h2>Score ${S.score} &middot; Unlocked ${got}/${WORK.length}<br>`) +
      `<p class="sub">${got ? 'These links open work I haven\u2019t shown on the site. Open them and explore.' : 'Catch the falling work to unlock links to projects I haven\u2019t shown on the site.'}</p>` +
      `<div class="g-cards">${cards}</div>` +
      (win ? `<button type="button" data-r>Play again</button><button type="button" data-x>Back to portfolio</button>` : `<button type="button" data-r>Retry (R)</button><button type="button" data-x>Exit</button>`);
    pop.hidden = false;
    pop.querySelector('[data-r]').onclick = restart;
    pop.querySelector('[data-x]').onclick = endGame;
  }
  function frame(now){
    const dt = Math.min(.05, (now - S.last) / 1000); S.last = now; S.t += dt;
    if (!S.over) step(dt);
    draw();
    S.raf = requestAnimationFrame(frame);
  }
  function step(dt){
    const k = S.keys, sp = 120;
    if (k['arrowleft'] || k['a']) { S.x -= sp*dt; S.mouseX = null; }
    if (k['arrowright'] || k['d']) { S.x += sp*dt; S.mouseX = null; }
    if (S.mouseX != null) S.x += (S.mouseX - S.x) * Math.min(1, dt*12);
    S.x = Math.max(6, Math.min(S.W - 6, S.x));
    S.cool -= dt;
    if ((k[' '] || S.firing) && S.cool <= 0) { S.bullets.push({x: Math.round(S.x), y: S.G - 22}); S.cool = .18; }
    S.bullets.forEach(b => b.y -= 220*dt); S.bullets = S.bullets.filter(b => b.y > -4);
    S.spawn -= dt;
    if (S.spawn <= 0) { spawnMob(); S.spawn = Math.max(.35, 1.4 - S.score/400); }
    S.inv -= dt;
    for (const m of S.mobs) {
      m.y += m.vy*dt; m.x += Math.sin(S.t*2 + m.ph) * 18 * dt;
      m.fire -= dt; if (m.fire <= 0 && m.y > 0) { S.ebul.push({x: m.x + m.w/2, y: m.y + 8}); m.fire = 2 + Math.random()*2.5; }
      for (const b of S.bullets) if (!b.dead && b.x >= m.x && b.x <= m.x + m.w && b.y >= m.y && b.y <= m.y + m.h) {
        b.dead = true; m.hp--; boom(b.x, b.y, '#ece7dc', 4);
        if (m.hp <= 0) { m.dead = true; S.score += m.k === 'm3' ? 30 : m.k === 'm2' ? 20 : 10; boom(m.x + m.w/2, m.y + 4, MCOL[m.k]); dropLoot(m); }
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
        d.dead = true; S.score += 50;
        if (caught[d.i] < NEED) { caught[d.i]++; say(caught[d.i] >= NEED ? 'Unlocked: ' + WORK[d.i].name : WORK[d.i].name + ' ' + caught[d.i] + '/' + NEED); }
        hud(); if (caught.every(c => c >= NEED)) finish(true);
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
    S.hp--; S.inv = 1; boom(S.x, S.G - 16, '#ee3e23', 18); hud();
    if (S.hp <= 0) finish(false);
  }
  function draw(){
    ctx.fillStyle = '#0d0c09'; ctx.fillRect(0, 0, S.W, S.H);
    for (const s of S.stars) { s.y += s.s * .4; if (s.y > S.H) { s.y = 0; s.x = Math.random()*S.W; } ctx.fillStyle = s.s > .6 ? '#8a857a' : '#3a382f'; ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1); }
    const f = Math.floor(S.t*4) % 2;
    for (const m of S.mobs) drawSpr(ctx, SPR[m.k][f], Math.round(m.x), Math.round(m.y), MCOL[m.k]);
    ctx.fillStyle = '#ece7dc'; for (const b of S.bullets) ctx.fillRect(b.x, Math.round(b.y), 1, 4);
    ctx.fillStyle = '#ee3e23'; for (const b of S.ebul) ctx.fillRect(Math.round(b.x)-1, Math.round(b.y), 2, 3);
    for (const d of S.drops) {
      const x = Math.round(d.x), y = Math.round(d.y), bob = Math.round(Math.sin(S.t*6)*1);
      ctx.fillStyle = '#7cff6b'; ctx.fillRect(x-1, y-1+bob, 18, 14);
      if (icons[d.i].complete && icons[d.i].naturalWidth) ctx.drawImage(icons[d.i], x, y+bob, 16, 12); else { ctx.fillStyle = '#16150f'; ctx.fillRect(x, y+bob, 16, 12); }
    }
    for (const p of S.parts) { ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    if (!S.over && (S.inv <= 0 || Math.floor(S.t*12) % 2)) {
      const sx = Math.round(S.x) - 5, sy = S.G - 22;
      drawSpr(ctx, SPR.ship, sx, sy, '#ece7dc');
      if (f || S.keys[' '] || S.firing) drawSpr(ctx, SPR.flame.slice(0, f+1), sx, sy + 9, '#f9a21b');
    }
  }
  G = { root, key, S, size, up };
  hud(); S.last = performance.now(); S.raf = requestAnimationFrame(frame);
  say(matchMedia('(pointer:coarse)').matches ? 'Drag to move. Hold to fire.' : 'Shoot the monsters. Catch the hidden work.');
}
function endGame(){
  if (!G) return;
  cancelAnimationFrame(G.S.raf);
  removeEventListener('keydown', G.key, true); removeEventListener('keyup', G.key, true); removeEventListener('resize', G.size); removeEventListener('pointerup', G.up);
  G.root.remove(); G = null;
}
})();
