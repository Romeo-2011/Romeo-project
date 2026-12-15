// Cart page: quantities and removals are saved in localStorage.
function renderCartPage() {
  const container = document.querySelector("#cart-items");
  const summary = document.querySelector("#cart-summary");
  if (!container || !summary) return;
  const cart = getCart();
  container.replaceChildren();
  let total = 0;
  if (cart.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-cart";
    message.textContent = "Your bag is empty for now.";
    container.append(message);
    summary.hidden = true;
    return;
  }
  summary.hidden = false;
  cart.forEach((entry) => {
    const product = starterProducts.find((item) => item.id === entry.id);
    if (!product) return;
    total += product.price * entry.quantity;
    const row = document.createElement("article"); row.className = "cart-row";
    const image = document.createElement("img"); image.src = product.image; image.alt = product.name;
    const details = document.createElement("div"); details.className = "cart-product-details";
    const name = document.createElement("h2"); name.textContent = product.name;
    const category = document.createElement("p"); category.textContent = product.category;
    const price = document.createElement("strong"); price.textContent = "$" + product.price.toLocaleString("en-US");
    details.append(name, category, price);
    const controls = document.createElement("div"); controls.className = "quantity-controls";
    const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−"; minus.setAttribute("aria-label", "Decrease quantity");
    const quantity = document.createElement("span"); quantity.textContent = entry.quantity;
    const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+"; plus.setAttribute("aria-label", "Increase quantity");
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-item"; remove.textContent = "Remove";
    minus.addEventListener("click", () => changeQuantity(product.id, -1));
    plus.addEventListener("click", () => changeQuantity(product.id, 1));
    remove.addEventListener("click", () => { saveCart(getCart().filter((item) => item.id !== product.id)); renderCartPage(); });
    controls.append(minus, quantity, plus, remove);
    row.append(image, details, controls);
    container.append(row);
  });
  document.querySelector("#cart-total").textContent = "$" + total.toLocaleString("en-US");
}
function changeQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  saveCart(cart.filter((entry) => entry.quantity > 0));
  renderCartPage();
}
document.addEventListener("DOMContentLoaded", () => {
  renderCartPage();
  document.querySelector("#checkout-button")?.addEventListener("click", () => {
    alert("Checkout will be connected to the backend in a later project step.");
  });
});
