# 🚀 Missão 01 · Cartão de Embarque

> **Conteúdo:** HTML semântico, formulários e acessibilidade
> **Tempo sugerido:** 1 aula (2 h) · **Nível:** iniciante

## 🎯 Sua missão

A Estação Orbital Recife vai abrir as viagens espaciais e precisa de um **formulário de embarque**. Crie a página onde a pessoa passageira informa seus dados e escolhe o destino.

## ✅ Requisitos (o mínimo para cumprir a missão)

1. Um arquivo `index.html` com `<!DOCTYPE html>`, `lang="pt-BR"` e `<meta charset="UTF-8">`.
2. Use as tags semânticas `<header>`, `<main>` e `<form>`.
3. Campos obrigatórios (`required`):
   - nome completo (`type="text"`);
   - idade (`type="number"` com `min` e `max`);
   - planeta de destino (`<select>` com pelo menos 4 opções);
   - classe da cabine (3 botões `type="radio"` com o mesmo `name`).
4. **Todo campo tem um `<label>`** ligado a ele (`for` do label = `id` do campo).
5. Agrupe os campos com `<fieldset>` e `<legend>`.
6. Um botão `type="submit"`.

## 🪜 Passo a passo

1. Crie a pasta `missao-01` e, dentro dela, o `index.html`. No VS Code, digite `!` e aperte `Enter` para ganhar o esqueleto do HTML.
2. Escreva primeiro **só o HTML**, sem estilo. Teste: o formulário já funciona e o navegador já reclama se faltar algum campo!
3. Navegue pela página **só com a tecla Tab**. Consegue preencher tudo sem o mouse? Isso é acessibilidade.
4. Crie o `style.css` e deixe o cartão com a cara do espaço (pode se inspirar na demonstração).

## 🌟 Desafios extras

- Use `:user-invalid` no CSS para deixar a borda vermelha só depois que a pessoa errar.
- Com JavaScript, mostre um "bilhete" com os dados quando o formulário for enviado (dica: `FormData`).
- Adicione o campo "data da viagem" (`type="date"`) que não aceite datas no passado (`min`).

## 📏 Como a missão será avaliada

| Critério | Pontos |
|---|---|
| Estrutura HTML correta e semântica | 3 |
| Todos os campos com `<label>` e `required` | 3 |
| Navegável só pelo teclado | 2 |
| Capricho visual (CSS) | 2 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/01-cartao-de-embarque/)
