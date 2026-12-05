# 🛰️ Missão 04 · Painel da Nave

> **Conteúdo:** CSS Grid (`grid-template-areas`), Flexbox, media queries, *mobile first*
> **Tempo sugerido:** 2 aulas (4 h) · **Nível:** intermediário

## 🎯 Sua missão

Monte o **painel de controle** de uma nave espacial que funcione bem no celular, no tablet e no computador.

## ✅ Requisitos

1. Pelo menos **6 blocos**: título, radar, combustível, velocidade, tripulação e diário de bordo.
2. Use `display: grid` com `grid-template-areas` para posicionar os blocos.
3. **Mobile first**: escreva primeiro o layout de 1 coluna e depois use `@media (min-width: ...)` para 2 e 4 colunas.
4. Use **Flexbox** em pelo menos um lugar (ex.: a barra de status com as luzes).
5. Use a tag `<meter>` para o combustível.

## 🧠 Dica de ouro

Com `grid-template-areas` você "desenha" o layout com palavras:

```css
grid-template-areas:
  "titulo  titulo"
  "mapa    combustivel"
  "mapa    velocidade";
```

Repetir o nome em células vizinhas faz o bloco ocupar mais espaço.

## 🌟 Desafios extras

- Faça um radar animado com `conic-gradient` e `rotate`.
- Faça a luz amarela piscar com `@keyframes`.
- Teste no DevTools (F12 → ícone de celular) em 3 tamanhos e tire prints.

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| Layout com Grid e áreas nomeadas | 3 |
| Responsivo em 3 tamanhos (mobile first) | 3 |
| Uso correto de Flexbox | 2 |
| Capricho e criatividade | 2 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/04-painel-da-nave/)
