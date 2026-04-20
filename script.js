const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "Comfortable over-ear headphones with noise isolation.",
    price: 59.99,
    rating: 4.6,
    stock: 8,
    icon: "🎧",
  },
  {
    id: 2,
    title: "Smart Watch",
    description: "Track your health and receive notifications on the go.",
    price: 89.0,
    rating: 4.4,
    stock: 5,
    icon: "⌚",
  },
  {
    id: 3,
    title: "Wireless Mouse",
    description: "Ergonomic design with long battery life.",
    price: 24.5,
    rating: 4.2,
    stock: 15,
    icon: "🖱️",
  },
  {
    id: 4,
    title: "Mechanical Keyboard",
    description: "Tactile keys with customizable backlight.",
    price: 74.99,
    rating: 4.7,
    stock: 6,
    icon: "⌨️",
  },
  {
    id: 5,
    title: "Bluetooth Speaker",
    description: "Rich sound in a compact form factor.",
    price: 39.99,
    rating: 4.5,
    stock: 10,
    icon: "🔊",
  },
  {
    id: 6,
    title: "Portable Charger",
    description: "10,000 mAh power bank for your devices.",
    price: 29.9,
    rating: 4.3,
    stock: 12,
    icon: "🔋",
  },
];

const cart = {};

function formatPrice(value) {
  return value.toFixed(2);
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  grid.innerHTML = "";

  products.forEach((product) => {
    const inCartQty = cart[product.id]?.quantity || 0;

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image">
        <div class="product-price-tag">$${formatPrice(product.price)}</div>
        <div class="product-icon">${product.icon}</div>
      </div>
      <div class="product-title">${product.title}</div>
      <div class="product-description">${product.description}</div>
      <div class="product-meta">
        <span class="product-price">$${formatPrice(product.price)}</span>
        <span class="product-rating">⭐ ${product.rating.toFixed(1)}</span>
      </div>
      <div class="product-actions">
        <span class="qty-badge">${product.stock} in stock</span>
        <button class="add-btn" data-id="${product.id}">
          <span>+ Add</span>
          <span>${inCartQty ? `(${inCartQty})` : ""}</span>
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart[productId];
  const currentQty = existing?.quantity || 0;
  if (currentQty >= product.stock) {
    alert("No more stock available for this item.");
    return;
  }

  cart[productId] = {
    product,
    quantity: currentQty + 1,
  };

  updateCartUI();
  renderProducts();
}

function updateCartUI() {
  const cartItemsEl = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartTotalEl = document.getElementById("cart-total");
  if (!cartItemsEl || !cartCountEl || !cartTotalEl) return;

  const ids = Object.keys(cart);
  if (!ids.length) {
    cartItemsEl.innerHTML = `<p style="color: #9ca3af; font-size: 0.85rem;">Your cart is empty. Start adding some products.</p>`;
    cartCountEl.textContent = "0";
    cartTotalEl.textContent = "0.00";
    return;
  }

  let totalItems = 0;
  let totalPrice = 0;

  cartItemsEl.innerHTML = "";
  ids.forEach((id) => {
    const { product, quantity } = cart[id];
    totalItems += quantity;
    totalPrice += product.price * quantity;

    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div class="cart-item-main">
        <div class="cart-item-title">${product.title}</div>
        <div class="cart-item-meta">$${formatPrice(product.price)} each</div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="dec" data-id="${product.id}">-</button>
          <span class="cart-item-qty">${quantity}</span>
          <button class="qty-btn" data-action="inc" data-id="${product.id}">+</button>
          <button class="remove-btn" data-action="remove" data-id="${product.id}">Remove</button>
        </div>
      </div>
      <div class="cart-item-price">$${formatPrice(product.price * quantity)}</div>
    `;

    cartItemsEl.appendChild(itemEl);
  });

  cartCountEl.textContent = String(totalItems);
  cartTotalEl.textContent = formatPrice(totalPrice);

  cartItemsEl.querySelectorAll("button").forEach((btn) => {
    const action = btn.getAttribute("data-action");
    const id = Number(btn.getAttribute("data-id"));

    btn.addEventListener("click", () => {
      if (action === "inc") changeQuantity(id, 1);
      if (action === "dec") changeQuantity(id, -1);
      if (action === "remove") removeFromCart(id);
    });
  });
}

function changeQuantity(productId, delta) {
  const entry = cart[productId];
  if (!entry) return;

  const { product } = entry;
  const nextQty = entry.quantity + delta;

  if (nextQty <= 0) {
    delete cart[productId];
  } else if (nextQty > product.stock) {
    alert("No more stock available for this item.");
  } else {
    entry.quantity = nextQty;
  }

  updateCartUI();
  renderProducts();
}

function removeFromCart(productId) {
  delete cart[productId];
  updateCartUI();
  renderProducts();
}

function setupCartToggle() {
  const panel = document.getElementById("cart-panel");
  const backdrop = document.getElementById("cart-backdrop");
  const openBtn = document.getElementById("cart-toggle");
  const closeBtn = document.getElementById("cart-close");
  if (!panel || !backdrop || !openBtn || !closeBtn) return;

  function openCart() {
    panel.classList.add("open");
    backdrop.classList.add("open");
  }

  function closeCart() {
    panel.classList.remove("open");
    backdrop.classList.remove("open");
  }

  openBtn.addEventListener("click", openCart);
  closeBtn.addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);
}

function setupCheckout() {
  const checkoutBtn = document.getElementById("checkout-btn");
  if (!checkoutBtn) return;
  checkoutBtn.addEventListener("click", () => {
    const ids = Object.keys(cart);
    if (!ids.length) {
      alert("Your cart is empty.");
      return;
    }
    // Multi-container demo: checkout runs on its own service (see docker-compose.yml).
    window.location.href = "http://127.0.0.1:8085/";
  });
}

function setupYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  setupCartToggle();
  setupCheckout();
  setupYear();
});

