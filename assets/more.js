(() => {
const $ = id => document.getElementById(id), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* product menu */
document.querySelectorAll('.dd').forEach(d => { const b = d.querySelector('button'), set = o => { d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
  b.addEventListener('click', e => { e.stopPropagation(); set(!d.classList.contains('open')); });
  document.addEventListener('click', e => { if (!d.contains(e.target)) set(false); });
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && d.classList.contains('open')) { set(false); b.focus(); } });
  d.addEventListener('focusout', e => { if (e.relatedTarget && !d.contains(e.relatedTarget)) set(false); }); });
/* describe your assistant: simple rules, nothing leaves the page until the visitor sends it */
const mk = $('maker');
if (mk) {
  const J = [
    [/remind|appointment|patient|no.?show/i, 'Appointment reminders', b => `Hello, this is Sophie calling from ${b}. You have an appointment tomorrow at 10 am. Can you still make it?`, ['Can you still come?', 'If not, which new time suits you?', 'Is there anything the team should know?'], ['Your calendar is updated', 'A confirmation goes out by text or WhatsApp', 'Questions it can\'t answer go to your team'], 1],
    [/propert|flat|house|viewing|real estate|rent/i, 'New property leads', b => `Hello, this is Sophie from ${b}. You just asked about one of our properties. Is now a good time for two quick questions?`, ['Are you looking to buy or rent?', 'What is your budget, and which area?', 'When would you like to view it?'], ['The viewing goes in your calendar', 'The lead is saved with budget and area', 'Your agent gets a short summary'], 1],
    [/renew|payment|invoice|due|overdue|policy|emi/i, 'Payment and renewal reminders', b => `Hello, this is Sophie from ${b}. I'm calling about a renewal that's due this month. Is this a good time?`, ['Have you already renewed or paid?', 'Would you like the link again?', 'Which day would suit you?'], ['The payment link is sent by text or WhatsApp', 'Promised dates are written down', 'Anyone upset or unsure is passed to a person'], 1],
    [/old|past|list|win.?back|again|inactive|lapsed/i, 'Calling past customers', b => `Hello, this is Sophie from ${b}. It's been a while since your last visit, so I'm calling to see if we can help with anything.`, ['How was your last visit?', 'Is there anything you need now?', 'Shall I book a time for you?'], ['Interested people are put at the top of your list', 'New bookings go in your calendar', 'Anyone who says no isn\'t called again'], 1],
    [/table|restaurant|hotel|room|reserv/i, 'Bookings and reservations', b => `Hello, thanks for calling ${b}. This is Sophie. Would you like to make a booking?`, ['Which day and time?', 'For how many people?', 'Any allergies or special requests?'], ['The booking goes in your system', 'A confirmation is sent', 'Special requests are passed to your team'], 1],
    [/order|deliver|return|refund|shop|store|parcel/i, 'Order questions', b => `Hello, thanks for contacting ${b}. This is Sophie. May I have your order number?`, ['What is your order number?', 'What went wrong?', 'Would you like an exchange or a refund?'], ['The tracking link is sent', 'Returns are started', 'Difficult cases go to your team with notes'], 0],
    [/lead|enquir|inquir|form|ad\b|ads\b|call back|callback/i, 'New enquiries', b => `Hello, this is Sophie from ${b}. You just sent us an enquiry, so I'm calling to help. Is now a good time?`, ['What are you looking for?', 'When do you need it?', 'What time suits you for a call or visit?'], ['A meeting is booked with your team', 'The lead is saved in your CRM', 'You get a short summary'], 1],
    [/./, 'Answering your customers', b => `Hello, thanks for contacting ${b}. This is Sophie. How can I help?`, ['What do you need help with?', 'When would suit you?', 'What is your name and number?'], ['The answer is given, or a time is booked', 'You get a short summary', 'Anything it isn\'t sure about goes to your team'], 1]];
  const t = $('m-text'), biz = $('m-biz'), lang = $('m-lang'), out = $('m-plan');
  const el = (n, c, x) => { const e = document.createElement(n); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const row = (k, v) => { const d = el('div'); d.append(el('dt', '', k), v); return d; }, dd = x => { const d = el('dd'); d.append(x); return d; }, ul = a => { const u = el('ul', 'ticks'); a.forEach(x => u.append(el('li', '', x))); return u; };
  const make = focus => { const s = t.value.trim(); if (!s) { t.focus(); return; }
    const chatOnly = /whats.?app|chat|message|text/i.test(s) && !/call|phone|ring/i.test(s), j = J.find(x => x[0].test(s)), b = biz.value.trim() || 'your business', call = j[5] && !chatOnly;
    const h = el('h3', '', j[1]); h.tabIndex = -1; const dl = el('dl'), say = el('dd', 'say', j[2](b));
    dl.append(row('It could start like this', say), row('Then it asks', dd(ul(j[3]))), row('Afterwards', dd(ul(j[4]))),
      row('The plan that fits', dd(call ? 'Front Desk: from $700 a month, plus $800 to set up' : 'Never Miss a Lead: from $400 a month, plus $500 to set up')));
    const a = el('a', 'btn p', 'SEND THIS TO US'); a.href = '/contact/'; a.addEventListener('click', () => { try { sessionStorage.setItem('bl-idea', `What my AI should do: ${s}\nBusiness name: ${biz.value.trim() || '-'}\nLanguage: ${lang.value}\nPlan shown: ${call ? 'Front Desk' : 'Never Miss a Lead'}`); } catch (e) {} });
    out.replaceChildren(h, dl, el('p', 'fine', (lang.value === 'English' ? '' : `Shown in English here. Yours would speak ${lang.value}. `) + 'This is a quick outline. We write the real script with you, and nothing goes live until you approve it.'), a); if (focus) h.focus({ preventScroll: innerWidth > 900 }); };
  mk.addEventListener('submit', e => { e.preventDefault(); make(true); });
  $('m-try').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { t.value = b.dataset.t; make(false); } }); t.value = t.dataset.first; make(false);
}
/* sample call list */
const cp = $('camp');
if (cp) { const N = 240, W = [.13, .19, .27, .41], li = [...cp.querySelectorAll('.outs li')]; let n = 150, on = false, seen = false, picked = false; const btn = $('camp-b');
  const draw = () => { const a = W.map(w => Math.floor(n * w)); a[3] += n - a.reduce((x, y) => x + y); $('camp-n').textContent = `${n} of ${N} people called`; $('camp-i').style.width = n / N * 100 + '%'; li.forEach((l, i) => { l.querySelector('b').textContent = a[i]; l.querySelector('u').style.width = a[i] / n * 100 + '%'; }); btn.textContent = n >= N ? 'Start again' : on ? 'Pause' : 'Continue'; };
  btn.addEventListener('click', () => { picked = true; if (n >= N) { n = 12; on = true; } else on = !on; draw(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !picked && !RM && n < N) { on = true; draw(); } }, { threshold: .4 }).observe(cp);
  setInterval(() => { if (on && seen) { n = Math.min(N, n + 3); if (n >= N) on = false; draw(); } }, 700); draw(); }
