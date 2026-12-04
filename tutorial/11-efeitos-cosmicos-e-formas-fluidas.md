# Passo 11 · Efeitos cósmicos e formas fluidas ✨🪐

Agora a parte mais divertida: dar **personalidade** ao portfólio com fotos circulares, formas que parecem líquidas, um anel colorido que gira e um céu estrelado animado.

> 🎨 **De onde vêm essas ideias?** São técnicas muito usadas em portfólios criativos. Para se inspirar e testar:
> - Gerador de formas fluidas: https://9elements.github.io/fancy-border-radius/
> - Gerador de "blobs" (bolhas): https://www.blobmaker.app/
> - Galeria de efeitos em CSS e JS: https://codepen.io/ (procure por *starfield*, *blob animation*, *conic gradient ring*)
> - Guia de animações: https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_animations/Using_CSS_animations

---

## 1. Foto circular

No HTML, coloque a foto dentro de uma "órbita":
```html
<div class="foto-orbita">
  <div class="forma-fluida" aria-hidden="true"></div>
  <div class="anel" aria-hidden="true"></div>
  <img class="hero-foto" src="img/foto.jpg" alt="Sua foto sorrindo">
  <span class="planeta" aria-hidden="true"></span>
</div>
```
`aria-hidden="true"` avisa ao leitor de tela: "isto é só enfeite, pode pular".

No CSS:
```css
.foto-orbita {
  position: relative;   /* vira a "referência" para os filhos */
  width: min(380px, 80vw);
  aspect-ratio: 1;      /* quadrado perfeito */
}

.hero-foto {
  position: absolute;
  inset: 8%;            /* 8% de distância de cada lado */
  width: 84%;
  height: 84%;
  border-radius: 50%;   /* ⭕ o segredo do círculo! */
  object-fit: cover;    /* preenche sem esticar o rosto */
}
```

> 💡 `position: relative` no pai + `position: absolute` nos filhos = os filhos ficam **empilhados** uns sobre os outros, dentro do pai. É assim que montamos camadas.

## 2. Anel colorido que gira 🌈

```css
.anel {
  position: absolute;
  inset: 3%;
  border-radius: 50%;
  background: conic-gradient(red, gold, green, blue, red);
  animation: girar 12s linear infinite;
}

@keyframes girar {
  to { transform: rotate(360deg); }
}
```
- `conic-gradient` distribui as cores em volta de um centro, como fatias de pizza.
- `@keyframes` é o **roteiro** da animação. `girar` vai até 360 graus (uma volta).
- `animation: girar 12s linear infinite` quer dizer: use o roteiro `girar`, em 12 segundos, com velocidade constante, para sempre.

Como a foto fica **por cima** do anel e é um pouco menor, só a borda colorida aparece.

## 3. Forma fluida (blob) 💧

