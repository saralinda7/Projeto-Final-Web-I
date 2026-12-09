const PRECO_INGRESSO = 20;
const MENSAGEM_INICIAL = "Selecione seus assentos no mapa.";

const assentos = document.querySelectorAll(".mapa .assento");
const listaAssentosEl = document.querySelector("#lista-assentos");
const quantidadeEl = document.querySelector("#quantidade");
const valorTotalEl = document.querySelector("#valor-total");
const btnConfirmar = document.querySelector("#btn-confirmar");
const btnLimpar = document.querySelector("#btn-limpar");
const mensagemEl = document.querySelector("#mensagem");

function atualizarResumo() {
    const selecionados = document.querySelectorAll('.mapa .assento[data-estado="selecionado"]');
    const codigos = [];

    for (let i = 0; i < selecionados.length; i++) {
        codigos.push(selecionados[i].textContent.trim());
    }

    const quantidade = codigos.length;

    // RF04: Lista de assentos e quantidade
    if (quantidade === 0) {
        listaAssentosEl.textContent = "Nenhum";
        quantidadeEl.textContent = "0";
    } else {
        listaAssentosEl.textContent = codigos.join(", ");
        quantidadeEl.textContent = String(quantidade);
    }

   
    const totalFormatado = (quantidade * PRECO_INGRESSO).toFixed(2).replace(".", ",");
    valorTotalEl.textContent = "R$ " + totalFormatado;
}


for (let i = 0; i < assentos.length; i++) {
    assentos[i].onclick = function () {
        const estadoAtual = this.dataset.estado;

        if (estadoAtual === "ocupado") {
            mensagemEl.textContent = "O assento " + this.textContent.trim() + " está ocupado e não pode ser selecionado.";
            return;
        }

        if (estadoAtual === "disponivel") {
            this.dataset.estado = "selecionado";
        } else if (estadoAtual === "selecionado") {
            this.dataset.estado = "disponivel";
        }

        mensagemEl.textContent = MENSAGEM_INICIAL;
        atualizarResumo();
    };
}


btnConfirmar.onclick = function () {
    const selecionados = document.querySelectorAll('.mapa .assento[data-estado="selecionado"]');

    if (selecionados.length === 0) {
        mensagemEl.textContent = "Selecione pelo menos um assento disponível antes de confirmar a reserva.";
        return;
    }

    const codigosConfirmados = [];

    for (let i = 0; i < selecionados.length; i++) {
        codigosConfirmados.push(selecionados[i].textContent.trim());
        selecionados[i].dataset.estado = "ocupado";
    }

    atualizarResumo();
    mensagemEl.textContent = "Reserva confirmada! Assentos: " + codigosConfirmados.join(", ");
};

btnLimpar.onclick = function () {
    const selecionados = document.querySelectorAll('.mapa .assento[data-estado="selecionado"]');

    for (let i = 0; i < selecionados.length; i++) {
        selecionados[i].dataset.estado = "disponivel";
    }

    atualizarResumo();
    mensagemEl.textContent = MENSAGEM_INICIAL;
};

atualizarResumo();
