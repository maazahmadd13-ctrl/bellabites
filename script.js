/* =========================================================
   BELLA BITE — Ordering App
   All data + logic lives here. No frameworks, no build step.
   ========================================================= */

/* ---------- 1. MENU DATA ----------
   Every item from the PDF menu. Prices are numbers (single price)
   or a `sizes` object (multiple sizes/variants).
   `img` is an Unsplash search keyword used to fetch a placeholder
   photo — swap these for real restaurant photography before launch.
--------------------------------------------------------- */
const CATEGORIES = [
  { key: "pasta",      label: "Pasta",      icon: "fa-bowl-food" },
  { key: "rolls",      label: "Rolls",      icon: "fa-scroll" },
  { key: "burgers",    label: "Burgers",    icon: "fa-burger" },
  { key: "shawarma",   label: "Shawarma",   icon: "fa-drumstick-bite" },
  { key: "broast",     label: "Broast",     icon: "fa-bucket" },
  { key: "wings",      label: "Wings",      icon: "fa-feather" },
  { key: "steaks",     label: "Steaks",     icon: "fa-utensils" },
  { key: "kids",       label: "Kids Meal",  icon: "fa-child-reaching" },
  { key: "soups",      label: "Soups",      icon: "fa-mug-hot" },
  { key: "pizzas",     label: "Pizzas",     icon: "fa-pizza-slice" },
  { key: "sandwiches", label: "Sandwiches", icon: "fa-bread-slice" },
  { key: "fries",      label: "Fries",      icon: "fa-french-fries" },
  { key: "beverages",  label: "Beverages",  icon: "fa-mug-saucer" },
  { key: "dips",       label: "Dips",       icon: "fa-jar" },
];

const PIZZA_SIZE_ORDER = ["Small 7\"", "Medium 9\"", "Large 13\"", "Family", "Jumbo 21\""];

