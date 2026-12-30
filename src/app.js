// Port of the original programs. Rules, texts and positions come from the originals (see README.md).
const $ = s => document.querySelector(s);
const menu = $('#menu'), ventana = $('#ventana'), area = $('#area'), escena = $('#escena'), dlg = $('#dlg'), caja = $('#caja');
const tw = (l, t, w, h) => [l / 15, t / 15, w / 15, h / 15]; // VB6 twips to pixels

// ---------- Scene: controls at the original positions (d) and at the phone positions (m) ----------
let S = null, vivo = 0, relojes = [];
const movil = () => innerWidth < innerHeight && innerWidth < 700;
function formulario({ W, H, mW, mH, fondo, img }) {
  pararRelojes(); escena.className = ''; escena.style.transform = ''; escena.replaceChildren();
  S = { W, H, mW: mW || W, mH: mH || H, els: [] };
  escena.style.background = fondo || '#fff';
  fondoImg(img); acomodar();
}
function fondoImg(n) {
  S.img = n; escena.style.backgroundImage = n ? `url(${IMG[n]})` : 'none'; escena.style.backgroundRepeat = 'no-repeat';
  area.style.background = n ? '#000' : escena.style.backgroundColor; medirFondo();
}
// The original pictures are not stretched: they start at the top left corner.
function medirFondo() { const m = movil(), negro = S.img === 'eva-fondo-negro'; escena.style.backgroundPosition = m && !negro ? 'center' : '0 0'; escena.style.backgroundSize = m ? (negro ? '1000px auto' : 'cover') : 'auto'; }
function poner(e) {
  const o = e._o, m = movil() && o.m !== undefined, p = m ? o.m : o.d;
  if (!p) { e.style.visibility = 'hidden'; return; }
  e.style.visibility = '';
  e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; e.style.width = p[2] + 'px'; e.style.height = p[3] + 'px';
  const f = m && o.fm || o.f; if (f) e.style.fontSize = f + 'px';
}
function acomodar() {
  if (!S) return;
  const m = movil(), W = m ? S.mW : S.W, H = m ? S.mH : S.H, a = area.getBoundingClientRect();
  const k = Math.min(a.width / W, a.height / H, 1.6);
  Object.assign(escena.style, { width: W + 'px', height: H + 'px', transform: `translate(${(a.width - W * k) / 2}px,${(a.height - H * k) / 2}px) scale(${k})` });
  S.els.forEach(poner); medirFondo();
}
addEventListener('resize', acomodar);
function el(tag, o, txt) {
  const e = document.createElement(tag); e._o = o;
  if (o.img) { e.src = IMG[o.img]; e.alt = o.alt || ''; }
  if (o.cls) e.className = o.cls;
  if (o.css) e.style.cssText = o.css;
  if (o.attr) for (const k in o.attr) e.setAttribute(k, o.attr[k]);
  if (txt !== undefined) e.textContent = txt;
  if (o.click) e.onclick = o.click;
  escena.append(e); S.els.push(e); poner(e); return e;
}
const ver = (e, si) => { e.style.display = si ? '' : 'none'; };
function reloj(ms, f) { const r = { on: true, ms }; r.fijar = n => { r.ms = n; clearInterval(r.id); r.id = setInterval(() => r.on && f(), n); }; r.fijar(ms); relojes.push(r); return r; }
function pararRelojes() { relojes.forEach(r => clearInterval(r.id)); relojes = []; }
const dormir = ms => new Promise(r => setTimeout(r, ms));
const alAzar = () => `rgb(${[0, 0, 0].map(() => Math.random() * 255 | 0)})`;

// ---------- Message and input boxes ----------
let cierraDlg = null;
function dialogo(titulo, texto, { botones = ['Aceptar'], entrada, opciones } = {}) {
  return new Promise(res => {
    caja.replaceChildren();
    const h = document.createElement('header'), p = document.createElement('p'), f = document.createElement('footer');
    h.textContent = titulo; p.textContent = texto; caja.append(h, p);
    const fin = v => { dlg.classList.remove('abierta'); cierraDlg = null; res(v); };
    cierraDlg = () => fin(null);
    (opciones || []).forEach((t, i) => { const b = document.createElement('button'); b.className = 'w op'; b.textContent = t; b.onclick = () => fin(String(i + 1)); caja.append(b); });
    let inp;
    if (entrada) { inp = document.createElement('input'); inp.inputMode = 'numeric'; inp.setAttribute('aria-label', titulo || texto); inp.onkeydown = e => { if (e.key === 'Enter') fin(inp.value); }; caja.append(inp); }
    botones.forEach((t, i) => { const b = document.createElement('button'); b.className = 'w'; b.textContent = t; b.onclick = () => fin(entrada ? (i ? '' : inp.value) : i === 0); f.append(b); });
    caja.append(f); dlg.classList.add('abierta'); caja.scrollTop = 0;
    (inp && !(opciones && movil()) ? inp : f.firstChild).focus();
  });
}
const msg = (t, titulo = '') => dialogo(titulo, t);
const siNo = (t, titulo = '') => dialogo(titulo, t, { botones: ['Sí', 'No'] });

