# 🚀 Missão 05 · Contagem Regressiva

> **Conteúdo:** variáveis, funções, `addEventListener`, `setInterval`/`clearInterval`, `classList`
> **Tempo sugerido:** 1 aula (2 h) · **Nível:** iniciante em JavaScript

## 🎯 Sua missão

Programe a **base de lançamento**: a pessoa escolhe de quantos segundos quer contar, aperta "Iniciar" e o foguete decola quando chegar a zero.

## ✅ Requisitos

1. Um campo `type="number"` para escolher o início da contagem (entre 3 e 60).
2. Um botão **Iniciar** e um botão **Abortar**.
3. A contagem diminui 1 por segundo com `setInterval`.
4. Ao chegar a 0, pare com `clearInterval` e adicione a classe `decolou` ao foguete (`classList.add`).
5. **Abortar** para a contagem e volta tudo ao início.
6. Valide o número: se for menor que 3 ou maior que 60, mostre uma mensagem de aviso.

## 🧠 Dica de ouro

```js
let cronometro = setInterval(() => {
  console.log("passou 1 segundo");
}, 1000);

clearInterval(cronometro); // para tudo
```

Guarde o retorno do `setInterval` numa variável: sem ela, você não consegue parar a contagem!

## 🌟 Desafios extras

- Desabilite o botão Iniciar durante a contagem (`botao.disabled = true`) para ninguém clicar duas vezes.
- Faça o foguete tremer nos últimos 3 segundos (classe com `@keyframes`).
- Toque um som na decolagem com `new Audio("arquivo.mp3").play()`.

## 📏 Avaliação

| Critério | Pontos |
|---|---|
| Contagem funcionando com `setInterval` | 3 |
| Decolagem com troca de classe CSS | 2 |
| Botão Abortar funcionando | 2 |
| Validação do campo | 2 |
| Código organizado e comentado | 1 |

👀 [Ver a demonstração](https://florribeiroo.github.io/FlorRibeiroo/universo/missoes/05-contagem-regressiva/)
