const tablaPartidos = document.getElementById('tablaPartidos');
const contadorPartidos = document.getElementById('contadorPartidos');
const buscador = document.getElementById('buscador');
let partidos = [];

async function cargarPartidos() {
  const respuesta = await fetch('/api/partidos');
  partidos = await respuesta.json();
  pintarPartidos(partidos);
}

function pintarPartidos(lista) {
  contadorPartidos.textContent = `${lista.length} partido(s) registrados`;

  if (lista.length === 0) {
    tablaPartidos.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4">No hay partidos registrados.</td>
      </tr>
    `;
    return;
  }

  tablaPartidos.innerHTML = lista.map((partido) => `
    <tr>
      <td>
        <strong>${partido.equipo_local}</strong>
        <span class="text-muted">vs</span>
        <strong>${partido.equipo_visitante}</strong>
      </td>
      <td>${partido.sede}</td>
      <td>${formatearFecha(partido.fecha)}</td>
      <td><span class="badge badge-fase">${partido.fase}</span></td>
      <td>${partido.notas || 'Sin notas'}</td>
      <td class="acciones-tabla">
        <a class="btn btn-sm btn-outline-primary" href="detalle.html?id=${partido.id}">Ver</a>
        <a class="btn btn-sm btn-outline-secondary" href="formulario.html?id=${partido.id}">Editar</a>
        <button class="btn btn-sm btn-danger" onclick="eliminarPartido(${partido.id})">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

async function eliminarPartido(id) {
  const confirmar = confirm('¿Seguro que deseas eliminar este partido?');

  if (!confirmar) {
    return;
  }

  const respuesta = await fetch(`/api/partidos/${id}`, {
    method: 'DELETE'
  });

  if (respuesta.ok) {
    mostrarAlerta('Partido eliminado correctamente.');
    await cargarPartidos();
  } else {
    mostrarAlerta('No se pudo eliminar el partido.', 'danger');
  }
}

buscador.addEventListener('input', () => {
  const texto = buscador.value.toLowerCase();
  const filtrados = partidos.filter((partido) => {
    return partido.equipo_local.toLowerCase().includes(texto)
      || partido.equipo_visitante.toLowerCase().includes(texto)
      || partido.sede.toLowerCase().includes(texto)
      || partido.fase.toLowerCase().includes(texto);
  });

  pintarPartidos(filtrados);
});

cargarPartidos();
