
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
        descricao: "Cuba para banheiro que combina praticidade, funcionalidade e elegância.",
        sobre: "A Cuba de Banheiro é um elemento importante na composição do ambiente. Ideal para instalação em bancadas, oferece um espaço funcional para a higiene diária e contribui para uma decoração organizada e moderna.",
        beneficios: [
            "Contribui para um banheiro mais organizado.",
            "Combina com diferentes estilos de decoração.",
            "Facilita as atividades de higiene diária.",
            "Valoriza a composição da bancada."
        ],
        indicacao: "Indicada para instalação em bancadas de banheiro, conforme as dimensões e o modelo escolhido.",
        informacoes: "Antes da instalação, confira as medidas da bancada, a compatibilidade com a torneira e os acessórios necessários.",
        icone: "fa-bath",
        imagem: "img/cuba-banheiro.jpg"
    },
    {
        id: 2,
        nome: "Chuveiro Elétrico",
        categoria: "banheiro",
        preco: 119.90,
        descricao: "Chuveiro elétrico desenvolvido para proporcionar conforto e praticidade durante o banho.",
        sobre: "O Chuveiro Elétrico é um item essencial para o banheiro, proporcionando água aquecida para os momentos de higiene e cuidado pessoal. É uma opção prática para compor ou renovar o espaço de banho.",
        beneficios: [
            "Proporciona conforto durante o banho.",
            "Contribui para a funcionalidade do banheiro.",
            "É uma opção prática para instalações residenciais.",
            "Ajuda a renovar o espaço de banho."
        ],
        indicacao: "Indicado para instalações de banho em ambientes residenciais compatíveis com o modelo.",
        informacoes: "Verifique a tensão, a potência e as exigências elétricas do modelo antes da instalação. A instalação deve ser realizada por profissional qualificado.",
        icone: "fa-shower",
        imagem: "img/chuveiro.jpg"
    },
    {
        id: 3,
        nome: "Vaso Sanitário",
        categoria: "banheiro",
        preco: 349.90,
        descricao: "Vaso sanitário para compor um banheiro funcional, organizado e confortável.",
        sobre: "O Vaso Sanitário é indispensável para a composição de banheiros residenciais e comerciais. Seu design contribui para a organização do ambiente e oferece praticidade nas atividades diárias.",
        beneficios: [
            "Item essencial para o banheiro.",
            "Contribui para a organização do ambiente.",
            "Facilita a rotina de higiene.",
            "Pode compor diferentes projetos de banheiro."
        ],
        indicacao: "Indicado para instalação em banheiros e lavabos com estrutura hidráulica compatível.",
        informacoes: "Antes da compra, confira as dimensões, o tipo de saída, o sistema de descarga e a compatibilidade com a instalação existente.",
        icone: "fa-toilet",
        imagem: "img/vaso-sanitario.jpg"
    },

    // COZINHA
    {
        id: 4,
        nome: "Pia de Inox",
        categoria: "cozinha",
        preco: 229.90,
        descricao: "Pia de aço inoxidável para facilitar as tarefas e a organização da cozinha.",
        sobre: "A Pia de Inox é uma opção funcional para cozinhas residenciais. Sua superfície facilita a limpeza e oferece praticidade durante atividades como lavagem de utensílios, alimentos e organização da bancada.",
        beneficios: [
            "Superfície prática para limpeza.",
            "Auxilia na organização da cozinha.",
            "Combina com diferentes estilos de ambiente.",
            "Facilita as tarefas do cotidiano."
        ],
        indicacao: "Indicada para instalação em bancadas de cozinha com medidas e estrutura compatíveis.",
        informacoes: "Confira as dimensões da pia, o espaço disponível na bancada e a compatibilidade com a torneira e o sistema de escoamento.",
        icone: "fa-sink",
        imagem: "img/pia-cozinha.jpg"
    },
    {
        id: 5,
        nome: "Torneira para Cozinha",
        categoria: "cozinha",
        preco: 89.90,
        descricao: "Torneira para cozinha que oferece praticidade nas atividades diárias.",
        sobre: "A Torneira para Cozinha é um acessório indispensável para a rotina doméstica. Utilizada em pias, permite o controle do fluxo de água durante a lavagem de alimentos, utensílios e a limpeza do ambiente.",
        beneficios: [
            "Facilita as tarefas realizadas na pia.",
            "Contribui para a funcionalidade da cozinha.",
            "Auxilia na rotina de limpeza.",
            "Complementa a instalação da pia."
        ],
        indicacao: "Indicada para instalação em pias e bancadas de cozinha compatíveis com o modelo.",
        informacoes: "Verifique o tipo de instalação, as dimensões e a compatibilidade com os pontos hidráulicos existentes.",
        icone: "fa-faucet",
        imagem: "img/torneira-cozinha.jpg"
    },
    {
        id: 6,
        nome: "Puxador para Armário",
        categoria: "cozinha",
        preco: 19.90,
        descricao: "Puxador para móveis que combina funcionalidade e acabamento.",
        sobre: "O Puxador para Armário é um acessório utilizado em portas e gavetas para facilitar a abertura e o fechamento dos móveis. Também funciona como detalhe decorativo, ajudando a renovar a aparência da cozinha.",
        beneficios: [
            "Facilita a abertura de portas e gavetas.",
            "Ajuda a renovar o visual dos móveis.",
            "Contribui para a organização e praticidade.",
            "Pode ser utilizado em diferentes tipos de armários compatíveis."
        ],
        indicacao: "Indicado para armários, gavetas e móveis que possuam estrutura adequada para instalação.",
        informacoes: "Confira o tamanho, o formato e a distância entre os pontos de fixação antes da compra.",
        icone: "fa-grip",
        imagem: "img/puxador-cozinha.jpg"
    },

    // ILUMINAÇÃO
    {
        id: 7,
        nome: "Lâmpada LED",
        categoria: "iluminacao",
        preco: 14.90,
        descricao: "Lâmpada LED para iluminação prática e eficiente de ambientes.",
        sobre: "A Lâmpada LED é uma alternativa moderna para iluminação residencial. Pode ser utilizada em diferentes cômodos, proporcionando iluminação para atividades cotidianas e contribuindo para a composição dos ambientes.",
        beneficios: [
            "Indicada para diferentes ambientes internos.",
            "Contribui para a iluminação do espaço.",
            "Tecnologia LED.",
            "Opção prática para substituir lâmpadas compatíveis."
        ],
        indicacao: "Indicada para luminárias e soquetes compatíveis com o modelo.",
        informacoes: "Confira a potência, a tensão, o tipo de soquete e a temperatura de cor antes da compra.",
        icone: "fa-lightbulb",
        imagem: "img/lampada.jpg"
    },
    {
        id: 8,
        nome: "Painel LED",
        categoria: "iluminacao",
        preco: 59.90,
        descricao: "Painel LED com proposta moderna para iluminação de ambientes internos.",
        sobre: "O Painel LED é uma solução de iluminação que combina funcionalidade e visual discreto. Pode ser utilizado em diferentes espaços internos, contribuindo para uma distribuição de luz adequada ao ambiente.",
        beneficios: [
            "Visual moderno e discreto.",
            "Contribui para a iluminação dos ambientes.",
            "Pode complementar diferentes projetos de iluminação.",
            "Opção para espaços residenciais e comerciais compatíveis."
        ],
        indicacao: "Indicado para ambientes internos com estrutura de instalação compatível com o modelo.",
        informacoes: "Verifique as dimensões, a potência, a tensão e o tipo de instalação antes da compra.",
        icone: "fa-border-all",
        imagem: "img/painel.jpg"
    },
    {
        id: 9,
        nome: "Luminária Pendente",
        categoria: "iluminacao",
        preco: 149.90,
        descricao: "Luminária pendente para valorizar a iluminação e a decoração dos ambientes.",
        sobre: "A Luminária Pendente é um elemento que une iluminação e decoração. Instalada suspensa no teto, pode se tornar um destaque visual em cozinhas, salas, áreas de jantar e outros ambientes internos.",
        beneficios: [
            "Valoriza a decoração do ambiente.",
            "Acrescenta personalidade ao espaço.",
            "Pode ser utilizada sobre mesas e bancadas.",
            "Complementa projetos de iluminação interna."
        ],
        indicacao: "Indicada para ambientes internos com ponto de instalação adequado no teto.",
        informacoes: "Confira as dimensões, o tipo de lâmpada compatível, a tensão e as condições de instalação.",
        icone: "fa-lightbulb",
        imagem: "img/lampada-led.jpg"
    },

    // PISOS E REVESTIMENTOS
    {
        id: 19,
        nome: "Porcelanato Mármore Carrara",
        categoria: "pisos",
        preco: 89.90,
        descricao: "Porcelanato com aparência de mármore Carrara para ambientes sofisticados.",
        sobre: "O Porcelanato Mármore Carrara apresenta tonalidade clara e veios inspirados nas pedras naturais. É uma opção elegante para projetos residenciais.",
        beneficios: [
            "Visual inspirado no mármore natural.",
            "Combina com diferentes estilos de decoração.",
            "Ajuda a valorizar os ambientes.",
            "Pode ser utilizado em projetos internos compatíveis."
        ],
        indicacao: "Indicado para salas, quartos e outros ambientes internos compatíveis.",
        informacoes: "Formato demonstrativo de 84x84 cm. Confira as especificações técnicas do fabricante antes da instalação. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/carrara.jpg",
        textura: "img/textura-carrara.jpg"
    },
    {
        id: 20,
        nome: "Porcelanato Calacatta Gold",
        categoria: "pisos",
        preco: 119.90,
        descricao: "Porcelanato claro com veios dourados inspirados no mármore Calacatta.",
        sobre: "O Porcelanato Calacatta Gold possui aparência sofisticada, com fundo claro e detalhes que lembram pedras naturais.",
        beneficios: [
            "Aparência elegante.",
            "Visual inspirado em pedras naturais.",
            "Combina com ambientes modernos.",
            "Ajuda a compor projetos sofisticados."
        ],
        indicacao: "Indicado para salas, halls e ambientes internos compatíveis.",
        informacoes: "Formato demonstrativo de 90x90 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/gold.jpg"
    },
    {
        id: 21,
        nome: "Porcelanato Cimento Queimado",
        categoria: "pisos",
        preco: 79.90,
        descricao: "Porcelanato com visual de cimento queimado para projetos contemporâneos.",
        sobre: "O Porcelanato Cimento Queimado apresenta tonalidade cinza e aparência urbana, sendo uma opção para ambientes modernos.",
        beneficios: [
            "Visual contemporâneo.",
            "Tonalidade neutra.",
            "Combina com diferentes móveis.",
            "Ajuda a criar ambientes modernos."
        ],
        indicacao: "Indicado para salas, cozinhas e outros ambientes compatíveis.",
        informacoes: "Formato demonstrativo de 80x80 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/cimento.jpg"
    },
    {
        id: 22,
        nome: "Porcelanato Amadeirado Natural",
        categoria: "pisos",
        preco: 74.90,
        descricao: "Porcelanato com aparência de madeira natural.",
        sobre: "O Porcelanato Amadeirado Natural reproduz visualmente os detalhes da madeira, proporcionando uma proposta acolhedora para os ambientes.",
        beneficios: [
            "Aparência inspirada na madeira.",
            "Visual acolhedor.",
            "Combina com decoração rústica e moderna.",
            "Alternativa decorativa à madeira natural."
        ],
        indicacao: "Indicado para salas, quartos e outros espaços compatíveis.",
        informacoes: "Formato demonstrativo de 26x106 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/amadeirado.jpg"
    },
    {
        id: 23,
        nome: "Porcelanato Branco Polido",
        categoria: "pisos",
        preco: 99.90,
        descricao: "Porcelanato branco com acabamento polido e aparência sofisticada.",
        sobre: "O Porcelanato Branco Polido apresenta superfície brilhante e tonalidade clara, contribuindo para uma decoração elegante.",
        beneficios: [
            "Acabamento com brilho.",
            "Visual claro e sofisticado.",
            "Combina com diferentes estilos.",
            "Ajuda a compor ambientes elegantes."
        ],
        indicacao: "Indicado para ambientes internos compatíveis com acabamento polido.",
        informacoes: "Formato demonstrativo de 84x84 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/branco.jpg"
    },
    {
        id: 24,
        nome: "Porcelanato Cinza Acetinado",
        categoria: "pisos",
        preco: 84.90,
        descricao: "Porcelanato cinza com acabamento acetinado e visual discreto.",
        sobre: "O Porcelanato Cinza Acetinado oferece aparência neutra e acabamento sem brilho intenso, sendo uma opção versátil para projetos residenciais.",
        beneficios: [
            "Acabamento discreto.",
            "Tonalidade neutra.",
            "Combina com diferentes cores.",
            "Visual moderno."
        ],
        indicacao: "Indicado para ambientes internos compatíveis com o produto.",
        informacoes: "Formato demonstrativo de 80x80 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/cinza.jpg"
    },
    {
        id: 25,
        nome: "Piso Cerâmico Bege",
        categoria: "pisos",
        preco: 39.90,
        descricao: "Piso cerâmico bege para compor ambientes residenciais.",
        sobre: "O Piso Cerâmico Bege apresenta tonalidade neutra e versátil, podendo combinar com diferentes propostas de decoração.",
        beneficios: [
            "Cor neutra.",
            "Visual versátil.",
            "Combina com diferentes ambientes.",
            "Opção para projetos residenciais."
        ],
        indicacao: "Indicado para ambientes compatíveis com as especificações do produto.",
        informacoes: "Formato demonstrativo de 60x60 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/bege.jpg"
    },
    {
        id: 26,
        nome: "Piso Cerâmico Granilite",
        categoria: "pisos",
        preco: 49.90,
        descricao: "Piso cerâmico com visual granilite e aparência decorativa.",
        sobre: "O Piso Cerâmico Granilite apresenta um padrão pontilhado inspirado no granilite, oferecendo personalidade à composição dos ambientes.",
        beneficios: [
            "Estampa decorativa.",
            "Visual diferenciado.",
            "Combina com projetos modernos.",
            "Ajuda a destacar o ambiente."
        ],
        indicacao: "Indicado para ambientes internos compatíveis com o produto.",
        informacoes: "Formato demonstrativo de 60x60 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/granilite.jpg"
    },
    {
        id: 27,
        nome: "Piso Externo Antiderrapante",
        categoria: "pisos",
        preco: 59.90,
        descricao: "Piso com superfície antiderrapante para áreas externas.",
        sobre: "O Piso Externo Antiderrapante possui proposta de acabamento voltada para áreas que exigem atenção especial à aderência da superfície.",
        beneficios: [
            "Acabamento voltado para áreas externas.",
            "Superfície com proposta antiderrapante.",
            "Visual funcional.",
            "Opção para projetos externos."
        ],
        indicacao: "Indicado para áreas externas compatíveis com as especificações de uso.",
        informacoes: "Formato demonstrativo de 60x60 cm. Verifique a classificação de resistência ao escorregamento. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/antiderrapante.jpg"
    },
    {
        id: 28,
        nome: "Piso Marmorizado Preto",
        categoria: "pisos",
        preco: 94.90,
        descricao: "Piso com aparência de mármore preto para ambientes sofisticados.",
        sobre: "O Piso Marmorizado Preto apresenta tonalidade escura e veios decorativos inspirados no mármore natural.",
        beneficios: [
            "Visual sofisticado.",
            "Tonalidade marcante.",
            "Combina com projetos modernos.",
            "Ajuda a criar ambientes elegantes."
        ],
        indicacao: "Indicado para ambientes internos compatíveis com o acabamento.",
        informacoes: "Formato demonstrativo de 84x84 cm. Preço por m².",
        icone: "fa-border-all",
        imagem: "img/piso-marmorizado-preto.jpg"
    },
    // CIMENTOS
{
    id: 29,
    nome: "Cimento Poty 50kg",
    categoria: "cimentos",
    preco: 36.90,
    descricao: "Cimento Poty em embalagem de 50 kg.",
    sobre: "Uma opção para diferentes necessidades da construção.",
    beneficios: [
        "Versatilidade para obras e reformas",
        "Embalagem de 50 kg",
        "Produto para uso na construção civil"
    ],
    indicacao: "Construções e reformas, conforme a aplicação recomendada pelo fabricante.",
    informacoes: "Marca: Poty | Peso: 50 kg",
    icone: "fa-cubes",
    imagem: "img/cimento-poty.jpg"
},
{
    id: 30,
    nome: "Cimento Nassau 50kg",
    categoria: "cimentos",
    preco: 39.90,
    descricao: "Cimento Nassau em embalagem de 50 kg.",
    sobre: "Uma opção para diferentes necessidades da construção.",
    beneficios: [
        "Versatilidade para obras e reformas",
        "Embalagem de 50 kg",
        "Produto para uso na construção civil"
    ],
    indicacao: "Construções e reformas, conforme a aplicação recomendada pelo fabricante.",
    informacoes: "Marca: Nassau | Peso: 50 kg",
    icone: "fa-cubes",
    imagem: "img/cimento-nassau.jpg"
},
{
    id: 31,
    nome: "Cimento Apodi 50kg",
    categoria: "cimentos",
    preco: 42.90,
    descricao: "Cimento Apodi em embalagem de 50 kg.",
    sobre: "Uma opção para diferentes necessidades da construção.",
    beneficios: [
        "Versatilidade para obras e reformas",
        "Embalagem de 50 kg",
        "Produto para uso na construção civil"
    ],
    indicacao: "Construções e reformas, conforme a aplicação recomendada pelo fabricante.",
    informacoes: "Marca: Apodi | Peso: 50 kg",
    icone: "fa-cubes",
    imagem: "img/cimento-apodi.jpg"
},

