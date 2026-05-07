// Lista dos produtos que contém na loja
let produtos = [
    {
        nome: "Halls Preto 28 gramas com 10 unidades",
        preco: 2.00,
        imagem: "balahalls.png"
    },

    {
        nome: "Caixa de Bombom 10 unidades 200 gramas",
        preco: 15.00,
        imagem: "caixadebombom.png"
    },

    {
        nome: "pudim de leite condensado fatia 200 gramas",
        preco: 10.00,
        imagem: "pudimfatia.png"
    },

    {
        nome: "Bala de Maça Verde pacote 500 gramas",
        preco: 11.00,
        imagem: "macaverde.png"
    },

    {
        nome: "Creme de Amendoim 500 gramas",
        preco: 25.00,
        imagem: "pastadeamendoim.png"
    }
];

// Carrinho inicia vazio
let carrinho = [];

// Função que mostra os produtos disponíveis na tela 
function mostrarProdutos() {

    let listaProdutos = document.getElementById("listaProdutos");

    // Limpa a tela antes de mostrar
    listaProdutos.innerHTML = "";

    // Percorre os produtos
    produtos.forEach(function(produto, index) {

        // Cria uma div
        let card = document.createElement("div");

        // Adiciona classe
        card.className = "card";

        // Conteúdo do card
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            
            <h3>${produto.nome}</h3>

            <p>Preço: R$ ${produto.preco.toFixed(2)}</p>

            <button onclick="adicionarProduto(${index})">
                Adicionar
            </button>
        `;

        // Adiciona na tela
        listaProdutos.appendChild(card);
    });
}

// Função para adicionar produto no carrinho
function adicionarProduto(index) {

    carrinho.push(produtos[index]);

    atualizarCarrinho();
}

// Atualiza o carrinho
function atualizarCarrinho() {

    let listaCarrinho = document.getElementById("listaCarrinho");

    let total = document.getElementById("total");

    // Limpa carrinho
    listaCarrinho.innerHTML = "";

    // Variável do total
    let soma = 0;

    // Percorre os produtos do carrinho
    carrinho.forEach(function(produto, index) {

        soma += produto.preco;

        // Mostra item do carrinho
        listaCarrinho.innerHTML += `
            <li>
                ${produto.nome} - R$ ${produto.preco.toFixed(2)}

                <button onclick="removerProduto(${index})">
                    Remover
                </button>
            </li>
        `;
    });

    // Atualiza total
    total.innerHTML = `Total: R$ ${soma.toFixed(2)}`;
}

// Remove produto do carrinho
function removerProduto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

// Chama a função ao abrir o site
mostrarProdutos();