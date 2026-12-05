/* =========================================================
   SISTEMA SOLAR 3D · JavaScript
   Roteiro do arquivo:
     1. Importar o Three.js
     2. Dados dos astros (um array de objetos!)
     3. Montar a cena: renderizador, câmera, luz e controles
     4. Texturas feitas com código (sem baixar imagens)
     5. Criar o Sol, os planetas, as órbitas e a Lua
     6. Interação: mouse, toque, teclado e painel
     7. Animação: o "loop" que redesenha a cena 60x por segundo
   ========================================================= */

// 1. IMPORTAÇÕES -------------------------------------------------
// "three" e "three/addons/" foram definidos no <script type="importmap"> do HTML
import * as THREE from "three";
import { OrbitControls } from "three/addons/OrbitControls.js";

// 2. DADOS DOS ASTROS --------------------------------------------
// Tamanhos e distâncias estão "fora de escala" (senão os planetas seriam
// pontinhos invisíveis!). Já os PERÍODOS (quanto tempo dura um ano) estão
// na proporção real: Netuno demora 165 vezes mais que a Terra para dar a volta.
const ASTROS = [
  {
    id: "sol", nome: "Sol", tipo: "Estrela", cor: "#ffb347",
    raio: 5, distancia: 0, periodoAnos: 0, giro: 0.05,
    dados: {
      "Diâmetro": "1,39 milhão de km",
      "Idade": "≈ 4,6 bilhões de anos",
      "Superfície": "≈ 5.500 °C",
      "Um giro": "≈ 25 dias (no equador)",
    },
    curiosidades: [
      "Guarda 99,8% de toda a massa do Sistema Solar.",
      "A luz do Sol leva cerca de 8 minutos e 20 segundos para chegar até nós.",
      "Caberiam mais de 1 milhão de planetas Terra dentro dele.",
    ],
    cultura: "Os Guarani usam o Kuaray Ra'anga, uma haste vertical (gnômon), para acompanhar a sombra do Sol e marcar solstícios, equinócios e o tempo certo de plantar.",
  },
  {
    id: "mercurio", nome: "Mercúrio", tipo: "Planeta rochoso", cor: "#a7a29c",
    raio: 0.55, distancia: 10, periodoAnos: 0.24, giro: 0.01, textura: "rochoso",
    paleta: ["#8c8680", "#b3aea7", "#6d6862"],
    dados: {
      "Diâmetro": "4.879 km", "Distância do Sol": "58 milhões de km",
      "Um ano": "88 dias", "Um giro": "59 dias", "Luas": "0",
    },
    curiosidades: [
      "É o menor planeta e o mais próximo do Sol.",
      "A temperatura varia de −180 °C à noite a 430 °C de dia: quase não há atmosfera para segurar o calor.",
      "É o planeta mais rápido: dá a volta no Sol em só 88 dias.",
    ],
  },
  {
    id: "venus", nome: "Vênus", tipo: "Planeta rochoso", cor: "#e8c27a",
    raio: 0.95, distancia: 14, periodoAnos: 0.62, giro: -0.004, textura: "faixas",
    paleta: ["#d9a95b", "#f0d29a", "#c98f45"],
    dados: {
      "Diâmetro": "12.104 km", "Distância do Sol": "108 milhões de km",
      "Um ano": "225 dias", "Um giro": "243 dias", "Luas": "0",
    },
    curiosidades: [
      "É o planeta mais quente (≈ 465 °C), por causa de um efeito estufa fortíssimo.",
      "Gira ao contrário da maioria dos planetas: lá o Sol nasce no oeste.",
      "Um dia em Vênus é mais longo que o seu ano!",
    ],
  },
  {
    id: "terra", nome: "Terra", tipo: "Planeta rochoso", cor: "#4f9dff",
    raio: 1, distancia: 19, periodoAnos: 1, giro: 0.5, textura: "terra", inclinacao: 23.4,
    dados: {
      "Diâmetro": "12.742 km", "Distância do Sol": "150 milhões de km",
      "Um ano": "365,25 dias", "Um giro": "23 h 56 min", "Luas": "1",
    },
    curiosidades: [
      "É o único lugar conhecido com vida e água líquida na superfície.",
      "Cerca de 71% da superfície é coberta por água.",
      "A inclinação de 23,4° do eixo é o que cria as estações do ano.",
    ],
    cultura: "Para os Tupi-Guarani, a constelação da Ema (Guyra Nhandu), entre o Cruzeiro do Sul e o Escorpião, surge ao anoitecer em junho e anuncia o inverno no Sul e a estação seca no Norte.",
  },
  {
    id: "marte", nome: "Marte", tipo: "Planeta rochoso", cor: "#e2643d",
    raio: 0.75, distancia: 24, periodoAnos: 1.88, giro: 0.48, textura: "rochoso",
    paleta: ["#c1502e", "#e07a4f", "#8f3a22"], inclinacao: 25,
    dados: {
      "Diâmetro": "6.779 km", "Distância do Sol": "228 milhões de km",
      "Um ano": "687 dias", "Um giro": "24 h 37 min", "Luas": "2",
    },
    curiosidades: [
      "É vermelho por causa do óxido de ferro, a \"ferrugem\" do solo.",
      "Tem o maior vulcão do Sistema Solar: o Monte Olimpo, com cerca de 22 km de altura.",
      "Suas duas luas se chamam Fobos e Deimos.",
    ],
  },
  {
    id: "jupiter", nome: "Júpiter", tipo: "Gigante gasoso", cor: "#d8b48a",
    raio: 2.8, distancia: 34, periodoAnos: 11.86, giro: 1.2, textura: "faixas",
    paleta: ["#c9a27e", "#e8d3b5", "#a8754f", "#f2e6d3"], mancha: true,
    dados: {
      "Diâmetro": "139.820 km", "Distância do Sol": "778 milhões de km",
      "Um ano": "11,9 anos", "Um giro": "9 h 56 min", "Luas": "mais de 90",
    },
    curiosidades: [
      "É o maior planeta: caberiam mais de 1.300 Terras dentro dele.",
      "A Grande Mancha Vermelha é uma tempestade maior que a Terra, observada há séculos.",
      "Tem o dia mais curto do Sistema Solar: menos de 10 horas.",
    ],
  },
  {
    id: "saturno", nome: "Saturno", tipo: "Gigante gasoso", cor: "#e9d29a",
    raio: 2.4, distancia: 46, periodoAnos: 29.46, giro: 1.1, textura: "faixas",
    paleta: ["#e3c98f", "#f3e3b8", "#c7a76a"], aneis: true, inclinacao: 26.7,
    dados: {
      "Diâmetro": "116.460 km", "Distância do Sol": "1,4 bilhão de km",
      "Um ano": "29,5 anos", "Um giro": "10 h 34 min", "Luas": "mais de 270",
    },
    curiosidades: [
      "Seus anéis são feitos de bilhões de pedaços de gelo e rocha.",
      "É tão pouco denso que, numa banheira gigante, flutuaria na água.",
      "É o recordista de luas conhecidas no Sistema Solar.",
    ],
  },
  {
    id: "urano", nome: "Urano", tipo: "Gigante de gelo", cor: "#9fe3e8",
    raio: 1.6, distancia: 57, periodoAnos: 84, giro: -0.7, textura: "faixas",
    paleta: ["#9fe3e8", "#b9eef0", "#86cfd6"], inclinacao: 97.8,
    dados: {
      "Diâmetro": "50.724 km", "Distância do Sol": "2,9 bilhões de km",
      "Um ano": "84 anos", "Um giro": "17 h 14 min", "Luas": "quase 30",
    },
    curiosidades: [
      "Gira \"deitado\": seu eixo é inclinado quase 98°.",
      "A cor azul-esverdeada vem do gás metano na atmosfera.",
      "Foi o primeiro planeta descoberto com telescópio, em 1781.",
    ],
  },
  {
    id: "netuno", nome: "Netuno", tipo: "Gigante de gelo", cor: "#4b6cf0",
    raio: 1.55, distancia: 67, periodoAnos: 164.8, giro: 0.75, textura: "faixas",
    paleta: ["#3f5fe0", "#5d7ff5", "#2f47b8"], inclinacao: 28,
    dados: {
      "Diâmetro": "49.244 km", "Distância do Sol": "4,5 bilhões de km",
      "Um ano": "165 anos", "Um giro": "16 h 6 min", "Luas": "16",
    },
    curiosidades: [
      "Tem os ventos mais rápidos do Sistema Solar: mais de 2.000 km/h.",
      "Foi encontrado primeiro na matemática: cálculos previram onde ele estaria (1846).",
      "Desde que foi descoberto, completou só uma volta ao redor do Sol (em 2011).",
    ],
  },
];

