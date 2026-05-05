const detallePartido = document.getElementById('detallePartido');
const idPartido = obtenerParametro('id');

async function cargarDetalle() {
  if (!idPartido) {
    detallePartido.innerHTML = '<p class="text-danger">No se recibio un id de partido.</p>';
    return;
  }

  const respuesta = await fetch(`/api/partidos/${idPartido}`);

  if (!respuesta.ok) {
    detallePartido.innerHTML = '<p class="text-danger">No se encontro el partido.</p>';
    return;
  }

  const partido = await respuesta.json();
  detallePartido.innerHTML = `
    <div class="card partido-card shadow-sm">
      <div class="card-body p-4">
        <span class="badge badge-fase mb-3">${partido.fase}</span>
        <h1 class="section-title mb-3">${partido.equipo_local} vs ${partido.equipo_visitante}</h1>
        <p class="mb-2"><strong>Sede:</strong> ${partido.sede}</p>
        <p class="mb-2"><strong>Fecha:</strong> ${formatearFecha(partido.fecha)}</p>
        <p class="mb-4"><strong>Notas:</strong> ${partido.notas || 'Sin notas registradas.'}</p>
        <a href="formulario.html?id=${partido.id}" class="btn btn-primary">Editar</a>
        <a href="listado.html" class="btn btn-outline-secondary">Volver al listado</a>
      </div>
    </div>
  `;
}

cargarDetalle();
