// =============================
// cart.js (Fixed & Improved)
// =============================

// Retrieve cart from localStorage
const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (e) {
    console.error("Error reading cart:", e);
    return [];
  }
};

// Save cart to localStorage
const setCart = (cart) => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (e) {
    console.error("Error saving cart:", e);
  }
};

// Render cart items dynamically
function renderCart() {
  const container = document.querySelector(".cart-container");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart" style="text-align: center; font-size: 18px; color: #666; padding: 40px;">Your cart is empty 🛒</p>`;
    return;
  }

  let total = 0;
  const cartItemsHTML = cart
    .map((item, index) => {
      // Safely parse price - handle both string and number formats
      let price = 0;
      if (typeof item.price === 'string') {
        price = parseInt(item.price.replace(/[^\d]/g, "")) || 0;
      } else if (typeof item.price === 'number') {
        price = item.price;
      }
     
      const qty = parseInt(item.qty) || 1;
      const itemTotal = price * qty;
      total += itemTotal;
     
      return `
        <div class="cart-item" style="
          display: flex; align-items: center; justify-content: space-between;
          background: #f8f9fa; border-radius: 10px; padding: 12px; margin-bottom: 12px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        ">
          <div style="display: flex; align-items: center; gap: 12px; flex: 1;">
            <img src="${item.img || 'placeholder.jpg'}" alt="${item.name || 'Product'}"
                 style="width: 70px; height: 70px; border-radius: 8px; object-fit: cover;"
                 onerror="this.src='https://via.placeholder.com/70'">
            <div>
              <h3 style="font-size: 16px; margin: 0; color: #333;">${item.name || 'Unknown Product'}</h3>
              <p class="price" style="margin: 4px 0; color: #555;">₦${price.toLocaleString()}</p>
              <div class="quantity-controls" data-index="${index}" style="display: flex; align-items: center; gap: 8px; margin-top: 6px;">
                <button class="decrease-btn" style="background:#ddd;border:none;border-radius:5px;padding:4px 10px;cursor:pointer;font-weight:bold;font-size:16px;">−</button>
                <span style="font-weight:600;min-width:30px;text-align:center;">${qty}</span>
                <button class="increase-btn" style="background:#007bff;border:none;color:#fff;border-radius:5px;padding:4px 10px;cursor:pointer;font-weight:bold;font-size:16px;">+</button>
              </div>
            </div>
          </div>
          <div style="text-align: right;">
            <p style="margin:0;font-weight:600;font-size:16px;color:#333;">₦${itemTotal.toLocaleString()}</p>
            <button class="remove-btn" data-index="${index}" style="background:#ff4d4f;border:none;color:#fff;border-radius:5px;padding:6px 12px;cursor:pointer;margin-top:8px;font-size:13px;">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="cart-items">
      ${cartItemsHTML}
    </div>
    <div class="cart-summary" style="margin-top: 20px; background: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.08); text-align:center;">
      <h3 style="margin-bottom: 16px; font-size: 22px; color: #333;">Total: ₦${total.toLocaleString()}</h3>
      <button class="checkout-btn" style="
        background: linear-gradient(90deg, #007bff, #00c6ff);
        color: #fff; border: none; padding: 14px 28px; border-radius: 8px;
        font-weight: 600; cursor: pointer; transition: 0.3s ease; font-size: 16px;
      ">Proceed to Checkout</button>
    </div>
  `;

  // Add checkout button listener
  const checkoutBtn = container.querySelector('.checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      window.location.href = 'checkout.html';
    });
  }
}

// Handle cart actions with event delegation
document.addEventListener("click", (e) => {
  const cart = getCart();

  // Remove item
  if (e.target.classList.contains("remove-btn")) {
    const index = parseInt(e.target.dataset.index);
    if (index >= 0 && index < cart.length) {
      cart.splice(index, 1);
      setCart(cart);
      renderCart();
      updateCartBadge();
    }
  }

  // Increase quantity
  if (e.target.classList.contains("increase-btn")) {
    const controls = e.target.closest('.quantity-controls');
    if (controls) {
      const index = parseInt(controls.dataset.index);
      if (index >= 0 && index < cart.length) {
        cart[index].qty = (parseInt(cart[index].qty) || 0) + 1;
        setCart(cart);
        renderCart();
        updateCartBadge();
      }
    }
  }

  // Decrease quantity
  if (e.target.classList.contains("decrease-btn")) {
    const controls = e.target.closest('.quantity-controls');
    if (controls) {
      const index = parseInt(controls.dataset.index);
      if (index >= 0 && index < cart.length) {
        const currentQty = parseInt(cart[index].qty) || 1;
        if (currentQty > 1) {
          cart[index].qty = currentQty - 1;
          setCart(cart);
          renderCart();
          updateCartBadge();
        } else {
          // Remove item if quantity would be 0
          cart.splice(index, 1);
          setCart(cart);
          renderCart();
          updateCartBadge();
        }
      }
    }
  }
});

// Update cart badge count (if you have a badge in your header)
function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0);
  const badge = document.querySelector('.cart-badge');
  if (badge) {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'inline' : 'none';
  }
}

// Load on startup
window.addEventListener("DOMContentLoaded", () => {
  renderCart();
  updateCartBadge();
});

// Also update when localStorage changes in another tab
window.addEventListener("storage", (e) => {
  if (e.key === "cart") {
    renderCart();
    updateCartBadge();
  }
});