// A Lua fica separada porque ela gira em volta da Terra, não do Sol
const LUA = {
  id: "lua", nome: "Lua", tipo: "Satélite natural da Terra", cor: "#d6d6d6",
  raio: 0.27, distancia: 2, periodoDias: 27.3,
  dados: {
    "Diâmetro": "3.474 km", "Distância da Terra": "384.400 km",
    "Ciclo de fases": "29,5 dias", "Gravidade": "1/6 da Terra",
  },
  curiosidades: [
    "Mostra sempre a mesma face para a Terra.",
    "Se afasta da Terra cerca de 3,8 cm por ano.",
    "Doze pessoas já caminharam na Lua, entre 1969 e 1972.",
  ],
  cultura: "Em 1612, o missionário Claude d'Abbeville registrou que os Tupinambá do Maranhão já relacionavam o movimento das marés às fases da Lua.",
};

// Quantos segundos a Terra leva para dar uma volta no Sol com velocidade 1
const SEGUNDOS_POR_ANO = 24;

// 3. MONTANDO A CENA ---------------------------------------------
const canvas = document.querySelector("#cena");
const aviso = document.querySelector("#aviso");

// Antes de tudo: o computador consegue desenhar 3D (WebGL)?
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
} catch (erro) {
  aviso.textContent = "Seu navegador não conseguiu ativar o 3D (WebGL). Tente outro navegador. 💜";
  throw erro; // para o script aqui
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // telas "retina" sem pesar demais
renderer.setSize(window.innerWidth, window.innerHeight);

// A cena é o "palco" onde colocamos todos os objetos
const cena = new THREE.Scene();

// Câmera de perspectiva: (ângulo de visão, proporção da tela, perto, longe)
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 2000);
const POSICAO_INICIAL = new THREE.Vector3(0, 48, 95);
camera.position.copy(POSICAO_INICIAL);

