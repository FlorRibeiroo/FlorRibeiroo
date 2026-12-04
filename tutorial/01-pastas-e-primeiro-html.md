# Passo 01 · Pastas e o primeiro HTML

## 1. Crie a pasta do projeto
1. Na sua área de trabalho, crie uma pasta chamada `meu-portfolio` (sem espaços e sem acentos).
2. No VS Code: **Arquivo → Abrir Pasta** e escolha `meu-portfolio`.
3. Dentro dela, crie as pastas `css`, `js` e `img` (ícone de pasta com "+" na barra lateral).
4. Coloque sua foto dentro de `img` com o nome `foto.jpg`.

> 💡 **Por que separar em pastas?** Do mesmo jeito que a gente separa roupa, louça e livros em lugares diferentes, separamos conteúdo (HTML), aparência (CSS) e comportamento (JS).

## 2. Crie o `index.html`
Clique no ícone de arquivo com "+" e crie `index.html` (na raiz, fora das pastas).

O nome `index` é especial: é a página que o navegador abre primeiro.

## 3. Use o atalho mágico do Emmet
Dentro do arquivo vazio, digite `!` e aperte `Tab`. O VS Code escreve isto para você:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>

</body>
</html>
```

## 4. Entenda cada linha

| Código | O que significa |
|---|---|
| `<!DOCTYPE html>` | Avisa ao navegador: "este é um documento HTML moderno" |
| `<html lang="en">` | Abre a página. **Troque `en` por `pt-BR`** para o leitor de tela falar em português |
| `<head>` | A "cabeça": informações que **não aparecem** na página |
| `<meta charset="UTF-8">` | Faz acentos (á, ç, ã) aparecerem certinho |
| `<meta name="viewport" ...>` | Faz a página se ajustar à tela do celular |
| `<title>` | O texto que aparece na aba do navegador. Troque por `Seu Nome · Portfólio` |
| `<body>` | O "corpo": tudo que **aparece** na página |

## 5. Teste
Dentro do `<body>`, escreva:
```html
<h1>Olá, mundo! Este é o meu portfólio.</h1>
```
Salve (`Ctrl + S`), clique com o botão direito no arquivo e escolha **Open with Live Server**. 🎉

➡️ Próximo: [Passo 02](02-estrutura-semantica.md)
