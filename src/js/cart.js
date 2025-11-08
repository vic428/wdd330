import { getLocalStorage } from "./utils.mjs";

function renderCartContents() {
  const cartItems = getLocalStorage("so-cart") || [];
  const listElement = document.querySelector(".product-list");
  listElement.innerHTML = cartItems
    .map((item) => cartItemTemplate(item))
    .join("");
}

function cartItemTemplate(product) {
  const imageUrl = product?.Images?.PrimaryMedium || "images/default.jpg"; // fallback image
  return `
    <li class="cart-card divider">
      <a href="#" class="cart-card__image">
        <img src="${imageUrl}" alt="${product.Name}">
      </a>
      <a href="#">
        <h2 class="card__name">${product.Name}</h2>
      </a>
      <p class="cart-card__color">${product.Colors?.[0]?.ColorName || "N/A"}</p>
      <p class="cart-card__quantity">qty: 1</p>
      <p class="cart-card__price">$${product.FinalPrice}</p>
    </li>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderCartContents();
});
