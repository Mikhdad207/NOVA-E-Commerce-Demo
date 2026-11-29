/* ============================================================
   NOVAÉ — product.js
   Product detail page: reads ?id= from the URL, renders the
   gallery, options (size / color / quantity) and related items.
   ============================================================ */

var currentProduct = null;
var selectedSize = null;
var selectedColor = null;
var selectedQty = 1;

/** Read the product id from the query string, e.g. product.html?id=elan-leather-tote */
function getProductFromURL() {
  var id = new URLSearchParams(window.location.search).get("id");
  return findProduct(id) || PRODUCTS[0]; // fall back to the first product
}

/** Render the whole detail view for the current product. */
function renderProductDetail() {
  var p = currentProduct;
  var holder = document.querySelector("#product-detail");
  if (!holder) return; // not on the product page

  document.title = p.name + " — NOVAÉ";

  // Reset selections each time a product renders
  selectedSize = p.sizes.length === 1 ? p.sizes[0] : null;
  selectedColor = p.colors[0].name;
  selectedQty = 1;

  holder.innerHTML =
    '<nav class="breadcrumbs"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ' +
      '<a href="shop.html?category=' + encodeURIComponent(p.category) + '">' + p.category + "</a> / " + p.name +
    "</nav>" +
    '<div class="product-layout section" style="padding-top:1.5rem">' +
      '<div class="product-gallery reveal">' +
        '<div class="gallery-main"><img src="' + p.images[0] + '" alt="' + p.name + '"></div>' +
      "</div>" +
      '<div class="product-info reveal">' +
        (p.badge ? '<span class="eyebrow">' + p.badge + "</span>" : '<span class="eyebrow">' + p.category + "</span>") +
        "<h1>" + p.name + "</h1>" +
        '<p class="product-price">' + formatPrice(p.price) + "</p>" +
        '<p class="product-desc">' + p.shortDesc + "</p>" +

        // Color swatches
        '<div class="option-label"><span>Color — <span id="chosen-color">' + selectedColor + "</span></span></div>" +
        '<div class="color-options" id="color-options">' +
          p.colors.map(function (c, i) {
            return (
              '<button class="color-btn' + (i === 0 ? " selected" : "") + '" data-color="' + c.name + '" ' +
                'aria-label="' + c.name + '" title="' + c.name + '">' +
                '<span style="background:' + c.hex + '"></span>' +
              "</button>"
            );
          }).join("") +
        "</div>" +

        // Size buttons
        '<div class="option-label"><span>Select size</span><span class="option-error" id="size-error">Please choose a size</span></div>' +
        '<div class="size-options" id="size-options">' +
          p.sizes.map(function (s) {
            var sel = p.sizes.length === 1 ? " selected" : "";
            return '<button class="size-btn' + sel + '" data-size="' + s + '">' + s + "</button>";
          }).join("") +
        "</div>" +

        // Quantity + actions
        '<div class="buy-row">' +
          '<div class="qty-stepper">' +
            '<button id="qty-minus" aria-label="Decrease quantity">−</button>' +
            '<span class="qty-value" id="qty-value">1</span>' +
            '<button id="qty-plus" aria-label="Increase quantity">+</button>' +
          "</div>" +
          '<button class="btn" id="add-to-cart">Add to Cart — ' + formatPrice(p.price) + "</button>" +
          '<button class="wish-btn" id="detail-wish" aria-label="Toggle wishlist">' +
            '<svg viewBox="0 0 24 24"><path d="M12 20.5c-5.2-3.4-8.5-6.8-8.5-10.4 0-2.7 2.1-4.6 4.4-4.6 1.7 0 3.2.9 4.1 2.4.9-1.5 2.4-2.4 4.1-2.4 2.3 0 4.4 1.9 4.4 4.6 0 3.6-3.3 7-8.5 10.4z"/></svg>' +
          "</button>" +
        "</div>" +

        '<div class="product-meta">' +
          "<span><b>Category:</b> " + p.category + "</span>" +
          "<span><b>Delivery:</b> Free over $250 · 2–5 working days</span>" +
          "<span><b>Returns:</b> 30 days, free of charge</span>" +
        "</div>" +

        // Details accordion
        '<div class="accordion" style="margin-top:2rem">' +
          '<div class="accordion-item">' +
            '<button class="accordion-trigger">Description <span class="acc-icon"></span></button>' +
            '<div class="accordion-panel"><div class="accordion-panel-inner">' + p.longDesc + "</div></div>" +
          "</div>" +
          '<div class="accordion-item">' +
            '<button class="accordion-trigger">Materials &amp; Care <span class="acc-icon"></span></button>' +
            '<div class="accordion-panel"><div class="accordion-panel-inner">Crafted from responsibly sourced natural fibres. Dry clean or gentle machine wash cold; lay flat to dry. Full composition is listed on the inner label.</div></div>' +
          "</div>" +
          '<div class="accordion-item">' +
            '<button class="accordion-trigger">Shipping &amp; Returns <span class="acc-icon"></span></button>' +
            '<div class="accordion-panel"><div class="accordion-panel-inner">Orders ship within 24 hours. Free carbon-neutral shipping on orders over $250, otherwise $12 flat. Returns are free within 30 days — no questions, no restocking fees.</div></div>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>";

  bindProductInteractions(p);
  renderRelated(p);
  initAccordions();
  initReveal();
}

