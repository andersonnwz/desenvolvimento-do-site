document.addEventListener("DOMContentLoaded", () => {
  // Tabela com os cupons da página de promoções
  const CUPONS_DISPONIVEIS = {
    ECONOMIA30: { desconto: 30, minimo: 200 },
    CELULAR50: { desconto: 50, minimo: 500 },
    SMART100: { desconto: 100, minimo: 800 },
    PHONE150: { desconto: 150, minimo: 1200 },
    SUPER200: { desconto: 200, minimo: 1500 },
    SMART300: { desconto: 300, minimo: 2500 }
  };

  // Lê os itens vindos do "Comprar agora" (smartcell_checkout) ou do carrinho (smartcell_carrinho)
  const itensCheckout = JSON.parse(localStorage.getItem("smartcell_checkout"));
  const itensCarrinho = JSON.parse(localStorage.getItem("smartcell_carrinho")) || [];

  const usandoCheckoutDireto = Array.isArray(itensCheckout) && itensCheckout.length > 0;
  const listaBruta = usandoCheckoutDireto
    ? itensCheckout
    : itensCarrinho.filter((item) => item.selecionado !== false);

  let produtosSelecionados = listaBruta.map((item) => ({
    ...item,
    quantidade: Number(item.quantidade) || 1
  }));

  const listaContainer = document.getElementById("lista-produtos-checkout");
  const contadorItens = document.getElementById("contador-itens");
  const subtotalEl = document.getElementById("subtotal-valor");
  const totalEl = document.getElementById("total-valor");
  const valorQrEl = document.getElementById("valor-qr");
  const mensagemErro = document.getElementById("mensagem-erro");
  const inputVale = document.getElementById("codigo-vale");

  function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function salvarAlteracoes() {
    if (usandoCheckoutDireto) {
      localStorage.setItem("smartcell_checkout", JSON.stringify(produtosSelecionados));
    } else {
      localStorage.setItem("smartcell_carrinho", JSON.stringify(produtosSelecionados));
    }
  }

  function calcularDesconto(subtotal) {
    const checkboxOutra = document.querySelector('input[name="formaPagamento"][value="outra"]');
    if (!checkboxOutra || !checkboxOutra.checked || !inputVale) {
      return { valor: 0, mensagem: "", valido: false };
    }

    const codigo = inputVale.value.trim().toUpperCase();
    if (!codigo) {
      return { valor: 0, mensagem: "", valido: false };
    }

    const cupom = CUPONS_DISPONIVEIS[codigo];
    if (!cupom) {
      return { valor: 0, mensagem: "Cupom inválido.", valido: false };
    }

    if (subtotal < cupom.minimo) {
      return {
        valor: 0,
        mensagem: `O cupom ${codigo} exige compras acima de ${formatarMoeda(cupom.minimo)}.`,
        valido: false
      };
    }

    return {
      valor: cupom.desconto,
      mensagem: `Cupom ${codigo} aplicado: -${formatarMoeda(cupom.desconto)}`,
      valido: true
    };
  }

  function renderizarProdutos() {
    listaContainer.innerHTML = "";
    let subtotal = 0;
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
      subtotal += item.preco * item.quantidade;
      totalUnidades += item.quantidade;

      const detalhesSpecs =
        item.specs ||
        (item.armazenamento && item.ram
          ? `${item.armazenamento} • ${item.ram} • Frete grátis`
          : "Frete grátis");

      const card = document.createElement("div");
      card.className = "produto-box";
      card.innerHTML = `
        <img src="${item.imagem || "../images/logo.png"}" alt="${item.nome}">
        <div class="produto-detalhes">
          <p class="produto-nome">${item.nome}</p>
          <p class="produto-specs">${detalhesSpecs}</p>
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

    const infoCupom = calcularDesconto(subtotal);
    const totalFinal = Math.max(0, subtotal - infoCupom.valor);

    contadorItens.textContent = `${totalUnidades} ${totalUnidades === 1 ? "item selecionado" : "itens selecionados"}`;
    subtotalEl.textContent = formatarMoeda(subtotal);
    totalEl.textContent = formatarMoeda(totalFinal);
    if (valorQrEl) valorQrEl.textContent = formatarMoeda(totalFinal);

    if (infoCupom.mensagem) {
      mensagemErro.textContent = infoCupom.mensagem;
      mensagemErro.style.color = infoCupom.valido ? "#16a34a" : "#dc2626";
    } else {
      mensagemErro.textContent = "";
      mensagemErro.style.color = "#dc2626";
    }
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

    salvarAlteracoes();
    renderizarProdutos();
  });

  // Recalcula o desconto em tempo real enquanto o usuário digita ou cola o cupom
  if (inputVale) {
    inputVale.addEventListener("input", () => {
      renderizarProdutos();
    });
  }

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

      renderizarProdutos();
    });
  });

  btnGerar.addEventListener("click", () => {
    mensagemErro.style.color = "#dc2626";

    if (produtosSelecionados.length === 0) {
      mensagemErro.textContent = "Adicione pelo menos um celular antes de gerar o pagamento.";
      return;
    }

    const selecionado = document.querySelector('input[name="formaPagamento"]:checked');
    if (!selecionado) {
      mensagemErro.textContent = "Por favor, selecione uma forma de pagamento.";
      return;
    }

    if (selecionado.value === "outra") {
      const codigo = inputVale ? inputVale.value.trim().toUpperCase() : "";
      if (!codigo) {
        mensagemErro.textContent = "Digite o código do cupom ou vale-presente.";
        return;
      }

      const subtotalAtual = produtosSelecionados.reduce(
        (acc, item) => acc + item.preco * item.quantidade,
        0
      );
      const infoCupom = calcularDesconto(subtotalAtual);

      if (!infoCupom.valido) {
        mensagemErro.textContent = infoCupom.mensagem;
        return;
      }
    }

    if (usandoCheckoutDireto) {
      localStorage.removeItem("smartcell_checkout");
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