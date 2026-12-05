# ✨ Missão 02 · Céu Estrelado em CSS puro

> **Conteúdo:** `box-shadow`, degradês, `position: fixed` e `@keyframes`
> **Tempo sugerido:** 1 aula (2 h) · **Nível:** iniciante

## 🎯 Sua missão

Crie um céu estrelado **sem nenhuma imagem e sem JavaScript**. Só HTML e CSS.

## 🧠 O truque

Um `<div>` de 1px de largura vira **muitas estrelas** com `box-shadow`, porque ele aceita uma lista de sombras:

```css
.estrelas {
  width: 1px;
  height: 1px;
  box-shadow: 10vw 20vh #fff, 50vw 40vh #fff, 80vw 10vh #fff; /* 3 estrelas! */
}
```

`vw` e `vh` são porcentagens da largura e da altura da tela. Assim as estrelas se espalham em qualquer tamanho de tela.

## ✅ Requisitos

1. Fundo com `linear-gradient` (escuro em cima, mais claro no horizonte).
2. Pelo menos **2 camadas** de estrelas com tamanhos diferentes, feitas com `box-shadow`.
3. Uma animação `@keyframes` que faça as estrelas piscarem (mudando a `opacity`).
4. Um título centralizado com Grid (`display: grid; place-content: center;`).

## 🌟 Desafios extras

- Crie **estrelas cadentes** com uma linha em degradê e `transform: translateX()`.
- Use `animation-delay` para cada estrela cadente aparecer em um momento.
- Respeite quem pede menos movimento: `@media (prefers-reduced-motion: reduce)`.
- Desenhe uma **constelação** que você conhece. Que tal a Ema, da astronomia Tupi-Guarani, ou o Cruzeiro do Sul?

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| Céu com degradê e 2+ camadas de estrelas | 4 |
| Animação com `@keyframes` funcionando | 3 |
| Título centralizado e responsivo | 2 |
| Criatividade | 1 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/02-ceu-estrelado/)
