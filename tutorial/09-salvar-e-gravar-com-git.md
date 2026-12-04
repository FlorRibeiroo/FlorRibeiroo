# Passo 09 · Salvar e gravar com Git

**Salvar** (`Ctrl + S`) guarda o arquivo no seu computador.
**Gravar com Git** (fazer um *commit*) tira uma "foto" do projeto inteiro naquele momento. Se algo der errado depois, dá para voltar à foto anterior.

> 📸 Pense no Git como um álbum: cada *commit* é uma foto com legenda.

## Jeito 1: pelos botões do VS Code (mais fácil)
1. Clique no ícone de **Controle do Código-Fonte** na barra lateral (três bolinhas ligadas) ou aperte `Ctrl + Shift + G`.
2. Clique em **Inicializar Repositório** (só na primeira vez).
3. Escreva uma mensagem, por exemplo `Cria estrutura do portfólio`.
4. Clique em **✓ Confirmação (Commit)**. Se perguntar sobre "stage", responda **Sim**.
5. Clique em **Publicar Branch** → escolha **repositório público** → entre na sua conta do GitHub.

Pronto: seu código está no GitHub! 🎉

## Jeito 2: pelo terminal (para entender o que acontece)
Abra o terminal (`Ctrl + '`), dentro da pasta do projeto:

```bash
git init                         # 1. Começa a "vigiar" a pasta (só uma vez)
git add .                        # 2. Coloca todos os arquivos na "caixa" da foto
git commit -m "Cria estrutura"   # 3. Tira a foto com uma legenda
git branch -M main               # 4. Dá o nome "main" para a linha principal
```

Agora crie um repositório **vazio** no GitHub (botão **New**, sem README) e conecte:
```bash
git remote add origin https://github.com/SEU-USUARIO/meu-portfolio.git
git push -u origin main          # 5. Envia as fotos para o GitHub
```

## Depois, no dia a dia
Toda vez que terminar uma parte:
```bash
git add .
git commit -m "Adiciona seção de projetos"
git push
```

| Comando | Em português |
|---|---|
| `git status` | "O que mudou desde a última foto?" |
| `git add .` | "Coloque tudo na próxima foto" |
| `git commit -m "..."` | "Tire a foto com esta legenda" |
| `git push` | "Envie para o GitHub" |
| `git pull` | "Traga o que mudou no GitHub" |
| `git log --oneline` | "Mostre o álbum de fotos" |

## ✍️ Boas mensagens de commit
Comece com um verbo e diga **o que** mudou: `Adiciona menu do celular`, `Corrige cor do botão`, `Cria tema escuro`. Evite `mudanças` ou `asdf`. 😅

➡️ Próximo: [Passo 10](10-publicar-no-github-pages.md)