// OrbitControls: arrastar gira, rolar aproxima, botão direito arrasta
const controles = new OrbitControls(camera, canvas);
controles.enableDamping = true;   // movimento com "inércia", mais suave
controles.minDistance = 2;
controles.maxDistance = 300;

// Luz: uma lâmpada no centro (o Sol) + uma luz fraquinha geral para o lado
// escuro dos planetas não ficar totalmente preto
const luzDoSol = new THREE.PointLight(0xffffff, 3, 0, 0); // (cor, força, alcance, decaimento)
cena.add(luzDoSol);
cena.add(new THREE.AmbientLight(0xffffff, 0.12));

// 4. TEXTURAS FEITAS COM CÓDIGO ----------------------------------
// Em vez de baixar fotos dos planetas, pintamos cada textura em um
// <canvas> 2D invisível. Bom para treinar a Canvas API!

// Gerador de números "aleatórios" que sempre repete a mesma sequência
// (assim os planetas ficam iguais toda vez que a página abre)
function criarSorteio(semente) {
  return () => {
    semente = (semente * 16807) % 2147483647;
    return (semente - 1) / 2147483646;
  };
}

function criarTextura(astro, indice) {
  const largura = 512;
  const altura = 256;
  const tela = document.createElement("canvas");
  tela.width = largura;
  tela.height = altura;
  const pincel = tela.getContext("2d");
  const sorteio = criarSorteio(indice * 977 + 13);
  const paleta = astro.paleta || [astro.cor];

  if (astro.textura === "faixas") {
    // Gigantes gasosos: faixas horizontais com bordas onduladas
    for (let y = 0; y < altura; y += 4) {
      const cor = paleta[Math.floor((Math.sin(y * 0.09 + indice) + 1) * 0.5 * paleta.length) % paleta.length];
      pincel.fillStyle = cor;
      pincel.fillRect(0, y, largura, 4);
    }
    pincel.globalAlpha = 0.25;
    for (let i = 0; i < 260; i++) {
      pincel.fillStyle = paleta[Math.floor(sorteio() * paleta.length)];
      pincel.beginPath();
      pincel.ellipse(sorteio() * largura, sorteio() * altura, 20 + sorteio() * 60, 2 + sorteio() * 4, 0, 0, Math.PI * 2);
      pincel.fill();
    }
    pincel.globalAlpha = 1;
    if (astro.mancha) {
      // A Grande Mancha Vermelha de Júpiter
      pincel.fillStyle = "#b5523a";
      pincel.beginPath();
      pincel.ellipse(largura * 0.65, altura * 0.62, 34, 16, 0, 0, Math.PI * 2);
      pincel.fill();
    }
  } else if (astro.textura === "terra") {
    // Terra: oceano azul, continentes verdes e marrons, polos brancos
    pincel.fillStyle = "#1f5fbf";
    pincel.fillRect(0, 0, largura, altura);
    for (let i = 0; i < 70; i++) {
      pincel.fillStyle = sorteio() > 0.35 ? "#2f8f4e" : "#9c7a46";
      pincel.beginPath();
      pincel.arc(sorteio() * largura, altura * 0.15 + sorteio() * altura * 0.7, 6 + sorteio() * 22, 0, Math.PI * 2);
      pincel.fill();
    }
    pincel.fillStyle = "#f4f7fb";
    pincel.fillRect(0, 0, largura, 16);
    pincel.fillRect(0, altura - 16, largura, 16);
    pincel.globalAlpha = 0.35; // nuvens
    for (let i = 0; i < 90; i++) {
      pincel.fillStyle = "#ffffff";
      pincel.beginPath();
      pincel.ellipse(sorteio() * largura, sorteio() * altura, 10 + sorteio() * 30, 3 + sorteio() * 5, 0, 0, Math.PI * 2);
      pincel.fill();
    }
    pincel.globalAlpha = 1;
  } else {
    // Rochosos e Sol: cor de base + muitas manchinhas (crateras, poeira)
    pincel.fillStyle = paleta[0];
    pincel.fillRect(0, 0, largura, altura);
    for (let i = 0; i < 400; i++) {
      pincel.globalAlpha = 0.15 + sorteio() * 0.35;
      pincel.fillStyle = paleta[Math.floor(sorteio() * paleta.length)];
      pincel.beginPath();
      pincel.arc(sorteio() * largura, sorteio() * altura, 2 + sorteio() * 14, 0, Math.PI * 2);
      pincel.fill();
    }
    pincel.globalAlpha = 1;
  }

  const textura = new THREE.CanvasTexture(tela);
  textura.colorSpace = THREE.SRGBColorSpace; // cores fiéis ao que pintamos
  return textura;
}

