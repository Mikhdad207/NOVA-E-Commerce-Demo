/* ============================================================
   NOVAÉ — main.js
   Shared behaviour for every page:
   - store helpers (cart + wishlist in localStorage)
   - header cart/wishlist counters
   - mobile navigation
   - toast notifications
   - reveal-on-scroll animations
   - newsletter + contact + FAQ form behaviour
   - shop page: search / filter / sort / render
   - homepage rendering (featured, lookbook, categories)
   ============================================================ */

/* ---------- 1. Store helpers (localStorage) ---------- */

const CART_KEY = "novae_cart";
const WISH_KEY = "novae_wishlist";

/** Read the cart from localStorage. Always returns an array. */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

/** Persist the cart and refresh the header badge. */
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateHeaderCounts();
}

/** Read the wishlist (array of product ids). */
function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISH_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(WISH_KEY, JSON.stringify(list));
  updateHeaderCounts();
}

/** Look up a product object by its id. */
function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

/** Format a number as a USD price string. */
function formatPrice(value) {
  return "$" + value.toFixed(2);
}

/**
 * Add a product to the cart.
 * Lines are keyed by product id + size + color, so the same
 * product in two sizes appears as two separate lines.
 */
function addToCart(id, size, color, qty) {
  var cart = getCart();
  var existing = cart.find(function (line) {
    return line.id === id && line.size === size && line.color === color;
  });
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: id, size: size, color: color, qty: qty });
  }
  saveCart(cart);
}

/** Toggle a product id in the wishlist. Returns true if now saved. */
function toggleWishlist(id) {
  var list = getWishlist();
  var index = list.indexOf(id);
  if (index > -1) {
    list.splice(index, 1);
  } else {
    list.push(id);
  }
  saveWishlist(list);
  return index === -1;
}

/** Refresh the little (n) counters in the header. */
function updateHeaderCounts() {
  var cartCount = getCart().reduce(function (sum, line) { return sum + line.qty; }, 0);
  var wishCount = getWishlist().length;
  document.querySelectorAll("[data-cart-count]").forEach(function (el) {
    el.textContent = "(" + cartCount + ")";
  });
  document.querySelectorAll("[data-wish-count]").forEach(function (el) {
    el.textContent = "(" + wishCount + ")";
  });
}

/* ---------- 2. Toast notifications ---------- */

var toastTimer = null;

/** Show a short message at the bottom of the screen. */
function showToast(message) {
  var toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("visible");
  }, 2600);
}

/* ---------- 3. Mobile navigation ---------- */

function initMobileNav() {
  var toggle = document.querySelector(".nav-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", function () {
    document.body.classList.toggle("nav-open");
  });
  // Close the menu when a link is tapped
  document.querySelectorAll(".mobile-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
    });
  });
}

/* ---------- 4. Reveal-on-scroll animations ---------- */

function initReveal() {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || items.length === 0) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
}

/* ---------- 5. Accordion (FAQ + product details) ---------- */

function initAccordions() {
  document.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".accordion-item");
      var panel = item.querySelector(".accordion-panel");
      var isOpen = item.classList.contains("open");

      // Close siblings so only one panel is open at a time
      item.parentElement.querySelectorAll(".accordion-item.open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".accordion-panel").style.maxHeight = null;
        }
      });

      item.classList.toggle("open", !isOpen);
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + "px";
    });
  });
}

/* ---------- 6. Product card renderer (shared) ---------- */

/**
 * Build the HTML for one product card.
 * Used by the homepage, shop grid, wishlist and related products.
 */
function productCardHTML(product) {
  var wished = getWishlist().indexOf(product.id) > -1;
  var badge = product.badge
    ? '<span class="card-badge">' + product.badge + "</span>"
    : "";
  return (
    '<article class="product-card reveal">' +
      '<a href="product.html?id=' + product.id + '" class="card-media" aria-label="View ' + product.name + '">' +
        badge +
        '<img src="' + product.images[0] + '" alt="' + product.name + '" loading="lazy">' +
        '<span class="card-view">View Product</span>' +
      "</a>" +
      '<button class="card-wish' + (wished ? " active" : "") + '" data-wish-id="' + product.id + '" aria-label="Toggle wishlist">' +
        '<svg viewBox="0 0 24 24"><path d="M12 20.5c-5.2-3.4-8.5-6.8-8.5-10.4 0-2.7 2.1-4.6 4.4-4.6 1.7 0 3.2.9 4.1 2.4.9-1.5 2.4-2.4 4.1-2.4 2.3 0 4.4 1.9 4.4 4.6 0 3.6-3.3 7-8.5 10.4z"/></svg>' +
      "</button>" +
      '<div class="card-info">' +
        "<div>" +
          '<h3><a href="product.html?id=' + product.id + '">' + product.name + "</a></h3>" +
          '<p class="card-cat">' + product.category + "</p>" +
        "</div>" +
        '<span class="card-price">' + formatPrice(product.price) + "</span>" +
      "</div>" +
    "</article>"
  );
}

