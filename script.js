let carrinho = [];

function adicionarCarrinho(idproduto){
    const produto = produtos.find(p => p.id === idProduto);
    carrinho.push
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Produto adicionado")
    const carrinhoSalvo =
  JSON.parse(localStorage.getItem("carrinho"));

if (carrinhoSalvo) {
  carrinho = carrinhoSalvo;
}
}

let favoritos = [];

function favoritar(idProduto) {

  favoritos.push(idProduto);

  localStorage.setItem(
    "favoritos",
    JSON.stringify(favoritos)
  );
}

function login(){
    const 
}

function debounce(fn, delay) {
  let timeout;

  return (...args) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}