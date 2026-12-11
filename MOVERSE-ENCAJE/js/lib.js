/* ===== utilidades compartidas ===== */
window.MV = window.MV || { slides: [], sections: [], cur: -1, mode: 'pres' };
const IMG = n => `assets/img/${n}.webp`;
const esc = s => s;

/* ---------- piezas que encajan (rompecabezas) ----------
   f: {t,r,b,l} cada uno null | 'k' (saliente) | 'n' (hendidura)                    */
function puzzlePath(w, h, f = {}, r = 22) {
  const k = 18, e = 6, g = 4, c = Math.sqrt(k * k - e * e), R = k + g, pad = k + e;
  const ox = f.l === 'k' ? pad : 0, oy = f.t === 'k' ? pad : 0;
  const W = ox + w + (f.r === 'k' ? pad : 0), H = oy + h + (f.b === 'k' ? pad : 0);
  const x0 = ox, y0 = oy, x1 = ox + w, y1 = oy + h, cx = x0 + w / 2, cy = y0 + h / 2;
  const n = v => +v.toFixed(2);
  let d = `M${n(x0 + r)},${n(y0)}`;
  if (f.t === 'k') d += ` L${n(cx - c)},${y0} A${k},${k} 0 1 1 ${n(cx + c)},${y0}`;
  if (f.t === 'n') d += ` L${n(cx - R)},${y0} A${R},${R} 0 0 0 ${n(cx + R)},${y0}`;
  d += ` L${n(x1 - r)},${y0} A${r},${r} 0 0 1 ${x1},${n(y0 + r)}`;
  if (f.r === 'k') d += ` L${x1},${n(cy - c)} A${k},${k} 0 1 1 ${x1},${n(cy + c)}`;
  if (f.r === 'n') d += ` L${x1},${n(cy - R)} A${R},${R} 0 0 0 ${x1},${n(cy + R)}`;
  d += ` L${x1},${n(y1 - r)} A${r},${r} 0 0 1 ${n(x1 - r)},${y1}`;
  if (f.b === 'k') d += ` L${n(cx + c)},${y1} A${k},${k} 0 1 1 ${n(cx - c)},${y1}`;
  if (f.b === 'n') d += ` L${n(cx + R)},${y1} A${R},${R} 0 0 0 ${n(cx - R)},${y1}`;
  d += ` L${n(x0 + r)},${y1} A${r},${r} 0 0 1 ${x0},${n(y1 - r)}`;
  if (f.l === 'k') d += ` L${x0},${n(cy + c)} A${k},${k} 0 1 1 ${x0},${n(cy - c)}`;
  if (f.l === 'n') d += ` L${x0},${n(cy + R)} A${R},${R} 0 0 0 ${x0},${n(cy - R)}`;
  d += ` L${x0},${n(y0 + r)} A${r},${r} 0 0 1 ${n(x0 + r)},${y0} Z`;
  return { d, W, H, ox, oy };
}
/* pieza: x,y,w,h = rectángulo base. from: l|r|t|b. delay en s. */
function piece({ x, y, w, h, f = {}, from = 'b', d = 0, bg = 'var(--lilac-l)', cls = '', html = '', pad = 24, r = 22, style = '' }) {
  const P = puzzlePath(w, h, f, r);
  return `<div class="piece snap f-${from} ${cls}" style="left:${x - P.ox}px;top:${y - P.oy}px;width:${P.W}px;height:${P.H}px;--d:${d}s;${style}">
    <div class="pbg" style="clip-path:path('${P.d}');background:${bg}"></div>
    <div class="pin" style="left:${P.ox}px;top:${P.oy}px;width:${w}px;height:${h}px;padding:${pad}px">${html}</div></div>`;
}

/* ---------- contadores ---------- */
function countUp(el, to, dur = 1400, delay = 0) {
  const suf = el.dataset.suf || '', pre = el.dataset.pre || '';
  const dec = +(el.dataset.dec || 0);
  el.textContent = pre + (0).toFixed(dec) + suf;
  const t0 = performance.now() + delay;
  cancelAnimationFrame(el._raf);
  const step = now => {
    const p = Math.min(1, Math.max(0, (now - t0) / dur));
    const v = to * (1 - Math.pow(1 - p, 3));
    el.textContent = pre + v.toFixed(dec) + suf;
    if (p < 1) el._raf = requestAnimationFrame(step); else el.textContent = pre + to.toFixed(dec) + suf;
  };
  el._raf = requestAnimationFrame(step);
}
function runCounters(root) {
  root.querySelectorAll('[data-count]').forEach((el, i) => countUp(el, +el.dataset.count, 1500, 350 + (+el.dataset.cd || 0)));
}

