// Pantallas de cada demo. Las zonas van en porcentaje de la captura: [izquierda, arriba, ancho, alto, pantalla, texto].
const DEMOS = (() => {
  const menu = (x, ancho, alto, opciones) => opciones.map(([y, id, texto]) => [x, y, ancho, alto, id, 'Abrir ' + texto]);

  const lumity = menu(2.2, 15.2, 6.7, [[30.2, 'inicio', 'Dashboard'], [37, 'pacientes', 'Pacientes'], [43.8, 'agenda', 'Agenda'], [50.7, 'cargos', 'Cargos'], [57.6, 'usuarios', 'Usuarios'], [64.5, 'movimientos', 'Movimientos']]);
  const inventario = menu(1, 16, 4.6, [[12.2, 'panel', 'Panel'], [21.4, 'productos', 'Productos'], [26.5, 'categorias', 'Categorías'], [31.5, 'prestamos', 'Préstamos'], [40.7, 'movimientos', 'Movimientos'], [45.9, 'reportes', 'Reportes'], [66.6, 'roles', 'Roles y permisos']]);
  const almacen = [[22, 9.7, 'panel', 'Dashboard'], [39.7, 7.7, 'productos', 'Productos'], [48.7, 7, 'usuarios', 'Usuarios'], [57.3, 6.8, 'historial', 'Historial'], [65.5, 7.2, 'reportes', 'Reportes']]
    .map(([x, ancho, id, texto]) => [x, 0.8, ancho, 5.2, id, 'Abrir ' + texto]);
  const sorteosMenu = destino => [1.8, 4.8, 4.8, 6.6, destino, 'Abrir el menú'];

  return {
    lumity: {
      nombre: 'Lumity', color: '#6B3FB0', volver: 'lumity', datos: 'pacientes ficticios',
      pantallas: [
        { id: 'inicio', titulo: 'Inicio', texto: 'El resumen del día: citas, pacientes activos, ingresos del mes y próximas citas.', zonas: [...lumity, [55, 60, 7.2, 4.2, 'agenda', 'Ver agenda'], [88.2, 60, 8, 4.2, 'pacientes', 'Ver pacientes']] },
        { id: 'pacientes', titulo: 'Pacientes', texto: 'La lista de pacientes con filtros y exportación. Abre a Andrea Ejemplo para ver su expediente.', zonas: [...lumity, [22, 37.2, 75, 7.3, 'perfil', 'Abrir el expediente de Andrea Ejemplo']] },
        { id: 'perfil', titulo: 'Expediente', texto: 'Antecedentes, medidas con su evolución, medicamentos y consultas agendadas. Presiona Empezar para abrir una consulta.', zonas: [...lumity, [90.3, 38.9, 7.2, 4.7, 'consulta', 'Empezar la consulta']] },
        { id: 'consulta', titulo: 'Consulta', texto: 'Los signos vitales se capturan junto a los de la visita anterior, y el resumen clínico queda siempre a la mano.', zonas: [...lumity, [58.5, 14.5, 11.7, 4.5, 'cargos', 'Terminar la consulta']] },
        { id: 'agenda', titulo: 'Agenda', texto: 'La semana completa, el calendario del mes y las llegadas del día. Quien da la consulta contesta «Ya voy».', zonas: [...lumity, [40.3, 48.7, 6.2, 4.7, 'consulta', 'Abrir la cita de Andrea']] },
        { id: 'cargos', titulo: 'Cargos', texto: 'Ingresos, subsidios, citas perdidas y la gráfica de ingresos por periodo.', zonas: lumity },
        { id: 'usuarios', titulo: 'Usuarios', texto: 'Las cuentas y sus roles. Cada rol ve solo los módulos que le corresponden.', zonas: lumity },
        { id: 'movimientos', titulo: 'Movimientos', texto: 'El historial de quién hizo cada cambio, con filtros y exportación a CSV.', zonas: lumity }
      ]
    },
    compras: {
      nombre: 'Compras', color: '#1560A8', volver: 'compras', datos: 'pedidos de ejemplo',
      pantallas: [
        { id: 'portal', titulo: 'Portal para solicitar', texto: 'Aquí cada área pide y da seguimiento a sus compras. Presiona Nueva solicitud para empezar.', zonas: [[90.2, 2.4, 9.3, 5, 'nueva', 'Nueva solicitud']] },
        { id: 'nueva', titulo: 'Nueva solicitud', texto: 'El formulario pide lo necesario y nada más. Haz clic en él para ver los datos capturados.', zonas: [[19.8, 15.6, 60.4, 73.3, 'datos', 'Llenar los datos'], [19.8, 91.6, 9.9, 5.1, 'portal', 'Volver sin guardar']] },
        { id: 'datos', titulo: 'Datos del pedido', texto: 'Área, presupuesto, prioridad y fecha. Sigue con el producto que se necesita.', zonas: [[42, 77.5, 36.8, 9.5, 'pedido', 'Agregar productos'], [19.8, 91.6, 9.9, 5.1, 'portal', 'Volver sin guardar']] },
        { id: 'pedido', titulo: 'Productos y servicios', texto: 'Un pedido puede llevar varias partidas con un solo presupuesto. Al enviarlo recibe su folio y pasa al equipo de Compras.', zonas: [[67.7, 91.6, 12.5, 5.1, 'gestion', 'Enviar pedido']] },
        { id: 'gestion', titulo: 'Panel de Compras', texto: 'La otra aplicación: el equipo ve primero lo que requiere atención. Abre una solicitud de la lista.', zonas: [[13.3, 34.8, 65, 58, 'solicitud', 'Abrir una solicitud'], [0.5, 16.8, 10.7, 5.2, 'reportes', 'Abrir Reportes']] },
        { id: 'solicitud', titulo: 'Solicitud abierta', texto: 'El sistema propone el siguiente paso de cada solicitud. En esta toca revisar el presupuesto.', zonas: [[81.2, 53.4, 16.1, 5.3, 'presupuesto', 'Revisar presupuesto'], [0.9, 18.5, 10.7, 5.3, 'reportes', 'Abrir Reportes']] },
        { id: 'presupuesto', titulo: 'Presupuesto', texto: 'La decisión queda registrada y el monto autorizado se reserva una sola vez.', zonas: [[67.7, 91.6, 12.5, 5.1, 'opciones', 'Guardar decisión'], [19.8, 91.6, 9.9, 5.1, 'solicitud', 'Volver sin guardar']] },
        { id: 'opciones', titulo: 'Cotizaciones', texto: 'Compras captura las opciones de cada proveedor y se las envía a quien pidió, que elige una.', zonas: [[92.5, 1.7, 6.3, 5.1, 'solicitud', 'Volver a la solicitud']] },
        { id: 'reportes', titulo: 'Reportes', texto: 'Qué se registró, qué se terminó y cuánto se aceptó en el mes. Se descarga en Excel.', zonas: [[0.8, 11.7, 10.7, 5.3, 'gestion', 'Abrir Inicio']] }
      ]
    },
    tickets: {
      nombre: 'Tickets de TI', color: '#C9430A', volver: 'tickets', datos: 'reportes de ejemplo',
      pantallas: [
        { id: 'formulario', titulo: 'Formulario', texto: 'Todo empieza aquí: la persona escribe quién es, qué falla y los detalles. Haz clic en las preguntas para enviar el reporte.', zonas: [[5, 34.5, 91.5, 55.5, 'recibido', 'Contestar y enviar el formulario']] },
        { id: 'recibido', titulo: 'Correo: recibido', texto: 'Al enviar el formulario, la persona recibe al momento este correo con su número de ticket.', alto: true, zonas: [] },
        { id: 'planner', titulo: 'Tablero de Planner', texto: 'El flujo crea la tarea en la columna de su área, sin que nadie la capture. Abre una tarjeta para atenderla.', zonas: [[41.2, 34.8, 19, 21.5, 'proceso', 'Atender la tarea']] },
        { id: 'proceso', titulo: 'Correo: en proceso', texto: 'Cuando alguien empieza a atender la tarea, quien la reportó recibe el segundo correo.', alto: true, zonas: [] },
        { id: 'resuelto', titulo: 'Correo: resuelto', texto: 'Al completar la tarea en Planner sale el tercer correo y el ticket se cierra.', alto: true, zonas: [] },
        { id: 'flujo', titulo: 'El flujo por dentro', texto: 'Este es el flujo de Power Automate que recibe cada respuesta del formulario y manda el primer correo.', zonas: [] }
      ]
    },
    almacen: {
      nombre: 'Almacén', color: '#0F6152', volver: 'almacen', datos: 'productos ficticios',
      pantallas: [
        { id: 'panel', titulo: 'Tablero', texto: 'Existencias, productos en riesgo, actividad por mes y alertas, en una sola pantalla.', zonas: almacen },
        { id: 'productos', titulo: 'Productos', texto: 'El catálogo con filtros. Desde aquí se escanea un código, se registra una salida masiva o se da de alta un producto.', zonas: almacen },
        { id: 'usuarios', titulo: 'Usuarios', texto: 'Las cuentas y sus roles, con permisos que se dan acción por acción.', zonas: almacen },
        { id: 'historial', titulo: 'Historial', texto: 'Cada entrada, salida y consulta, con su responsable y su efecto en la existencia.', zonas: almacen },
        { id: 'reportes', titulo: 'Reportes', texto: 'Existencias, valor del inventario y productos en riesgo, para imprimir o descargar.', zonas: almacen }
      ]
    },
    inventario: {
      nombre: 'Inventario escolar', color: '#C8102E', volver: 'inventario', datos: 'préstamos ficticios',
      pantallas: [
        { id: 'panel', titulo: 'Panel', texto: 'Lo importante al entrar: productos, préstamos activos, vencidos y pendientes por devolver.', zonas: [...inventario, [34.8, 27.1, 8.1, 5, 'prestamos', 'Prestar']] },
        { id: 'productos', titulo: 'Productos', texto: 'Todo el equipo con foto, existencias y filtros. También se imprimen etiquetas con código de barras.', zonas: inventario },
        { id: 'categorias', titulo: 'Categorías', texto: 'Cada categoría con su icono y su color, para encontrarla de un vistazo.', zonas: inventario },
        { id: 'prestamos', titulo: 'Préstamos', texto: 'Lo que está prestado, a quién y cuándo regresa. Cada préstamo genera un vale en PDF para firmar.', zonas: inventario },
        { id: 'movimientos', titulo: 'Movimientos', texto: 'Qué se movió, cuándo y por quién, agrupado por día.', zonas: inventario },
        { id: 'reportes', titulo: 'Reportes', texto: 'Reportes con gráfica que se exportan a Excel, PDF o CSV.', zonas: inventario },
        { id: 'roles', titulo: 'Roles y permisos', texto: 'Cada rol decide qué secciones ve y qué puede hacer cada persona.', zonas: inventario }
      ]
    },
    sorteos: {
      nombre: 'Sorteos', color: '#A80F62', volver: 'sorteos', datos: 'participantes ficticios',
      pantallas: [
        { id: 'rifa', titulo: 'La rifa', texto: 'Esta pantalla se proyecta durante el evento. Presiona Iniciar sorteo para ver quién ganó.', zonas: [[32, 91.4, 16.7, 6.4, 'ganadores', 'Iniciar sorteo'], sorteosMenu('lista')] },
        { id: 'ganadores', titulo: 'Ganadores', texto: 'Quien gana queda guardado con fecha y hora, y ya no vuelve a participar.', zonas: [[72.9, 17, 14.6, 5.1, 'rifa', 'Volver a la rifa'], sorteosMenu('lista')] },
        { id: 'lista', titulo: 'Participantes', texto: 'Cada participante con su boleto. La lista se carga antes del sorteo.', zonas: [sorteosMenu('rifa')] }
      ]
    }
  };
})();
