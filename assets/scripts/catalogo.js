const PRODUTOS_CATALOGO = [
    {
        id: "galaxy-a35",
        nome: "Samsung Galaxy A35 5G 128GB Azul-escuro 6GB RAM.",
        preco: 1630,
        desconto: "60% OFF",
        parcelamento: "OU 12X SEM JUROS DE R$ 140",
        freteGratis: true,
        imagemPrincipal: "../images/tela inicial/S26.png",
        miniaturas: [
            "../images/tela inicial/S26.png",
            "../images/tela inicial/S26.png",
            "../images/tela inicial/S26.png"
        ],
        opcoesInterna: ["128GB", "256GB"],
        opcoesRam: ["6GB", "8GB"],
        internaInicial: "128GB",
        ramInicial: "6GB",
        destaques: [
            "Processador Exynos 1380 Octa-Core de 2.4GHz com 6GB de RAM.",
            "Bateria de 5000mAh.",
            "Resistente à água.",
            "Com sensor de impressão digital.",
            "Resistente a poeira e as quedas"
        ],
        fichaTecnica: "Tela Super AMOLED 6.6\" FHD+ 120Hz, Câmera tripla traseira de até 50MP, Dual SIM, 5G."
    },
    {
        id: "positivo-p51",
        nome: "Celular Simples Abre E Fecha De Teclado Positivo P51 4g",
        preco: 299,
        desconto: "15% OFF",
        parcelamento: "OU 6X SEM JUROS DE R$ 50",
        freteGratis: true,
        imagemPrincipal: "../images/tela inicial/S26.png",
        miniaturas: ["../images/tela inicial/S26.png"],
        opcoesInterna: ["128GB"],
        opcoesRam: ["8GB"],
        internaInicial: "128GB",
        ramInicial: "8GB",
        destaques: [
            "Design flip com abertura e fechamento prático.",
            "Teclado físico confortável e teclas bem espaçadas.",
            "Conectividade 4G e suporte a dois chips."
        ],
        fichaTecnica: "Modelo Positivo P51 4G, Rádio FM, Bluetooth, entrada para cartão microSD."
    },
    {
        id: "moto-g35",
        nome: "Smartphone Motorola Moto G35 5G",
        preco: 1630,
        desconto: "20% OFF",
        parcelamento: "OU 10X SEM JUROS DE R$ 163",
        freteGratis: true,
        imagemPrincipal: "../images/tela inicial/S26.png",
        miniaturas: ["../images/tela inicial/S26.png"],
        opcoesInterna: ["128GB", "256GB"],
        opcoesRam: ["8GB"],
        internaInicial: "256GB",
        ramInicial: "8GB",
        destaques: [
            "Conectividade 5G para navegação rápida.",
            "Tela ampla com ótima definição.",
            "Bateria de longa duração para o dia inteiro."
        ],
        fichaTecnica: "Motorola Moto G35 5G, até 256GB de armazenamento interno, 8GB de RAM."
    },
    {
        id: "galaxy-a57",
        nome: "Celular Samsung Galaxy A57 5G",
        preco: 2399,
        desconto: "18% OFF",
        parcelamento: "OU 12X SEM JUROS DE R$ 200",
        freteGratis: true,
        imagemPrincipal: "../images/tela inicial/S26.png",
        miniaturas: ["../images/tela inicial/S26.png"],
        opcoesInterna: ["128GB", "256GB"],
        opcoesRam: ["6GB", "8GB"],
        internaInicial: "128GB",
        ramInicial: "6GB",
        destaques: [
            "Desempenho ágil com suporte a 5G.",
            "Câmera versátil e acabamento moderno.",
            "Bateria durável com carregamento rápido."
        ],
        fichaTecnica: "Samsung Galaxy A57 5G, tela de alta fluidez, sensor biométrico, USB-C."
    }
];

const urlParams = new URLSearchParams(window.location.search);
const idDaUrl = urlParams.get("id");

const produtoAtual =
    PRODUTOS_CATALOGO.find((item) => item.id === idDaUrl) || PRODUTOS_CATALOGO[0];

let internaSelecionada = produtoAtual.internaInicial;
let ramSelecionada = produtoAtual.ramInicial;

