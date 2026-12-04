# Passo 03 · Conteúdo

Agora vamos preencher cada `<section>`.

## Início (apresentação)
```html
<section id="inicio">
  <div>
    <p>Recife · Pernambuco</p>
    <h1>Olá, eu sou a <span>Seu Nome</span></h1>
    <p>Desenvolvedora Front-End em formação na APONTI Academy.</p>
    <a href="#projetos">Ver projetos</a>
  </div>
  <img src="img/foto.jpg" alt="Foto de Seu Nome sorrindo">
</section>
```

| Código | O que faz |
|---|---|
| `<h1>` a `<h6>` | Títulos, do mais importante (`h1`) ao menos importante. Use **só um `h1`** por página |
| `<p>` | Parágrafo |
| `<span>` | Um "pedacinho" de texto, para estilizar só ele |
| `<div>` | Uma caixa genérica, para agrupar coisas |
| `<img src="..." alt="...">` | Imagem. `src` é o caminho do arquivo; `alt` é a descrição para quem não enxerga a imagem |
| `<a href="...">` | Link. `href` é para onde ele leva |

## Sobre
```html
<section id="sobre">
  <h2>Sobre mim</h2>
  <p>Conte de onde você vem, o que estuda e o que te move.</p>
</section>
```

## Serviços (cards)
```html
<section id="servicos">
  <h2>O que eu faço</h2>
  <div class="cards">
    <article class="card">
      <h3>Sites responsivos</h3>
      <p>Páginas que funcionam no computador e no celular.</p>
    </article>
    <!-- copie o article para criar mais cards -->
  </div>
</section>
```

> 💡 **`id` x `class`**: o `id` é único (como o CPF). A `class` pode se repetir (como "estudante"): vários elementos podem ter a mesma classe e o mesmo estilo.

## Lista
```html
<ol>
  <li>2026 · Comecei a programar</li>
  <li>2027 · Meu primeiro projeto em React</li>
</ol>
```
`<ol>` é lista numerada; `<ul>` é lista com marcadores; `<li>` é cada item.

## Contato
```html
<section id="contato">
  <h2>Vamos conversar?</h2>
  <a href="mailto:seu-email@exemplo.com">Enviar e-mail</a>
  <a href="https://github.com/seu-usuario" target="_blank">GitHub</a>
</section>
```
`target="_blank"` abre o link em outra aba. `mailto:` abre o programa de e-mail.

Salve e veja no navegador: ainda está "sem roupa", e é isso mesmo! No próximo passo vem o CSS.

➡️ Próximo: [Passo 04](04-css-primeiros-estilos.md)
