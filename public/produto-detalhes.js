alert("ARQUIVO PRODUTO-DETALHES CARREGADO!");
const productDetails = document.getElementById("productDetails");
const relatedProducts = document.getElementById("relatedProducts");

const parametros = new URLSearchParams(window.location.search);
const produtoId = Number(parametros.get("id"));

const produtoAtual = produtos.find(item => item.id === produtoId);
console.log("Produto atual:", produtoAtual);
console.log("Categoria:", produtoAtual?.categoria);
function mostrarDetalhes() {
    if (!produtoAtual) {
        productDetails.innerHTML = "<p>Produto não encontrado.</p>";
        return;
    }

    document.title = `${produtoAtual.nome} | El Shadday Construções`;

    productDetails.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                ${
                    produtoAtual.imagem
                        ? `<img src="/${produtoAtual.imagem}" alt="${produtoAtual.nome}">`
                        : `<i class="fa-solid ${produtoAtual.icone}"></i>`
                }
            </div>

            <div class="product-detail-info">
                <span class="product-category">
                    ${produtoAtual.categoria}
                </span>

                <h1>${produtoAtual.nome}</h1>

                <p>${produtoAtual.descricao}</p>

                <h2>${formatarPreco(produtoAtual.preco)}</h2>

                <button class="product-button" id="addDetailCart">
                    <i class="fa-solid fa-cart-plus"></i>
                    Adicionar ao carrinho
                </button>

                ${
                    produtoAtual.categoria === "pisos"
                        ? `
                            <a class="product-button" href="/visualizador.html?id=${produtoAtual.id}">
                                <i class="fa-solid fa-couch"></i>
                                Visualizar ambiente
                            </a>
                        `
                        : ""
                }
            </div>
        </div>

        <section class="product-extra-info">

            <div class="product-info-section">
                <h2><i class="fa-solid fa-circle-info"></i> Sobre o produto</h2>
                <p>${produtoAtual.sobre || produtoAtual.descricao}</p>
            </div>

            <div class="product-info-section">
                <h2><i class="fa-solid fa-star"></i> Principais benefícios</h2>
                <ul>
                    ${(produtoAtual.beneficios || [])
                        .map(item => `<li>${item}</li>`)
                        .join("")}
                </ul>
            </div>

            <div class="product-info-section">
                <h2><i class="fa-solid fa-house"></i> Indicação de uso</h2>
                <p>${produtoAtual.indicacao || "Consulte as orientações do fabricante."}</p>
            </div>

            <div class="product-info-section">
                <h2><i class="fa-solid fa-circle-exclamation"></i> Informações importantes</h2>
                <p>${produtoAtual.informacoes || "Consulte as especificações do fabricante antes da utilização."}</p>
            </div>

        </section>
    `;

    const botaoCarrinho = document.getElementById("addDetailCart");

    botaoCarrinho.addEventListener("click", () => {
        adicionarAoCarrinho(produtoAtual.id);

        botaoCarrinho.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado!';
    });

    mostrarRelacionados();
}

function mostrarRelacionados() {
    const relacionados = produtos
        .filter(item =>
            item.categoria === produtoAtual.categoria &&
            item.id !== produtoAtual.id
        )
        .slice(0, 4);

    relatedProducts.innerHTML = "";

    relacionados.forEach(produto => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                ${
                    produto.imagem
                        ? `<img src="/${produto.imagem}" alt="${produto.nome}">`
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

                <p class="product-price">
                    ${formatarPreco(produto.preco)}
                </p>

                <a class="product-details-link" href="/produto.html?id=${produto.id}">
                    Ver produto
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>
        `;

        relatedProducts.appendChild(card);
    });
}

if (productDetails && relatedProducts) {
    mostrarDetalhes();
}
