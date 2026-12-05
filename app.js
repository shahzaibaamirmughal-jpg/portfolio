(() => {
// Each board is cut into 1600px-wide tiles that stack seamlessly, exactly like the Figma board.
// [full 1600px tiles, height of the last tile, file prefix]
const D = {"sokcs":[[900,900,900,900,900,900,900,900,900,900],900,"s"],"biotan":[[1000,900,1000,1000,1000],1000,"e"],"hawwal":[[1200,1600,1600,1600,1600,1600],1584,"d"],"keeso":[[900,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600],1305,"d"],"obo":[8,1250,"n"],"gardians":[11,471,"c"],"woke":[[1600,200,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600],679,"d"],"castle":[8,1033,"c"],"mizan":[[900,1600,1600,1600,1600,1600,1600,1600,1600,1600,1600],1560,"q"],"wizard":[8,0,"c"],"nest":[17,1205,"c"],"onevoice":[[900,1600,1600,1600,1600,1600,1600,624,1600],527,"w"]};
const IMGS = {};
for (const k in D) { const [n,last,pre] = D[k], hs = Array.isArray(n) ? n : Array(n).fill(1600); if (last) hs.push(last); IMGS[k] = hs.map((h,i) => [`${k}-${pre}${String(i+1).padStart(2,'0')}`, 1600, h]); }
IMGS.castle[0][0] = 'castle-c01-v2';
IMGS.wizard[0][0] = 'wizard-c01-v2'; IMGS.wizard[1][0] = 'wizard-c02-v2'; IMGS.wizard[4][0] = 'wizard-c05-v2'; IMGS.wizard[7][0] = 'wizard-c08-v2';
IMGS.onevoice[8][0] = 'onevoice-w09-v2'; // light mode slide, One Voice 2.1
IMGS.sokcs[3][0] = 'sokcs-s04-v2';    // palette slide: "Color Palette" spelled right   // slide 1 corrected: 20 seconds per move, not 60
const CDN = 'https://res.cloudinary.com/exsneqjm/image/upload/';
const url = (name, t='f_auto,q_auto') => CDN + t + '/portfolio/' + name;
const loadImg = src => new Promise(r => { const i = new Image(); i.crossOrigin='anonymous'; i.decoding='async'; i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

const PROJECTS = [
  { id:'sokcs',    name:'Sokcs',       role:'Brand identity & art direction, solo', idea:'Most sock sellers in Pakistan work on sales, not design, and it shows. I wanted Sokcs to stand out instead: the one sock brand here with its own distinctive visuals and art direction.', did:'I built the Sokcs identity on my own and set its art direction for socks for everyone, from formal to funky: logo, colour palette, packaging and marketing cards.', tools:'Illustrator, Photoshop', thumb:0, h:1.0, featured:true,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/sokcs-reel-v4.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/sokcs-reel-v2-poster', after:1, portrait:true, label:'Brand reel', band:'#0a0a0a' } },
  { id:'castle',   name:'Castle Rush', role:'Game design, UI/UX & build', idea:'My own idea and my own game, one I want to launch as a designer. I chose a simple 2D illustration style on purpose: I am a designer, not an illustrator, and this is a style I can fully handle myself.', did:'I designed the game and every screen in Figma, then built it as a playable web game and an Android app you can download.', tools:'Figma, Illustrator, JavaScript, Claude', thumb:0, h:.70, play:true,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/portfolio/castle-trailer-v3.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/castle-trailer-v2-poster', after:1, portrait:true, label:'Game trailer', band:'#6cb4e8', blend:true } },
  { id:'hawwal',   name:'Hawwal',      role:'Brand identity', idea:'A streetwear brand built to show Saudi culture. To bring out those roots, I took the whole brand into the desert.', did:'I designed the identity and set its mood: how the brand should be portrayed.', tools:'Illustrator, Photoshop', thumb:1, h:1.00,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/hawwal-reel.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/hawwal-reel-poster', after:1, portrait:true, silent:true, label:'Brand reel', band:'#234224' } },
  { id:'mizan', tn:'mizan-thumb-v3',    name:'Mizan',       role:'App design, UI/UX & build', idea:'A personal app, made by me for me. My prayers, my water and three wallets lived in five different apps, so I wanted one place that keeps them in balance. Mizan means balance. Next, I plan to test it with hostelites living away from their own city, and grow it into a bigger app.', did:'I set the name, logo and look and directed every screen in my style, then built it with Claude as an Android 16 app: prayer times with an azan for each prayer, a Qibla compass, water and money reminders, a monthly budget for each wallet, and a health plan with BMI, steps, calories and sleep measured from screen use.', tools:'Figma, Claude', thumb:0, h:.70 },
  { id:'onevoice', tn:'onevoice-thumb-v4', name:'One Voice',   role:'App concept, brand identity, UI/UX & motion', idea:'A personal app: train a model on your own voice, then hear the songs you love sung back by you, each in the style of the artist who made it famous. It began as a voice cloner; I turned it personal, so no one else\'s voice is ever used and consent sits in every step.', did:'I named it, designed the Signal logo and the whole app in a dark, liquid-glass look with dot-matrix motion, mapped the sitemap, journey and flow, directed the trailer, and built it with Claude as a working Android app that records with the real microphone. Next: training the voice model on my own laptop.', tools:'Figma, Claude', thumb:0, h:.70,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/onevoice-reel.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/onevoice-reel-poster', after:1, portrait:true, label:'App trailer', band:'#0D0410' },
    more:[{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/onevoice-motion.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/onevoice-motion-poster', after:9, silent:true, label:'Motion screens', band:'#0D0410' }] },
  { id:'wizard',   name:"Wizard's Anarchy", role:'Character concepts, story & UI', idea:'A portfolio you play instead of scroll. I turned my character concepts into a short story game: a cursed village, a wizard who is me, and four heroes you can pick to see how each one was made. The ideas and characters are mine; the final drawings are by an illustrator I commissioned.', did:'I wrote the story, came up with every character (idea, look, personality and backstory), sketched them rough and briefed an illustrator to draw the final art. I designed every screen in Figma, then built it as a playable web game.', tools:'Figma, Illustrator, Photoshop, JavaScript, Claude', thumb:0, h:.70, play:'wizard', playFirst:true,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/wizard-trailer.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/wizard-trailer-poster', after:1, silent:true, label:'Trailer', band:'#1b0f2c' } },
  { id:'obo',      name:'OBO',         role:'Brand identity', idea:'Streetwear that leads with confidence: one heavy, extruded wordmark in Impact Orange against black, white and concrete greys, strong enough to work as a tag, a pattern or a full drop campaign.', did:'I designed the identity and set its mood: how the brand should be portrayed.', tools:'Illustrator, Photoshop', thumb:8, h:.88 },
  { id:'woke',     name:'Woke Pixels', role:'Thesis project, solo designer', idea:'My favourite project. I wanted to push back against woke culture in gaming, so I chose my own style, wrote the story and created the characters and stages. The concepts are mine: I am not an illustrator, I am a designer who knows how to conceptualise.', did:'My thesis project as a solo designer: the identity, the story, the character and stage concepts, and the UI.', tools:'Figma, Illustrator', thumb:9, h:.94,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/woke-trailer.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/woke-trailer-poster', after:2 } },
  { id:'keeso',    name:'Keeso',       role:'Design lead', idea:'I wanted Keeso to look professional and sophisticated, not another Gen Z skincare brand with an \'it girl\' vibe. So I built an identity that holds its own as a luxury brand among every skincare brand in Pakistan.', did:'I led the design and created the brand identity, website, Instagram page, packaging and bottle design.', tools:'Figma, Illustrator', thumb:8, h:.74,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/keeso-reel.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/keeso-reel-poster', after:1, portrait:true, silent:true, label:'Brand reel', band:'#2e1a11' } },
  { id:'biotan',   name:'Biotan',      role:'Art director, in-house at Mahmood Group', idea:'Every brand in this space looked the same: the same ads, the same models, the same studio visuals. I wanted Biotan to feel European, with sophistication and luxury you can see in the visuals themselves.', did:'I set the tone and mood of the brand, mainly for social media reels, static posts and web graphics.', thumb:0, h:.94 },
  { id:'nest',     name:'Nest & Co',   role:'UI designer, VR app', idea:'As the UI/UX designer, my focus was the product thinking behind the screens: the features, the user flow and the journey map.', did:'I worked as the UI designer and helped the team ship a VR app, designing its interface in Bezi.', tools:'Figma, Bezi, Miro', thumb:9, h:.80, tn:'nest-thumb2' },
  { id:'gardians', name:'Gardians',    role:'Brand identity designer, board game', idea:'The team came to me with only an idea. It is a game of attack and defence, so I chose colours and a style that make the two sides unmistakable, then designed the board, the cards and the packaging around them.', did:'I designed the identity, the cards and the packaging, and set the rules of the game.', tools:'Illustrator, Photoshop', thumb:8, h:.66,
    video:{ src:'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/gardians-box.mp4', poster:'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/gardians-box-poster', after:11, silent:true, label:'Box in motion' } }
];
PROJECTS.forEach((p,i) => { p.i = i; p.thumbSrc = url(p.tn||p.id+'-thumb'); p.slides = IMGS[p.id].map(([src,w,h]) => ({src:url(src), w, h})); });
const N = PROJECTS.length, two = n => String(n).padStart(2,'0');
// work filter: which group of stages is showing (All, Branding, UI/UX, Game design)
const CATS = {"sokcs": "branding", "castle": "game uiux", "mizan": "uiux", "hawwal": "branding", "wizard": "game", "obo": "branding", "woke": "game", "keeso": "branding", "biotan": "branding", "nest": "uiux", "gardians": "branding game", "onevoice": "uiux"};
PROJECTS.forEach(p => p.cats = (CATS[p.id] || '').split(' '));
const FILTERS = { branding:'branding', uiux:'uiux', 'game-design':'game' };   // link slug -> group
let curF = 'all';
const has = (p, f = curF) => f === 'all' || p.cats.includes(f);
const listF = () => PROJECTS.filter(p => has(p));
const homeHash = () => { const s = Object.keys(FILTERS).find(k => FILTERS[k] === curF); return s ? '#/' + s : '#/'; };
const stepF = (p, d) => { const L = listF(), k = L.indexOf(p); return k < 0 ? PROJECTS[(p.i + d + N) % N] : L[(k + d + L.length) % L.length]; };
const nextOf = p => stepF(p, 1), prevOf = p => stepF(p, -1);

const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
let store = null; try { store = window.sessionStorage; } catch(e) {}
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- clock + email ---------- */
const clock = $('#clock');
const fmt = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Karachi'});
const tick = () => clock.textContent = fmt.format(new Date());
tick(); setInterval(tick, 10000);
const toast = $('#toast');
function say(msg){ toast.textContent = msg; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(()=>toast.classList.remove('show'),2200); }
$('#copy-email').addEventListener('click', async () => {
  const email = 'shahzaibaamir24@gmail.com';
  try { await navigator.clipboard.writeText(email); say('Email copied'); }
  catch(e){ location.href = 'mailto:'+email; }
});

/* ---------- cursor: pixel reticle that turns into a label ---------- */
const cur$ = $('#cursor'), curLabel = cur$.querySelector('span');
if (fine) {
  document.body.classList.add('has-cursor');
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    const t = e.target.closest && e.target.closest('[data-cursor]');
    const label = t ? t.dataset.cursor : '';
    if (label !== curLabel.textContent) curLabel.textContent = label;
    cur$.classList.toggle('label', !!label);
    cur$.classList.toggle('link', !label && !!(e.target.closest && e.target.closest('a,button')));
  }, {passive:true});
  document.addEventListener('pointerleave', () => cur$.classList.add('gone'));
  document.addEventListener('pointerenter', () => cur$.classList.remove('gone'));
  (function loop(){ cx += (x-cx)*.35; cy += (y-cy)*.35; cur$.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
}

/* ---------- strip ---------- */
const strip = $('#strip'), wrap = document.querySelector('.strip-wrap');
const hTop = $('#h-top'), hBottom = $('#h-bottom');
const defTop = hTop.textContent, defBottom = hBottom.textContent;
const POP = 1.75;
function unpop(){ strip.classList.remove('popping'); strip.querySelectorAll('.pop').forEach(n => n.classList.remove('pop')); strip.querySelectorAll('li').forEach(n => n.style.transform = ''); }
// make room for a popped tile: its neighbours slide aside by exactly the width it grows, so none is covered
// the hovered tile itself never moves (it keeps whatever offset it already had), so the cursor stays on it while the rest re-arrange
function makeRoom(li, ox, w){
  const total = (POP - 1) * w, left = total * ox / 100, right = total - left;
  const m = /translateX\((-?[\d.]+)px\)/.exec(li.style.transform || ''), base = m ? +m[1] : 0;
  let before = true;
  for (const n of strip.children) { if (n === li) { before = false; continue; } n.style.transform = `translateX(${base + (before ? -left : right)}px)`; }
}
let leaveT = 0;   // leaving one tile for the next must not reset the row in between, or it jumps under the cursor
// three copies of the list so the strip can loop forever; the middle copy is "home".
// each copy = the projects, then one locked "Stage ??" that opens the hidden game
const COPIES = 3, M = N + 1;
const LOCK = { top:'Hidden work, unlock it by playing', bottom:'Stage ?? (locked)' };
const QSVG = '<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">' + ['..XXXX..','.XX..XX.','.XX..XX.','....XX..','...XX...','...XX...','........','...XX...']
  .flatMap((r,y) => [...r].map((ch,x) => ch === 'X' ? `<rect x="${x}" y="${y}" width="1" height="1"/>` : '')).join('') + '</svg>';
const openLocked = () => { const q = document.getElementById('qm'); if (q) q.click(); };
for (let c = 0; c < COPIES; c++) {
  PROJECTS.forEach((p,i) => {
    const li = document.createElement('li');
    li.style.height = `calc(${p.h} * var(--strip-h) + var(--lv))`;
    li.dataset.i = i;
    if (c !== 1) li.setAttribute('aria-hidden','true');
    li.innerHTML = `<button type="button" data-cursor="View" aria-label="Open ${p.name}"${c!==1?' tabindex="-1"':''}><img src="${p.thumbSrc}" crossorigin="anonymous" alt="${c===1?p.name:''}" loading="eager" decoding="async">${p.play ? '<span class="play-badge px">Playable</span>' : ''}</button>`
      + `<span class="lv px" aria-hidden="true"><i>Stage ${two(i+1)}</i> ${p.name}${p.featured ? ' <b>★</b>' : ''}</span>`;
    const btn = li.firstChild, img = li.querySelector('img');
    btn.addEventListener('mouseenter', () => {
      if (!fine) { firstSlide(p); thumbReady(img); return; }   // touch: the centred tile names itself instead
      hTop.textContent = p.role; hBottom.textContent = p.name + (p.year ? ` (${p.year})` : '');
      const r = btn.getBoundingClientRect(), grow = (POP - 1) * r.width / 2;
      const ox = r.left - grow < 16 ? 0 : (r.right + grow > innerWidth - 16 ? 100 : 50);
      btn.style.transformOrigin = ox + '% 100%';
      clearTimeout(leaveT); strip.querySelectorAll('.pop').forEach(n => { if (n !== li) n.classList.remove('pop'); });
      strip.classList.add('popping'); li.classList.add('pop'); makeRoom(li, ox, r.width);
      firstSlide(p); thumbReady(img);
    });
    btn.addEventListener('mouseleave', () => { if (!fine) return; clearTimeout(leaveT); leaveT = setTimeout(() => { hTop.textContent = defTop; hBottom.textContent = defBottom; unpop(); }, 140); });
    btn.addEventListener('focus', () => btn.dispatchEvent(new Event('mouseenter')));
    btn.addEventListener('blur', () => btn.dispatchEvent(new Event('mouseleave')));
    btn.addEventListener('pointerdown', () => { firstSlide(p); thumbReady(img); });
    btn.addEventListener('click', () => { p.li = li; p.thumbImg = img; from = img; location.hash = '#/' + p.id; });
    if (c === 1) { p.li = li; p.thumbImg = img; }
    strip.appendChild(li);
  });
  const li = document.createElement('li');
  li.className = 'locked';
  li.style.height = `calc(.66 * var(--strip-h) + var(--lv))`;
  li.style.width = `calc(.66 * var(--strip-h) * 4 / 3)`;
  if (c !== 1) li.setAttribute('aria-hidden','true');
  li.innerHTML = `<button type="button" data-cursor="Locked" aria-label="Locked stage: play the hidden game"${c!==1?' tabindex="-1"':''}><span class="lock">${QSVG}</span></button><span class="lv px" aria-hidden="true"><i>Stage ??</i> Locked</span>`;
  const btn = li.firstChild;
  btn.addEventListener('mouseenter', () => { if (!fine) return; clearTimeout(leaveT); hTop.textContent = LOCK.top; hBottom.textContent = LOCK.bottom;
    strip.querySelectorAll('.pop').forEach(n => { if (n !== li) n.classList.remove('pop'); });
    strip.classList.add('popping'); li.classList.add('pop'); btn.style.transformOrigin = '50% 100%'; makeRoom(li, 50, btn.getBoundingClientRect().width); });
  btn.addEventListener('mouseleave', () => { if (!fine) return; clearTimeout(leaveT); leaveT = setTimeout(() => { hTop.textContent = defTop; hBottom.textContent = defBottom; unpop(); }, 140); });
  btn.addEventListener('focus', () => btn.dispatchEvent(new Event('mouseenter')));
  btn.addEventListener('blur', () => btn.dispatchEvent(new Event('mouseleave')));
  btn.addEventListener('click', openLocked);
  strip.appendChild(li);
}
/* ---------- loader: face builds up in pixels while the HP bar fills ---------- */
(function intro(){
  const el = $('#intro'), face = $('#intro-face'), nameEl = $('#intro-name'), fill = $('#hp-fill'), num = $('#hp-num');
  let seen = false; try { seen = store && store.getItem('intro') === '1'; } catch(e){}
  if (reduce || seen) { el.classList.add('done'); face.classList.add('ready'); return; }
  const fullName = nameEl.textContent; nameEl.textContent = '';
  // real loading: fonts, the face itself and the first thumbnails
  const jobs = [document.fonts ? document.fonts.ready : Promise.resolve(), loadImg(url('face-full.png'))]
    .concat(PROJECTS.slice(0,4).map(p => p.thumbImg.complete ? Promise.resolve() : new Promise(r => { p.thumbImg.addEventListener('load', r, {once:true}); p.thumbImg.addEventListener('error', r, {once:true}); })));
  let done = 0, shown = 0; const t0 = performance.now(), MIN = 1500;
  jobs.forEach(j => j.then(() => done++, () => done++));
  setTimeout(() => done = jobs.length, 6000);   // never hang on a slow network
  jobs[1].then(img => { if (!img) return;      // 8-bit build-up of the face
    const cv = $('#intro-pix'), ctx = cv.getContext('2d'), small = document.createElement('canvas'), sc = small.getContext('2d');
    const steps = [8,12,18,28,44,70,120,220]; let i = 0;
    (function step(){ const w = steps[i], h = Math.round(w*1024/764);
      small.width = w; small.height = h; sc.drawImage(img,0,0,w,h);
      ctx.imageSmoothingEnabled = false; ctx.clearRect(0,0,764,1024); ctx.drawImage(small,0,0,764,1024);
      if (++i < steps.length) setTimeout(step, 110); else setTimeout(() => face.classList.add('ready'), 120); })();
  });
  (function tick(now){
    const real = done / jobs.length, time = Math.min(1, (now - t0) / MIN);
    const goal = Math.min(real, time);
    shown = Math.min(goal, shown + Math.max((goal - shown) * .2, .015));
    const k = shown;
    fill.style.width = (Math.floor(k*25)/25*100) + '%';
    num.textContent = Math.round(k*100) + '%';
    nameEl.textContent = fullName.slice(0, Math.round(k*fullName.length));
    if (k >= .999) {
      fill.style.width = '100%'; num.textContent = '100%'; nameEl.textContent = fullName;
      setTimeout(() => { el.classList.add('done'); try { store && store.setItem('intro','1'); } catch(e){} }, 380);
      return;
    }
    requestAnimationFrame(tick);
  })(t0);
})();

/* ---------- masthead face: tilts toward the cursor, glasses lift on click ---------- */
(function mastFace(){
  const f = $('#mast-face');
  if (fine && !reduce) addEventListener('pointermove', e => {
    const r = f.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width/2) / 500));
    const dy = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height/2) / 400));
    f.style.transform = `rotateY(${dx*35}deg) rotateX(${-dy*28}deg)`;
  }, {passive:true});
  f.parentElement.addEventListener('click', () => { f.classList.remove('cool'); void f.offsetWidth; f.classList.add('cool'); });
})();

/* endless strip: when the view leaves the middle copy, jump by one copy width (invisible) */
let target = 0, raf = 0, sx = 0, setW = 0;
const measure = () => { const items = strip.children; setW = items[M].offsetLeft - items[0].offsetLeft; };
const loopFix = () => {
  if (!setW) return;
  if (curF !== 'all') { const max = wrap.scrollWidth - wrap.clientWidth; sx = Math.max(0, Math.min(max, sx)); target = Math.max(0, Math.min(max, target)); wrap.scrollLeft = sx; return; }   // a filtered row has no loop
  if (sx < setW * .5) { sx += setW; target += setW; }
  else if (sx > setW * 1.5) { sx -= setW; target -= setW; }
  wrap.scrollLeft = sx;
};
const start = () => { measure(); sx = setW; wrap.scrollLeft = sx; };
const remeasure = () => { if (curF !== 'all') return; const k = setW ? sx / setW : 1; measure(); sx = setW * k; loopFix(); };
addEventListener('load', start); addEventListener('resize', remeasure);
strip.querySelectorAll('img').forEach(im => im.complete || im.addEventListener('load', remeasure, {once:true}));
start();
wrap.addEventListener('scroll', () => { if (Math.abs(wrap.scrollLeft - sx) > 1) { sx = wrap.scrollLeft; loopFix(); } }, {passive:true});
/* touch screens have no hover: name the project nearest the middle of the screen while the strip slides */
if (!fine) {
  let tick = 0, last = -1;
  const centre = () => {
    tick = 0;
    const mid = innerWidth / 2; let best = -1, bd = 1e9;
    for (let k = 0; k < strip.children.length; k++) {
      const r = strip.children[k].getBoundingClientRect(), d = Math.abs(r.left + r.width/2 - mid);
      if (d < bd) { bd = d; best = k; }
    }
    if (best < 0) return;
    const i = best % M;
    if (i === last) return; last = i;
    if (i === N) { hTop.textContent = LOCK.top; hBottom.textContent = LOCK.bottom; return; }
    const p = PROJECTS[i];
    firstSlide(p);
    hTop.textContent = p.role; hBottom.textContent = p.name + (p.year ? ` (${p.year})` : '');
  };
  // the heading keeps the name until the visitor starts swiping
  let touched = false;
  const queue = () => { if (touched && !tick) tick = requestAnimationFrame(centre); };
  wrap.addEventListener('touchstart', () => { touched = true; }, {passive:true});
  wrap.addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue);
}
wrap.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault();
  if (!raf) target = sx;
  target += e.deltaY;
  if (!raf) raf = requestAnimationFrame(function step(){
    const d = target - sx;
    sx += d * (reduce ? 1 : .14); loopFix();
    raf = Math.abs(d) > .5 ? requestAnimationFrame(step) : 0;
  });
}, {passive:false});
$('#home').addEventListener('wheel', e => { if (!wrap.contains(e.target)) wrap.dispatchEvent(new WheelEvent('wheel', e)); }, {passive:true});

/* ---------- WebGL ripple (blends texture a -> b while moving rect from -> to) ---------- */
const canvas = $('#gl');
const gl = reduce ? null : canvas.getContext('webgl', {premultipliedAlpha:true, alpha:true, antialias:false, powerPreference:'high-performance'});
let glReady = false, idxCount, uni = {}, tex;
function initGL(){
  const vs = `
    attribute vec2 a;
    uniform vec4 uFrom, uTo; uniform vec2 uRes; uniform float uP, uT;
    varying vec2 vUv; varying float vShade, vP;
    void main(){
      vUv = a;
      float d = distance(a, vec2(.5, 1.));
      float p = clamp(uP*1.45 - d*.45, 0., 1.);
      p = p*p*(3.-2.*p);
      vP = p;
      vec4 r = mix(uFrom, uTo, p);
      vec2 pos = r.xy + a*r.zw;
      float bend = sin(uP*3.14159);
      float w = sin(a.x*6.2832 + uT*2.2 + a.y*2.) * sin(a.y*3.14159);
      pos.y += w * bend * 0.045 * r.w;
      pos.x += sin(a.y*5.5 + uT*1.7) * bend * 0.02 * r.z;
      vShade = w * bend;
      vec2 c = pos / uRes * 2. - 1.;
      gl_Position = vec4(c.x, -c.y, 0., 1.);
    }`;
  const fs = `
    precision mediump float;
    uniform sampler2D uTex, uTex2; varying vec2 vUv; varying float vShade, vP;
    void main(){
      vec4 c = mix(texture2D(uTex, vUv), texture2D(uTex2, vUv), smoothstep(.2, .8, vP));
      c.rgb *= 1. + vShade*.18;
      gl_FragColor = vec4(c.rgb * c.a, c.a);   // premultiplied: the cheap path for the page compositor
    }`;
  const sh = (t,s) => { const o = gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); return o; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.useProgram(prog);
    const G = 48, v = [], ix = [];
    for (let y=0;y<=G;y++) for (let x=0;x<=G;x++) v.push(x/G, y/G);
    for (let y=0;y<G;y++) for (let x=0;x<G;x++){ const i=y*(G+1)+x; ix.push(i,i+1,i+G+1, i+1,i+G+2,i+G+1); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    idxCount = ix.length;
    const loc = gl.getAttribLocation(prog,'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    ['uFrom','uTo','uRes','uP','uT','uTex','uTex2'].forEach(n => uni[n] = gl.getUniformLocation(prog,n));
    tex = [gl.createTexture(), gl.createTexture()];
    glReady = true;
  }
}
if (gl) {
  initGL();
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); glReady = false; });
  canvas.addEventListener('webglcontextrestored', initGL);
}
// get a picture ready for the GPU without freezing the page: decode it and shrink it to <=1024px
// on a background thread (createImageBitmap), so the first frames of the ripple don't hitch
async function prep(img){
  if (!img) return null;
  try { if (img.decode) await img.decode(); } catch(e) {}
  if (!img.naturalWidth) return null;
  if (window.createImageBitmap) {
    try {
      const w = Math.min(1024, img.naturalWidth), h = Math.max(1, Math.round(img.naturalHeight * w / img.naturalWidth));
      return await createImageBitmap(img, {resizeWidth:w, resizeHeight:h, resizeQuality:'medium'});
    } catch(e) {}
  }
  return img;
}
const thumbCache = new WeakMap();   // homepage thumbnails, prepared on hover / touch so a click starts the ripple at once
function thumbReady(img){
  if (!img) return Promise.resolve(null);
  if (!thumbCache.has(img)) thumbCache.set(img, prep(img));
  return thumbCache.get(img);
}
const slideCache = new Map();   // first slide of each project, decoded once (on hover) and reused
function firstSlide(p){
  if (slideCache.has(p.id)) { const v = slideCache.get(p.id); slideCache.delete(p.id); slideCache.set(p.id, v); return v; }
  const v = loadImg(p.slides[0].src).then(prep);
  slideCache.set(p.id, v);
  if (slideCache.size > 5) slideCache.delete(slideCache.keys().next().value);
  return v;
}
function rectOf(el){ const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }
function ripple(a, b, from, to, dur, reverse){
  return new Promise(res => {
    if (!glReady || gl.isContextLost() || document.hidden || !a || !b) return res(false);
    const dpr = Math.min(devicePixelRatio||1, 1.5), cw = Math.round(innerWidth*dpr), ch = Math.round(innerHeight*dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }   // resizing reallocates the buffer: only when needed
    gl.viewport(0,0,cw,ch);
    try {
      [a,b].forEach((img,k) => {
        gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, tex[k]);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      });
    } catch(e){ return res(false); }
    gl.uniform1i(uni.uTex, 0); gl.uniform1i(uni.uTex2, 1);
    gl.uniform4f(uni.uFrom, ...from); gl.uniform4f(uni.uTo, ...to);
    gl.uniform2f(uni.uRes, innerWidth, innerHeight);
    canvas.style.display = 'block'; document.documentElement.classList.add('rippling');
    const guard = setTimeout(() => res(true), dur + 800);
    // the clock starts on the second painted frame, after the page has settled under the canvas,
    // so a slow first frame (repaint, texture upload) can't make the ripple jump ahead
    let t0 = null, warm = 0;
    requestAnimationFrame(function frame(now){
      if (t0 === null && ++warm >= 2) t0 = now;
      const k = t0 === null ? 0 : Math.min(1, (now - t0)/dur), p = reverse ? 1 - k : k;
      gl.uniform1f(uni.uP, p); gl.uniform1f(uni.uT, t0 === null ? 0 : (now - t0)/1000);
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, idxCount, gl.UNSIGNED_SHORT, 0);
      if (k < 1) requestAnimationFrame(frame); else { clearTimeout(guard); res(true); }
    });
  });
}
const hideGL = () => { canvas.style.display = 'none'; document.documentElement.classList.remove('rippling'); };
const visible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; };

