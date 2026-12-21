
// ========================================
// 1. MENU RESPONSIVO
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("show");

        const aberto = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", aberto);
        menuToggle.innerHTML = aberto
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
}

// ========================================
// 2. LISTA DE PRODUTOS
// ========================================

const produtos = [
    // BANHEIRO

{
    id: 1,
    nome: "Cuba de Banheiro",
    categoria: "banheiro",
    preco: 189.90,
    descricao: "Cuba para banheiro.",
    icone: "fa-bath",
    imagem: "img/cuba-banheiro.jpg"
},

    {
        id: 2,
        nome: "Chuveiro Elétrico",
        categoria: "banheiro",
        preco: 119.90,
        descricao: "Chuveiro elétrico.",
        icone: "fa-shower",
        imagem: "img/chuveiro.jpg"
    },
    {
        id: 3,
        nome: "Vaso Sanitário",
        categoria: "banheiro",
        preco: 349.90,
        descricao: "Vaso sanitário para banheiro.",
        icone: "fa-toilet",
        imagem:"img/vaso-sanitario.jpg"
    },

    // COZINHA
    {
        id: 4,
        nome: "Pia de Inox",
        categoria: "cozinha",
        preco: 229.90,
        descricao: "Pia de aço inoxidável.",
        icone: "fa-sink",
        imagem:"img/pia-cozinha.jpg"
    },
    {
        id: 5,
        nome: "Torneira para Cozinha",
        categoria: "cozinha",
        preco: 89.90,
        descricao: "Torneira para cozinha.",
        icone: "fa-faucet",
        imagem:"img/torneira-cozinha.jpg"
    },
    {
        id: 6,
        nome: "Puxador para Armário",
        categoria: "cozinha",
        preco: 19.90,
        descricao: "Puxador para móveis.",
        icone: "fa-grip",
        imagem:"img/puxador-cozinha.jpg"
    },

    // ILUMINAÇÃO
    {
        id: 7,
        nome: "Lâmpada LED",
        categoria: "iluminacao",
        preco: 14.90,
        descricao: "Lâmpada LED econômica.",
        icone: "fa-lightbulb",
        imagem:"img/lampada.jpg"
    },
    {
        id: 8,
        nome: "Painel LED",
        categoria: "iluminacao",
        preco: 59.90,
        descricao: "Painel de iluminação LED.",
        icone: "fa-border-all",
        imagem:"img/painel.jpg"
    },
    {
        id: 9,
        nome: "Luminária Pendente",
        categoria: "iluminacao",
        preco: 149.90,
        descricao: "Luminária para ambientes internos.",
        icone: "fa-lightbulb",
        imagem: "img/lampada-led.jpg"
    },

    // PINTURA
    {
        id: 10,
        nome: "Tinta Acrílica",
        categoria: "pintura",
        preco: 189.90,
        descricao: "Tinta para pintura de paredes.",
        icone: "fa-paint-roller",
        imagem:"img/tinta.jpg"
    },
    {
        id: 11,
        nome: "Rolo de Pintura",
        categoria: "pintura",
        preco: 24.90,
        descricao: "Rolo para pintura.",
        icone: "fa-paint-roller",
        imagem:"img/rolo.jpg"
    },
    {
        id: 12,
        nome: "Trincha",
        categoria: "pintura",
        preco: 12.90,
        descricao: "Trincha para acabamento.",
        icone: "fa-brush",
        imagem:"img/trincha.jpg"
    },

    // ELÉTRICA
    {
        id: 13,
        nome: "Tomada Elétrica",
        categoria: "eletrica",
        preco: 16.90,
        descricao: "Tomada elétrica.",
        icone: "fa-plug",
        imagem:"img/tomada.jpg"
    },
    {
        id: 14,
        nome: "Disjuntor",
        categoria: "eletrica",
        preco: 29.90,
        descricao: "Disjuntor elétrico.",
        icone: "fa-bolt",
        imagem:"img/disjuntor.jpg"
    },
    {
        id: 15,
        nome: "Fio Elétrico",
        categoria: "eletrica",
        preco: 89.90,
        descricao: "Fio para instalação elétrica.",
        icone: "fa-bolt",
        imagem:"img/fio.jpg.jpg"
    },

    // FERRAMENTAS
    {
        id: 16,
        nome: "Furadeira",
        categoria: "ferramentas",
        preco: 299.90,
        descricao: "Furadeira elétrica.",
        icone: "fa-screwdriver-wrench",
        imagem: "img/furadeira.jpg"
    },
    {
        id: 17,
        nome: "Martelo",
        categoria: "ferramentas",
        preco: 39.90,
        descricao: "Martelo para trabalhos gerais.",
        icone: "fa-hammer",
        imagem:"img/martelo.jpg"
    },
    {
        id: 18,
        nome: "Trena",
        categoria: "ferramentas",
        preco: 24.90,
        descricao: "Trena para medições.",
        icone: "fa-ruler",
        imagem: "img/trena.jpg"
    }
];

