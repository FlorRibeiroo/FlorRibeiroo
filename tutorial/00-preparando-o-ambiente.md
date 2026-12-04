# Passo 00 · Preparando o ambiente

## 1. Instale o VS Code
Baixe em https://code.visualstudio.com e instale. É o **editor de código**: o lugar onde vamos escrever.

## 2. Instale as extensões
No VS Code, clique no ícone de quadradinhos na barra lateral (**Extensions**, ou `Ctrl + Shift + X`) e procure:

| Extensão | Para que serve |
|---|---|
| **Live Server** | Abre a página no navegador e atualiza sozinha toda vez que você salva |
| **Prettier** | Arruma a indentação (os espaços) do código |
| **Portuguese (Brazil) Language Pack** | Deixa o VS Code em português |
| **Auto Rename Tag** | Ao mudar `<div>`, muda também o `</div>` |

## 3. Instale o Git
- **Windows:** https://git-scm.com → baixe e clique em "Next" até o fim.
- **Linux (Debian/Ubuntu):** no terminal, `sudo apt install git`
- **Mac:** no terminal, `git --version` (o Mac oferece a instalação).

Confira se deu certo: abra o terminal do VS Code (`Ctrl + '`) e digite:
```bash
git --version
```
Se aparecer algo como `git version 2.43.0`, está tudo certo.

## 4. Apresente-se ao Git (só uma vez por computador)
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```
Use o **mesmo e-mail** da sua conta do GitHub.

## 5. Crie sua conta no GitHub
Em https://github.com. Escolha um nome de usuário profissional: ele vai aparecer no endereço do seu portfólio.

## ⌨️ Atalhos que vamos usar o tempo todo

| Atalho | O que faz |
|---|---|
| `Ctrl + S` | Salvar |
| `Ctrl + Z` | Desfazer |
| `Ctrl + '` | Abrir o terminal |
| `Ctrl + /` | Transformar a linha em comentário |
| `Alt + Shift + F` | Formatar (arrumar) o código |
| `Alt + ↑` ou `↓` | Mover a linha para cima ou para baixo |
| `Ctrl + D` | Selecionar a próxima palavra igual |

➡️ Próximo: [Passo 01](01-pastas-e-primeiro-html.md)
