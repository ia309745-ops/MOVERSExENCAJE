/* ===== Láminas 13 – 24 : alcances por estado ===== */
(function () {
  const S = s => MV.slides.push(s);

  /* ---------- helper: línea de tiempo (hilo con nodos M1–M14) ---------- */
  const NODES = [ // m, x, y(rel al hilo), tipo, tamaño
    [1, 126, 30, 'o', 85], [2, 251, 81, 'v', 131], [3, 386, 237, 'l', 94], [4, 512, 304, 'o', 122], [5, 640, 69, 'l', 94], [6, 768, 342, 'v', 152], [7, 896, 283, 'l', 94],
    [8, 1024, 55, 'v', 116], [9, 1154, 16, 'l', 94], [10, 1280, 15, 'o', 78], [11, 1410, 378, 'v', 152], [12, 1541, 221, 'l', 94], [13, 1664, 276, 'v', 116], [14, 1788, 299, 'o', 85]];
  const NIMG = { o: 'node-orange', v: 'node-violet', l: 'node-lilac' }, NCOL = { o: '#FF751F', v: '#5E17EB', l: '#aab1e8' };
  // etiqueta: [mes, 'u'|'d', x, y, w, alineación, y del conector, título, descripción]
  function TL({ y0, labels, act = null, phases = null, extra = '', phY = 540 }) {
    const nd = NODES.map(n => { const [m, x, y, t, s] = n, dim = act && !act.includes(m); return `<div class="nd ${t} ${s < 100 ? 'sm' : ''} ${act && act.includes(m) ? 'act' : ''} ${dim ? 'dim2' : ''}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;--px:${(x / 1942).toFixed(3)};z-index:2"><i class="dot"></i><img src="${IMG(NIMG[t])}" alt=""><span>M${m}</span></div>`; }).join('');
    const cn = [], lb = [];
    labels.forEach(L => {
      const [m, dir, x, y, w, al, ce, ti, ds] = L, N = NODES[m - 1], nx = N[1], ny = N[2];
      const top = Math.min(ny, ce), h = Math.abs(ce - ny);
      if (h > 6) cn.push(`<div class="cn ${dir === 'u' ? 'up' : ''}" style="left:${nx}px;top:${top}px;height:${h}px;--cc:${NCOL[N[3]]};--px:${(nx / 1942).toFixed(3)};z-index:1"></div>`);
      const ent = /^entrega|^última|^ultima/i.test(ti) ? 'ent' : '';
      const body = dir === 'u' ? `${ds ? `<div class="ds">${ds}</div>` : ''}<div class="ti">${ti}</div>` : `<div class="ti">${ti}</div>${ds ? `<div class="ds">${ds}</div>` : ''}`;
      lb.push(`<div class="lb ${dir === 'u' ? 'up' : ''} ${al} ${ent}" style="left:${x}px;top:${y}px;width:${w}px;--px:${(nx / 1942).toFixed(3)};z-index:3">${body}</div>`);
    });
    const ph = phases ? phases.map((p, i) => `<div class="phase ${i % 2 ? '' : 'p-o'} tl-h" style="left:${p.x1}px;top:${phY}px;width:${p.x2 - p.x1}px;--d:${3 + i * .25}s"><div class="pb"></div><b>${p.n}</b><span>${p.m}</span></div>`).join('') : '';
    return `<div class="tl" style="top:${y0}px"><img class="thr-track" src="${IMG('thread-track')}" alt=""><img class="thr" src="${IMG('thread')}" alt="">${cn.join('')}${nd}${lb.join('')}${ph}${extra}</div>`;
  }

  /* ---------- 13 · Divisor: Alcances ---------- */
  S({
    id: 'div-alcances', title: 'Alcances y productos por estado', sec: 4, cls: 's-div',
    html: () => `<img class="sw float" style="left:-140px;top:-100px;width:700px" src="${IMG('swoosh-violet')}" alt="">
      <img class="sw float2" style="left:1400px;top:560px;width:620px;transform:rotate(-8deg)" src="${IMG('swoosh-pink')}" alt="">
      <img class="sk a a-wipe" style="left:500px;top:60px;width:900px;--t:2.2s" src="${IMG('sketch-docs')}" alt="">
      <div class="kicker a a-fade" style="top:700px;--d:1.2s">04</div>
      <h2 class="a a-up" style="top:745px;--d:1.3s">Alcances y productos<br>por estado</h2>`
  });

  /* ---------- 14 · Agendas paralelas de cooperación ---------- */
  const ICO = {
    net: '<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><circle cx="32" cy="14" r="6"/><circle cx="14" cy="42" r="6"/><circle cx="50" cy="42" r="6"/><path d="M28 19 L17 37 M36 19 L47 37 M20 44 H44"/><circle cx="32" cy="32" r="3" fill="#fff"/></svg>',
    grp: '<svg viewBox="0 0 64 64" fill="#fff"><circle cx="32" cy="20" r="8"/><path d="M16 50 v-6 a16 16 0 0 1 32 0 v6z"/><circle cx="14" cy="26" r="6"/><path d="M2 48 v-4 a12 12 0 0 1 14-12 a18 18 0 0 0-4 12 v4z"/><circle cx="50" cy="26" r="6"/><path d="M62 48 v-4 a12 12 0 0 0-14-12 a18 18 0 0 1 4 12 v4z"/></svg>',
    chat: '<svg viewBox="0 0 64 64" fill="#fff"><path d="M8 8 h28 a4 4 0 0 1 4 4 v12 a4 4 0 0 1-4 4 H22 l-8 7 v-7 H8 a4 4 0 0 1-4-4 V12 a4 4 0 0 1 4-4z"/><path d="M44 22 h12 a4 4 0 0 1 4 4 v12 a4 4 0 0 1-4 4 h-3 v6 l-8-6 H44" opacity=".75"/><circle cx="22" cy="46" r="6"/><path d="M10 62 v-4 a12 12 0 0 1 24 0 v4z"/></svg>',
    dev: '<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"><rect x="6" y="14" width="34" height="26" rx="3"/><rect x="38" y="20" width="18" height="34" rx="3" fill="#5E17EB"/><circle cx="47" cy="34" r="7"/><path d="M40 34h14M47 27c-3 4-3 10 0 14M47 27c3 4 3 10 0 14"/></svg>',
    globe: '<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><circle cx="32" cy="32" r="24"/><ellipse cx="32" cy="32" rx="10" ry="24"/><path d="M8 32h48M12 19h40M12 45h40"/></svg>'
  };
  const AG = [
    { k: 'GT', y: 156, txt: '<b></b>Agenda Grupo de Trabajo (GT) sujeta a la disponibilidad y acuerdos con las dependencias. Y disponible para el reporte de avances de MOVERSE y actividades de Encaje', rt: 'Reuniones virtuales y presenciales', chips: [] },
    { k: 'A', y: 300, ic: 'net', txt: 'Agenda de nivel estratégico<br>GIZ y contrapartes federales según competencia<br>(SEDATU y SEMARNAT)', rt: 'Reuniones acordadas presenciales', chips: ['Injerencia y prioridades', 'Lineamientos', 'Validación técnica', 'Facilitación de la coordinación'] },
    { k: 'B', y: 470, ic: 'grp', txt: 'Agenda estatal<br>Con dependencias competentes en Quintana Roo, Estado de México y Puebla<br>(IMOVEQROO, SEMUEJRES, SEMOV)', rt: 'Mesas técnicas por producto', chips: ['Información', 'Normativa local', 'Acceso a actores clave', 'Comentarios institucionales'] },
    { k: 'C', y: 648, ic: 'chat', txt: 'Agenda Territorial y ciudadana con personas usuarias, organizaciones colectivas de mujeres, grupos minoritarios, pertinentes', rt: 'Entrevistas y talleres ciudadanos', chips: ['Experiencia cotidiana', 'Barreras percibidas', 'Necesidades y propuestas', 'Devolución de resultados'] },
    { k: 'D', y: 812, ic: 'dev', txt: 'Agenda para la operación con operadores del transporte y sector técnico', rt: 'Sesiones de contraste sobre la operación', chips: ['Viabilidad operativa', 'Riesgos de implementación', 'Opciones de mejora', 'Pertinencia de propuestas'] },
    { k: 'E', y: 980, ic: 'globe', txt: 'Agenda de publicación mensajes clave', rt: 'Infografía digital', chips: [] }];
  S({
    id: 'agendas', title: 'Agendas paralelas de cooperación', sec: 4, cls: 's-agenda', foot: 'Encaje Territorial Urbano · Elaboración propia',
    html: () => {
      const rows = AG.map((a, i) => {
        const d = .7 + i * .5, y = a.y;
        return `<div class="ag a a-right" style="top:${y - 60}px;--d:${d}s;display:flex;align-items:center;height:120px;justify-content:flex-end"><div>${a.txt}</div></div>
          ${a.k === 'GT' ? `<div class="badge gt a a-pop" style="top:${y - 26}px;--d:${d}s">GT</div>` : `<div class="badge a a-pop" style="top:${y - 24}px;--d:${d}s">${a.k}</div>`}
          ${a.ic ? `<div class="ic a a-pop" style="top:${y - 47}px;--d:${d + .1}s">${ICO[a.ic]}</div>` : `<div class="abs a a-pop" style="left:778px;top:${y - 17}px;width:34px;height:34px;border-radius:50%;background:var(--violet);--d:${d}s"></div><div class="abs a a-pop" style="left:903px;top:${y - 17}px;width:34px;height:34px;border-radius:50%;background:var(--violet);border:4px solid #fff;box-shadow:0 0 0 3px var(--violet);--d:${d + .1}s"></div>`}
          <div class="rt a a-left" style="top:${y - 40}px;--d:${d + .15}s;display:flex;align-items:center;height:80px">${a.rt}</div>
          ${a.chips.length ? `<div class="brk a a-fade" style="top:${y - 42}px;height:84px;--d:${d + .3}s"></div><div class="chips" style="left:1286px;width:610px;top:${y - 42}px">${a.chips.map((c, j) => `<div class="chip a a-pop" style="--d:${d + .35 + j * .12}s">${c}</div>`).join('')}</div>` : ''}`;
      }).join('');
      return `<div class="panel a a-wipe" style="--t:1s"></div><div class="vt"><h2 class="a a-fade" style="--d:.4s">Agendas paralelas de cooperación</h2></div>
        <div class="lane a a-fade" style="--d:.4s"></div>
        <svg class="dash" viewBox="0 0 1920 1080"><path class="dl" d="M920 84 V156 H778 M850 156 V985" stroke="#8c6cf0" stroke-width="3" stroke-dasharray="1" fill="none"/></svg>
        <img class="lg a a-down" style="left:790px;top:0;width:110px;z-index:4;--d:.3s" src="${IMG('logo')}" alt="">
        ${rows}`;
    },
    enter(el) { const p = el.querySelector('.dl'); if (p) { animatePath(p, { dur: 3300, delay: 500 }).onfinish = () => { p.style.strokeDasharray = '9 9'; }; } },
    leave(el) { const p = el.querySelector('.dl'); if (p) { cancelPath(p); } }
  });

  /* ---------- 15 · Productos transversales ---------- */
  const L15 = [
    [1, 'd', 24, 283, 201, 'l', 276, 'Aplicación de diagnósticos SAT-GPT', 'Aplicación de la herramienta en Quintana Roo, Puebla y Estado de México, con autoridades y empresas operadoras.'],
    [2, 'd', 227, 447, 312, 'l', 431, 'Diseño de metodología de capacitación', 'Definición de módulos, objetivos de aprendizaje, contenidos, ejercicios y mecanismos de evaluación para los tres públicos objetivo.'],
    [3, 'u', 117, -42, 268, 'r', -35, 'Paquete de materiales didácticos', 'Elaboración de presentaciones y recursos didácticos para el desarrollo de las capacitaciones.'],
    [3, 'd', 268, 284, 178, 'l', 277, 'Estrategia de comunicación', 'Definición de públicos, objetivos, mensajes, canales, responsables y calendario de comunicación.'],
    [4, 'u', 500, -42, 285, 'l', -35, 'Infografía 1: Empleabilidad y género', 'Comunicación de las brechas laborales de las mujeres para incorporarse a los servicios de movilidad.'],
    [6, 'u', 684, 113, 278, 'l', 122, 'Infografía 2: Seguridad, género y movilidad', 'Difusión de estadísticas de acoso, mecanismos de denuncia y protocolos de atención.'],
    [7, 'd', 576, 436, 335, 'r', 431, 'Guía de infraestructura de movilidad urbana accesible y sensible al género', 'Desarrollo de criterios de diseño, fichas técnicas, listas de verificación y herramientas de priorización para infraestructura inclusiva.'],
    [8, 'u', 830, -35, 263, 'r', -32, 'Infografía 3: Infraestructura urbana inclusiva', 'Comunicación de principios normativos y técnicos para el desarrollo de infraestructura inclusiva, accesible y sostenible.'],
    [8, 'd', 961, 284, 229, 'l', 277, 'Guía y herramienta de procesos participativos', 'Elaboración de una guía metodológica y una herramienta práctica para orientar procesos de información, consulta, codiseño y validación.'],
    [10, 'u', 1119, -42, 285, 'r', -32, 'Infografía 4: Lineamientos de SEDATU', 'Difusión de los lineamientos para prevenir y atender el acoso sexual en el transporte público colectivo.'],
    [12, 'u', 1422, 132, 227, 'r', 122, 'Infografía 5: Datos y estadísticas de género en la movilidad', 'Presentación de indicadores y estadísticas de género en México, Puebla, Estado de México y Quintana Roo.'],
    [14, 'd', 1441, 436, 356, 'r', 428, 'Asesoría técnica transversal', 'Acompañamiento de procesos participativos, fortalecimiento de capacidades, impartición de capacitaciones y revisión de publicaciones.']];
  S({
    id: 'transversales', title: 'Productos transversales: herramientas que conectan los tres territorios', sec: 4, cls: 's-tl',
    html: () => `<div class="t-title a a-up" style="font-size:43px">Productos transversales: herramientas que conectan los tres territorios</div>${TL({ y0: 450, labels: L15 })}`
  });

  /* ---------- 16 · Quintana Roo ---------- */
  const L16 = [
    [5, 'u', 230, -12, 403, 'r', -32, 'Sistema de monitoreo de la política', 'Construcción de indicadores, fichas técnicas, fuentes, líneas base, metas, periodicidad y responsables para dar seguimiento a la política.'],
    [5, 'd', 273, 431, 353, 'r', 453, 'Plan de implementación y presentación ejecutiva', 'Definición de objetivos, metas, coordinación, cronograma, presupuesto, recursos, operación, comunicación y gestión de riesgos.'],
    [5, 'd', 659, 431, 353, 'l', 453, 'Política de movilidad con perspectiva de género', 'Diagnóstico documental, normativo e institucional; análisis de empleabilidad, seguridad e infraestructura inclusiva; codiseño de objetivos, acciones, responsables e indicadores.']];
  S({
    id: 'qroo-politica', title: 'Quintana Roo: de la evidencia a una política de movilidad', sec: 4, cls: 's-tl',
    html: () => {
      const ej = [['Empleabilidad', 'Acceso y permanencia de las mujeres en el transporte.'], ['Seguridad', 'Prevención, atención y seguimiento.'], ['Infraestructura inclusiva', 'Accesibilidad, inclusión y seguridad.']];
      const w = 268, x0 = 986;
      return `<div class="t-title a a-up" style="font-size:46px">Quintana Roo: de la evidencia a una política de movilidad</div>
      <div class="sub-h a a-up" style="top:164px;--d:.2s">Construir una política que pueda implementarse y medirse.</div>
      <div class="obj-h a a-up" style="left:108px;top:222px;--d:.3s">Objetivo:</div>
      <div class="obj-p a a-up" style="left:108px;top:254px;width:800px;--d:.4s">Formular una Política de Movilidad con Perspectiva de Género, acompañada de herramientas para su seguimiento e implementación</div>
      <div class="obj-h a a-up" style="left:${x0}px;top:222px;--d:.5s">Tres ejes temáticos de la política:</div>
      ${ej.map((e, i) => { const f = {}; if (i < 2) f.r = 'k'; if (i > 0) f.l = 'n'; return piece({ x: x0 + i * (w + 6), y: 262, w, h: 150, f, from: 'b', d: .7 + i * .3, bg: ['#ECEBFD', '#E8EEFB', '#F1EAFB'][i], pad: 18, html: `<div class="eje"><b>${e[0]}</b>${e[1]}</div>` }); }).join('')}
      ${TL({ y0: 455, labels: L16, act: [5] })}`;
    }
  });

  /* ---------- mapas ---------- */
  const HUBS = {
    qroo: [[1552, 150, 'Cancún'], [1500, 294, 'Playa del Carmen'], [1428, 414, 'Tulum'], [1307, 583, 'Felipe Carrillo Puerto'], [1158, 558, 'José María Morelos'], [1267, 845, 'Chetumal']],
    pue: [[1200, 630, 'Puebla'], [1454, 814, 'Tehuacán'], [1120, 556, 'Texmelucan'], [1456, 376, 'Teziutlán'], [1260, 348, 'Zacatlán'], [1122, 676, 'Atlixco'], [1350, 678, 'Tecamachalco'], [1256, 917, 'Acatlán']],
    mex: [[1302, 546, 'Toluca'], [1488, 442, 'Naucalpan'], [1560, 374, 'Ecatepec'], [1598, 474, 'Nezahualcóyotl'], [1656, 534, 'Chalco'], [1500, 348, 'Cuautitlán Izcalli'], [1674, 420, 'Texcoco']]
  };
  const LUPA_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
  function mapP1(c) {
    const T = 546, X0 = 75;
    const bw = v => X0 + v / 100 * T;
    const nums = c.n.map((n, i) => {
      const cy = [535, 590, 645][i], ty = [514, 568, 625][i];
      return `<div class="big" data-count="${n[0]}" data-suf="${n[1]}" data-cd="${i * 250}" style="font-size:38px;left:75px;top:${cy - 21}px">${n[0]}${n[1]}</div>
        <div class="st-t" style="left:255px;top:${ty}px;font-size:16.2px;line-height:27px">${n[2]}<br>${n[3]}</div>`;
    }).join('');
    return `<div class="patch" style="left:60px;top:298px;width:640px;height:384px"></div>
      <div class="lh" style="left:75px;top:308px;font-size:15.5px">Lo que atraviesa el género</div>
      <div class="bar-l" style="left:75px;top:337px;font-weight:600;font-size:17px">Tasa de participación económica</div>
      <div class="ld" style="left:75px;top:358px;font-size:12.4px">% de la población de 12 años y más que trabaja o busca trabajo (PEA)</div>
      <div class="trk" style="left:75px;top:383px;width:${T}px;height:13px"><div class="fillb" style="background:#5E17EB;--w:${c.pw}%"></div></div>
      <div class="vb" style="left:${bw(c.pw) + 12}px;top:381px;font-size:15px;color:#5E17EB">${c.pw}% de las mujeres</div>
      <div class="trk" style="left:75px;top:406px;width:${T}px;height:13px"><div class="fillb" style="background:#C3CBD2;--w:${c.ph}%;--bd:.2s"></div></div>
      <div class="vb" style="left:${bw(c.ph) + 12}px;top:404px;font-size:15px;color:#6b7a86;font-weight:600">${c.ph}% de los hombres</div>
      <div class="bar-l" style="left:75px;top:443px;font-weight:600;font-size:17px">¿Quiénes forman la PEA?</div>
      <div class="trk" style="left:75px;top:469px;width:${T}px;height:16px;background:#C3CBD2"><div class="fillb" style="background:#5E17EB;--w:${c.pea[0]}%;--bd:.3s"></div></div>
      <div class="vb" style="left:86px;top:469px;font-size:13px;color:#fff;font-weight:800;z-index:3">${c.pea[0]}% mujeres</div>
      <div class="vb" style="left:${X0 + T - 150}px;width:140px;text-align:right;top:469px;font-size:13px;color:#5a6a76;font-weight:700;z-index:3">${c.pea[1]}% hombres</div>${nums}`;
  }
  function mapP2(c) {
    const max = Math.max(...c.bars.flatMap(b => [b[1], b[2]])), W = 350, X0 = 292;
    const rows = c.bars.map((b, i) => {
      const cy = [354, 394, 433, 472, 511, 550][i], ww = b[1] / max * W, mw = b[2] / max * W;
      return `<div class="bar-l" style="left:75px;top:${cy - 11}px;font-size:16.5px;font-weight:600">${b[0]}</div>
        <div class="trk" style="left:${X0}px;top:${cy - 10}px;width:${W + 40}px;height:10px;background:transparent"><div class="fillb" style="background:#5E17EB;--w:${(b[1] / max * W) / (W + 40) * 100}%;--bd:${i * .1}s"></div></div>
        <div class="vb" style="left:${X0 + ww + 8}px;top:${cy - 18}px;color:#5E17EB;font-weight:800">${b[1]}%</div>
        <div class="trk" style="left:${X0}px;top:${cy + 3}px;width:${W + 40}px;height:10px;background:transparent"><div class="fillb" style="background:#C3CBD2;--w:${(b[2] / max * W) / (W + 40) * 100}%;--bd:${i * .1 + .15}s"></div></div>
        <div class="vb" style="left:${X0 + mw + 8}px;top:${cy - 4}px;color:#6b7a86;font-weight:600;font-size:14.5px">${b[2]}%</div>`;
    }).join('');
    const st = c.st.map((s, i) => `<div class="big mid" data-count="${s[0]}" data-suf="%" data-cd="${i * 250}" style="left:74px;top:${[620, 676][i]}px">${s[0]}%</div><div class="st-t" style="left:224px;top:${[618, 676][i]}px;font-size:18.5px">${s[1]}<br>${s[2]}</div>`).join('');
    return `<div class="patch" style="left:60px;top:283px;width:640px;height:446px"></div>
      <div class="lh" style="left:74px;top:283px">Medio de transporte al trabajo</div>
      <div class="ld" style="left:74px;top:309px;font-size:15.5px">% de personas ocupadas que lo usan (pueden usar más de uno)</div>${rows}
      <div class="abs" style="left:292px;top:580px;width:24px;height:10px;border-radius:5px;background:#5E17EB"></div><div class="vb" style="left:325px;top:574px;color:#5E17EB;font-size:15px">Mujeres</div>
      <div class="abs" style="left:409px;top:580px;width:24px;height:10px;border-radius:5px;background:#C3CBD2"></div><div class="vb" style="left:442px;top:574px;color:#6b7a86;font-size:15px">Hombres</div>${st}`;
  }
  function mapSlide(c) {
    S({
      id: c.id, title: c.title, sec: 4, cls: 's-map', nofoot: true,
      html: () => `<img class="bgimg" src="${IMG(c.bg)}" alt="${c.title}">${c.kind === 'p1' ? mapP1(c) : mapP2(c)}
        <div class="patch" style="left:62px;top:1008px;width:640px;height:72px"></div>
        <div class="srcx" style="left:75px;top:1012px">${c.kind === 'p1' ? 'Fuente: Elaboración propia con base en INEGI (Red Nacional de Caminos 2024, DENUE, Censo de Población y Vivienda 2020, Marco Geoestadístico 2020), CONANP y CONABIO (ANP federales y estatales, ADVC). Mapa ilustrativo, sin escala. Puntos agregados en celdas hexagonales.' : `Fuente: Elaboración propia con base en INEGI, Censo de Población y Vivienda 2020, cuestionario ampliado (muestra, datos expandidos); población ocupada según municipio de residencia y de trabajo. Se muestran los ${c.fl} flujos intermunicipales más grandes. Mapa ilustrativo, sin escala.`}</div>
        ${(c.hubs || []).map((h, i) => `<div class="hub" title="${h[2]}" style="left:${h[0]}px;top:${h[1]}px;--hd:${i * .35}s"><i></i></div>`).join('')}
        <button class="lupa-btn" onclick="lupaToggle(this.closest('.slide'),this)">${LUPA_SVG}<span>Lupa</span></button>`,
      enter(el) { runCounters(el); setTimeout(() => el.classList.add('go'), 350); },
      leave(el) { el.classList.remove('go'); el.querySelectorAll('[data-count]').forEach(e => cancelAnimationFrame(e._raf)); }
    });
  }
  const pick = (a, idx) => idx.map(i => a[i]);
  const QR = { pw: 56, ph: 81, pea: [40, 60], n: [[33, '%', 'de los hogares tiene jefatura femenina:', 'más viajes de cuidado encadenados.'], [57, '%', 'de las viviendas no tiene automóvil:', 'se camina y se usa transporte público.'], [62, ' mil', 'empleos en educación, salud y asistencia', '(6% de los establecimientos): economía del cuidado.']] };
  const PU = { pw: 48, ph: 77, pea: [41, 59], n: [[32, '%', QR.n[0][2], QR.n[0][3]], [63, '%', QR.n[1][2], QR.n[1][3]], [220, ' mil', QR.n[2][2], QR.n[2][3]]] };
  const MX = { pw: 50, ph: 76, pea: [42, 58], n: [[32, '%', QR.n[0][2], QR.n[0][3]], [55, '%', QR.n[1][2], QR.n[1][3]], [506, ' mil', QR.n[2][2], QR.n[2][3]]] };
  const MODES = ['Caminando', 'Transporte público', 'Transporte de personal', 'Taxi', 'Bicicleta o moto', 'Automóvil'];
  const bars = v => MODES.map((m, i) => [m, v[i][0], v[i][1]]);

  /* 17 · QRoo mapa 1 */ mapSlide({ id: 'qroo-m1', title: 'Quintana Roo · Movilidad, economía y naturaleza', kind: 'p1', bg: 'map-qroo-1', hubs: HUBS.qroo, ...QR });
  /* 18 · QRoo mapa 2 */ mapSlide({ id: 'qroo-m2', title: 'Quintana Roo · Flujos cotidianos y género', kind: 'p2', fl: 16, bg: 'map-qroo-2', hubs: pick(HUBS.qroo, [0, 1, 2, 3, 4, 5]), bars: bars([[21, 15], [40, 34], [10, 12], [5, 4], [9, 20], [26, 25]]), st: [[15, 'de las mujeres trabajan desde sus hogares;', '8% de los hombres.'], [2, 'de las mujeres cruzan a otro municipio para', 'trabajar; 3% de los hombres.']] });

  /* ---------- 19 · Puebla ---------- */
  const L19 = [
    [6, 'u', 689, 121, 254, 'l', 122, 'Recopilación documental y en sitio', 'Revisión documental, estadística, territorial y administrativa; entrevistas, grupos focales, observación y recorridos de evaluación.'],
    [6, 'd', 330, 441, 426, 'r', 433, 'Estudio de necesidades diferenciadas y recomendaciones', 'Integración y análisis de información documental, estadística y de campo para identificar necesidades diferenciadas y formular recomendaciones para nuevos proyectos de transporte.'],
    [6, 'd', 778, 441, 335, 'l', 433, 'Indicadores de género e inclusión en la movilidad', 'Definición de indicadores, fórmulas, fuentes y posibilidades de desagregación por edad, género y discapacidad.']];
  S({
    id: 'puebla-necesidades', title: 'Puebla: conocer las necesidades diferenciadas', sec: 4, cls: 's-tl',
    html: () => `<div class="t-title a a-up">Puebla: conocer las necesidades diferenciadas</div>
      <div class="sub-h a a-up" style="top:164px;--d:.2s">Investigar para diseñar mejores proyectos de transporte</div>
      <div class="obj-h a a-up" style="left:108px;top:222px;--d:.3s">Objetivo:</div>
      <div class="obj-p a a-up" style="left:108px;top:254px;width:640px;--d:.4s">Identificar cómo las condiciones sociales y territoriales influyen en las experiencias de movilidad y traducir los hallazgos en recomendaciones para nuevos proyectos de transporte.</div>
      <div class="obj-h a a-up" style="left:808px;top:222px;--d:.5s">Métodos:</div>
      ${['Revisión documental y estadística', 'Entrevistas, grupos focales', 'Observación y recorridos de evaluación'].map((m, i) => `<div class="mth a a-left" style="left:808px;top:${262 + i * 56}px;--d:${.7 + i * .2}s">${m}</div>`).join('')}
      <div class="obj-h a a-up" style="left:1288px;top:222px;--d:.6s">Dimensiones que analizaremos:</div>
      ${['Patrones de desplazamiento.', 'Accesibilidad territorial.', 'Seguridad personal y vial.', 'Movilidad del cuidado.', 'Inclusión de personas con discapacidad.'].map((m, i) => `<div class="dim-li a a-right" style="left:1288px;top:${266 + i * 40}px;--d:${.8 + i * .15}s">${m}</div>`).join('')}
      ${TL({ y0: 462, labels: L19, act: [6] })}`
  });
  /* 20 · 21 mapas Puebla */
  mapSlide({ id: 'pue-m1', title: 'Puebla · Movilidad, economía y naturaleza', kind: 'p1', bg: 'map-pue-1', hubs: HUBS.pue, ...PU });
  mapSlide({ id: 'pue-m2', title: 'Puebla · Flujos cotidianos y género', kind: 'p2', fl: 24, bg: 'map-pue-2', hubs: pick(HUBS.pue, [0, 1, 3]), bars: bars([[38, 35], [44, 31], [3, 4], [2, 1], [3, 15], [18, 20]]), st: [[18, 'de las mujeres trabajan desde sus hogares;', '9% de los hombres.'], [13, 'de las mujeres cruzan a otro municipio para', 'trabajar; 15% de los hombres.']] });

  /* ---------- 22 · Estado de México ---------- */
  const L22 = [
    [5, 'u', 663, 26, 353, 'l', -32, 'Adaptación del protocolo de prevención del acoso sexual', 'Mapeo de actores, revisión de protocolos estatales y municipales, identificación de brechas y elaboración de rutas de prevención, reporte, atención y canalización.'],
    [7, 'd', 827, 436, 335, 'l', 431, 'Estrategia de género y movilidad del cuidado', 'Diagnóstico de movilidad del cuidado, identificación de barreras para usuarias y trabajadoras del transporte, proceso participativo y formulación de líneas de acción.'],
    [10, 'd', 980, 127, 289, 'j', 122, 'Revisión y actualización de la norma técnica de unidades', 'Análisis comparativo de normas y referentes técnicos para formular criterios de género, accesibilidad, seguridad, inclusión, operación y señalética.']];
  S({
    id: 'edomex-seguridad', title: 'Estado de México: transformar condiciones de seguridad e inclusión', sec: 4, cls: 's-tl',
    html: () => {
      const ej = ['Prevención y atención del acoso', 'Movilidad del cuidado', 'Criterios técnicos del transporte público'], w = 290, x0 = 986;
      return `<div class="t-title a a-up" style="font-size:44px">Estado de México: transformar condiciones de seguridad e inclusión</div>
      <div class="sub-h a a-up" style="top:164px;--d:.2s">De la identificación de brechas a la actualización de instrumentos</div>
      <div class="obj-h a a-up" style="left:108px;top:222px;--d:.3s">Objetivo:</div>
      <div class="obj-p a a-up" style="left:108px;top:254px;width:800px;--d:.4s">Integrar la perspectiva de género en los mecanismos de prevención y atención del acoso, la movilidad del cuidado y los criterios técnicos del transporte público.</div>
      ${ej.map((e, i) => { const f = {}; if (i < 2) f.r = 'k'; if (i > 0) f.l = 'n'; return piece({ x: x0 + i * (w + 6) - 30, y: 250, w, h: 130, f, from: 'b', d: .7 + i * .3, bg: ['#ECEBFD', '#E8EEFB', '#F1EAFB'][i], pad: 18, html: `<div class="eje"><b style="font-size:19.5px">${e}</b></div>` }); }).join('')}
      ${TL({ y0: 455, labels: L22, act: [5, 7, 10] })}`;
    }
  });
  /* 23 · 24 mapas Edomex */
  mapSlide({ id: 'mex-m1', title: 'Estado de México · Movilidad, economía y naturaleza', kind: 'p1', bg: 'map-mex-1', hubs: HUBS.mex, ...MX });
  mapSlide({ id: 'mex-m2', title: 'Estado de México · Flujos cotidianos y género', kind: 'p2', fl: 26, bg: 'map-mex-2', hubs: pick(HUBS.mex, [0, 1, 2]), bars: bars([[33, 25], [60, 54], [3, 4], [4, 3], [3, 9], [16, 21]]), st: [[14, 'de las mujeres trabajan desde sus hogares;', '9% de los hombres.'], [33, 'de las mujeres cruzan a otro municipio para', 'trabajar; 38% de los hombres.']] });

  window.__TL = TL; window.__NODES = NODES;
})();
