(() => {
const $ = id => document.getElementById(id), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* product menu */
document.querySelectorAll('.dd').forEach(d => { const b = d.querySelector('button'), set = o => { d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
  b.addEventListener('click', e => { e.stopPropagation(); set(!d.classList.contains('open')); });
  document.addEventListener('click', e => { if (!d.contains(e.target)) set(false); });
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && d.classList.contains('open')) { set(false); b.focus(); } });
  d.addEventListener('focusout', e => { if (e.relatedTarget && !d.contains(e.relatedTarget)) set(false); }); });
/* sample call list */
const cp = $('camp');
if (cp) { const N = 240, W = [.13, .19, .27, .41], li = [...cp.querySelectorAll('.outs li')]; let n = 150, on = false, seen = false, picked = false; const btn = $('camp-b');
  const draw = () => { const a = W.map(w => Math.floor(n * w)); a[3] += n - a.reduce((x, y) => x + y); $('camp-n').textContent = `${n} of ${N} people called`; $('camp-i').style.width = n / N * 100 + '%'; li.forEach((l, i) => { l.querySelector('b').textContent = a[i]; l.querySelector('u').style.width = a[i] / n * 100 + '%'; }); btn.textContent = n >= N ? 'Start again' : on ? 'Pause' : 'Continue'; };
  btn.addEventListener('click', () => { picked = true; if (n >= N) { n = 12; on = true; } else on = !on; draw(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !picked && !RM && n < N) { on = true; draw(); } }, { threshold: .4 }).observe(cp);
  setInterval(() => { if (on && seen) { n = Math.min(N, n + 3); if (n >= N) on = false; draw(); } }, 700); draw(); }
/* monthly cost. The prices match the pricing page */
const es = $('est');
if (es) { const MIN = .5, CHAT = .25, NUM = 2.3, g = ['e-calls', 'e-min', 'e-chat'].map($), usd = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), num = n => n.toLocaleString('en-US');
  const f = () => { const [c, m, h] = g.map(x => +x.value), a = c * m * MIN, b = h * CHAT, n = c ? NUM : 0; g.forEach(x => x.style.setProperty('--p', (x.value - x.min) / (x.max - x.min) * 100 + '%'));
    $('eo-calls').textContent = num(c); $('eo-min').textContent = m + ' min'; $('eo-chat').textContent = num(h);
    $('e-callcost').textContent = usd(a); $('e-chatcost').textContent = usd(b); $('e-num').textContent = c ? usd(n) : 'Not needed'; $('e-total').textContent = usd(a + b + n); };
  g.forEach(x => x.addEventListener('input', f)); f(); }
/* contact form */
const cf = $('cf');
if (cf) { 
  const st = $('cf-s'), b = cf.querySelector('button'); cf.addEventListener('submit', async e => { e.preventDefault(); b.disabled = true; st.className = 'st full'; st.textContent = 'Sending…';
    try { const r = await fetch(cf.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(cf) }); if (!r.ok) throw 0; st.textContent = 'Thank you. Your message is with us, and we reply within one business day.'; cf.reset(); }
    catch (x) { st.className = 'st bad full'; st.textContent = 'That didn\'t send. Please try again, or email contact@brightlume.agency.'; } b.disabled = false; }); }
})();