/* monthly cost. prices and credits match the pricing cards */
const es = $('est');
if (es) { const g = ['e-calls', 'e-min', 'e-chat'].map($), usd = n => '$' + n.toLocaleString('en-US'), num = n => n.toLocaleString('en-US');
  const f = () => { const [c, m, h] = g.map(x => +x.value); g.forEach(x => x.style.setProperty('--p', (x.value - x.min) / (x.max - x.min) * 100 + '%'));
    $('eo-calls').textContent = num(c); $('eo-min').textContent = m + ' min'; $('eo-chat').textContent = num(h);
    const cr = Math.ceil(c * m + h / 3), P = c > 0 ? ['Front Desk', 700, 500, 800] : ['Never Miss a Lead', 400, 300, 500], packs = Math.max(0, Math.ceil((cr - P[2]) / 100));
    $('e-total').textContent = usd(P[1] + packs * 30); $('e-plan').textContent = P[0]; $('e-fee').textContent = usd(P[1]); $('e-need').textContent = `${num(cr)} of ${num(P[2])} included`; $('e-extra').textContent = packs ? `${num(packs * 100)} credits, ${usd(packs * 30)}` : 'None'; $('e-set').textContent = usd(P[3]);
    $('e-note').textContent = packs > 15 ? 'That\'s a lot of calls. Talk to us first, and we\'ll look at a better price for you.' : 'A guide, not a quote. You get your exact price in writing first.'; };
  g.forEach(x => x.addEventListener('input', f)); f(); }
/* contact form */
const cf = $('cf');
if (cf) { try { const i = sessionStorage.getItem('bl-idea'); if (i) { cf.message.value = i; sessionStorage.removeItem('bl-idea'); } } catch (e) {}
  const st = $('cf-s'), b = cf.querySelector('button'); cf.addEventListener('submit', async e => { e.preventDefault(); b.disabled = true; st.className = 'st full'; st.textContent = 'Sending…';
    try { const r = await fetch(cf.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(cf) }); if (!r.ok) throw 0; st.textContent = 'Thank you. Your message is with us, and we reply within one business day.'; cf.reset(); }
    catch (x) { st.className = 'st bad full'; st.textContent = 'That didn\'t send. Please try again, or email growth@brightlume.agency.'; } b.disabled = false; }); }
})();