/* ---------- project view: one long scroll, like the Figma board ---------- */
const view = $('#project'), scroller = $('#p-scroll'), slidesEl = $('#p-slides');
const xpFill = $('#xp-fill'), xpStage = $('#xp-stage');
let cur = null, from = null;
// "Built and playable" block for playable projects (Castle Rush)
function playHTML(p){
  if (p && p.play === 'wizard') return `<div class="pp-land"><img src="/wizards-anarchy/preview.jpg" alt="Wizard's Anarchy title screen" loading="lazy"><button type="button" class="pp-start px">&#9654; Play here</button></div>
  <div class="pp-text">
    <p class="px pp-tag">Playable - A portfolio you play</p>
    <h2>Meet the wizard. Pick a hero.</h2>
    <p class="pp-lede">Wizard's Anarchy is my character design portfolio as a short game. Knock on the wizard's door, hear the story of the cursed village, then open the character library to see each hero's stats, backstory and how they went from my rough idea to final art.</p>
    <dl class="pp-rows">
      <div><dt>Story</dt><dd>A witch's curse, a wizard who is me, and you as the one the curse can't touch</dd></div>
      <div><dt>Characters</dt><dd>Mecha 20, Dutch Wan, Witch V1 and Takeshi V: my concepts, stats and backstories, final art by a commissioned illustrator</dd></div>
      <div><dt>Process</dt><dd>Transform Yourself plays every character from sketch to final art</dd></div>
      <div><dt>Build</dt><dd>Designed in Figma, built as a web game with Claude (AI) for the code</dd></div>
    </dl>
    <div class="pp-btns"><a class="pp-btn solid" href="/wizards-anarchy/" target="_blank" rel="noopener">&#9654; Play full screen</a></div>
  </div>`;
  return `<div class="pp-phone"><img src="/castle-rush/preview.jpg" alt="Castle Rush gameplay" loading="lazy"><button type="button" class="pp-start px">&#9654; Play here</button></div>
  <div class="pp-text">
    <p class="px pp-tag">Playable - Designed and built from scratch</p>
    <h2>I designed it, then I built it.</h2>
    <p class="pp-lede">Castle Rush began as my game design and UI/UX project. I took it the whole way from Figma to a finished game: rules and balancing, every screen, animation and sound, then built it as a web game and an Android app.</p>
    <dl class="pp-rows">
      <div><dt>Design</dt><dd>Dice-to-card rules, 5-try rounds, shields, charged attacks, 6 rival kingdoms</dd></div>
      <div><dt>UI/UX</dt><dd>Every screen designed in Figma, then animated: loading, results, level-ups</dd></div>
      <div><dt>Build</dt><dd>HTML5 canvas and JavaScript, built with Claude (AI) for the code</dd></div>
      <div><dt>Playable</dt><dd>Web game and Android app (APK v1.4, direct download), saves progress on device</dd></div>
    </dl>
    <div class="pp-btns"><a class="pp-btn solid" href="/castle-rush/" target="_blank" rel="noopener">&#9654; Play full screen</a><a class="pp-btn" href="/castle-rush/CastleRush.apk" download>Download for Android <small>APK, 5.4 MB</small></a></div>
  </div>`;
}
function setupPlay(p){
  const box = slidesEl.querySelector('.p-play'); if (!box) return;
  const wiz = p.play === 'wizard', dir = wiz ? '/wizards-anarchy/' : '/castle-rush/';
  box.querySelector('.pp-start').addEventListener('click', e => {
    e.stopPropagation();
    if (matchMedia('(max-width:760px)').matches) { location.href = dir; return; }
    const ph = box.querySelector(wiz ? '.pp-land' : '.pp-phone'); ph.classList.add('live');
    ph.innerHTML = wiz ? '<iframe src="/wizards-anarchy/" title="Wizard\'s Anarchy game" allow="autoplay"></iframe>' : '<iframe src="/castle-rush/game.html" title="Castle Rush game" allow="autoplay"></iframe>';
  });
}

