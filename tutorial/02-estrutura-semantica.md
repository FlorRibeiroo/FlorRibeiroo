# Passo 02 · Estrutura semântica

**Semântica** quer dizer "significado". Usamos tags que dizem **o que** cada parte é, e não só como ela aparece. Isso ajuda o Google e as pessoas que usam leitor de tela.

## O esqueleto da página

Apague o `<h1>` de teste e escreva dentro do `<body>`:

```html
<header>
  <!-- logo e menu -->
</header>

<main>
  <section id="inicio"></section>
  <section id="sobre"></section>
  <section id="servicos"></section>
  <section id="projetos"></section>
  <section id="contato"></section>
</main>

<footer>
  <!-- rodapé -->
</footer>
```

| Tag | Significado |
|---|---|
| `<header>` | Cabeçalho, no topo |
| `<nav>` | Menu de navegação |
| `<main>` | O conteúdo principal (só **um** por página) |
| `<section>` | Uma seção da página, com um tema |
| `<article>` | Um bloco que faz sentido sozinho (um card, um projeto) |
| `<footer>` | Rodapé |
| `<!-- ... -->` | **Comentário**: o navegador ignora. Serve para deixar recados no código |

## O `id` e o menu
O `id` é um "nome único" para um elemento. Com ele, um link pode pular direto para a seção:

```html
<header>
  <a href="#inicio">Seu Nome</a>
  <nav>
    <a href="#sobre">Sobre</a>
    <a href="#servicos">O que faço</a>
    <a href="#projetos">Projetos</a>
    <a href="#contato">Contato</a>
  </nav>
</header>
```

O `#` no `href` quer dizer: "vá até o elemento com este `id`".

> ✏️ **Atalho do Emmet:** digite `section#sobre` e aperte `Tab`. Ele cria `<section id="sobre"></section>`.

➡️ Próximo: [Passo 03](03-conteudo.md)
