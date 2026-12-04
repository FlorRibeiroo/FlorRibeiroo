# Passo 10 · Publicar no GitHub Pages

O GitHub Pages coloca seu site no ar **de graça**.

1. No GitHub, abra o repositório do seu portfólio.
2. Clique em **Settings** (Configurações).
3. No menu da esquerda, clique em **Pages**.
4. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
5. Espere de 1 a 3 minutos e atualize a página. Vai aparecer: **Your site is live at** `https://seu-usuario.github.io/meu-portfolio/`

> ⚠️ O repositório precisa ser **público** e o arquivo principal precisa se chamar `index.html`.

## Dica de ouro: o endereço mais bonito
Se você der ao repositório o nome **`seu-usuario.github.io`**, o site fica em `https://seu-usuario.github.io`, sem nada depois da barra.

## Atualizar o site
É só fazer `git add .`, `git commit` e `git push`. Em um ou dois minutos, o site muda sozinho.

## 🏆 Desafios para ir além
- [ ] Adicione uma seção de **certificados** com uma lista
- [ ] Coloque uma **animação** quando o mouse passa pelos cards (`transition` + `transform: scale(1.03)`)
- [ ] Crie um **formulário de contato** com `<form>`, `<input>` e `<textarea>`
- [ ] Mostre seus repositórios do GitHub usando `fetch` na API `https://api.github.com/users/SEU-USUARIO/repos`
- [ ] Passe o Lighthouse e chegue a 90+ em todas as categorias

Parabéns! Agora você tem um portfólio no ar, feito por você, linha por linha. 💜

➡️ Bônus: [Passo 11 · Efeitos cósmicos e formas fluidas](11-efeitos-cosmicos-e-formas-fluidas.md)

⬅️ [Voltar ao início do tutorial](README.md)