function sideHTML(p, dir){
  return `<img src="${p.thumbSrc}" crossorigin="anonymous" alt=""><span><em>${dir}</em>${p.name}</span>`;
}
function fill(p){
  $('#p-name').textContent = p.name;
  const rows = [['Year',p.year],['Role',p.role],['Tools',p.tools]].filter(r => r[1]);
  $('#p-meta').innerHTML = rows.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#p-idea').innerHTML = p.idea ? `<span class="px">The idea</span>${p.idea}` : ''; $('#p-idea').hidden = !p.idea;
  $('#p-did').textContent = p.did || ''; $('#p-did').hidden = !p.did;
  const imgs = p.slides.map((s,i) =>
    `<img src="${s.src}" width="${s.w}" height="${s.h}" alt="${p.name}, image ${i+1} of ${p.slides.length}" crossorigin="anonymous" decoding="async" loading="${i<1?'eager':'lazy'}">`);
  const vidBox = V => `<div class="p-video${V.portrait?' portrait':''}${V.blend?' blend':''}${V.silent?' silent':''}"${V.silent?'':' data-cursor="Sound on"'}${V.band?` style="background:${V.band}"`:''}><video src="${V.src}" poster="${V.poster}" muted loop playsinline preload="none" data-pre="metadata" aria-label="${p.name} ${V.label||'trailer'}"></video>${V.silent?'':'<button type="button" class="p-sound px">Sound off</button>'}<span class="p-rec px">${V.label||'Trailer'}</span></div>`;
  if (p.video) { const V = p.video; imgs.splice(V.after, 0, vidBox(V)); }
  (p.more||[]).forEach(V => imgs.splice(V.after, 0, vidBox(V)));   // extra videos: 'after' counts the videos already placed
  if (p.play) imgs.splice((p.video && !p.playFirst ? p.video.after + 1 : 1), 0, `<section class="p-play${p.play==='wizard'?' wiz':''}" data-cursor="" aria-label="Play ${p.name}">${playHTML(p)}</section>`);
  slidesEl.innerHTML = imgs.join('');
  setupPlay(p);
  setupVideo();
  const nx = nextOf(p), pv = prevOf(p);
  const prevEl = $('#side-prev'), nextEl = $('#side-next'), endEl = $('#p-end');
  prevEl.href = '#/'+pv.id; prevEl.innerHTML = sideHTML(pv, 'Previous'); prevEl.setAttribute('aria-label', 'Previous project: '+pv.name);
  nextEl.href = '#/'+nx.id; nextEl.innerHTML = sideHTML(nx, 'Next'); nextEl.setAttribute('aria-label', 'Next project: '+nx.name);
  endEl.href = '#/'+nx.id;
  endEl.innerHTML = `<span class="px">Stage clear</span><span class="end-next">Next: ${nx.name}</span><img src="${nx.thumbSrc}" crossorigin="anonymous" alt="">`;
  { const L = listF(), k = L.indexOf(p); xpStage.textContent = k < 0 ? `Stage ${two(p.i+1)}/${two(N)}` : `Stage ${two(k+1)}/${two(L.length)}`; }
  scroller.scrollTop = 0; xp();
  view.classList.remove('cleared');
  document.title = `${p.name} — Shahzaib Aamir Mughal`;
}
let vidObs = [];
function setupVideo(){
  vidObs.forEach(o => o.disconnect()); vidObs = [];
  slidesEl.querySelectorAll('.p-video').forEach(box => {
    const v = box.querySelector('video'), btn = box.querySelector('.p-sound');
    const sync = () => { btn.textContent = v.muted ? 'Sound off' : 'Sound on'; box.dataset.cursor = v.muted ? 'Sound on' : 'Mute'; box.classList.toggle('live', !v.muted); };
    if (btn) box.addEventListener('click', e => { e.stopPropagation(); v.muted = !v.muted; if (v.paused) v.play().catch(()=>{}); sync(); });
    if (reduce) { v.controls = true; return; }
    const o = new IntersectionObserver(([en]) => { if (en.isIntersecting) v.play().catch(()=>{}); else v.pause(); }, {threshold:.35});
    o.observe(box); vidObs.push(o);
  });
}
function xp(){
  const max = scroller.scrollHeight - scroller.clientHeight;
  const k = max > 0 ? scroller.scrollTop / max : 0;
  xpFill.style.width = (Math.floor(k*20)/20*100) + '%';
  if (k > .985) view.classList.add('cleared');
}
scroller.addEventListener('scroll', xp, {passive:true});
/* ---------- phones: tap a slide to read it up close (desktop: a click on a slide goes back home) ---------- */
const zoom = document.createElement('div');
zoom.id = 'zoom'; zoom.hidden = true;
zoom.innerHTML = '<div class="z-sc"><img alt=""></div><button type="button" class="z-x px">Close</button><span class="z-hint px">Drag to look around. Double-tap to fit.</span>';
document.body.appendChild(zoom);
const zSc = zoom.querySelector('.z-sc'), zImg = zoom.querySelector('img');
let zFit = false;
function zoomTo(rx, ry){
  zSc.classList.toggle('fit', zFit);
  if (zFit) return;
  requestAnimationFrame(() => {
    zSc.scrollLeft = rx * zImg.clientWidth - zSc.clientWidth / 2;
    zSc.scrollTop  = ry * zImg.clientHeight - zSc.clientHeight / 2;
  });
}
function openZoom(img, e){
  const r = img.getBoundingClientRect();
  const rx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), ry = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  zImg.src = img.currentSrc || img.src; zImg.alt = img.alt;
  zFit = false; zoom.hidden = false; document.body.classList.add('zooming');
  const go = () => zoomTo(rx, ry);
  zImg.complete ? go() : zImg.addEventListener('load', go, {once:true});
}
function closeZoom(){ zoom.hidden = true; document.body.classList.remove('zooming'); zImg.removeAttribute('src'); }
zoom.querySelector('.z-x').addEventListener('click', closeZoom);
let zLast = 0;
zImg.addEventListener('click', e => {   // double-tap toggles fit / zoom, keeping the tapped spot in view
  const now = performance.now();
  if (now - zLast < 320) {
    const r = zImg.getBoundingClientRect();
    const rx = (e.clientX - r.left) / r.width, ry = (e.clientY - r.top) / r.height;
    zFit = !zFit; zoomTo(rx, ry); zLast = 0;
  } else zLast = now;
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !zoom.hidden) { e.stopImmediatePropagation(); closeZoom(); } }, true);
addEventListener('hashchange', () => { if (!zoom.hidden) closeZoom(); });
slidesEl.addEventListener('click', e => {
  if (e.target.closest('.p-play')) return;
  if (!fine && e.target.tagName === 'IMG') { openZoom(e.target, e); return; }
  location.hash = homeHash();
});
['#side-prev','#side-next','#p-end'].forEach(s => {
  const a = $(s);
  a.addEventListener('click', e => { from = e.currentTarget.querySelector('img'); });
  a.addEventListener('pointerenter', () => { const t = PROJECTS.find(x => '#/' + x.id === a.getAttribute('href')); if (t) firstSlide(t); });
});