/** Render a list of products into a container element. */
function renderProducts(container, list) {
  container.innerHTML = list.map(productCardHTML).join("");
  initReveal();
}

/* Wishlist hearts work on every page via event delegation */
document.addEventListener("click", function (event) {
  var btn = event.target.closest("[data-wish-id]");
  if (!btn) return;
  event.preventDefault();
  var added = toggleWishlist(btn.getAttribute("data-wish-id"));
  btn.classList.toggle("active", added);
  showToast(added ? "Added to wishlist" : "Removed from wishlist");
});

/* ---------- 7. Homepage ---------- */

function initHome() {
  var featuredGrid = document.querySelector("#featured-grid");
  if (!featuredGrid) return;

  // Featured products (flagged in products.js)
  renderProducts(featuredGrid, PRODUCTS.filter(function (p) { return p.featured; }));

  // Asymmetric lookbook strip — first four products as editorial figures
  var lookbook = document.querySelector("#lookbook");
  if (lookbook) {
    lookbook.innerHTML = PRODUCTS.slice(0, 4).map(function (p, i) {
      return (
        '<figure class="look-item reveal">' +
          '<a href="product.html?id=' + p.id + '" class="look-img">' +
            '<img src="' + p.images[0] + '" alt="' + p.name + '" loading="lazy">' +
          "</a>" +
          "<figcaption>" +
            '<span class="serif h-md">' + p.name + "</span>" +
            '<span class="look-no">Look 0' + (i + 1) + "</span>" +
          "</figcaption>" +
        "</figure>"
      );
    }).join("");
  }

  // Category tiles with live product counts
  var tiles = document.querySelector("#cat-tiles");
  if (tiles) {
    var cats = [];
    PRODUCTS.forEach(function (p) {
      if (cats.indexOf(p.category) === -1) cats.push(p.category);
    });
    tiles.innerHTML = cats.map(function (cat, i) {
      var count = PRODUCTS.filter(function (p) { return p.category === cat; }).length;
      return (
        '<a class="cat-tile reveal" href="shop.html?category=' + encodeURIComponent(cat) + '">' +
          '<span class="tile-no">0' + (i + 1) + "</span>" +
          "<h3>" + cat + "</h3>" +
          '<span class="tile-count">' + count + (count === 1 ? " piece" : " pieces") + "</span>" +
        "</a>"
      );
    }).join("");
  }

  initReveal();
}

/* ---------- 8. Shop page: search / filter / sort ---------- */

var shopState = {
  search: "",
  categories: [],
  maxPrice: 400,
  sort: "featured",
  wishlistOnly: false
};

/** Read ?category=, ?q= and ?wishlist= from the URL (links from other pages). */
function readShopParams() {
  var params = new URLSearchParams(window.location.search);
  var cat = params.get("category");
  var q = params.get("q");
  if (cat) shopState.categories = [cat];
  if (q) shopState.search = q.toLowerCase();
  if (params.get("wishlist") === "1") shopState.wishlistOnly = true;
}

