# Arianadle 🎤✨

Um jogo de adivinhar músicas da **Ariana Grande** no estilo Taylordle: 8 tentativas por dia; a cada palpite, as colunas Nome, Álbum, Faixa, Duração e Feat. ficam verde (exato), amarela (próximo) ou cinza (longe).

A versão de referência vem com **tema visual da era petal** (fundo preto quente, texto off-white, acento rose, fonte caligráfica), **contador regressivo** até a próxima música, **carrossel de capas nos dois lados** e **autocomplete** dos nomes.

Este repositório é também um **curso prático de programação web**: você digita o site à mão, seguindo o `TUTORIAL.md`, do zero até publicar na internet.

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

## Como usar

1. Abra o `TUTORIAL.md` e siga os estágios de 0 a 9, criando os arquivos dentro de `projeto/`.
2. A cada estágio, abra o `projeto/index.html` no navegador para testar (dê dois cliques no arquivo).
3. Se travar, compare o seu código com a pasta `referencia/` — mas tente resolver sozinho(a) antes.
4. No Estágio 9 você publica o jogo em um link gratuito.

## Como testar a versão de referência agora

Abra `referencia/index.html` no navegador (dois cliques). As capas dos carrosséis estão na pasta `capas/` ao lado; para ver a música secreta do dia, aperte F12 → Console: ela é exibida no log inicial.

## O que cada arquivo faz (resumo)

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura: título, contador, grade, carrosséis, campo de palpite, datalist |
| `style.css` | Tema petal, grade, cores de feedback, animações dos carrosséis, responsividade |
| `dados.js` | `ALBUNS` (nome + capa, ordem cronológica) e `MUSICAS` (nome, álbum, faixa, duração em segundos, feat) |
| `jogo.js` | Música do dia, `comparar()`, contador `setInterval()`, carrosséis, autocomplete, pintura da grade, progresso em `localStorage` |
| `capas/*.jpg` | Capas dos álbuns exibidas nos dois carrosséis |

## Funcionalidades

- Palpite por música com cores em 5 atributos (nome, álbum, faixa, duração, feat.) e setas ↑/↓.
- Desafio diário igual para todos; progresso salvo no navegador por data.
- Contador regressivo até a meia-noite local.
- Dois carrosséis de capas em sentidos opostos (desktop: laterais; celular: acima e abaixo).
- Autocomplete por `<datalist>` com todos os nomes da lista.
- Carrosséis dos álbuns nas laterais (desktop) e em faixas (celular); ajustes de tamanho/cor/velocidade no Estágio 8.5.
- Vídeo de fundo opcional em loop, com fallback em imagem estática (Estágio 8.6).
- Tema petal: preto quente, off-white, rose, granulação sutil e título em fonte caligráfica.

## Personalizações fáceis

- **Adicionar músicas:** insira mais objetos no array `MUSICAS` (confira faixa e duração no Spotify).
- **Mudar as regras:** em `jogo.js`, ajuste os números das tolerâncias em `comparar()` (ver tabela no fim do tutorial).
- **Trocar o tema:** edite as variáveis `:root` em `style.css`.
- **Outro artista:** substitua `ALBUNS`, `MUSICAS` e a pasta `capas/` — a lógica do jogo continua a mesma.

## Sobre a fonte

A identidade visual de *petal* usa a Panamericana Uno (Andinistas, licenciada). Por ser gratuita e ter espírito caligráfico semelhante, o projeto usa **Parisienne** do Google Fonts no título; bastam algumas linhas no `CSS` para trocar pela fonte licenciada quando houver uso permitido.

## Requisitos

- Editor de código (VS Code recomendado) — grátis.
- Navegador moderno (Chrome, Edge, Firefox).
- Nenhum servidor, nenhuma conta, nenhuma instalação para jogar localmente.

> (Note: Contains AI-generated content from Doubao.)