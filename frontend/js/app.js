const API_URL = "http://localhost:8080/api";

// Carregar categorias no campo de seleção
async function carregarCategorias() {
    const campoCategoria = document.getElementById("categoria");

    try {
        const resposta = await fetch(`${API_URL}/categorias`);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar as categorias.");
        }

        const categorias = await resposta.json();

        campoCategoria.innerHTML =
            '<option value="">Selecione uma categoria</option>';

        categorias.forEach(categoria => {
            const opcao = document.createElement("option");

            opcao.value = categoria.id;
            opcao.textContent = categoria.nome;

            campoCategoria.appendChild(opcao);
        });

    } catch (erro) {
        console.error("Erro ao carregar categorias:", erro);
        alert("Não foi possível carregar as categorias.");
    }
}

// Carregar produtos na tela
async function carregarProdutos() {
    const listaProdutos = document.getElementById("listaProdutos");

    try {
        const resposta = await fetch(`${API_URL}/produtos`);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        const produtos = await resposta.json();

        if (produtos.length === 0) {
            listaProdutos.innerHTML = "Nenhum produto cadastrado.";
            return;
        }

        listaProdutos.innerHTML = produtos.map(produto => `
        <div class="produto-card">
        <h3>${produto.nome}</h3>
        <p>Código: ${produto.codigo}</p>
        <p>Preço: ${Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
        })}</p>
        <p>Estoque: ${produto.quantidadeEstoque}</p>
        <p>Categoria: ${produto.categoria.nome}</p>

        <div class="acoes-produto">
            <button onclick="editarProduto(${produto.id})">
                Editar
            </button>

            <button onclick="excluirProduto(${produto.id})">
                Excluir
            </button>
        </div>
        </div>
        `).join("");

    } catch (erro) {
        listaProdutos.innerHTML = erro.message;
        console.error(erro);
    }
}

// Inicializar a página
carregarCategorias();
carregarProdutos();


// Cadastrar produto pelo formulário

document.getElementById("formProduto").addEventListener("submit", async function(event) {
    event.preventDefault();

    const produtoId = document.getElementById("produtoId").value;

    const produto = {
        codigo: document.getElementById("codigo").value,
        nome: document.getElementById("nome").value,
        preco: parseFloat(document.getElementById("preco").value),
        quantidadeEstoque: parseInt(document.getElementById("quantidadeEstoque").value),
        categoria: {
            id: parseInt(document.getElementById("categoria").value)
        }
    };

    const metodo = produtoId ? "PUT" : "POST";
    const url = produtoId
        ? `${API_URL}/produtos/${produtoId}`
        : `${API_URL}/produtos`;

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produto)
        });

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.message || erro.detail || "Erro ao salvar produto.");
        }

        alert(produtoId
            ? "Produto atualizado com sucesso!"
            : "Produto cadastrado com sucesso!"
        );

        document.getElementById("formProduto").reset();
        document.getElementById("produtoId").value = "";

        document.getElementById("tituloFormulario").textContent = "Cadastrar produto";
        document.getElementById("botaoSalvar").textContent = "Salvar produto";
        document.getElementById("botaoCancelar").hidden = true;

        carregarProdutos();

    } catch (erro) {
        alert(erro.message);
        console.error(erro);
    }
});

// Buscar produto e preencher formulário para edição
async function editarProduto(id) {
    try {
        const resposta = await fetch(`${API_URL}/produtos/${id}`);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar o produto.");
        }

        const produto = await resposta.json();

        // Preencher os campos do formulário
        document.getElementById("produtoId").value = produto.id;
        document.getElementById("codigo").value = produto.codigo;
        document.getElementById("nome").value = produto.nome;
        document.getElementById("preco").value = produto.preco;
        document.getElementById("quantidadeEstoque").value = produto.quantidadeEstoque;
        document.getElementById("categoria").value = produto.categoria.id;

        // Alterar o formulário para o modo de edição
        document.getElementById("tituloFormulario").textContent = "Editar produto";
        document.getElementById("botaoSalvar").textContent = "Atualizar produto";
        document.getElementById("botaoCancelar").hidden = false;

        // Voltar ao formulário
        window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (erro) {
        alert(erro.message);
        console.error(erro);
    }
}

// Excluir produto
async function excluirProduto(id) {
    const confirmar = confirm("Tem certeza que deseja excluir este produto?");

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/produtos/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível excluir o produto.");
        }

        alert("Produto excluído com sucesso!");

        carregarProdutos();

    } catch (erro) {
        alert(erro.message);
        console.error(erro);
    }
}

// Cancelar edição do produto
document.getElementById("botaoCancelar").addEventListener("click", function() {

    document.getElementById("formProduto").reset();
    document.getElementById("produtoId").value = "";

    document.getElementById("tituloFormulario").textContent = "Cadastrar produto";
    document.getElementById("botaoSalvar").textContent = "Salvar produto";
    document.getElementById("botaoCancelar").hidden = true;

});