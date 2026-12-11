/* ===== Láminas 25 – 33 ===== */
(function () {
  const S = s => MV.slides.push(s);
  const TL = window.__TL;

  /* ---------- 25 · Divisor ---------- */
  S({
    id: 'div-coop', title: 'Cooperación y metodología', sec: 5, cls: 's-div',
    html: () => `<img class="sw float" style="left:1300px;top:-120px;width:700px;transform:rotate(15deg)" src="${IMG('swoosh-violet')}" alt="">
      <img class="sw float2" style="left:-120px;top:560px;width:640px;transform:rotate(-10deg)" src="${IMG('swoosh-pink')}" alt="">
      <img class="sk a a-wipe" style="left:500px;top:60px;width:900px;--t:2.2s" src="${IMG('sketch-desk')}" alt="">
      <div class="kicker a a-fade" style="top:700px;--d:1.2s">05</div>
      <h2 class="a a-up" style="top:745px;--d:1.3s">Cooperación y<br>metodología</h2>`
  });

  /* ---------- 26 · Trazabilidad ---------- */
  const L26 = [
    [1, 'd', 26, 281, 201, 'l', 276, 'Aplicación de diagnósticos SAT-GPT'],
    [2, 'd', 228, 435, 312, 'l', 431, 'Diseño de metodología de capacitación'],
    [3, 'u', 118, -38, 268, 'r', -35, 'Paquete de materiales didácticos'],
    [3, 'd', 269, 284, 178, 'l', 277, 'Estrategia de comunicación'],
    [4, 'u', 400, -43, 240, 'r', -35, 'Infografía 1: Empleabilidad y género'],
    [5, 'u', 660, 30, 380, 'l', 22, 'Entrega total: Quintana Roo<br>Entrega parcial: Edo. Méx.'],
    [6, 'u', 686, 112, 286, 'l', 122, 'Infografía 2: Seguridad, género y movilidad<span class="ent-line">Entrega total: Puebla</span>'],
    [7, 'd', 565, 424, 355, 'r', 420, 'Guía de infraestructura de movilidad urbana accesible y sensible al género<span class="ent-line">Entrega parcial: Edo. Méx.</span>'],
    [8, 'u', 831, -32, 263, 'r', -32, 'Infografía 3: Infraestructura urbana inclusiva'],
    [8, 'd', 962, 281, 229, 'l', 277, 'Guía y herramienta de procesos participativos'],
    [10, 'u', 1120, -34, 285, 'r', -32, 'Infografía 4: Lineamientos de SEDATU'],
    [10, 'd', 1040, 150, 235, 'l', 148, 'Última entrega parcial: Edo. Méx.'],
    [12, 'u', 1422, 141, 227, 'r', 122, 'Infografía 5: Datos y estadísticas de género en la movilidad'],
    [14, 'd', 1442, 433, 356, 'r', 428, 'Asesoría técnica transversal']];
  const PH = [
    ['Arranque y diagnóstico', 'Diagnósticos SAT-GPT, diseño de capacitación, materiales didácticos y estrategia de comunicación.', 99, 137, 264, 126, 386, 'FASE 1', 'M1 – M3'],
    ['Análisis y codiseño.', 'Política y sistema de monitoreo de Quintana Roo; indicadores y estudios de Puebla; adaptación del protocolo en Estado de México.', 482, 503, 264, 512, 768, 'FASE 2', 'M4 – M6'],
    ['Consolidación de herramientas', 'Estrategia de movilidad del cuidado, norma técnica, guía de infraestructura y guía de procesos participativos', 802, 821, 264, 896, 1024, 'FASE 3', 'M7 – M8'],
    ['Revisión y actualización', 'Continuidad de la revisión normativa y técnica del Estado de México; validación de herramientas.', 1121, 1138, 264, 1154, 1280, 'FASE 4', 'M9 – M10'],
    ['Transferencia y cierre.', 'Continuidad de la asesoría transversal, comunicación, sistematización y cierre de actividades.', 1440, 1461, 264, 1410, 1788, 'FASE 5', 'M11 – M14']];
  S({
    id: 'trazabilidad', title: 'Trazabilidad: del problema a la solución', sec: 5, cls: 's-tl', nofoot: true,
    html: () => {
      const extra = PH.map((p, i) => `<div class="tl-h" style="left:${p[2]}px;top:-304px;width:306px;font-size:27px;line-height:1.12;--d:${.5 + i * .25}s">${p[0]}</div>
        <div class="tl-h" style="left:${p[3]}px;top:-221px;width:${p[4]}px;font-size:15.2px;line-height:1.4;font-weight:500;color:var(--slate-d);--d:${.7 + i * .25}s">${p[1]}</div>`).join('');
      const phases = PH.map(p => ({ x1: p[5], x2: p[6], n: p[7], m: p[8] }));
      return `<div class="t-title a a-up">Trazabilidad: del problema a la solución</div>${TL({ y0: 488, labels: L26, phases, extra, phY: 520 })}`;
    }
  });

  /* ---------- 27 · Círculos separados unidos por conectores punteados ---------- */
  const RG = [
    { t: 'MOVERSE', d: 'Conducción estratégica, coordinación y validación de avances.', x: 264, y: 384, c: '#F7B500', arc: [180, 150], cn: 'M456 381 H520 V301 H574', fs: 24 },
    { t: 'ENCAJE', d: 'Integración metodológica, análisis técnico, facilitación y desarrollo de productos.', x: 1648, y: 384, c: '#2E7BDB', arc: [30, 0], cn: 'M1344 301 H1392 V381 H1468', fs: 24 },
    { t: 'C. Federales', d: 'Articulación técnica y lineamientos según competencia.', x: 462, y: 704, c: '#F0561D', arc: [150, 120], cn: 'M598 560 H656 V512 H700', fs: 24 },
    { t: 'Empresas operadoras', d: 'Viabilidad operativa y condiciones de implementación.', x: 1451, y: 688, c: '#5E3AA8', arc: [60, 30], cn: 'M1262 512 H1224 V560 H1296', fs: 22 },
    { t: 'G. Estatales', d: 'Información, revisión institucional y validación de propuestas.', x: 779, y: 872, c: '#C21E8B', arc: [120, 92], cn: 'M786 712 V656 H880 V604', fs: 24 },
    { t: 'Usuarias y organizaciones', d: 'Experiencias, necesidades y propuestas.', x: 1136, y: 872, c: '#8143C4', arc: [88, 60], cn: 'M1136 712 V656 H1036 V604', fs: 21 }];
  S({
    id: 'anillos', title: 'Ningún instrumento se construye de manera aislada', sec: 5, cls: 's-rings',
    html: () => {
      const r = 160, cx = 960, cy = 232, R = 350, sw = 24;
      const pt = (ang, rad, ox, oy) => [ox + rad * Math.cos(ang * Math.PI / 180), oy + rad * Math.sin(ang * Math.PI / 180)];
      const arcPath = (a1, a2) => { const s = pt(a1, R, cx, cy), e = pt(a2, R, cx, cy); return `M${s[0].toFixed(1)} ${s[1].toFixed(1)} A${R} ${R} 0 0 0 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; };
      const core = RG.map((g, i) => `<path class="seg" d="${arcPath(g.arc[0], g.arc[1])}" stroke="${g.c}" stroke-width="${sw}" fill="none" stroke-linecap="butt" style="--d:${.3 + i * .2}s"/>`).join('');
      const sat = RG.map((g, i) => {
        const L = pt(180, r, g.x, g.y), Rr = pt(0, r, g.x, g.y);
        return `<g class="sat" style="--d:${.4 + i * .2}s">
          <path d="M${L[0]} ${L[1]} A${r} ${r} 0 0 1 ${Rr[0]} ${Rr[1]}" fill="none" stroke="${g.c}" stroke-width="18" stroke-linecap="butt"/>
          <path d="M${Rr[0]} ${Rr[1]} A${r} ${r} 0 0 1 ${L[0]} ${L[1]}" fill="none" stroke="${g.c}" stroke-width="2.4"/>
          <circle class="spin" cx="${g.x}" cy="${g.y}" r="${r + 16}" fill="none" stroke="${g.c}" stroke-opacity=".4" stroke-width="2.4" stroke-dasharray="2 11" stroke-linecap="round"/></g>
          <path class="dcn" d="${g.cn}" fill="none" stroke="#2b2b3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.1 13" style="--d:${1.2 + i * .2}s"/>`;
      }).join('');
      const txt = RG.map((g, i) => `<div class="rt a a-zoom" style="left:${g.x - r + 30}px;top:${g.y - r + 40}px;width:${2 * r - 60}px;height:${2 * r - 70}px;--d:${.9 + i * .18}s"><b style="color:${g.c};font-size:${g.fs}px;margin-bottom:10px">${g.t}</b><span style="font-size:18px">${g.d}</span></div>`).join('');
      return `<div class="t-title a a-up">Ningún instrumento se construye de manera aislada.</div>
        <svg class="rg" viewBox="0 0 1920 1080">${sat}${core}</svg>
        <div class="rt core a a-zoom" style="left:${cx - 220}px;top:262px;width:440px;height:150px;--d:.6s"><b>Transversalización de la perspectiva de género para una movilidad inclusiva y sostenible</b></div>${txt}`;
    }
  });

  /* ---------- 28 · Qué necesitamos de nuestros socios ---------- */
  const SOC = [['De GIZ', ['Punto de contacto y coordinación', 'Información y documentos disponibles', 'Validación de productos', 'Convocatoria y facilitación de espacios', 'Aprobación de ajustes de alcance']],
    ['De los gobiernos estatales', ['Enlaces institucionales', 'Información normativa y administrativa', 'Revisión de competencias', 'Acceso a actores y espacios', 'Comentarios dentro de los plazos']],
    ['De los actores participantes', ['Disponibilidad para entrevistas y talleres', 'Experiencias y necesidades', 'Retroalimentación', 'Participación informada', 'Contraste de propuestas']]];
  S({
    id: 'socios', title: '¿Qué necesitamos de nuestros socios?', sec: 5, cls: 's-socios',
    html: () => {
      const w = 340, x0 = 850, y = 220, hh = 120, rh = 118;
      const heads = SOC.map((c, i) => { const f = {}; if (i < 2) f.r = 'k'; if (i > 0) f.l = 'n'; return piece({ x: x0 + i * (w + 6), y, w, h: hh, f, from: 't', d: .5 + i * .25, bg: 'var(--violet)', pad: 16, html: `<div class="col-h" style="height:100%;display:flex;align-items:center;justify-content:center">${c[0]}</div>` }); }).join('');
      const cells = SOC[0][1].map((_, r) => {
        const ry = y + hh + 14 + r * rh;
        return `<div class="rowl a a-wipe" style="left:${x0}px;top:${ry + rh - 8}px;width:${3 * w + 12}px;--d:${1.1 + r * .22}s"></div>` + SOC.map((c, i) => `<div class="cell a a-up abs" style="left:${x0 + i * (w + 6)}px;top:${ry}px;width:${w}px;height:${rh - 12}px;display:flex;align-items:center;justify-content:center;padding:0 18px;--d:${1.1 + r * .22 + i * .08}s">${c[1][r]}</div>`).join('');
      }).join('');
      return `<div class="t-title a a-up" style="width:760px">¿Qué necesitamos de nuestros socios?</div>
        <img class="img a a-fade float2" style="--t:1.6s;--d:.2s;top:270px;left:30px;width:780px" src="${IMG('hands-threads')}" alt="">${heads}${cells}`;
    }
  });

  /* pincelada de tinta (fondo violeta con borde irregular) que cubre por completo la ilustración */
  let inkN = 0;
  const ink = (x, y, w, h, o = {}) => { const id = 'ink' + (inkN++), sc = o.scale || 80;
    return `<svg class="inkb a a-wipe" style="left:${x - 70}px;top:${y - 70}px;width:${w + 140}px;height:${h + 140}px;--t:1.5s;--d:${o.d || 0}s" viewBox="0 0 ${w + 140} ${h + 140}"><defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="${o.f || '.012 .03'}" numOctaves="4" seed="${o.seed || 3}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${sc}"/></filter></defs>
      <path d="${o.shape || `M70 70 H${w + 70} V${h + 70} H70 Z`}" fill="#5E17EB" filter="url(#${id})"/></svg>`; };

  /* ---------- 29 · Calidad ---------- */
  const CAL = [['Cumplimiento contractual:', 'formato, extensión, contenido e hitos.'], ['Trazabilidad técnica:', 'fuentes, fechas, métodos y limitaciones.'], ['Inclusión y accesibilidad:', 'lenguaje, formatos y necesidades diferenciadas.'], ['Validación:', 'revisión del especialista, revisión cruzada de la coordinación y matriz de observaciones.']];
  S({
    id: 'calidad', title: '¿Cómo garantizamos la calidad?', sec: 5, cls: 's-cal', nofoot: true,
    html: () => {
      const w = 900, x0 = 880, h = 148;
      return `${ink(30, 300, 760, 700, { seed: 5 })}
      <div class="bl" data-b="bldg-calidad" style="left:30px;top:310px;width:700px;height:680px"></div>
      <div class="t-title a a-up">¿Cómo garantizamos la calidad?</div>
      ${CAL.map((c, i) => { const f = {}; if (i < 3) f.b = 'k'; if (i > 0) f.t = 'n'; return piece({ x: x0, y: 214 + i * (h + 8), w, h, f, from: 'r', d: .5 + i * .3, bg: ['#ECEBFD', '#E8EEFB', '#F1EAFB', '#E6F1F6'][i], pad: 0, r: 20, html: `<div style="display:flex;align-items:center;height:100%"><div class="num" style="position:relative!important;margin-left:24px;flex:none">${i + 1}</div><div class="tt" style="position:relative!important;margin-left:28px;width:700px"><b>${c[0]}</b><br>${c[1]}</div></div>` }); }).join('')}`;
    },
    init(el) { injectSVG(el.querySelector('.bl'), 'bldg-calidad'); },
    enter(el) { setTimeout(() => drawLines(el, { dur: 2800, stagger: 400, color: '#ffffff' }), 500); },
    leave(el) { resetLines(el); }
  });

  /* ---------- 30 · Experiencia (paso 1: experiencia previa · paso 2: estados donde se trabaja) ---------- */
  const EXPH = [[188, 43], [330, 85], [436, 133], [415, 236], [357, 297], [593, 452], [812, 492], [808, 533], [1185, 464], [1230, 477], [1253, 505], [1232, 563], [1118, 570]].map(p => [Math.round(p[0] * 1.2), Math.round(p[1] * 1.2 + 83)]);
  const STP = {"mex": "M1224 760 L1221 758 L1211 758 L1208 763 L1198 763 L1196 760 L1201 755 L1198 750 L1184 753 L1178 757 L1174 754 L1176 747 L1173 742 L1165 742 L1157 736 L1153 736 L1153 745 L1151 747 L1146 747 L1143 749 L1145 756 L1142 759 L1141 765 L1139 767 L1136 767 L1136 772 L1139 775 L1139 780 L1135 784 L1133 784 L1132 791 L1128 799 L1122 805 L1123 809 L1119 811 L1123 818 L1121 822 L1121 825 L1124 827 L1123 831 L1127 830 L1129 832 L1127 834 L1127 837 L1131 839 L1131 837 L1144 825 L1158 826 L1163 819 L1176 821 L1179 817 L1181 820 L1185 821 L1196 820 L1194 810 L1197 806 L1199 806 L1199 803 L1201 801 L1208 801 L1213 806 L1221 804 L1220 791 L1214 791 L1212 789 L1220 785 L1220 777 L1218 775 L1218 772Z ", "pue": "M1271 705 L1266 705 L1264 707 L1266 716 L1261 720 L1261 722 L1258 725 L1255 725 L1252 729 L1245 732 L1244 736 L1250 735 L1252 737 L1249 749 L1244 753 L1243 758 L1240 760 L1240 766 L1243 765 L1245 767 L1255 767 L1263 772 L1266 778 L1270 778 L1280 784 L1277 789 L1266 787 L1266 792 L1264 794 L1255 793 L1251 797 L1241 795 L1233 799 L1231 797 L1231 781 L1229 779 L1222 779 L1222 785 L1220 789 L1223 791 L1223 811 L1220 815 L1221 827 L1219 829 L1221 834 L1218 837 L1213 835 L1199 839 L1200 845 L1204 850 L1209 851 L1211 853 L1211 857 L1220 863 L1226 863 L1235 858 L1238 861 L1238 864 L1244 863 L1249 865 L1252 862 L1259 861 L1262 865 L1268 866 L1274 860 L1274 857 L1270 857 L1267 854 L1268 849 L1273 845 L1279 843 L1281 845 L1280 851 L1288 856 L1297 849 L1314 849 L1316 847 L1320 847 L1325 839 L1326 832 L1311 833 L1306 826 L1301 825 L1299 823 L1299 820 L1295 817 L1300 812 L1299 804 L1301 799 L1307 795 L1313 796 L1312 790 L1304 789 L1299 785 L1295 786 L1291 782 L1290 776 L1288 774 L1288 771 L1293 767 L1297 750 L1301 747 L1303 741 L1296 739 L1294 735 L1289 735 L1283 746 L1279 743 L1278 739 L1274 737 L1276 730 L1273 728 L1273 726 L1275 724 L1280 725 L1282 721 L1277 720 L1271 713Z ", "roo": "M1878 657 L1849 657 L1848 665 L1843 668 L1842 693 L1830 711 L1829 715 L1825 719 L1823 719 L1823 721 L1809 735 L1801 735 L1799 737 L1790 738 L1787 743 L1777 745 L1770 756 L1767 756 L1764 760 L1759 761 L1760 766 L1758 768 L1753 767 L1749 769 L1748 775 L1754 781 L1755 844 L1754 851 L1752 853 L1753 858 L1751 860 L1753 869 L1774 870 L1773 860 L1779 853 L1779 849 L1782 846 L1807 846 L1809 848 L1809 854 L1823 853 L1825 849 L1825 843 L1829 837 L1829 830 L1827 827 L1834 819 L1841 794 L1847 789 L1846 780 L1848 770 L1842 773 L1837 766 L1837 763 L1840 759 L1844 759 L1848 753 L1851 755 L1850 758 L1854 758 L1854 750 L1856 747 L1855 737 L1857 735 L1862 735 L1862 729 L1858 729 L1856 727 L1857 722 L1862 718 L1866 718 L1876 704 L1880 702 L1886 702 L1886 685 L1884 681 L1878 677 L1877 670 L1874 667 L1876 664 L1878 664Z "};
  const STL = [['mex', 'Estado de México', '#5E17EB', 'end', 1075, 650, 1130, 735], ['pue', 'Puebla', '#FF751F', 'start', 1420, 985, 1300, 860], ['roo', 'Quintana Roo', '#C21E8B', 'start', 2000, 590, 1890, 700]];
  S({
    id: 'experiencia', title: 'Experiencia que conecta disciplinas y territorios', sec: 6, cls: 's-map s-exp', nofoot: true, steps: 1,
    html: () => `<img class="bgimg" style="top:83px;height:auto" src="${IMG('map-experiencia')}" alt="Mapa de experiencia">
      <div class="veil"></div>
      <svg class="stl" viewBox="0 0 2350 1221">
        <defs>${STL.map(s => `<clipPath id="cp-${s[0]}"><path d="${STP[s[0]]}"/></clipPath>`).join('')}</defs>
        ${STL.map((s, i) => `<g class="stg" style="--d:${i * .45}s">
          <image href="${IMG('map-experiencia')}" width="2350" height="1221" clip-path="url(#cp-${s[0]})"/>
          <path class="stf" d="${STP[s[0]]}" fill="${s[2]}" fill-opacity=".16"/>
          <path class="sto" d="${STP[s[0]]}" fill="none" stroke="${s[2]}" stroke-width="7" stroke-linejoin="round" style="filter:drop-shadow(0 0 14px ${s[2]})"/>
          <path d="M${s[6]} ${s[7]} L${s[4] + (s[3] === 'end' ? 12 : -12)} ${s[5] - 14}" stroke="${s[2]}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>
          <text x="${s[4]}" y="${s[5]}" text-anchor="${s[3]}" font-size="46" font-weight="800" fill="${s[2]}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${s[1]}</text></g>`).join('')}
      </svg>
      <div class="t-title a a-up" style="left:1130px;width:700px;font-size:44px;top:96px;z-index:3">Experiencia que conecta disciplinas y territorios.</div>
      <div class="sub2" style="left:1130px;top:270px;width:640px">Donde trabajaremos en MOVERSE: Estado de México, Puebla y Quintana Roo.</div>
      ${EXPH.map((h, i) => `<div class="hub" style="left:${h[0]}px;top:${h[1]}px;--hd:${i * .3}s"><i></i></div>`).join('')}
      <button class="lupa-btn tl2" onclick="lupaToggle(this.closest('.slide'),this)">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>'}<span>Lupa</span></button>
      <button class="stepbtn" onclick="mvExpStep(this)"><span class="s0">Dónde trabajaremos <b>→</b></span><span class="s1"><b>←</b> Ver experiencia previa</span></button>`,
    onstep(el, k) { el.classList.toggle('step1', k === 1); },
    enter(el) { el.classList.remove('step1'); },
    leave(el) { el.classList.remove('step1'); }
  });
  window.mvExpStep = btn => { const el = btn.closest('.slide'), on = !el.classList.contains('step1'); el.classList.toggle('step1', on); if (window.MV && MV.mode === 'pres') MV.step = on ? 1 : 0; };

  /* ---------- 31 · Compromiso (dos edificios completos a los lados del texto) ---------- */
  S({
    id: 'compromiso', title: 'Nuestro compromiso', sec: 7, cls: 's-comp',
    html: () => `${ink(30, 220, 600, 660, { seed: 7 })}
      <div class="bl abs" style="left:40px;top:240px;width:580px;height:620px" data-b="bldg-compromiso"></div>
      ${ink(1290, 220, 600, 660, { seed: 11, d: .3 })}
      <div class="bl abs" style="left:1300px;top:240px;width:580px;height:620px" data-b="bldg-compromiso-r"></div>
      <div class="tx a a-up" style="--d:1.2s"><span style="display:block;font-size:15px;font-weight:800;letter-spacing:.3em;color:var(--orange);text-transform:uppercase;margin-bottom:26px;text-align:center">Nuestro compromiso</span>Nuestro compromiso es desarrollar instrumentos técnicamente sólidos, construidos desde las necesidades de cada territorio y articulados con las capacidades institucionales existentes.<br><br>Buscamos que los resultados de MOVERSE no se queden únicamente en documentos, sino que se conviertan en herramientas de trabajo, capacidades instaladas y criterios que permitan avanzar hacia una movilidad más segura, accesible, inclusiva y sostenible.</div>`,
    init(el) { injectSVG(el.querySelector('[data-b="bldg-compromiso"]'), 'bldg-compromiso'); injectSVG(el.querySelector('[data-b="bldg-compromiso-r"]'), 'bldg-compromiso'); el.querySelector('[data-b="bldg-compromiso-r"]').style.transform = 'scaleX(-1)'; },
    enter(el) { setTimeout(() => drawLines(el, { dur: 2800, stagger: 220, color: '#ffffff' }), 600); },
    leave(el) { resetLines(el); }
  });

  /* ---------- 32 · Cierre ---------- */
  S({
    id: 'cierre', title: 'Tejemos conocimiento, conectamos experiencias', sec: 7, cls: 's-close',
    html: () => `${ink(50, 150, 850, 830, { seed: 9 })}
      <div class="bl abs" style="left:70px;top:170px;width:810px;height:790px" data-b="bldg-cierre"></div>
      <div class="bl abs ppl" style="left:150px;top:790px;width:120px;height:120px" data-b="people-a"></div>
      <div class="bl abs ppl" style="left:260px;top:820px;width:120px;height:120px" data-b="people-b"></div>
      <div class="bl abs ppl" style="left:380px;top:780px;width:140px;height:140px" data-b="people-c"></div>
      <div class="msg a a-up" style="--d:1.3s"><p>Tejemos conocimiento, conectamos experiencias y construimos nuevas formas de movernos</p><p>Encaje Territorial Urbano.</p><p style="margin-top:6px">Proyecto MOVERSE.</p></div>`,
    init(el) { el.querySelectorAll('.bl').forEach(b => injectSVG(b, b.dataset.b)); },
    enter(el) { setTimeout(() => drawLines(el, { dur: 3200, stagger: 90, color: '#ffffff' }), 600); },
    leave(el) { resetLines(el); }
  });

  /* ---------- 33 · Gracias ---------- */
  S({
    id: 'gracias', title: 'Gracias · contacto', sec: 7, cls: 's-thanks',
    html: () => `<svg class="abs" style="left:0;top:0;width:1920px;height:1080px;pointer-events:none" viewBox="0 0 1920 1080" fill="none"><path class="gt" d="M-40 940 C 300 820 520 1050 860 930 S 1500 760 1980 880" stroke="#C9CEF6" stroke-width="9" stroke-linecap="round" stroke-dasharray="1"/><path class="gt" d="M-40 940 C 300 820 520 1050 860 930 S 1500 760 1980 880" stroke="#5E17EB" stroke-width="3" stroke-linecap="round" stroke-dasharray="1"/></svg>
      <h2 class="a a-up">¡Gracias!</h2>
      <div class="q a a-up" style="--d:.3s">¿Tienes alguna pregunta? Escríbenos.</div>
      <div class="ct a a-up" style="top:560px;--d:.6s"><small>Email</small><a href="mailto:encaje.proyectos@gmail.com">encaje.proyectos@gmail.com</a></div>
      <div class="ct a a-up" style="top:670px;--d:.8s"><small>Web</small><a href="https://www.encajeterritorialurbano.mx/" target="_blank" rel="noopener">https://www.encajeterritorialurbano.mx/</a></div>
      <div class="ct a a-up" style="top:780px;--d:1s"><small>Teléfono</small><a href="tel:+525554142090">5554142090</a></div>
      <img class="lg a a-zoom" style="--d:.5s" src="${IMG('logo')}" alt="Encaje">`,
    enter(el) { el.querySelectorAll('.gt').forEach(p => animatePath(p, { dur: 3000, delay: 400 })); },
    leave(el) { el.querySelectorAll('.gt').forEach(cancelPath); }
  });
})();
