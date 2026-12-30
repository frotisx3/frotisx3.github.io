(() => {
  const $ = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => [...d.querySelectorAll(s)];

  // Contacto: solo se muestra lo que se llenó en datos.js.
  const lista = $('#contacto-lista');
  const enlaces = [
    ['correo', v => ['Escribir a ' + v, 'mailto:' + v]],
    ['telefono', v => ['Llamar al ' + v, 'tel:' + v.replace(/[^\d+]/g, '')]],
    ['linkedin', v => ['Ver mi LinkedIn', v]],
    ['github', v => ['Ver mi GitHub', v]],
    ['cv', v => ['Descargar mi CV', v]]
  ];
  for (const [clave, crear] of enlaces) {
    const valor = (CONTACTO[clave] || '').trim();
    if (!valor) continue;
    const [texto, url] = crear(valor);
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'boton';
    a.textContent = texto;
    a.href = url;
    li.append(a);
    lista.append(li);
  }
  if (!lista.children.length) {
    if (['localhost', '127.0.0.1'].includes(location.hostname)) {
      const li = document.createElement('li');
      li.className = 'aviso';
      li.textContent = 'Faltan tus datos de contacto. Escríbelos en js/datos.js. Mientras tanto, esta sección no aparece en la página publicada.';
      lista.append(li);
    } else {
      $$('[data-contacto]').forEach(e => { e.hidden = true; });
    }
  }

  // Visor: abre la captura en grande sin salir de la página.
  const visor = $('#visor');
  const img = $('#visor-img');
  $$('.captura').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !visor.showModal) return;
    e.preventDefault();
    img.src = a.href;
    img.alt = $('img', a).alt;
    $('#visor-pie').textContent = a.dataset.pie;
    visor.showModal();
  }));
  $('#visor-cerrar').addEventListener('click', () => visor.close());
  visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });

  // El papel de la portada acompaña a su proyecto.
  $$('.proyecto').forEach(p => {
    const original = $('.papel-' + p.dataset.clave);
    const clon = document.createElement('div');
    clon.className = original.className + ' papel-clon';
    clon.setAttribute('aria-hidden', 'true');
    const cara = document.createElement('div');
    cara.innerHTML = $('a', original).innerHTML;
    clon.append(cara);
    $('.frente-capturas', p).append(clon);
  });

  // Pila de fólderes.
  const quieto = Telon.quieto;
  const barra = $('.fichero');
  const pestanas = $('#pestanas');
  const marcador = document.createElement('span');
  marcador.className = 'marcador';
  marcador.setAttribute('aria-hidden', 'true');
  pestanas.append(marcador);

  const hojas = $$('.hoja-pila').map(el => ({
    el, cuerpo: $('.cuerpo', el), clave: el.dataset.clave, color: el.dataset.color,
    marca: document.getElementById(el.dataset.clave), y: 0
  }));
  let vh = innerHeight, abierta = null, enTelon = Telon.llegada, pendiente = false;

  function medir() {
    vh = document.documentElement.clientHeight;
    for (const h of hojas) {
      h.el.style.setProperty('--tope', Math.min(0, vh - h.el.offsetHeight) + 'px');
      h.y = h.marca.getBoundingClientRect().top + scrollY;
    }
    ponerMarcador();
    pintar();
  }

  function ponerMarcador() {
    const a = $('[aria-current]', pestanas);
    marcador.classList.toggle('puesto', !!a);
    if (!a) return;
    marcador.style.setProperty('--x', a.parentElement.offsetLeft + 'px');
    marcador.style.setProperty('--w', a.offsetWidth + 'px');
    const sobra = pestanas.scrollWidth - pestanas.clientWidth;
    if (sobra > 0) pestanas.scrollTo({ left: a.parentElement.offsetLeft - (pestanas.clientWidth - a.offsetWidth) / 2, behavior: quieto.matches ? 'auto' : 'smooth' });
  }

  function pintar() {
    pendiente = false;
    const y = scrollY;
    document.documentElement.classList.toggle('arriba', y < 8);
    let actual = hojas[0];
    hojas.forEach((h, i) => {
      const lugar = h.y - y;
      if (lugar <= 40) actual = h;
      if (!enTelon) {
        if (lugar < vh * .6) h.el.classList.add('llego');
        else if (lugar > vh) h.el.classList.remove('llego');
      }
      if (quieto.matches || !hojas[i + 1]) return;
      const p = Math.min(1, Math.max(0, (y + vh - hojas[i + 1].y) / vh));
      h.cuerpo.style.transform = p ? `scale(${1 - p * .07})` : '';
      h.cuerpo.style.setProperty('--p', p.toFixed(3));
    });
    if (actual === abierta) return;
    abierta = actual;
    const inicio = actual === hojas[0];
    barra.classList.toggle('en-inicio', inicio);
    barra.style.setProperty('--barra', inicio ? 'transparent' : actual.color);
    $$('a', pestanas).forEach(a => {
      if (a.hash === '#' + actual.clave) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    ponerMarcador();
  }

  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }, { passive: true });
  addEventListener('resize', medir);
  new ResizeObserver(medir).observe($('.pila'));
  medir();

  // Cambio de proyecto: el color crece desde donde se hizo clic, y al levantarse ya está el otro fólder.
  const saltar = clave => scrollTo({ top: document.getElementById(clave).getBoundingClientRect().top + scrollY, behavior: 'instant' });

  async function abrir(clave, x, y) {
    const h = hojas.find(o => o.clave === clave);
    if (!h || clave === 'inicio' || quieto.matches) { saltar(clave); pintar(); return; }
    enTelon = true;
    await Telon.cubrir(h.el.dataset.nombre, h.color, x, y);
    saltar(clave);
    await descubrir(h);
  }

  // Levanta el telón cuando las capturas ya cargaron y deja que el proyecto haga su entrada.
  async function descubrir(h) {
    h.el.classList.remove('llego');
    pintar();
    const fotos = $$('.frente-capturas img', h.el).map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); });
    await Promise.all([Telon.espera(260), Promise.race([Promise.all(fotos), Telon.espera(1500)])]);
    enTelon = false;
    pintar();
    await Telon.levantar();
  }

  $$('.boton-demo').forEach(a => Telon.enlazar(a, 'Demo de ' + a.closest('.proyecto').dataset.nombre));

  document.addEventListener('click', async e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !document.getElementById(a.hash.slice(1))) return;
    e.preventDefault();
    if (enTelon) return;
    const clave = a.hash.slice(1);
    const c = a.getBoundingClientRect();
    history.pushState(null, '', clave === 'inicio' ? location.pathname : a.hash);
    await abrir(clave, e.clientX || c.left + c.width / 2, e.clientY || c.top + c.height / 2);
    const titulo = document.getElementById('t-' + (clave === 'como-trabajo' ? 'metodo' : clave));
    if (titulo) titulo.focus({ preventScroll: true });
  });

  // Con el teclado, lo que recibe el foco nunca queda debajo de otro fólder.
  document.addEventListener('focusin', e => {
    const hoja = hojas.find(h => h.el.contains(e.target));
    if (!hoja || enTelon || e.target.matches('h2')) return;
    const r = e.target.getBoundingClientRect();
    const arriba = document.elementFromPoint(r.left + r.width / 2, Math.min(vh - 2, Math.max(2, r.top + r.height / 2)));
    if (arriba && (e.target.contains(arriba) || arriba.contains(e.target)) && r.top > 60 && r.bottom < vh) return;
    scrollTo({ top: hoja.y + r.top - hoja.el.getBoundingClientRect().top - vh / 3, behavior: 'instant' });
  });

  addEventListener('load', () => {
    medir();
    const clave = location.hash.slice(1);
    if (clave && document.getElementById(clave)) { saltar(clave); pintar(); }
    if (Telon.llegada) descubrir(hojas.find(h => h.clave === clave) || hojas[0]);
  });
})();
