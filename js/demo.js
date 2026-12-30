(() => {
  const $ = id => document.getElementById(id);
  const pedido = new URLSearchParams(location.search).get('sistema');
  const clave = Object.hasOwn(DEMOS, pedido) ? pedido : 'lumity';
  const demo = DEMOS[clave];
  const mesa = $('mesa');
  const marco = $('marco');
  const pantalla = $('pantalla');
  let imagen = $('imagen');
  const escena = document.querySelector('.demo-escena');
  let actual = -1;

  document.body.style.setProperty('--c', demo.color);
  document.title = `Demo de ${demo.nombre}, Ricardo Yael Gonzalez Navarrete`;
  $('nombre').textContent = demo.nombre;
  $('aviso').textContent = `Demostración con ${demo.datos}: nada de lo que hagas aquí se guarda.`;
  $('volver').href = 'index.html#' + demo.volver;
  Telon.enlazar($('volver'), demo.nombre);

  const botones = demo.pantallas.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = p.titulo;
    b.addEventListener('click', () => ir(i));
    const li = document.createElement('li');
    li.style.setProperty('--i', i);
    li.append(b);
    $('lista').append(li);
    return b;
  });

  async function cargar(p) {
    const foto = new Image();
    foto.src = `img/${clave}-${p.id}.webp`;
    await Promise.race([foto.decode().catch(() => {}), Telon.espera(2500)]);
    return foto;
  }

  // La pantalla que se deja queda debajo mientras la nueva cae encima.
  function dejarDebajo() {
    mesa.querySelectorAll('.demo-vieja').forEach(v => v.remove());
    if (Telon.quieto.matches) return;
    const vieja = document.createElement('div');
    vieja.className = 'demo-marco demo-vieja';
    vieja.setAttribute('aria-hidden', 'true');
    vieja.style.cssText = `width:${marco.offsetWidth}px;height:${marco.offsetHeight}px`;
    const { scrollLeft, scrollTop } = marco;
    imagen.style.width = imagen.offsetWidth + 'px';
    imagen.removeAttribute('id');
    vieja.append(imagen);
    mesa.prepend(vieja);
    vieja.scrollTo(scrollLeft, scrollTop);
    setTimeout(() => vieja.remove(), 650);
  }

  async function mostrar(i) {
    const p = demo.pantallas[i];
    if (i === actual || !p) return;
    const primera = actual < 0;
    actual = i;
    $('anterior').disabled = i === 0;
    $('siguiente').disabled = i === demo.pantallas.length - 1;
    botones.forEach((b, n) => { if (n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const lista = document.querySelector('.demo-lista');
    lista.scrollTo({ left: botones[i].offsetLeft - (lista.clientWidth - botones[i].offsetWidth) / 2 });

    const foto = await cargar(p);
    if (actual !== i) return;
    if (!primera) dejarDebajo();
    if (pantalla.contains(imagen)) imagen.remove();
    imagen = foto;
    imagen.id = 'imagen';
    imagen.alt = `${demo.nombre}, ${p.titulo}. ${p.texto}`;
    pantalla.prepend(imagen);
    $('titulo').firstElementChild.textContent = p.titulo;
    $('texto').textContent = p.texto;
    marco.classList.toggle('alto', !!p.alto);
    marco.style.setProperty('--forma', imagen.naturalWidth / imagen.naturalHeight || 1.44);
    ponerZonas(p);
    marco.scrollTo(0, 0);
    $('pista').textContent = (marco.scrollWidth > marco.clientWidth + 4 ? 'Desliza la pantalla para verla completa. ' : '')
      + (p.zonas.length ? 'Haz clic en los menús y en lo marcado en amarillo, como en el sistema real.' : 'Usa Siguiente para continuar el recorrido.');

    if (primera) {
      if (Telon.llegada) { await Telon.espera(200); Telon.levantar(); }
      document.body.classList.add('llego', 'entrada');
      setTimeout(() => document.body.classList.remove('entrada'), 1800);
    } else {
      document.body.classList.remove('entrada');
      escena.classList.remove('cambio');
      void marco.offsetWidth;
      escena.classList.add('cambio');
    }
    if (demo.pantallas[i + 1]) cargar(demo.pantallas[i + 1]);
  }

  // Las opciones del menú se resaltan al pasar; el paso sugerido queda marcado.
  function ponerZonas(p) {
    pantalla.querySelectorAll('.zona').forEach(z => z.remove());
    for (const [x, y, w, h, destino, texto] of p.zonas) {
      if (destino === p.id) continue;
      const z = document.createElement('button');
      z.type = 'button';
      z.className = 'zona' + (p.zonas.filter(o => o[0] === x || o[1] === y).length > 2 ? ' menu' : '');
      z.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
      z.setAttribute('aria-label', texto);
      z.title = texto;
      z.addEventListener('click', () => ir(demo.pantallas.findIndex(o => o.id === destino)));
      pantalla.append(z);
    }
  }

  const deHash = () => Math.max(0, demo.pantallas.findIndex(p => '#' + p.id === location.hash));
  function ir(i) {
    if (!demo.pantallas[i] || i === actual) return;
    history.pushState(null, '', '#' + demo.pantallas[i].id);
    mostrar(i);
  }

  $('anterior').addEventListener('click', () => ir(actual - 1));
  $('siguiente').addEventListener('click', () => ir(actual + 1));
  addEventListener('popstate', () => mostrar(deHash()));
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || document.activeElement === marco) return;
    if (e.key === 'ArrowRight') ir(actual + 1);
    if (e.key === 'ArrowLeft') ir(actual - 1);
  });
  mostrar(deHash());
})();