// ---------- 1. Carrera (VB.NET) ----------
const VARIOS = 'font-family:Arial,sans-serif;font-weight:700;';
function carreraInicio() {
  formulario({ W: 629, H: 412, mW: 420, mH: 700, fondo: '#000' });
  const b = 'border:1px solid #888;color:';
  el('img', { img: 'barra1', d: [0, 5, 628, 57], m: [0, 0, 420, 40] });
  el('img', { img: 'caballo-inicio', d: [0, 62, 395, 296], m: [20, 45, 380, 284] });
  el('img', { img: 'barra2', d: [-10, 358, 651, 58], m: [0, 660, 420, 40] });
  const g = (d, m, t, c) => { const e = el('div', { d, m, cls: 'marco', css: b + c + ';background:#000;font-weight:700', f: 13, fm: 18 }); const i = document.createElement('i'); i.textContent = t; e.append(i); };
  g([395, 82, 200, 100], [30, 350, 360, 110], 'dinero inicial', 'yellow');
  const din = el('input', { d: [436, 122, 128, 24], m: [80, 385, 260, 46], f: 14, fm: 22, attr: { type: 'text', inputmode: 'numeric', 'aria-label': 'dinero inicial' } });
  g([395, 227, 200, 100], [30, 490, 360, 160], 'rockstart games', '#4a4aff');
  el('div', { cls: 't', d: [419, 251, 170, 20], m: [50, 520, 240, 30], f: 13, fm: 20, css: 'color:lavenderblush' }, 'numero de caballos');
  const num = el('input', { d: [417, 285, 24, 24], m: [310, 508, 56, 46], f: 14, fm: 22, attr: { type: 'text', inputmode: 'numeric', 'aria-label': 'numero de caballos' } });
  el('button', {
    cls: 'w', d: [447, 285, 68, 24], m: [50, 575, 170, 54], f: 13, fm: 20, click: () => {
      const a = din.value.trim(), n = num.value.trim();
      if (a === '' || isNaN(a) || +a < 0) return msg('digite un valor numerico positivo para apostar ');
      if (n === '' || isNaN(n) || +n > 5 || +n < 1) return msg('digite un  numero de caballos entre 1 y 5 ');
      carrera(+a, Math.round(+n));
    }
  }, 'Ejecutar');
  el('button', { cls: 'w', d: [521, 285, 52, 24], m: [235, 575, 135, 54], f: 13, fm: 20, click: async () => { if (await siNo('esta seguro que quiere salir', 'advertencia')) salir(); } }, 'salir');
}
function carrera(inicial, cuantos) {
  formulario({ W: 809, H: 661, mW: 809, mH: 1290, fondo: '#fff' });
  const yo = vivo, colores = ['Plata', 'Oro', 'Café', 'Negro', 'Amarillo'], Y = [40, 150, 250, 350, 471], OY = [20, 126, 237, 350, 459], META = 795, ANCHO = 92;
  let total = inicial, fin = false, corriendo = false;
  el('img', { img: 'pista', d: [0, 12, 817, 553] });
  el('img', { img: 'meta', d: [META, 12, 12, 543] });
  const radios = colores.map((c, i) => {
    const l = el('label', { d: [13, OY[i], 90, 20], m: [6, Y[i] - 24, 190, 34], f: 11, fm: 25, css: VARIOS + 'color:#000;z-index:2' });
    const r = document.createElement('input'); r.type = 'radio'; r.name = 'caballo'; r.checked = i === 0; l.append(r, c); return r;
  });
  const caballos = colores.map((c, i) => el('img', { img: 'caballo' + (i + 1), alt: c, d: [12, Y[i], ANCHO, 76], css: 'mix-blend-mode:multiply' }));
  caballos.forEach((c, i) => { c.onclick = () => { if (!radios[i].disabled) radios[i].checked = true; }; }); // touch: the horse itself can be tapped
  const mover = (i, x) => { caballos[i]._o.d[0] = x; poner(caballos[i]); };
  const activar = n => radios.forEach((r, i) => { r.disabled = i >= n; r.parentNode.style.opacity = i >= n ? .45 : 1; });
  activar(cuantos);
  el('img', { img: 'barra2', d: [-12, 565, 829, 101], m: [-12, 565, 829, 725] });
  const letra = 'color:#fff;font-weight:700';
  const letrero = el('div', { d: [176, 241, 424, 96], m: [60, 220, 690, 150], f: 34, fm: 52, css: 'background:#fff;color:maroon;font-family:Tahoma,sans-serif;font-weight:700;line-height:1.15;z-index:3;overflow:hidden' });
  ver(letrero, false);
  const plata = n => Number.isInteger(n) ? String(n) : String(+n.toFixed(2)).replace('.', ',');
  const boton = 'background:dimgray;color:#fff';
  const arr = el('button', { cls: 'w', css: boton, d: [59, 581, 77, 29], m: [30, 600, 365, 100], f: 13, fm: 38, click: arrancar }, 'Arrancar');
  const vol = el('button', { cls: 'w', css: boton, d: [61, 616, 75, 38], m: [414, 600, 365, 100], f: 13, fm: 34, click: () => { if (corriendo) return; caballos.forEach((_, i) => mover(i, 12)); ver(letrero, false); fin = false; } }, 'Volver a posiciones');
  el('div', { cls: 't', css: letra, d: [9, 586, 50, 14], m: [30, 1180, 170, 40], f: 10, fm: 34 }, 'regesar');
  el('button', { cls: 'w', css: boton, d: [8, 602, 45, 23], m: [200, 1160, 195, 80], f: 14, fm: 40, attr: { 'aria-label': 'regresar' }, click: async () => { if (!corriendo && await siNo('esta seguro que quiere regresar')) carreraInicio(); } }, '<<');
  el('div', { cls: 't', css: letra, d: [173, 588, 150, 18], m: [30, 745, 370, 40], f: 13, fm: 34 }, 'Nro de Caballos');
  const num = el('input', { d: [201, 618, 151, 24], m: [414, 730, 365, 74], f: 13, fm: 38, attr: { type: 'text', inputmode: 'numeric', 'aria-label': 'Nro de Caballos' } });
  num.value = cuantos;
  num.onblur = () => { const n = Math.round(+num.value); if (!corriendo && n >= 1 && n <= 5) { cuantos = n; activar(n); } else num.value = cuantos; };
  el('div', { cls: 't', css: letra, d: [387, 588, 150, 18], m: [30, 850, 370, 40], f: 13, fm: 34 }, 'Valor a Apostar');
  const apu = el('input', { d: [404, 618, 161, 24], m: [414, 835, 365, 74], f: 13, fm: 38, css: 'background:dimgray;color:#fff', attr: { type: 'text', inputmode: 'numeric', 'aria-label': 'Valor a Apostar' } });
  el('div', { cls: 't', css: letra, d: [601, 588, 100, 18], m: [30, 955, 370, 40], f: 13, fm: 34 }, 'Total');
  const tot = el('div', { d: [601, 617, 202, 24], m: [414, 940, 365, 74], f: 16, fm: 38, css: 'background:#000;color:#fff;padding:2px 8px;overflow:hidden' }, plata(total));
  async function arrancar() {
    if (corriendo) return;
    if (total === 0) { await msg('Ud ya no posee Dinero para Apostar, vuelve a Jugar y traiga mas dinero para la próxima'); return msg('  Ud empezó con $ ' + plata(inicial) + ' Ahora tiene $ 0000000     Siga así apostando todo que eso le queda bien'); }
    const a = +apu.value.replace(',', '.');
    if (!apu.value.trim() || isNaN(a) || a <= 0) return msg('Debe Apostar Algo');
    if (a > total) return msg('Su Apuesta debe ser inferior al total  de dinero que posee ');
    if (fin) return msg('Debe poner los caballos en la salida');
    corriendo = true; arr.disabled = vol.disabled = apu.disabled = num.disabled = true;
    const elegido = radios.findIndex(r => r.checked), extra = [0, 0, 50, 50, 20, 1][cuantos]; let gana = -1;
    radios.forEach(r => { r.disabled = true; });
    while (gana < 0) {
      for (let i = 0; i < cuantos && gana < 0; i++) {
        await dormir(20); if (yo !== vivo) return;
        const x = Math.round(caballos[i]._o.d[0] + Math.random() * 20); mover(i, x);
        if (x >= META - ANCHO) gana = i;
      }
      await dormir(extra); if (yo !== vivo) return;
    }
    fin = true;
    await msg('Campeon ' + colores[gana]); if (yo !== vivo) return;
    if (elegido === gana) { total += a; letrero.textContent = ' Ud Ganó, su dinero aumenta  en  ' + plata(a); }
    else { total -= a; letrero.textContent = ' Ud Perdió, su dinero disminuye en   ' + plata(a); }
    tot.textContent = plata(total); ver(letrero, true);
    corriendo = false; arr.disabled = vol.disabled = apu.disabled = num.disabled = false; activar(cuantos);
    if (elegido >= cuantos) radios[0].checked = true;
  }
}