// ========================================
// 3. ELEMENTOS DA PÁGINA
// ========================================

const productsGrid = document.getElementById("productsGrid");
const productsCount = document.getElementById("productsCount");
const searchProduct = document.getElementById("searchProduct");
const filterButtons = document.querySelectorAll(".filter-btn");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

let categoriaAtual = "todos";

const STORAGE_KEY = "elShaddayCarrinho";

// ========================================
// 4. FORMATAÇÃO DE PREÇOS
// ========================================

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ========================================
// 5. CARREGAR CARRINHO
// ========================================

function carregarCarrinho() {
    try {
        const dados = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

let carrinho = carregarCarrinho();

// ========================================
// 6. EXIBIR PRODUTOS
// ========================================

function exibirProdutos(lista) {
    if (!productsGrid) return;

    productsGrid.innerHTML = "";

    if (lista.length === 0) {
        productsGrid.innerHTML = `
            <p class="no-products">
                Nenhum produto encontrado.
            </p>
        `;

        if (productsCount) {
            productsCount.textContent = "0 produtos";
        }

        return;
    }

    lista.forEach(produto => {
        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
    ${
        produto.imagem
            ? `<img src="${produto.imagem}" alt="${produto.nome}">`
            : `<div class="product-placeholder">
                    <i class="fa-solid ${produto.icone}"></i>
                </div>`
    }
</div>

            <div class="product-details">
                <span class="product-category">
                    ${produto.categoria}
                </span>

                <h3>${produto.nome}</h3>

                <p class="product-description">
                    ${produto.descricao}
                </p>

                <p class="product-price">
                    ${formatarPreco(produto.preco)}
                </p>

                <button class="product-button" data-id="${produto.id}">
                    <i class="fa-solid fa-cart-plus"></i>
                    Adicionar ao carrinho
                </button>
            </div>
        `;

        productsGrid.appendChild(card);
    });

    if (productsCount) {
        productsCount.textContent = `${lista.length} produtos`;
    }
}

// ========================================
// 7. FILTRAR E PESQUISAR
// ========================================

function filtrarProdutos() {
    const pesquisa = searchProduct
        ? searchProduct.value.trim().toLowerCase()
        : "";

    const pesquisaNormalizada = pesquisa.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const resultado = produtos.filter(produto => {
        const nome = produto.nome.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const descricao = produto.descricao.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const categoriaCorresponde =
            categoriaAtual === "todos" ||
            produto.categoria === categoriaAtual;

        const pesquisaCorresponde =
            nome.includes(pesquisaNormalizada) ||
            descricao.includes(pesquisaNormalizada);

        return categoriaCorresponde && pesquisaCorresponde;
    });

    exibirProdutos(resultado);
}

// Botões de filtro

filterButtons.forEach(botao => {
    botao.addEventListener("click", () => {
        categoriaAtual = botao.dataset.category;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        botao.classList.add("active");

        filtrarProdutos();
    });
});

// Pesquisa

if (searchProduct) {
    searchProduct.addEventListener("input", filtrarProdutos);
}

// Categorias da página inicial

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        categoriaAtual = card.dataset.category;

        filterButtons.forEach(botao => {
            botao.classList.toggle(
                "active",
                botao.dataset.category === categoriaAtual
            );
        });

        filtrarProdutos();
    });
});

// ========================================
// 8. ADICIONAR AO CARRINHO
// ========================================

function salvarCarrinho() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho));
}

function adicionarAoCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            quantidade: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();
}

// Clique nos botões dos produtos

if (productsGrid) {
    productsGrid.addEventListener("click", event => {
        const botao = event.target.closest(".product-button");

        if (!botao) return;

        adicionarAoCarrinho(Number(botao.dataset.id));

        botao.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado!';

        setTimeout(() => {
            botao.innerHTML =
                '<i class="fa-solid fa-cart-plus"></i> Adicionar ao carrinho';
        }, 1200);
    });
}

// ========================================
// 9. ATUALIZAR CARRINHO
// ========================================

function atualizarCarrinho() {
    const quantidadeTotal = carrinho.reduce(
        (total, item) => total + item.quantidade,
        0
    );

    if (cartCount) {
        cartCount.textContent = quantidadeTotal;
    }

    if (!cartItems) return;
    if (carrinho.length === 0) {
    cartItems.innerHTML = `
        <p>Seu carrinho está vazio.</p>
    `;

    document.getElementById("cartCheckout").hidden = true;

    return;
}

document.getElementById("cartCheckout").hidden = false;

    let total = 0;

    cartItems.innerHTML = "";

    carrinho.forEach(item => {
        const produto = produtos.find(p => p.id === item.id);

        if (!produto) return;

        const subtotal = produto.preco * item.quantidade;
        total += subtotal;

        const elemento = document.createElement("div");

        elemento.className = "cart-item";

        elemento.innerHTML = `
            <div>
                <h3>${produto.nome}</h3>
                <p>${formatarPreco(produto.preco)}</p>
                <div class="cart-quantity">
                <button class="quantity-button" data-action="diminuir" data-id="${produto.id}" aria-label="Diminuir quantidade">−</button>

            <span>${item.quantidade}</span>

            <button class="quantity-button" data-action="aumentar" data-id="${produto.id}" aria-label="Aumentar quantidade">+</button>
            </div>
                <p>Subtotal: ${formatarPreco(subtotal)}</p>
            </div>

            <button
                class="remove-cart-item"
                data-id="${produto.id}"
                aria-label="Remover ${produto.nome} do carrinho"
            >
                <i class="fa-solid fa-trash"></i>
                Remover
            </button>
        `;

        cartItems.appendChild(elemento);
    });
    document.getElementById("cartTotal").textContent =
    formatarPreco(total);
    const totalElemento = document.createElement("h3");

    totalElemento.textContent = `Total: ${formatarPreco(total)}`;

    cartItems.appendChild(totalElemento);
}

// ========================================
// 10. REMOVER PRODUTOS DO CARRINHO
// ========================================


if (cartItems) {
    cartItems.addEventListener("click", event => {
        const botaoQuantidade = event.target.closest(".quantity-button");
        const botaoRemover = event.target.closest(".remove-cart-item");

        if (botaoQuantidade) {
            const id = Number(botaoQuantidade.dataset.id);
            const item = carrinho.find(item => item.id === id);

            if (!item) return;

            if (botaoQuantidade.dataset.action === "aumentar") {
                item.quantidade++;
            } else if (botaoQuantidade.dataset.action === "diminuir") {
                item.quantidade--;

                if (item.quantidade <= 0) {
                    carrinho = carrinho.filter(item => item.id !== id);
                }
            }

            salvarCarrinho();
            atualizarCarrinho();
            return;
        }

        if (botaoRemover) {
            const id = Number(botaoRemover.dataset.id);

            carrinho = carrinho.filter(item => item.id !== id);

            salvarCarrinho();
            atualizarCarrinho();
        }
    });
}


// ========================================
// 11. ANO AUTOMÁTICO DO RODAPÉ
// ========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// ========================================
// 12. INICIALIZAÇÃO
// ========================================

exibirProdutos(produtos);
atualizarCarrinho();

// ========================================
// 13. ASSISTENTE DE REPAROS
// ========================================


const assistantForm = document.getElementById("assistantForm");
const assistantInput = document.getElementById("assistantInput");
const assistantContent = document.querySelector(".assistant-content");
const assistantSuggestions = document.querySelector(".assistant-suggestions");

// Adicionar mensagem na conversa
function adicionarMensagem(texto, tipo) {
    const mensagem = document.createElement("div");

    mensagem.className = tipo === "usuario"
        ? "user-message"
        : "assistant-message";

    const textoMensagem = document.createElement("p");
    textoMensagem.textContent = texto;

    mensagem.appendChild(textoMensagem);
    assistantContent.appendChild(mensagem);

    assistantContent.scrollTop = assistantContent.scrollHeight;

    return mensagem;
}

// Enviar mensagem para a inteligência artificial
async function enviarMensagem(texto) {
    const mensagem = texto.trim();

    if (!mensagem) return;

    adicionarMensagem(mensagem, "usuario");

    const carregando = adicionarMensagem(
        "Estou preparando sua resposta...",
        "assistente"
    );

    try {
        const resposta = await fetch("/api/assistente", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ mensagem })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.resposta || "Erro ao consultar o assistente.");
        }

        carregando.querySelector("p").textContent = dados.resposta;

    } catch (erro) {
        console.error("Erro:", erro);

        carregando.querySelector("p").textContent =
            "Não consegui responder agora. Verifique se o servidor e o Ollama estão funcionando.";
    }

    assistantContent.scrollTop = assistantContent.scrollHeight;
}

// Formulário de mensagens
if (assistantForm && assistantInput && assistantContent) {
    assistantForm.addEventListener("submit", event => {
        event.preventDefault();

        const mensagem = assistantInput.value;

        assistantInput.value = "";

        enviarMensagem(mensagem);
    });
}

// Botões de sugestões
if (assistantSuggestions) {
    assistantSuggestions.querySelectorAll("button").forEach(botao => {
        botao.addEventListener("click", () => {
            enviarMensagem(botao.textContent);
        });
    });
}


// Formulário de conversa

if (assistantForm && assistantInput && assistantContent) {
    assistantForm.addEventListener("submit", event => {
        event.preventDefault();

        enviarMensagem(assistantInput.value);

        assistantInput.value = "";
    });
}

// Botões de sugestões

if (assistantSuggestions) {
    assistantSuggestions.querySelectorAll("button").forEach(botao => {
        botao.addEventListener("click", () => {
            enviarMensagem(botao.textContent);
        });
    });
}

// CALCULADORA DE PISOS

const floorCalculator = document.getElementById("floorCalculator");

if (floorCalculator) {
    floorCalculator.addEventListener("submit", function(event) {
        event.preventDefault();

        const largura = Number(document.getElementById("floorWidth").value);
        const comprimento = Number(document.getElementById("floorLength").value);
        const rendimentoCaixa = Number(document.getElementById("floorBox").value);
        const margem = Number(document.getElementById("floorWaste").value);

        if (
            !Number.isFinite(largura) ||
            !Number.isFinite(comprimento) ||
            !Number.isFinite(rendimentoCaixa) ||
            !Number.isFinite(margem) ||
            largura <= 0 ||
            comprimento <= 0 ||
            rendimentoCaixa <= 0 ||
            margem < 0 ||
            margem > 100
        ) {
            alert("Confira as medidas e os valores informados.");
            return;
        }

        const area = largura * comprimento;
        const areaComMargem = area * (1 + margem / 100);
        const quantidadeCaixas = Math.ceil(areaComMargem / rendimentoCaixa);

        document.getElementById("floorArea").textContent =
            area.toFixed(2).replace(".", ",") + " m²";

        document.getElementById("floorAreaTotal").textContent =
            areaComMargem.toFixed(2).replace(".", ",") + " m²";

        document.getElementById("floorBoxes").textContent =
            quantidadeCaixas;

        document.getElementById("floorResult").hidden = false;
    });
}

// FINALIZAR COMPRA PELO WHATSAPP


const checkoutButton = document.getElementById("checkoutButton");
const sellerSelection = document.getElementById("sellerSelection");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        sellerSelection.hidden = false;

        sellerSelection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

const sellerButtons = document.querySelectorAll(".seller-button");

sellerButtons.forEach(button => {
    button.addEventListener("click", () => {
        const vendedor = button.dataset.seller;

        let total = 0;
        let mensagem = "Olá! Gostaria de solicitar um orçamento:\n\n";

        carrinho.forEach(item => {
            const produto = produtos.find(p => p.id === item.id);

            if (!produto) return;

            const subtotal = produto.preco * item.quantidade;
            total += subtotal;

            mensagem +=
                `Produto: ${produto.nome}\n` +
                `Quantidade: ${item.quantidade}\n` +
                `Preço unitário: ${formatarPreco(produto.preco)}\n` +
                `Subtotal: ${formatarPreco(subtotal)}\n\n`;
        });

        mensagem += `Total estimado: ${formatarPreco(total)}`;
        mensagem += "\n\nAguardo o atendimento. Obrigado!";

        // Número de teste enquanto configuramos os contatos
        const telefones = {
            1: "5585989002304",
            2: "",
            3: ""
        };

        const telefone = telefones[vendedor];

        if (!telefone) {
            alert("O WhatsApp deste vendedor ainda não foi cadastrado.");
            return;
        }

        const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

        window.open(link, "_blank");
    });
});