const elThumbs = document.getElementById("galeria-thumbs");
const elImgPrincipal = document.getElementById("img-principal");
const elTitulo = document.getElementById("titulo-aparelho");
const elPreco = document.getElementById("preco-aparelho");
const elDesconto = document.getElementById("badge-desconto");
const elParcelamento = document.getElementById("texto-parcelamento");
const elFrete = document.getElementById("texto-frete");
const elLabelInterna = document.getElementById("label-interna");
const elLabelRam = document.getElementById("label-ram");
const elListaInterna = document.getElementById("lista-interna");
const elListaRam = document.getElementById("lista-ram");
const elListaDestaques = document.getElementById("lista-destaques");
const elBtnFicha = document.getElementById("btn-ficha-tecnica");
const elPainelFicha = document.getElementById("painel-ficha");
const elBtnAdd = document.getElementById("btn-adicionar-carrinho");
const elBtnComprar = document.getElementById("btn-comprar-agora");

function formatarMoedaBR(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

function renderizarMiniaturas() {
    elThumbs.innerHTML = "";
    produtoAtual.miniaturas.forEach((src, indice) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = `thumb-item ${indice === 0 ? "ativa" : ""}`;
        botao.innerHTML = `<img src="${src}" alt="Miniatura ${indice + 1} de ${produtoAtual.nome}">`;

        botao.addEventListener("click", () => {
            elImgPrincipal.src = src;
            document.querySelectorAll(".thumb-item").forEach((el) => el.classList.remove("ativa"));
            botao.classList.add("ativa");
        });

        elThumbs.appendChild(botao);
    });
}

function renderizarChips() {
    elLabelInterna.textContent = `MEMORIA INTERNA: ${internaSelecionada}`;
    elLabelRam.textContent = `MEMORIA RAM: ${ramSelecionada}`;

    elListaInterna.innerHTML = "";
    produtoAtual.opcoesInterna.forEach((opcao) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = opcao;
        btn.className = `chip-variacao ${opcao === internaSelecionada ? "selecionado" : ""}`;
        btn.addEventListener("click", () => {
            internaSelecionada = opcao;
            renderizarChips();
        });
        elListaInterna.appendChild(btn);
    });

    elListaRam.innerHTML = "";
    produtoAtual.opcoesRam.forEach((opcao) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = opcao;
        btn.className = `chip-variacao ${opcao === ramSelecionada ? "selecionado" : ""}`;
        btn.addEventListener("click", () => {
            ramSelecionada = opcao;
            renderizarChips();
        });
        elListaRam.appendChild(btn);
    });
}

function montarItemCarrinho() {
    return {
        id: `${produtoAtual.id}-${internaSelecionada}-${ramSelecionada}`,
        nome: produtoAtual.nome,
        preco: Number(produtoAtual.preco),
        armazenamento: internaSelecionada,
        ram: ramSelecionada,
        imagem: elImgPrincipal.getAttribute("src") || produtoAtual.imagemPrincipal,
        selecionado: true
    };
}

function irParaCarrinho() {
    const item = montarItemCarrinho();
    const carrinho = JSON.parse(localStorage.getItem("smartcell_carrinho")) || [];
    carrinho.push(item);
    localStorage.setItem("smartcell_carrinho", JSON.stringify(carrinho));
    window.location.href = "carrinho.html";
}

function comprarDireto() {
    const item = montarItemCarrinho();
    const carrinho = JSON.parse(localStorage.getItem("smartcell_carrinho")) || [];
    carrinho.push(item);
    localStorage.setItem("smartcell_carrinho", JSON.stringify(carrinho));
    localStorage.setItem("smartcell_checkout", JSON.stringify([item]));
    window.location.href = "pagamento.html";
}

function iniciarTelaProduto() {
    document.title = `${produtoAtual.nome} - Smart Cell`;
    elImgPrincipal.src = produtoAtual.imagemPrincipal;
    elImgPrincipal.alt = produtoAtual.nome;
    elTitulo.textContent = produtoAtual.nome;
    elPreco.textContent = formatarMoedaBR(produtoAtual.preco);

    if (produtoAtual.desconto) {
        elDesconto.textContent = produtoAtual.desconto;
        elDesconto.style.display = "inline-block";
    } else {
        elDesconto.style.display = "none";
    }

    elParcelamento.textContent = produtoAtual.parcelamento || "";
    elFrete.style.display = produtoAtual.freteGratis ? "inline-block" : "none";
    elPainelFicha.textContent = produtoAtual.fichaTecnica || "Informações técnicas em breve.";

    elListaDestaques.innerHTML = "";
    produtoAtual.destaques.forEach((linha) => {
        const li = document.createElement("li");
        li.textContent = linha;
        elListaDestaques.appendChild(li);
    });

    renderizarMiniaturas();
    renderizarChips();

    elBtnFicha?.addEventListener("click", () => {
        elPainelFicha.hidden = !elPainelFicha.hidden;
    });

    elBtnAdd?.addEventListener("click", irParaCarrinho);
    elBtnComprar?.addEventListener("click", comprarDireto);
}

iniciarTelaProduto();