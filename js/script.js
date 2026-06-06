/* =========================================================
   Osito Mimoso — Script
   Cart, search, filter, contact validation, newsletter
   ========================================================= */

// ---------- Data ----------
const CATEGORIES = [
  "Osos Clásicos",
  "Osos Gigantes",
  "Osos Románticos",
  "Osos para Cumpleaños",
  "Ediciones Especiales",
];

const PRODUCTS = [
  { id: 1,  name: "Osito Clásico Crema",     price: 29.99, category: "Osos Clásicos",         description: "El compañero atemporal con un suave lazo. Tacto extra suave.", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f99?auto=format&fit=crop&w=600&q=80", featured: true,  bestseller: true },
  { id: 2,  name: "Gigante Abrazador",       price: 89.99, category: "Osos Gigantes",         description: "Un osito gigante de 1.2m para los mejores abrazos.",            image: "https://images.unsplash.com/photo-1530841344095-502b13f7b9f0?auto=format&fit=crop&w=600&q=80", featured: true },
  { id: 3,  name: "Romántico Corazón",       price: 34.99, category: "Osos Románticos",       description: "Sostiene un cojín de corazón. Perfecto para San Valentín.",     image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=600&q=80", featured: true,  bestseller: true },
  { id: 4,  name: "Fiestero de Cumpleaños",  price: 27.99, category: "Osos para Cumpleaños",  description: "Con gorrito y globo. Listo para celebrar.",                     image: "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=600&q=80" },
  { id: 5,  name: "Edición Lazo Dorado",     price: 59.99, category: "Ediciones Especiales",  description: "Edición especial con lazo de satén dorado y pelaje premium.",   image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=600&q=80", featured: true },
  { id: 6,  name: "Mini Miel",               price: 19.99, category: "Osos Clásicos",         description: "Pequeño osito color miel con lazo rojo. Ideal para regalo.",    image: "https://images.unsplash.com/photo-1564585222527-c2777a5bc6cb?auto=format&fit=crop&w=600&q=80" },
  { id: 7,  name: "Rosita Suave",            price: 24.99, category: "Osos Románticos",       description: "Osito rosa pastel, suavísimo al tacto.",                        image: "https://images.unsplash.com/photo-1556012018-50c5c0da73bf?auto=format&fit=crop&w=600&q=80", bestseller: true },
  { id: 8,  name: "Bebé Estrella",           price: 22.99, category: "Osos para Cumpleaños",  description: "Osito azul cielo con su estrellita. Perfecto para recién nacidos.", image: "https://images.unsplash.com/photo-1591105575633-922c8897af9e?auto=format&fit=crop&w=600&q=80" },
  { id: 9,  name: "Vintage Bufanda",         price: 39.99, category: "Osos Clásicos",         description: "Estilo retro con bufanda tejida a mano.",                       image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=600&q=80" },
  { id: 10, name: "Pareja Abrazada",         price: 49.99, category: "Osos Románticos",       description: "Dos ositos enamorados que se abrazan. Set de pareja.",          image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=600&q=80", featured: true },
  { id: 11, name: "Polar del Norte",         price: 32.99, category: "Ediciones Especiales",  description: "Osito polar blanco con bufanda azul.",                          image: "https://images.unsplash.com/photo-1535890696255-dd5bcd79e6df?auto=format&fit=crop&w=600&q=80" },
  { id: 12, name: "Choco Elegante",          price: 28.99, category: "Osos Clásicos",         description: "Chocolate intenso con moño bordó. Sofisticado y suave.",        image: "https://images.unsplash.com/photo-1567696911980-2eed69a46042?auto=format&fit=crop&w=600&q=80", bestseller: true },
  { id: 13, name: "Real Coronado",           price: 79.99, category: "Ediciones Especiales",  description: "Edición coleccionable con corona y lazo de satén.",             image: "https://images.unsplash.com/photo-1599623560574-39d485900c95?auto=format&fit=crop&w=600&q=80", bestseller: true },
];

const TESTIMONIALS = [
  { name: "Lucía M.", text: "El osito llegó perfectamente envuelto y es aún más bonito en persona. ¡Mi hija no lo suelta!", rating: 5 },
  { name: "Andrés R.", text: "Compré la edición de pareja para mi aniversario. Calidad increíble y entrega rapidísima.", rating: 5 },
  { name: "Camila V.", text: "Es mi tercer pedido. Los detalles, el empaque… todo transmite mucho cariño.", rating: 5 },
];

// ---------- State ----------
let cart = [];
let activeCategory = "Todos";
let searchQuery = "";

// ---------- DOM helpers ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---------- Persistence ----------
function loadCart() {
  try { cart = JSON.parse(localStorage.getItem("osito-cart") || "[]"); }
  catch { cart = []; }
}
function saveCart() { localStorage.setItem("osito-cart", JSON.stringify(cart)); }

// ---------- Rendering ----------
function productCard(p) {
  return `
    <article class="product">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="product-badge">${p.category}</span>
      </div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <p class="product-desc">${p.description}</p>
        <div class="product-foot">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" data-add="${p.id}">🛍 Añadir</button>
        </div>
      </div>
    </article>
  `;
}

function renderGrid(targetId, list) {
  const el = $("#" + targetId);
  if (!el) return;
  el.innerHTML = list.map(productCard).join("");
}

function renderFeatured() {
  renderGrid("featuredGrid", PRODUCTS.filter(p => p.featured).slice(0, 4));
}
function renderBestsellers() {
  renderGrid("bestsellersGrid", PRODUCTS.filter(p => p.bestseller).slice(0, 4));
}

function renderCatalog() {
  const list = PRODUCTS.filter(p => {
    const matchCat = activeCategory === "Todos" || p.category === activeCategory;
    const matchQ = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQ;
  });
  renderGrid("catalogGrid", list);
  $("#resultCount").textContent = `${list.length} producto${list.length === 1 ? "" : "s"}`;
  $("#emptyState").hidden = list.length !== 0;
}

function renderFilters() {
  const all = ["Todos", ...CATEGORIES];
  $("#filters").innerHTML = all.map(c =>
    `<button class="filter-btn ${c === activeCategory ? "active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
}

function renderTestimonials() {
  $("#testimonials").innerHTML = TESTIMONIALS.map(t => `
    <figure class="testimonial">
      <div class="stars">${"★".repeat(t.rating)}</div>
      <blockquote>"${t.text}"</blockquote>
      <cite>— ${t.name}</cite>
    </figure>
  `).join("");
}

// ---------- Cart ----------
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.quantity++;
  else cart.push({ ...p, quantity: 1 });
  saveCart();
  updateCart();
  toast(`${p.name} añadido al carrito`);
}

function setQty(id, q) {
  if (q <= 0) { cart = cart.filter(i => i.id !== id); }
  else { const item = cart.find(i => i.id === id); if (item) item.quantity = q; }
  saveCart(); updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCart();
}

function updateCart() {
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = "$" + total.toFixed(2);
  $("#cartFoot").hidden = cart.length === 0;

  const body = $("#cartBody");
  if (cart.length === 0) {
    body.innerHTML = `<div class="cart-empty">🧸<br/><br/>Tu carrito está vacío.<br/>¡Añade un abrazo!</div>`;
    return;
  }
  body.innerHTML = cart.map(i => `
    <div class="cart-item">
      <img src="${i.image}" alt="${i.name}" />
      <div class="cart-item-info">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
          <span class="cart-item-name">${i.name}</span>
          <button class="remove-btn" data-remove="${i.id}" aria-label="Eliminar">🗑</button>
        </div>
        <span class="cart-item-price">$${i.price.toFixed(2)}</span>
        <div class="cart-item-bottom">
          <div class="qty">
            <button data-dec="${i.id}">−</button>
            <span>${i.quantity}</span>
            <button data-inc="${i.id}">+</button>
          </div>
          <strong>$${(i.price * i.quantity).toFixed(2)}</strong>
        </div>
      </div>
    </div>
  `).join("");
}

function openCart() { $("#cartDrawer").classList.add("open"); $("#overlay").classList.add("open"); }
function closeCart() { $("#cartDrawer").classList.remove("open"); $("#overlay").classList.remove("open"); }

// ---------- Toast ----------
let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

// ---------- Contact validation ----------
function validateContact() {
  const fields = {
    name:    { el: $("#cName"),    err: $("#errName"),    rule: v => v.trim() && v.length <= 100,            msg: "Nombre requerido (máx 100 caracteres)" },
    email:   { el: $("#cEmail"),   err: $("#errEmail"),   rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) && v.length <= 255, msg: "Email no válido" },
    subject: { el: $("#cSubject"), err: $("#errSubject"), rule: v => v.trim() && v.length <= 150,            msg: "Asunto requerido (máx 150)" },
    message: { el: $("#cMessage"), err: $("#errMessage"), rule: v => v.trim() && v.length <= 1000,           msg: "Mensaje requerido (máx 1000)" },
  };
  let valid = true;
  for (const k in fields) {
    const { el, err, rule, msg } = fields[k];
    if (!rule(el.value)) { err.textContent = msg; valid = false; }
    else { err.textContent = ""; }
  }
  return valid;
}

// ---------- Init ----------
function init() {
  loadCart();
  renderFeatured();
  renderBestsellers();
  renderFilters();
  renderCatalog();
  renderTestimonials();
  updateCart();
  $("#year").textContent = new Date().getFullYear();

  // Event delegation for all add/cart buttons
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-remove],[data-cat]");
    if (!t) return;
    if (t.dataset.add)    addToCart(+t.dataset.add);
    if (t.dataset.inc)    { const id = +t.dataset.inc;    const it = cart.find(i => i.id === id); if (it) setQty(id, it.quantity + 1); }
    if (t.dataset.dec)    { const id = +t.dataset.dec;    const it = cart.find(i => i.id === id); if (it) setQty(id, it.quantity - 1); }
    if (t.dataset.remove) removeFromCart(+t.dataset.remove);
    if (t.dataset.cat)    { activeCategory = t.dataset.cat; renderFilters(); renderCatalog(); }
  });

  // Cart drawer
  $("#cartBtn").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#checkoutBtn").addEventListener("click", () => {
    toast("¡Gracias por tu compra! Te enviaremos los detalles por email.");
    cart = []; saveCart(); updateCart(); closeCart();
  });

  // Search
  $("#searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  // Newsletter
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("¡Suscripción confirmada! Pronto recibirás noticias mimosas.");
  });

  // Contact form
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateContact()) return;
    $("#contactSuccess").hidden = false;
    e.target.reset();
    toast("Mensaje enviado. ¡Pronto te respondemos!");
    setTimeout(() => { $("#contactSuccess").hidden = true; }, 5000);
  });

  // Mobile nav
  $("#navToggle").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));
}

document.addEventListener("DOMContentLoaded", init);
