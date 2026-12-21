
const products = [
  {
    id: 1,
    name: "Classic Wristwatch",
    price: 45,
    category: "Accessories",
    description: "A stylish classic wristwatch designed for everyday wear. Perfect for casual and formal occasions.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 2,
    name: "Leather Handbag",
    price: 65,
    category: "Fashion",
    description: "A stylish bag for classy women.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 3,
    name: "Modern Sneakers",
    price: 80,
    category: "Shoes",
    description:"A comfortable sports shoe perfect for running also suitable for everyday activities.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Sunglasses",
    price: 25,
    category: "Accessories",
    description: "Sunglasses perfect for the summer.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  }
];

// Load previously saved cart
let cart = JSON.parse(localStorage.getItem("openstore-cart") || "[]");

// Display products
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

function displayProducts(productList) {
  productGrid.innerHTML = "";

  if (productList.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  productList.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
  <img src="${product.image}" alt="${product.name}">
  <h3>${product.name}</h3>
  <p>${product.category}</p>
  <strong>$${product.price.toFixed(2)}</strong>

  <button onclick="showProductDetails(${product.id})">
    View details
  </button>

  <button onclick="addToCart(${product.id})">
    Add to cart
  </button>
`;

    productGrid.appendChild(card);
  });
}

function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Show all products initially
displayProducts(products);

// Save cart
function saveCart() {
  localStorage.setItem("openstore-cart", JSON.stringify(cart));
}

// Update cart count
function updateCart() {
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  document.getElementById("cart-count").textContent = totalItems;
  saveCart();
}

// Add product
function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Change quantity
function changeQuantity(productId, amount) {
  const item = cart.find(item => item.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }

  updateCart();
  showCart();
}

// Remove product
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
  showCart();
}

// Create cart window
function createCartWindow() {
  let modal = document.getElementById("cart-modal");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cart-modal";

    modal.innerHTML = `
      <div class="cart-content">
        <button class="close-cart" onclick="closeCart()">×</button>
        <h2>Your Shopping Cart</h2>
        <div id="cart-items"></div>
        <div id="cart-total"></div>
        <button class="checkout-button" onclick="checkout()">
          Continue to checkout
        </button>
      </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", event => {
      if (event.target === modal) closeCart();
    });
  }

  return modal;
}

// Display cart
function showCart() {
  const modal = createCartWindow();
  const itemsContainer = document.getElementById("cart-items");
  const totalContainer = document.getElementById("cart-total");

  modal.style.display = "flex";

  if (cart.length === 0) {
    itemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalContainer.textContent = "";
    return;
  }

  itemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>$${item.price.toFixed(2)} each</p>
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
      <button onclick="removeFromCart(${item.id})">
        Remove
      </button>
    </div>
  `).join("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  totalContainer.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
}

// Close cart
function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}


// Checkout system
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  let modal = document.getElementById("checkout-modal");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "checkout-modal";
    document.body.appendChild(modal);
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const orderItems = cart.map(item => `
    <div class="checkout-item">
      <span>${item.name} × ${item.quantity}</span>
      <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
    </div>
  `).join("");

  modal.innerHTML = `
    <div class="checkout-content">
      <button class="close-checkout" onclick="closeCheckout()">×</button>

      <h2>Secure Checkout</h2>
      <p>Complete your details to continue.</p>

      <form id="checkout-form" onsubmit="submitCheckout(event)">

        <h3>Customer Information</h3>

        <input type="text" name="fullname"
          placeholder="Full name" required>

        <input type="email" name="email"
          placeholder="Email address" required>

        <input type="tel" name="phone"
          placeholder="Phone number" required>

        <h3>Delivery Information</h3>

        <input type="text" name="country"
          placeholder="Country" required>

        <input type="text" name="state"
          placeholder="State" required>

        <input type="text" name="city"
          placeholder="City" required>

        <textarea name="address"
          placeholder="Full delivery address" required></textarea>

        <h3>Your Order</h3>

        <div class="checkout-order">
          ${orderItems}
        </div>

        <div class="checkout-total">
          <strong>Total</strong>
          <strong>$${total.toFixed(2)}</strong>
        </div>

        <button type="submit" class="place-order-button">
          Continue to Payment
        </button>

      </form>
    </div>
  `;

  modal.style.display = "flex";
}

function closeCheckout() {
  const modal = document.getElementById("checkout-modal");

  if (modal) {
    modal.style.display = "none";
  }
}

function submitCheckout(event) {
  event.preventDefault();

  const form = document.getElementById("checkout-form");

  if (!form.reportValidity()) return;

  const customer = Object.fromEntries(
    new FormData(form).entries()
  );

  console.log("Checkout customer details:", customer);

  alert(
    "Your checkout details have been collected. " +
    "Payment integration is our next step!"
  );
}

// Checkout styling
const checkoutStyles = document.createElement("style");

checkoutStyles.textContent = `
  #checkout-modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.7);
    z-index: 3000;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }

  .checkout-content {
    background: white;
    width: 100%;
    max-width: 550px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 30px;
    border-radius: 12px;
    position: relative;
  }

  .checkout-content h2 {
    margin-bottom: 10px;
  }

  .checkout-content h3 {
    margin: 25px 0 12px;
  }

  .checkout-content input,
  .checkout-content textarea {
    width: 100%;
    padding: 13px;
    margin: 7px 0;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 15px;
  }

  .checkout-content textarea {
    min-height: 90px;
    resize: vertical;
  }

  .checkout-item,
  .checkout-total {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    padding: 12px 0;
    border-bottom: 1px solid #eee;
  }

  .checkout-total {
    margin-top: 15px;
    font-size: 19px;
  }

  .place-order-button {
    width: 100%;
    padding: 15px;
    margin-top: 20px;
    background: #a44b70;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
  }

  .close-checkout {
    position: absolute;
    top: 12px;
    right: 18px;
    background: none;
    border: none;
    font-size: 28px;
    cursor: pointer;
  }