const MENU = [
  // Pasta
  { id: "pasta-alfredo", name: "Alfredo Pasta", category: "pasta", price: 650, img: "alfredo pasta" },
  { id: "pasta-spicy", name: "Spicy Pasta", category: "pasta", price: 650, img: "spicy pasta" },
  { id: "pasta-cheese", name: "American Cheese Pasta", category: "pasta", price: 650, img: "cheese pasta" },

  // Rolls
  { id: "roll-bihari-simple", name: "Bihari Roll (Simple)", category: "rolls", price: 299, img: "kebab roll" },
  { id: "roll-bihari-deal", name: "Bihari Roll Deal", category: "rolls", price: 899, badge: "Deal", img: "kebab roll platter" },
  { id: "roll-cheese-bihari", name: "Cheese Bihari Roll", category: "rolls", price: 399, img: "cheese roll" },
  { id: "roll-arabic", name: "Arabic Roll", category: "rolls", price: 399, img: "arabic roll wrap" },

  // Burgers
  { id: "burger-zinger", name: "Zinger Burger", category: "burgers", price: 350, badge: "Bestseller", img: "zinger burger" },
  { id: "burger-tower", name: "Tower Burger", category: "burgers", price: 499, img: "tower burger" },
  { id: "burger-swiss-jalapeno", name: "Swiss Jalapeno", category: "burgers", price: 699, img: "jalapeno burger" },
  { id: "burger-lava", name: "Lava Burger", category: "burgers", price: 599, img: "spicy burger" },
  { id: "burger-american", name: "American Burger", category: "burgers", price: 599, img: "american burger" },
  { id: "burger-lahori-bbq", name: "Lahori BBQ Burger", category: "burgers", price: 799, img: "bbq burger" },

  // Shawarma
  { id: "shawarma-chicken", name: "Chicken Shawarma", category: "shawarma", price: 200, badge: "Bestseller", img: "chicken shawarma" },
  { id: "shawarma-zinger", name: "Zinger Shawarma", category: "shawarma", price: 350, img: "shawarma wrap" },
  { id: "shawarma-platter", name: "Platter Shawarma", category: "shawarma", price: 650, img: "shawarma platter" },

  // Broast
  { id: "broast-albaik-quarter", name: "Quarter Broast (Al Baik)", category: "broast", price: 600, desc: "1 pc + bun + dip", img: "fried chicken broast" },
  { id: "broast-albaik-half", name: "Half Broast (Al Baik)", category: "broast", price: 1199, desc: "2 pc + bun + dip", img: "fried chicken bucket" },
  { id: "broast-albaik-full", name: "Full Broast (Al Baik)", category: "broast", price: 2399, desc: "4 pc + bun + dip", badge: "Bestseller", img: "fried chicken family bucket" },
  { id: "broast-regular-quarter", name: "Quarter Broast (Regular)", category: "broast", price: 500, desc: "Standard", img: "broasted chicken" },
  { id: "broast-regular-half", name: "Half Broast (Regular)", category: "broast", price: 800, desc: "Standard", img: "crispy fried chicken" },
  { id: "broast-regular-full", name: "Full Broast (Regular)", category: "broast", price: 1600, desc: "Standard", img: "fried chicken platter" },

  // Wings
  { id: "wings-peri-peri", name: "Peri Peri Wings (8 pc)", category: "wings", price: 399, img: "peri peri wings" },
  { id: "wings-honey", name: "Honey Wings (8 pc)", category: "wings", price: 399, img: "honey chicken wings" },
  { id: "wings-crispy", name: "Crispy Wings (8 pc)", category: "wings", price: 399, img: "crispy chicken wings" },

  // Steaks
  { id: "steak-mexican", name: "Mexican Steak", category: "steaks", price: 1250, img: "mexican steak" },
  { id: "steak-mushroom", name: "Mushroom Steak", category: "steaks", price: 1250, img: "mushroom steak" },
  { id: "steak-tarragon", name: "Tarragon Steak", category: "steaks", price: 1350, img: "grilled steak" },

  // Kids Meal
  { id: "kids-strips", name: "Chicken Strips (6 pc)", category: "kids", price: 500, img: "chicken strips" },
  { id: "kids-nuggets", name: "Chicken Nuggets", category: "kids", price: 300, img: "chicken nuggets" },

  // Soups
  { id: "soup-chicken-corn", name: "Chicken Corn Soup", category: "soups", sizes: { Small: 250, Medium: 450 }, img: "chicken corn soup" },
  { id: "soup-hot-spicy", name: "Hot & Spicy Soup", category: "soups", sizes: { Small: 250, Medium: 450 }, img: "hot and sour soup" },

  // Pizzas — Premium Plus
  { id: "pizza-crown-crust", name: "Crown Crust", category: "pizzas", group: "Premium Plus", badge: "Bestseller",
    sizes: { "Small 7\"": 950, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "stuffed crust pizza" },
  { id: "pizza-karahi", name: "Karahi Pizza", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 650, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "karahi chicken pizza" },
  { id: "pizza-bihari", name: "Bihari Pizza", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 650, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "spicy pizza" },
  { id: "pizza-tikka-malai-boti", name: "Tikka Malai Boti", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 650, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "chicken tikka pizza" },
  { id: "pizza-jamicun", name: "Jamicun", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 650, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "loaded pizza" },
  { id: "pizza-lasagna", name: "Lasagna Pizza", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 650, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "lasagna" },
  { id: "pizza-euro", name: "Euro Pizza", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 650, "Medium 9\"": 999, "Large 13\"": 1650, "Family": 2199, "Jumbo 21\"": 3600 }, img: "gourmet pizza" },
  { id: "pizza-kabab-crust", name: "Kabab Crust", category: "pizzas", group: "Premium Plus",
    sizes: { "Small 7\"": 900, "Medium 9\"": 1500, "Large 13\"": 2300, "Family": 3000 }, img: "kabab pizza" },

  // Pizzas — Regular
  { id: "pizza-bella-special", name: "Bella Bite Special", category: "pizzas", group: "Regular",
    sizes: { "Small 7\"": 550, "Medium 9\"": 999, "Large 13\"": 1599, "Family": 2199, "Jumbo 21\"": 3600 }, img: "supreme pizza" },
  { id: "pizza-chicken-tikka", name: "Chicken Tikka", category: "pizzas", group: "Regular",
    sizes: { "Small 7\"": 550, "Medium 9\"": 999, "Large 13\"": 1599, "Family": 2199, "Jumbo 21\"": 3600 }, img: "chicken tikka pizza" },
  { id: "pizza-fajita", name: "Fajita", category: "pizzas", group: "Regular",
    sizes: { "Small 7\"": 550, "Medium 9\"": 999, "Large 13\"": 1599, "Family": 2199, "Jumbo 21\"": 3600 }, img: "fajita pizza" },

  // Pizzas — Special
  { id: "pizza-chicken-supreme", name: "Chicken Supreme", category: "pizzas", group: "Special",
    sizes: { "Small 7\"": 550, "Medium 9\"": 999, "Large 13\"": 1599, "Family": 2199, "Jumbo 21\"": 3600 }, img: "chicken supreme pizza" },
  { id: "pizza-pepperoni", name: "Pepperoni Cheese Lover", category: "pizzas", group: "Special", badge: "Bestseller",
    sizes: { "Small 7\"": 550, "Medium 9\"": 999, "Large 13\"": 1599, "Family": 2199, "Jumbo 21\"": 3600 }, img: "pepperoni pizza" },
  { id: "pizza-tandori", name: "Tandori Pizza", category: "pizzas", group: "Special",
    sizes: { "Small 7\"": 550, "Medium 9\"": 999, "Large 13\"": 1599, "Family": 2199, "Jumbo 21\"": 3600 }, img: "tandoori pizza" },

  // Sandwiches
  { id: "sandwich-bella-special", name: "Bella Bite Special Sandwich", category: "sandwiches", price: 599, img: "club sandwich" },
  { id: "sandwich-grill", name: "Grill Sandwich", category: "sandwiches", price: 499, img: "grilled sandwich" },
  { id: "sandwich-crispy", name: "Crispy Sandwich", category: "sandwiches", price: 499, img: "crispy chicken sandwich" },

  // Fries
  { id: "fries-plain", name: "Plain Fries", category: "fries", price: 150, img: "french fries" },
  { id: "fries-masala", name: "Masala Fries", category: "fries", price: 200, img: "spicy fries" },
  { id: "fries-loaded", name: "Loaded Fries", category: "fries", price: 399, badge: "Bestseller", img: "loaded fries" },
  { id: "fries-pizza", name: "Pizza Fries", category: "fries", price: 499, img: "cheese fries" },
  { id: "fries-cheesy", name: "Cheesy Fries", category: "fries", price: 499, img: "cheesy fries" },

  // Beverages
  { id: "bev-mint-margarita", name: "Mint Margarita", category: "beverages", sizes: { Small: 200, Large: 250 }, img: "mint mojito drink" },
  { id: "bev-fresh-lime", name: "Fresh Lime Blue", category: "beverages", sizes: { Small: 200, Large: 250 }, img: "blue lemonade" },
  { id: "bev-berry-oreo", name: "Berry Oreo Shake", category: "beverages", sizes: { Small: 200, Large: 250 }, img: "oreo milkshake" },
  { id: "bev-strawberry", name: "Strawberry Shake", category: "beverages", sizes: { Small: 399, Large: 399 }, img: "strawberry milkshake" },

  // Dips
  { id: "dip-bella-special", name: "Bella Bite Special Dip", category: "dips", price: 150, img: "dipping sauce" },
  { id: "dip-black-pepper", name: "Black Pepper Sauce", category: "dips", price: 100, img: "pepper sauce" },
  { id: "dip-bbq", name: "BBQ Sauce", category: "dips", price: 100, img: "bbq sauce" },
  { id: "dip-garlic", name: "Garlic Sauce", category: "dips", price: 100, img: "garlic sauce" },
  { id: "dip-thousand-island", name: "Thousand Island Sauce", category: "dips", price: 100, img: "thousand island sauce" },
];

