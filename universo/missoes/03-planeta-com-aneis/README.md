# 🪐 Missão 03 · Planeta com Anéis em CSS

> **Conteúdo:** `border-radius`, `radial-gradient`, `::before` e `::after`, `transform`, `@keyframes`
> **Tempo sugerido:** 1 aula (2 h) · **Nível:** iniciante/intermediário

## 🎯 Sua missão

Desenhe planetas usando **apenas CSS**. Na parte 1, um Saturno com anéis. Na parte 2, um mini sistema solar em movimento.

## ✅ Requisitos

**Parte 1 · Saturno**
1. Um `<div>` redondo (`border-radius: 50%`) com `radial-gradient` para dar volume.
2. Uma sombra interna (`box-shadow: inset ...`) para o lado escuro do planeta.
3. O anel feito com `::before` e `::after` (lembre: precisa de `content: ""`). Dica: quem vem antes no HTML é pintado atrás.

**Parte 2 · Órbitas**
4. Um Sol no centro com brilho (`box-shadow` com cor clara).
5. Pelo menos **3 órbitas** girando em velocidades diferentes (`animation-duration`).

## 🧠 Dica de ouro

Para o planeta girar em volta do Sol, **não anime o planeta**: anime a **órbita** inteira e deixe o planeta "grudado" na borda dela. Quando a órbita gira, o planeta vai junto.

```css
.orbita { border-radius: 50%; animation: girar 8s linear infinite; }
@keyframes girar { to { transform: rotate(360deg); } }
```

## 🌟 Desafios extras

- Faça o anel passar **por trás e pela frente** do planeta (dica: ordem das camadas e `clip-path`).
- Coloque uma Lua girando em volta de um dos planetas (uma órbita dentro da outra!).
- Pause tudo quando o mouse passar por cima: `animation-play-state: paused`.

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| Planeta com volume (degradê + sombra) | 3 |
| Anel com pseudo-elemento | 3 |
| 3 órbitas animadas em velocidades diferentes | 3 |
| Criatividade | 1 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/03-planeta-com-aneis/)
