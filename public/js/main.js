const paginaActual = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-link').forEach((link) => {
  if (link.getAttribute('href') === paginaActual) {
    link.classList.add('active');
  }
});

function mostrarAlerta(mensaje, tipo = 'success') {
  const contenedor = document.getElementById('alertas');

  if (!contenedor) {
    return;
  }

  contenedor.innerHTML = `
    <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
      ${mensaje}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
    </div>
  `;
}

function obtenerParametro(nombre) {
  const parametros = new URLSearchParams(window.location.search);
  return parametros.get(nombre);
}

function formatearFecha(fecha) {
  return new Date(`${fecha}T12:00:00`).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}