// ---------- 2. Juego de Eva (VB6) ----------
let volvio = 0;
function eva(vuelve) {
  formulario({ W: 1272, H: 1024, mW: 780, mH: 1440, fondo: '#000', img: 'eva-fondo-azul' });
  let cuadro = 0, bien = 0, mal = 0, tim = vuelve ? 250 : 110, negro = false;
  const n = 'background:#000;color:#fff;', gotica = '"Old English Text MT","UnifrakturCook",serif';
  el('div', { cls: 't', d: tw(15000, 360, 1815, 440), m: [440, 14, 150, 44], f: 24, fm: 34, css: 'color:#fff;text-shadow:0 0 4px #000' }, 'tiempo');
  const reloj8 = el('div', { cls: 't', d: tw(17520, 360, 1455, 440), m: [610, 14, 150, 44], f: 24, fm: 34, css: 'color:#fff;text-shadow:0 0 4px #000' });
  const marcador = (y, my, t, f, nota) => {
    el('div', { cls: 't', d: tw(2520, y, 1350, 440), m: [30, my, 190, 46], f: 24, fm: 38, css: n + 'font-family:' + f }, t);
    const c = el('input', { d: tw(3960, y, 480, 400), m: [230, my, 90, 46], f: 13, fm: 30, attr: { type: 'text', readonly: '', tabindex: -1, 'aria-label': t } });
    if (nota) el('div', { cls: 't', d: tw(4560, y, 1455, 440), m: [335, my, 170, 46], f: 19, fm: 32, css: n }, nota);
    return c;
  };
  const cB = marcador(4560, 70, 'aciertos', gotica, '10 gana'), cM = marcador(5160, 126, 'fracasos', gotica, '11 pierde'), cN = marcador(5760, 182, 'Nivel', 'inherit');
  const anim = el('img', { img: 'eva0', alt: 'animacion', d: tw(2160, 6480, 4000, 3000), m: [190, 240, 400, 300], css: 'border:2px solid;border-color:#808080 #fff #fff #808080' });
  const vel = el('input', { d: tw(2160, 9480, 4005, 330), m: [190, 545, 400, 44], attr: { type: 'range', min: 40, max: 150, value: 100, 'aria-label': 'Nivel' } });
  const aviso = el('div', { cls: 't', d: tw(1560, 10680, 6400, 735), m: [20, 594, 740, 46], f: 24, fm: 36, css: 'color:#d8e4f8;background:#000;white-space:nowrap;text-align:center' });
  const avisar = t => { aviso.textContent = t; ver(aviso, t); }; avisar('');
  const pinta = i => { anim.src = IMG['eva' + i]; };
  const foto = (i, l, t, c, f) => el('img', { img: 'eva' + i, alt: 'escena ' + (i + 1), d: tw(l, t, 4095, 3015), m: [15 + c * 380, 645 + f * 264, 370, 258], css: 'cursor:pointer', click: () => {
    if (cuadro === i + 1) { pinta(i); bien++; cB.value = bien; avisar(' felicitaciones acerto'); }
    else { mal++; cM.value = mal; avisar('fallo preparese para el parcial'); if (mal === 5) fondo(true); }
    if (bien === 10) felicitaciones(); else if (mal === 11) parcial();
  } });
  foto(1, 8640, 3000, 0, 0); foto(5, 13080, 3000, 1, 0); foto(2, 8640, 6360, 0, 1);
  foto(0, 13080, 6360, 1, 1); foto(3, 8640, 9840, 0, 2); foto(4, 13080, 9840, 1, 2);
  // The two option buttons choose the background; the black one also shows the secret text box.
  const op = (x, mx, v, t) => { const r = el('input', { d: [x, 8, 17, 17], m: [mx, 16, 34, 34], css: 'margin:0', attr: { type: 'radio', name: 'fondo', 'aria-label': t } }); r.onchange = () => fondo(v); return r; };
  const oN = op(24, 24, true, 'fondo negro'), oA = op(40 + 6, 84, false, 'fondo azul');
  const secreto = el('input', { d: [435, 88, 34, 23], m: [150, 12, 60, 42], f: 13, fm: 26, attr: { type: 'text', 'aria-label': 'clave' } });
  secreto.oninput = () => { const v = secreto.value; if (v === '•') return salir(); vel.max = v === 'v' ? 500 : 150; if (v && v !== 'v') { secreto.disabled = true; ver(secreto, false); } };
  function fondo(si) { negro = si; oN.checked = si; oA.checked = !si; fondoImg(si ? 'eva-fondo-negro' : 'eva-fondo-azul'); ver(secreto, si && !secreto.disabled); }
  fondo(false); oA.checked = false;
  const t1 = reloj(150, () => { if (cuadro > 5) cuadro = 0; pinta(cuadro); cuadro++; cN.value = t1.ms; });
  vel.oninput = () => { t1.fijar(+vel.value); cN.value = vel.value; };
  reloj(500, () => { reloj8.textContent = tim; tim--; if (tim < 1) parcial(); });
  reloj(1500, () => avisar(''));
  if (vuelve) {
    el('button', { cls: 'w', d: [0, 0, 1272, 1024], m: [0, 0, 780, 1440], f: 16, fm: 30, css: `background:#fff url(${IMG['eva-copo']}) center no-repeat;z-index:5`, click: e => e.currentTarget.remove() }, 'copo');
  }
}
const MISION = 'Somos una institución de Educación Superior constituidad como establecimiento público del orden departamental, dedicada a la formación de profesionales con actitud crítica, ética y creativa en los campos de las ciencias naturales aplicadas y las ciencias socioeconómicas y empresariales, mediante programas de formación por ciclos propedéuticos, con fundamento en procesos académicos de calidad, como resultado de la auto-evaluación permanente, la construcción y aplicación del conocimiento científico y tecnológico, la formación en valores éticos, el compromiso y la responsabilidad social; con el propósito de contribuir al desarrollo integral de nuestros estudiantes y a la solución de problemas del entorno regional y nacional';
const VISION = 'Las Unidades Tecnológicas de Santander, como institución de educación superior del orden Departamental , aspiran a ser reconocidas como una organización lider en el contexto regional y nacional por la calidad y pertinencia de sus programas académicos, organizados en ciclos propedéuticos, una cultura institucional abierta y democrática, modelos pedagógicos centrados en el estudiante, la calidad de sus docentes, su responsabilidad social, su autonomía financiera y su compromiso en procesos interdisciplinarios de desarrollo tecnológico, docencia, investigación y proyección social, orientados a la solución de problemas en el ámbito de las organizaciones de la región y del país';
function parcial() {
  formulario({ W: 1272, H: 947, mW: 780, mH: 1440, fondo: '#fff' });
  const yo = vivo; let eje = 950, vencido = false, hecho = volvio > 0, nivel = '';
  const c = 'color:#000;';
  el('img', { img: 'eva-uts', alt: 'salir', d: [0, 0, 251, 200], m: [20, 20, 200, 160], css: 'cursor:pointer', click: salir });
  const hora = el('div', { cls: 't', css: c, d: [56, 200, 200, 45], m: [250, 40, 240, 50], f: 28, fm: 38 });
  const falta = el('div', { cls: 't', css: c, d: [72, 256, 105, 45], m: [250, 100, 200, 50], f: 24, fm: 38 });
  const cruz = el('img', { img: 'eva-cruz', alt: 'empezar el parcial', d: tw(3360, 3480, 12585, 7980).map((v, i) => i === 2 ? 640 : i === 3 ? 532 : v), m: [150, 200, 480, 304], css: 'cursor:pointer', click: examinar });
  const mi = el('div', { cls: 't', css: c, d: [920, 26, 90, 33], m: [20, 830, 740, 36], f: 18, fm: 30 }, 'Mision');
  el('div', { cls: 't', css: c, d: [890, 64, 372, 330], m: [20, 868, 740, 250], f: 13.5, fm: 21 }, MISION);
  const vi = el('div', { cls: 't', css: c, d: [920, 480, 90, 33], m: [20, 1132, 740, 36], f: 18, fm: 30 }, 'vision');
  el('div', { cls: 't', css: c, d: [890, 516, 372, 330], m: [20, 1170, 740, 250], f: 13.5, fm: 21 }, VISION);
  const fila = (t, y, k) => { el('div', { cls: 't', css: c + 'white-space:nowrap;overflow:hidden', d: [32, y, 330, 33], m: [20, 520 + k * 50, 480, 44], f: 24, fm: 33 }, t); return el('div', { cls: 't', css: c, d: [368, y, 137, 33], m: [520, 520 + k * 50, 240, 44], f: 24, fm: 33 }); };
  const rD = fila('Definitiva..............................', 792, 0), rB = fila('Preguntas correctas...........', 824, 1), rM = fila('Preguntas incorrectas........', 856, 2), rN = fila('Nivel......................................', 888, 3);
  const caja1 = el('input', { d: [616, 700, 90, 33], m: [150, 740, 300, 60], f: 15, fm: 30, attr: { type: 'text', autocapitalize: 'none', autocomplete: 'off', 'aria-label': 'clave' } });
  const ok = el('button', { cls: 'w', d: [712, 700, 33, 33], m: [470, 740, 80, 60], attr: { 'aria-label': 'aceptar clave' }, click: clave }, ' ');
  ver(caja1, false); ver(ok, false);
  if (hecho) { cruz.style.cursor = 'default'; ver(caja1, true); ver(ok, true); }
  function clave() { if (caja1.value === '•') salir(); else if (caja1.value.toLowerCase() === 'back' && ++volvio === 1) eva(true); }
  const t = reloj(500, () => {
    vi.style.color = alAzar(); mi.style.color = alAzar();
    hora.textContent = new Date().toLocaleTimeString('es-CO'); falta.textContent = --eje;
    if (eje < 1) { vencido = true; ver(falta, false); if (ok.style.display !== 'none') clave(); }
  }); t.on = false;
  async function examinar() {
    if (hecho) return; hecho = true; cruz.style.cursor = 'default'; t.on = true; let sum = 0;
    for (let i = 0; i < PREGUNTAS.length && !vencido; i++) {
      const [p, ops, buena] = PREGUNTAS[i];
      const r = await dialogo(` (${i + 1})parcial `, p, { entrada: true, opciones: ops, botones: ['Aceptar', 'Cancelar'] });
      if (yo !== vivo) return;
      if (r !== null && parseFloat(r) === buena) sum += i === 23 ? 2 : 1; // the original gives two points for question 24
      if (sum === 50) nivel = 'exelente'; else if (sum > 40 && sum < 50) nivel = 'alto'; else if (sum > 30 && sum <= 40) nivel = 'basico'; else if (sum > 10 && sum <= 30) nivel = 'malo'; else if (sum < 10) nivel = 'muy malo';
      rD.textContent = String(sum / 10).replace('.', ','); rB.textContent = sum; rM.textContent = 50 - sum; rN.textContent = nivel;
    }
    ver(caja1, true); ver(ok, true);
  }
}
function felicitaciones() {
  formulario({ W: 1280, H: 1024, mW: 780, mH: 1200, fondo: '#fff' });
  el('img', { img: 'eva-final', d: [16, 16, 1248, 992], m: [20, 330, 740, 560] });
  const pos = [[1920, 720], [7440, 14280], [7320, 720], [12840, 840], [960, 1440], [13440, 1560], [14640, 2280], [480, 2160]];
  const L = pos.map(([l, t], i) => el('div', { cls: 't', d: tw(l, t, 4455, 600), m: [30 + (i % 2) * 380, (i < 4 ? 40 + (i >> 1) * 90 : 940 + ((i - 4) >> 1) * 90), 350, 50], f: 32, fm: 38, css: 'white-space:nowrap' }, i ? '>>felicitaciones<<' : ' >>felicitaciones>>'));
  el('button', { cls: 'w', d: [600, 464, 89, 89], m: [325, 545, 130, 130], f: 44, fm: 64, css: 'background:#b00020;color:#fff', attr: { 'aria-label': 'salir' }, click: salir }, '\u2715');
  reloj(500, () => { escena.style.backgroundColor = area.style.background = alAzar(); L.forEach(l => { l.style.color = alAzar(); }); });
}

