// Telón: el color que cubre la pantalla al cambiar de proyecto y al entrar o salir de una demo.
// Va al inicio de la página para que, al llegar de otra, el telón ya esté puesto.
const Telon = (() => {
  const el = document.getElementById('telon');
  const nombre = document.getElementById('telon-nombre');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const AMARILLO = '#FFC533';
  const espera = ms => new Promise(r => setTimeout(r, ms));
  let turno = 0;

  const mover = (cuadros, ms, curva) => {
    const a = el.animate(cuadros, { duration: ms, easing: curva, fill: 'forwards' });
    return Promise.race([a.finished.catch(() => {}), espera(ms + 120)]);
  };
  const quitar = () => {
    el.hidden = true;
    el.getAnimations().forEach(a => a.cancel());
  };
  const poner = (texto, color) => {
    nombre.textContent = texto;
    el.style.setProperty('--c', color);
    el.classList.toggle('claro', color === AMARILLO);
    el.getAnimations().forEach(a => a.cancel());
    el.hidden = false;
  };

  async function cubrir(texto, color, x, y) {
    turno++;
    poner(texto, color);
    const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    await mover([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radio}px at ${x}px ${y}px)` }], 430, 'cubic-bezier(.55, 0, .3, 1)');
  }

  async function levantar() {
    const mio = ++turno;
    if (el.hidden) return;
    await mover([{ transform: 'none' }, { transform: 'translateY(-101%)' }], 460, 'cubic-bezier(.6, 0, .25, 1)');
    if (mio === turno) quitar();
  }

  // Cubre, cambia de página y deja avisado que la siguiente empieza cubierta.
  async function viajar(url, texto, x, y) {
    if (!quieto.matches && el.animate) {
      await cubrir(texto, AMARILLO, x, y);
      try { sessionStorage.setItem('telon', JSON.stringify({ texto, hora: Date.now() })); } catch { /* sin almacenamiento, solo no hay telón al llegar */ }
    }
    location.href = url;
  }

  // Un enlace normal, salvo que se abra en otra pestaña.
  function enlazar(a, texto) {
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const c = a.getBoundingClientRect();
      viajar(a.href, texto, e.clientX || c.left + c.width / 2, e.clientY || c.top + c.height / 2);
    });
  }

  let llegada = false;
  try {
    const aviso = JSON.parse(sessionStorage.getItem('telon'));
    sessionStorage.removeItem('telon');
    llegada = !!aviso && Date.now() - aviso.hora < 15000 && !quieto.matches;
    if (llegada) {
      poner(aviso.texto, AMARILLO);
      setTimeout(() => { if (!turno) levantar(); }, 4000); // por si algo falla, nunca se queda puesto
    }
  } catch { /* sin aviso */ }

  addEventListener('pageshow', e => { if (e.persisted) { turno++; quitar(); } });

  return { quieto, llegada, espera, cubrir, levantar, enlazar };
})();
