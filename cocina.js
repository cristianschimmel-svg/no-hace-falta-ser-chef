// No hace falta ser chef — comportamiento de la página.
// Los datos de las recetas vienen de recetas.js (window.CAPITULOS).
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CAPS = window.CAPITULOS || [];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CORA = '<svg aria-hidden="true"><use href="#i-cora"/></svg>';

  /* ---------- Hornalla: la perilla cambia el fuego ---------- */
  const escena = $('.inicio__escena');
  const perilla = $('#perilla');
  const fuegos = ['Fuego mínimo', 'Fuego medio', 'Fuego fuerte'];
  let fuego = 1;
  perilla.addEventListener('click', () => {
    fuego = (fuego + 1) % 3;
    escena.dataset.fuego = fuego;
    $('#perilla-estado').textContent = fuegos[fuego];
    perilla.setAttribute('aria-label', 'Cambiar el fuego. Ahora: ' + fuegos[fuego].toLowerCase());
  });
  if (quieto) { try { $('.olla').pauseAnimations(); } catch (e) { /* sin SMIL */ } }

  /* ---------- Ingredientes que acompañan al cursor ---------- */
  const inicio = $('.inicio');
  if (!quieto) {
    let pendiente = false;
    inicio.addEventListener('pointermove', (e) => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        const r = inicio.getBoundingClientRect();
        inicio.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
        inicio.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
        pendiente = false;
      });
    });
  }

  /* ---------- Cinta con nombres de recetas ---------- */
  const nombres = CAPS.flatMap((c) => [c.recipes[0].t, c.recipes[5].t]);
  const tira = nombres.map((n) => `<span>${n}${CORA}</span>`).join('');
  $('#cinta').innerHTML = tira + tira;

  /* ---------- Manifiesto: palabra por palabra ---------- */
  const mani = $('#manifiesto');
  mani.innerHTML = mani.textContent.trim().split(/\s+/).map((p, i) => `<span class="p" style="--i:${i}">${p}</span>`).join(' ');

  /* ---------- Lista previa ---------- */
  const previa = $('#previa');
  const cuentaPrevia = $('#previa-cuenta');
  const pasosPrevios = $$('button', previa);
  previa.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const hechos = pasosPrevios.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
    previa.classList.remove('lista');
    if (hechos === pasosPrevios.length) {
      cuentaPrevia.textContent = '¡Todo listo para cocinar!';
      void previa.offsetWidth;
      previa.classList.add('lista');
    } else {
      cuentaPrevia.textContent = hechos ? `${hechos} de ${pasosPrevios.length} listos.` : 'Tocá cada paso cuando lo tengas listo.';
    }
  });

  /* ---------- Equivalencias y jarra ---------- */
  const jarra = $('.medidas__jarra');
  const gota = $('#gota');
  const medidas = $$('#equivalencias button');
  const menos = $('#menos'), mas = $('#mas');
  let medida = medidas.find((b) => b.getAttribute('aria-pressed') === 'true') || medidas[0];
  let cantidad = 3;
  function pintarMedida(animar) {
    const ml = +medida.dataset.ml;
    const tope = Math.max(1, Math.floor(1000 / ml));
    cantidad = Math.min(Math.max(cantidad, 1), tope);
    const total = ml * cantidad;
    const nivel = total / 1000;
    jarra.style.setProperty('--nivel', nivel.toFixed(3));
    $('#cantidad').textContent = cantidad;
    $('#cuenta-nombre').textContent = (cantidad === 1 ? medida.dataset.nombre : medida.dataset.plural) + (cantidad === 1 ? ' es' : ' son');
    const salida = $('#cuenta-total');
    salida.textContent = total + ' ml';
    menos.disabled = cantidad <= 1;
    mas.disabled = cantidad >= tope;
    if (animar && !quieto) {
      salida.classList.remove('salta'); gota.classList.remove('cae');
      void salida.offsetWidth;
      gota.style.setProperty('--cae', Math.round((1 - nivel) * 226 + 46) + 'px');
      salida.classList.add('salta'); gota.classList.add('cae');
    }
  }
  $('#equivalencias').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    medidas.forEach((x) => x.setAttribute('aria-pressed', x === b));
    medida = b; cantidad = 1;
    pintarMedida(true);
  });
  menos.addEventListener('click', () => { cantidad--; pintarMedida(true); });
  mas.addEventListener('click', () => { cantidad++; pintarMedida(true); });
  pintarMedida(false);

  /* ---------- Utensilios colgados del riel ---------- */
  const C = '#3B2419', MADERA = '#C98B5A', METAL = '#CDD0C6';
  const gancho = `<path d="M32 0v9" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`;
  const alambres = (y) => `<path d="M12 ${y}L32 8l20 ${y - 8}" fill="none" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>`;
  const UTENSILIOS = [
    ['Un buen cuchillo de cocina', `${gancho}<rect x="26" y="8" width="12" height="32" rx="5" fill="${C}"/><path d="M26 40h12v26c0 10-3 18-8 24-3-12-4-24-4-36z" fill="${METAL}" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>`],
    ['Una tabla para cortar', `${gancho}<rect x="12" y="10" width="40" height="78" rx="9" fill="${MADERA}" stroke="${C}" stroke-width="2.5"/><circle cx="32" cy="21" r="4" fill="#FBF0D9" stroke="${C}" stroke-width="2"/><path d="M22 36v40M32 44v34M42 34v36" stroke="${C}" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>`],
    ['Una olla mediana', `${alambres(42)}<rect x="13" y="44" width="38" height="32" rx="6" fill="#C8401F" stroke="${C}" stroke-width="2.5"/><rect x="9" y="40" width="46" height="7" rx="3.5" fill="${C}"/>`],
    ['Una olla grande', `${alambres(36)}<rect x="7" y="38" width="50" height="46" rx="8" fill="#23402F" stroke="${C}" stroke-width="2.5"/><rect x="3" y="34" width="58" height="8" rx="4" fill="${C}"/><path d="M32 70c-7-6-9-9-9-12 0-6 7-6 9-2 2-4 9-4 9 2 0 3-2 6-9 12z" fill="#E8A72C"/>`],
    ['Una sartén antiadherente', `${gancho}<rect x="28" y="8" width="8" height="36" rx="4" fill="${C}"/><circle cx="32" cy="66" r="25" fill="${C}"/><circle cx="32" cy="66" r="18" fill="#5C4337"/>`],
    ['Una fuente para horno', `${alambres(48)}<rect x="6" y="48" width="52" height="30" rx="9" fill="#F1E0BD" stroke="${C}" stroke-width="2.5"/><rect x="13" y="55" width="38" height="16" rx="5" fill="#E8A72C"/>`],
    ['Un colador', `${gancho}<rect x="29" y="8" width="6" height="36" rx="3" fill="${C}"/><path d="M9 44h46a23 23 0 0 1-46 0z" fill="${METAL}" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/><g fill="${C}"><circle cx="22" cy="51" r="2"/><circle cx="32" cy="51" r="2"/><circle cx="42" cy="51" r="2"/><circle cx="27" cy="59" r="2"/><circle cx="37" cy="59" r="2"/></g>`],
    ['Un rallador', `${gancho}<path d="M22 24Q32 4 42 24" fill="none" stroke="${C}" stroke-width="4"/><path d="M19 23h26l6 64H13z" fill="${METAL}" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/><g fill="${C}"><ellipse cx="26" cy="36" rx="3" ry="1.8"/><ellipse cx="38" cy="36" rx="3" ry="1.8"/><ellipse cx="32" cy="46" rx="3" ry="1.8"/><ellipse cx="24" cy="56" rx="3" ry="1.8"/><ellipse cx="40" cy="56" rx="3" ry="1.8"/><ellipse cx="32" cy="66" rx="3" ry="1.8"/><ellipse cx="23" cy="76" rx="3" ry="1.8"/><ellipse cx="41" cy="76" rx="3" ry="1.8"/></g>`],
    ['Espátula', `${gancho}<rect x="28.5" y="8" width="7" height="46" rx="3.5" fill="${MADERA}" stroke="${C}" stroke-width="2"/><rect x="19" y="52" width="26" height="36" rx="6" fill="${C}"/><path d="M27 60v20M32 60v20M37 60v20" stroke="#FBF0D9" stroke-width="2.5" stroke-linecap="round"/>`],
    ['Cuchara de madera', `${gancho}<rect x="29" y="8" width="6" height="50" rx="3" fill="${MADERA}" stroke="${C}" stroke-width="2"/><ellipse cx="32" cy="71" rx="13" ry="18" fill="${MADERA}" stroke="${C}" stroke-width="2"/><ellipse cx="32" cy="72" rx="7" ry="11" fill="#E2AE7C"/>`],
    ['Batidor de mano', `${gancho}<rect x="28" y="8" width="8" height="30" rx="4" fill="${C}"/><g fill="none" stroke="${C}" stroke-width="2.3"><path d="M32 38C13 52 13 78 32 91 51 78 51 52 32 38z"/><path d="M32 38c-8 16-8 38 0 53 8-15 8-37 0-53z"/></g>`],
    ['Tazas medidoras', `${alambres(40)}<path d="M11 42h38l-4 38a6 6 0 0 1-6 5H21a6 6 0 0 1-6-5z" fill="#F9E6B4" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/><path d="M48 50c13 0 12 20-2 20" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/><path d="M17 54h9M18 64h9M19 74h9" stroke="${C}" stroke-width="2" stroke-linecap="round"/>`],
    ['Cucharas medidoras', `<path d="M32 0v6" stroke="${C}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="13" r="6" fill="none" stroke="${C}" stroke-width="2.5"/><path d="M29 18L15 64M32 19v42M35 18l13 38" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/><circle cx="13" cy="73" r="10" fill="#C8401F" stroke="${C}" stroke-width="2"/><circle cx="32" cy="72" r="12" fill="#E8A72C" stroke="${C}" stroke-width="2"/><circle cx="50" cy="63" r="8" fill="#4F8043" stroke="${C}" stroke-width="2"/>`],
    ['Balanza de cocina', `${alambres(46)}<rect x="6" y="44" width="52" height="7" rx="3.5" fill="${C}"/><rect x="28" y="50" width="8" height="8" fill="${C}"/><rect x="10" y="56" width="44" height="30" rx="8" fill="#C8401F" stroke="${C}" stroke-width="2.5"/><circle cx="32" cy="71" r="10" fill="#FFF9EC" stroke="${C}" stroke-width="2"/><path d="M32 71l5-6" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>`, 'opcional'],
  ];
  $('#riel').innerHTML = UTENSILIOS.map(([nombre, dibujo, nota], i) =>
    `<li class="sube"><svg viewBox="0 0 64 96" style="--i:${i}" aria-hidden="true">${dibujo}</svg><span>${nombre}${nota ? `<small>(${nota})</small>` : ''}</span></li>`).join('');

  /* ---------- Recetario ---------- */
  const indice = $('#indice');
  const mesa = $('#mesa');
  let capActual = 0;
  indice.innerHTML = CAPS.map((c, i) =>
    `<button type="button" role="tab" id="cap-${i}" aria-selected="${i === 0}" aria-controls="mesa" data-cap="${i}"><i>${c.n}</i><span>${c.name}</span></button>`).join('');

  function servirCapitulo(i, animar) {
    capActual = i;
    const c = CAPS[i];
    $$('button', indice).forEach((b, k) => b.setAttribute('aria-selected', k === i));
    mesa.setAttribute('aria-labelledby', 'cap-' + i);
    mesa.innerHTML = `
      <div class="mesa__cabeza">
        <div class="mesa__texto">
          <p class="mesa__cap">Capítulo ${c.n}</p>
          <h3>${c.name}</h3>
          <p class="mesa__cuenta">${c.recipes.length} recetas, cada una con su consejo de Abi.</p>
        </div>
        <div class="plato"><span class="plato__num" aria-hidden="true">${c.n}</span><img src="${c.img}" alt="Ilustración del capítulo ${c.name}" width="760" height="420"></div>
      </div>
      <ul class="mesa__lista">${c.recipes.map((r, k) =>
        `<li style="--i:${k}"><button type="button" data-receta="${k}"><b>${r.t}</b><span>${r.s}</span><i aria-hidden="true">→</i></button></li>`).join('')}</ul>`;
    mesa.classList.remove('cambia');
    if (animar && !quieto) { void mesa.offsetWidth; mesa.classList.add('cambia'); }
  }
  indice.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) servirCapitulo(+b.dataset.cap, true);
  });
  indice.addEventListener('keydown', (e) => {
    const paso = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const i = (capActual + paso + CAPS.length) % CAPS.length;
    servirCapitulo(i, true);
    const b = $$('button', indice)[i];
    b.focus();
    b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  mesa.addEventListener('click', (e) => {
    const b = e.target.closest('[data-receta]');
    if (b) abrirFicha(capActual, +b.dataset.receta);
  });
  if (CAPS.length) servirCapitulo(0, false);

  /* ---------- Ficha de receta ---------- */
  const ficha = $('#ficha');
  const cuerpo = $('#ficha-cuerpo');
  let fichaCap = 0, fichaRec = 0;
  function abrirFicha(ci, ri) {
    fichaCap = ci; fichaRec = ri;
    const c = CAPS[ci], r = c.recipes[ri];
    const aCris = /^Cris\b/.test(r.p[0]);
    cuerpo.innerHTML = `
      <p class="ficha__cap">Capítulo ${c.n} · ${c.name}</p>
      <h2 id="ficha-titulo">${r.t}</h2>
      <p class="ficha__bajada">${r.s}</p>
      <div class="ficha__reja">
        <aside class="ficha__ingredientes">
          <h3>Ingredientes</h3>
          <ul>${r.i.map((x) => `<li><button type="button" aria-pressed="false">${x}</button></li>`).join('')}</ul>
          <p class="ficha__ayuda">Tocá cada ingrediente cuando lo tengas en la mesada.</p>
        </aside>
        <div>
          <h3>Preparación</h3>
          ${aCris ? '<p class="ficha__cris">Abi le escribe a su mamá, Cris. Por eso cada receta empieza con su nombre.</p>' : ''}
          <ol class="ficha__pasos">${r.p.map((x, k) => `<li style="--i:${k}"><span>${x}</span></li>`).join('')}</ol>
        </div>
      </div>
      <p class="ficha__consejo"><b>Consejo de Abi</b>${r.c}</p>`;
    if (!ficha.open) {
      if (typeof ficha.showModal === 'function') ficha.showModal(); else ficha.setAttribute('open', '');
    }
    ficha.scrollTop = 0;
  }
  function pasarFicha(paso) {
    let plano = fichaCap * 6 + fichaRec + paso;
    const total = CAPS.length * 6;
    plano = (plano + total) % total;
    abrirFicha(Math.floor(plano / 6), plano % 6);
  }
  function cerrarFicha() { if (typeof ficha.close === 'function') ficha.close(); else ficha.removeAttribute('open'); }
  cuerpo.addEventListener('click', (e) => {
    const b = e.target.closest('.ficha__ingredientes button');
    if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  });
  $('#ficha-cerrar').addEventListener('click', cerrarFicha);
  $('#ficha-antes').addEventListener('click', () => pasarFicha(-1));
  $('#ficha-despues').addEventListener('click', () => pasarFicha(1));
  ficha.addEventListener('click', (e) => { if (e.target === ficha) cerrarFicha(); });
  ficha.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') pasarFicha(1);
    if (e.key === 'ArrowLeft') pasarFicha(-1);
  });
  ficha.addEventListener('close', () => {
    if (fichaCap !== capActual) servirCapitulo(fichaCap, false);
  });

  /* ---------- Receta al azar ---------- */
  $$('[data-azar]').forEach((b) => b.addEventListener('click', () => {
    if (!CAPS.length) return;
    const ci = Math.floor(Math.random() * CAPS.length);
    abrirFicha(ci, Math.floor(Math.random() * 6));
  }));

  /* ---------- Errores: se tachan al llegar ---------- */
  const tachados = $$('#tachados li');
  if ('IntersectionObserver' in window) {
    const ojo = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        const li = en.target;
        li.firstElementChild.style.transitionDelay = (tachados.indexOf(li) % 3) * 0.18 + 's';
        li.classList.add('visto');
        ojo.unobserve(li);
      });
    }, { rootMargin: '0px 0px -22% 0px', threshold: 0.6 });
    tachados.forEach((li) => ojo.observe(li));
  }

  /* ---------- El libro se inclina con el cursor ---------- */
  const libro = $('#libro');
  const ahora = $('#ahora');
  if (!quieto) {
    ahora.addEventListener('pointermove', (e) => {
      const r = libro.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      libro.style.setProperty('--ry', (dx * 34).toFixed(1) + 'deg');
      libro.style.setProperty('--rx', (-dy * 22).toFixed(1) + 'deg');
    });
    ahora.addEventListener('pointerleave', () => {
      libro.style.setProperty('--ry', '0deg');
      libro.style.setProperty('--rx', '0deg');
    });
  }
})();
