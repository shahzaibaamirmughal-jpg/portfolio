// Logo (and About link) download the CV as a PDF.
(() => {
const SRC = 'https://res.cloudinary.com/exsneqjm/raw/upload/portfolio/shahzaib-cv-v3.txt';
const toast = document.getElementById('toast');
const say = m => { toast.textContent = m; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('show'), 2200); };
let blob = null;
const get = () => blob || (blob = fetch(SRC).then(r => r.ok ? r.text() : Promise.reject())
  .then(t => { const b = atob(t.trim()), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Blob([u], {type:'application/pdf'}); })
  .catch(e => { blob = null; throw e; }));
document.querySelectorAll('#cv-link,.cv-dl').forEach(el => {
  el.addEventListener('pointerenter', () => get().catch(() => {}), {once:true});
  el.addEventListener('click', async e => {
    e.preventDefault();
    try {
      const href = URL.createObjectURL(await get()), a = document.createElement('a');
      a.href = href; a.download = 'Shahzaib-Aamir-Mughal-CV.pdf'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 4000);
      say('CV downloaded');
    } catch (err) { say('Download failed, please try again'); }
  });
});
})();
