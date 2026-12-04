# Passo 04 · Primeiros estilos com CSS

## 1. Crie e ligue o arquivo
Crie `css/style.css`. No `index.html`, dentro do `<head>`, antes de `</head>`:
```html
<link rel="stylesheet" href="css/style.css">
```

## 2. Como uma regra de CSS funciona
```css
seletor {
  propriedade: valor;
}
```
Exemplo: deixar todos os `h2` vermelhos:
```css
h2 {
  color: red;
}
```

| Seletor | Pega... |
|---|---|
| `h2` | todas as tags `h2` |
| `.card` | todos os elementos com `class="card"` |
| `#sobre` | o elemento com `id="sobre"` |
| `.menu a` | os links que estão **dentro** de `.menu` |
| `a:hover` | o link quando o mouse passa por cima |

## 3. Variáveis de cor
Guardamos as cores num lugar só. Se mudar aqui, muda no site inteiro:
```css
:root {
  --cor-principal: #c8233a;
  --cor-fundo: #ffffff;
  --cor-texto: #181b33;
}

body {
  background: var(--cor-fundo);
  color: var(--cor-texto);
}
```

## 4. Reset e base
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Inter", sans-serif;
  line-height: 1.6;
}

img {
  max-width: 100%;
}
```
- `margin` é o espaço **fora** da caixa; `padding` é o espaço **dentro**.
- `box-sizing: border-box` faz a borda e o padding contarem dentro do tamanho. Assim, as contas ficam mais fáceis.

## 5. Fontes do Google
Em https://fonts.google.com escolha uma fonte, clique em **Get embed code** e cole o `<link>` no `<head>`, **antes** do seu `style.css`.

## 6. Botões
```css
.botao {
  display: inline-block;
  padding: 0.8rem 1.6rem;
  border-radius: 999px;          /* cantos bem redondos */
  background: var(--cor-principal);
  color: white;
  text-decoration: none;          /* tira o sublinhado */
}

.botao:hover {
  transform: translateY(-3px);    /* sobe um pouquinho */
}
```
No HTML, coloque `class="botao"` no link "Ver projetos".

> 📏 **Unidades:** `px` é um tamanho fixo. `rem` é proporcional ao tamanho da letra do navegador (`1rem` = 16px), e ajuda quem aumenta a fonte.

➡️ Próximo: [Passo 05](05-flexbox-e-grid.md)