`;

document.head.appendChild(checkoutStyles);


// Modal styling
const cartStyles = document.createElement("style");

cartStyles.textContent = `
  #cart-modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.6);
    z-index: 1000;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }

  .cart-content {
    background: white;
    width: 100%;
    max-width: 500px;
    max-height: 85vh;
    overflow-y: auto;
    padding: 30px;
    border-radius: 12px;
    position: relative;
  }

  .close-cart {
    position: absolute;
    right: 20px;
    top: 15px;
    border: none;
    background: none;
    font-size: 28px;
    cursor: pointer;
  }

  .cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 18px 0;
    border-bottom: 1px solid #eee;
  }

  .cart-item button {
    padding: 7px 12px;
    cursor: pointer;
    margin: 5px;
  }

  #cart-total {
    margin: 25px 0;
  }

  .checkout-button {
    width: 100%;
    padding: 14px;
    background: #a44b70;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
`;

document.head.appendChild(cartStyles);

// Restore cart count on page load
updateCart();
// Product details window
function showProductDetails(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  let modal = document.getElementById("product-modal");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "product-modal";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="product-details">
      <button class="close-product" onclick="closeProductDetails()">×</button>

      <img src="${product.image}" alt="${product.name}">

      <p>${product.category}</p>
      <h2>${product.name}</h2>

      <h3>$${product.price.toFixed(2)}</h3>

      <p>${product.description || "No description available."}</p>

      <button onclick="addToCart(${product.id}); closeProductDetails();">
        Add to Cart
      </button>
    </div>
  `;

  modal.style.display = "flex";
}

function closeProductDetails() {
  const modal = document.getElementById("product-modal");

  if (modal) {
    modal.style.display = "none";
  }
}

// Product details styling
const productModalStyles = document.createElement("style");

productModalStyles.textContent = `
  #product-modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.65);
    z-index: 2000;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }

  .product-details {
    background: white;
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 30px;
    border-radius: 12px;
    position: relative;
    text-align: center;
  }

  .product-details img {
    width: 100%;
    height: 260px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 20px;
  }

  .product-details h2 {
    margin: 12px 0;
  }

  .product-details h3 {
    color: #a44b70;
    margin: 15px 0;
  }

  .product-details p {
    line-height: 1.7;
  }

  .product-details button:not(.close-product) {
    width: 100%;
    padding: 14px;
    margin-top: 20px;
    border: none;
    border-radius: 6px;
    background: #a44b70;
    color: white;
    cursor: pointer;
  }

  .close-product {
    position: absolute;
    top: 12px;
    right: 15px;
    background: white;
    border: none;
    font-size: 30px;
    cursor: pointer;
  }
`;

document.head.appendChild(productModalStyles);