// Brilho redondo (degradê do centro para a borda) usado no Sol
function criarBrilho(cor) {
  const tela = document.createElement("canvas");
  tela.width = tela.height = 256;
  const pincel = tela.getContext("2d");
  const degrade = pincel.createRadialGradient(128, 128, 0, 128, 128, 128);
  degrade.addColorStop(0, cor);
  degrade.addColorStop(0.25, cor + "aa");
  degrade.addColorStop(1, "#00000000");
  pincel.fillStyle = degrade;
  pincel.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(tela);
}

// 5. CRIANDO OS ASTROS -------------------------------------------
const clicaveis = [];   // tudo o que pode receber clique
const sistemas = [];    // cada planeta com sua órbita, para animar depois

// 5.1 Céu de estrelas: 4.000 pontinhos espalhados numa esfera enorme
function criarEstrelas() {
  const quantidade = 4000;
  const posicoes = new Float32Array(quantidade * 3); // x, y, z de cada estrela
  for (let i = 0; i < quantidade; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(400 + Math.random() * 500);
    posicoes.set([v.x, v.y, v.z], i * 3);
  }
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute("position", new THREE.BufferAttribute(posicoes, 3));
  const material = new THREE.PointsMaterial({ color: 0xffffff, size: 1.3, sizeAttenuation: false });
  cena.add(new THREE.Points(geometria, material));
}
criarEstrelas();

// 5.2 O Sol: usa MeshBasicMaterial, que NÃO depende de luz (ele É a luz)
const dadosSol = ASTROS[0];
const sol = new THREE.Mesh(
  new THREE.SphereGeometry(dadosSol.raio, 64, 64),
  new THREE.MeshBasicMaterial({
    map: criarTextura({ paleta: ["#ffb02e", "#ffd166", "#ff8c1a", "#fff0a8"] }, 0),
  })
);
sol.userData.astro = dadosSol;
cena.add(sol);
clicaveis.push(sol);

