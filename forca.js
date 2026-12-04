const linkJson = "./json/content.json"

// Classes
const divTentativasArea = document.querySelector(".tentativasArea");
const divTentativaLetra = document.querySelector(".tentativaLetra");
const divtentativaPalavra = document.querySelector(".tentativaPalavra");
const divFuncoesArea = document.querySelector(".funcoesArea");
const divBototesFuncoes = document.querySelector(".bototesFuncoes");
const divInfoSuperiorArea = document.querySelector(".infoSuperiorArea");
const divForcaArea = document.querySelector(".forcaArea");
const divImagemForca = document.querySelector(".imagemForca");
const divinfosForca = document.querySelector(".infosForca");
const divInfosInferiorArea = document.querySelector("infosInferiorArea");

// ID's
//      - Tentativas de Letra:
const txtTentarLetra = document.getElementById("txtTentarLetra");
const btnTentarLetra = document.getElementById("btnTentarLetra")

//      - Tentativas de Palavra:
const txtTentarPalavra = document.getElementById("txtTentarPalavra");
const btnTentarPalavra = document.getElementById("btnTentarPalavra");

//      - Infos Superiores
const vidasRestantes = document.getElementById("vidasRestantes");
const dicasRestantes = document.getElementById("dicasRestantes");

//      - Infos Forca
const perdeuInfo = document.getElementById("perdeuInfo");
const forcaTexto = document.getElementById("forcaTexto");

//      - Infos Inferiores
const erradasInfo = document.getElementById("erradasInfo");
const listaErradas = document.getElementById("listaErradas");

// Funções Pré-Jogo

// Mecânicas do Jogo
async function iniciarJogo() {
    try {
        const response = await fetch(linkJson);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        const indexRandom = Math.floor(Math.random() * result.length);
        const objSorteado = result[indexRandom];
        const textoSorteado = 

        console.log(objSorteado);

    } catch (error) {
        console.error(error.message);
    }
}