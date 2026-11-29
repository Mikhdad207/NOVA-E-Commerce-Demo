/* ============================================================
   NOVAÉ — cart.js
   Cart page rendering and checkout flow.
   Depends on the store helpers defined in main.js.
   ============================================================ */

var FREE_SHIPPING_THRESHOLD = 250;
var SHIPPING_COST = 12;

/** Work out subtotal / shipping / total for the current cart. */
function cartTotals() {
  var subtotal = getCart().reduce(function (sum, line) {
    var product = findProduct(line.id);
    return product ? sum + product.price * line.qty : sum;
  }, 0);
  var shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  return {
    subtotal: subtotal,
    shipping: shipping,
    total: subtotal + shipping
  };
}

/* ---------- 1. Cart page ---------- */

function renderCartPage() {
  var holder = document.querySelector("#cart-lines");
  if (!holder) return; // not on the cart page

  var cart = getCart();
  var emptyState = document.querySelector("#cart-empty");
  var cartContent = document.querySelector("#cart-content");

  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = "block";
    if (cartContent) cartContent.style.display = "none";
    return;
  }

  if (emptyState) emptyState.style.display = "none";
  if (cartContent) cartContent.style.display = "grid";

  holder.innerHTML = cart.map(function (line, index) {
    var product = findProduct(line.id);
    if (!product) return "";
    return (
      '<div class="cart-line">' +
        '<a class="line-img" href="product.html?id=' + product.id + '">' +
          '<img src="' + product.images[0] + '" alt="' + product.name + '">' +
        "</a>" +
        '<div class="line-details">' +
          "<h3><a href=\"product.html?id=" + product.id + '">' + product.name + "</a></h3>" +
          '<p class="line-variant">' + line.size + " / " + line.color + "</p>" +
          '<p class="line-variant">' + formatPrice(product.price) + " each</p>" +
          '<button class="line-remove" data-remove="' + index + '">Remove</button>' +
        "</div>" +
        '<div class="line-side">' +
          '<div class="qty-stepper">' +
            '<button data-qty="' + index + '|-1" aria-label="Decrease quantity">−</button>' +
            '<span class="qty-value">' + line.qty + "</span>" +
            '<button data-qty="' + index + '|1" aria-label="Increase quantity">+</button>' +
          "</div>" +
          '<span class="line-total">' + formatPrice(product.price * line.qty) + "</span>" +
        "</div>" +
      "</div>"
    );
  }).join("");

  renderSummary("#cart-summary");
}

/** Render the totals block shared by the cart and checkout pages. */
function renderSummary(selector) {
  var box = document.querySelector(selector);
  if (!box) return;
  var t = cartTotals();
  box.querySelector("[data-subtotal]").textContent = formatPrice(t.subtotal);
  box.querySelector("[data-shipping]").textContent =
    t.shipping === 0 ? "Free" : formatPrice(t.shipping);
  box.querySelector("[data-total]").textContent = formatPrice(t.total);
}

/* Quantity steppers and remove buttons — event delegation */
document.addEventListener("click", function (event) {
  var qtyBtn = event.target.closest("[data-qty]");
  if (qtyBtn) {
    var parts = qtyBtn.getAttribute("data-qty").split("|");
    var index = Number(parts[0]);
    var delta = Number(parts[1]);
    var cart = getCart();
    if (cart[index]) {
      cart[index].qty += delta;
      if (cart[index].qty <= 0) cart.splice(index, 1); // remove at zero
      saveCart(cart);
      renderCartPage();
      renderCheckoutSummary();
    }
    return;
  }

  var removeBtn = event.target.closest("[data-remove]");
  if (removeBtn) {
    var i = Number(removeBtn.getAttribute("data-remove"));
    var cart2 = getCart();
    cart2.splice(i, 1);
    saveCart(cart2);
    renderCartPage();
    showToast("Removed from cart");
  }
});

/* ---------- 2. Checkout page ---------- */

/** Fill the order summary panel on the checkout page. */
function renderCheckoutSummary() {
  var list = document.querySelector("#checkout-lines");
  if (!list) return; // not on checkout page

  var cart = getCart();
  list.innerHTML = cart.map(function (line) {
    var product = findProduct(line.id);
    if (!product) return "";
    return (
      '<div class="summary-row">' +
        "<span>" + product.name + " × " + line.qty +
        ' <small style="color:var(--ink-soft)">(' + line.size + " / " + line.color + ")</small></span>" +
        "<span>" + formatPrice(product.price * line.qty) + "</span>" +
      "</div>"
    );
  }).join("");

  renderSummary("#checkout-summary");
}

/** Handle checkout submission: validate, then show confirmation. */
function initCheckout() {
  var form = document.querySelector("#checkout-form");
  if (!form) return;

  renderCheckoutSummary();

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (getCart().length === 0) {
      showToast("Your cart is empty");
      return;
    }
    if (!validateForm(form)) {
      showToast("Please review the highlighted fields");
      return;
    }

    // Build a friendly order number, e.g. NOV-482913
    var orderNo = "NOV-" + String(Math.floor(100000 + Math.random() * 900000));
    document.querySelector("#order-number").textContent = "Order " + orderNo;

    // Swap the form for the confirmation screen
    document.querySelector("#checkout-main").style.display = "none";
    var confirm = document.querySelector("#order-confirm");
    confirm.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Demo complete: empty the cart
    saveCart([]);
  });
}

/* ---------- 3. Boot ---------- */

document.addEventListener("DOMContentLoaded", function () {
  renderCartPage();
  initCheckout();
});