async function waitFor(img){
  if (!img || (img.complete && img.naturalWidth)) return;
  await new Promise(r => { const t = setTimeout(r, 2500), done = () => { clearTimeout(t); r(); };
    img.addEventListener('load', done, {once:true}); img.addEventListener('error', done, {once:true}); });
}
async function openProject(p, src){
  $('#about').hidden = true; document.body.classList.remove('about-open');
  const switching = !!cur;
  const fromImg = src && visible(src) && src.complete && src.naturalWidth && $('#intro').classList.contains('done') ? src : null;
  const fromRect = fromImg ? rectOf(fromImg) : null;
  // prepare both pictures while the old project fades out, instead of one after the other
  const slideP = firstSlide(p);
  if (switching) view.classList.add('swap');
  const [fromCopy] = await Promise.all([fromImg ? (thumbCache.has(fromImg) ? thumbCache.get(fromImg) : prep(fromImg)) : null, switching ? wait(reduce ? 0 : 200) : null]);
  cur = p; fill(p);
  view.hidden = false; view.classList.add('entering');
  scroller.scrollTop = 0; xp();   // a hidden view keeps its old scroll position, so reset once it is shown
  const first = slidesEl.firstElementChild;
  first.style.visibility = 'hidden';
  // switching projects: bring the new page in while the picture flies, instead of after it lands
  // (it used to stay faded out under the ripple and blink in at the end, which read as a stutter)
  if (switching) { void view.offsetWidth; view.classList.remove('swap'); }
  let did = false;
  if (fromCopy) {
    const sImg = await slideP;
    if (!switching) { view.style.background = 'transparent'; p.li.classList.add('is-hidden'); unpop(); }
    const toRect = rectOf(first);
    if (!switching) view.style.visibility = 'hidden';   // only the ripple and the homepage get composited
    did = await ripple(fromCopy, sImg, fromRect, toRect, 1100);
    view.style.visibility = '';
    view.style.background = '';
  }
  await waitFor(first);
  // the ripple is done and holds still: decode the landing slide now (doing it mid-flight dropped frames),
  // then show the page and keep the ripple canvas over it for two more frames so the hand-over never blinks
  if (first.decode) await Promise.race([first.decode().catch(() => {}), wait(350)]);
  first.style.visibility = '';
  view.classList.remove('entering','swap');
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  hideGL();
  // videos wait until the page has landed, so creating them can't stall the opening animation
  view.querySelectorAll('video[data-pre]').forEach(v => { v.preload = v.dataset.pre; v.removeAttribute('data-pre'); });
  { const li = p.li; setTimeout(() => { if (!view.classList.contains('folding')) li.classList.remove('is-hidden'); }, 450); }   // after the page has faded over it
  if (!did && !switching) view.animate([{opacity:0},{opacity:1}], {duration: reduce?1:300});
  scroller.focus({preventScroll:true});
  if (!fine) { let seen = false; try { seen = store && store.getItem('zoomhint') === '1'; } catch(e){}
    if (!seen) { setTimeout(() => say('Tap any slide to zoom in'), 900); try { store && store.setItem('zoomhint','1'); } catch(e){} } }
  // get the neighbours ready, so the side thumbnails open without a wait
  setTimeout(() => { if (cur === p) { firstSlide(nextOf(p)); firstSlide(prevOf(p)); } }, 1200);
}
async function closeProject(){
  const p = cur;
  // fold the image nearest the middle of the screen back into its thumbnail
  // only real images can fold (not the reel, the play block or the "Next" card at the end)
  let best = null, bestD = 1e9;
  const imgsAll = [...slidesEl.querySelectorAll(':scope > img')], loaded = imgsAll.filter(i => i.complete && i.naturalWidth);
  for (const img of (loaded.length ? loaded : imgsAll)) {
    const r = img.getBoundingClientRect();
    const d = Math.abs(r.top + r.height/2 - innerHeight/2);
    if (d < bestD) { bestD = d; best = img; }
  }
  // at the end of a project no image is on screen: bring the nearest one into view so it can still fold home
  if (best) { const r = best.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) { scroller.scrollTop += r.top + r.height/2 - innerHeight/2; } }
  if (best && !(best.complete && best.naturalWidth)) await waitFor(best);
  // fold back into whichever copy of the tile is nearest the middle of the screen
  let bd = 1e9; for (let c = 0; c < COPIES; c++) { const li = strip.children[c*M + p.i], r = li.getBoundingClientRect(), d = Math.abs(r.left + r.width/2 - innerWidth/2); if (d < bd) { bd = d; p.li = li; p.thumbImg = li.querySelector('img'); } }
  const canRipple = glReady && best && best.complete && best.naturalWidth && p.thumbImg.complete;
  if (canRipple) {
    const r = p.li.getBoundingClientRect();
    if (r.right > innerWidth || r.left < 0) { sx += r.left - innerWidth/2 + r.width/2; loopFix(); }
    const [tA, tB] = await Promise.all([thumbReady(p.thumbImg), prep(best)]);
    const fromR = rectOf(best);
    view.style.background = 'transparent'; view.classList.add('entering','folding'); best.style.visibility = 'hidden';
    p.li.classList.add('is-hidden');
    const thumbR = rectOf(p.thumbImg);
    view.style.visibility = 'hidden';
    await ripple(tA, tB, thumbR, fromR, 900, true);
    view.style.visibility = '';
    p.li.classList.remove('is-hidden'); hideGL();
  } else {
    view.animate([{opacity:1},{opacity:0}], {duration: reduce?1:250, fill:'forwards'});
    await wait(reduce ? 0 : 260);
  }
  view.getAnimations().forEach(a => a.cancel());
  slidesEl.querySelectorAll('video').forEach(v => v.pause());
  view.hidden = true; view.style.background = ''; view.classList.remove('entering','folding','swap');
  cur = null; document.title = 'Shahzaib Aamir Mughal — Brand, UI/UX & Game Designer';
}
$('#p-close').addEventListener('click', () => { location.hash = homeHash(); });
addEventListener('keydown', e => {
  if (!cur) { if (e.key === 'Escape' && !$('#about').hidden) location.hash = homeHash(); return; }
  if (e.key === 'Escape') location.hash = homeHash();
  if (e.key === 'ArrowRight') { from = $('#side-next img'); location.hash = '#/'+nextOf(cur).id; }
  if (e.key === 'ArrowLeft')  { from = $('#side-prev img'); location.hash = '#/'+prevOf(cur).id; }
});

