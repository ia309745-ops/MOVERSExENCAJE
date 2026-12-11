/* ===== Láminas 1 – 12 ===== */
(function () {
  const S = s => MV.slides.push(s);
  const words = (t, d0 = 0) => `<span style="display:none"></span>` + t.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ');
  const goBtn = (n) => `onclick="MV.go(${n})"`;

  /* ---------- 1 · Portada ---------- */
  S({
    id: 'cover', title: 'Portada', sec: 0, cls: 's-cover', nofoot: true,
    html: () => `<div class="bg"></div><div class="veil"></div>
      <svg class="thread" viewBox="0 0 1920 1080" fill="none">
        <path class="t1" d="M-60 790 C 260 620 520 940 880 800 S 1500 560 1990 700" stroke="#5E17EB" stroke-width="7"/>
        <path class="t2" d="M-60 850 C 300 760 620 1010 960 880 S 1560 700 1990 800" stroke="#FF751F" stroke-width="4"/>
        <path class="t3" d="M-60 740 C 220 540 560 840 900 700 S 1480 470 1990 600" stroke="#C9CEF6" stroke-width="5"/>
        <g class="k1"><circle cx="1470" cy="690" r="0" fill="#5E17EB"/></g>
      </svg>
      <img class="logo a a-down" style="--d:.2s" src="${IMG('logo')}" alt="Encaje">
      <h1 class="words">${words('TEJIENDO UNA MOVILIDAD INCLUSIVA Y SOSTENIBLE')}</h1>
      <div class="by a a-up" style="--d:1.9s">Por Encaje<br>Viernes 11 de diciembre de 2026.</div>`,
    enter(el) {
      el.querySelectorAll('.thread path').forEach((p, i) => animatePath(p, { dur: 2600, delay: 300 + i * 260 }));
    },
    leave(el) { el.querySelectorAll('.thread path').forEach(cancelPath); }
  });

  /* ---------- 2 · Índice ---------- */
  const IDX = [['01', 'Somos Encaje', 3], ['02', 'Nuestro equipo', 5], ['03', 'Entender MOVERSE y nuestro papel', 7], ['04', 'Alcances y productos por estado', 13], ['05', 'Cooperación y metodología', 25], ['06', 'Experiencia que conecta', 30], ['07', 'Cierre', 31]];
  S({
    id: 'indice', title: 'Índice general', sec: 0, cls: 's-index',
    html: () => `${inkBlock(930, 110, 900, 820, { seed: 4 })}
      <div class="bl" data-b="bldg-index"></div>
      <h2 class="a a-left">Índice general</h2>
      <ol>${IDX.map((r, i) => `<li class="a a-up" style="--d:${.45 + i * .1}s" ${goBtn(r[2] - 1)}><span class="n">${r[0]}</span><span class="tx">${r[1]}</span><span class="pg">${String(r[2]).padStart(2, '0')}</span><i class="ln"></i></li>`).join('')}</ol>`,
    init(el) { injectSVG(el.querySelector('.bl'), 'bldg-index'); },
    enter(el) { setTimeout(() => drawLines(el, { dur: 2800, stagger: 160, color: '#ffffff' }), 500); },
    leave(el) { resetLines(el); }
  });

  /* ---------- 3 · Somos Encaje ---------- */
  S({
    id: 'somos', title: 'Somos Encaje: conectamos territorio, conocimiento y personas', sec: 1, cls: 's-somos', nofoot: true,
    html: () => `
      <div style="left:505.8px;top:115.0px;width:1004.3px;height:984.2px;transform:rotate(-13.91deg);opacity:0.6;pointer-events:none"><img class="sw float" style="width:100%;height:100%;display:block;--d:0s;--t:1.4s" src="${IMG('swoosh-pink')}" alt=""></div>
      <div style="left:571.9px;top:-206.8px;width:962.7px;height:982.3px;transform:rotate(45deg);opacity:0.6;pointer-events:none"><img class="sw float2" style="width:100%;height:100%;display:block;--d:0s;--t:1.4s" src="${IMG('swoosh-blue')}" alt=""></div>
      <div style="left:209.3px;top:0px;width:1280.4px;height:1280.4px;transform:rotate(0deg);opacity:0.6;pointer-events:none"><img class="sw float" style="width:100%;height:100%;display:block;--d:0s;--t:1.4s" src="${IMG('swoosh-violet')}" alt=""></div>
      <div style="left:1446.4px;top:8.7px;width:616.7px;height:531.3px;transform:rotate(0deg);pointer-events:none"><img class="a a-down" style="width:100%;height:106.2%;display:block;--d:0.35s;--t:1.4s" src="${IMG('hand-1')}" alt=""></div>
      <div style="left:1514.0px;top:865.9px;width:481.5px;height:327.4px;transform:rotate(18.51deg) scaleX(-1);pointer-events:none"><img class="a a-right" style="width:100%;height:100%;display:block;--d:0.5s;--t:1.4s" src="${IMG('hand-4')}" alt=""></div>
      <div style="left:-164.2px;top:828.3px;width:746.9px;height:377.2px;transform:rotate(0deg);pointer-events:none"><img class="a a-left" style="width:100%;height:100%;display:block;--d:0.6s;--t:1.4s" src="${IMG('hand-2')}" alt=""></div>
      <div style="left:-5.4px;top:-174.5px;width:272.2px;height:864.0px;transform:rotate(68.9deg);pointer-events:none"><img class="a a-left" style="width:100%;height:100%;display:block;--d:0.2s;--t:1.4s" src="${IMG('hand-3')}" alt=""></div>
      <div class="t-title a a-up" style="--d:.3s">Somos Encaje: conectamos territorio, conocimiento y personas.</div>
      <div class="col a a-up" style="left:160px;top:372px;--d:.7s">
        <p>Encaje Territorial Urbano es una consultora interdisciplinaria especializada en el estudio, planeación y transformación del territorio y los espacios urbanos. Integramos conocimientos, talentos y experiencias de distintas disciplinas para comprender las relaciones entre los sistemas naturales y artificiales, reconocer las dinámicas sociales y espaciales para desarrollar propuestas que contribuyan al bienestar social y territorial.</p>
        <p>Entendemos la ciudad como un tejido complejo de relaciones, donde confluyen personas, actividades, infraestructura, naturaleza e instituciones. Desde esta perspectiva, trabajamos para generar espacios habitables, sustentables y significativos que mejoren la calidad de vida.</p></div>
      <div class="col a a-up" style="left:960px;top:372px;--d:.95s">
        <p>Nuestra práctica profesional integra la planeación, el diseño y la gestión territorial. Abordamos los proyectos desde una perspectiva que permite conectar el análisis del territorio con la formulación de estrategias, instrumentos y soluciones espaciales. Complementamos esta labor con la creación de indicadores, modelos de gestión y asesorías técnicas dirigidas a los sectores público, privado y académico.</p>
        <p>Nuestra experiencia se ha construido mediante la colaboración con instituciones públicas, organismos de cooperación y equipos multidisciplinarios, desarrollando instrumentos y proyectos que responden a las condiciones particulares de cada territorio.</p></div>
      <div class="tag a a-zoom" style="--d:1.6s">Tejemos cuidadosamente las interacciones entre los medios natural y artificial para contribuir al bienestar social y territorial.</div>`
  });

  /* ---------- 4 · Visión ---------- */
  S({
    id: 'vision', title: 'Nuestra visión y filosofía de trabajo', sec: 1, cls: 's-vision',
    html: () => {
      const T = [
        { x: 108, y: 182, img: 'vision-1', b: 'Visión integral', t: 'Comprender las relaciones entre territorio, naturaleza y sociedad.', from: 'l', d: .4 },
        { x: 1022, y: 182, img: 'vision-2', b: 'Interdisciplinariedad', t: 'Integrar diferentes campos de conocimiento.', from: 'r', d: .6 },
        { x: 108, y: 614, img: 'vision-3', b: 'Bienestar social', t: 'Priorizar la habitabilidad y la calidad de vida.', from: 'l', d: .8 },
        { x: 1022, y: 614, img: 'vision-4', b: 'Articulación territorial', t: 'Conectar escalas, actores y estrategias de intervención.', from: 'r', d: 1 }];
      const cx = [503, 1417, 503, 1417], cy = [327, 327, 759, 759];
      return `<div class="t-title a a-up" style="--d:.1s">Nuestra visión y filosofía de trabajo</div>
      <svg class="thr" viewBox="0 0 1920 1080" fill="none">
        <path class="tp" d="M960 182 C 990 270 930 360 960 450 S 990 520 960 563 S 930 660 960 740 S 990 860 960 944" stroke="#C9CEF6" stroke-width="9" stroke-linecap="round" stroke-dasharray="1"/>
        <path class="tp" d="M960 182 C 930 270 990 360 960 450 S 930 520 960 563 S 990 660 960 740 S 930 860 960 944" stroke="#5E17EB" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1"/>
        <path class="tp" d="M960 182 C 975 270 945 360 960 450 S 975 520 960 563 S 945 660 960 740 S 975 860 960 944" stroke="#FF751F" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 11"/></svg>
      ${T.map(t => `<div class="tile snap f-${t.from}" style="left:${t.x}px;top:${t.y}px;--d:${t.d}s"><div class="ph" style="height:290px"><img src="${IMG(t.img)}" alt=""></div><div class="cap"><b>${t.b}</b>${t.t}</div></div>`).join('')}
      <img class="hub a a-pop spin" style="--d:1.4s" src="${IMG('node-violet')}" alt="">`;
    },
    enter(el) { el.querySelectorAll('.thr .tp').forEach((p, i) => animatePath(p, { dur: 2200, delay: 700 + i * 200 })); },
    leave(el) { el.querySelectorAll('.thr .tp').forEach(cancelPath); }
  });

  /* ---------- 5 · Equipo ---------- */
  const TEAM = [
    ['team-1', 'Dinorah González', 'Coordinación y dirección técnica', 'Doctora en Ciencias Sociales con más de 25 años en planeación urbana, suelo y vivienda. Coordinadora de Proyectos Estratégicos en el Instituto de Movilidad Sustentable de Baja California, impulsa proyectos de género como Mujeres al Volante. Es investigadora del SNI y docente universitaria.', 106, 230],
    ['team-4', 'Peggy León', 'Infraestructura y movilidad.', 'Ingeniera Civil con Maestría en Administración de Empresas y más de 25 años de experiencia en alta dirección y proyectos de infraestructura, urbanización y construcción. Directora General de Constructora Tierra en Movimiento, con trayectoria en Casas GEO, ICA y Haskell', 697, 230],
    ['team-5', 'Alejandra Guzmán', 'Investigación y sistematización.', 'Arquitecta y Maestra en Urbanismo por la UNAM con 27 años de experiencia en planeación urbana y ambiental a nivel federal, estatal y municipal. Especialista en proyectos estratégicos, visualización de datos, capacitación y alianzas interdisciplinares. Dirige la consultoría Encaje Territorial y Urbano', 1289, 230],
    ['team-2', 'Tania Romero', 'Análisis, diagnóstico e indicadores.', 'Máster en Políticas de Suelo y Desarrollo Urbano Sostenible, licenciada en Derecho y Relaciones Internacionales, con más de 13 años en legislación urbana, gobernanza y ordenamiento territorial. Socia en Urbanística y consultora para ONU-Hábitat, BID, CAF y Banco Mundial.', 106, 632],
    ['team-3', 'Louise David', 'Género, participación y capacitación.', 'Doctora en urbanismo y máster en política pública con más de 15 años de experiencia internacional en desarrollo urbano, gobernanza, cambio climático y regeneración. Secretaria técnica del CONARED, presidenta de la Alianza para la Regeneración Urbana y docente', 697, 632],
    ['team-6', 'Ángela Serrano', 'Comunicación y diseño visual.', 'Doctora en Ciencias Sociales con más de veinte años en investigación y docencia. Consultora en desarrollo urbano, movilidad sostenible y género, enfocada en mujeres e infancias vulnerables en la Frontera Norte. Exdirectora general de la Fundación Internacional de la Comunidad.', 1289, 632]];
  S({
    id: 'equipo', title: 'Nuestras expertas: capacidades que se entrelazan', sec: 2, cls: 's-team',
    html: () => `<svg class="weave" viewBox="0 0 1920 1080" fill="none">
        <path class="w1" d="M60 606 C 260 574 360 640 560 606 S 860 574 1060 606 S 1360 640 1560 606 S 1780 580 1870 606" stroke="#C9CEF6" stroke-width="10" stroke-linecap="round"/>
        <path class="w2" d="M60 606 C 260 574 360 640 560 606 S 860 574 1060 606 S 1360 640 1560 606 S 1780 580 1870 606" stroke="#5E17EB" stroke-width="3.5" stroke-dasharray="1" stroke-linecap="round"/>
        <path class="w3" d="M60 606 C 260 640 360 574 560 606 S 860 640 1060 606 S 1360 574 1560 606 S 1780 632 1870 606" stroke="#FFC9A3" stroke-width="10" stroke-linecap="round"/>
        <path class="w4" d="M60 606 C 260 640 360 574 560 606 S 860 640 1060 606 S 1360 574 1560 606 S 1780 632 1870 606" stroke="#FF751F" stroke-width="3.5" stroke-dasharray="2 12" stroke-linecap="round"/></svg>
      <div class="t-title a a-up" style="font-size:46px;left:102px">Nuestras expertas: capacidades que se entrelazan</div>
      ${TEAM.map((p, i) => `<div class="card snap f-${i % 2 ? 'b' : 't'}" style="left:${p[4]}px;top:${p[5]}px;--d:${.35 + i * .16}s">
        <div class="ph"><img src="${IMG(p[0])}" alt="${p[1]}"></div><div class="bio">${p[3]}</div>
        <div class="nm"><b>${p[1]}</b><span>${p[2]}</span></div></div>`).join('')}`,
    enter(el) { el.querySelectorAll('.weave path').forEach((p, i) => animatePath(p, { dur: 3000, delay: 200 + (i % 2) * 120 })); },
    leave(el) { el.querySelectorAll('.weave path').forEach(cancelPath); }
  });

  /* ---------- 6 · Backstopping ---------- */
  const BACK = [
    ['bs-1', 'Gaby Ramírez', 'Urbanista por la UNAM con más de 18 años de experiencia en planeación urbana regional y local, estudios de impacto ambiental y planes maestros para sectores público y privado. Especialista en normativa, factibilidad, procesos participativos, planeación estratégica y monitoreo de indicadores urbanos.'],
    ['bs-2', 'Abigail Solís', 'Urbanista enfocada en ordenamiento territorial, sostenibilidad, perspectiva de género y desarrollo urbano responsable, con experiencia en análisis territorial, formulación de normativa e instrumentos de desarrollo urbano, y la aplicación de Sistemas de Información Geográfica para la toma de decisiones'],
    ['bs-5', 'Benjamin Pérez', 'Arquitecto enfocado en el diseño de espacios funcionales y accesibles, centrados en el habitante. Experiencia en planes urbanos que integran funcionalidad, estética y entorno natural. Interesado en promover vivienda digna e incluyente, con una visión crítica de la arquitectura como privilegio.'],
    ['bs-3', 'Ismael Luna', 'Urbanista con especialidad en geointeligencia y planificación territorial, con visión estratégica para fortalecer los procesos de ordenamiento, planeación y gobernanza territorial mediante el uso avanzado de información espacial y soluciones tecnológicas innovadoras orientadas a la toma de decisiones públicas y privadas.'],
    ['bs-4', 'Alejandro González', 'Licenciado en Ciencias de la Tierra con Orientación en Tierra sólida. Tiene 8 años de experiencia en el manejo de Sistemas de Información Geográfica (SIG) y se especializa en consultoría, cartografía, impacto territorial, legislación ambiental y estudios de desarrollo urbano e instrumentos de planeación a distintas escalas.'],
    ['bs-6', 'Gustavo Gómez', 'Diseñador Industrial por la UAM con estudios de Maestría en Urbanismo por la UNAM y más de 25 años en planificación urbana, vivienda, suelo, desarrollo económico y mercados inmobiliarios en sectores público y privado. Especialista en regeneración urbana, factibilidad y articulista especializado.']];
  S({
    id: 'backstopping', title: 'Backstopping', sec: 2, cls: 's-back',
    html: () => `<div class="t-title a a-up">Backstopping</div>
      ${BACK.map((p, i) => {
        const w = 286, step = w + 6, x = 84 + i * step, f = {}; if (i < 5) f.r = 'k'; if (i > 0) f.l = 'n';
        return piece({ x, y: 226, w, h: 640, f, from: i % 2 ? 'b' : 't', d: .3 + i * .15, bg: i % 2 ? '#E8EEFB' : '#ECEBFD', pad: 18,
          html: `<div class="ph" style="position:relative;width:250px;height:250px;margin:0 auto 16px"><img src="${IMG(p[0])}" alt="${p[1]}"></div><div class="nm">${p[1]}</div><div class="bio" style="margin-top:12px">${p[2]}</div>` });
      }).join('')}`
  });

  /* ---------- 7 · Divisor: Entender MOVERSE ---------- */
  S({
    id: 'div-moverse', title: 'Entender MOVERSE y nuestro papel', sec: 3, cls: 's-div',
    html: () => `<img class="sw float" style="left:-130px;top:-90px;width:720px;opacity:.9" src="${IMG('swoosh-pink')}" alt="">
      <img class="sw float2" style="left:1380px;top:520px;width:640px;opacity:.9;transform:rotate(-12deg)" src="${IMG('swoosh-violet')}" alt="">
      <img class="sk a a-wipe" style="left:600px;top:70px;width:720px;--t:2.2s" src="${IMG('sketch-city-bike')}" alt="">
      <div class="kicker a a-fade" style="top:690px;--d:1.2s">03</div>
      <h2 class="a a-up" style="top:735px;--d:1.3s">Entender MOVERSE y<br>nuestro papel</h2>`
  });

  /* ---------- 8 · La movilidad no se vive igual ---------- */
  S({
    id: 'movilidad', title: 'La movilidad no se vive de la misma manera', sec: 3, cls: 's-mov',
    html: () => `<div class="t-title a a-up">La movilidad no se vive de la misma manera.</div>
      <div class="body a a-up" style="left:108px;top:260px;width:760px;font-size:23px;font-weight:600;--d:.3s">La movilidad no es un fenómeno aislado, sino una dimensión transversal que articula la economía, el diseño urbano, el espacio público, la infraestructura y la habitabilidad.</div>
      <ul>${['Los desplazamientos responden a necesidades y condiciones sociales diferentes.', 'La seguridad, el acceso, los tiempos, los costos y la accesibilidad condicionan la experiencia de movilidad.', 'Las mujeres, personas con discapacidad y otros grupos enfrentan barreras diferenciadas.', 'La movilidad del cuidado debe formar parte de la planeación y operación del transporte.'].map((t, i) => `<li class="a a-left" style="--d:${.8 + i * .35}s">${t}</li>`).join('')}</ul>
      <div class="ripple" style="left:1060px;top:660px;width:640px;height:240px;--d:1.4s"></div><div class="ripple" style="left:1060px;top:660px;width:640px;height:240px;--d:2.4s"></div>
      <img class="a a-pop" style="left:992px;top:591px;width:768px;--d:.4s" src="${IMG('oval-map')}" alt="">
      <img class="a a-drop" style="left:1241px;top:260px;width:270px;--d:.9s" src="${IMG('pin-map')}" alt="">
      <img class="a a-fade" style="left:1110px;top:510px;width:140px;--d:1.6s" src="${IMG('walker-1')}" alt="">
      <img class="a a-fade" style="left:1478px;top:536px;width:190px;--d:1.9s" src="${IMG('walker-2')}" alt="">
      <img class="a a-fade" style="left:1262px;top:712px;width:210px;--d:2.2s" src="${IMG('walker-3')}" alt="">`
  });

  /* ---------- 9 · Capacidades (nueva composición: 2×2 + bloque de comunicación) ---------- */
  S({
    id: 'capacidades', title: 'Del conocimiento territorial a una movilidad más inclusiva', sec: 3, cls: 's-cap',
    html: () => {
      const C = [['Planeación territorial', 'Comprensión de las dinámicas y relaciones espaciales.'], ['Diseño urbano', 'Intervención en infraestructura y espacios de convivencia.'], ['Gestión e indicadores', 'Seguimiento y evaluación de instrumentos.'], ['Interdisciplinariedad', 'Integración de conocimientos y perspectivas.']];
      const bcol = ['#ECEBFD', '#E8EEFB', '#F1EAFB', '#E6F1F6'], w = 780, h = 118, x0 = 150, y0 = 262;
      const caps = C.map((c, i) => { const col = i % 2, row = i >> 1, f = {};
        if (row === 0) f.b = 'k'; else f.t = 'n';
        if (col === 0) f.r = 'k'; else f.l = 'n';
        return piece({ x: x0 + col * (w + 6), y: y0 + row * (h + 6), w, h, f, from: col ? 'r' : 'l', d: .5 + i * .22, bg: bcol[i], pad: 18, html: `<div class="pt">${c[0]}</div><div class="pd">${c[1]}</div>` }); }).join('');
      const wide = piece({ x: x0, y: y0 + 2 * (h + 6), w: 2 * w + 6, h: 150, f: {}, from: 'b', d: 1.5, bg: '#EAE7FB', pad: 20, html: `<div class="pt">Comunicación y fortalecimiento de capacidades</div><div class="pd">Desarrollamos estrategias de comunicación y recursos didácticos para traducir conocimientos técnicos en mensajes comprensibles, generar conciencia sobre las desigualdades, facilitar el aprendizaje y fortalecer las capacidades de los actores involucrados.</div>` });
      const by = y0 + 2 * (h + 6) + 150 + 22;
      return `<div class="t-title a a-up" style="top:100px">Del conocimiento territorial a una movilidad más inclusiva</div>
        <div class="center-lbl a a-zoom" style="--d:.2s;top:196px;font-size:26px">Encaje<span style="font-size:18px">Capacidades institucionales</span></div>${caps}${wide}
        <div class="base abs a a-up" style="left:${x0}px;top:${by}px;width:${2 * w + 6}px;height:150px;--d:2.1s"><h4>MOVERSE</h4><h5>Movilidad inclusiva y sostenible</h5><p>Integración de perspectiva de género, accesibilidad, seguridad, participación y capacidades institucionales.</p></div>
        <div class="foot-p a a-up" style="--d:2.5s;top:${by + 168}px">La experiencia de Encaje en planeación territorial, diseño urbano, gestión e integración interdisciplinaria proporciona una base para abordar la movilidad desde una perspectiva integral. En MOVERSE, estas capacidades se articulan con las especialidades del equipo asignado para incorporar la perspectiva de género, identificar necesidades diferenciadas y desarrollar herramientas que fortalezcan las capacidades institucionales y faciliten los procesos de aprendizaje</div>`;
    }
  });

  /* ---------- 10 · Infraestructura: tres líneas de acción (botones originales + texto) ---------- */
  S({
    id: 'infra', title: 'Infraestructura urbana para una movilidad verde y segura', sec: 3, cls: 's-ten',
    html: () => {
      const B = [
        ['Planeación y Financiamiento', 'ico-fin', 'Incorporar la perspectiva de género en la planeación permite reconocer los distintos patrones de movilidad, particularmente los viajes asociados al cuidado. También implica orientar el financiamiento hacia soluciones que atiendan estas necesidades y no reproduzcan desigualdades en el acceso a infraestructura y servicios.'],
        ['Proyectos Modelo', 'ico-bulb', 'Impulsar proyectos que demuestren que la movilidad baja en emisiones también puede ser segura, accesible e incluyente. Promover caminar y usar la bicicleta requiere reconocer las distintas formas de movilidad y generar entornos donde las mujeres (que representan aproximadamente la mitad de la población) puedan desplazarse con autonomía y sin temor al acoso o la violencia.'],
        ['Movilidad Eléctrica', 'ico-car', 'La transición energética no debe limitarse al financiamiento para que las empresas incorporen vehículos más limpios. También debe identificar y eliminar las barreras que históricamente han limitado la participación de las mujeres en el sector transporte, promoviendo su acceso a financiamiento, capacitación, empleo y oportunidades empresariales.']];
      const x0 = 148, step = 592, y = 462, bw = 248, bh = 160;
      return `<div class="t-title a a-up">Infraestructura urbana para una movilidad verde y segura.</div>
      <div class="body a a-up" style="--d:.3s"><p>MOVERSE representa una oportunidad para incorporar la perspectiva de género, la inclusión social y la accesibilidad universal en la planificación, infraestructura y operación de los sistemas de movilidad urbana.</p><p>Nuestra participación consiste en aportar conocimiento técnico y metodológico para identificar desigualdades, reconocer necesidades diferenciadas y traducir los hallazgos en instrumentos, estrategias y herramientas que puedan ser apropiados por las instituciones.</p></div>
      ${B.map((b, i) => { const x = x0 + i * step; return piece({ x, y, w: bw, h: bh, f: {}, from: i === 1 ? 't' : (i ? 'r' : 'l'), d: .7 + i * .3, bg: 'var(--violet)', pad: 16, r: 22, html: `<div class="btn" style="height:100%">${b[0]}</div>` })
        + `<img class="ico a a-pop" style="left:${x + bw + 40}px;top:${y - 6}px;--d:${1.5 + i * .25}s" src="assets/img/${b[1]}.svg" alt="">`
        + `<p class="tx a a-up" style="left:${x}px;top:${y + bh + 34}px;--d:${1.9 + i * .3}s">${b[2]}</p>`; }).join('')}`;
    }
  });

  /* ---------- 11 · Tres procesos ---------- */
  S({
    id: 'procesos', title: 'Tres procesos que conectan el diagnóstico con la acción', sec: 3, cls: 's-proc',
    html: () => {
      const P = [['proc-evidencia', '01. Evidencia', 'Conocer y documentar las brechas.', 420], ['proc-participacion', '02. Participación', 'Contrastar experiencias y construir soluciones.', 940], ['proc-institucion', '03. Institucionalización', 'Convertir hallazgos en instrumentos aplicables.', 1500]];
      return `<div class="t-title a a-up">Tres procesos que conectan el diagnóstico con la acción.</div>
      <svg class="link" viewBox="0 0 1920 1080"><path class="lk" d="M420 238 C 560 170, 800 300, 940 238 S 1360 170, 1500 238" stroke="#5E17EB" stroke-width="4" stroke-dasharray="1" stroke-linecap="round"/><path class="lk" d="M420 238 C 560 170, 800 300, 940 238 S 1360 170, 1500 238" stroke="#FF751F" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/></svg>
      ${P.map((p, i) => `<img class="a a-pop spin" style="left:${p[3] - 26}px;top:212px;width:52px;--d:${.5 + i * .5}s;z-index:3" src="${IMG('node-violet')}" alt="">
        <div class="fig snap f-b" style="left:${p[3] - 220}px;top:262px;--d:${.5 + i * .4}s"><img src="${IMG(p[0])}" alt=""></div>
        <div class="cap a a-up" style="left:${p[3] - 220}px;top:728px;--d:${1.1 + i * .35}s"><b>${p[1]}</b><span>${p[2]}</span></div>`).join('')}
      <div class="res a a-up" style="--d:2.4s">Resultado: instrumentos pertinentes para cada territorio, con responsables, indicadores y mecanismos de seguimiento.</div>`;
    },
    enter(el) { el.querySelectorAll('.link .lk').forEach((p, i) => animatePath(p, { dur: 2200, delay: 600 })); },
    leave(el) { el.querySelectorAll('.link .lk').forEach(cancelPath); }
  });

  /* ---------- 12 · Estrategia común ---------- */
  S({
    id: 'estrategia', title: 'Una estrategia común, soluciones diferenciadas', sec: 3, cls: 's-est',
    html: () => {
      const E = [['estado-qroo', 'Quintana Roo', 'Política de Movilidad con Perspectiva de Género, sistema de monitoreo y plan de implementación.', 15, 105],
        ['estado-puebla', 'Puebla', 'Indicadores de género e inclusión y estudio de necesidades diferenciadas de movilidad.', 18, 462],
        ['estado-edomex', 'Estado de México', 'Prevención del acoso sexual, movilidad del cuidado y actualización de la norma técnica de unidades de transporte.', 21, 802]];
      return `<div class="lead"><h2 class="a a-left">Una estrategia común, soluciones diferenciadas.</h2><p class="a a-up" style="--d:.4s">Instrumentos aplicables contextualizados, responsables definidos y mecanismos de seguimiento.</p></div>
      <svg class="abs" style="left:0;top:0;width:1920px;height:1080px;pointer-events:none" viewBox="0 0 1920 1080"><path class="vt" d="M905 140 C 880 330, 930 420, 905 520 S 930 760, 905 900" fill="none" stroke="#C9CEF6" stroke-width="4" stroke-dasharray="1" stroke-linecap="round"/></svg>
      ${E.map((s, i) => `<img class="ph snap f-r" style="left:1363px;top:${i * 360}px;height:360px;--d:${.4 + i * .3}s;object-fit:cover" src="${IMG(s[0])}" alt="${s[1]}">
        <img class="a a-pop spin" style="left:883px;top:${s[4] + 20}px;width:44px;--d:${.8 + i * .4}s;z-index:3" src="${IMG('node-violet')}" alt="">
        <div class="st a a-left" style="top:${s[4]}px;--d:${.9 + i * .4}s" onclick="MV.go(${s[3]})"><b>${s[1]}</b><span>${s[2]}</span><em>Ver alcance →</em></div>`).join('')}`;
    },
    enter(el) { el.querySelectorAll('.vt').forEach(p => animatePath(p, { dur: 2200, delay: 500 })); },
    leave(el) { el.querySelectorAll('.vt').forEach(cancelPath); }
  });
})();
