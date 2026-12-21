
const products = [
  {
    id: 1,
    name: "Classic Wristwatch",
    price: 45,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 2,
    name: "Leather Handbag",
    price: 65,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 3,
    name: "Modern Sneakers",
    price: 80,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Sunglasses",
    price: 25,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  }
];

let cart = [];

const productGrid = document.getElementById("product-grid");

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>$${product.price.toFixed(2)}</p>
    <button onclick="addToCart(${product.id})">
      Add to cart
    </button>
  `;

  productGrid.appendChild(card);
});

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

function updateCart() {
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  document.getElementById("cart-count").textContent = totalItems;
}

function showCart() {
  if (cart.length === 0) {
    alert("Your shopping cart is empty.");
    return;
  }

  const summary = cart.map(item =>
    `${item.name} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
  ).join("\n");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  alert(`${summary}\n\nTotal: $${total.toFixed(2)}`);
}