/** Wire up the size / color / quantity / wishlist controls. */
function bindProductInteractions(p) {
  // Size selection (single-choice)
  document.querySelectorAll("#size-options .size-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#size-options .size-btn").forEach(function (b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      selectedSize = btn.getAttribute("data-size");
      document.querySelector("#size-error").style.display = "none";
    });
  });

  // Color selection (single-choice)
  document.querySelectorAll("#color-options .color-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#color-options .color-btn").forEach(function (b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      selectedColor = btn.getAttribute("data-color");
      document.querySelector("#chosen-color").textContent = selectedColor;
    });
  });

  // Quantity stepper
  document.querySelector("#qty-minus").addEventListener("click", function () {
    if (selectedQty > 1) selectedQty--;
    document.querySelector("#qty-value").textContent = selectedQty;
  });
  document.querySelector("#qty-plus").addEventListener("click", function () {
    if (selectedQty < 9) selectedQty++;
    document.querySelector("#qty-value").textContent = selectedQty;
  });

  // Add to cart — requires a size choice first
  document.querySelector("#add-to-cart").addEventListener("click", function () {
    if (!selectedSize) {
      document.querySelector("#size-error").style.display = "inline";
      showToast("Please choose a size first");
      return;
    }
    addToCart(p.id, selectedSize, selectedColor, selectedQty);
    showToast(p.name + " added to cart");
  });

  // Wishlist heart
  var wishBtn = document.querySelector("#detail-wish");
  wishBtn.classList.toggle("active", getWishlist().indexOf(p.id) > -1);
  wishBtn.addEventListener("click", function () {
    var added = toggleWishlist(p.id);
    wishBtn.classList.toggle("active", added);
    showToast(added ? "Added to wishlist" : "Removed from wishlist");
  });
}

/** Show up to four other products, preferring the same category. */
function renderRelated(p) {
  var grid = document.querySelector("#related-grid");
  if (!grid) return;
  var sameCategory = PRODUCTS.filter(function (x) {
    return x.id !== p.id && x.category === p.category;
  });
  var others = PRODUCTS.filter(function (x) {
    return x.id !== p.id && x.category !== p.category;
  });
  renderProducts(grid, sameCategory.concat(others).slice(0, 4));
}

/* ---------- Boot ---------- */

document.addEventListener("DOMContentLoaded", function () {
  if (!document.querySelector("#product-detail")) return;
  currentProduct = getProductFromURL();
  renderProductDetail();
});
