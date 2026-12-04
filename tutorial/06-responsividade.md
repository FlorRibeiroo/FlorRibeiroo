# Passo 06 · Responsividade

Um site **responsivo** se adapta a qualquer tela. Hoje a maioria das pessoas acessa a internet pelo celular!

## Testando no navegador
Aperte `F12` (ou `Ctrl + Shift + I`) e clique no ícone de celular 📱 (**Toggle device toolbar**). Escolha um modelo, como iPhone ou Galaxy.

## Media query
É um "se" do CSS: **se** a tela for pequena, use estas regras:
```css
@media (max-width: 768px) {
  #inicio {
    grid-template-columns: 1fr;  /* vira uma coluna só */
  }

  h1 {
    font-size: 2.2rem;           /* título menor */
  }
}
```
`max-width: 768px` quer dizer "telas de **até** 768px de largura" (celulares e tablets em pé).

## Menu do celular
No celular não cabe o menu inteiro. Vamos esconder os links e mostrar um botão ☰.

No HTML, dentro do `<header>`, antes do `<nav>`:
```html
<button class="menu-botao" id="menuBotao" aria-label="Abrir menu">☰</button>
```
E coloque `id="menu"` e `class="menu"` no `<nav>`.

No CSS:
```css
.menu-botao {
  display: none;          /* no computador, o botão fica escondido */
}

@media (max-width: 768px) {
  .menu-botao {
    display: block;       /* no celular, ele aparece */
  }

  .menu {
    display: none;        /* e o menu some... */
    flex-direction: column;
  }

  .menu.aberto {
    display: flex;        /* ...até ganhar a classe "aberto" */
  }
}
```
Quem coloca e tira a classe `aberto`? O JavaScript, no próximo passo!

➡️ Próximo: [Passo 07](07-javascript.md)
