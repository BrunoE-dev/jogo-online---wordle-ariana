// ---------- pegar elementos da tela ----------
const board      = document.getElementById("board");
const formulario = document.getElementById("formulario");
const input      = document.getElementById("palpite");
const contador = document.getElementById("contador");



function indiceAlbum(nome) {
  if (!nome) return -1;
  const n = String(nome).trim().toLowerCase();
  return ALBUNS.findIndex(a => a.nome.trim().toLowerCase() === n);
}



function atualizarContador() {
  const agora = new Date();
  const meiaNoite = new Date(agora);
  meiaNoite.setHours(24, 0, 0, 0);        // 00:00 de amanhã, no fuso local
  const diff = meiaNoite - agora;          // milissegundos restantes
  const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const m = String(Math.floor(diff / 60000) % 60).padStart(2, "0");
  const s = String(Math.floor(diff / 1000) % 60).padStart(2, "0");
  contador.textContent = "próxima música em " + h + ":" + m + ":" + s;
}

atualizarContador();                       // chama uma vez na hora que abre
setInterval(atualizarContador, 1000);      // e repete a cada segundo
// ---------- autocomplete: preencher a <datalist> com os nomes da lista ----------
const listaNomes = document.getElementById("nomes");
MUSICAS.forEach(function (musica) {
  const opcao = document.createElement("option");
  opcao.value = musica.nome;   // texto colocado no campo ao escolher
  
  listaNomes.appendChild(opcao);
});
const mensagem   = document.getElementById("mensagem");

const TENTATIVAS_MAX = 6;

// ---------- música do dia (a mesma para todo mundo na mesma data) ----------
const hoje = new Date();
const chaveData = hoje.getFullYear() * 10000
                + (hoje.getMonth() + 1) * 100
                + hoje.getDate();
const alvo = MUSICAS[chaveData % MUSICAS.length];

// ---------- desenhar as 6 linhas vazias ----------
function criarLinhaVazia() {
  const linha = document.createElement("div");
  linha.className = "linha";
  for (let i = 0; i < 5; i++) {
    const cel = document.createElement("div");
    cel.className = "cel" + (i === 0 ? " nome" : "");
    linha.appendChild(cel);
  }
  board.appendChild(linha);
}

for (let i = 0; i < TENTATIVAS_MAX; i++) criarLinhaVazia();

console.log("Resposta de hoje:", alvo.nome);



function comparar(palpite, resposta) {
  const dAlbum   = Math.abs(indiceAlbum(palpite.album) - indiceAlbum(resposta.album));
  const dFaixa   = palpite.faixa - resposta.faixa;
  const dDuracao = palpite.duracao - resposta.duracao;
  const mesmoFeat = (palpite.feat === "") === (resposta.feat === "");

  return {
    album: dAlbum === 0 ? "verde" : dAlbum <= 1 ? "amarelo" : "cinza",

    faixa: dFaixa === 0 ? "verde" : Math.abs(dFaixa) <= 2 ? "amarelo" : "cinza",
    faixaSeta: dFaixa === 0 ? "" : (dFaixa > 0 ? "↓" : "↑"),

    duracao: Math.abs(dDuracao) <= 5 ? "verde" : Math.abs(dDuracao) <= 30 ? "amarelo" : "cinza",
    duracaoSeta: dDuracao === 0 ? "" : (dDuracao > 0 ? "↓" : "↑"),

    feat: mesmoFeat ? "verde" : "cinza",

    venceu: palpite.nome.trim().toLowerCase() === resposta.nome.trim().toLowerCase()
  };
}

function fmtDuracao(segundos) {
  const m = Math.floor(segundos / 60);
  const s = String(segundos % 60).padStart(2, "0");
  return m + ":" + s;
}

function classeDaCor(cor) {
  return cor === "verde" ? "c-verde" : cor === "amarelo" ? "c-amarelo" : "c-cinza";
}