/* ---------- work filter: toggles under "Select a stage" ---------- */
const modes = $('#modes');
modes.querySelectorAll('button').forEach(b => b.querySelector('i').textContent = two(b.dataset.f === 'all' ? N : PROJECTS.filter(p => has(p, b.dataset.f)).length));
function applyFilter(f){
  const changed = f !== curF; curF = f;
  modes.querySelectorAll('button').forEach(b => { const on = b.dataset.f === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  strip.querySelectorAll('li').forEach(li => {
    const copy = li.hasAttribute('aria-hidden');                 // the looping copies only show under All
    if (li.classList.contains('locked')) { li.hidden = f !== 'all' && copy; return; }   // the ? stage stays in every group
    const k = +li.dataset.i, show = has(PROJECTS[k]) && (f === 'all' || !copy);
    li.hidden = !show;
    if (show) li.querySelector('.lv i').textContent = `Stage ${two(f === 'all' ? k + 1 : PROJECTS.filter((p, j) => j <= k && has(p)).length)}`;
  });
  strip.classList.toggle('filtered', f !== 'all');
  if (changed) { if (f === 'all') start(); else { sx = 0; wrap.scrollLeft = 0; } }
}
modes.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  const slug = Object.keys(FILTERS).find(k => FILTERS[k] === b.dataset.f);
  location.hash = slug ? '#/' + slug : '#/'; });

/* ---------- routing (one transition at a time; the latest request wins) ---------- */
let want = null, running = false;
async function route(){
  want = location.hash.replace(/^#\/?/, '');
  if (running) return;
  running = true;
  while (true) {
    const h = want, p = PROJECTS.find(x => x.id === h);
    if (!p && h !== 'about') applyFilter(FILTERS[h] || 'all');
    if (p && cur !== p) { const src = from; from = null; await openProject(p, src); }
    else if (!p && cur) await closeProject();
    document.body.classList.toggle('about-open', h === 'about');
    if (!p) { $('#about').hidden = h !== 'about'; if (h !== 'about') document.title = 'Shahzaib Aamir Mughal — Brand, UI/UX & Game Designer'; }
    if (want === h) break;
  }
  running = false;
}
addEventListener('hashchange', route);
route();

/* ---------- cheat code: up up down down left right left right B A ---------- */
const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let pos = 0;
addEventListener('keydown', e => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
  if (pos === code.length) {
    pos = 0;
    const on = document.body.classList.toggle('eight-bit');
    window.__eightBit = on;
    say(on ? 'Cheat code accepted: 8-bit mode' : '8-bit mode off');
  }
});
})();
