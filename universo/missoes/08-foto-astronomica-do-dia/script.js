// =========================================================
// Missão 08 · Foto Astronômica do Dia (APOD) da NASA
// Documentação: https://api.nasa.gov  (procure por "APOD")
//
// DEMO_KEY funciona para testar, mas tem limite de pedidos por hora.
// Crie sua chave grátis em https://api.nasa.gov e troque aqui.
// =========================================================
const CHAVE_API = "DEMO_KEY";
const ENDERECO = "https://api.nasa.gov/planetary/apod";

const formulario = document.querySelector("#formulario");
const campoData = document.querySelector("#data");
const botaoSurpresa = document.querySelector("#surpresa");
const resultado = document.querySelector("#resultado");

// Data de hoje no formato AAAA-MM-DD, que é o que o <input type="date"> usa.
// O formato da Suécia ("sv-SE") já é AAAA-MM-DD e respeita o fuso horário local.
const hoje = new Date().toLocaleDateString("sv-SE");
campoData.max = hoje;
campoData.value = hoje;

// 1. async/await: "espere a resposta chegar antes de continuar"
async function buscarFoto(data) {
  mostrarCarregando();
  try {
    const resposta = await fetch(`${ENDERECO}?api_key=${CHAVE_API}&date=${data}`);

    // fetch só dá erro se a internet cair. Erros como 404 ou 429 (limite de
    // pedidos) precisamos conferir na mão com resposta.ok
    if (!resposta.ok) {
      if (resposta.status === 429) {
        throw new Error("muitos pedidos com a DEMO_KEY. Crie sua chave grátis em api.nasa.gov 😉");
      }
      if (resposta.status === 400 || resposta.status === 404) {
        throw new Error("a foto dessa data ainda não foi publicada. Tente o dia anterior!");
      }
      throw new Error(`a NASA respondeu com erro ${resposta.status}.`);
    }

    const foto = await resposta.json(); // transforma o texto JSON em objeto
    console.log("O que a API devolveu:", foto); // abra o F12 e veja!
    mostrarFoto(foto);
  } catch (erro) {
    // TypeError aqui quer dizer que nem chegamos a falar com a NASA (internet, bloqueio…)
    mostrarErro(erro instanceof TypeError
      ? "não consegui falar com a NASA. Confira a internet e tente de novo."
      : erro.message);
  } finally {
    resultado.setAttribute("aria-busy", "false"); // roda dando certo ou errado
  }
}

// 2. Os três "estados" da tela: carregando, sucesso e erro
function mostrarCarregando() {
  resultado.setAttribute("aria-busy", "true");
  resultado.innerHTML = `<div class="carregando"></div><p class="estado">Apontando o telescópio… 🔭</p>`;
}

function mostrarFoto(foto) {
  // Algumas datas têm vídeo em vez de foto: "media_type" diz qual é
  const midia = foto.media_type === "video"
    ? `<iframe src="${foto.url}" title="${foto.title}" allowfullscreen></iframe>`
    : `<img src="${foto.url}" alt="${foto.title}">`;

  // Data no jeito brasileiro: 2026-12-05 → 05/12/2026
  const dataBR = foto.date.split("-").reverse().join("/");

  resultado.innerHTML = `
    ${midia}
    <h2>${foto.title}</h2>
    <p class="meta">${dataBR}${foto.copyright ? " · © " + foto.copyright : ""}</p>
    <p class="texto">${foto.explanation}</p>`;
}

function mostrarErro(mensagem) {
  resultado.innerHTML = `<p class="estado">🛸 Houston, temos um problema: ${mensagem}</p>`;
}

// 3. Data aleatória entre 16/06/1995 (primeira foto) e hoje
function dataAleatoria() {
  const inicio = new Date("1995-06-16").getTime();
  const fim = Date.now();
  const sorteada = new Date(inicio + Math.random() * (fim - inicio));
  return sorteada.toISOString().slice(0, 10);
}

// 4. Eventos
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  buscarFoto(campoData.value);
});

botaoSurpresa.addEventListener("click", () => {
  campoData.value = dataAleatoria();
  buscarFoto(campoData.value);
});

buscarFoto(hoje);
