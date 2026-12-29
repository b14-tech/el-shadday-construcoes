const produtosPisos = window.produtos.filter(
    produto => produto.categoria === "pisos"
);

const containerPisos = document.getElementById("visualizadorPisos");
const camadaPiso = document.getElementById("camadaPiso");
const textoPiso = document.getElementById("pisoSelecionado");
const imagemAmbiente = document.getElementById("imagemAmbiente");

const ambientes = {
    sala: {
        imagem: "/img/sala-moveis.png",
        nome: "Sala"
    },
    banheiro: {
        imagem: "/img/banheiro-moveis.png",
        nome: "Banheiro"
    },
    cozinha: {
        imagem: "/img/cozinha-moveis.png",
        nome: "Cozinha"
    }
};

let ambienteAtual = "sala";
let pisoAtual = null;

function formatarPreco(preco) {
    return preco.toFixed(2).replace(".", ",");
}

function mostrarPisos() {
    containerPisos.innerHTML = produtosPisos.map(produto => `
        <div class="piso-card">
            <img src="/${produto.imagem}" alt="${produto.nome}">
            <div class="piso-card-info">
                <h3>${produto.nome}</h3>
                <p>R$ ${formatarPreco(produto.preco)} / m²</p>
                <button onclick="selecionarPiso(${produto.id})">
                    Visualizar ambiente
                </button>
            </div>
        </div>
    `).join("");
}

function aplicarTextura(caminho) {
    const foto = new Image();

    foto.onload = function() {
        const largura = 140;
        const altura = Math.round(largura * foto.height / foto.width);

        const canvas = document.createElement("canvas");
        canvas.width = largura;
        canvas.height = altura;

        const desenho = canvas.getContext("2d");

        desenho.drawImage(
            foto,
            foto.width * 0.2,
            foto.height * 0.2,
            foto.width * 0.6,
            foto.height * 0.6,
            0,
            0,
            largura,
            altura
        );

        desenho.strokeStyle = "rgba(90, 80, 70, 0.35)";
        desenho.strokeRect(0, 0, largura, altura);

        camadaPiso.style.backgroundImage =
            `url("${canvas.toDataURL()}")`;
    };

    foto.src = caminho;
}

function selecionarAmbiente(nome) {
    const ambiente = ambientes[nome];

    if (!ambiente) return;

    ambienteAtual = nome;

    imagemAmbiente.src = ambiente.imagem;
    imagemAmbiente.alt = ambiente.nome + " para simulação de pisos";

    document.querySelectorAll(".ambiente-btn").forEach(botao => {
        botao.classList.toggle(
            "active",
            botao.dataset.ambiente === nome
        );
    });

    camadaPiso.style.backgroundImage = "none";

    if (pisoAtual) {
        aplicarTextura(`/${pisoAtual.imagem}`);
        textoPiso.textContent =
            `Piso selecionado: ${pisoAtual.nome} — R$ ${formatarPreco(pisoAtual.preco)} / m²`;
    } else {
        textoPiso.textContent = `Ambiente selecionado: ${ambiente.nome}. Escolha um piso para visualizar.`;
    }
}

function selecionarPiso(id) {
    const produto = produtosPisos.find(
        piso => piso.id === Number(id)
    );

    if (!produto) return;

    pisoAtual = produto;

    aplicarTextura(`/${produto.imagem}`);

    textoPiso.textContent =
        `Piso selecionado: ${produto.nome} — R$ ${formatarPreco(produto.preco)} / m²`;
}

document.querySelectorAll(".ambiente-btn").forEach(botao => {
    botao.addEventListener("click", () => {
        selecionarAmbiente(botao.dataset.ambiente);
    });
});

mostrarPisos();

const parametros = new URLSearchParams(window.location.search);
const pisoEscolhido = Number(
    parametros.get("piso") || parametros.get("id")
);

if (pisoEscolhido) {
    selecionarPiso(pisoEscolhido);
}