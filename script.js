fetch("produtos.json")
  .then(response => response.json())
  .then(produtos => {
    const container = document.getElementById("produtos-container");

    produtos.forEach(produto => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="img/${produto.imagem}" alt="${produto.nome}">
        <h2>${produto.nome}</h2>
        <p>${produto.descricao}</p>
        <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="comprar('${produto.nome}')">Comprar</button>
      `;

      container.appendChild(card);
    });
  })
  .catch(err => console.error("Erro ao carregar produtos:", err));

function comprar(nomeProduto) {
  alert(`Você comprou: ${nomeProduto} `);
}
