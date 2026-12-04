# Passo 08 · Acessibilidade

Um site acessível funciona para **todas as pessoas**: quem usa leitor de tela, quem navega só pelo teclado, quem tem baixa visão, pessoas idosas. Acessibilidade é direito, e não um detalhe.

## Checklist
- [ ] `<html lang="pt-BR">`
- [ ] Toda `<img>` tem `alt` descrevendo a imagem. Se for só enfeite, use `alt=""`.
- [ ] Só um `<h1>` e títulos em ordem (`h2`, depois `h3`)
- [ ] Botões só com ícone têm `aria-label` (ex.: `aria-label="Abrir menu"`)
- [ ] Bom contraste entre texto e fundo. Teste em https://webaim.org/resources/contrastchecker/
- [ ] Dá para navegar com a tecla `Tab` e ver onde está o foco
- [ ] Textos de link dizem para onde vão ("Ver projetos" em vez de "clique aqui")

## Link "pular para o conteúdo"
Ajuda quem usa teclado a não passar pelo menu toda vez:
```html
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
...
<main id="conteudo">
```
```css
.pular { position: absolute; left: -999px; }
.pular:focus { left: 1rem; top: 1rem; }
```

## Teste com o Lighthouse
`F12` → aba **Lighthouse** → marque **Acessibilidade** → **Analisar**. Tente chegar a 100!

➡️ Próximo: [Passo 09](09-salvar-e-gravar-com-git.md)