/* ---------- 2. CONFIG ---------- */
// Restaurant's WhatsApp number in international format (no +, no spaces)
// for the wa.me deep link. Source number: 03360058194 (Pakistan, +92).
const WHATSAPP_NUMBER = "923360058194";
// Bumped from v1 -> v2 so any corrupted cart data saved by earlier versions
// of this site (before a bugfix) is discarded rather than crashing the app.
const CART_STORAGE_KEY = "bellabite_cart_v2";

/* ---------- 3. STATE ---------- */
let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only well-formed lines. A single corrupted entry (e.g. from a
    // past bug) must never be able to break rendering for the whole cart.
    return parsed.filter(
      (l) =>
        l &&
        typeof l.key === "string" &&
        typeof l.itemId === "string" &&
        typeof l.name === "string" &&
        typeof l.unitPrice === "number" &&
        !Number.isNaN(l.unitPrice) &&
        typeof l.qty === "number" &&
        l.qty > 0
    );
  } catch (e) {
    console.warn("Could not read cart from storage", e);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {
    console.warn("Could not save cart", e);
  }
}

/* ---------- 4. HELPERS ---------- */
function money(n) {
  return n.toLocaleString("en-US");
}

// Escapes a string for safe use inside an HTML attribute. Without this,
// size labels containing a literal quote character (e.g. Large 13") break
// the attribute they're placed in, corrupting the DOM that follows.
function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function findMenuItem(id) {
  return MENU.find((m) => m.id === id);
}

