// Estado inicial
let vidaJugador1 = 1000;
let vidaJugador2 = 1000;
let turnoActual = 1; // 1 o 2

// Función dado
function numeroaleatorio() {
  return Math.floor(Math.random() * 6) + 1;
}

// Actualizar texto y vidas en pantalla
function actualizarUI(dadoMostrado) {
  document.getElementById("vida1").textContent = Math.max(vidaJugador1, 0);
  document.getElementById("vida2").textContent = Math.max(vidaJugador2, 0);

  document.getElementById("textoTurno").textContent =
    "Turno: " + (turnoActual === 1 ? "Jugador 1" : "Jugador 2");
}

function hayGanador() {
  return vidaJugador1 <= 0 || vidaJugador2 <= 0;
}

function ganadorTexto() {
  if (vidaJugador1 <= 0 && vidaJugador2 <= 0) return "Empate (ambos cayeron)";
  if (vidaJugador1 <= 0) return "¡Jugador 2 gana! ";
  if (vidaJugador2 <= 0) return "¡Jugador 1 gana! ";
  return "";
}

function lanzarDado() {
  if (hayGanador()) return;

  const dado = numeroaleatorio();
  const daño = dado * 100;

  if (turnoActual === 1) {
    vidaJugador2 -= daño;
  } else {
    vidaJugador1 -= daño;
  }

  actualizarUI(dado);

  if (hayGanador()) {
    alert(ganadorTexto());
    deshabilitarLanzar(true);
    return;
  }

  turnoActual = turnoActual === 1 ? 2 : 1;
  actualizarUI(dado);
}

function deshabilitarLanzar(estado) {
  document.getElementById("botonlanzar").disabled = estado;
}

function reiniciar() {
  vidaJugador1 = 1000;
  vidaJugador2 = 1000;
  turnoActual = 1;
  actualizarUI("—");
  deshabilitarLanzar(false);
}

document.getElementById("botonlanzar").addEventListener("click", lanzarDado);
document.getElementById("botonreiniciar").addEventListener("click", reiniciar);

actualizarUI("—");
