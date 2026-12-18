# Arianadle 🎤✨

Um jogo de adivinhar músicas da **Ariana Grande** no estilo Wordle: 6 tentativas por dia; a cada palpite, as colunas Nome, Álbum, Faixa, Duração e Feat. ficam verde (exato), amarela (próximo) ou cinza (longe).

## Estrutura da pasta

```
arianadle/
├── TUTORIAL.md          ← comece por aqui: estágios 0 a 9 com código para digitar
├── README.md            ← este arquivo
├── projeto/             ← é AQUI que você cria os seus arquivos (vazio de propósito)
│   └── COMECE-AQUI.md
└── referencia/          ← versão pronta e funcional; só para comparar depois
    ├── index.html
    ├── style.css
    ├── dados.js
    ├── jogo.js
    ├── capas/           ← 8 capas dos álbuns usadas nos carrosséis
    └── fundo/           ← (opcional) fundo.mp4 para o vídeo de fundo, Estágio 8.6
        ├── yours-truly.jpg
        ├── my-everything.jpg
        ├── dangerous-woman.jpg
        ├── sweetener.jpg
        ├── thank-u-next.jpg
        ├── positions.jpg
        ├── eternal-sunshine.jpg
        └── petal.jpg
```


## O que cada arquivo faz 

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura: título, contador, grade, carrosséis, campo de palpite, datalist |
| `style.css` | Tema petal, grade, cores de feedback, animações dos carrosséis, responsividade |
| `dados.js` | `ALBUNS` (nome + capa, ordem cronológica) e `MUSICAS` (nome, álbum, faixa, duração em segundos, feat) |
| `jogo.js` | Música do dia, `comparar()`, contador `setInterval()`, carrosséis, autocomplete, pintura da grade, progresso em `localStorage` |
| `capas/*.jpg` | Capas dos álbuns exibidas nos dois carrosséis |

## Funcionalidades

- Palpite por música com cores em 5 atributos (nome, álbum, faixa, duração, feat.) e setas.
- Desafio diário igual pra todos; progresso salvo no navegador por data.
- Contador regressivo até a meia-noite local.


## Requisitos


- Navegador moderno (Chrome, Edge, Firefox).


> (Note: Contains AI-generated content from Doubao.)
