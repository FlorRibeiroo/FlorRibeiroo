# ❓ Missão 07 · Quiz do Sistema Solar

> **Conteúdo:** estado da aplicação, `createElement`, `forEach`, `classList`, `localStorage`
> **Tempo sugerido:** 2 aulas (4 h) · **Nível:** intermediário em JavaScript

## 🎯 Sua missão

Crie um quiz com perguntas sobre o espaço. Ele mostra uma pergunta por vez, diz se a resposta está certa, conta os pontos e guarda o **recorde** no navegador.

## ✅ Requisitos

1. Pelo menos **6 perguntas** em um array de objetos `{ texto, opcoes, certa, explicacao }`.
2. Os botões das opções são criados com `document.createElement("button")`.
3. Ao responder: pinte a certa de verde e a errada de vermelho (`classList.add`) e trave os botões.
4. Mostre a pontuação e uma barra de progresso.
5. Guarde o recorde com `localStorage.setItem` e leia com `localStorage.getItem`.
6. Inclua pelo menos **1 pergunta sobre a astronomia de um povo indígena ou africano** (pesquise!).

## 🧠 Dica de ouro

Pense no jogo como uma **máquina de estados**: as variáveis `atual` e `pontos` dizem onde estamos. Toda vez que elas mudam, chame `mostrarPergunta()` para redesenhar a tela. É a mesma ideia que o React usa!

## 🌟 Desafios extras

- Embaralhe as perguntas a cada jogo (pesquise "Fisher-Yates").
- Adicione um cronômetro de 15 segundos por pergunta.
- Teste só com o teclado: dá para jogar inteiro sem o mouse?

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| Perguntas em array de objetos | 2 |
| Fluxo completo (responder, próxima, final) | 3 |
| Feedback visual de certo/errado | 2 |
| Recorde com `localStorage` | 2 |
| Pergunta sobre astronomia de povos originários ou africanos | 1 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/07-quiz-do-sistema-solar/)
