function renderizarProdutos() {
    fetch("produtos.json")
    .then(res => res.json())
    .then(produtos => {
        const container = document.getElementById("lista-produtos");

        produtos.forEach(produto => {
            const col = document.createElement("div");
            col.className = "col-md-4";
            col.innerHTML = `
                <a href="detalhes.html?id=${produto.id}">
                    <div class="card mb-4" id="meuCard">
                    <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>
                        <p class="card-subtitle mb-2">${produto.genero}</p>
                        <button class="btn btn-primary" disabled>${produto.nota} ⭐</button>
                    </div>
                    </div>
                </a>
            `;
                container.appendChild(col);
        });
    })
    .catch(err => console.error("Erro ao carregar produtos:", err));
}

renderizarProdutos();


const botaoTema = document.getElementById("botao-tema");
const body = document.body;

if (botaoTema) {
    const temaSalvo = localStorage.getItem("tema");
    if (temaSalvo) {
        body.className = temaSalvo;
    }

    botaoTema.addEventListener("click", function () {
        if (body.classList.contains("tema-claro")) {
            body.className = "tema-escuro";
            localStorage.setItem("tema", "tema-escuro");
        } else {
            body.className = "tema-claro";
            localStorage.setItem("tema", "tema-claro");
        }
    });
}


if (window.location.pathname.includes("detalhes.html")) {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));

    fetch("produtos.json")
    .then(res => res.json())
     .then(produtos => {
        const produto = produtos.find(p => p.id === id);
            if (produto) {
                document.body.innerHTML = `
                <div class="container col-6 text-center mt-5 p-3">
                    <h2>${produto.nome}</h2>
                    <div class="card">
                        <div class="card-body">
                        <img src="${produto.imagem}" class="detalhes mb-3" alt="${produto.nome}">
                        <p><strong>Gênero:</strong> ${produto.genero}</p>
                        <p><strong>Descrição:</strong> ${produto.desc}</p>
                        <p><strong>Nota:</strong> ${produto.nota} ⭐</p>
                        </div>
                    </div>
                    <a class="btn btn-primary my-4" href="jogos.html">Voltar</a>
                    <button id="botao-tema" class="btn btn-success my-4">Mudar Tema</button>
                </div>
                `;

                const botaoTema = document.getElementById("botao-tema");
                const body = document.body;

                const temaSalvo = localStorage.getItem("tema");
                if (temaSalvo) {
                    body.className = temaSalvo;
                }

                botaoTema.addEventListener("click", function () {
                    if (body.classList.contains("tema-claro")) {
                        body.className = "tema-escuro";
                        localStorage.setItem("tema", "tema-escuro");
                    } else {
                        body.className = "tema-claro";
                        localStorage.setItem("tema", "tema-claro");
                    }
                });

            } else {
                document.body.innerHTML = `<p>Produto não encontrado.</p><a href="jogos.html">Voltar</a>`;
            }
        })
    .catch(err => {
        document.body.innerHTML = `<p>Erro ao carregar os dados.</p><a href="jogos.html">Voltar</a>`;
        console.error("Erro ao carregar detalhes:", err);
    });
}