// Halo de luz em volta do Sol (um "sprite" sempre virado para a câmera)
const halo = new THREE.Sprite(new THREE.SpriteMaterial({
  map: criarBrilho("#ffb347"),
  blending: THREE.AdditiveBlending, // soma as cores: fica com cara de luz
  depthWrite: false,
}));
halo.scale.set(26, 26, 1);
sol.add(halo);
dadosSol.objeto = sol;

// 5.3 Planetas
ASTROS.slice(1).forEach((astro, i) => {
  // "sistema" = grupo que anda pela órbita (leva o planeta, os anéis e a Lua)
  const sistema = new THREE.Group();
  // "eixo" = grupo inclinado, para o planeta girar torto como na vida real
  const eixo = new THREE.Group();
  eixo.rotation.z = THREE.MathUtils.degToRad(astro.inclinacao || 0);
  sistema.add(eixo);

  const planeta = new THREE.Mesh(
    new THREE.SphereGeometry(astro.raio, 48, 48),
    new THREE.MeshStandardMaterial({ map: criarTextura(astro, i + 1), roughness: 0.9 })
  );
  planeta.userData.astro = astro;
  eixo.add(planeta);
  clicaveis.push(planeta);
  astro.objeto = planeta;

  // Anéis de Saturno: um "disco com furo" (RingGeometry)
  if (astro.aneis) {
    const geometria = new THREE.RingGeometry(astro.raio * 1.3, astro.raio * 2.3, 96);
    const material = new THREE.MeshBasicMaterial({
      map: criarTexturaAnel(), side: THREE.DoubleSide, transparent: true,
    });
    // Ajuste para a textura dos anéis ir de dentro para fora
    const pos = geometria.attributes.position;
    const uv = geometria.attributes.uv;
    for (let k = 0; k < pos.count; k++) {
      const r = Math.hypot(pos.getX(k), pos.getY(k));
      uv.setXY(k, (r - astro.raio * 1.3) / (astro.raio * 1.0), 0.5);
    }
    const anel = new THREE.Mesh(geometria, material);
    anel.rotation.x = -Math.PI / 2; // deita o anel
    eixo.add(anel);
  }

  // A Lua gira em volta da Terra
  if (astro.id === "terra") {
    const lua = new THREE.Mesh(
      new THREE.SphereGeometry(LUA.raio, 32, 32),
      new THREE.MeshStandardMaterial({ map: criarTextura({ paleta: ["#bdbdbd", "#9a9a9a", "#e0e0e0"] }, 99) })
    );
    lua.userData.astro = LUA;
    LUA.objeto = lua;
    clicaveis.push(lua);
    sistema.add(lua);
    sistema.userData.lua = lua;
  }

  // Órbita: um círculo de linhas finas
  const pontos = [];
  for (let a = 0; a <= 128; a++) {
    const angulo = (a / 128) * Math.PI * 2;
    pontos.push(new THREE.Vector3(Math.cos(angulo) * astro.distancia, 0, Math.sin(angulo) * astro.distancia));
  }
  const orbita = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(pontos),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 })
  );
  cena.add(orbita);

  cena.add(sistema);
  // Cada planeta começa num ponto diferente da órbita
  sistemas.push({ astro, sistema, planeta, orbita, angulo: i * 1.7 });
});

function criarTexturaAnel() {
  const tela = document.createElement("canvas");
  tela.width = 256;
  tela.height = 1;
  const pincel = tela.getContext("2d");
  for (let x = 0; x < 256; x++) {
    const transparencia = 0.25 + 0.6 * Math.abs(Math.sin(x * 0.15)) * (x > 150 && x < 165 ? 0.1 : 1);
    pincel.fillStyle = `rgba(230, 210, 160, ${transparencia})`;
    pincel.fillRect(x, 0, 1, 1);
  }
  const textura = new THREE.CanvasTexture(tela);
  textura.colorSpace = THREE.SRGBColorSpace;
  return textura;
}

