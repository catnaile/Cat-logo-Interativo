// Carregar dados na página de detalhes.html
if (window.location.pathname.includes("detalhes.html")) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  fetch("produtos.json")
    .then(res => res.json())
    .then(produtos => {
    const container = document.getElementById("teste") {
      const produto = produtos.find(p => p.id === id);
      if (produto) {
        document.innerHTML = `
          <div class="container mt-5">
            <h1>${produto.nome}</h1>
            <img src="${produto.imagem}" alt="${produto.nome}" style="max-width: 300px;">
            <p><strong>Gênero:</strong> ${produto.genero}</p>
            <p><strong>Descrição:</strong> ${produto.desc}</p>
            <p><strong>Nota:</strong> ${produto.nota} ⭐</p>
            <a href="jogos.html">Voltar</a>
            <button id="botao-tema" class="btn btn-success my-4">Mudar Tema</button>
          </div>
        `;
      } else {
        document.body.innerHTML = `<p>Produto não encontrado.</p><a href="jogos.html">Voltar</a>`;
      }
    }
    })
    
    .catch(err => {
      document.body.innerHTML = `<p>Erro ao carregar os dados.</p><a href="jogos.html">Voltar</a>`;
      console.error("Erro ao carregar detalhes:", err);
    });
}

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
            <div class="card mb-4">
              <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
              <div class="card-body">
                <h5 class="card-title">${produto.nome}</h5>
                <p class="card-subtitle mb-2 text-body-secondary">${produto.genero}</p>
                <p class="card-text">${produto.desc}</p>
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