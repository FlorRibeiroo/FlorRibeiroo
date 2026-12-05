# 🪐 Sistema Solar 3D

Sistema Solar interativo feito com **HTML, CSS, JavaScript e [Three.js](https://threejs.org)**, por Flor Ribeiro.

🌐 **Ver no ar:** <https://florribeiroo.github.io/FlorRibeiroo/universo/sistema-solar/>
🔗 Abrir direto num astro: acrescente `#terra`, `#saturno`, `#lua`… no fim do endereço.

## O que dá para fazer

- Arrastar para girar, rolar para aproximar, clicar em um planeta para ver dados e curiosidades.
- Navegar pela lista de astros com o teclado (Tab + Enter) e fechar o painel com Esc.
- Pausar, mudar a velocidade e esconder as órbitas.
- Ler saberes indígenas sobre o céu no Sol, na Terra e na Lua (🪶).

## Como o código está organizado

| Arquivo | O que faz |
|---|---|
| `index.html` | Estrutura, `importmap` do Three.js e os painéis por cima do 3D |
| `style.css` | Visual de vidro (glassmorphism) e versão para celular |
| `script.js` | Dados dos astros, cena 3D, texturas desenhadas com Canvas, cliques e animação |
| `lib/` | Three.js r170 (licença MIT) guardado no repositório: funciona mesmo com internet fraca |

O `script.js` está dividido em 7 partes comentadas. Ideias para usar em aula:

1. **Arrays de objetos:** mude um dado ou acrescente uma curiosidade no array `ASTROS`.
2. **Canvas 2D:** troque as cores da função `criarTextura` e veja o planeta mudar.
3. **Desafio:** acrescente Plutão (planeta anão) com órbita inclinada.

> Tamanhos e distâncias estão fora de escala para os planetas aparecerem. Já o tempo de cada ano está na proporção real: Netuno leva 165 vezes mais que a Terra para dar a volta no Sol.