// ---------- 3. Original (VB.NET) ----------
function original() {
  formulario({ W: 1272, H: 990, mW: 780, mH: 1200, fondo: '#000' });
  el('img', { img: 'original', alt: 'salir', d: [53, 137, 1159, 727], m: [10, 360, 760, 477], css: 'opacity:.8;cursor:pointer', click: salir });
}

// ---------- 4. Simulador de fórmula (VB6, logic read from the compiled program) ----------
function simulador() {
  formulario({ W: 897, H: 690, mW: 640, mH: 1130, fondo: '#fff' });
  let modo = 0, v = 0, t = 0, e = 0; const N = 'color:#000;font-weight:700;white-space:nowrap;';
  const lab = (l, tp, w, txt, m) => el('div', { cls: 't', d: tw(l, tp, w, 375), m, f: 18, fm: 24, css: N }, txt);
  const marco = (d, m, txt) => { const f = el('div', { cls: 'marco', d, m, css: 'color:#000;background:#d8e4f8', f: 11, fm: 18 }); const i = document.createElement('i'); i.textContent = txt; f.append(i); };
  el('div', { d: tw(120, 120, 13215, 10095), m: null, css: 'border:1px solid #000;pointer-events:none' });
  marco(tw(1320, 680, 4455, 4575), [20, 20, 290, 330], 'Objeto/Espacio');
  marco(tw(7800, 720, 4575, 4575), [320, 20, 305, 330], 'Tiempo/Velocidad');
  marco(tw(9000, 7800, 4095, 2175), [20, 740, 600, 200], 'Opciones');
  const lienzo = (l, m) => { const c = el('canvas', { d: tw(l, 960, 4000, 4000), m, css: 'background:#000;border:2px solid;border-color:#808080 #fff #fff #808080', attr: { width: 267, height: 267 } }); c.onmouseenter = () => { c.style.borderColor = 'transparent'; }; c.onmouseleave = () => { c.style.borderColor = '#808080 #fff #fff #808080'; }; return c; };
  const p1 = lienzo(1560, [31, 45, 267, 267]), p2 = lienzo(8160, [350, 45, 267, 267]);
  lab(240, 2760, 1215, 'Objeto', [36, 316, 100, 30]); lab(2760, 5280, 1215, 'Espacio', [20, 420, 110, 32]); lab(5040, 5280, 615, 'Km', [270, 420, 40, 32]);
  lab(6600, 2400, 1215, 'Tiempo', [330, 420, 130, 32]); lab(6720, 2760, 855, 'Horas', [560, 420, 75, 32]);
  lab(9600, 5280, 1455, 'Velocidad', [330, 470, 130, 32]); lab(9840, 5640, 855, 'Km/h', [560, 470, 75, 32]);
  const caj = (l, tp, w, m, n) => el('input', { d: tw(l, tp, w, 375), m, f: 13, fm: 22, attr: { type: 'text', readonly: '', tabindex: -1, 'aria-label': n } });
  const x1 = caj(3960, 5280, 975, [130, 414, 134, 42], 'Espacio'), x2 = caj(11280, 5520, 735, [465, 464, 90, 42], 'Velocidad'), x3 = caj(6840, 3240, 615, [465, 414, 90, 42], 'Tiempo');
  const h1 = el('input', { d: tw(8160, 4960, 3975, 255), m: [345, 352, 277, 44], attr: { type: 'range', min: 0, max: 1000, value: 0, 'aria-label': 'Velocidad' } });
  const h2 = el('input', { d: tw(7900, 960, 255, 3855), m: [316, 45, 34, 267], css: 'writing-mode:vertical-lr;direction:rtl', attr: { type: 'range', min: 0, max: 1000, value: 0, 'aria-label': 'Tiempo' } });
  const moto = el('img', { img: 'moto', alt: 'objeto', d: tw(240, 6240, 1935, 1095), m: [0, 540, 129, 73], css: 'cursor:pointer', click: () => { h1.value = h2.value = 0; moto.style.transform = 'none'; } });
  const fr = (l, tp, w, txt, m) => lab(l, tp, w, txt, m);
  fr(720, 8520, 2775, 'A una velocidad de ', [40, 970, 250, 32]); const f1 = fr(3600, 8520, 735, '100', [290, 970, 80, 32]); fr(4440, 8520, 855, 'Km/h', [370, 970, 80, 32]);
  fr(720, 8880, 495, 'en', [450, 970, 40, 32]); const f2 = fr(1320, 8880, 735, '100', [490, 970, 70, 32]); fr(2040, 8880, 855, 'Horas', [560, 970, 80, 32]);
  fr(4440, 9240, 1215, 'Objeto', [40, 1010, 100, 32])._f = 1; fr(720, 9240, 3735, 'se recorre un espacio de', [40, 1050, 320, 32]);
  const f3 = S.els.find(q => q._f), km = fr(5640, 9240, 615, 'Km', [500, 1050, 50, 32]); f3._o.m = [365, 1050, 130, 32]; poner(f3); km._o.d = tw(5760, 9240, 615, 375); poner(km);
  const bot = (l, tp, w, h, m, txt, f) => el('button', { cls: 'w', d: tw(l, tp, w, h), m, f: 13, fm: 24, click: f }, txt);
  bot(9600, 8280, 1335, 615, [40, 765, 270, 76], 'Manual', () => { modo = 0; auto.on = false; t1.fijar(16); });
  bot(11280, 8280, 1335, 615, [330, 765, 270, 76], 'Random', () => { modo = 1; });
  bot(9600, 9075, 3015, 315, [40, 852, 270, 70], 'Automatico', () => { auto.on = true; });
  bot(9600, 9480, 3015, 315, [330, 852, 270, 70], 'Parametros', async () => {
    const yo = vivo, pon = (h, r) => { if (r !== null && r.trim() !== '' && !isNaN(r)) h.value = Math.min(1000, Math.max(0, Math.round(+r))); };
    const a = await dialogo('Grafica distancias', 'digite la velocidad', { entrada: true, botones: ['Aceptar', 'Cancelar'] }); if (yo !== vivo) return; pon(h1, a);
    const b = await dialogo('Grafica distancias', 'digite el tiempo', { entrada: true, botones: ['Aceptar', 'Cancelar'] }); if (yo !== vivo) return; pon(h2, b);
  });
  const linea = (c, a, b, x, y) => { const g = c.getContext('2d'); g.clearRect(0, 0, 267, 267); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(a, b); g.lineTo(x, y); g.stroke(); };
  const t1 = reloj(16, () => {
    if (modo) { h1.value = Math.round(-69 * Math.random() + 70); h2.value = Math.round(-69 * Math.random() + 70); if (t1.ms !== 500) t1.fijar(500); }
    moto.style.transform = `translateX(${e * 4 / 15 - (movil() ? 0 : 16)}px)`;
    v = +h1.value; t = +h2.value; e = v * t;
    linea(p1, 0, 130.5, e * 1.2 / 15, 130.5); linea(p2, 0, 260, v * 100 / 15, 260 - t * 100 / 15);
    x1.value = f3.textContent = e; x2.value = f1.textContent = v; x3.value = f2.textContent = t;
  });
  const auto = reloj(100, () => { h1.value = +h1.value + 1; h2.value = +h2.value + 1; if (+h1.value > 60 && +h2.value > 60) { h1.value = h2.value = 0; } });
  auto.on = false;
}

