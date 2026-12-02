document.addEventListener("DOMContentLoaded", () => {
    const brutosCheckout = JSON.parse(localStorage.getItem("smartcell_checkout")) || [];
    let produtosSelecionados = brutosCheckout.map((item)=> {
    const specsFormatadas =
      item.specs ||
      [item.armazenamento, item.ram].filter(Boolean).join(" • ") ||
      "Frete grátis";

    return {
      ...item,
      preco: Number(item.preco || 0),
      quantidade: Number(item.quantidade || 1),
      specs: specsFormatadas
    };
  });

  const listaContainer = document.getElementById("lista-produtos-checkout");
  const contadorItens = document.getElementById("contador-itens");
  const subtotalEl = document.getElementById("subtotal-valor");
  const totalEl = document.getElementById("total-valor");
  const valorQrEl = document.getElementById("valor-qr");
  const mensagemErro = document.getElementById("mensagem-erro");

  function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function salvarCheckout() {
    localStorage.setItem("smartcell_checkout", JSON.stringify(produtosSelecionados));
  }

  function renderizarProdutos() {
    listaContainer.innerHTML = "";
    let total = 0;
    let totalUnidades = 0;

    if (produtosSelecionados.length === 0) {
      listaContainer.innerHTML = `
        <div class="carrinho-vazio-aviso">
          Nenhum celular selecionado no momento. Volte à loja para escolher um aparelho.
        </div>
      `;
      contadorItens.textContent = "0 itens no pedido";
      subtotalEl.textContent = formatarMoeda(0);
      totalEl.textContent = formatarMoeda(0);
      if (valorQrEl) valorQrEl.textContent = formatarMoeda(0);
      return;
    }

    produtosSelecionados.forEach((item, index) => {
      total += item.preco * item.quantidade;
      totalUnidades += item.quantidade;

      const card = document.createElement("div");
      card.className = "produto-box";
      card.innerHTML = `
        <img src="${item.imagem || "../images/logo.png"}" alt="${item.nome}">
        <div class="produto-detalhes">
          <p class="produto-nome">${item.nome}</p>
          <p class="produto-specs">${item.specs || "Frete grátis"}</p>
          <div class="produto-rodape">
            <span class="produto-preco">${formatarMoeda(item.preco * item.quantidade)}</span>
            <div class="controle-qtd">
              <button type="button" class="btn-qtd" data-acao="diminuir" data-index="${index}">-</button>
              <span class="qtd-numero">${item.quantidade}</span>
              <button type="button" class="btn-qtd" data-acao="aumentar" data-index="${index}">+</button>
            </div>
          </div>
        </div>
      `;
      listaContainer.appendChild(card);
    });

    contadorItens.textContent = `${totalUnidades} ${totalUnidades === 1 ? "item selecionado" : "itens selecionados"}`;
    subtotalEl.textContent = formatarMoeda(total);
    totalEl.textContent = formatarMoeda(total);
    if (valorQrEl) valorQrEl.textContent = formatarMoeda(total);
  }

  // Botões de + e - para ajustar quantidade do produto escolhido
  listaContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("btn-qtd")) return;

    const index = Number(e.target.dataset.index);
    const acao = e.target.dataset.acao;

    if (acao === "aumentar") {
      produtosSelecionados[index].quantidade += 1;
    } else if (acao === "diminuir") {
      if (produtosSelecionados[index].quantidade > 1) {
        produtosSelecionados[index].quantidade -= 1;
      } else {
        produtosSelecionados.splice(index, 1);
      }
    }

    // Salva qualquer alteração de quantidade feita no checkout
    localStorage.setItem("carrinhoSmartCell", JSON.stringify(produtosSelecionados));
    renderizarProdutos();
  });

  // Renderiza a lista assim que a página abre
  renderizarProdutos();

  // ==========================================
  // LÓGICA DAS FORMAS DE PAGAMENTO
  // ==========================================
  const checkboxes = document.querySelectorAll('input[name="formaPagamento"]');
  const cardsOpcao = document.querySelectorAll(".opcao-card");

  const paineisExtras = {
    boleto: document.getElementById("info-boleto"),
    cartao: document.getElementById("dados-cartao"),
    outra: document.getElementById("info-outra")
  };

  const btnGerar = document.getElementById("btn-gerar-pagamento");
  const btnVoltar = document.getElementById("btn-voltar");
  const btnCopiarPix = document.getElementById("btn-copiar-pix");
  const telaPagamento = document.getElementById("tela-pagamento");
  const telaQrcode = document.getElementById("tela-qrcode");

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      mensagemErro.textContent = "";
      cardsOpcao.forEach((card) => card.classList.remove("selecionada"));
      Object.values(paineisExtras).forEach((painel) => {
        if (painel) painel.classList.add("oculto");
      });

      if (checkbox.checked) {
        checkboxes.forEach((outro) => {
          if (outro !== checkbox) outro.checked = false;
        });

        checkbox.closest(".opcao-card").classList.add("selecionada");
        if (paineisExtras[checkbox.value]) {
          paineisExtras[checkbox.value].classList.remove("oculto");
        }
      }
    });
  });

  btnGerar.addEventListener("click", () => {
    if (produtosSelecionados.length === 0) {
      mensagemErro.textContent = "Adicione pelo menos um celular antes de gerar o pagamento.";
      return;
    }

    const selecionado = document.querySelector('input[name="formaPagamento"]:checked');
    if (!selecionado) {
      mensagemErro.textContent = "Por favor, selecione uma forma de pagamento.";
      return;
    }

    telaPagamento.classList.add("oculto");
    telaQrcode.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (btnCopiarPix) {
    btnCopiarPix.addEventListener("click", () => {
      const inputPix = document.getElementById("codigo-pix");
      navigator.clipboard.writeText(inputPix.value);
      btnCopiarPix.textContent = "Copiado!";
      setTimeout(() => {
        btnCopiarPix.textContent = "Copiar";
      }, 2000);
    });
  }

  if (btnVoltar) {
    btnVoltar.addEventListener("click", () => {
      telaQrcode.classList.add("oculto");
      telaPagamento.classList.remove("oculto");
    });
  }
});