/* soft moving light behind the first and last sections. Drawn small and blurred, so it costs little. */
(() => { const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.phero').forEach(p => { const c = document.createElement('canvas'); c.className = 'wave'; c.width = 240; c.height = 130; c.setAttribute('aria-hidden', 'true'); p.prepend(c); });
document.querySelectorAll('canvas.wave').forEach((c, q) => { const x = c.getContext('2d'), W = c.width, H = c.height, L = [[.42, .34, 1.1, .55, '47,107,255', .5], [.56, .26, 1.7, -.4, '96,146,255', .42], [.68, .2, 2.3, .3, '150,186,255', .5]];
  const draw = t => { x.clearRect(0, 0, W, H); L.forEach(([y, a, f, v, col, o], k) => { x.beginPath(); const Y = i => H * (y + a * .5 * Math.sin(i / W * Math.PI * 2 * f + t * v + k * 2 + q) + a * .3 * Math.sin(i / W * Math.PI * 5.1 * f - t * v * .7 + k));
    x.moveTo(0, Y(0)); for (let i = 4; i <= W; i += 4) x.lineTo(i, Y(i)); for (let i = W; i >= 0; i -= 4) x.lineTo(i, Y(i) + H * (.2 + .12 * Math.sin(i / W * 7 + t * .5 + k * 3))); x.closePath(); x.fillStyle = `rgba(${col},${o})`; x.fill(); }); };
  draw(3); if (RM) return; let on = false, last = 0; new IntersectionObserver(([e]) => { const w = on; on = e.isIntersecting; if (on && !w) requestAnimationFrame(loop); }).observe(c);
  const loop = n => { if (!on) return; if (n - last > 45) { last = n; draw(3 + n / 1900); } requestAnimationFrame(loop); }; }); })();