// ======== Herramientas reconstruidas y demostraciones ========
function panel() {
  pararRelojes(); S = null; escena.className = 'panel'; escena.style.cssText = ''; escena.replaceChildren();
  const c = document.createElement('div'); c.className = 'doc'; escena.append(c); return c;
}
function demoAviso(c) { const d = document.createElement('div'); d.className = 'demo'; d.textContent = 'Demostración: muestra lo que hacía el programa original, sin modificar tu equipo.'; c.prepend(d); }
function bloqueCmd(txt) { const p = document.createElement('pre'); p.className = 'cmd'; p.textContent = txt; return p; }

// ---------- 5. Cifrador (de OkgoSelectorCuentas) ----------
const rev = s => s.split('').reverse().join('');
function cifrarTexto(str, key) {
  if (!key) return str; let out = '', kp = 0; str = rev(str);
  for (let x = 0; x < str.length; x++) {
    const n = str.charCodeAt(x) + key.charCodeAt(kp);
    out += String.fromCharCode(((n & 240) >> 4) | 48) + String.fromCharCode((n & 15) | 48);
    kp = (kp + 1) % key.length;
  }
  return out;
}
function descifrarTexto(str, key) {
  if (!key) return str; str = rev(str); let out = '', kp = 0;
  for (let x = str.length; x >= 2; x -= 2) {
    const d1 = str.charCodeAt(x - 1) & 15, d2 = str.charCodeAt(x - 2) & 15;
    let d = ((d1 * 16) | d2) - key.charCodeAt(kp); if (d < 0) d = -d;
    out += String.fromCharCode(d); kp = (kp + 1) % key.length;
  }
  return rev(out);
}
function cifrador() {
  const c = panel();
  c.innerHTML = `<h2>Cifrador</h2>
    <p>La herramienta de cifrado de <b>Okgo Selector Cuentas</b>, con su algoritmo original. Escribe una clave y un texto.</p>
    <label>Clave<input id="cf-k" type="text" autocomplete="off"></label>
    <label>Texto<textarea id="cf-t" rows="3"></textarea></label>
    <div class="fila"><button class="w" id="cf-c">Cifrar</button><button class="w" id="cf-d">Descifrar</button><button class="w" id="cf-x">Limpiar</button></div>
    <label>Resultado<textarea id="cf-r" rows="3" readonly></textarea></label>
    <p class="nota">El original guardaba cuentas de correo cifradas y las escribía con el teclado en la página de inicio de sesión. Aquí va solo el cifrado, sin ninguna cuenta.</p>`;
  const k = c.querySelector('#cf-k'), t = c.querySelector('#cf-t'), r = c.querySelector('#cf-r');
  c.querySelector('#cf-c').onclick = () => { r.value = cifrarTexto(t.value, k.value); };
  c.querySelector('#cf-d').onclick = () => { r.value = descifrarTexto(t.value, k.value); };
  c.querySelector('#cf-x').onclick = () => { t.value = r.value = ''; };
}

