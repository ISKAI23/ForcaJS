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
const btnIniciar = document.getElementById("btnIniciar");
const btnDica = document.getElementById("btnDica");
const btnDesistir = document.getElementById("btnDesistir");
const perdeuInfo = document.getElementById("perdeuInfo");
const forcaTexto = document.getElementById("forcaTexto");

//      - Infos Inferiores
const erradasInfo = document.getElementById("erradasInfo");
const listaErradas = document.getElementById("listaErradas");

// Funções Pré-Jogo
function removeHide(...itens){itens.forEach((classe) => {return classe.classList.remove("hide")})}
function addHide(...itens){itens.forEach((classe) => {return classe.classList.add("hide")})}

function removeDisabled(...itens) {itens.forEach((botao) => {return botao.disabled=false})}
function addDisabled(...itens) {itens.forEach((botao) => {return botao.disabled=true})}

function normalizaPalavra(palavra){
    return palavra.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
}

function inputNaoVazio(input, button){
    const regex = /[a-zA-Z0-9]/;
    let valorInput = input.value;

    let divPai = input.parentElement;
    let achandoBotao = divPai.querySelector("button");

    if (!regex.test(valorInput)){
        console.log(`Substituindo o valor: ${valorInput} por "" (Vazio)`)
        valorInput = ""
        addDisabled(achandoBotao)
    }
    else{
        removeDisabled(achandoBotao);
    }

    return valorInput;
}

document.addEventListener("input", (evento) => {
    if (evento.target.tagName === "INPUT"){
        inputNaoVazio(evento.target)
    }
})


// Variáveis de acesso Global
let objSorteado;
let textoSorteado;
let textoNormalizado;
let letrasChutadas = [];
let letrasErradas = [];
let incognita;
let vidas;
let dicas;

// Mecânicas do Jogo

function checkVidas(lifes){if(lifes> 0) return true; lose()}

function lose(){
    vidas = 0;
    dicas = 0;

    addDisabled(btnDica, btnDesistir);
    addHide(divTentativasArea, divInfoSuperiorArea, divBototesFuncoes);
    removeHide(btnIniciar, perdeuInfo)

    forcaTexto.textContent = textoSorteado;

    letrasChutadas = [];
    letrasErradas = [];
}

function desistirJogo() {
    if (confirm("Realmente deseja desistir?")) {
        lose();
        return true;
    }
    return false;
}


async function iniciarJogo() {
    try {
        console.clear();

        const response = await fetch(linkJson);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        const indexRandom = Math.floor(Math.random() * result.length);
        objSorteado = result[indexRandom];
        textoSorteado = objSorteado.item;
        textoNormalizado = normalizaPalavra(textoSorteado);
        incognita = textoNormalizado.replace(/[a-zA-z0-9]/g, "_");

        vidas = 10;
        dicas = 3;

        removeHide(divTentativasArea, divInfoSuperiorArea, divBototesFuncoes);
        addHide(btnIniciar, perdeuInfo);

        removeDisabled(btnDica, btnDesistir)

        forcaTexto.textContent = incognita

        console.log(`objSorteado: ${objSorteado.item}`);
        console.log(`textoNormalizado: ${textoNormalizado}`);
        console.log(`incognita: ${incognita}`);

    } catch (error) {
        console.error(error.message);
    }
}

function tentarLetra(){
    checkVidas(vidas);

    let letraEscolhida = txtTentarLetra.value

    if(textoNormalizado.includes(letraEscolhida)){
        console.log("TEM")
    }
    else{
        console.log("NAO TEM!")
    }
}