// 6. INTERAÇÃO ---------------------------------------------------
const painel = document.querySelector("#painel");
const lista = document.querySelector("#listaAstros");
const etiquetaMouse = document.querySelector("#etiquetaMouse");
const botaoPausa = document.querySelector("#botaoPausa");
const controleVelocidade = document.querySelector("#velocidade");

let velocidade = 1;
let pausado = false;
let alvo = null;          // astro que a câmera está seguindo
let voando = false;       // a câmera está se aproximando do alvo?
let voltando = false;     // a câmera está voltando para a visão geral?

// Quem pediu "menos movimento" no sistema começa com tudo mais devagar
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  velocidade = 0.3;
  controleVelocidade.value = velocidade;
}

// 6.1 Monta a lista de botões a partir dos dados (sem escrever 10 botões à mão!)
const todos = [...ASTROS.slice(0, 4), LUA, ...ASTROS.slice(4)];
todos.forEach((astro) => {
  const item = document.createElement("li");
  const botao = document.createElement("button");
  botao.innerHTML = `<span class="bolinha" style="--cor:${astro.cor}"></span>${astro.nome}`;
  botao.dataset.id = astro.id;
  botao.addEventListener("click", () => selecionar(astro));
  item.append(botao);
  lista.append(item);
});

// 6.2 Escolher um astro: preenche o painel e manda a câmera até ele
function selecionar(astro) {
  alvo = astro;
  voando = true;
  voltando = false;

  document.querySelector("#painelTipo").textContent = astro.tipo;
  document.querySelector("#painelNome").textContent = astro.nome;

  // Dados em pares "nome: valor" dentro de uma lista de definições (<dl>)
  const dl = document.querySelector("#painelDados");
  dl.innerHTML = "";
  Object.entries(astro.dados).forEach(([rotulo, valor]) => {
    const bloco = document.createElement("div");
    bloco.innerHTML = `<dt>${rotulo}</dt><dd>${valor}</dd>`;
    dl.append(bloco);
  });

  const ul = document.querySelector("#painelCuriosidades");
  ul.innerHTML = "";
  astro.curiosidades.forEach((texto) => {
    const li = document.createElement("li");
    li.textContent = texto;
    ul.append(li);
  });
  // O céu também é cultura: saberes indígenas sobre o astro, quando houver
  if (astro.cultura) {
    const li = document.createElement("li");
    li.className = "cultura";
    li.textContent = astro.cultura;
    ul.append(li);
  }

  painel.hidden = false;
  ajustarEnquadramento();
  document.querySelectorAll(".astros button").forEach((b) => {
    b.setAttribute("aria-current", b.dataset.id === astro.id ? "true" : "false");
  });
}

function visaoGeral() {
  alvo = null;
  voando = false;
  voltando = true;
  painel.hidden = true;
  ajustarEnquadramento();
  document.querySelectorAll(".astros button").forEach((b) => b.setAttribute("aria-current", "false"));
}

// No celular o painel cobre a parte de baixo da tela. setViewOffset "empurra"
// a imagem para cima, e o planeta escolhido aparece acima do painel.
function ajustarEnquadramento() {
  const largura = window.innerWidth;
  const altura = window.innerHeight;
  if (largura <= 760 && !painel.hidden) {
    camera.setViewOffset(largura, altura, 0, altura * 0.28, largura, altura);
  } else {
    camera.clearViewOffset();
  }
}

document.querySelector("#fecharPainel").addEventListener("click", visaoGeral);
document.querySelector("#botaoVisaoGeral").addEventListener("click", visaoGeral);
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") visaoGeral();
});

botaoPausa.addEventListener("click", () => {
  pausado = !pausado;
  botaoPausa.textContent = pausado ? "▶ Continuar" : "⏸ Pausar";
  botaoPausa.setAttribute("aria-pressed", String(pausado));
});
controleVelocidade.addEventListener("input", () => {
  velocidade = Number(controleVelocidade.value);
});
document.querySelector("#mostrarOrbitas").addEventListener("change", (evento) => {
  sistemas.forEach((s) => (s.orbita.visible = evento.target.checked));
});

