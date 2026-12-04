# Passo 05 · Layout com Flexbox e Grid

## Flexbox: coisas em **uma linha**
Perfeito para o cabeçalho (logo de um lado, menu do outro):
```css
header {
  display: flex;
  justify-content: space-between; /* espalha na horizontal */
  align-items: center;            /* centraliza na vertical */
  padding: 1rem 1.5rem;
}

nav {
  display: flex;
  gap: 1.5rem;                    /* espaço entre os links */
}
```

| Propriedade | Valores comuns |
|---|---|
| `justify-content` | `flex-start`, `center`, `space-between`, `space-around` |
| `align-items` | `flex-start`, `center`, `flex-end` |
| `flex-direction` | `row` (linha) ou `column` (coluna) |
| `flex-wrap: wrap` | Se não couber, quebra para a linha de baixo |

🎮 Treine jogando: https://flexboxfroggy.com/#pt-br

## Grid: coisas em **linhas e colunas**
Para a seção de início (texto + foto):
```css
#inicio {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr; /* duas colunas: texto maior */
  gap: 3rem;
  align-items: center;
}
```
`fr` quer dizer "fração do espaço que sobra".

Para os cards, um truque que funciona em qualquer tela:
```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.5rem;
}

.card {
  background: #f3f4f8;
  padding: 1.5rem;
  border-radius: 12px;
}
```
Lendo em voz alta: "repita quantas colunas couberem, cada uma com **no mínimo 230px** e no máximo uma fração do espaço".

🎮 Treine jogando: https://cssgridgarden.com/#pt-br

## Centralizar as seções
```css
section {
  max-width: 1100px;  /* não fica larga demais em telas grandes */
  margin: 0 auto;     /* "auto" nas laterais centraliza */
  padding: 4rem 1.5rem;
}
```

➡️ Próximo: [Passo 06](06-responsividade.md)
