// =============================================================
// CONFIGURAÇÃO — pronto para integração futura com Google Apps Script
// =============================================================
// Quando o endpoint do Apps Script estiver disponível, basta colar
// a URL do Web App publicado aqui e descomentar o fetch() na função
// enviarDados() lá embaixo.
const URL_GOOGLE_APPS_SCRIPT = "https://script.google.com/macros/s/AKfycbz0_lr4pk2AqnF7-0OGqSEHK4KFqhNDO9IuJOLJxmBuhcDie52qpsH0fsj5mqSiB-JD/exec"; // ex: "https://script.google.com/macros/s/SEU_ID/exec"

// =============================================================
// DATA AUTOMÁTICA
// =============================================================
const campoData = document.getElementById("data");

if (campoData) {
    const hoje = new Date();
    campoData.value = hoje.toLocaleDateString("pt-BR");
}

// =============================================================
// OPÇÕES DAS RESPOSTAS
// =============================================================
const respostas = [
    "Nunca",
    "Raramente",
    "Às vezes",
    "Frequentemente",
    "Sempre"
];

// =============================================================
// PERGUNTAS
// =============================================================
const perguntas = [
    "Tenho clareza sobre o que se espera do meu trabalho",
    "Posso me decidir por conta própria, quando fazer uma pausa.",
    "As exigências de trabalho feitas por colegas e superiores são difíceis de combinar ou entender",
    "Seus colegas ou superiores falam ou se comportam de forma dura sobre a sua função.",
    "Quando o trabalho se torna difícil, posso contar com ajuda dos meus colegas.",
    "Seu superior direto dá apoio quando você relata exaustão extrema ou sintomas de adoecimento.",
    "Quando se sente sozinho(a) ou isolado(a) no seu setor, você tem apoio dos seus colegas.",
    "Recebo informações e suporte que me ajudam a ter mais clareza no meu trabalho.",
    "Sofro algum tipo de isolamento, ameaça velada de demissão ou cobrança humilhante dos superiores.",
    "Meus superiores ou colegas questionam a minha opinião sobre a velocidade do meu trabalho.",
    "Estão claras as minhas tarefas e responsabilidades.",
    "Eu não faço algumas tarefas porque sobrecarrego de outras coisas para fazer.",
    "Os objetivos e metas do meu setor são claros para mim.",
    "Existem conflitos entre os meus colegas de trabalho.",
    "Tenho liberdade de escolha de como fazer meu trabalho.",
    "Não tenho possibilidade de fazer pausas suficientes.",
    "Meu trabalho se encaixa nos objetivos da Santa Casa, porém existem situações que geram um nível intolerável de estresse.",
    "Recebo pressão para trabalhar em outros horários ou plantão.",
    "Tenho liberdade de escolha para decidir o que fazer no meu trabalho.",
    "Venho recebendo pressão sobre meu trabalho, onde pedem para exercer com mais rapidez.",
    "Sinto que sou perseguido no trabalho e não tenho oportunidade de falar.",
    "As pausas temporárias de descanso são impossíveis de cumprir.",
    "Posso confiar no meu superior quando estou com problemas no trabalho.",
    "Minhas sugestões são consideradas pelos meus colegas sobre como fazer meu trabalho.",
    "Minhas sugestões são consideradas para eu fazer meu trabalho.",
    "Tenho oportunidades para pedir explicações ao superior sobre mudanças relacionadas ao meu trabalho.",
    "No trabalho meus colegas demonstram o respeito que mereço.",
    "Você já sofreu ou passa por algum assédio dentro da Santa Casa?",
    "Quando algo no trabalho me perturba ou irrita, tenho liberdade de falar com meu superior.",
    "Não tenho apoio do meu superior sobre meu horário de trabalho.",
    "Meus colegas me ajudam quando estou com problemas no meu trabalho.",
    "Quando temos mudanças no meu setor, faço meu trabalho com o mesmo carinho.",
    "Tenho suportado trabalhos emocionalmente exigentes.",
    "As relações no meu setor são tensas.",
    "Tenho motivação para minha função, onde recebo feedback."
];

// =============================================================
// GERAR PERGUNTAS DINAMICAMENTE
// =============================================================
const container = document.getElementById("perguntas");

perguntas.forEach((texto, indice) => {

    const numero = indice + 1;

    const card = document.createElement("div");
    card.className = "pergunta";
    card.dataset.pergunta = numero;

    // Cabeçalho: número + texto da pergunta
    const cabecalho = document.createElement("div");
    cabecalho.className = "pergunta-cabecalho";

    const badgeNumero = document.createElement("span");
    badgeNumero.className = "pergunta-numero";
    badgeNumero.innerText = numero;

    const titulo = document.createElement("h3");
    titulo.innerText = texto;

    cabecalho.appendChild(badgeNumero);
    cabecalho.appendChild(titulo);
    card.appendChild(cabecalho);

    // Opções de resposta (pills, em vez da tabela rígida original)
    const opcoesContainer = document.createElement("div");
    opcoesContainer.className = "opcoes-resposta";

    respostas.forEach((resp, posicao) => {

        const opcao = document.createElement("div");
        opcao.className = "opcao";

        const idUnico = `pergunta_${numero}_op_${posicao + 1}`;

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "pergunta_" + numero;
        radio.value = posicao + 1;
        radio.id = idUnico;
        radio.required = true;

        const label = document.createElement("label");
        label.setAttribute("for", idUnico);
        label.innerText = resp;

        opcao.appendChild(radio);
        opcao.appendChild(label);
        opcoesContainer.appendChild(opcao);
    });

    card.appendChild(opcoesContainer);

    // Mensagem de erro por pergunta
    const erro = document.createElement("p");
    erro.className = "pergunta-erro";
    erro.innerText = "Selecione uma resposta para continuar.";
    card.appendChild(erro);

    container.appendChild(card);

});

