// NEXORA shop frontend.
// For now, products are stored here. In a later milestone, this file will request
// the same product information from our Python server and SQL database.

const starterProducts = [
  {
    id: 1,
    name: "Pulse Wireless Headphones",
    category: "Audio",
    price: 89,
    tag: "BESTSELLER",
    description: "Comfortable over-ear sound for work, travel and everything between.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Orbit Smart Watch",
    category: "Wearables",
    price: 129,
    tag: "NEW",
    description: "A clean everyday companion for activity, alerts and time.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Studio Wireless Speaker",
    category: "Audio",
    price: 74,
    tag: "POPULAR",
    description: "Room-filling sound in a compact, minimal design.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Aero Laptop",
    category: "Computers",
    price: 899,
    tag: "FEATURED",
    description: "A capable everyday laptop for ideas, study and creative work.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Nova Mirrorless Camera",
    category: "Cameras",
    price: 649,
    tag: "CREATOR PICK",
    description: "Capture details, places and moments with clarity.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Arc Mechanical Keyboard",
    category: "Accessories",
    price: 99,
    tag: "DESK ESSENTIAL",
    description: "A satisfying typing experience for focused work and play.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80"
  }
];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const productCount = document.querySelector("#product-count");
const emptyMessage = document.querySelector("#empty-message");
const bagCount = document.querySelector(".bag-count");
const shoppingCart = [];

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";
  image.onerror = () => {
    image.style.display = "none";
    imageWrap.style.background = "linear-gradient(135deg, #202a35, #11151d)";
  };

  const tag = document.createElement("span");
  tag.className = "product-tag";
  tag.textContent = product.tag;

  const info = document.createElement("div");
  info.className = "product-info";

  const details = document.createElement("div");
  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = "$" + Number(product.price).toLocaleString("en-US");

  const addButton = document.createElement("button");
  addButton.className = "add-to-cart";
  addButton.type = "button";
  addButton.textContent = "Add to bag +";
  addButton.addEventListener("click", () => addToCart(product));

  imageWrap.append(image, tag);
  details.append(category, name, description);
  info.append(details, price);
  card.append(addButton);
  card.append(imageWrap, info);
  return card;
}

function addToCart(product) {
  shoppingCart.push(product);
  bagCount.textContent = shoppingCart.length;
  bagCount.setAttribute("aria-label", shoppingCart.length + " items in bag");
}

function renderProducts(products) {
  productGrid.replaceChildren();
  products.forEach((product) => productGrid.append(createProductCard(product)));
  productCount.textContent = String(products.length).padStart(2, "0") + " ITEMS";
  emptyMessage.hidden = products.length !== 0;
}

function searchProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const matchingProducts = starterProducts.filter((product) => {
    return [product.name, product.category, product.description]
      .some((value) => value.toLowerCase().includes(searchTerm));
  });
  renderProducts(matchingProducts);
}

searchInput.addEventListener("input", searchProducts);

// Keyboard shortcut: Command + K focuses the search field on Mac.
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

renderProducts(starterProducts);
