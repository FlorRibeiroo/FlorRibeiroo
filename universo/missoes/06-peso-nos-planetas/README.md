# ⚖️ Missão 06 · Seu Peso em Outros Planetas

> **Conteúdo:** arrays de objetos, `map()`, funções com `return`, `if`, template strings, `toFixed()`
> **Tempo sugerido:** 1 aula (2 h) · **Nível:** iniciante/intermediário em JavaScript

## 🎯 Sua missão

Crie uma calculadora que mostra quanto a balança marcaria em cada planeta do Sistema Solar.

## 🔬 A ciência por trás

A balança mede a força com que o planeta te puxa (a gravidade). Em Marte, a gravidade é 38% da da Terra. Então, quem pesa 60 kg aqui veria **60 × 0,38 = 22,8 kg** lá.

| Astro | Gravidade (Terra = 1) |
|---|---|
| Mercúrio | 0,38 |
| Vênus | 0,90 |
| Lua | 0,17 |
| Marte | 0,38 |
| Júpiter | 2,53 |
| Saturno | 1,06 |
| Urano | 0,90 |
| Netuno | 1,14 |

## ✅ Requisitos

1. Guarde os planetas em um **array de objetos** (`{ nome, gravidade, cor }`).
2. Crie a função `calcularPeso(peso, gravidade)` que **retorna** o resultado.
3. Use `map()` para gerar um cartão para cada planeta.
4. Mostre o resultado com 1 casa decimal e vírgula (dica: `toFixed(1)` e `replace(".", ",")`).
5. Use um `<form>` com `preventDefault()` no evento `submit`.

## 🌟 Desafios extras

- Uma frase diferente para cada faixa de resultado ("Dá para pular bem alto!").
- Ordene os cartões do mais leve para o mais pesado com `sort()`.
- Use `grid-template-columns: repeat(auto-fill, minmax(190px, 1fr))` e veja a grade se ajustar sozinha.

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| Array de objetos bem estruturado | 2 |
| Função com `return` correta | 2 |
| Cartões gerados com `map()` | 3 |
| Formatação do número em PT-BR | 1 |
| Layout responsivo | 2 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/06-peso-nos-planetas/)
