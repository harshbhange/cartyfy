const cart = document.querySelector(".cart");

// to display cart panel
const cartIcon = document.querySelector("#cart-icon");
const cartClose = document.querySelector("#cart-close");
cartIcon.addEventListener("click", () => cart.classList.add("active"));
cartClose.addEventListener("click", () => cart.classList.remove("active"));

// to select all add to cart button
const addCartButtons = document.querySelectorAll(".add-cart");
addCartButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const productBox = event.target.closest(".product-box");
    addCart(productBox);
  });
});

const cartContent = document.querySelector(".cart-content");
//  add to cart function
function addCart(productBox) {
  const productImgSrc = productBox.querySelector("img").src;
  const productTitle = productBox.querySelector(".product-title").textContent;
  const productPrice = productBox.querySelector(".price").textContent;

  const cartItems = cartContent.querySelectorAll(".cart-title");
  // check if product is already added
  for (let item of cartItems) {
    if (item.textContent === productTitle) {
      alert("This item is already in the cart");
      return;
    }
  }
  // to populate product to cart panel
  const cartBox = document.createElement("div");
  cartBox.classList.add("cart-box");
  cartBox.innerHTML = `
    <div class="cart-img-div">
        <img
            src="${productImgSrc}"
            class="cart-img"
        />
    </div>
    <div class="cart-detail">
        <h2 class="cart-title">${productTitle}</h2>
        <span class="cart-price">${productPrice}</span>
        <div class="cart-quantity">
            <button id="decrement">-</button>
            <span class="number">1</span>
            <button id="increment">+</button>
        </div>
    </div>
    <i class="ri-delete-bin-line cart-remove"></i>
    `;
  cartContent.appendChild(cartBox);
  // to remove product from cart panel
  cartBox.querySelector(".cart-remove").addEventListener("click", () => {
    cartBox.remove();
    updateCartCount(-1);
    updateTotalPrice();
  });

  // for increment and decrement on each product in cart panel
  cartBox.querySelector(".cart-quantity").addEventListener("click", (event) => {
    const numberElement = cartBox.querySelector(".number");
    const decrementButton = cartBox.querySelector("#decrement");
    let quantity = numberElement.textContent;
    if (event.target.id === "decrement" && quantity > 1) {
      quantity--;
      if (quantity === 1) {
        decrementButton.style.color = "#999";
      }
    } else if (event.target.id == "increment") {
      quantity++;
      decrementButton.style.color = "#333";
    }
    numberElement.textContent = quantity;
    updateTotalPrice();
  });
  updateCartCount(+1);
  updateTotalPrice();
}
// to update total price in cart panel
function updateTotalPrice() {
  const totalPriceElement = document.querySelector(".total-price");

  const cartBoxes = cartContent.querySelectorAll(".cart-box");
  let total = 0;
  cartBoxes.forEach((cartBox) => {
    const priceElement = cartBox.querySelector(".cart-price");
    const quantityElement = cartBox.querySelector(".number");
    const price = priceElement.textContent.replace("$", "");
    const quantity = quantityElement.textContent;
    total += price * quantity;
  });
  totalPriceElement.textContent = `$${total}`;
}
// to update total products in headers cart button badge

let cartItemCount = 0;
function updateCartCount(change) {
  const cartCounterBadge = document.querySelector(".cart-item-count");
  if (!cartCounterBadge) return;

  cartItemCount = Math.max(0, cartItemCount + change);

  if (cartItemCount > 0) {
    cartCounterBadge.style.visibility = "visible";
    cartCounterBadge.textContent = String(cartItemCount);
  } else {
    cartCounterBadge.style.visibility = "hidden";
    cartCounterBadge.textContent = "";
  }
}

// buy now function to reset cart, cart badge and total price
const buyNowButton = document.querySelector(".btn-buy");

buyNowButton.addEventListener("click", () => {
  const cartBoxes = cartContent.querySelectorAll(".cart-box");
  if (cartBoxes.length === 0) {
    alert("Your cart is empty. Please add items to your cart ");
    return;
  }
  cartBoxes.forEach((cartBox) => cartBox.remove());
  cartItemCount = 0;
  updateCartCount(0);
  updateTotalPrice();
  alert("Thank you for buying");
});
