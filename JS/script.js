const concierto = new Date("2026-03-15T21:00:00"); // cambia a túa data/hora

// Obtener los elementos HTML UNA VEZ al inicio
const diasElem = document.getElementById("dias");
const horasElem = document.getElementById("horas");
const minutosElem = document.getElementById("minutos");
const segundosElem = document.getElementById("segundos");

function actualizarContaAtras() {
  const agora = new Date();
  const comezaConcerto = concierto - agora; // milisegundos que faltan

  if (comezaConcerto <= 0) {
    console.log("¡El concierto ha comenzado!");
    clearInterval(id); // Solo para el intervalo, los números quedan como estaban
    return;
  }

  // Dividir entre 1000, 60, 60, 24 converte milisegundos → segundos → minutos → horas → días
  const segundos = Math.floor(comezaConcerto / 1000) % 60;
  const minutos = Math.floor(comezaConcerto / 1000 / 60) % 60;
  const horas = Math.floor(comezaConcerto / 1000 / 60 / 60) % 24;
  const dias = Math.floor(comezaConcerto / 1000 / 60 / 60 / 24);

  console.log(
    `Faltan ${dias}d ${horas}h ${minutos}m ${segundos}s para o concerto`
  );

  diasElem.innerHTML = dias;
  horasElem.innerHTML = horas;
  minutosElem.innerHTML = minutos;
  segundosElem.innerHTML = segundos;
}

// Ejecutar una vez al inicio para mostrar inmediatamente
actualizarContaAtras();

// Configurar el intervalo para actualizar cada segundo
const id = setInterval(actualizarContaAtras, 1000);
