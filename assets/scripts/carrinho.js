const containerCarrinho = document.getElementById("lista-carrinho");

let itensCarrinho = JSON.parse(localStorage.getItem("smartcell_carrinho")) || [];

function mostrarAviso(mensagem) {
    const modal = document.getElementById("modal-aviso");
    const texto = document.getElementById("modal-mensagem");
    const btnFechar = document.getElementById("btn-fechar-modal");

    if (!modal || !texto) return;

    texto.textContent = mensagem;
    modal.showModal();

    btnFechar.onclick = () => modal.close();
    modal.onclick = (e) => {
        if (e.target === modal) modal.close();
    };
}


function formatarPrecoBR(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

function salvarCarrinho() {
    localStorage.setItem("smartcell_carrinho", JSON.stringify(itensCarrinho));
}

function renderizarCarrinho() {
    if (!containerCarrinho) return;

    if (itensCarrinho.length === 0) {
        containerCarrinho.innerHTML = `
            <div class="topo-selecao">
                <span>Seu carrinho está vazio.</span>
            </div>
            <a href="categorias.html" class="btn-ver-celulares">
                VER CELULARES
            </a>
        `;
        return;
    }


    const todosSelecionados = itensCarrinho.every((item) => item.selecionado !== false);

    const totalSelecionado = itensCarrinho
        .filter((item) => item.selecionado !== false)
        .reduce((soma, item) => soma + Number(item.preco || 0), 0);

    const htmlItens = itensCarrinho
        .map((item, indice) => {
            const marcado = item.selecionado !== false ? "checked" : "";
            const specs = [item.armazenamento, item.ram].filter(Boolean);

            return `
                <article class="item-carrinho">
                    <div class="item-esquerda">
                        <input
                            type="checkbox"
                            class="check-item"
                            data-indice="${indice}"
                            ${marcado}
                            aria-label="Selecionar ${item.nome}"
                        >
                        <img src="${item.imagem || ""}" alt="${item.nome}">
                        <span class="item-titulo">${item.nome}</span>
                    </div>

                    <div class="item-direita">
                        <div class="specs-badges">
                            ${specs.map((spec) => `<span class="badge-spec">${spec}</span>`).join("")}
                        </div>

                        <div class="preco-bloco">
                            <span class="frete-gratis">Frete grátis</span>
                            <strong class="preco-valor">${formatarPrecoBR(item.preco)}</strong>
                        </div>

                        <button
                            type="button"
                            class="btn-remover-item"
                            data-remover="${indice}"
                            style="btn-remover-item"
                        >
                            Remover
                        </button>
                    </div>
                </article>
            `;
        })
        .join("");

    containerCarrinho.innerHTML = `
        <label class="topo-selecao">
            <input
                type="checkbox"
                id="selecionar-todos"
                ${todosSelecionados ? "checked" : ""}
            >
            <span>TODOS OS PRODUTOS</span>
        </label>

        ${htmlItens}

        <div class="rodape-carrinho">
            <button type="button" id="btn-finalizar-compra" class="btn-comprar">
                COMPRAR
            </button>

            <div class="caixa-total">
                <span>TOTAL:</span>
                <strong id="valor-total-carrinho">${formatarPrecoBR(totalSelecionado)}</strong>
            </div>
        </div>
    `;

    configurarEventos();
}

function configurarEventos() {
    const checkTodos = document.getElementById("selecionar-todos");
    const checksIndividuais = document.querySelectorAll(".check-item");
    const botoesRemover = document.querySelectorAll("[data-remover]");
    const btnComprar = document.getElementById("btn-finalizar-compra");

    checkTodos?.addEventListener("change", (evento) => {
        const estado = evento.target.checked;
        itensCarrinho = itensCarrinho.map((item) => ({
            ...item,
            selecionado: estado
        }));
        salvarCarrinho();
        renderizarCarrinho();
    });

    checksIndividuais.forEach((checkbox) => {
        checkbox.addEventListener("change", (evento) => {
            const indice = Number(evento.target.dataset.indice);
            if (!itensCarrinho[indice]) return;
            itensCarrinho[indice].selecionado = evento.target.checked;
            salvarCarrinho();
            renderizarCarrinho();
        });
    });

    botoesRemover.forEach((botao) => {
        botao.addEventListener("click", (evento) => {
            const indice = Number(evento.target.dataset.remover);
            itensCarrinho.splice(indice, 1);
            salvarCarrinho();
            renderizarCarrinho();
        });
    });

    btnComprar?.addEventListener("click", () => {
        const selecionados = itensCarrinho.filter((item) => item.selecionado !== false);

        if (selecionados.length === 0) {
            mostrarAviso("Selecione pelo menos um produto para continuar.");
            return;
        }

        localStorage.setItem("smartcell_checkout", JSON.stringify(selecionados));
        window.location.href = "../pages/pagamento.html";
    });
}

renderizarCarrinho();