// TINTAS
{
    id: 32,
    nome: "Tinta Branca 18L",
    categoria: "pintura",
    preco: 249.90,
    descricao: "Tinta na cor branca, embalagem de 18 litros.",
    sobre: "Uma opção clássica para pintura de ambientes internos e externos, conforme a indicação do fabricante.",
    beneficios: ["Cor branca versátil", "Embalagem de 18 litros", "Indicada para pintura residencial"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Branca | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-branca.jpg"
},
{
    id: 33,
    nome: "Tinta Gelo 18L",
    categoria: "pintura",
    preco: 259.90,
    descricao: "Tinta na cor gelo, embalagem de 18 litros.",
    sobre: "Uma tonalidade neutra para diferentes ambientes.",
    beneficios: ["Tonalidade suave", "Embalagem de 18 litros", "Combina com diferentes ambientes"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Gelo | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-gelo.jpg"
},
{
    id: 34,
    nome: "Tinta Palha 18L",
    categoria: "pintura",
    preco: 259.90,
    descricao: "Tinta na cor palha, embalagem de 18 litros.",
    sobre: "Uma tonalidade clara e neutra para ambientes residenciais.",
    beneficios: ["Tonalidade acolhedora", "Embalagem de 18 litros", "Versatilidade na decoração"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Palha | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-palha.jpg"
},
{
    id: 35,
    nome: "Tinta Cinza 18L",
    categoria: "pintura",
    preco: 269.90,
    descricao: "Tinta na cor cinza, embalagem de 18 litros.",
    sobre: "Uma opção moderna para diferentes projetos.",
    beneficios: ["Tonalidade moderna", "Embalagem de 18 litros", "Combina com diferentes cores"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Cinza | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-cinza.jpg"
},
{
    id: 36,
    nome: "Tinta Areia 18L",
    categoria: "pintura",
    preco: 259.90,
    descricao: "Tinta na cor areia, embalagem de 18 litros.",
    sobre: "Uma tonalidade neutra para compor ambientes.",
    beneficios: ["Cor neutra", "Embalagem de 18 litros", "Versatilidade na decoração"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Areia | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-areia.jpg"
},
{
    id: 37,
    nome: "Tinta Azul 18L",
    categoria: "pintura",
    preco: 279.90,
    descricao: "Tinta na cor azul, embalagem de 18 litros.",
    sobre: "Uma opção colorida para projetos de pintura.",
    beneficios: ["Cor marcante", "Embalagem de 18 litros", "Possibilidades de combinação"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Azul | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-azul.jpg"
},
{
    id: 38,
    nome: "Tinta Verde 18L",
    categoria: "pintura",
    preco: 279.90,
    descricao: "Tinta na cor verde, embalagem de 18 litros.",
    sobre: "Uma tonalidade para projetos de pintura personalizados.",
    beneficios: ["Cor versátil", "Embalagem de 18 litros", "Opção para diferentes ambientes"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Verde | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-verde.jpg"
},
{
    id: 39,
    nome: "Tinta Amarela 18L",
    categoria: "pintura",
    preco: 269.90,
    descricao: "Tinta na cor amarela, embalagem de 18 litros.",
    sobre: "Uma opção de cor para projetos de pintura.",
    beneficios: ["Tonalidade vibrante", "Embalagem de 18 litros", "Destaque na decoração"],
    indicacao: "Paredes e superfícies compatíveis com o produto.",
    informacoes: "Cor: Amarela | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-amarela.jpg"
},
{
    id: 40,
    nome: "Tinta Acrílica Fosca 18L",
    categoria: "pintura",
    preco: 289.90,
    descricao: "Tinta acrílica com acabamento fosco, embalagem de 18 litros.",
    sobre: "Produto destinado à pintura de superfícies compatíveis com tinta acrílica.",
    beneficios: ["Acabamento fosco", "Embalagem de 18 litros", "Indicada para pintura residencial"],
    indicacao: "Superfícies indicadas na embalagem do fabricante.",
    informacoes: "Tipo: Acrílica | Acabamento: Fosco | Embalagem: 18 litros",
    icone: "fa-paint-roller",
    imagem: "img/tinta-acrilica-fosca.jpg"
},
{
    id: 41,
    nome: "Esmalte Sintético 3,6L",
    categoria: "pintura",
    preco: 119.90,
    descricao: "Esmalte sintético em embalagem de 3,6 litros.",
    sobre: "Produto para pintura de superfícies compatíveis, conforme orientação do fabricante.",
    beneficios: ["Acabamento de esmalte", "Embalagem de 3,6 litros", "Uso em superfícies indicadas pelo fabricante"],
    indicacao: "Madeira ou metal, desde que compatíveis com o produto.",
    informacoes: "Tipo: Esmalte sintético | Embalagem: 3,6 litros",
    icone: "fa-paint-roller",
    imagem: "img/esmalte-sintetico.jpg"
},

// FERRAMENTAS
{
    id: 42,
    nome: "Chave de Fenda",
    categoria: "ferramentas",
    preco: 14.90,
    descricao: "Chave de fenda para trabalhos de montagem e manutenção.",
    sobre: "Ferramenta manual utilizada em tarefas domésticas e reparos.",
    beneficios: ["Fácil manuseio", "Uso versátil", "Ferramenta prática"],
    indicacao: "Aperto e desaperto de parafusos com encaixe reto.",
    informacoes: "Tipo: Chave de fenda",
    icone: "fa-screwdriver",
    imagem: "img/chave-fenda.jpg"
},
{
    id: 43,
    nome: "Chave Phillips",
    categoria: "ferramentas",
    preco: 14.90,
    descricao: "Chave Phillips para parafusos com encaixe cruzado.",
    sobre: "Ferramenta manual para montagem e manutenção.",
    beneficios: ["Fácil utilização", "Uso doméstico", "Ferramenta versátil"],
    indicacao: "Aperto e desaperto de parafusos Phillips.",
    informacoes: "Tipo: Chave Phillips",
    icone: "fa-screwdriver",
    imagem: "img/chave-phillips.jpg"
},
{
    id: 44,
    nome: "Alicate Universal",
    categoria: "ferramentas",
    preco: 34.90,
    descricao: "Alicate universal para tarefas gerais de manutenção.",
    sobre: "Ferramenta manual com diferentes funções de preensão e corte.",
    beneficios: ["Uso versátil", "Ferramenta prática", "Auxilia em reparos"],
    indicacao: "Serviços gerais compatíveis com a ferramenta.",
    informacoes: "Tipo: Alicate universal",
    icone: "fa-toolbox",
    imagem: "img/alicate-universal.jpg"
},
{
    id: 45,
    nome: "Martelo",
    categoria: "ferramentas",
    preco: 39.90,
    descricao: "Martelo manual para trabalhos gerais.",
    sobre: "Ferramenta utilizada em atividades de montagem e construção.",
    beneficios: ["Uso prático", "Ferramenta resistente", "Versatilidade"],
    indicacao: "Trabalhos compatíveis com o modelo.",
    informacoes: "Tipo: Martelo",
    icone: "fa-hammer",
    imagem: "img/martelo-ferramenta.jpg"
},
{
    id: 46,
    nome: "Trena",
    categoria: "ferramentas",
    preco: 24.90,
    descricao: "Trena para medição de distâncias.",
    sobre: "Ferramenta utilizada em medições durante obras e reformas.",
    beneficios: ["Prática para medições", "Fácil transporte", "Uso versátil"],
    indicacao: "Medições em ambientes e superfícies.",
    informacoes: "Tipo: Trena",
    icone: "fa-ruler",
    imagem: "img/trena-ferramenta.jpg"
},
{
    id: 47,
    nome: "Nível de Bolha",
    categoria: "ferramentas",
    preco: 29.90,
    descricao: "Nível de bolha para verificar alinhamento e nivelamento.",
    sobre: "Ferramenta utilizada em instalações e trabalhos de construção.",
    beneficios: ["Auxilia no alinhamento", "Fácil leitura", "Uso prático"],
    indicacao: "Verificação de superfícies e instalações.",
    informacoes: "Tipo: Nível de bolha",
    icone: "fa-ruler-combined",
    imagem: "img/nivel-bolha.jpg"
},
{
    id: 48,
    nome: "Colher de Pedreiro",
    categoria: "ferramentas",
    preco: 19.90,
    descricao: "Colher de pedreiro para trabalhos com argamassa.",
    sobre: "Ferramenta manual utilizada em atividades de alvenaria.",
    beneficios: ["Manuseio prático", "Uso na construção", "Ferramenta versátil"],
    indicacao: "Aplicação e movimentação de argamassa.",
    informacoes: "Tipo: Colher de pedreiro",
    icone: "fa-trowel",
    imagem: "img/colher-pedreiro.jpg"
},
{
    id: 49,
    nome: "Espátula",
    categoria: "ferramentas",
    preco: 12.90,
    descricao: "Espátula manual para trabalhos de acabamento.",
    sobre: "Ferramenta utilizada em aplicações e remoções de materiais.",
    beneficios: ["Fácil manuseio", "Uso prático", "Auxilia no acabamento"],
    indicacao: "Aplicações compatíveis com o modelo.",
    informacoes: "Tipo: Espátula",
    icone: "fa-paintbrush",
    imagem: "img/espatula.jpg"
},
{
    id: 50,
    nome: "Serra Manual",
    categoria: "ferramentas",
    preco: 34.90,
    descricao: "Serra manual para trabalhos de corte compatíveis com a ferramenta.",
    sobre: "Ferramenta utilizada em atividades de construção e manutenção.",
    beneficios: ["Uso manual", "Ferramenta prática", "Auxilia em trabalhos de corte"],
    indicacao: "Cortes de materiais compatíveis com a lâmina.",
    informacoes: "Tipo: Serra manual",
    icone: "fa-saw",
    imagem: "img/serra-manual.jpg"
},
{
    id: 51,
    nome: "Jogo de Chaves",
    categoria: "ferramentas",
    preco: 59.90,
    descricao: "Conjunto de chaves para diferentes tarefas de manutenção.",
    sobre: "Kit de ferramentas manuais para atividades gerais.",
    beneficios: ["Conjunto versátil", "Prático para organização", "Diferentes aplicações"],
    indicacao: "Montagens e reparos compatíveis com as peças do conjunto.",
    informacoes: "Tipo: Jogo de chaves",
    icone: "fa-toolbox",
    imagem: "img/jogo-chaves.jpg"
},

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
                <a href="/produto.html?id=${produto.id}">
                    ${
                        produto.imagem
                            ? `<img src="${produto.imagem}" alt="${produto.nome}">`
                            : `<div class="product-placeholder">
                                <i class="fa-solid ${produto.icone}"></i>
                               </div>`
                    }
                </a>
            </div>

            <div class="product-details">

                <span class="product-category">
                    ${produto.categoria}
                </span>

                <h3>
                    <a class="product-name-link"
                       href="/produto.html?id=${produto.id}">
                        ${produto.nome}
                    </a>
                </h3>

                <p class="product-description">
                    ${produto.descricao}
                </p>

                <div class="product-card-footer">

                    <p class="product-price">
                        ${formatarPreco(produto.preco)}
                    </p>

                    ${produto.categoria === "pisos" ? `
                        <a class="btn-ambiente"
                           href="/visualizador.html?piso=${produto.id}">
                            <i class="fa-solid fa-cube"></i>
                            Visualizar ambiente
                        </a>
                    ` : ""}

                    <a class="product-details-link"
                       href="/produto.html?id=${produto.id}">
                        Ver detalhes
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>

                    <button class="product-button"
                            data-id="${produto.id}">
                        <i class="fa-solid fa-cart-plus"></i>
                        Adicionar ao carrinho
                    </button>

                </div>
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

// Adicionar mensagem à conversa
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
            throw new Error(
                dados.resposta || "Erro ao consultar o assistente."
            );
        }

        carregando.querySelector("p").textContent = dados.resposta;

    } catch (erro) {
        console.error("Erro no Assistente de Reparos:", erro);

        carregando.querySelector("p").textContent =
            "Não consegui responder agora. Tente novamente em alguns instantes.";
    }

    assistantContent.scrollTop = assistantContent.scrollHeight;
}

// Configurar formulário
if (assistantForm && assistantInput && assistantContent) {
    assistantForm.addEventListener("submit", event => {
        event.preventDefault();

        const mensagem = assistantInput.value;

        assistantInput.value = "";

        enviarMensagem(mensagem);
    });
}

// Configurar sugestões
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
            2: "5585989002304",
            3: "5585989002304"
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
window.produtos = produtos;