// ---------- 6. Inventario PC (de InventarioPC.vbs, WMI) ----------
function inventario() {
  const c = panel();
  const n = navigator, s = screen, uad = n.userAgentData;
  const row = (a, b) => `<tr><th>${a}</th><td>${b || '\u2014'}</td></tr>`;
  const so = (uad && uad.platform) || n.platform || '';
  const con = n.connection && n.connection.effectiveType;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  c.innerHTML = `<h2>Inventario del equipo</h2>
    <table class="inv"><tbody>
    ${row('NAVEGADOR', (uad && uad.brands && uad.brands.map(b => b.brand).join(', ')) || '')}
    ${row('SISTEMA OPERATIVO', so)}
    ${row('AGENTE', n.userAgent)}
    ${row('IDIOMA', n.language)}
    ${row('PANTALLA', s.width + ' x ' + s.height + ' x ' + s.colorDepth + ' bits')}
    ${row('NUCLEOS CPU', n.hardwareConcurrency)}
    ${row('MEMORIA RAM', n.deviceMemory ? '\u2248 ' + n.deviceMemory + ' Gb' : '')}
    ${row('RED', con || '')}
    ${row('ZONA HORARIA', tz)}
    ${row('EN LINEA', n.onLine ? 'Si' : 'No')}
    </tbody></table>
    <p class="nota">El original leía <b>todo</b> el hardware (placa, procesador, disco, serial, MAC, IP\u2026) con WMI de Windows y lo guardaba en un <code>.xls</code>. Un navegador, por seguridad, solo puede ver lo de arriba.</p>`;
}

