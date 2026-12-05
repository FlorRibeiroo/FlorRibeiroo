// =========================================================
// Missão 05 · Contagem regressiva
// Roteiro: 1) pegar os elementos  2) guardar o "estado"
//          3) criar as funções    4) ligar os eventos
// =========================================================

// 1. Pegamos os elementos do HTML pelo id
const campoSegundos = document.querySelector("#segundos");
const visor = document.querySelector("#visor");
const botaoIniciar = document.querySelector("#iniciar");
const botaoAbortar = document.querySelector("#abortar");
const mensagem = document.querySelector("#mensagem");
const foguete = document.querySelector("#foguete");
const fumaca = document.querySelector("#fumaca");

// 2. Estado: as informações que mudam enquanto o programa roda
let restante = 0;     // quantos segundos faltam
let cronometro = null; // guarda o "id" do setInterval para poder parar depois

// 3. Funções
function mostrar(numero) {
  visor.textContent = numero;
  // Truque para reiniciar a animação CSS: tira a classe, força o navegador
  // a "perceber" (offsetWidth) e coloca de novo
  visor.classList.remove("pulso");
  void visor.offsetWidth;
  visor.classList.add("pulso");
}

function iniciar() {
  restante = Number(campoSegundos.value);

  // Validação: nunca confie no que vem do campo!
  if (!Number.isInteger(restante) || restante < 3 || restante > 60) {
    mensagem.textContent = "⚠️ Escolha um número inteiro entre 3 e 60.";
    return; // sai da função sem fazer mais nada
  }

  reiniciarFoguete();
  mostrar(restante);
  mensagem.textContent = "Contagem iniciada. Afivelem os cintos!";
  botaoIniciar.disabled = true;
  botaoAbortar.disabled = false;
  campoSegundos.disabled = true;

  // setInterval(função, milissegundos): roda a função a cada 1000 ms = 1 s
  cronometro = setInterval(() => {
    restante--; // o mesmo que restante = restante - 1
    mostrar(restante);

    if (restante === 3) {
      mensagem.textContent = "Ignição! 🔥";
      foguete.classList.add("tremendo");
      fumaca.classList.add("ativa");
    }
    if (restante === 0) {
      decolar();
    }
  }, 1000);
}

function decolar() {
  clearInterval(cronometro); // para o setInterval
  visor.textContent = "🚀";
  mensagem.textContent = "Decolagem! Boa viagem, tripulação. 💜";
  foguete.classList.remove("tremendo");
  foguete.classList.add("decolou");
  setTimeout(liberarBotoes, 2500); // espera o foguete sumir para liberar
}

function abortar() {
  clearInterval(cronometro);
  mensagem.textContent = "Lançamento abortado. Todos em segurança. ✋";
  reiniciarFoguete();
  visor.textContent = campoSegundos.value;
  liberarBotoes();
}

function reiniciarFoguete() {
  foguete.classList.remove("tremendo", "decolou");
  fumaca.classList.remove("ativa");
}

function liberarBotoes() {
  botaoIniciar.disabled = false;
  botaoAbortar.disabled = true;
  campoSegundos.disabled = false;
}

// 4. Eventos: "quando clicar, chame a função"
botaoIniciar.addEventListener("click", iniciar);
botaoAbortar.addEventListener("click", abortar);
campoSegundos.addEventListener("input", () => (visor.textContent = campoSegundos.value));
