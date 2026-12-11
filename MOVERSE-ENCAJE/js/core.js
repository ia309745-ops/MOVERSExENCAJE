/* ===== motor: escala, modos, navegación, hilo conductor, transiciones ===== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const MVx = window.MV;
  const KNOTS = [
    { i: 0, l: 'Portada' }, { i: 2, l: '01 · Somos Encaje' }, { i: 4, l: '02 · Nuestro equipo' }, { i: 6, l: '03 · Entender MOVERSE' },
    { i: 12, l: '04 · Alcances por estado' }, { i: 24, l: '05 · Cooperación y metodología' }, { i: 29, l: '06 · Experiencia' }, { i: 30, l: '07 · Cierre' }
  ];
  MVx.KNOTS = KNOTS;
  let busy = false, wraps = [], deck, hiloSvg, trk, prg, needle, knotsG, pathLen = 1, pcur = 0, hiloW = 0;

  /* ---------- construcción ---------- */
  function build() {
    deck = $('#deck');
    MVx.slides.forEach((s, i) => {
      const w = document.createElement('div'); w.className = 'wrap'; w.dataset.i = i;
      w.innerHTML = `<section class="slide ${s.cls || ''}" data-id="${s.id}">${s.html()}
        ${s.nofoot ? '' : `<div class="foot">${s.foot || 'MOVERSE · Encaje Territorial Urbano'}</div><div class="foot r">${String(i + 1).padStart(2, '0')} / ${MVx.slides.length}</div>`}</section>`;
      deck.appendChild(w); wraps.push(w);
      if (s.init) s.init(w.firstElementChild);
    });
  }

  /* ---------- escala ---------- */
  function fit() {
    const vw = innerWidth, vh = innerHeight;
    let s;
    if (MVx.mode === 'pres') s = Math.min(vw / 1920, (vh - 46) / 1080);
    else s = Math.min((vw - 40) / 1920, 1.15);
    document.documentElement.style.setProperty('--s', s.toFixed(4));
    buildHilo();
  }

  /* ---------- hilo conductor (barra inferior) ---------- */
  function wavePath(W) {
    let d = ''; for (let x = 0; x <= W; x += 6) { const y = 24 + 7 * Math.sin(x / 74) + 3.2 * Math.sin(x / 21 + 1); d += (x ? 'L' : 'M') + x + ',' + y.toFixed(1); } return d;
  }
  function buildHilo() {
    const W = hiloW = innerWidth; const old = $('#hilo'); if (old) old.remove();
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'hilo'; svg.setAttribute('viewBox', `0 0 ${W} 46`); svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = `<path class="trk" d="${wavePath(W)}"/><path class="prg" d="${wavePath(W)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g class="knots"></g><circle class="needle" r="6.5" cx="0" cy="24"/>`;
    document.body.appendChild(svg);
    hiloSvg = svg; trk = $('.trk', svg); prg = $('.prg', svg); needle = $('.needle', svg); knotsG = $('.knots', svg);
    pathLen = trk.getTotalLength();
    const pad = 26, N = MVx.slides.length - 1;
    KNOTS.forEach((k, n) => {
      const frac = k.i / N, L = frac * pathLen, p = trk.getPointAtLength(L);
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'knot'); g.dataset.i = k.i; g.dataset.f = frac;
      g.innerHTML = `<circle cx="${p.x}" cy="${p.y}" r="8.5"/><text x="${Math.min(Math.max(p.x, 80), W - 80)}" y="${p.y - 14}">${k.l}</text>`;
      g.addEventListener('click', () => go(k.i));
      knotsG.appendChild(g);
    });
    setProgress(pcur, true);
  }
  function setProgress(p, instant) {
    pcur = p;
    const run = v => { prg.setAttribute('stroke-dashoffset', (1 - v).toFixed(4)); const pt = trk.getPointAtLength(v * pathLen); needle.setAttribute('cx', pt.x); needle.setAttribute('cy', pt.y); $$('.knot', hiloSvg).forEach(g => g.classList.toggle('on', +g.dataset.f <= v + .0005)); };
    cancelAnimationFrame(setProgress._r);
    if (instant) { run(p); return; }
    const from = setProgress._v ?? 0, t0 = performance.now(), D = 950;
    const step = now => { const t = Math.min(1, (now - t0) / D), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; run(from + (p - from) * e); if (t < 1) setProgress._r = requestAnimationFrame(step); };
    setProgress._r = requestAnimationFrame(step);
    setProgress._v = p;
  }
  setProgress._v = 0;

  /* ---------- entradas / salidas de lámina ---------- */
  function enter(i) {
    const s = MVx.slides[i], el = wraps[i].firstElementChild;
    MVx.step = 0; el.classList.remove('is-in', 'step1'); void el.offsetWidth; el.classList.add('is-in');
    wraps[i]._entered = true;
    if (s.enter) s.enter(el);
  }
  function leave(i) {
    if (i < 0 || !wraps[i]) return;
    const s = MVx.slides[i], el = wraps[i].firstElementChild;
    el.classList.remove('is-in');
    if (s.leave) s.leave(el);
    if (window.lupaOff) lupaOff();
  }

  /* ---------- transiciones ---------- */
  const COL = ['#5E17EB', '#C9CEF6', '#4a10bf', '#FF751F', '#7a4cf0', '#C9CEF6', '#520E70'];
  function weave(cb) {
    const L = $('#lace'); L.innerHTML = ''; L.classList.add('on'); const vh = innerHeight, n = 7, hh = Math.ceil(vh / n) + 2;
    const bands = [];
    for (let k = 0; k < n; k++) { const b = document.createElement('div'); b.className = 'band'; b.style.cssText = `top:${k * (vh / n)}px;height:${hh}px;--c:${COL[k % COL.length]};transform-origin:${k % 2 ? 'right' : 'left'} center`; L.appendChild(b); bands.push(b); }
    const anims = bands.map((b, k) => b.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 330, delay: k * 38, fill: 'forwards', easing: 'cubic-bezier(.6,0,.3,1)' }));
    Promise.all(anims.map(a => a.finished)).then(() => {
      cb();
      bands.forEach((b, k) => { b.style.transformOrigin = k % 2 ? 'left center' : 'right center'; b.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 360, delay: 80 + k * 38, fill: 'forwards', easing: 'cubic-bezier(.6,0,.3,1)' }); });
      setTimeout(() => { L.classList.remove('on'); L.innerHTML = ''; }, 80 + n * 38 + 400);
    });
  }
  const ROS = `<svg viewBox="-50 -50 100 100"><circle r="49" fill="#5E17EB"/><circle r="45" fill="none" stroke="#C9CEF6" stroke-width="1.6" stroke-dasharray="3 3.4"/>
    <g fill="none" stroke="#C9CEF6" stroke-width="2">${[0, 45, 90, 135].map(a => `<ellipse rx="9" ry="30" transform="rotate(${a})"/>`).join('')}</g>
    <g fill="#fff" fill-opacity=".9">${[0, 60, 120, 180, 240, 300].map(a => `<circle r="3.4" cx="${(34 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(34 * Math.sin(a * Math.PI / 180)).toFixed(1)}"/>`).join('')}</g>
    <circle r="12" fill="none" stroke="#FF751F" stroke-width="3"/><circle r="4.5" fill="#FF751F"/></svg>`;
  function lace(cb) {
    const L = $('#lace'); L.innerHTML = ''; L.classList.add('on');
    const vw = innerWidth, vh = innerHeight, cols = 8, rows = 5, sz = Math.max(vw / cols, vh / rows) * 1.5;
    const cells = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = (c + .5) * vw / cols, y = (r + .5) * vh / rows; const d = document.createElement('div'); d.className = 'ros';
      d.style.cssText = `left:${x}px;top:${y}px;--sz:${sz}px`; d.innerHTML = ROS; L.appendChild(d);
      cells.push({ d, dist: Math.hypot(x - vw / 2, y - vh / 2) / Math.hypot(vw / 2, vh / 2) });
    }
    const anims = cells.map(({ d, dist }) => d.animate([{ transform: 'scale(0) rotate(-50deg)' }, { transform: 'scale(1) rotate(0deg)' }], { duration: 520, delay: dist * 330, fill: 'forwards', easing: 'cubic-bezier(.3,.9,.3,1)' }));
    Promise.all(anims.map(a => a.finished)).then(() => {
      cb();
      cells.forEach(({ d, dist }) => d.animate([{ transform: 'scale(1) rotate(0deg)' }, { transform: 'scale(0) rotate(60deg)' }], { duration: 520, delay: 120 + (1 - dist) * 330, fill: 'forwards', easing: 'cubic-bezier(.6,0,.4,1)' }));
      setTimeout(() => { L.classList.remove('on'); L.innerHTML = ''; }, 120 + 330 + 560);
    });
  }

  /* ---------- navegación ---------- */
  function show(i) {
    const prev = MVx.cur;
    if (prev >= 0 && prev !== i) { wraps[prev].classList.remove('cur'); leave(prev); }
    MVx.cur = i; wraps[i].classList.add('cur');
    if (MVx.mode === 'pres') enter(i);
    setProgress(i / (MVx.slides.length - 1));
    history.replaceState(null, '', '#/' + (i + 1));
    $('#counter').textContent = `${String(i + 1).padStart(2, '0')} / ${MVx.slides.length} · ${MVx.slides[i].title}`;
    $$('#grid .th').forEach((t, k) => t.classList.toggle('cur', k === i));
  }
  function go(i, instant) {
    if (window.lupaOff) lupaOff();
    i = Math.max(0, Math.min(MVx.slides.length - 1, i));
    if (MVx.mode === 'scroll') { wraps[i].scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (i === MVx.cur) return;
    show(i); /* sin transición entre láminas: corte directo */
  }
  /* sub-pasos dentro de una lámina (p. ej. iluminar territorios con Enter) */
  function stepTo(k) {
    const s = MVx.slides[MVx.cur], el = wraps[MVx.cur].firstElementChild;
    MVx.step = k; if (s.onstep) s.onstep(el, k);
  }
  const next = () => { const s = MVx.slides[MVx.cur]; if (s && s.steps && (MVx.step || 0) < s.steps) { stepTo((MVx.step || 0) + 1); return; } go(MVx.cur + 1); };
  const prevS = () => { const s = MVx.slides[MVx.cur]; if (s && s.steps && (MVx.step || 0) > 0) { stepTo(MVx.step - 1); return; } go(MVx.cur - 1); };
  MVx.go = go; MVx.next = next; MVx.stepTo = stepTo;

  /* ---------- modo recorrido (scroll) ---------- */
  let io;
  function setupScroll() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      const i = +e.target.dataset.i;
      if (e.isIntersecting && !wraps[i]._entered) enter(i);
    }), { threshold: .32 });
    wraps.forEach(w => io.observe(w));
  }
  function onScroll() {
    if (MVx.mode !== 'scroll') return;
    const mid = innerHeight * .5; let best = 0, bd = 1e9;
    wraps.forEach((w, i) => { const r = w.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid); if (d < bd) { bd = d; best = i; } });
    if (best !== MVx.cur) { MVx.cur = best; $('#counter').textContent = `${String(best + 1).padStart(2, '0')} / ${MVx.slides.length} · ${MVx.slides[best].title}`; $$('#grid .th').forEach((t, k) => t.classList.toggle('cur', k === best)); history.replaceState(null, '', '#/' + (best + 1)); }
    const sc = document.scrollingElement, p = sc.scrollTop / Math.max(1, sc.scrollHeight - innerHeight);
    setProgress(Math.min(1, Math.max(0, p)), true);
  }

  function setMode(m, silent) {
    if (window.lupaOff) lupaOff();
    const cur = Math.max(0, MVx.cur);
    MVx.mode = m; document.body.classList.toggle('mode-scroll', m === 'scroll'); document.body.classList.toggle('mode-pres', m === 'pres');
    try { localStorage.setItem('mv-mode', m); } catch (e) {}
    $$('#modeP button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    wraps.forEach((w, i) => { w.classList.toggle('cur', m === 'pres' && i === cur); if (m === 'pres' && i !== cur) { w.firstElementChild.classList.remove('is-in'); w._entered = false; } });
    fit();
    if (m === 'scroll') { setupScroll(); wraps[cur].scrollIntoView({ block: 'center' }); setTimeout(onScroll, 60); }
    else { io && io.disconnect(); document.scrollingElement.scrollTop = 0; MVx.cur = cur; enter(cur); setProgress(cur / (MVx.slides.length - 1), true); }
  }

  /* ---------- interfaz ---------- */
  function buildUI() {
    const ui = document.createElement('div');
    ui.innerHTML = `
      <div id="counter"></div>
      <div id="ui"><div class="pill" id="modeP"><button data-m="pres" title="Presentación (M)">▶ Presentación</button><button data-m="scroll" title="Recorrido (M)">☰ Recorrido</button></div>
        <button class="ibtn" id="bGrid" title="Vista general (G)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></button>
        <button class="ibtn" id="bFs" title="Pantalla completa (F)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
      <button id="navL" aria-label="Anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button id="navR" aria-label="Siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button>
      <div id="lace"></div><div id="hint"></div>
      <div id="grid"><button class="ibtn" id="gridClose" aria-label="Cerrar">✕</button><div id="gridBody"></div></div>`;
    while (ui.firstChild) document.body.appendChild(ui.firstChild);
    $$('#modeP button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
    $('#navL').onclick = prevS; $('#navR').onclick = next;
    $('#bFs').onclick = fs; $('#bGrid').onclick = toggleGrid; $('#gridClose').onclick = toggleGrid;
    // vista general
    const secName = i => (KNOTS.slice().reverse().find(k => k.i <= i) || KNOTS[0]).l;
    let html = '', last = '';
    MVx.slides.forEach((s, i) => { const sn = secName(i); if (sn !== last) { if (last) html += '</div>'; html += `<h3>${sn}</h3><div class="g">`; last = sn; } html += `<button class="th" data-i="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${s.title}</span></button>`; });
    $('#gridBody').innerHTML = html + '</div>';
    $$('#grid .th').forEach(t => t.addEventListener('click', () => { toggleGrid(); if (MVx.mode === 'pres') { go(+t.dataset.i); } else go(+t.dataset.i); }));
  }
  function toggleGrid() { if (window.lupaOff) lupaOff(); $('#grid').classList.toggle('on'); }
  function fs() { const d = document; if (!d.fullscreenElement) d.documentElement.requestFullscreen && d.documentElement.requestFullscreen(); else d.exitFullscreen(); }
  let uiT; function wake() { document.body.classList.add('show-ui'); clearTimeout(uiT); uiT = setTimeout(() => document.body.classList.remove('show-ui'), 2600); }
  function hint(t, ms = 5200) { const h = $('#hint'); h.textContent = t; h.classList.add('on'); setTimeout(() => h.classList.remove('on'), ms); }

  function bindInput() {
    addEventListener('keydown', e => {
      if (e.target.matches('input,textarea')) return;
      const k = e.key;
      if ($('#grid').classList.contains('on')) { if (k === 'Escape' || k === 'g' || k === 'G') toggleGrid(); return; }
      if (MVx.mode === 'pres') {
        if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); next(); }
        else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { e.preventDefault(); prevS(); }
        else if (k === 'Home') go(0); else if (k === 'End') go(MVx.slides.length - 1);
      }
      if (k === 'f' || k === 'F') fs(); else if (k === 'g' || k === 'G') toggleGrid();
      else if (k === 'm' || k === 'M') setMode(MVx.mode === 'pres' ? 'scroll' : 'pres');
      else if (k === 'Escape') lupaOff();
    });
    addEventListener('mousemove', wake); addEventListener('touchstart', wake, { passive: true });
    addEventListener('resize', () => { fit(); });
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('hashchange', () => { const n = parseInt((location.hash.match(/\d+/) || [])[0]); if (n && n - 1 !== MVx.cur) go(n - 1, true); });
    let sx = 0, sy = 0;
    deck.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    deck.addEventListener('touchend', e => { if (MVx.mode !== 'pres') return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? next() : prevS(); }, { passive: true });
  }

  /* ---------- arranque ---------- */
  function boot() {
    build(); buildUI(); bindInput(); lupaInit && lupaInit();
    let m = 'pres'; try { m = localStorage.getItem('mv-mode') || 'pres'; } catch (e) {}
    const q = new URLSearchParams(location.search).get('mode'); if (q === 'scroll' || q === 'pres') m = q;
    const n = parseInt((location.hash.match(/\d+/) || [])[0]);
    MVx.cur = -1; MVx.mode = m;
    document.body.classList.toggle('mode-scroll', m === 'scroll'); document.body.classList.toggle('mode-pres', m === 'pres');
    $$('#modeP button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    fit();
    const start = n ? Math.min(MVx.slides.length, n) - 1 : 0;
    if (m === 'pres') { show(start); }
    else { MVx.cur = start; setupScroll(); setTimeout(() => { wraps[start].scrollIntoView({ block: 'center' }); onScroll(); }, 80); }
    wake(); hint(m === 'pres' ? '← → o Enter avanzar · F pantalla completa · G vista general · M modo recorrido' : 'Desplázate para recorrer · M modo presentación · G vista general');
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(boot));
  MVx.setMode = setMode;
})();
