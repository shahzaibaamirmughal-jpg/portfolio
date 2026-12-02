// Art direction block for projects that have one (Sokcs): framed reels + Instagram feed, styled in the brand's own identity.
(() => {
const font = document.createElement('link');
font.rel = 'stylesheet'; font.href = 'https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=Fraunces:ital,wght@0,300;0,400;1,300&display=swap';
document.head.appendChild(font);
const CSS = `
.p-ad{--r:#ee3e23;--y:#f9a21b;--k:#0a0a0a;--c:#fcf0e4;max-width:1280px;margin:0 auto;font-family:Unbounded,"Schibsted Grotesk",sans-serif;color:var(--c)}
.ad-top{background:var(--r);padding:clamp(28px,4.5vw,64px) clamp(20px,4.5vw,64px) clamp(32px,5vw,72px)}
.ad-brand{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:clamp(20px,3vw,40px)}
.ad-brand img{width:clamp(44px,4.6vw,64px);height:auto}
.ad-brand span{font-size:12px;font-weight:600;background:var(--k);padding:7px 12px}
.ad-title{font-weight:800;font-size:clamp(40px,7.4vw,108px);line-height:.88;letter-spacing:-.035em}
.ad-lede{font-size:clamp(13px,1.05vw,16px);line-height:1.5;max-width:46ch;margin:clamp(14px,2vw,22px) 0 clamp(28px,4vw,52px)}
.ad-reels{display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(10px,1.3vw,18px)}
.ad-reel{position:relative;margin:0;background:var(--k);padding:5px;cursor:pointer;transition:transform .35s cubic-bezier(.2,1.4,.4,1)}
.ad-reel:nth-child(odd){transform:rotate(-1.2deg)}
.ad-reel:nth-child(even){transform:rotate(1.2deg) translateY(14px)}
.ad-reel:hover,.ad-reel.live{transform:rotate(0) translateY(-6px) scale(1.03);z-index:2}
.ad-reel video{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#000}
.ad-tag{position:absolute;left:-6px;top:-10px;background:var(--k);color:var(--c);font-size:10px;font-weight:600;padding:5px 8px;box-shadow:0 0 0 2px var(--r)}
.ad-star{position:absolute;right:10px;top:10px;width:22px;height:22px;background:var(--r);color:var(--k);display:grid;place-items:center;font-size:12px;line-height:1}
.ad-sound{position:absolute;left:50%;bottom:-11px;transform:translateX(-50%);white-space:nowrap;background:var(--c);color:var(--k);font-size:9px;font-weight:600;padding:5px 9px;box-shadow:0 0 0 2px var(--r)}
.ad-reel.live .ad-sound{background:var(--y)}
.ad-tick{background:var(--k);overflow:hidden;white-space:nowrap;border-block:2px solid var(--r)}
.ad-tick div{display:inline-block;padding:12px 0;font-weight:800;font-size:clamp(16px,1.8vw,24px);letter-spacing:-.01em;animation:adTick 26s linear infinite}
.ad-tick b{color:var(--y);font-weight:800;margin:0 .6em}
@keyframes adTick{to{transform:translateX(-50%)}}
.ad-bottom{background:var(--k);padding:clamp(28px,4.5vw,64px) clamp(20px,4.5vw,64px)}
.ad-feedhead{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-bottom:clamp(18px,2.6vw,32px)}
.ad-feedhead h3{font-weight:800;font-size:clamp(26px,3.4vw,48px);line-height:.9;letter-spacing:-.03em}
.ad-feedhead p{font-size:12px;opacity:.6;margin-top:10px}
.ad-ig{display:inline-flex;align-items:center;gap:12px;background:var(--y);color:var(--k);padding:14px 18px 14px 14px;font-weight:800;font-size:clamp(13px,1.1vw,16px);box-shadow:5px 5px 0 var(--r);transition:transform .2s,box-shadow .2s}
.ad-ig img{width:30px;height:auto}
.ad-ig small{display:block;font-weight:400;font-size:11px;margin-top:3px}
.ad-ig:hover{color:var(--k);transform:translate(-3px,-3px);box-shadow:8px 8px 0 var(--r)}
.ad-feed{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.ad-feed img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}
@media (max-width:760px){
  .ad-reels{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:46vw;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:14px 6px 20px}
  .ad-reel{scroll-snap-align:start}
  .ad-feed{gap:3px}
}
@media (prefers-reduced-motion:reduce){.ad-tick div{animation:none}.ad-reel{transition:none}}
.p-ad.bt{--f:#283618;--o:#606c38;--s:#fefae0;--cl:#dda15e;--cp:#bc6c25;font-family:Fraunces,Georgia,serif;color:var(--s)}
.bt-folio{display:flex;justify-content:space-between;font:500 14px/1 "Schibsted Grotesk",sans-serif;letter-spacing:.02em;padding-bottom:14px;border-bottom:1px solid currentColor;opacity:.8;margin-bottom:clamp(40px,5vw,72px)}
.bt-top{background:var(--f);padding:clamp(28px,3vw,40px) clamp(20px,5vw,64px) clamp(56px,7vw,96px)}
.bt-grid{display:grid;grid-template-columns:5fr 7fr;gap:clamp(24px,4vw,64px);align-items:start}
.bt-copy .logo{width:clamp(150px,15vw,220px);display:block;margin-bottom:clamp(36px,5vw,64px)}
.bt-copy .num{font-style:italic;font-weight:300;color:var(--cl);font-size:clamp(44px,5vw,72px);line-height:1;display:block}
.bt-copy h2{font-weight:300;font-size:clamp(40px,5vw,76px);line-height:1;letter-spacing:-.02em;margin:6px 0 clamp(16px,2vw,24px)}
.bt-copy p{font:400 clamp(14px,1.1vw,16px)/1.5 "Schibsted Grotesk",sans-serif;opacity:.8;max-width:38ch;margin-bottom:clamp(24px,3vw,36px)}
.bt-btn{display:inline-block;border:1px solid var(--s);color:var(--s);font:400 clamp(17px,1.4vw,21px) Fraunces,serif;font-style:italic;padding:12px 22px;transition:background .2s,color .2s}
.bt-btn:hover{background:var(--s);color:var(--f)}
.bt-reels{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,2vw,28px)}
.bt-reel{position:relative;margin:0;cursor:pointer}
.bt-reel:nth-child(2){margin-top:clamp(40px,6vw,96px)}
.bt-reel video{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;background:#000}
.bt-reel figcaption{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(254,250,224,.35);margin-top:12px;padding-top:10px;font:400 14px "Schibsted Grotesk",sans-serif;opacity:.85}
.bt-reel figcaption i{font:300 italic 20px Fraunces,serif;color:var(--cl)}
.bt-reel .ad-sound{position:absolute;left:12px;top:12px;bottom:auto;transform:none;box-shadow:none;background:rgba(40,54,24,.85);color:var(--s);font:400 italic 14px Fraunces,serif;padding:5px 12px}
.bt-reel.live .ad-sound{background:var(--cl);color:var(--f)}
.bt-bottom{background:var(--s);color:var(--f);padding:clamp(28px,3vw,40px) clamp(20px,5vw,64px) clamp(48px,6vw,80px)}
.bt-bottom .bt-folio{margin-bottom:clamp(28px,4vw,48px)}
.bt-feedhead{display:flex;align-items:baseline;gap:18px;margin-bottom:clamp(20px,3vw,36px)}
.bt-feedhead .num{font-style:italic;font-weight:300;color:var(--cp);font-size:clamp(40px,4.4vw,64px);line-height:1}
.bt-feedhead h3{font-weight:300;font-size:clamp(34px,4vw,56px);letter-spacing:-.02em}
.bt-feed{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(8px,1vw,14px)}
.bt-feed img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}
@media (max-width:760px){.bt-grid{grid-template-columns:1fr}.bt-feed{grid-template-columns:repeat(2,1fr)}}
`;
const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
const IMG = 'https://res.cloudinary.com/exsneqjm/image/upload/f_auto,q_auto/portfolio/';
const VID = 'https://res.cloudinary.com/exsneqjm/video/upload/q_auto,vc_auto/portfolio/';
const AD = { 'Sokcs': { id:'sokcs', ig:'https://www.instagram.com/sokcsofficial/', handle:'@sokcsofficial', reels:[6,1,2,3,4,5], feed:6 },
             'Biotan': { id:'biotan', tpl:'bt', web:'https://biotan.pk', reels:[1,2], feed:8 } };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const view = document.getElementById('project'), scroller = document.getElementById('p-scroll'),
      slides = document.getElementById('p-slides'), nameEl = document.getElementById('p-name'), end = document.getElementById('p-end');
let obs = null;
function build(){
  const old = scroller.querySelector('.p-ad'); if (old) old.remove();
  if (obs) { obs.disconnect(); obs = null; }
  const name = nameEl.textContent, A = AD[name]; if (!A) return;
  const mark = `${IMG}${A.id}-mark`;
  if (A.tpl === 'bt') return biotan(name, A, mark);
  const reels = A.reels.map((n,i) => `<figure class="ad-reel" data-cursor="Sound on"><video src="${VID}${A.id}-reel${n}.mp4" poster="${IMG}${A.id}-reel${n}-poster" muted loop playsinline preload="none" data-pre="metadata" aria-label="${name} reel ${i+1}"></video><span class="ad-tag">@sokcs</span><span class="ad-star" aria-hidden="true">&#9733;</span><span class="ad-sound">Sound off</span></figure>`).join('');
  const feed = Array.from({length:A.feed}, (_,i) => `<img src="${IMG}${A.id}-feed${i+1}" alt="${name} Instagram post ${i+1}" loading="lazy" decoding="async">`).join('');
  const tick = Array(8).fill(`${A.handle}<b>&#9733;</b>Sokcs.com<b>&#9733;</b>`).join('');
  const el = document.createElement('section');
  el.className = 'p-ad'; el.setAttribute('aria-label', 'Art direction');
  el.innerHTML = `<div class="ad-top">
      <div class="ad-brand"><img src="${mark}" alt="Sokcs mark"><span>Art directed solo</span></div>
      <h2 class="ad-title">Art<br>Direction</h2>
      <p class="ad-lede">Reels and feed for the ${name} Instagram, styled to the same red, black and cream system as the identity.</p>
      <div class="ad-reels">${reels}</div>
    </div>
    <div class="ad-tick" aria-hidden="true"><div>${tick}</div></div>
    <div class="ad-bottom">
      <div class="ad-feedhead"><div><h3>The Feed</h3><p>${A.handle}</p></div>
        <a class="ad-ig" href="${A.ig}" target="_blank" rel="noopener" data-cursor="Instagram"><img src="${mark}" alt=""><span>See the full art on Instagram<small>${A.handle}</small></span></a></div>
      <div class="ad-feed">${feed}</div>
    </div>`;
  scroller.insertBefore(el, end);
  wire(el, '.ad-reel');
}
function wire(el, sel){
  const vids = [...el.querySelectorAll('video')];
  el.querySelectorAll(sel).forEach((fig, i) => fig.addEventListener('click', () => {
    const v = vids[i], on = v.muted;
    vids.forEach(o => { o.muted = true; const f = o.parentElement; f.classList.remove('live'); f.dataset.cursor = 'Sound on'; f.querySelector('.ad-sound').textContent = 'Sound off'; });
    if (on) { v.muted = false; v.play().catch(()=>{}); fig.classList.add('live'); fig.dataset.cursor = 'Mute'; fig.querySelector('.ad-sound').textContent = 'Sound on'; }
  }));
  if (reduce) { vids.forEach(v => v.controls = true); return; }
  obs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) en.target.play().catch(()=>{}); else en.target.pause(); }), {threshold:.4});
  vids.forEach(v => obs.observe(v));
}
function biotan(name, A, mark){
  const len = ['0:13','0:11'];
  const reels = A.reels.map((n,i) => `<figure class="bt-reel" data-cursor="Sound on"><video src="${VID}${A.id}-reel${n}.mp4" poster="${IMG}${A.id}-reel${n}-poster" muted loop playsinline preload="none" data-pre="metadata" aria-label="${name} reel ${i+1}"></video><span class="ad-sound">Sound off</span><figcaption><i>Reel ${['one','two'][i]}</i><span>${len[i]}</span></figcaption></figure>`).join('');
  const feed = Array.from({length:A.feed}, (_,i) => `<img src="${IMG}${A.id}-feed${i+1}" alt="${name} post ${i+1}" loading="lazy" decoding="async">`).join('');
  const el = document.createElement('section');
  el.className = 'p-ad bt'; el.setAttribute('aria-label', 'Reels and social');
  el.innerHTML = `<div class="bt-top"><div class="bt-folio"><span>Biotan</span><span>Reels &amp; social</span></div>
      <div class="bt-grid"><div class="bt-copy"><img class="logo" src="${IMG}${A.id}-logo-light" alt="Biotan logo"><span class="num">vi.</span><h2>Reels &amp; social</h2>
        <p>The campaign carried into motion and the feed: short reels and posts for ${name}, art directed in-house at Mahmood Group.</p>
        <a class="bt-btn" href="${A.web}" target="_blank" rel="noopener" data-cursor="Visit">Visit biotan.pk</a></div>
      <div class="bt-reels">${reels}</div></div></div>
    <div class="bt-bottom"><div class="bt-folio"><span>Biotan</span><span>On the feed</span></div>
      <div class="bt-feedhead"><span class="num">vii.</span><h3>On the feed</h3></div><div class="bt-feed">${feed}</div></div>`;
  scroller.insertBefore(el, end);
  wire(el, '.bt-reel');
}
// build the art-direction section after the page transition, not during it (it adds videos and many images)
let later = 0;
new MutationObserver(() => {
  const old = scroller.querySelector('.p-ad'); if (old) old.remove();
  if (obs) { obs.disconnect(); obs = null; }
  clearTimeout(later); later = setTimeout(build, 1250);
}).observe(slides, {childList:true});
new MutationObserver(() => { if (view.hidden) view.querySelectorAll('.p-ad video').forEach(v => { v.pause(); v.muted = true; }); }).observe(view, {attributes:true, attributeFilter:['hidden']});
if (slides.children.length) build();
})();