function cartLineKey(itemId, size) {
  return size ? `${itemId}::${size}` : itemId;
}

/* ---------- 5. LOCAL DISH PHOTOS ----------
   Photos are loaded from a local /images folder next to this file, named
   after each item's id (see IMAGE_MANIFEST.csv for the full list). If a
   photo is missing, the card falls back to a soft placeholder instead of
   a broken image. This avoids relying on any third-party image service.
--------------------------------------------------------- */
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

function localPhotoSrc(itemId, extIndex = 0) {
  return `images/${itemId}.${IMAGE_EXTENSIONS[extIndex]}`;
}

// Called via onerror on each <img>. Tries the next likely file extension;
// if none work, reveals the "photo coming soon" placeholder instead.
function handleImgError(imgEl) {
  const nextIndex = parseInt(imgEl.dataset.extIndex, 10) + 1;
  if (nextIndex < IMAGE_EXTENSIONS.length) {
    imgEl.dataset.extIndex = String(nextIndex);
    imgEl.src = localPhotoSrc(imgEl.dataset.itemId, nextIndex);
  } else {
    const wrap = imgEl.closest(".card-img");
    if (wrap) wrap.classList.add("photo-missing");
  }
}

/* ---------- 6. RENDER: MENU ---------- */
const menuSectionsEl = document.getElementById("menuSections");
const categoryNavEl = document.getElementById("categoryNav");
const searchInput = document.getElementById("searchInput");