// ---------- 7. Cambiar iconos (de CambiarIcono.vbs) ----------
function cambiarIconos() {
  const c = panel();
  c.innerHTML = `<h2>Cambiar icono de la unidad</h2>
    <p>Elige un icono. El original lo ponía como icono y etiqueta de una memoria USB creando un <code>autorun.inf</code> oculto.</p>
    <div id="ci-iconos" class="iconos-fila"></div>
    <label>Etiqueta<input id="ci-lbl" type="text" value="AnderToshiba"></label>
    <p>Esto es lo que el script escribía en la raíz de la unidad:</p>
    <div id="ci-out"></div>`;
  const fila = c.querySelector('#ci-iconos'), out = c.querySelector('#ci-out'), lbl = c.querySelector('#ci-lbl');
  let sel = 1;
  const pinta = () => { out.replaceChildren(bloqueCmd(`[AutoRun]\nicon=Iconos\\icono${sel}.ico\nlabel=${lbl.value}`)); };
  for (let i = 1; i <= 6; i++) {
    const b = document.createElement('button'); b.className = 'ic'; b.innerHTML = `<img src="${IMG['icono' + i]}" alt="icono ${i}">`;
    b.onclick = () => { sel = i; [...fila.children].forEach(x => x.classList.remove('sel')); b.classList.add('sel'); pinta(); };
    if (i === 1) b.classList.add('sel'); fila.append(b);
  }
  lbl.oninput = pinta; pinta();
  demoAviso(c);
}

// ---------- 8. Ocultar unidades (VB.NET, registro NoDrives) ----------
function ocultarUnidades() {
  const c = panel();
  const letras = 'CDEFGHIJKLMN'.split('');
  c.innerHTML = `<h2>Ocultar unidades</h2>
    <p>Marca las unidades que se ocultarían en "Equipo". El original lo hacía con la clave <code>NoDrives</code> del registro y reiniciaba el explorador.</p>
    <div id="ou-u" class="casillas"></div>
    <div class="fila"><button class="w" id="ou-t">Todas</button><button class="w" id="ou-n">Ninguna</button></div>
    <div id="ou-out"></div>`;
  const u = c.querySelector('#ou-u'), out = c.querySelector('#ou-out');
  const chks = letras.map((L, i) => {
    const lab = document.createElement('label'); const ch = document.createElement('input'); ch.type = 'checkbox'; ch.dataset.v = 4 << i;
    lab.append(ch, document.createTextNode(' ' + L + ':')); ch.onchange = pinta; u.append(lab); return ch;
  });
  function pinta() {
    const v = chks.filter(x => x.checked).reduce((a, x) => a + (+x.dataset.v), 0);
    out.replaceChildren(bloqueCmd(`REG ADD "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer" /v NoDrives /t REG_DWORD /d ${v} /F`));
  }
  c.querySelector('#ou-t').onclick = () => { chks.forEach(x => x.checked = true); pinta(); };
  c.querySelector('#ou-n').onclick = () => { chks.forEach(x => x.checked = false); pinta(); };
  pinta(); demoAviso(c);
}

// ---------- 9. NoExe ----------
function noExe() {
  const c = panel();
  c.innerHTML = `<h2>Bloquear programas (NoExe)</h2>
    <p>Impedía que un programa se abriera, usando "Image File Execution Options" del registro.</p>
    <label>Nombre del programa<input id="ne-a" type="text" placeholder="ejemplo: notepad"></label>
    <div class="fila"><button class="w" id="ne-b">Bloquear</button><button class="w" id="ne-d">Desbloquear</button></div>
    <div id="ne-out"></div>`;
  const a = c.querySelector('#ne-a'), out = c.querySelector('#ne-out');
  const nom = () => (a.value.trim() || 'programa').replace(/\.exe$/i, '');
  c.querySelector('#ne-b').onclick = () => out.replaceChildren(bloqueCmd(`reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\${nom()}.exe" /v Debugger /t REG_SZ /d "%windir%\\System32\\RUNDLL32.EXE" /f`));
  c.querySelector('#ne-d').onclick = () => out.replaceChildren(bloqueCmd(`reg delete "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\${nom()}.exe" /v Debugger /f`));
  demoAviso(c);
}

// ---------- 10. Switch ----------
function switchProg() {
  const c = panel();
  const op = [['C++', 'start msdev.exe'], ['Oracle', 'start http://127.0.0.1:8080/apex/'], ['Wamp', 'start C:\\wamp\\wampmanager.exe'], ['Visual Studio', 'start devenv'], ['Dreamweaver', 'start dreamweaver.exe'], ['Packet Tracer', 'start PacketTracer5.exe'], ['Postgres', 'start pgAdmin3.exe'], ['PowerDesigner', 'start pdshell15.exe'], ['Reiniciar PC', 'shutdown -r -t 00'], ['Apagar PC', 'shutdown -s -t 12']];
  c.innerHTML = `<h2>Switch</h2><p>Un menú para abrir rápido los programas de la universidad. Cada opción lanzaba:</p><div id="sw"></div><div id="sw-out"></div>`;
  const box = c.querySelector('#sw'), out = c.querySelector('#sw-out');
  op.forEach(([n, cmd], i) => { const b = document.createElement('button'); b.className = 'w opt'; b.textContent = (i + 1) + '. ' + n; b.onclick = () => out.replaceChildren(bloqueCmd(cmd)); box.append(b); });
  demoAviso(c);
}

// ---------- 11. Run ----------
function runProg() {
  const c = panel();
  c.innerHTML = `<h2>Run</h2>
    <p>Una pequeña consola que ejecutaba comandos de Windows, abría páginas web y guardaba todo en un <code>Historial.htm</code>. Tenía palabras especiales: <b>Fin</b> cerraba, <b>Apagar</b> y <b>Reiniciar</b> el equipo.</p>
    <label>Comando<input id="rn-a" type="text" placeholder="ejemplo: ipconfig"></label>
    <button class="w" id="rn-b">Ejecutar</button>
    <div id="rn-out"></div>`;
  const a = c.querySelector('#rn-a'), out = c.querySelector('#rn-out');
  const go = () => { const v = a.value.trim(); out.replaceChildren(bloqueCmd(v ? `cmd /c ${v}` : 'cmd /c')); };
  c.querySelector('#rn-b').onclick = go; a.onkeydown = e => { if (e.key === 'Enter') go(); };
  demoAviso(c);
}

