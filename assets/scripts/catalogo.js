const IMAGENS_CATALOGO = [
    "S26.png",
    "iphone 17 pro max.png",
    "g35 5g.png",
    "redimi 14 pro 5g.png",
    "A35 5G.png",
    "iphone 17 e.png",
    "motorola edg fusion 70.png",
    "a57 5g.png",
    "positivo flip.png",
    "oppo a6t.png",
    "iphone 17 normal.png",
    "iphone 17 pro.png",
    "iphone 16.png",
    "iphone 16e.png",
    "s25 ultra.png",
    "s25 fe.png",
    "a56 5g.png",
    "A36 5G.png",
    "a16 5g.png",
    "g56 5g.png",
    "g86.png",
    "edge 60 pro.png",
    "motorola razr 60 ultra.png",
    "redimi Note14.png",
    "xiome 15 Ultra.png"
];

function caminhoImagemCatalogo(indice) {
    return "../images/CELL PNG/" + encodeURIComponent(IMAGENS_CATALOGO[indice]);
}

function slugificarNome(nome) {
    return nome
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

const DADOS_BASE_CATALOGO = [
    ["Samsung Galaxy S26", 4299, "Premium", "Smartphone de categoria superior com conectividade 5G."],
    ["iPhone 17 Pro Max", 12799, "Premium", "Tela OLED 6,9 polegadas, 256 GB, chip A19 Pro e câmera de 48 MP."],
    ["Motorola Moto G35 5G", 1001, "Básico", "128 GB, tela de 6,72 polegadas, câmera de 50 MP e bateria de 5000 mAh."],
    ["Xiaomi Redmi Note 14 Pro 5G", 1808, "Médio", "256 GB, tela AMOLED, câmera de 200 MP e bateria de 5110 mAh."],
    ["Samsung Galaxy A35 5G", 1630, "Médio", "128 GB, tela AMOLED, Exynos 1380 e bateria de 5000 mAh."],
    ["iPhone 17e", 4299, "Premium", "Smartphone Apple voltado ao uso cotidiano e ao ecossistema iOS."],
    ["Motorola Edge 70 Fusion", 2249, "Médio", "Smartphone intermediário para aplicativos e entretenimento."],
    ["Samsung Galaxy A57 5G", 2399, "Médio", "Smartphone intermediário com conectividade 5G."],
    ["Positivo Flip", 299, "Básico", "Celular dobrável com teclado físico, ideal para ligações."],
    ["OPPO A6t", 799, "Básico", "Smartphone de entrada para tarefas cotidianas."],
    ["iPhone 17", 5999, "Premium", "256 GB, chip A19, tela OLED de 6,3 polegadas e câmera de 48 MP."],
    ["iPhone 17 Pro", 8999, "Premium", "256 GB, chip A19 Pro, tela OLED e câmera de 48 MP."],
    ["iPhone 16", 4299, "Premium", "128 GB, chip A18, tela OLED de 6,1 polegadas e câmera de 48 MP."],
    ["iPhone 16e", 3499, "Premium", "128 GB, chip A18, tela OLED e câmera de 48 MP."],
    ["Samsung Galaxy S25 Ultra", 6999, "Premium", "256 GB, Snapdragon 8 Elite, câmera de 200 MP e bateria de 5000 mAh."],
    ["Samsung Galaxy S25 FE", 3299, "Premium", "Smartphone da linha Galaxy S com recursos avançados."],
    ["Samsung Galaxy A56 5G", 1999, "Médio", "128 GB, Exynos 1580, tela AMOLED e bateria de 5000 mAh."],
    ["Samsung Galaxy A36 5G", 1599, "Médio", "128 GB, Snapdragon 6 Gen 3, câmera de 50 MP e bateria de 5000 mAh."],
    ["Samsung Galaxy A16 5G", 799, "Básico", "128 GB, tela AMOLED, câmera de 50 MP e bateria de 5000 mAh."],
    ["Motorola Moto G56 5G", 1299, "Médio", "256 GB, Dimensity 7060, câmera de 50 MP e bateria de 5200 mAh."],
    ["Motorola Moto G86 5G", 1699, "Médio", "Smartphone intermediário para aplicativos, fotos e entretenimento."],
    ["Motorola Edge 60 Pro", 2999, "Premium", "Smartphone da linha Edge com recursos avançados."],
    ["Motorola Razr 60 Ultra", 7999, "Premium", "Smartphone dobrável com tela externa e design compacto."],
    ["Xiaomi Redmi Note 14", 1099, "Básico", "128 GB, Helio G99 Ultra, câmera de 108 MP e bateria de 5500 mAh."],
    ["Xiaomi 15 Ultra", 6999, "Premium", "Smartphone de alto desempenho com sistema de câmeras Leica."]
];

const PRODUTOS_CATALOGO = DADOS_BASE_CATALOGO.map(([nome, preco, categoria, descricao], indice) => {
    const imgUrl = caminhoImagemCatalogo(indice);
    const parcela = Math.max(1, Math.round(preco / 12));

    return {
        id: slugificarNome(nome),
        nome,
        preco,
        desconto: categoria === "Premium" ? "15% OFF" : "20% OFF",
        parcelamento: `OU 12X SEM JUROS DE R$ ${parcela}`,
        freteGratis: true,
        imagemPrincipal: imgUrl,
        miniaturas: [imgUrl],
        opcoesInterna: ["128GB", "256GB"],
        opcoesRam: ["6GB", "8GB"],
        internaInicial: "128GB",
        ramInicial: "8GB",
        destaques: [
            descricao,
            `Categoria: ${categoria}.`,
            "Envio com frete grátis para todo o Brasil."
        ],
        fichaTecnica: `${nome} — Categoria ${categoria}. ${descricao}`
    };
});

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
    if (!elThumbs) return;
    elThumbs.innerHTML = "";
    produtoAtual.miniaturas.forEach((src, indice) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = `thumb-item ${indice === 0 ? "ativa" : ""}`;
        botao.innerHTML = `<img src="${src}" alt="Miniatura ${indice + 1} de ${produtoAtual.nome}">`;

        botao.addEventListener("click", () => {
            if (elImgPrincipal) elImgPrincipal.src = src;
            document.querySelectorAll(".thumb-item").forEach((el) => el.classList.remove("ativa"));
            botao.classList.add("ativa");
        });

        elThumbs.appendChild(botao);
    });
}

