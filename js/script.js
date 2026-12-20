const casillas = document.querySelectorAll('.lista-verificacion input[type="checkbox"]');
const progreso = document.getElementById('progreso');

function actualizarProgreso() {
  const marcadas = Array.from(casillas).filter((c) => c.checked).length;
  progreso.textContent = `Marcados: ${marcadas} de ${casillas.length}`;
}

casillas.forEach((casilla) => {
  casilla.addEventListener('change', actualizarProgreso);
});

actualizarProgreso();