/* ---------- dibujo de líneas (edificios) ---------- */
function drawLines(root, { dur = 2600, stagger = 120, color } = {}) {
  const paths = root.querySelectorAll('svg.draw path');
  paths.forEach((p, i) => {
    p.getAnimations && p.getAnimations().forEach(a => a.cancel());
    let len = 3000;
    try { len = p.getTotalLength(); } catch (e) {}
    const fill = color || p.getAttribute('fill') || getComputedStyle(p).fill || '#fff';
    p.style.stroke = fill; p.style.fill = fill;
    p.style.strokeDasharray = len;
    const base = i * stagger;
    p.animate([{ strokeDashoffset: len, fillOpacity: 0, strokeOpacity: 1 }, { strokeDashoffset: 0, fillOpacity: 0, strokeOpacity: 1, offset: .7 }, { strokeDashoffset: 0, fillOpacity: 1, strokeOpacity: 0 }],
      { duration: dur, delay: base, fill: 'both', easing: 'cubic-bezier(.4,.1,.3,1)' });
  });
}
function resetLines(root) {
  root.querySelectorAll('svg.draw path').forEach(p => { p.getAnimations && p.getAnimations().forEach(a => a.cancel()); p.style.fillOpacity = 0; p.style.strokeOpacity = 0; });
}
function injectSVG(el, key) { el.innerHTML = window.SVGS[key]; }

/* ---------- hilo decorativo (trazado) ---------- */
function animatePath(path, { dur = 2200, delay = 0 } = {}) {
  let len = 2000; try { len = path.getTotalLength(); } catch (e) {}
  path.getAnimations().forEach(a => a.cancel());
  path.style.strokeDasharray = len;
  return path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: dur, delay, fill: 'both', easing: 'cubic-bezier(.45,.1,.3,1)' });
}
function cancelPath(path) { path.getAnimations().forEach(a => a.cancel()); path.style.strokeDashoffset = path.style.strokeDasharray || 99999; }

/* ---------- lupa para mapas ---------- */
const LUPA = { on: false, el: null };
function lupaInit() {
  const el = LUPA.el = document.createElement('div'); el.id = 'lupa'; document.body.appendChild(el);
  document.addEventListener('pointermove', e => {
    if (!LUPA.on || !LUPA.slide) return;
    const img = LUPA.slide.querySelector('.bgimg'); if (!img) return;
    const r = img.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { el.style.display = 'none'; return; }
    for (const pt of LUPA.slide.querySelectorAll('.patch')) { const q = pt.getBoundingClientRect(); if (e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) { el.style.display = 'none'; return; } }
    const Z = 2.4, sz = 230;
    const bw = r.width * Z, bh = r.height * Z;
    const px = (e.clientX - r.left) * Z, py = (e.clientY - r.top) * Z;
    el.style.display = 'block'; el.style.left = (e.clientX - sz / 2) + 'px'; el.style.top = (e.clientY - sz / 2) + 'px';
    el.style.backgroundImage = `url(${img.getAttribute('src')})`;
    el.style.backgroundSize = `${bw}px ${bh}px`;
    el.style.backgroundPosition = `${-(px - sz / 2)}px ${-(py - sz / 2)}px`;
  });
}
function lupaToggle(slideEl, btn) {
  LUPA.on = !LUPA.on; LUPA.slide = slideEl;
  slideEl.classList.toggle('lupa-on', LUPA.on);
  btn.classList.toggle('on', LUPA.on);
  btn.querySelector('span').textContent = LUPA.on ? 'Lupa activa · clic para salir' : 'Lupa';
  if (!LUPA.on) LUPA.el.style.display = 'none';
}
function lupaOff() { LUPA.on = false; if (LUPA.el) LUPA.el.style.display = 'none'; document.querySelectorAll('.lupa-on').forEach(s => s.classList.remove('lupa-on')); document.querySelectorAll('.lupa-btn').forEach(b => { b.classList.remove('on'); b.querySelector('span').textContent = 'Lupa'; }); }

/* pincelada de tinta (fondo violeta con borde irregular) que cubre por completo una ilustración */
let __inkN = 0;
function inkBlock(x, y, w, h, o = {}) { const id = 'inkg' + (__inkN++), sc = o.scale || 80;
  return `<svg class="inkb a a-wipe" style="left:${x - 70}px;top:${y - 70}px;width:${w + 140}px;height:${h + 140}px;--t:1.5s;--d:${o.d || 0}s" viewBox="0 0 ${w + 140} ${h + 140}"><defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="${o.f || '.012 .03'}" numOctaves="4" seed="${o.seed || 3}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${sc}"/></filter></defs><path d="M70 70 H${w + 70} V${h + 70} H70 Z" fill="#5E17EB" filter="url(#${id})"/></svg>`; }
