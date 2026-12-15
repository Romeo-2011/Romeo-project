// NEXORA shop frontend. Cart data is saved in the browser with localStorage.
const starterProducts = [
  { id: 1, name: "Pulse Wireless Headphones", category: "Audio", price: 89, tag: "BESTSELLER", description: "Comfortable over-ear sound for work, travel and everything between.", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" },
  { id: 2, name: "Orbit Smart Watch", category: "Wearables", price: 129, tag: "NEW", description: "A clean everyday companion for activity, alerts and time.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" },
  { id: 3, name: "Studio Wireless Speaker", category: "Audio", price: 74, tag: "POPULAR", description: "Room-filling sound in a compact, minimal design.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80" },
  { id: 4, name: "Aero Laptop", category: "Computers", price: 899, tag: "FEATURED", description: "A capable everyday laptop for ideas, study and creative work.", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80" },
  { id: 5, name: "Nova Mirrorless Camera", category: "Cameras", price: 649, tag: "CREATOR PICK", description: "Capture details, places and moments with clarity.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80" },
  { id: 6, name: "Arc Mechanical Keyboard", category: "Accessories", price: 99, tag: "DESK ESSENTIAL", description: "A satisfying typing experience for focused work and play.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80" }
];

const CART_KEY = "nexora-cart";
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBagCount();
}
function updateBagCount() {
  const badge = document.querySelector(".bag-count");
  if (badge) {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
    badge.setAttribute("aria-label", count + " items in bag");
  }
}
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  saveCart(cart);
}
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";
  const image = document.createElement("img");
  image.src = product.image; image.alt = product.name; image.loading = "lazy";
  image.onerror = () => { image.style.display = "none"; imageWrap.style.background = "linear-gradient(135deg, #202a35, #11151d)"; };
  const tag = document.createElement("span"); tag.className = "product-tag"; tag.textContent = product.tag;
  imageWrap.append(image, tag);
  const info = document.createElement("div"); info.className = "product-info";
  const details = document.createElement("div");
  const category = document.createElement("p"); category.className = "product-category"; category.textContent = product.category;
  const name = document.createElement("h3"); name.className = "product-name"; name.textContent = product.name;
  const description = document.createElement("p"); description.className = "product-description"; description.textContent = product.description;
  details.append(category, name, description);
  const price = document.createElement("span"); price.className = "product-price"; price.textContent = "$" + product.price.toLocaleString("en-US");
  info.append(details, price);
  const button = document.createElement("button"); button.className = "add-to-cart"; button.type = "button"; button.textContent = "Add to bag +";
  button.addEventListener("click", () => { addToCart(product); button.textContent = "Added ✓"; setTimeout(() => button.textContent = "Add to bag +", 900); });
  card.append(imageWrap, info, button);
  return card;
}
function renderProducts(products) {
  const grid = document.querySelector("#product-grid");
  if (!grid) return;
  grid.replaceChildren(...products.map(createProductCard));
  const count = document.querySelector("#product-count");
  if (count) count.textContent = String(products.length).padStart(2, "0") + " ITEMS";
  const empty = document.querySelector("#empty-message");
  if (empty) empty.hidden = products.length !== 0;
}
function searchProducts() {
  const field = document.querySelector("#product-search");
  if (!field) return;
  const term = field.value.trim().toLowerCase();
  renderProducts(starterProducts.filter((p) => [p.name, p.category, p.description].some((v) => v.toLowerCase().includes(term))));
}
document.addEventListener("DOMContentLoaded", () => {
  updateBagCount();
  const search = document.querySelector("#product-search");
  if (search) { search.addEventListener("input", searchProducts); renderProducts(starterProducts); }
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k" && search) { event.preventDefault(); search.focus(); }
  });
});
