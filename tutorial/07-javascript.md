# Passo 07 · JavaScript

O HTML é o esqueleto, o CSS é a roupa e o **JavaScript é o movimento**.

## 1. Crie e ligue o arquivo
Crie `js/script.js`. No `index.html`, **logo antes de `</body>`**:
```html
<script src="js/script.js"></script>
```
Fica no final para o JavaScript só rodar depois que a página carregou.

## 2. Abrir e fechar o menu
```js
// 1. Pegamos os elementos pelo id
const menuBotao = document.querySelector('#menuBotao');
const menu = document.querySelector('#menu');

// 2. Ficamos "escutando" o clique no botão
menuBotao.addEventListener('click', function () {
  // 3. Coloca a classe "aberto" se não tiver; tira se já tiver
  menu.classList.toggle('aberto');
});
```

| Código | O que faz |
|---|---|
| `const` | Cria uma variável que não muda (uma "caixinha com etiqueta") |
| `document.querySelector('#id')` | Procura **um** elemento na página, igual a um seletor de CSS |
| `document.querySelectorAll('.classe')` | Procura **todos** os elementos com aquele seletor |
| `.addEventListener('click', função)` | "Quando clicar, faça isto" |
| `.classList.toggle('x')` | Liga e desliga a classe `x` |
| `.classList.add` / `.remove` | Coloca ou tira uma classe |
| `.textContent` | Lê ou troca o texto de um elemento |

## 3. Tema escuro 🌙
No HTML, dentro do `<nav>`:
```html
<button id="temaBotao" aria-label="Mudar tema">🌙</button>
```
No CSS, as cores do tema escuro:
```css
body.escuro {
  --cor-fundo: #12142a;
  --cor-texto: #eeeff7;
}
```
No JavaScript:
```js
const temaBotao = document.querySelector('#temaBotao');

temaBotao.addEventListener('click', function () {
  document.body.classList.toggle('escuro');

  if (document.body.classList.contains('escuro')) {
    temaBotao.textContent = '☀️';
    localStorage.setItem('tema', 'escuro');   // guarda a escolha
  } else {
    temaBotao.textContent = '🌙';
    localStorage.setItem('tema', 'claro');
  }
});

// Quando a página abre, lembra da escolha anterior
if (localStorage.getItem('tema') === 'escuro') {
  document.body.classList.add('escuro');
  temaBotao.textContent = '☀️';
}
```
- `if / else` é o "se / senão" do JavaScript.
- `localStorage` é uma gavetinha do navegador que **não esvazia** quando você fecha a página.

## 4. Ano automático no rodapé
```html
<footer>© <span id="ano"></span> Seu Nome</footer>
```
```js
document.querySelector('#ano').textContent = new Date().getFullYear();
```
Ano novo, rodapé atualizado sozinho. ✨

## 🐞 Deu erro?
Aperte `F12` e abra a aba **Console**. O erro aparece em vermelho, com o número da linha. Os mais comuns são:
- `null` → o `id` no JavaScript não é igual ao do HTML (letra maiúscula conta!).
- `is not defined` → nome da variável escrito diferente.

➡️ Próximo: [Passo 08](08-acessibilidade.md)
