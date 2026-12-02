
document.addEventListener("DOMContentLoaded", function () {
  const btnComprar = document.getElementById("btn-comprar");
  const valorTotalEl = document.getElementById("valor-total");

  if (btnComprar && valorTotalEl) {
    btnComprar.addEventListener("click", function () {
      const textoTotal = valorTotalEl.textContent.trim();
      const valorNumerico = parseFloat(
        textoTotal.replace(/[^\d,]/g, "").replace(",", ".")
      );

      if (!valorNumerico || valorNumerico <= 0) {
        alert("Adicione pelo menos um item ao carrinho antes de comprar.");
        return;
      }

      localStorage.setItem("totalCarrinho", textoTotal);
      window.location.href = "pagamento.html";
    });
  }

  const totalPagamentoEl = document.getElementById("total-pagamento");
  if (totalPagamentoEl) {
    const totalSalvo = localStorage.getItem("totalCarrinho");
    if (totalSalvo) {
      totalPagamentoEl.textContent = totalSalvo;
    }
  }
});


const listaEl = document.getElementById("lista-itens-carrinho");
const selecionarTodosEl = document.getElementById("selecionar-todos");
const valorTotalEl = document.getElementById("valor-total");
const btnComprarEl = document.getElementById("btn-comprar");

let itensCarrinho = JSON.parse(localStorage.getItem("smartcell_carrinho")) || [];

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

function salvarCarrinho() {
    localStorage.setItem("smartcell_carrinho", JSON.stringify(itensCarrinho));
}

function atualizarTotal() {
    const total = itensCarrinho
        .filter((item) => item.selecionado)
        .reduce((soma, item) => soma + Number(item.preco || 0), 0);

    valorTotalEl.textContent = formatarMoeda(total);

    const todosMarcados =
        itensCarrinho.length > 0 && itensCarrinho.every((item) => item.selecionado);
    selecionarTodosEl.checked = todosMarcados;
}

function renderizarCarrinho() {
    listaEl.innerHTML = "";

    if (itensCarrinho.length === 0) {
        listaEl.innerHTML = `<p class="item-carrinho">Seu carrinho está vazio.</p>`;
        atualizarTotal();
        return;
    }

    itensCarrinho.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "item-carrinho";

        card.innerHTML = `
            <div class="item-esquerda">
                <input
                    type="checkbox"
                    class="check-item"
                    data-index="${index}"
                    ${item.selecionado ? "checked" : ""}
                >
                <img src="${item.imagem}" alt="${item.nome}">
                <span class="item-titulo">${item.nome}</span>
            </div>

            <div class="item-direita">
                <div class="specs-badges">
                    ${item.armazenamento ? `<span class="badge-spec">${item.armazenamento}</span>` : ""}
                    ${item.ram ? `<span class="badge-spec">${item.ram}</span>` : ""}
                </div>

                <div class="preco-bloco">
                    <span class="frete-gratis">Frete grátis</span>
                    <strong class="preco-valor">${formatarMoeda(Number(item.preco || 0))}</strong>
                </div>
            </div>
        `;

        listaEl.appendChild(card);
    });

    document.querySelectorAll(".check-item").forEach((checkbox) => {
        checkbox.addEventListener("change", (e) => {
            const idx = Number(e.target.dataset.index);
            itensCarrinho[idx].selecionado = e.target.checked;
            salvarCarrinho();
            atualizarTotal();
        });
    });

    atualizarTotal();
}

selecionarTodosEl?.addEventListener("change", (e) => {
    const marcado = e.target.checked;
    itensCarrinho = itensCarrinho.map((item) => ({
        ...item,
        selecionado: marcado
    }));
    salvarCarrinho();
    renderizarCarrinho();
});

btnComprarEl?.addEventListener("click", () => {
    const selecionados = itensCarrinho.filter((item) => item.selecionado);

    if (selecionados.length === 0) {
        alert("Selecione pelo menos um produto para continuar.");
        return;
    }

    localStorage.setItem("smartcell_checkout", JSON.stringify(selecionados));
    window.location.href = "pagamento.html";
});

renderizarCarrinho();


