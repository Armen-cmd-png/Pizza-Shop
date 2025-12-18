const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
});

const cartIcon = document.querySelector(".cart-icon");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.querySelector(".cart-content .close");

cartIcon.addEventListener("click", () => {
  cartModal.style.display = "flex";
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = "none";
  }
});

const orderButtons = document.querySelectorAll(".order-btn");
const cartCount = document.getElementById("cart-count");
const cartItemsList = document.getElementById("cart-item");
let cart = [];

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const pizzaCard = button.closest(".pizza-card");
    const pizzaName = pizzaCard.querySelector(".pizza-header h3").textContent;
    const pizzaPrice = pizzaCard.querySelector(".price").textContent;
    const quantity = parseInt(
      pizzaCard.querySelector(".quantity-controls span").textContent
    );

    const existingItem = cart.find((item) => item.name === pizzaName);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ name: pizzaName, price: pizzaPrice, quantity: quantity });
    }

    renderCart();
    cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);

    button.textContent = "✅ Added!";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = "Order Now";
      button.disabled = false;
    }, 1500);
  });
});

function renderCart() {
  cartItemsList.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} x${item.quantity} - ${item.price} <button class="delete-item" data-index="${index}">❌</button>`;
    cartItemsList.appendChild(li);
  });

  const deleteButtons = document.querySelectorAll(".delete-item");
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = parseInt(btn.dataset.index);
      cart.splice(index, 1);
      renderCart();
      cartCount.textContent = cart.reduce(
        (acc, item) => acc + item.quantity,
        0
      );
    });
  });
}

const navLinks = document.querySelectorAll("nav ul li a");

navLinks[0].classList.add("nav-active");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((l) => l.classList.remove("nav-active"));

    this.classList.add("nav-active");

    nav.classList.remove("active");
    burger.classList.remove("active");
  });
});