function buildCategoryNav() {
  categoryNavEl.innerHTML = CATEGORIES.map(
    (c) => `
    <button class="cat-pill" data-cat="${c.key}">
      <i class="fa-solid ${c.icon}"></i><span>${c.label}</span>
    </button>`
  ).join("");

  categoryNavEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-pill");
    if (!btn) return;
    const target = document.getElementById(`cat-${btn.dataset.cat}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function renderMenu(filterText = "") {
  const q = filterText.trim().toLowerCase();
  const html = CATEGORIES.map((cat) => {
    let items = MENU.filter((m) => m.category === cat.key);
    if (q) items = items.filter((m) => m.name.toLowerCase().includes(q));
    if (items.length === 0) return "";

    // group items (used for pizzas: Premium Plus / Regular / Special)
    const groups = {};
    items.forEach((it) => {
      const g = it.group || "__none__";
      groups[g] = groups[g] || [];
      groups[g].push(it);
    });

    const groupsHtml = Object.keys(groups)
      .map((g) => {
        const cardsHtml = groups[g].map(renderCard).join("");
        const heading = g !== "__none__" ? `<h3 class="group-heading">${g} Pizzas</h3>` : "";
        return `${heading}<div class="card-grid">${cardsHtml}</div>`;
      })
      .join("");

    return `
      <section class="menu-section" id="cat-${cat.key}">
        <div class="section-head">
          <i class="fa-solid ${cat.icon}"></i>
          <h2>${cat.label}</h2>
        </div>
        ${groupsHtml}
      </section>`;
  }).join("");

  menuSectionsEl.innerHTML = html || `<p class="no-results">No dishes match “${filterText}”. Try another search.</p>`;
  attachCardEvents();
}

function renderCard(item) {
  const badge = item.badge ? `<span class="badge">${item.badge}</span>` : "";
  const desc = item.desc ? `<p class="card-desc">${item.desc}</p>` : "";

  let priceBlock = "";
  if (item.sizes) {
    const sizeKeys = Object.keys(item.sizes);
    priceBlock = `
      <div class="size-row" data-item="${item.id}">
        ${sizeKeys
          .map(
            (s, i) => `<button class="size-btn ${i === 0 ? "active" : ""}" data-size="${escapeAttr(s)}">
              ${s} <span>${money(item.sizes[s])}</span>
            </button>`
          )
          .join("")}
      </div>`;
  } else {
    priceBlock = `<div class="price-tag">${money(item.price)}</div>`;
  }

  return `
    <article class="food-card" data-item="${item.id}">
      <div class="card-img cat-${item.category}">
        <img src="${localPhotoSrc(item.id)}" alt="${escapeAttr(item.name)}" loading="lazy" class="card-photo"
             data-item-id="${item.id}" data-ext-index="0" onerror="handleImgError(this)" />
        <div class="img-fallback"><i class="fa-solid fa-utensils"></i><span>Photo coming soon</span></div>
        ${badge}
      </div>
      <div class="card-body">
        <h4>${item.name}</h4>
        ${desc}
        ${priceBlock}
        <div class="card-footer">
          <div class="qty-stepper" data-item="${item.id}">
            <button class="qty-btn" data-action="dec">−</button>
            <span class="qty-val">1</span>
            <button class="qty-btn" data-action="inc">+</button>
          </div>
          <button class="add-btn" data-item="${item.id}">
            <i class="fa-solid fa-cart-plus"></i> Add
          </button>
        </div>
      </div>
    </article>`;
}

function attachCardEvents() {
  // size selector
  document.querySelectorAll(".size-row").forEach((row) => {
    row.addEventListener("click", (e) => {
      const btn = e.target.closest(".size-btn");
      if (!btn) return;
      row.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // quantity stepper
  document.querySelectorAll(".qty-stepper").forEach((stepper) => {
    stepper.addEventListener("click", (e) => {
      const btn = e.target.closest(".qty-btn");
      if (!btn) return;
      const valEl = stepper.querySelector(".qty-val");
      let val = parseInt(valEl.textContent, 10);
      if (btn.dataset.action === "inc") val++;
      if (btn.dataset.action === "dec") val = Math.max(1, val - 1);
      valEl.textContent = val;
    });
  });

  // add to cart
  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const itemId = btn.dataset.item;
      const item = findMenuItem(itemId);
      const card = btn.closest(".food-card");
      const qty = parseInt(card.querySelector(".qty-val").textContent, 10);
      let size = null;
      let unitPrice = item.price;

      if (item.sizes) {
        const activeSizeBtn = card.querySelector(".size-btn.active");
        size = activeSizeBtn.dataset.size;
        unitPrice = item.sizes[size];
      }

      addToCart(item, size, unitPrice, qty);
      card.querySelector(".qty-val").textContent = "1";
      pulseCartIcon();
    });
  });
}

/* ---------- 6. CART LOGIC ---------- */
function addToCart(item, size, unitPrice, qty) {
  if (typeof unitPrice !== "number" || Number.isNaN(unitPrice)) {
    console.error("Refusing to add item with invalid price", item, size, unitPrice);
    return;
  }
  const key = cartLineKey(item.id, size);
  const existing = cart.find((l) => l.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key,
      itemId: item.id,
      name: item.name,
      size,
      unitPrice,
      qty,
    });
  }
  saveCart();
  renderCart();
}

function updateLineQty(key, delta) {
  const line = cart.find((l) => l.key === key);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) {
    cart = cart.filter((l) => l.key !== key);
  }
  saveCart();
  renderCart();
}

function removeLine(key) {
  cart = cart.filter((l) => l.key !== key);
  saveCart();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
}

function cartCount() {
  return cart.reduce((sum, l) => sum + l.qty, 0);
}

/* ---------- 7. RENDER: CART ---------- */
const cartItemsEl = document.getElementById("cartItems");
const cartBadgeEl = document.getElementById("cartBadge");
const cartTotalEl = document.getElementById("cartTotal");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const checkoutBtn = document.getElementById("checkoutBtn");
const mobileCartBar = document.getElementById("mobileCartBar");
mobileCartBar.addEventListener("click", openCart);

const searchToggle = document.getElementById("searchToggle");
const searchBox = document.querySelector(".search-box");
searchToggle.addEventListener("click", () => {
  searchBox.classList.toggle("expanded");
  if (searchBox.classList.contains("expanded")) searchInput.focus();
});

function renderCart() {
  cartBadgeEl.textContent = cartCount();
  cartBadgeEl.style.display = cartCount() > 0 ? "flex" : "none";
  cartTotalEl.textContent = money(cartTotal());
  checkoutBtn.disabled = cart.length === 0;

  // mobile floating cart bar
  const count = cartCount();
  mobileCartBar.classList.toggle("visible", count > 0);
  document.getElementById("mcbCount").textContent = `${count} item${count === 1 ? "" : "s"}`;
  document.getElementById("mcbAmount").textContent = money(cartTotal());

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-receipt"></i>
        <p>Your ticket is empty</p>
        <span>Add something delicious from the menu</span>
      </div>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (l) => `
      <div class="cart-line" data-key="${escapeAttr(l.key)}">
        <div class="cart-line-main">
          <p class="cart-line-name">${l.name}${l.size ? ` <span class="cart-line-size">(${l.size})</span>` : ""}</p>
          <p class="cart-line-price">${money(l.unitPrice)} each</p>
        </div>
        <div class="cart-line-controls">
          <div class="qty-stepper small">
            <button class="qty-btn" data-action="dec" data-key="${escapeAttr(l.key)}">−</button>
            <span class="qty-val">${l.qty}</span>
            <button class="qty-btn" data-action="inc" data-key="${escapeAttr(l.key)}">+</button>
          </div>
          <p class="cart-line-subtotal">${money(l.unitPrice * l.qty)}</p>
          <button class="remove-btn" data-key="${escapeAttr(l.key)}" aria-label="Remove item">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>`
    )
    .join("");

  // attach line events
  cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateLineQty(btn.dataset.key, btn.dataset.action === "inc" ? 1 : -1);
    });
  });
  cartItemsEl.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeLine(btn.dataset.key));
  });
}

function pulseCartIcon() {
  const icon = document.getElementById("cartToggle");
  icon.classList.remove("pulse");
  void icon.offsetWidth; // restart animation
  icon.classList.add("pulse");
}

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("visible");
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("visible");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", () => {
  closeCart();
  closeCheckout();
});

/* ---------- 8. CHECKOUT MODAL ---------- */
const checkoutModal = document.getElementById("checkoutModal");
const orderTypeInputs = document.querySelectorAll('input[name="orderType"]');
const deliveryFields = document.getElementById("deliveryFields");
const dineInFields = document.getElementById("dineInFields");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutSummary = document.getElementById("checkoutSummary");
const formError = document.getElementById("formError");

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  closeCart();
  openCheckout();
});

function openCheckout() {
  renderCheckoutSummary();
  toggleOrderTypeFields();
  checkoutModal.classList.add("open");
  cartOverlay.classList.add("visible");
}
function closeCheckout() {
  checkoutModal.classList.remove("open");
  cartOverlay.classList.remove("visible");
}
document.getElementById("closeCheckout").addEventListener("click", closeCheckout);

orderTypeInputs.forEach((r) => r.addEventListener("change", toggleOrderTypeFields));

function toggleOrderTypeFields() {
  const type = document.querySelector('input[name="orderType"]:checked').value;
  deliveryFields.style.display = type === "delivery" ? "block" : "none";
  dineInFields.style.display = type === "dinein" ? "block" : "none";
  // toggle required attrs
  document.getElementById("address").required = type === "delivery";
}

function renderCheckoutSummary() {
  checkoutSummary.innerHTML =
    cart
      .map(
        (l) => `
      <div class="summary-line">
        <span>${l.qty}x ${l.name}${l.size ? ` (${l.size})` : ""}</span>
        <span>${money(l.unitPrice * l.qty)}</span>
      </div>`
      )
      .join("") +
    `<div class="summary-total"><span>Total</span><span>${money(cartTotal())}</span></div>`;
}

/* ---------- 9. FORM SUBMIT → WHATSAPP ---------- */
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";

  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!name || !phone) {
    formError.textContent = "Please fill in your name and phone number.";
    return;
  }

  let address = "";
  let people = "";

  if (orderType === "delivery") {
    address = document.getElementById("address").value.trim();
    if (!address) {
      formError.textContent = "Please enter your delivery address.";
      return;
    }
  } else {
    people = document.getElementById("numPeople").value.trim();
  }

  const message = buildWhatsAppMessage({ orderType, name, phone, address, people, notes });
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
  showSuccess();

  // reset
  cart = [];
  saveCart();
  renderCart();
  checkoutForm.reset();
});

function buildWhatsAppMessage({ orderType, name, phone, address, people, notes }) {
  const lines = [];
  lines.push("🍔 BELLA BITE – NEW ORDER 🍔");
  lines.push("━━━━━━━━━━━━━━━━━━━");
  lines.push("📋 ORDER DETAILS:");
  lines.push("━━━━━━━━━━━━━━━━━━━");
  cart.forEach((l) => {
    const sizeStr = l.size ? ` (${l.size})` : "";
    lines.push(`• ${l.qty}x ${l.name}${sizeStr} – ${money(l.unitPrice)} each = ${money(l.unitPrice * l.qty)}`);
  });
  lines.push("━━━━━━━━━━━━━━━━━━━");
  lines.push(`💰 TOTAL: ${money(cartTotal())}`);
  lines.push("━━━━━━━━━━━━━━━━━━━");
  lines.push("");
  lines.push("👤 CUSTOMER:");
  lines.push(`Name: ${name}`);
  lines.push(`Phone: ${phone}`);
  lines.push("");
  lines.push(`📦 ORDER TYPE: ${orderType === "delivery" ? "Delivery" : "Dine-In"}`);
  lines.push("");

  if (orderType === "delivery") {
    lines.push("📍 DELIVERY ADDRESS:");
    lines.push(address);
    lines.push("");
  } else if (people) {
    lines.push(`👥 NUMBER OF PEOPLE: ${people}`);
    lines.push("");
  }

  if (notes) {
    lines.push("📝 SPECIAL NOTES:");
    lines.push(notes);
    lines.push("");
  }

  lines.push(`🕐 Order Placed: ${new Date().toLocaleString()}`);
  return lines.join("\n");
}

/* ---------- 10. SUCCESS MODAL ---------- */
const successModal = document.getElementById("successModal");
function showSuccess() {
  closeCheckout();
  successModal.classList.add("open");
  cartOverlay.classList.add("visible");
}
document.getElementById("closeSuccess").addEventListener("click", () => {
  successModal.classList.remove("open");
  cartOverlay.classList.remove("visible");
});

/* ---------- 11. SEARCH ---------- */
let searchDebounce;
searchInput.addEventListener("input", () => {
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => renderMenu(searchInput.value), 200);
});

/* ---------- 12. HEADER SCROLL SHADOW ---------- */
window.addEventListener("scroll", () => {
  document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 12);
});

/* ---------- 13. FOOTER YEAR + INIT ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

buildCategoryNav();
renderMenu();
try {
  renderCart();
} catch (e) {
  console.error("Cart failed to render, resetting it", e);
  cart = [];
  saveCart();
  renderCart();
}

// Hero CTA
document.getElementById("heroCta").addEventListener("click", () => {
  document.getElementById("menuStart").scrollIntoView({ behavior: "smooth" });
});