// 6.3 Raycaster: "lança um raio" da câmera, passando pelo mouse,
// e descobre em qual planeta ele bate
const raio = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function astroSobOMouse(evento) {
  // Converte a posição do mouse para coordenadas de -1 a 1
  mouse.x = (evento.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(evento.clientY / window.innerHeight) * 2 + 1;
  raio.setFromCamera(mouse, camera);
  const acertos = raio.intersectObjects(clicaveis, false);
  return acertos.length ? acertos[0].object.userData.astro : null;
}

canvas.addEventListener("pointermove", (evento) => {
  const astro = astroSobOMouse(evento);
  if (astro) {
    etiquetaMouse.textContent = astro.nome;
    etiquetaMouse.style.left = evento.clientX + "px";
    etiquetaMouse.style.top = evento.clientY + "px";
    etiquetaMouse.hidden = false;
    canvas.style.cursor = "pointer";
  } else {
    etiquetaMouse.hidden = true;
    canvas.style.cursor = "";
  }
});

// Só conta como clique se o mouse quase não se mexeu (senão era um "arrastar")
let inicioClique = null;
canvas.addEventListener("pointerdown", (e) => (inicioClique = { x: e.clientX, y: e.clientY }));
canvas.addEventListener("pointerup", (evento) => {
  if (!inicioClique) return;
  const andou = Math.hypot(evento.clientX - inicioClique.x, evento.clientY - inicioClique.y);
  inicioClique = null;
  if (andou > 6) return;
  const astro = astroSobOMouse(evento);
  if (astro) selecionar(astro);
});

// Quando a janela muda de tamanho, câmera e desenho se ajustam
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  ajustarEnquadramento();
});

// 7. ANIMAÇÃO ----------------------------------------------------
const relogio = new THREE.Clock();
const posicaoAlvo = new THREE.Vector3();
const alvoAnterior = new THREE.Vector3();
const ORIGEM = new THREE.Vector3();

function animar() {
  // "delta" = segundos desde o último quadro. Usar o tempo (e não os quadros)
  // deixa a velocidade igual em computadores rápidos e lentos.
  const delta = Math.min(relogio.getDelta(), 0.1);
  const passo = pausado ? 0 : delta * velocidade;

  // 7.1 Cada planeta anda na órbita e gira no próprio eixo
  sol.rotation.y += dadosSol.giro * passo;
  sistemas.forEach((s) => {
    s.angulo += (Math.PI * 2 * passo) / (SEGUNDOS_POR_ANO * s.astro.periodoAnos);
    s.sistema.position.set(Math.cos(s.angulo) * s.astro.distancia, 0, -Math.sin(s.angulo) * s.astro.distancia);
    s.planeta.rotation.y += s.astro.giro * passo * 2;

    const lua = s.sistema.userData.lua;
    if (lua) {
      const anguloLua = (s.angulo * 365.25) / LUA.periodoDias;
      lua.position.set(Math.cos(anguloLua) * LUA.distancia, 0, -Math.sin(anguloLua) * LUA.distancia);
    }
  });

  // 7.2 Câmera seguindo o astro escolhido
  if (alvo) {
    alvo.objeto.getWorldPosition(posicaoAlvo);
    alvoAnterior.copy(controles.target);
    controles.target.lerp(posicaoAlvo, 0.12);               // "lerp" = chegar aos pouquinhos
    camera.position.add(controles.target.clone().sub(alvoAnterior)); // a câmera acompanha

    if (voando) {
      const distanciaIdeal = alvo.raio * 5 + 2;
      const deslocamento = camera.position.clone().sub(controles.target);
      const novaDistancia = THREE.MathUtils.lerp(deslocamento.length(), distanciaIdeal, 0.06);
      camera.position.copy(controles.target).add(deslocamento.setLength(novaDistancia));
      if (Math.abs(novaDistancia - distanciaIdeal) < 0.05) voando = false;
    }
  } else if (voltando) {
    controles.target.lerp(ORIGEM, 0.06);
    camera.position.lerp(POSICAO_INICIAL, 0.06);
    if (camera.position.distanceTo(POSICAO_INICIAL) < 0.2) voltando = false;
  }

  controles.update();
  renderer.render(cena, camera);
  requestAnimationFrame(animar); // pede para desenhar o próximo quadro
}

aviso.remove(); // tudo pronto: some a mensagem "Ligando os motores…"
animar();

// Bônus: o endereço pode abrir direto num astro, ex.: .../sistema-solar/#saturno
const pedido = todos.find((astro) => "#" + astro.id === location.hash);
if (pedido) selecionar(pedido);
