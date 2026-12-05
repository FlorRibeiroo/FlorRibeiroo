# 🔭 Missão 08 · Foto Astronômica do Dia (API da NASA)

> **Conteúdo:** `fetch`, `async`/`await`, JSON, `try`/`catch`/`finally`, estados de carregamento e erro
> **Tempo sugerido:** 2 aulas (4 h) · **Nível:** intermediário em JavaScript

## 🎯 Sua missão

Use a API gratuita **APOD** (*Astronomy Picture of the Day*) da NASA para mostrar a foto do universo de qualquer dia desde 16/06/1995.

## 🔑 Antes de começar

1. Entre em <https://api.nasa.gov> e gere sua chave grátis (só precisa de nome e e-mail).
2. Enquanto a chave não chega, use `DEMO_KEY`. Ela funciona, mas tem limite de pedidos por hora. Numa turma inteira, o limite acaba rápido!

Teste o endereço direto no navegador antes de programar:

```
https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=2024-04-08
```

Você vai ver um **JSON** com `title`, `date`, `explanation`, `url` e `media_type`.

## ✅ Requisitos

1. Um `<input type="date">` com `min="1995-06-16"` e `max` igual a hoje.
2. Uma função `async` que usa `await fetch(...)` e `await resposta.json()`.
3. Trate os **três estados**: carregando, sucesso e erro (`try`/`catch`).
4. Confira `resposta.ok` (o `fetch` não dá erro sozinho quando a API responde 404 ou 429).
5. Se `media_type` for `"video"`, mostre um `<iframe>` em vez de `<img>`.
6. Mostre a data no formato brasileiro (DD/MM/AAAA).

## 🌟 Desafios extras

- Botão "🎲 Surpresa" que busca uma data aleatória.
- Esqueleto de carregamento animado (o "brilho" que passa enquanto a foto não chega).
- Galeria com os últimos 7 dias (a API aceita `start_date` e `end_date`).
- O texto vem em inglês: discuta com a turma por que a maioria das APIs e documentações é em inglês e como isso afeta quem aprende programação no Brasil.

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| `fetch` com `async`/`await` funcionando | 3 |
| Estados de carregando, sucesso e erro | 3 |
| Tratamento de vídeo e de data em PT-BR | 2 |
| Layout e acessibilidade (`alt` na imagem) | 2 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/08-foto-astronomica-do-dia/)
