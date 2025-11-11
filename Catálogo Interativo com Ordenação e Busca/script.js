// ====================================
// 💗 Dados dos produtos
// ====================================
const produtos = [
    { nome: "Blusa Rosa", preco: 89.9, imagem: "https://via.placeholder.com/300x200/ff66b3/ffffff?text=Blusa+Rosa" },
    { nome: "Saia Floral", preco: 129.9, imagem: "https://via.placeholder.com/300x200/f4b6c2/000000?text=Saia+Floral" },
    { nome: "Bolsa Premium", preco: 299.9, imagem: "https://via.placeholder.com/300x200/d94f91/ffffff?text=Bolsa+Premium" },
    { nome: "Sandália Glamour", preco: 189.9, imagem: "https://via.placeholder.com/300x200/ff99cc/000000?text=Sandália" },
  ];
  
  let produtosAtuais = [...produtos];
  let carrinho = [];
  let valorFrete = 0;
  let taxaCartao = 0;
  
  // ====================================
  // 🛍️ Exibir Produtos
  // ====================================
  const productList = document.getElementById("productList");
  
  function renderizarProdutos(lista) {
    productList.innerHTML = "";
  
    lista.forEach((p, i) => {
      const div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `
        <img src="${p.imagem}" alt="${p.nome}">
        <div class="product-info">
          <h3>${p.nome}</h3>
          <p class="price">R$ ${p.preco.toFixed(2)}</p>
          <button class="btn primary" onclick="adicionarAoCarrinho(${i})">Comprar</button>
        </div>
      `;
      productList.appendChild(div);
    });
  }
  
  renderizarProdutos(produtosAtuais);
  
  // ====================================
  // 🛒 Carrinho
  // ====================================
  const cartItems = document.getElementById("cartItems");
  const totalValor = document.getElementById("totalValor");
  const freteValor = document.getElementById("freteValor");
  const taxaValor = document.getElementById("taxaCartao");
  
  function atualizarCarrinho() {
    cartItems.innerHTML = "";
    if (carrinho.length === 0) {
      cartItems.innerHTML = "<p>Carrinho vazio 🛍️</p>";
    } else {
      carrinho.forEach((item, index) => {
        const p = document.createElement("p");
        p.innerHTML = `${item.nome} — R$ ${item.preco.toFixed(2)} <button class='btn light' onclick='removerItem(${index})'>❌</button>`;
        cartItems.appendChild(p);
      });
    }
  
    const subtotal = carrinho.reduce((acc, p) => acc + p.preco, 0);
    const total = subtotal + valorFrete + taxaCartao;
  
    totalValor.textContent = `Total: R$ ${total.toFixed(2)}`;
    taxaValor.textContent = `Taxa Cartão: R$ ${taxaCartao.toFixed(2)}`;
  }
  
  function adicionarAoCarrinho(index) {
    carrinho.push(produtosAtuais[index]);
    calcularTaxaCartao();
    atualizarCarrinho();
  }
  
  function removerItem(index) {
    carrinho.splice(index, 1);
    calcularTaxaCartao();
    atualizarCarrinho();
  }
  
  // ====================================
  // 🚚 Frete e Localização
  // ====================================
  const btnFrete = document.getElementById("btnFrete");
  const enderecoInput = document.getElementById("endereco");
  const btnLocalizacao = document.getElementById("btnLocalizacao");
  
  btnFrete.addEventListener("click", calcularFrete);
  
  function calcularFrete() {
    const endereco = enderecoInput.value.trim();
    if (!endereco) {
      alert("Digite o endereço ou CEP!");
      return;
    }
  
    valorFrete = Math.random() * (25 - 8) + 8; // Simula cálculo de frete
    freteValor.textContent = `Frete: R$ ${valorFrete.toFixed(2)}`;
    atualizarCarrinho();
  }
  
  btnLocalizacao.addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Geolocalização não suportada.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        enderecoInput.value = `Lat: ${latitude.toFixed(3)}, Lng: ${longitude.toFixed(3)}`;
        alert("Localização detectada!");
      },
      () => alert("Erro ao obter localização.")
    );
  });
  
  // ====================================
  // 💳 Pagamento e Taxa do Cartão
  // ====================================
  function calcularTaxaCartao() {
    const subtotal = carrinho.reduce((acc, p) => acc + p.preco, 0);
    taxaCartao = subtotal * 0.05; // 5% de taxa
  }
  
  document.getElementById("btnFinalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
      alert("Adicione produtos ao carrinho primeiro!");
      return;
    }
  
    const numero = document.getElementById("numeroCartao").value.trim();
    const nome = document.getElementById("nomeTitular").value.trim();
    const validade = document.getElementById("validade").value;
    const cvv = document.getElementById("cvv").value.trim();
  
    if (!numero || !nome || !validade || !cvv) {
      alert("Preencha todos os dados do cartão!");
      return;
    }
  
    alert("Compra finalizada com sucesso 💖 Obrigado por escolher a PinkStore!");
    carrinho = [];
    valorFrete = 0;
    taxaCartao = 0;
    atualizarCarrinho();
    freteValor.textContent = "Frete: R$ 0,00";
  });
  