// ---------- 12. Watcher ----------
function watcher() {
  const c = panel();
  c.innerHTML = `<h2>Watcher / Spy</h2>
    <pre class="consola">  este programa visualiza virus y
  el autorun que tiene info del virus
                                     2009
  presione cualquier tecla si desea ejecutar watcher</pre>
    <p>Un limpiador de memorias USB de 2009. Quitaba los atributos oculto/sistema de los archivos (<code>attrib -h -s -r *.exe *.bat \u2026</code>) para que se vieran los virus escondidos, y podía crearle a la unidad un icono con un <code>autorun.inf</code>.</p>`;
  demoAviso(c);
}

// ---------- 13. Live Messenger ----------
function messenger() {
  formulario({ W: 407, H: 619, mW: 407, mH: 619, fondo: '#fff', img: 'msn' });
  el('input', { d: [93, 208, 226, 24], m: [93, 208, 226, 24], f: 13, attr: { type: 'text', placeholder: 'correo', 'aria-label': 'correo' } });
  el('input', { d: [93, 258, 226, 20], m: [93, 258, 226, 20], f: 13, attr: { type: 'password', 'aria-label': 'contrase\u00f1a' } });
  el('button', { cls: 'w', d: [165, 458, 84, 26], m: [165, 458, 84, 26], f: 12, click: () => {
    msg('Esto era una broma de la \u00e9poca: fing\u00eda ser Windows Live Messenger, guardaba lo que se escrib\u00eda en C:\\stole.inf y luego mostraba un error falso. Esta versi\u00f3n no guarda ni env\u00eda nada.', 'Windows live Messenger');
  } }, 'Iniciar sesion');
}

// ---------- Menu ----------
const PROGRAMAS = {
  carrera: ['Carrera', 'hipodromo', 'caballo3', carreraInicio, 'Digita tu dinero inicial y cuántos caballos corren (1 a 5). Marca tu caballo, escribe el valor a apostar y toca Arrancar. Antes de otra carrera, toca Volver a posiciones.'],
  eva: ['Juego de Eva', 'imagenes', 'eva5', () => { volvio = 0; eva(false); }, 'el objetivo de juego es adivinar la escena que pasa en la animacion dandole clikc a la imagen correspondiente\n\nLa barra cambia la velocidad. Con 10 aciertos ganas; con 11 fracasos, o sin tiempo, pasas al parcial: toca las flechas rojas para empezarlo. Al terminarlo, escribe back en la casilla para volver al juego una vez.'],
  original: ['Original', 'ini', 'original', original, 'Toca la imagen para cerrar.'],
  simulador: ['Simulador de fórmula', 'Grafica distancias', 'moto', simulador, 'Mueve las barras de velocidad y tiempo, o usa los botones: Random, Manual, Automatico y Parametros. Toca la moto para volver a cero.'],
  cifrador: ['Cifrador', 'Okgo Selector Cuentas', 'e:🔒', cifrador, 'Escribe una clave y un texto, y pulsa Cifrar o Descifrar. Es el algoritmo original, sin ninguna cuenta.'],
  inventario: ['Inventario del equipo', 'Inventario', 'e:💻', inventario, 'Muestra los datos del equipo que el navegador puede ver. El original leía todo el hardware por WMI.'],
  iconos: ['Cambiar iconos', 'Cambiar icono', 'icono1', cambiarIconos, 'Elige un icono y una etiqueta; verás el autorun.inf que el original escribía en una memoria USB.'],
  ocultar: ['Ocultar unidades', 'Ocultar unidades', 'e:💾', ocultarUnidades, 'Marca unidades para ver el valor NoDrives y el comando de registro que las ocultaba. No cambia nada.'],
  noexe: ['Bloquear programas', 'NoExe', 'e:🚫', noExe, 'Escribe el nombre de un programa y mira el comando de registro que lo bloqueaba o desbloqueaba. No cambia nada.'],
  switch: ['Switch', 'Switch', 'e:🎚️', switchProg, 'Un menú para abrir programas; muestra el comando que lanzaba cada uno. No ejecuta nada.'],
  run: ['Run', 'Run', 'e:⌨️', runProg, 'Una consola que ejecutaba comandos y guardaba un historial. Aquí solo muestra el comando que correría.'],
  watcher: ['Watcher', 'Watcher', 'e:🦠', watcher, 'Un limpiador de memorias USB de 2009. Aquí se explica qué hacía, sin tocar tu equipo.'],
  messenger: ['Live Messenger', 'Windows live Messenger', 'msn', messenger, 'Una broma que imitaba el Messenger. Esta versión no guarda ni envía nada de lo que escribas.']
};
let actual = null;
function abrir(k) { vivo++; if (cierraDlg) cierraDlg(); actual = k; menu.hidden = true; menu.style.display = 'none'; ventana.classList.add('abierta'); $('#barra span').textContent = PROGRAMAS[k][0]; PROGRAMAS[k][3](); }
function cerrar() { vivo++; if (cierraDlg) cierraDlg(); actual = null; pararRelojes(); S = null; escena.className = ''; escena.replaceChildren(); ventana.classList.remove('abierta'); menu.hidden = false; menu.style.display = ''; }
function salir() { if (location.hash) location.hash = ''; else cerrar(); }
function ruta() { const k = location.hash.slice(1); if (PROGRAMAS[k]) abrir(k); else if (actual) cerrar(); }
addEventListener('hashchange', ruta);
$('#cerrar').onclick = salir;
$('#ayuda').onclick = () => { if (actual && !cierraDlg) msg(PROGRAMAS[actual][4], PROGRAMAS[actual][0]); };
for (const k in PROGRAMAS) { const b = document.createElement('button'), sp = document.createElement('span'); const ic = PROGRAMAS[k][2]; if (ic.startsWith('e:')) { sp.className = 'emoji'; sp.textContent = ic.slice(2); } else { sp.style.backgroundImage = `url(${IMG[ic]})`; if (k === 'eva' || k === 'original' || k === 'messenger') sp.style.backgroundSize = 'cover'; } b.append(sp, PROGRAMAS[k][0]); b.onclick = () => { location.hash = k; }; $('#iconos').append(b); }
ruta();
