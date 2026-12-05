// =========================================================
// Missão 07 · Quiz do Sistema Solar
// "Estado" = as variáveis que dizem em que ponto o jogo está.
// Toda vez que o estado muda, chamamos uma função que redesenha a tela.
// =========================================================

// 1. As perguntas: array de objetos. "certa" é a POSIÇÃO da resposta (começa em 0!)
const PERGUNTAS = [
  {
    texto: "Qual é o maior planeta do Sistema Solar?",
    opcoes: ["Saturno", "Júpiter", "Netuno", "Terra"],
    certa: 1,
    explicacao: "Júpiter! Caberiam mais de 1.300 Terras dentro dele.",
  },
  {
    texto: "Qual planeta é o mais quente?",
    opcoes: ["Mercúrio", "Marte", "Vênus", "Júpiter"],
    certa: 2,
    explicacao: "Vênus, com cerca de 465 °C. O efeito estufa de lá é fortíssimo.",
  },
  {
    texto: "Por que Marte é vermelho?",
    opcoes: ["Por causa da lava", "Por causa do óxido de ferro (ferrugem)", "Porque é muito quente", "Por causa das plantas"],
    certa: 1,
    explicacao: "O solo de Marte é rico em óxido de ferro, a mesma \"ferrugem\" daqui.",
  },
  {
    texto: "Quanto tempo a luz do Sol leva para chegar à Terra?",
    opcoes: ["8 segundos", "8 minutos", "8 horas", "8 dias"],
    certa: 1,
    explicacao: "Cerca de 8 minutos e 20 segundos.",
  },
  {
    texto: "Qual planeta gira \"deitado\"?",
    opcoes: ["Urano", "Saturno", "Mercúrio", "Terra"],
    certa: 0,
    explicacao: "Urano tem o eixo inclinado quase 98°.",
  },
  {
    texto: "Na astronomia Tupi-Guarani, qual constelação anuncia o inverno no Sul do Brasil?",
    opcoes: ["Constelação da Anta", "Constelação da Ema", "Constelação do Veado", "Constelação do Homem Velho"],
    certa: 1,
    explicacao: "A Ema (Guyra Nhandu) surge ao anoitecer em junho, perto do Cruzeiro do Sul.",
  },
  {
    texto: "Que planeta foi encontrado primeiro com cálculos matemáticos?",
    opcoes: ["Plutão", "Urano", "Netuno", "Vênus"],
    certa: 2,
    explicacao: "Netuno, em 1846: os cálculos previram onde ele estaria.",
  },
  {
    texto: "Qual destes é o único planeta conhecido com água líquida na superfície?",
    opcoes: ["Marte", "Terra", "Netuno", "Saturno"],
    certa: 1,
    explicacao: "A Terra, com cerca de 71% da superfície coberta por água.",
  },
];

// 2. Estado do jogo
let atual = 0;   // índice da pergunta atual
let pontos = 0;
// localStorage guarda dados no navegador, mesmo depois de fechar a página
let recorde = Number(localStorage.getItem("quiz-recorde")) || 0;

// 3. Elementos
const elPergunta = document.querySelector("#pergunta");
const elOpcoes = document.querySelector("#opcoes");
const elExplicacao = document.querySelector("#explicacao");
const elProxima = document.querySelector("#proxima");
const elProgresso = document.querySelector("#progresso");
const elPontos = document.querySelector("#pontos");
const elRecorde = document.querySelector("#recorde");
const elBarra = document.querySelector("#barra");

// 4. Mostra a pergunta da vez
function mostrarPergunta() {
  const pergunta = PERGUNTAS[atual];
  elProgresso.textContent = `Pergunta ${atual + 1} de ${PERGUNTAS.length}`;
  elBarra.style.width = `${(atual / PERGUNTAS.length) * 100}%`;
  elPontos.textContent = pontos;
  elRecorde.textContent = recorde;
  elPergunta.textContent = pergunta.texto;
  elExplicacao.textContent = "";
  elProxima.hidden = true;

  // Apaga as opções antigas e cria um botão para cada opção nova
  elOpcoes.innerHTML = "";
  pergunta.opcoes.forEach((texto, indice) => {
    const botao = document.createElement("button");
    botao.className = "opcao";
    botao.textContent = texto;
    botao.addEventListener("click", () => responder(indice));
    elOpcoes.append(botao);
  });
  // Da 2ª pergunta em diante, o foco do teclado vai direto para a 1ª opção
  if (atual > 0) elOpcoes.querySelector("button").focus();
}

// 5. Confere a resposta
function responder(escolhida) {
  const pergunta = PERGUNTAS[atual];
  const botoes = elOpcoes.querySelectorAll("button");

  botoes.forEach((botao) => (botao.disabled = true)); // trava para não responder 2x
  botoes[pergunta.certa].classList.add("certa");

  if (escolhida === pergunta.certa) {
    pontos++;
    elExplicacao.textContent = "✅ Isso! " + pergunta.explicacao;
  } else {
    botoes[escolhida].classList.add("errada");
    elExplicacao.textContent = "❌ Quase! " + pergunta.explicacao;
  }
  elPontos.textContent = pontos;
  elProxima.hidden = false;
  elProxima.focus();
}

// 6. Avança ou termina
elProxima.addEventListener("click", () => {
  if (atual >= PERGUNTAS.length) {
    reiniciar(); // o jogo já acabou: o botão virou "Jogar de novo"
    return;
  }
  atual++;
  if (atual < PERGUNTAS.length) {
    mostrarPergunta();
  } else {
    mostrarFinal();
  }
});

function reiniciar() {
  atual = 0;
  pontos = 0;
  elProxima.textContent = "Próxima →";
  mostrarPergunta();
}

function mostrarFinal() {
  elBarra.style.width = "100%";
  if (pontos > recorde) {
    recorde = pontos;
    localStorage.setItem("quiz-recorde", recorde);
  }
  elRecorde.textContent = recorde;
  elProgresso.textContent = "Missão cumprida!";
  elPergunta.textContent = "";
  elExplicacao.textContent = "";
  elOpcoes.innerHTML = `
    <div class="final">
      <p class="grande">${pontos}/${PERGUNTAS.length}</p>
      <p>${pontos === PERGUNTAS.length ? "Você é astronauta de verdade! 🧑🏾‍🚀" : "Bora tentar de novo? 🚀"}</p>
    </div>`;
  elProxima.textContent = "Jogar de novo";
  elProxima.hidden = false;
  elProxima.focus();
}

mostrarPergunta();