function renderizarChips() {
    if (elLabelInterna) elLabelInterna.textContent = `MEMORIA INTERNA: ${internaSelecionada}`;
    if (elLabelRam) elLabelRam.textContent = `MEMORIA RAM: ${ramSelecionada}`;

    if (elListaInterna) {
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
    }

    if (elListaRam) {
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
}

function montarItemCarrinho() {
    return {
        id: `${produtoAtual.id}-${internaSelecionada}-${ramSelecionada}`,
        nome: produtoAtual.nome,
        preco: Number(produtoAtual.preco),
        armazenamento: internaSelecionada,
        ram: ramSelecionada,
        imagem: elImgPrincipal?.getAttribute("src") || produtoAtual.imagemPrincipal,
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
    if (elImgPrincipal) {   
        elImgPrincipal.src = produtoAtual.imagemPrincipal;
        elImgPrincipal.alt = produtoAtual.nome;
    }
    if (elTitulo) elTitulo.textContent = produtoAtual.nome;
    if (elPreco) elPreco.textContent = formatarMoedaBR(produtoAtual.preco);

    if (elDesconto) {
        if (produtoAtual.desconto) {
            elDesconto.textContent = produtoAtual.desconto;
            elDesconto.style.display = "inline-block";
        } else {
            elDesconto.style.display = "none";
        }
    }

    if (elParcelamento) elParcelamento.textContent = produtoAtual.parcelamento || "";
    if (elFrete) elFrete.style.display = produtoAtual.freteGratis ? "inline-block" : "none";
    if (elPainelFicha) elPainelFicha.textContent = produtoAtual.fichaTecnica || "Informações técnicas em breve.";

    if (elListaDestaques) {
        elListaDestaques.innerHTML = "";
        produtoAtual.destaques.forEach((linha) => {
            const li = document.createElement("li");
            li.textContent = linha;
            elListaDestaques.appendChild(li);
        });
    }

    renderizarMiniaturas();
    renderizarChips();

    elBtnFicha?.addEventListener("click", () => {
        const termoBusca = `${produtoAtual.nome} ficha técnica`;
        const urlGoogle = `https://www.google.com/search?q=${encodeURIComponent(termoBusca)}`;
        window.open(urlGoogle, "_blank", "noopener,noreferrer");
    });

    elBtnAdd?.addEventListener("click", irParaCarrinho);
    elBtnComprar?.addEventListener("click", comprarDireto);
}

iniciarTelaProduto();