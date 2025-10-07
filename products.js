// =============================
// products.js
// =============================

// Get cart from localStorage
const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
const setCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));

// Handle "Add to Cart" button clicks
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn") && e.target.textContent.includes("Add to Cart")) {
    const card = e.target.closest(".menu-card");
    const name = card.querySelector("h3").textContent;
    const price = card.querySelector("strong").textContent;
    const img = card.querySelector("img").src;

    const cart = getCart();
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, img, qty: 1 });
    }

    setCart(cart);
    showAddToCartMessage(name);
  }
});

// Toast message when item added
function showAddToCartMessage(productName) {
  const msg = document.createElement("div");
  msg.className = "cart-toast";
  msg.textContent = `${productName} added to cart ✅`;
  document.body.appendChild(msg);

  setTimeout(() => {
    msg.classList.add("fade");
    setTimeout(() => msg.remove(), 500);
  }, 2000);
}