const formulario = document.getElementById('formPartido');
const tituloFormulario = document.getElementById('tituloFormulario');
const botonGuardar = document.getElementById('botonGuardar');
const idPartido = obtenerParametro('id');

async function cargarPartidoParaEditar() {
  if (!idPartido) {
    return;
  }

  tituloFormulario.textContent = 'Editar partido';
  botonGuardar.textContent = 'Actualizar partido';

  const respuesta = await fetch(`/api/partidos/${idPartido}`);

  if (!respuesta.ok) {
    mostrarAlerta('No se encontro el partido solicitado.', 'danger');
    return;
  }

  const partido = await respuesta.json();
  formulario.equipo_local.value = partido.equipo_local;
  formulario.equipo_visitante.value = partido.equipo_visitante;
  formulario.sede.value = partido.sede;
  formulario.fecha.value = partido.fecha;
  formulario.fase.value = partido.fase;
  formulario.notas.value = partido.notas || '';
}

function obtenerDatosFormulario() {
  return {
    equipo_local: formulario.equipo_local.value.trim(),
    equipo_visitante: formulario.equipo_visitante.value.trim(),
    sede: formulario.sede.value.trim(),
    fecha: formulario.fecha.value,
    fase: formulario.fase.value,
    notas: formulario.notas.value.trim()
  };
}

function validarFormulario(datos) {
  if (!datos.equipo_local || !datos.equipo_visitante || !datos.sede || !datos.fecha || !datos.fase) {
    mostrarAlerta('Completa todos los campos obligatorios.', 'warning');
    return false;
  }

  if (datos.equipo_local.toLowerCase() === datos.equipo_visitante.toLowerCase()) {
    mostrarAlerta('El equipo local y visitante deben ser diferentes.', 'warning');
    return false;
  }

  return true;
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const datos = obtenerDatosFormulario();

  if (!validarFormulario(datos)) {
    formulario.classList.add('was-validated');
    return;
  }

  const url = idPartido ? `/api/partidos/${idPartido}` : '/api/partidos';
  const metodo = idPartido ? 'PUT' : 'POST';

  const respuesta = await fetch(url, {
    method: metodo,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(datos)
  });

  if (respuesta.ok) {
    mostrarAlerta(idPartido ? 'Partido actualizado correctamente.' : 'Partido creado correctamente.');

    setTimeout(() => {
      window.location.href = 'listado.html';
    }, 800);
  } else {
    mostrarAlerta('No se pudo guardar el partido.', 'danger');
  }
});

cargarPartidoParaEditar();
