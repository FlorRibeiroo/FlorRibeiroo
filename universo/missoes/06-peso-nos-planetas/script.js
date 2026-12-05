// =========================================================
// Missão 06 · Seu peso em outros planetas
// A balança mede a força com que o planeta puxa você (gravidade).
// Por isso multiplicamos pelo "quanto a gravidade de lá é maior ou menor que a daqui".
// =========================================================

// 1. Array de objetos: cada objeto descreve um astro
//    gravidade = gravidade do astro dividida pela da Terra (9,8 m/s²)
const PLANETAS = [
  { nome: "Mercúrio", gravidade: 0.38, cor: "#a7a29c" },
  { nome: "Vênus",    gravidade: 0.90, cor: "#e8c27a" },
  { nome: "Terra",    gravidade: 1.00, cor: "#4f9dff" },
  { nome: "Lua",      gravidade: 0.17, cor: "#d6d6d6" },
  { nome: "Marte",    gravidade: 0.38, cor: "#e2643d" },
  { nome: "Júpiter",  gravidade: 2.53, cor: "#d8b48a" },
  { nome: "Saturno",  gravidade: 1.06, cor: "#e9d29a" },
  { nome: "Urano",    gravidade: 0.90, cor: "#9fe3e8" },
  { nome: "Netuno",   gravidade: 1.14, cor: "#4b6cf0" },
];

const formulario = document.querySelector("#formulario");
const campoPeso = document.querySelector("#peso");
const grade = document.querySelector("#grade");

// 2. Função com RETORNO: recebe números e devolve o resultado
function calcularPeso(pesoNaTerra, gravidade) {
  return pesoNaTerra * gravidade;
}

// 3. Função que escolhe uma frase divertida conforme o resultado
function comentario(pesoNaTerra, pesoLa) {
  if (pesoLa < pesoNaTerra * 0.5) return "Dá para pular bem alto! 🦘";
  if (pesoLa > pesoNaTerra * 1.5) return "Haja perna para andar… 🐘";
  if (pesoLa === pesoNaTerra) return "Lar, doce lar. 🏡";
  return "Quase igual a aqui.";
}

// 4. Desenha os cartões. map() transforma cada planeta em um pedaço de HTML
function mostrarResultados(pesoNaTerra) {
  const cartoes = PLANETAS.map((planeta) => {
    const pesoLa = calcularPeso(pesoNaTerra, planeta.gravidade);
    // Template string (crase `): dá para misturar texto e ${variáveis}
    return `
      <li class="cartao vidro">
        <span class="bola" style="--cor: ${planeta.cor}"></span>
        <h2>${planeta.nome}</h2>
        <p class="kg">${pesoLa.toFixed(1).replace(".", ",")} kg</p>
        <p class="nota">${comentario(pesoNaTerra, pesoLa)}</p>
      </li>`;
  });
  grade.innerHTML = cartoes.join(""); // junta todos os pedaços em um texto só
}

// 5. Evento de envio do formulário
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const peso = Number(campoPeso.value);
  if (peso <= 0) return;
  mostrarResultados(peso);
});

// Mostra um resultado logo ao abrir a página
mostrarResultados(Number(campoPeso.value));
