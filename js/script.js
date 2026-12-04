// Data do evento no horário de Brasília (-03:00)
const DATA_EVENTO = new Date("2026-12-07T19:00:00-03:00").getTime();

// Quantos milissegundos tem cada unidade de tempo
const SEGUNDO = 1000;
const MINUTO = SEGUNDO * 60;
const HORA = MINUTO * 60;
const DIA = HORA * 24;

// Elementos da página que vamos atualizar
const campoDias = document.getElementById("dias");
const campoHoras = document.getElementById("horas");
const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");
const grade = document.getElementById("contador");
const mensagemFim = document.getElementById("mensagem-fim");

function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function mostrarFim() {
  grade.hidden = true;
  mensagemFim.hidden = false;
}

function atualizarContador() {
  const restante = DATA_EVENTO - Date.now();

  if (restante <= 0) {
    clearInterval(intervalo);
    mostrarFim();
    return;
  }

  campoDias.textContent = doisDigitos(Math.floor(restante / DIA));
  campoHoras.textContent = doisDigitos(Math.floor((restante % DIA) / HORA));
  campoMinutos.textContent = doisDigitos(Math.floor((restante % HORA) / MINUTO));
  campoSegundos.textContent = doisDigitos(Math.floor((restante % MINUTO) / SEGUNDO));
}

// Primeiro cria o intervalo, depois roda uma vez na hora
const intervalo = setInterval(atualizarContador, SEGUNDO);
atualizarContador();
