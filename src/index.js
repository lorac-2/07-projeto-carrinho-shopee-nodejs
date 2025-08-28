import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];

console.log("Welcome to your Shopee Cart");

const item1 = await createItem("Hotweels Ferrari", 20.99, 1);
const item2 = await createItem("Hotweels Lamborghini", 39.99, 3);
const item3 = await createItem("Hotweels", 5, 5);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);

await cartService.displayCart(myCart);

console.log("\nShopee Cart Total is:");
await cartService.calculateTotal(myCart);

// Demonstrando a funcionalidade de remover item (diminuir a quantidade)
console.log("\n--- Removing 1 unit of Hotweels Lamborghini from the cart ---");
await cartService.removeItem(myCart, item2.name);
await cartService.displayCart(myCart);
await cartService.calculateTotal(myCart);

// Demonstrando a funcionalidade de deletar um item (removê-lo completamente)
console.log("\n--- Deleting the Hotweels Ferrari from the cart. ---");
await cartService.deleteItem(myCart, item1.name);
await cartService.displayCart(myCart);
await cartService.calculateTotal(myCart);