function pintarLinha(indice, palpite, status) {
  const linha = board.children[indice + 1]; // +1: o primeiro filho do board é o cabeçalho
  const cel = linha.children;

  cel[0].textContent = palpite.nome;
  if (status.venceu) cel[0].classList.add("c-verde");

  cel[1].textContent = palpite.album;
  cel[1].classList.add(classeDaCor(status.album));

  cel[2].textContent = palpite.faixa + status.faixaSeta;
  cel[2].classList.add(classeDaCor(status.faixa));

  cel[3].textContent = fmtDuracao(palpite.duracao) + status.duracaoSeta;
  cel[3].classList.add(classeDaCor(status.duracao));

  cel[4].textContent = palpite.feat ? "feat." : "—";
  cel[4].classList.add(classeDaCor(status.feat));
}

const CHAVE_STORAGE = "arianadle-" + chaveData;
let tentativas = JSON.parse(localStorage.getItem(CHAVE_STORAGE) || "[]");

function jogoTerminou() {
  return tentativas.some(t => t.status.venceu) || tentativas.length >= TENTATIVAS_MAX;
}

function atualizarMensagem() {
  const ganhou = tentativas.some(t => t.status.venceu);
  if (ganhou) {
    mensagem.textContent = `Acertou! A música era “${alvo.nome}”. 🎉`;
  } else if (tentativas.length >= TENTATIVAS_MAX) {
    mensagem.textContent = `Fim de jogo. A música era “${alvo.nome}”.`;
  } else {
    mensagem.textContent = `Tentativa ${tentativas.length} de ${TENTATIVAS_MAX}`;
  }
}

// repintar os palpites já salvos ao abrir a página
tentativas.forEach(t => pintarLinha(t.indice, t.palpite, t.status));
atualizarMensagem();
if (jogoTerminou()) input.disabled = true;

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const texto = input.value.trim().toLowerCase();
  if (!texto) return;

  const palpite = MUSICAS.find(m => m.nome.toLowerCase() === texto);
  if (!palpite) {
    mensagem.textContent = "Essa música não está na lista. Confira a grafia.";
    return;
  }

  const status = comparar(palpite, alvo);
  const indice  = tentativas.length;
  tentativas.push({ indice, palpite, status });

  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(tentativas));

  

  if (jogoTerminou()) input.disabled = true;

  pintarLinha(indice, palpite, status);
  input.value = "";
  mensagem.textContent = "Tentativa " + tentativas.length + " de 6";
});

// ---------- popup de regras ----------
const overlay       = document.getElementById("regras-overlay");
const botaoAbrir    = document.getElementById("botao-regras");
const botaoFechar   = document.getElementById("regras-fechar");

function abrirRegras() {
  overlay.classList.add("aberto");
  overlay.setAttribute("aria-hidden", "false");
}

function fecharRegras() {
  overlay.classList.remove("aberto");
  overlay.setAttribute("aria-hidden", "true");
  localStorage.setItem("arianadle-regras-vistas", "1"); // marca como visto
}

botaoAbrir.addEventListener("click", abrirRegras);
botaoFechar.addEventListener("click", fecharRegras);

// clicar fora do cartão fecha
overlay.addEventListener("click", function (evento) {
  if (evento.target === overlay) fecharRegras();
});

// tecla ESC fecha
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") fecharRegras();
});

// mostra automático só na primeira visita
if (!localStorage.getItem("arianadle-regras-vistas")) {
  abrirRegras();
}

function criarCapa(album) {
  const img = document.createElement("img");
  img.src = album.capa;
  img.alt = album.nome;
  img.loading = "lazy";
  return img;
}

function preencherCarrossel(seletor) {
  const faixa = document.querySelector(seletor);

  const grupo1 = document.createElement("div");
  grupo1.className = "grupo";
  ALBUNS.forEach(album => grupo1.appendChild(criarCapa(album)));

  // segunda cópia idêntica (mesmo conteúdo, mesma ordem)
  const grupo2 = grupo1.cloneNode(true);

  faixa.append(grupo1, grupo2);
}

preencherCarrossel("#faixa-esq");
preencherCarrossel("#faixa-dir");