O `border-radius` aceita **8 valores**. Com eles, um quadrado vira uma bolha irregular:
```css
.forma-fluida {
  position: absolute;
  inset: -6%;
  background: linear-gradient(135deg, #7b5cff, #2552b8, #c8233a);
  opacity: 0.35;
  filter: blur(8px);   /* bordas suaves */
  border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
  animation: fluir 9s ease-in-out infinite alternate;
}

@keyframes fluir {
  0%   { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; }
  50%  { border-radius: 70% 30% 46% 54% / 30% 39% 61% 70%; }
  100% { border-radius: 30% 70% 38% 62% / 63% 38% 62% 37%; }
}
```
- Os 4 primeiros valores são as curvas **horizontais** dos cantos; os 4 depois da `/` são as **verticais**.
- `alternate` faz a animação ir e voltar, como respiração.
- 👉 Crie as suas formas no [gerador](https://9elements.github.io/fancy-border-radius/) e cole os valores.

## 4. Planetinha em órbita 🪐

```css
.planeta {
  position: absolute;
  inset: 0;
  animation: girar 8s linear infinite;   /* reaproveita o mesmo roteiro! */
}

.planeta::before {
  content: "";
  position: absolute;
  top: 2%;
  left: 50%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, white, gold);
  box-shadow: 0 0 18px gold;   /* brilho em volta */
}
```
Truque: a **caixa inteira** gira, e a bolinha está presa na borda de cima. Resultado: ela dá a volta na foto.

## 5. Bolhas de luz no fundo 🌌

```html
<div class="orbe orbe-1" aria-hidden="true"></div>
<div class="orbe orbe-2" aria-hidden="true"></div>
```
```css
.orbe {
  position: fixed;          /* não se mexe quando a página rola */
  border-radius: 50%;
  filter: blur(60px);       /* vira uma nuvem de luz */
  opacity: 0.25;
  z-index: -1;              /* vai para trás de tudo */
  animation: flutuar 18s ease-in-out infinite alternate;
}
.orbe-1 { width: 320px; height: 320px; background: #7b5cff; top: 10%; left: -80px; }
.orbe-2 { width: 260px; height: 260px; background: #c8233a; bottom: 5%; right: -60px; }

@keyframes flutuar {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(60px, -40px) scale(1.15); }
}
```

## 6. Céu estrelado com `<canvas>` ⭐

O `<canvas>` é um **quadro em branco** onde o JavaScript desenha. Coloque logo depois de `<body>`:
```html
<canvas id="ceu" aria-hidden="true"></canvas>
```
```css
#ceu {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}
```
No JavaScript, a ideia é:
1. **Criar** uma lista de estrelas com posição e brilho sorteados (`Math.random()`).
2. **Desenhar** cada estrela como um circulozinho (`arc`).
3. **Mudar** um pouquinho o brilho e a posição.
4. **Repetir** o desenho uns 60 vezes por segundo com `requestAnimationFrame`.

```js
const ceu = document.querySelector('#ceu');
const pincel = ceu.getContext('2d');
ceu.width = window.innerWidth;
ceu.height = window.innerHeight;

// 1. Criar 150 estrelas
const estrelas = [];
for (let i = 0; i < 150; i++) {
  estrelas.push({
    x: Math.random() * ceu.width,
    y: Math.random() * ceu.height,
    raio: Math.random() * 1.6 + 0.3,
    brilho: Math.random(),
    piscar: 0.01,
  });
}

function desenhar() {
  pincel.clearRect(0, 0, ceu.width, ceu.height);   // apaga o quadro anterior

  for (const estrela of estrelas) {
    // 3. Muda o brilho: quando passa de 1 ou de 0.1, inverte a direção
    estrela.brilho += estrela.piscar;
    if (estrela.brilho > 1 || estrela.brilho < 0.1) estrela.piscar *= -1;

    // 2. Desenha o círculo
    pincel.beginPath();
    pincel.arc(estrela.x, estrela.y, estrela.raio, 0, Math.PI * 2);
    pincel.fillStyle = `rgba(255, 255, 255, ${estrela.brilho})`;
    pincel.fill();
  }

  requestAnimationFrame(desenhar);   // 4. Repete no próximo quadro
}

desenhar();
```
No [script.js do portfólio](../js/script.js) tem também a **estrela cadente** e as estrelas que sobem devagar. Leia os comentários!

## 7. Aparecer ao rolar a página 🌠

```css
.revelar {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s, transform 0.8s;
}
.revelar.visivel {
  opacity: 1;
  transform: none;
}
```
```js
const vigia = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
    }
  });
});

document.querySelectorAll('.revelar').forEach(function (el) {
  vigia.observe(el);
});
```
O `IntersectionObserver` é um "vigia": avisa quando o elemento **entra na tela**. Coloque `class="revelar"` nos cards e nas seções.

## 8. ⚠️ Cuidado com quem sente enjoo com movimento

Algumas pessoas sentem tontura com animações. Elas podem ativar no celular ou no computador a opção **"reduzir movimento"**. Respeite essa escolha:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
```
Animação bonita é animação que **inclui**. 💜

## 🏆 Desafios
- [ ] Mude as cores do anel para as cores da sua cidade ou do seu time
- [ ] Faça a bolha mudar de cor com `@keyframes` usando `background`
- [ ] Faça as estrelas seguirem o mouse (dica: evento `mousemove`)
- [ ] Crie uma constelação ligando estrelas próximas com `lineTo`

⬅️ [Passo 10](10-publicar-no-github-pages.md) · [Voltar ao início](README.md)
