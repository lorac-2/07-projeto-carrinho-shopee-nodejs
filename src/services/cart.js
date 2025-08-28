// quais ações meu carrinho pode fazer: 

// casos de uso
// -> adicionar item no carrinho ✅
async function addItem(userCart, item) {
  userCart.push(item);
}

// -> calcular o total do carrinho 
async function calculateTotal(userCart) {
  const result = (userCart.reduce((total, item) => total + item.subtotal(), 0));
  console.log(result);
}

// -> deletar item no carrinho
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

// mostra o carrinho
async function displayCart(userCart) {
  console.log("\nShopee Cart List");
  userCart.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal ${item.subtotal()}`);
  });
}

// -> remover um item - diminui um item
async function removeItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index !== -1) {
    if (userCart[index].quantity > 1) {
      userCart[index].quantity--;
    } else {
      userCart.splice(index, 1);
    }
  }
}

export {
  addItem,
  calculateTotal,
  deleteItem,
  removeItem,
  displayCart
}