// 1. SELEÇÃO DE ELEMENTOS GLOBAIS (Ficam no topo, fora de loops)
const columns = document.querySelectorAll(".column");
const btnNovoCard = document.getElementById('add-card');
const colunaAFAzer = document.querySelector('#todo .cards-container');

// 2. FUNÇÃO DE CRIAR CARD (Define uma vez só)
function criarCard(texto) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('draggable', 'true');
    card.innerText = texto;

    card.addEventListener('dblclick', () => {
        const novoTexto = prompt("Edite a tarefa:", card.innerText);
        if (novoTexto) card.innerText = novoTexto;
    });

    colunaAFAzer.appendChild(card);
}

// 3. EVENTO DO BOTÃO (Configura apenas uma vez)
btnNovoCard.addEventListener('click', () => {
    const textoTarefa = prompt("O que precisa ser feito?");
    if (textoTarefa) {
        criarCard(textoTarefa);
    }
});

// 4. LÓGICA DE ARRASTAR GERAL
document.addEventListener("dragstart", (e) => {
    if (e.target.classList.contains("card")) {
        e.target.classList.add("dragging");
    }
});

document.addEventListener("dragend", (e) => {
    if (e.target.classList.contains("card")) {
        e.target.classList.remove("dragging");
    }
});

// 5. CONFIGURAÇÃO DAS COLUNAS (Onde o loop é necessário)
columns.forEach((column) => {
    const container = column.querySelector(".cards-container");

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
        column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("drag-over");
    });

    column.addEventListener("drop", (e) => {
        column.classList.remove("drag-over");
        const cardSendoArrastado = document.querySelector(".dragging");
        
        // Importante: Adicionamos ao container de cards daquela coluna específica
        container.appendChild(cardSendoArrastado);
    });
});