/** Apply search, category and price filters, then sorting. */
function getFilteredProducts() {
  var list = PRODUCTS.filter(function (p) {
    if (shopState.wishlistOnly && getWishlist().indexOf(p.id) === -1) return false;
    var matchesSearch =
      shopState.search === "" ||
      p.name.toLowerCase().indexOf(shopState.search) > -1 ||
      p.category.toLowerCase().indexOf(shopState.search) > -1 ||
      p.shortDesc.toLowerCase().indexOf(shopState.search) > -1;
    var matchesCategory =
      shopState.categories.length === 0 ||
      shopState.categories.indexOf(p.category) > -1;
    var matchesPrice = p.price <= shopState.maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  switch (shopState.sort) {
    case "price-asc":
      list.sort(function (a, b) { return a.price - b.price; });
      break;
    case "price-desc":
      list.sort(function (a, b) { return b.price - a.price; });
      break;
    case "name":
      list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      break;
    default:
      // "featured" first, then catalogue order
      list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
  }
  return list;
}

/** Re-render the shop grid and the result counter. */
function updateShopGrid() {
  var grid = document.querySelector("#shop-grid");
  var list = getFilteredProducts();
  var count = document.querySelector("#results-count");

  if (list.length === 0) {
    grid.innerHTML =
      '<div class="empty-state" style="grid-column:1/-1">' +
        '<h2 class="h-lg serif">Nothing found</h2>' +
        "<p>Try a different search term or clear your filters.</p>" +
        '<button class="btn btn--ghost" id="clear-filters">Clear all filters</button>' +
      "</div>";
    var clear = document.querySelector("#clear-filters");
    if (clear) clear.addEventListener("click", resetShopFilters);
  } else {
    renderProducts(grid, list);
  }
  if (count) {
    count.textContent = list.length + (list.length === 1 ? " product" : " products");
  }
}

/** Restore every filter to its default state. */
function resetShopFilters() {
  shopState.search = "";
  shopState.categories = [];
  shopState.maxPrice = 400;
  shopState.sort = "featured";
  var searchInput = document.querySelector("#shop-search");
  var range = document.querySelector("#price-range");
  var output = document.querySelector("#price-output");
  var sort = document.querySelector("#sort-select");
  if (searchInput) searchInput.value = "";
  if (range) range.value = 400;
  if (output) output.textContent = "Up to $400";
  if (sort) sort.value = "featured";
  document.querySelectorAll("[data-filter-cat]").forEach(function (box) {
    box.checked = false;
  });
  updateShopGrid();
}

/** Build the category checkbox list from the catalogue. */
function buildCategoryFilters() {
  var holder = document.querySelector("#category-filters");
  if (!holder) return;
  var cats = [];
  PRODUCTS.forEach(function (p) {
    if (cats.indexOf(p.category) === -1) cats.push(p.category);
  });
  holder.innerHTML = cats.map(function (cat) {
    var count = PRODUCTS.filter(function (p) { return p.category === cat; }).length;
    var checked = shopState.categories.indexOf(cat) > -1 ? " checked" : "";
    return (
      '<label class="filter-check">' +
        '<input type="checkbox" data-filter-cat value="' + cat + '"' + checked + ">" +
        "<span>" + cat + "</span>" +
        '<span class="count">' + count + "</span>" +
      "</label>"
    );
  }).join("");

  holder.querySelectorAll("[data-filter-cat]").forEach(function (box) {
    box.addEventListener("change", function () {
      shopState.categories = Array.prototype.slice
        .call(holder.querySelectorAll("[data-filter-cat]:checked"))
        .map(function (el) { return el.value; });
      updateShopGrid();
    });
  });
}

function initShop() {
  var grid = document.querySelector("#shop-grid");
  if (!grid) return;

  readShopParams();
  buildCategoryFilters();

  // Wishlist view (linked from the header heart icon)
  if (shopState.wishlistOnly) {
    var title = document.querySelector("#shop-title");
    var eyebrow = document.querySelector("#shop-eyebrow");
    if (title) title.textContent = "Your Wishlist";
    if (eyebrow) eyebrow.textContent = "Saved pieces";
  }

  // Live search (also seeded from ?q= links)
  var searchInput = document.querySelector("#shop-search");
  if (searchInput) {
    if (shopState.search) searchInput.value = shopState.search;
    searchInput.addEventListener("input", function () {
      shopState.search = searchInput.value.toLowerCase().trim();
      updateShopGrid();
    });
  }

  // Max-price slider
  var range = document.querySelector("#price-range");
  var output = document.querySelector("#price-output");
  if (range && output) {
    range.addEventListener("input", function () {
      shopState.maxPrice = Number(range.value);
      output.textContent = "Up to $" + range.value;
      updateShopGrid();
    });
  }

  // Sort order
  var sort = document.querySelector("#sort-select");
  if (sort) {
    sort.addEventListener("change", function () {
      shopState.sort = sort.value;
      updateShopGrid();
    });
  }

  // Mobile filter panel toggle
  var filtersToggle = document.querySelector("#filters-toggle");
  var filtersPanel = document.querySelector("#shop-filters");
  if (filtersToggle && filtersPanel) {
    filtersToggle.addEventListener("click", function () {
      filtersPanel.classList.toggle("open");
    });
  }

  updateShopGrid();
}

/* ---------- 9. Forms: newsletter + contact ---------- */

function initNewsletter() {
  document.querySelectorAll(".newsletter-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = form.querySelector("input[type=email]");
      var msg = form.parentElement.querySelector(".newsletter-msg");
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (msg) {
        msg.textContent = valid
          ? "Welcome to the list — first letter arrives Sunday."
          : "Please enter a valid email address.";
      }
      if (valid) {
        input.value = "";
        showToast("Subscribed to the NOVAÉ letter");
      }
    });
  });
}

/** Validate the contact form; show inline errors, then a success note. */
function initContactForm() {
  var form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var valid = validateForm(form);
    var success = document.querySelector("#contact-success");
    if (valid) {
      if (success) success.classList.add("visible");
      form.reset();
      showToast("Message sent — we reply within 2 working days");
    } else if (success) {
      success.classList.remove("visible");
    }
  });
}

/**
 * Generic form validator.
 * Checks every [required] field, plus email pattern.
 * Adds .invalid to the field wrapper and returns overall validity.
 */
function validateForm(form) {
  var allValid = true;
  form.querySelectorAll("[required]").forEach(function (field) {
    var wrapper = field.closest(".form-field");
    var value = field.value.trim();
    var valid = value !== "";

    if (valid && field.type === "email") {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (valid && field.dataset.min) {
      valid = value.replace(/\D/g, "").length >= Number(field.dataset.min);
    }

    if (wrapper) wrapper.classList.toggle("invalid", !valid);
    if (!valid) allValid = false;
  });
  return allValid;
}

/* ---------- 10. Boot ---------- */

document.addEventListener("DOMContentLoaded", function () {
  updateHeaderCounts();
  initMobileNav();
  initReveal();
  initAccordions();
  initHome();
  initShop();
  initNewsletter();
  initContactForm();
});
