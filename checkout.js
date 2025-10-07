// =============================
// order.js
// =============================

const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];

// Display cart items on checkout page
window.addEventListener("DOMContentLoaded", () => {
  const cartItemsList = document.getElementById("cartItemsList");
  if (!cartItemsList) return;

  const cart = getCart();
  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p class='empty-cart'>Your cart is empty 🛒</p>";
    return;
  }

  const total = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace(/[^\d]/g, ""));
    return sum + price * item.qty;
  }, 0);

  cartItemsList.innerHTML = `
    <ul>
      ${cart
        .map(
          (item) => `
        <li>${item.name} (${item.qty}) — ${item.price}</li>
      `
        )
        .join("")}
    </ul>
    <h3>Total: ₦${total.toLocaleString()}</h3>
  `;
});

// Handle order form
const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const state = document.getElementById("state").value;
    const delivery = document.getElementById("delivery").value;
    const payment = document.getElementById("payment").value;
    const cart = getCart();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const total = cart.reduce((sum, item) => {
      const price = parseInt(item.price.replace(/[^\d]/g, ""));
      return sum + price * item.qty;
    }, 0);

    const orderSummary = `
🛍 *New Order from HALAL GADGETS*
-----------------------------------
👤 Name: ${name}
📞 Phone: ${phone}
🏠 Address: ${address}
🌍 State: ${state}
🚚 Delivery: ${delivery}
💳 Payment: ${payment}

🛒 *Items Ordered:*
${cart.map((i) => `${i.name} (${i.qty}) - ${i.price}`).join("\n")}

💰 *Total:* ₦${total.toLocaleString()}
`;

    // PAYMENT HANDLER
    if (payment === "Pay with Paystack") {
      payWithPaystack(total, name, "customer@gmail.com");
      return;
    }

    // WhatsApp Message
    const whatsappNumber = "2348100000000";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderSummary)}`;
    window.open(whatsappURL, "_blank");

    localStorage.removeItem("cart");
    orderForm.reset();
  });
}

// PAYSTACK PAYMENT
function payWithPaystack(amount, name, email) {
  let handler = PaystackPop.setup({
    key: "pk_test_xxxxxxxxxxxxx", // replace with your Paystack key
    email: email,
    amount: amount * 100,
    currency: "NGN",
    metadata: {
      custom_fields: [
        {
          display_name: "Customer Name",
          variable_name: "customer_name",
          value: name,
        },
      ],
    },
    callback: function (response) {
      alert("Payment successful! Reference: " + response.reference);
      localStorage.removeItem("cart");
      window.location.href = "index.html";
    },
    onClose: function () {
      alert("Payment cancelled.");
    },
  });
  handler.openIframe();
}