// =============================================================
// PROGRESSO — atualiza barra fixa e contador no topo
// =============================================================
const barraProgresso = document.getElementById("barraProgresso");
const statusAtual = document.getElementById("statusAtual");
const resumoEnvio = document.getElementById("resumoEnvio");

function contarRespondidas() {
    return perguntas.filter((_, i) =>
        document.querySelector(`input[name="pergunta_${i + 1}"]:checked`)
    ).length;
}

function atualizarProgresso() {
    const total = perguntas.length;
    const respondidas = contarRespondidas();
    const percentual = (respondidas / total) * 100;

    barraProgresso.style.width = percentual + "%";
    statusAtual.innerText = respondidas;

    resumoEnvio.innerText = respondidas === total
        ? "Todas as perguntas foram respondidas. Você já pode enviar."
        : `Faltam ${total - respondidas} de ${total} perguntas.`;
}

// Marca visualmente o card da pergunta como respondido e atualiza progresso
container.addEventListener("change", function (e) {
    if (e.target.type !== "radio") return;

    const card = e.target.closest(".pergunta");
    card.classList.add("respondida");
    card.classList.remove("invalida");

    atualizarProgresso();
});

atualizarProgresso();

// =============================================================
// BOTÃO VOLTAR AO TOPO
// =============================================================
const botaoVoltarTopo = document.getElementById("botaoVoltarTopo");

window.addEventListener("scroll", function () {
    if (window.scrollY > 480) {
        botaoVoltarTopo.classList.add("visivel");
    } else {
        botaoVoltarTopo.classList.remove("visivel");
    }
});

botaoVoltarTopo.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// =============================================================
// VALIDAÇÃO
// =============================================================
function validarCampoTexto(input) {
    const campo = input.closest(".campo");
    const valido = input.value.trim().length > 0;
    campo.classList.toggle("invalido", !valido);
    return valido;
}

function validarSelect(select) {
    const campo = select.closest(".campo");
    const valido = select.value !== "";
    campo.classList.toggle("invalido", !valido);
    return valido;
}

function validarFormulario() {
    let formularioValido = true;
    let primeiroInvalido = null;

    // Campos de identificação
    const nome = document.getElementById("nome");
    const setor = document.getElementById("setor");
    const turno = document.getElementById("turno");

    if (!validarCampoTexto(nome)) {
        formularioValido = false;
        primeiroInvalido = primeiroInvalido || nome.closest(".campo");
    }
    if (!validarSelect(setor)) {
        formularioValido = false;
        primeiroInvalido = primeiroInvalido || setor.closest(".campo");
    }
    if (!validarSelect(turno)) {
        formularioValido = false;
        primeiroInvalido = primeiroInvalido || turno.closest(".campo");
    }

    // Perguntas do questionário
    perguntas.forEach((_, i) => {
        const numero = i + 1;
        const marcado = document.querySelector(`input[name="pergunta_${numero}"]:checked`);
        const card = document.querySelector(`.pergunta[data-pergunta="${numero}"]`);

        if (!marcado) {
            formularioValido = false;
            card.classList.add("invalida");
            primeiroInvalido = primeiroInvalido || card;
        } else {
            card.classList.remove("invalida");
        }
    });

    if (primeiroInvalido) {
        primeiroInvalido.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    return formularioValido;
}

// =============================================================
// COLETA DE DADOS
// =============================================================
function coletarDados() {
    const dados = {};

    dados.nome = document.getElementById("nome").value.trim();
    dados.setor = document.getElementById("setor").value;
    dados.turno = document.getElementById("turno").value;
    dados.data = document.getElementById("data").value;

    perguntas.forEach((textoPergunta, i) => {
        const numero = i + 1;
        const marcado = document.querySelector(`input[name="pergunta_${numero}"]:checked`);
        dados["P" + numero] = marcado ? marcado.value : "";
    });

    return dados;
}

// =============================================================
// ENVIO — estrutura pronta para Google Apps Script
// =============================================================
async function enviarDados(dados){

    const resposta = await fetch(URL_GOOGLE_APPS_SCRIPT,{

        method:"POST",

        mode:"cors",

        headers:{
            "Content-Type":"text/plain;charset=utf-8"
        },

        body:JSON.stringify(dados)

    });

    console.log(await resposta.text());

}
const form = document.getElementById("nr1Form");
const telaSucesso = document.getElementById("telaSucesso");
const botaoEnviar = document.getElementById("botaoEnviar");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    const dados = coletarDados();

    botaoEnviar.disabled = true;
    botaoEnviar.querySelector("span").innerText = "Enviando...";

    try {
        await enviarDados(dados);

        form.hidden = true;
        telaSucesso.hidden = false;
        telaSucesso.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (erro) {
        console.error("Erro ao enviar questionário:", erro);
        botaoEnviar.disabled = false;
        botaoEnviar.querySelector("span").innerText = "Enviar questionário";
        alert("Não foi possível enviar o questionário. Tente novamente.");
    }
});