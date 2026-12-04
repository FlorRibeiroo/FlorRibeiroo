// =========================================================
// 1. MENU DO CELULAR
// =========================================================

// Pegamos os elementos do HTML pelo id
const menuBotao = document.querySelector('#menuBotao');
const menu = document.querySelector('#menu');

// Quando clicar no botão ☰, abre ou fecha o menu
menuBotao.addEventListener('click', function () {
  menu.classList.toggle('aberto'); // toggle = coloca a classe se não tem, tira se já tem

  // Avisamos aos leitores de tela se o menu está aberto
  const estaAberto = menu.classList.contains('aberto');
  menuBotao.setAttribute('aria-expanded', estaAberto);
});

// Ao clicar em um link, o menu fecha sozinho
const links = document.querySelectorAll('.menu a');
links.forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('aberto');
  });
});

// =========================================================
// 2. TEMA CLARO E ESCURO
// =========================================================

const temaBotao = document.querySelector('#temaBotao');

// localStorage guarda a escolha no navegador, mesmo se fechar a página
if (localStorage.getItem('tema') === 'escuro') {
  document.body.classList.add('escuro');
  temaBotao.textContent = '☀️';
}

temaBotao.addEventListener('click', function () {
  document.body.classList.toggle('escuro');

  if (document.body.classList.contains('escuro')) {
    temaBotao.textContent = '☀️';
    localStorage.setItem('tema', 'escuro');
  } else {
    temaBotao.textContent = '🌙';
    localStorage.setItem('tema', 'claro');
  }
});

// =========================================================
// 3. ANO AUTOMÁTICO NO RODAPÉ
// =========================================================

const ano = new Date().getFullYear(); // pega o ano de hoje
document.querySelector('#ano').textContent = ano;

// =========================================================
// 4. CÉU ESTRELADO ANIMADO (canvas)
// O <canvas> é um "quadro em branco" onde o JavaScript desenha.
// =========================================================

const ceu = document.querySelector('#ceu');
const pincel = ceu.getContext('2d'); // o "pincel" que desenha em 2D
let estrelas = [];

// Pergunta ao sistema se a pessoa prefere menos movimento
const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ajusta o tamanho do quadro à tela e cria as estrelas
function prepararCeu() {
  ceu.width = window.innerWidth;
  ceu.height = window.innerHeight;

  // Quantidade de estrelas proporcional ao tamanho da tela
  const quantidade = Math.floor((ceu.width * ceu.height) / 9000);
  estrelas = [];

  for (let i = 0; i < quantidade; i++) {
    // Cada estrela é um objeto com posição, tamanho, brilho e velocidade
    estrelas.push({
      x: Math.random() * ceu.width,       // Math.random() sorteia um número entre 0 e 1
      y: Math.random() * ceu.height,
      raio: Math.random() * 1.6 + 0.3,
      brilho: Math.random(),
      piscar: Math.random() * 0.02 + 0.005,
      velocidade: Math.random() * 0.15 + 0.02,
    });
  }
}

// Estrela cadente: aparece de vez em quando
let cadente = null;

function criarCadente() {
  cadente = {
    x: Math.random() * ceu.width * 0.7,
    y: Math.random() * ceu.height * 0.3,
    vida: 1, // começa com brilho total e vai sumindo
  };
}

// Desenha um "quadro" da animação
function desenhar() {
  pincel.clearRect(0, 0, ceu.width, ceu.height); // apaga o quadro anterior

  // No tema escuro as estrelas são brancas; no claro, azul-escuras e mais suaves
  const escuro = document.body.classList.contains('escuro');
  const cor = escuro ? '255, 255, 255' : '37, 82, 184';
  const forca = escuro ? 1 : 0.35;

  for (const estrela of estrelas) {
    // Faz a estrela "piscar": o brilho sobe e desce
    estrela.brilho += estrela.piscar;
    if (estrela.brilho > 1 || estrela.brilho < 0.1) estrela.piscar *= -1;

    // Faz a estrela subir bem devagar; quando sai da tela, volta por baixo
    estrela.y -= estrela.velocidade;
    if (estrela.y < 0) estrela.y = ceu.height;

    pincel.beginPath();
    pincel.arc(estrela.x, estrela.y, estrela.raio, 0, Math.PI * 2); // desenha um círculo
    pincel.fillStyle = `rgba(${cor}, ${estrela.brilho * forca})`;
    pincel.fill();
  }

  // Estrela cadente: uma linha que anda na diagonal e vai apagando
  if (cadente) {
    pincel.beginPath();
    pincel.moveTo(cadente.x, cadente.y);
    pincel.lineTo(cadente.x - 80, cadente.y - 40);
    pincel.strokeStyle = `rgba(${cor}, ${cadente.vida * forca})`;
    pincel.lineWidth = 2;
    pincel.stroke();

    cadente.x += 9;
    cadente.y += 4.5;
    cadente.vida -= 0.02;
    if (cadente.vida <= 0) cadente = null;
  } else if (Math.random() < 0.004) {
    criarCadente(); // chance pequena de nascer uma nova a cada quadro
  }

  // Pede ao navegador para chamar "desenhar" de novo no próximo quadro (~60 vezes por segundo)
  if (!menosMovimento) requestAnimationFrame(desenhar);
}

prepararCeu();
desenhar();
window.addEventListener('resize', prepararCeu); // refaz o céu se a janela mudar de tamanho

// =========================================================
// 5. REVELAR AO ROLAR
// O IntersectionObserver "vigia" quando um elemento entra na tela.
// =========================================================

const vigia = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel'); // o CSS faz o elemento aparecer suavemente
      vigia.unobserve(entrada.target);         // depois de aparecer, para de vigiar
    }
  });
}, { threshold: 0.15 }); // dispara quando 15% do elemento estiver visível

document.querySelectorAll('.revelar').forEach(function (elemento) {
  vigia.observe(elemento);
});
