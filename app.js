(() => {
  "use strict";

  const productImage = "https://phoolranisaree.com/_next/image?url=https%3A%2F%2Fpub-a45f766a44434aa787c6cf700445c08d.r2.dev%2Fproducts%2F1795768346532-cdu9b9yw.jpg&w=640&q=75";
  const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
  const categoryImage = {
    dress: "https://pub-a45f766a44434aa787c6cf700445c08d.r2.dev/categories/1791632270922-njxq6tpg.jpeg",
    designer: "https://pub-a45f766a44434aa787c6cf700445c08d.r2.dev/categories/1791632161303-v8rvp2vk.jpeg",
    kathpadar: "https://pub-a45f766a44434aa787c6cf700445c08d.r2.dev/categories/1790776676987-rkzkoi04.png",
    cotton: "https://pub-a45f766a44434aa787c6cf700445c08d.r2.dev/categories/1791631921916-u8i1pi5l.jpeg",
    printed: "https://pub-a45f766a44434aa787c6cf700445c08d.r2.dev/categories/1791533393395-idhbcuhc.png"
  };
  const products = [
    { id: "pt555", name: "Lotus Printed Saree PT555", category: "Printed Saree", price: 999, compare: 2100, badge: "Live special", image: productImage, note: "A lively floral print with a graceful everyday drape." },
    { id: "ct606", name: "Premium Cotton Saree CT606", category: "Cotton Saree", price: 1799, compare: 3209, badge: "Bestseller", image: categoryImage.cotton, note: "Soft cotton comfort, thoughtfully finished for all-day wear." },
    { id: "kt604", name: "Flower Kathpadar Saree KT604", category: "Kathpadar Saree", price: 999, compare: 2100, badge: "New arrival", image: categoryImage.kathpadar, note: "A festive border and rich floral detailing for special moments." },
    { id: "kt603", name: "Softy Kathpadar Saree KT603", category: "Kathpadar Saree", price: 999, compare: 2100, badge: "Trending", image: categoryImage.designer, note: "A soft, easy-to-style drape with a traditional finish." },
    { id: "kt601", name: "Premium Softy Saree KT601", category: "Designer Saree", price: 999, compare: 2100, badge: "Limited offer", image: categoryImage.designer, note: "An elegant celebration-ready silhouette with a modern touch." },
    { id: "dr537", name: "Diamond Sequence Partywear DR537", category: "Designer Saree", price: 999, compare: 2100, badge: "New arrival", image: categoryImage.designer, note: "A sparkling partywear look designed for evening gatherings." },
    { id: "ct430", name: "Bandhani Cotton Saree CT430", category: "Cotton Saree", price: 1499, compare: 2400, badge: "Bestseller", image: categoryImage.cotton, note: "A timeless Bandhani-inspired print in breathable cotton." },
    { id: "pt432", name: "Printed Saree PT432", category: "Printed Saree", price: 1299, compare: 1999, badge: "New arrival", image: categoryImage.printed, note: "A versatile printed drape for effortless everyday elegance." },
    { id: "pt562", name: "Emboss Printed Saree PT562", category: "Printed Saree", price: 750, compare: 1450, badge: "Sale", image: categoryImage.printed, note: "Textural detail and a rich palette at a lovely value." },
    { id: "silk01", name: "Royal Celebration Silk Saree", category: "Designer Saree", price: 6499, compare: 8200, badge: "Premium", image: categoryImage.designer, note: "A statement silk-inspired look for celebrations and gifting." },
    { id: "dress01", name: "Festive Draped Ensemble", category: "Dress", price: 2899, compare: 3900, badge: "New arrival", image: categoryImage.dress, note: "A contemporary festive edit with traditional roots." },
    { id: "cotton02", name: "Everyday Handloom Cotton", category: "Cotton Saree", price: 1899, compare: 2500, badge: "Bestseller", image: categoryImage.cotton, note: "An easy-to-wear handloom-inspired classic for every day." }
  ];

  const categories = [
    { name: "Designer Sarees", category: "Designer Saree", image: categoryImage.designer },
    { name: "Kathpadar Weaves", category: "Kathpadar Saree", image: categoryImage.kathpadar },
    { name: "Cotton Comfort", category: "Cotton Saree", image: categoryImage.cotton },
    { name: "Printed Stories", category: "Printed Saree", image: categoryImage.printed },
    { name: "Festive Edit", category: "Dress", image: categoryImage.dress }
  ];

  const state = {
    cart: readStore("phoolrani-cart", []).filter(item => item && products.some(product => product.id === item.id) && Number.isInteger(item.qty) && item.qty > 0),
    wishlist: readStore("phoolrani-wishlist", []).filter(id => products.some(product => product.id === id)),
    query: "",
    category: "",
    badge: "",
    priceBand: "",
    sort: "featured",
    accountMode: "login",
    mobileMenu: false,
    searchOpen: false,
    assistantOpen: false,
    assistantMessages: [{ sender: "assistant", text: "Namaste! I can help you find a saree by style, occasion or budget. What are you shopping for?" }]
  };
  let lastCatalogHash = null;
  const root = document.getElementById("app");
  const toast = document.getElementById("toast");
  let toastTimer;

  function readStore(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return Array.isArray(value) ? value : fallback;
    } catch (error) {
      console.warn(`Could not read ${key} from local storage.`, error);
      return fallback;
    }
  }
  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      showToast("Your browser could not save this change. Check storage settings and try again.");
      console.error(`Could not save ${key} to local storage.`, error);
    }
  }
  function safe(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }
  function rupees(value) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
  function route() {
    return (location.hash.replace(/^#\/?/, "").split("?")[0] || "home").toLowerCase();
  }
  function productById(id) {
    return products.find(item => item.id === id);
  }
  function cartCount() {
    return state.cart.reduce((total, item) => total + item.qty, 0);
  }
  function header() {
    const active = route();
    const links = [["home","Home"],["products","Products"],["categories","Category"],["blog","Journal"],["gallery","Gallery"],["about","About"],["contact","Contact"]];
    return `<div class="announcement"><span>साड्यांची महाराणी...फुलराणी</span><span aria-hidden="true">✦</span><strong>Free shipping all over India</strong></div>
      <header class="site-header"><div class="wrap header-row">
        <button class="mobile-toggle" data-action="menu" aria-label="Toggle navigation" aria-expanded="${state.mobileMenu}">☰</button>
        <a class="brand" href="#/home" aria-label="Phoolrani Saree home"><span class="brand-mark">❀</span><span class="brand-copy"><strong>Phoolrani Saree</strong><small>Tradition, beautifully draped</small></span></a>
        <nav class="nav ${state.mobileMenu ? "open" : ""}" aria-label="Main navigation">${links.map(([path,label]) => path === "categories" ? `<div class="nav-dropdown"><a class="${active === path || active === "products" ? "active" : ""}" href="#/categories" aria-haspopup="true">Category <span aria-hidden="true">⌄</span></a><div class="mega-menu" aria-label="Browse categories">${categories.map(item => `<a href="#/products?category=${encodeURIComponent(item.category)}">${item.name}<span>→</span></a>`).join("")}<a class="mega-all" href="#/products">View all sarees <span>→</span></a></div></div>` : `<a class="${active === path ? "active" : ""}" href="#/${path}">${label}</a>`).join("")}</nav>
        <div class="header-tools">
          <button class="icon-button" data-action="search" aria-label="Search sarees">⌕</button>
          <a class="icon-button" href="#/wishlist" aria-label="Wishlist">♡${state.wishlist.length ? `<span class="count">${state.wishlist.length}</span>` : ""}</a>
          <a class="icon-button" href="#/account" aria-label="My account">♙</a>
          <a class="icon-button" href="#/cart" aria-label="Shopping bag">♧${cartCount() ? `<span class="count">${cartCount()}</span>` : ""}</a>
        </div>
      </div></header>`;
  }
  function footer() {
    return `<footer class="site-footer"><div class="wrap">
      <div class="footer-grid">
        <div><a class="brand" href="#/home"><span class="brand-mark">❀</span><span class="brand-copy"><strong>Phoolrani Saree</strong><small>साड्यांची महाराणी...फुलराणी</small></span></a><p class="footer-intro">Finest traditional and contemporary sarees, chosen with care in Pune. A celebration of craft, colour and the moments that bring us together.</p><a href="tel:+919096971199">Call +91 90969 71199</a><a href="mailto:phoolranisarees@gmail.com">phoolranisarees@gmail.com</a></div>
        <div class="footer-col"><h3>Explore</h3><a href="#/products">Saree collections</a><a href="#/products?badge=new">New arrivals</a><a href="#/gallery">Photo gallery</a><a href="#/about">Our story</a><a href="#/career">Careers</a></div>
        <div class="footer-col"><h3>Customer care</h3><a href="#/orders">Track an order</a><a href="#/shipping-policy">Shipping policy</a><a href="#/refund-policy">Refund policy</a><a href="#/privacy-policy">Privacy policy</a><a href="#/terms-and-conditions">Terms & conditions</a></div>
        <div class="footer-col"><h3>Visit our store</h3><p>Urja Heights, Near Hindustan Petroleum, Dehu Phata, Alandi, Pune 412105</p><p>All 7 days · 10:00 AM–10:00 PM</p><a target="_blank" rel="noopener" href="https://maps.app.goo.gl/NYXEM9Uv3HtruxV16?g_st=ac">View on Google Maps ↗</a><a target="_blank" rel="noopener" href="https://www.instagram.com/poonammanojshiral/">Instagram ↗</a><a target="_blank" rel="noopener" href="https://www.youtube.com/channel/UCH331lbGaXrlDH4Qua-YA9g">YouTube ↗</a></div>
      </div><div class="footer-bottom"><span>© 2026 Phoolrani Saree. All rights reserved.</span><span>100% safe payments · Pune, Maharashtra</span></div>
    </div></footer>
      <a class="float-call" href="tel:+919096971199" aria-label="Call Phoolrani Saree at +91 90969 71199" title="Call Phoolrani Saree">☎</a>
      <a class="float-contact" href="https://api.whatsapp.com/send/?phone=919096971199&text&type=phone_number&app_absent=0" target="_blank" rel="noopener" aria-label="Chat with Phoolrani Saree on WhatsApp">◉</a>`;
  }
  function assistantWidget() {
    const messages = state.assistantMessages.map(message => `<div class="assistant-message ${message.sender === "user" ? "user-message" : "bot-message"}"><p>${safe(message.text)}</p>${(message.products || []).map(id => {
      const item = productById(id);
      return item ? `<article class="assistant-product"><img src="${safe(item.image)}" alt=""><div><strong>${safe(item.name)}</strong><span>${rupees(item.price)}</span><div class="assistant-product-actions"><button class="button small" data-action="add-cart" data-id="${item.id}">Add to bag</button><button class="button small outline" data-route="product/${item.id}">Details</button></div></div></article>` : "";
    }).join("")}</div>`).join("");
    return `<section class="assistant-widget" aria-label="Phoolrani shopping assistant">
      ${state.assistantOpen ? `<div class="assistant-panel" role="dialog" aria-label="Shopping assistant">
        <div class="assistant-header"><span class="assistant-avatar" aria-hidden="true">❀</span><div><strong>Style concierge</strong><small>Instant catalog help · demo</small></div><button class="assistant-close" data-action="assistant-close" aria-label="Close shopping assistant">×</button></div>
        <div class="assistant-messages" id="assistant-messages" aria-live="polite">${messages}</div>
        <div class="assistant-suggestions" aria-label="Suggested questions"><button data-action="assistant-suggestion" data-prompt="Show me cotton sarees under ₹2,000">Cotton under ₹2,000</button><button data-action="assistant-suggestion" data-prompt="I need a festive saree">Festive picks</button></div>
        <form class="assistant-form" id="assistant-form"><label class="visually-hidden" for="assistant-input">Ask about sarees, styles or budget</label><input id="assistant-input" class="input" type="text" maxlength="240" autocomplete="off" placeholder="Ask about styles or budget…" required><button class="button" type="submit" aria-label="Send message">Send</button></form>
        <p class="assistant-disclaimer">Demo assistant: recommendations use this sample catalog. Add items yourself; no order or payment is placed.</p>
      </div>` : ""}
      <button class="assistant-launcher" data-action="assistant-toggle" aria-label="${state.assistantOpen ? "Close" : "Open"} shopping assistant" aria-expanded="${state.assistantOpen}"><span aria-hidden="true">${state.assistantOpen ? "×" : "✧"}</span><span class="assistant-launcher-label">${state.assistantOpen ? "Close" : "Shop with us"}</span></button>
    </section>`;
  }
  function productCard(item) {
    const saved = state.wishlist.includes(item.id);
    return `<article class="product-card"><div class="product-photo" data-route="product/${item.id}" role="link" tabindex="0" aria-label="View ${safe(item.name)}"><img loading="lazy" src="${safe(item.image)}" alt="${safe(item.name)}"><span class="badge">${safe(item.badge)}</span><button class="heart ${saved ? "saved" : ""}" data-action="wishlist" data-id="${item.id}" aria-label="${saved ? "Remove from" : "Add to"} wishlist">${saved ? "♥" : "♡"}</button></div><div class="product-info"><p class="product-type">${safe(item.category)}</p><h3 class="product-title">${safe(item.name)}</h3><div class="price-row"><span class="price">${rupees(item.price)}</span><span class="compare">${rupees(item.compare)}</span></div><div class="product-actions"><button class="button small" data-action="add-cart" data-id="${item.id}">Add to bag</button><button class="button small outline" data-route="product/${item.id}">View</button></div></div></article>`;
  }
  function sectionHeading(kicker, title, note = "", link = "") {
    return `<div class="section-heading"><div><p class="section-kicker">${kicker}</p><h2 class="section-title">${title}</h2>${note ? `<p class="section-note">${note}</p>` : ""}</div>${link ? `<a class="text-link" href="${link}">Explore all →</a>` : ""}</div>`;
  }
  function homePage() {
    const hero = "https://phoolranisaree.com/P5.png";
    return `<main>
      <section class="hero"><img class="hero-image" src="${hero}" alt="Phoolrani Saree's traditional Indian fashion campaign" onerror="this.src='${image("photo-1610030469983-98e550d6193c",1600)}'"><div class="hero-inner"><p class="eyebrow">A Pune boutique · A world of tradition</p><h1>Tradition, woven into every occasion.</h1><p>Discover expressive Indian drapes, chosen for your celebrations, your rituals and the everyday moments worth cherishing.</p><a class="button gold" href="#/products">Discover the collection <span>→</span></a></div><div class="hero-dots" aria-hidden="true"><span></span><span></span><span></span></div></section>
      <section class="benefits" aria-label="Shopping benefits"><div class="benefit"><span class="benefit-icon">✧</span><span><strong>Free shipping</strong><small>Across India</small></span></div><div class="benefit"><span class="benefit-icon">❖</span><span><strong>Handpicked styles</strong><small>For every celebration</small></span></div><div class="benefit"><span class="benefit-icon">♡</span><span><strong>Personal service</strong><small>From our Pune boutique</small></span></div><div class="benefit"><span class="benefit-icon">♧</span><span><strong>Easy assistance</strong><small>We're here to help</small></span></div></section>
      <section class="section"><div class="wrap">${sectionHeading("Find your drape","Shop by collection","A thoughtful edit of much-loved styles.")}<div class="category-grid">${categories.map(item => `<a class="category-card" href="#/products?category=${encodeURIComponent(item.category)}"><img loading="lazy" src="${item.image}" alt=""><span>${item.name}</span></a>`).join("")}</div></div></section>
      <section class="section soft"><div class="wrap">${sectionHeading("Most-loved drapes","The Phoolrani favourites","Distinctive styles for meaningful moments.","#/products?badge=bestseller")}<div class="product-grid">${products.slice(0,4).map(productCard).join("")}</div></div></section>
      <section class="section"><div class="wrap editorial"><div class="editorial-image" role="img" aria-label="Traditional Indian textile detail" style="background-image:url('${image("photo-1617627143750-d86bc21e42bb",1000)}')"></div><div class="editorial-copy"><p class="section-kicker">Our Pune story</p><h2>For the moments that become memories.</h2><p>From festive favourites to easy everyday drapes, explore a collection shaped by a love for traditional Indian sarees and the people who wear them.</p><a class="button" href="#/about">Get to know us</a></div></div></section>
      <section class="section soft"><div class="wrap">${sectionHeading("Just arrived","New season, new stories","Fresh finds selected with care.","#/products?badge=new")}<div class="product-grid">${products.slice(4,8).map(productCard).join("")}</div></div></section>
      <section class="section"><div class="wrap section-heading center"><p class="section-kicker">Come say hello</p><h2 class="section-title">Visit our Alandi boutique</h2><p class="section-note">A warm welcome, thoughtful styling help and a closer look at our collection.</p><p style="margin-top:22px"><a class="button outline" href="#/contact">Plan your visit</a></p></div></section>
    </main>`;
  }
  function catalogPage() {
    if (lastCatalogHash !== location.hash) {
      const params = new URLSearchParams(location.hash.split("?")[1] || "");
      state.category = params.get("category") || "";
      state.badge = (params.get("badge") || "").replace(/^\w/, letter => letter.toUpperCase());
      state.query = params.get("q") || "";
      state.priceBand = "";
      state.sort = "featured";
      lastCatalogHash = location.hash;
    }
    const priceMatches = item => {
      if (state.priceBand === "under") return item.price < 2000;
      if (state.priceBand === "mid") return item.price >= 2000 && item.price < 4000;
      if (state.priceBand === "upper") return item.price >= 4000 && item.price <= 7000;
      if (state.priceBand === "premium") return item.price > 7000;
      return true;
    };
    let list = products.filter(item => (!state.query || `${item.name} ${item.category}`.toLowerCase().includes(state.query.toLowerCase())) && (!state.category || item.category === state.category) && (!state.badge || item.badge.toLowerCase().includes(state.badge.toLowerCase())) && priceMatches(item));
    if (state.sort === "low") list.sort((a,b) => a.price - b.price);
    if (state.sort === "high") list.sort((a,b) => b.price - a.price);
    return `<main><section class="page-hero"><div class="wrap"><div class="breadcrumb"><a href="#/home">Home</a>　/　Collections</div><p class="section-kicker">साड्यांची महाराणी...फुलराणी</p><h1>The Royal Saree Collection</h1><p>Explore traditional Indian weaves, festive favourites and contemporary drapes, selected for every kind of occasion.</p></div></section>
      <div class="wrap shop-layout"><aside class="filters"><h2>Filter sarees</h2><div class="filter-group"><h3>Categories</h3>${["All collections","Designer Saree","Kathpadar Saree","Cotton Saree","Printed Saree","Dress"].map(label => `<label class="filter-option"><input type="radio" name="category" value="${label === "All collections" ? "" : label}" ${state.category === (label === "All collections" ? "" : label) ? "checked" : ""} data-filter="category"> ${label}</label>`).join("")}</div><div class="filter-group"><h3>Price range</h3>${[["under","Under ₹2,000"],["mid","₹2,000 – ₹4,000"],["upper","₹4,000 – ₹7,000"],["premium","Above ₹7,000"]].map(([value,label]) => `<label class="filter-option"><input type="radio" name="price" value="${value}" ${state.priceBand === value ? "checked" : ""} data-filter="price"> ${label}</label>`).join("")}</div><div class="filter-group"><h3>Collections</h3>${["Live special","New arrival","Bestseller","Premium","Trending","Sale","Limited offer"].map(label => `<label class="filter-option"><input type="radio" name="badge" value="${label === "Live special" ? "Live special" : label}" ${state.badge.toLowerCase() === label.toLowerCase() ? "checked" : ""} data-filter="badge"> ${label}</label>`).join("")}<button class="button small outline" data-action="clear-filters">Clear all filters</button></div></aside>
      <section><div class="shop-toolbar"><p>${list.length} drapes to discover</p><select class="select" aria-label="Sort sarees" data-change="sort"><option value="featured">Featured drapes</option><option value="low" ${state.sort === "low" ? "selected" : ""}>Price: low to high</option><option value="high" ${state.sort === "high" ? "selected" : ""}>Price: high to low</option></select></div>${list.length ? `<div class="product-grid">${list.map(productCard).join("")}</div>` : `<div class="empty"><div class="empty-icon">⌕</div><h2>No drapes found</h2><p>Try a different search or clear the selected filters.</p><button class="button outline" data-action="clear-filters">Clear filters</button></div>`}</section></div></main>`;
  }
  function categoriesPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">A style for every story</p><h1>Browse our collections</h1><p>Find your next favourite by fabric, feel or occasion.</p></div></section><section class="section"><div class="wrap"><div class="category-grid">${categories.map(item => `<a class="category-card" href="#/products?category=${encodeURIComponent(item.category)}"><img src="${item.image}" alt=""><span>${item.name}</span></a>`).join("")}</div><div style="padding-top:32px">${sectionHeading("Browse everything","The complete collection","","#/products")}</div></div></section></main>`;
  }
  function productPage(id) {
    const item = productById(id);
    if (!item) return notFoundPage();
    const saved = state.wishlist.includes(item.id);
    const relatedImage = item.category === "Cotton Saree" ? categoryImage.printed : item.category === "Kathpadar Saree" ? categoryImage.designer : categoryImage.kathpadar;
    const galleryImages = [...new Set([item.image, relatedImage])];
    return `<main><div class="wrap"><div class="breadcrumb" style="padding-top:24px"><a href="#/home">Home</a>　/　<a href="#/products">Collections</a>　/　${safe(item.name)}</div><section class="product-detail"><div class="detail-gallery"><div class="detail-image"><img id="product-main-image" src="${safe(item.image)}" alt="${safe(item.name)}"></div><div class="detail-thumbs" aria-label="Product images">${galleryImages.map((src,index) => `<button class="detail-thumb ${index === 0 ? "active" : ""}" data-action="product-image" data-src="${safe(src)}" aria-label="View product image ${index + 1}"><img src="${safe(src)}" alt=""></button>`).join("")}</div></div><div class="detail-copy"><p class="section-kicker">${safe(item.category)}</p><h1>${safe(item.name)}</h1><div class="price-row"><span class="price">${rupees(item.price)}</span><span class="compare">${rupees(item.compare)}</span><span class="badge" style="position:static">${safe(item.badge)}</span></div><p>${safe(item.note)}</p><p>Designed for your celebrations and everyday occasions. Images and fabric tones may vary slightly by screen.</p><div class="product-actions"><button class="button" data-action="add-cart" data-id="${item.id}">Add to bag · ${rupees(item.price)}</button><button class="button outline" data-action="wishlist" data-id="${item.id}">${saved ? "♥ Saved" : "♡ Save"}</button></div><div class="detail-meta"><span>✦ Free shipping across India</span><span>✦ Carefully packed before dispatch</span><span>✦ Need help? <a href="tel:+919096971199">Call +91 90969 71199</a></span></div><div class="policy-card" style="margin-top:24px"><h2>Delivery, at a glance</h2><p>Orders are dispatched within 2–3 working days after confirmation. Delivery usually takes 3–10 working days depending on location.</p><a class="text-link" href="#/shipping-policy">Read the shipping policy</a></div></div></section></div></main>`;
  }
  function cartPage() {
    if (!state.cart.length) return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Your shopping bag</p><h1>A little room for something lovely.</h1></div></section><div class="wrap" style="padding-top:38px;padding-bottom:72px"><div class="empty"><div class="empty-icon">♧</div><h2>Your bag is waiting</h2><p>Explore the collection and add a drape you love.</p><a class="button" href="#/products">Browse sarees</a></div></div></main>`;
    const subtotal = state.cart.reduce((sum,row) => sum + productById(row.id).price * row.qty, 0);
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Your shopping bag</p><h1>Review your beautiful finds.</h1></div></section><div class="wrap cart-layout"><section class="cart-list">${state.cart.map(row => { const item = productById(row.id); return `<article class="cart-item"><img src="${safe(item.image)}" alt="${safe(item.name)}"><div><h3>${safe(item.name)}</h3><p>${safe(item.category)} · ${rupees(item.price)}</p><div class="quantity"><button aria-label="Decrease quantity" data-action="quantity" data-id="${item.id}" data-change="-1">−</button><span>${row.qty}</span><button aria-label="Increase quantity" data-action="quantity" data-id="${item.id}" data-change="1">+</button></div></div><div><span class="price">${rupees(item.price * row.qty)}</span><button class="icon-button" data-action="remove-cart" data-id="${item.id}" aria-label="Remove item">×</button></div></article>`; }).join("")}</section><aside class="summary"><h2>Order summary</h2><div class="summary-row"><span>Subtotal</span><span>${rupees(subtotal)}</span></div><div class="summary-row"><span>Shipping</span><span>Complimentary</span></div><div class="summary-row total"><span>Total</span><span>${rupees(subtotal)}</span></div><p style="font-size:10px;color:var(--muted)">Final amount and delivery details are confirmed at checkout.</p><a class="button" href="#/checkout">Continue to checkout</a><a class="button outline" href="#/products" style="width:100%;margin-top:10px">Continue shopping</a></aside></div></main>`;
  }
  function checkoutPage() {
    if (!state.cart.length) return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Checkout</p><h1>Your bag is empty.</h1></div></section><div class="wrap" style="padding:35px 0 70px"><a class="button" href="#/products">Explore the collection</a></div></main>`;
    const total = state.cart.reduce((sum,row) => sum + productById(row.id).price * row.qty, 0);
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">A few more details</p><h1>Delivery information</h1><p>This demonstration checkout does not collect or transmit your information.</p></div></section><div class="wrap checkout-grid"><form class="panel" id="checkout-form"><h2>Where should we send your order?</h2><div class="form-grid"><div class="field"><label for="full-name">Full name</label><input class="input" id="full-name" name="name" required autocomplete="name"></div><div class="field"><label for="phone">Mobile number</label><input class="input" id="phone" name="phone" inputmode="tel" required autocomplete="tel"></div><div class="field span-2"><label for="email">Email address</label><input class="input" id="email" name="email" type="email" required autocomplete="email"></div><div class="field span-2"><label for="address">Street address</label><input class="input" id="address" name="address" required autocomplete="street-address"></div><div class="field"><label for="city">City</label><input class="input" id="city" name="city" required autocomplete="address-level2"></div><div class="field"><label for="pin">PIN code</label><input class="input" id="pin" name="pin" inputmode="numeric" pattern="[0-9]{6}" required autocomplete="postal-code"></div><div class="field span-2"><label for="payment">Payment method</label><select class="select" id="payment" name="payment"><option>Pay on delivery (demo)</option><option>Online payment (not enabled)</option></select></div></div><button class="button" type="submit">Place demo order · ${rupees(total)}</button><p style="margin:12px 0 0;font-size:10px;color:var(--muted)">Demo only — no order is submitted, no payment is processed and no form data leaves this browser.</p></form><aside class="summary"><h2>Your order</h2>${state.cart.map(row => {const item=productById(row.id);return `<div class="summary-row"><span>${safe(item.name)} × ${row.qty}</span><span>${rupees(item.price*row.qty)}</span></div>`;}).join("")}<div class="summary-row"><span>Shipping</span><span>Free</span></div><div class="summary-row total"><span>Total</span><span>${rupees(total)}</span></div></aside></div></main>`;
  }
  function wishlistPage() {
    const list = state.wishlist.map(productById).filter(Boolean);
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Your saved collection</p><h1>A little inspiration to come back to.</h1></div></section><section class="section"><div class="wrap">${list.length ? `<div class="product-grid">${list.map(productCard).join("")}</div>` : `<div class="empty"><div class="empty-icon">♡</div><h2>Your wishlist is still dreaming</h2><p>Save a few favourites and they’ll be waiting here.</p><a class="button" href="#/products">Explore sarees</a></div>`}</div></section></main>`;
  }
  function accountPage() {
    const registering = state.accountMode === "register";
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Welcome to Phoolrani</p><h1>Your account</h1><p>Customer accounts are a planned feature. This local demo does not create or verify credentials.</p></div></section><div class="wrap" style="max-width:580px;padding-top:35px;padding-bottom:76px"><form class="panel" id="account-form"><h2>${registering ? "Create your account" : "Sign in to your account"}</h2>${registering ? `<div class="field"><label for="account-name">Full name</label><input class="input" id="account-name" name="name" required autocomplete="name"></div>` : ""}<div class="field"><label for="account-email">Email address</label><input class="input" id="account-email" name="email" type="email" required autocomplete="email"></div><div class="field"><label for="account-password">Password</label><input class="input" id="account-password" name="password" type="password" required autocomplete="${registering ? "new-password" : "current-password"}"></div><button class="button" type="submit">${registering ? "Create account" : "Continue"}</button><button class="button outline" type="button" data-action="account-mode" style="width:100%;margin-top:10px">${registering ? "Already have an account? Sign in" : "New here? Create an account"}</button><p style="margin:14px 0 0">Demo only: form contents are not saved or sent to a server.</p></form></div></main>`;
  }
  function ordersPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Customer care</p><h1>Track an order</h1><p>Use your order reference and contact email to check a delivery once a real order service is connected.</p></div></section><div class="wrap"><form class="track-card" id="track-form"><div class="field"><label for="order-ref">Order reference</label><input class="input" id="order-ref" name="order" required placeholder="e.g. PR-10428"></div><div class="field"><label for="track-email">Email address</label><input class="input" id="track-email" name="email" type="email" required placeholder="you@example.com"></div><button class="button" type="submit">Look up order</button><div id="tracking-result"></div></form></div></main>`;
  }
  const legalContent = {
    "shipping-policy": {
      title: "Shipping Policy",
      intro: "Delivery within 3–10 working days. Delivery time may vary as per location.",
      sections: [["Delivery timeline","Orders are dispatched within 2–3 working days after confirmation, with delivery in 3–10 working days depending on location. Transit estimates are indicative and may change by serviceable PIN code."],["Delivery coverage","The published policy states pan-India shipping, including remote areas where available, with secure packaging."],["Delays and support","Courier delays, weather conditions and unforeseen events can affect delivery. Contact the store for assistance: +91 90969 71199 or phoolranisarees@gmail.com."]]
    },
    "refund-policy": { title: "Refund Policy", intro: "Please review the original store's current policy before placing an order.", sections: [["Before you order","This recreation does not independently verify every clause of the live refund policy. Confirm eligibility, timelines and return shipping directly with the business before purchasing."],["Need help?","Contact phoolranisarees@gmail.com or +91 90969 71199 and include your order reference and clear photos if reporting an issue."]] },
    "privacy-policy": { title: "Privacy Policy", intro: "A privacy-first proposal for the recreated experience.", sections: [["Demo data","This local demonstration stores only a shopping bag and wishlist in your browser's local storage. Contact, account and checkout form entries are not sent to any server."],["Production proposal","A deployed store should publish a reviewed privacy notice describing data collected, legal basis, vendors, retention, rights and contact channels. This prototype is not legal advice."]] },
    "terms-and-conditions": { title: "Terms & Conditions", intro: "Store terms must be reviewed and supplied by the business before launch.", sections: [["Product information","Availability, pricing, images, offers and fulfilment terms should be confirmed at the time of purchase. The catalogue in this demo is illustrative."],["Production proposal","The proposed production service would show accepted terms, price breakdown, delivery estimates and cancellation/return terms before placing an order. This page is a placeholder, not a binding contract."]] },
    career: { title: "Careers at Phoolrani", intro: "Love Indian textiles, thoughtful service and the art of a beautiful drape?", sections: [["Join our boutique","We welcome enquiries from people interested in retail, styling, customer service and saree craftsmanship. Tell us a little about yourself at phoolranisarees@gmail.com."],["A note on this page","Career listings and application processing are not verified or implemented in this prototype."]] }
  };
  function policyPage(path) {
    const content = legalContent[path];
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Phoolrani Saree · ${path.includes("policy") ? "Customer care" : "Our boutique"}</p><h1>${content.title}</h1><p>${content.intro}</p></div></section><div class="wrap policy-content">${content.sections.map(([title,text]) => `<section class="policy-card"><h2>${title}</h2><p>${text}</p></section>`).join("")}<p style="font-size:10px;color:var(--muted)">Reference note: shipping timing and contact details are transcribed from the publicly visible website. Other policy details should be confirmed with the business.</p></div></main>`;
  }
  function aboutPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Our story · Pune, Maharashtra</p><h1>Tradition, with a personal touch.</h1><p>A boutique for sarees that make every occasion feel a little more special.</p></div></section><div class="wrap story-grid"><div class="story-art" role="img" aria-label="Traditional Indian textile detail" style="background-image:url('${categoryImage.designer}')"></div><div class="story-copy"><p class="section-kicker">साड्यांची महाराणी...फुलराणी</p><h2>A love for drapes that tell a story.</h2><p>Phoolrani Saree describes itself as a Pune boutique offering traditional and contemporary sarees. Its public pages highlight handpicked collections, in-store assistance and a showroom in Alandi.</p><p>We have kept this recreation close to the visible brand cues while clearly separating proposed digital features from facts published by the store.</p><a href="#/contact" class="button">Visit the boutique</a></div></div></main>`;
  }
  function contactPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">We’d love to hear from you</p><h1>Visit or get in touch.</h1><p>Our team can help with collection enquiries, store visits and order questions.</p></div></section><div class="wrap contact-grid"><section class="contact-details"><div class="contact-detail"><strong>Call us</strong><a href="tel:+919096971199"><span>+91 90969 71199</span></a></div><div class="contact-detail"><strong>Email</strong><a href="mailto:phoolranisarees@gmail.com"><span>phoolranisarees@gmail.com</span></a></div><div class="contact-detail"><strong>Store address</strong><span>Urja Heights, Near Hindustan Petroleum, Dehu Phata, Alandi, Pune 412105</span></div><div class="contact-detail"><strong>Opening hours</strong><span>All 7 days · 10:00 AM–10:00 PM</span></div><a class="button outline" target="_blank" rel="noopener" href="https://maps.app.goo.gl/NYXEM9Uv3HtruxV16?g_st=ac">Get directions ↗</a></section><form class="panel" id="contact-form"><h2>Send us a message</h2><p>This demo validates your message locally; it does not transmit it.</p><div class="field"><label for="contact-name">Your name</label><input class="input" id="contact-name" name="name" required></div><div class="field"><label for="contact-email">Email address</label><input class="input" id="contact-email" name="email" type="email" required></div><div class="field"><label for="contact-message">How can we help?</label><textarea id="contact-message" name="message" rows="4" required></textarea></div><button class="button" type="submit">Send message</button></form></div></main>`;
  }
  function blogPage() {
    const stories = [
      ["A little guide to choosing a festive saree","Begin with the occasion, then find the colour and drape that feel like you.",image("photo-1610030469983-98e550d6193c",700)],
      ["Caring for your favourite saree","Simple storage and handling rituals help treasured textiles stay beautiful.",categoryImage.kathpadar],
      ["The enduring charm of Indian weaves","A celebration of the craft, character and colour woven into a traditional drape.",image("photo-1617627143750-d86bc21e42bb",700)]
    ];
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">The Phoolrani journal</p><h1>Stories, styling & saree notes.</h1><p>Ideas to help you choose, wear and care for a drape you love.</p></div></section><section class="section"><div class="wrap"><div class="product-grid">${stories.map(([title,copy,photo]) => `<article class="product-card"><div class="product-photo"><img loading="lazy" src="${photo}" alt="${title}"></div><div class="product-info"><p class="product-type">Style notes</p><h2 class="product-title">${title}</h2><p class="section-note">${copy}</p><a class="text-link" href="#/products">Explore sarees →</a></div></article>`).join("")}</div><p class="section-note" style="margin-top:20px">Editorial stories are proposed sample content; this demo does not reproduce or claim the original blog's full text.</p></div></section></main>`;
  }
  function galleryPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Phoolrani Saree · Pune</p><h1>Showroom & heritage gallery</h1><p>A glimpse of the colours, textures and welcoming in-store experience celebrated by the public gallery.</p></div></section><section class="section"><div class="wrap">${sectionHeading("In-store experience","Our shop collection","Explore the boutique in person.","#/contact")}<div class="category-grid">${categories.slice(0,4).map(item => `<a class="category-card" href="#/products?category=${encodeURIComponent(item.category)}"><img src="${item.image}" alt="${item.name}"><span>${item.name}</span></a>`).join("")}</div><section class="policy-card" style="margin-top:32px"><h2>The Phoolrani promise</h2><p>The public gallery describes free shipping, assured quality, purchase protection, a best-price promise and secure payment. These are brand claims shown on the site; payment and fulfilment integrations for this recreation are not live.</p></section></div></section></main>`;
  }
  function dashboardPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Proposed admin experience</p><h1>Store dashboard</h1><p>This is an illustrative, read-only view. A production admin needs authenticated roles and live operational data.</p></div></section><section class="section"><div class="wrap"><div class="benefits" style="border:1px solid var(--line)"><div class="benefit"><span><strong>Orders today</strong><small>Connect order service</small></span></div><div class="benefit"><span><strong>Inventory alerts</strong><small>Connect stock service</small></span></div><div class="benefit"><span><strong>Pending fulfilment</strong><small>Connect shipping service</small></span></div><div class="benefit"><span><strong>Gross sales</strong><small>Connect reporting service</small></span></div></div><section class="policy-card" style="margin-top:28px"><h2>Production permissions</h2><p>Admin access should be separated by role (catalog, fulfilment, support, finance), protected with MFA and audited. No admin actions or real customer records are available in this static demo.</p></section></div></section></main>`;
  }
  function notFoundPage() {
    return `<main><section class="page-hero"><div class="wrap"><p class="section-kicker">Not found</p><h1>We couldn't find that page.</h1><a class="button" href="#/home">Return home</a></div></section></main>`;
  }
  function render() {
    const path = route();
    const pages = {
      home: homePage,
      products: catalogPage,
      categories: categoriesPage,
      cart: cartPage,
      checkout: checkoutPage,
      wishlist: wishlistPage,
      account: accountPage,
      orders: ordersPage,
      about: aboutPage,
      contact: contactPage,
      blog: blogPage,
      gallery: galleryPage,
      dashboard: dashboardPage
    };
    const page = path.startsWith("product/") ? () => productPage(path.slice(8)) : legalContent[path] ? () => policyPage(path) : pages[path];
    root.innerHTML = `${header()}${page ? page() : notFoundPage()}${footer()}${assistantWidget()}${state.searchOpen ? searchOverlay() : ""}`;
    document.title = `${pageTitle(path)} | Phoolrani Saree`;
    bindForms();
  }
  function pageTitle(path) {
    if (path.startsWith("product/")) return productById(path.slice(8))?.name || "Sarees";
    if (legalContent[path]) return legalContent[path].title;
    const labels = { home: "Traditional Weaves, Timeless Elegance", products: "Saree Collections", categories: "Categories", cart: "Shopping Bag", checkout: "Checkout", wishlist: "Wishlist", account: "My Account", orders: "Track an Order", about: "Our Story", contact: "Contact", blog: "Journal", gallery: "Gallery", dashboard: "Store Dashboard" };
    return labels[path] || "Phoolrani Saree";
  }
  function searchOverlay() {
    return `<div class="search-box" data-action="close-search"><div class="search-panel" role="dialog" aria-modal="true" aria-label="Search sarees"><div class="section-heading"><div><p class="section-kicker">Find your favourite</p><h2 class="section-title">Search the collection</h2></div><button class="icon-button" data-action="close-search" aria-label="Close search">×</button></div><label class="visually-hidden" for="site-search">Search sarees, weaves and colours</label><input class="input" id="site-search" type="search" placeholder="Search sarees, weaves, colours…" value="${safe(state.query)}"><p class="section-note">Try cotton, printed, Kathpadar or designer.</p><button class="button" data-action="submit-search">Search collection</button></div></div>`;
  }
  function bindForms() {
    const checkout = document.getElementById("checkout-form");
    if (checkout) checkout.addEventListener("submit", event => {
      event.preventDefault();
      if (!checkout.reportValidity()) return;
      state.cart = [];
      writeStore("phoolrani-cart", state.cart);
      location.hash = "/home";
      showToast("Demo complete: no order or payment was submitted.");
    });
    const contact = document.getElementById("contact-form");
    if (contact) contact.addEventListener("submit", event => {
      event.preventDefault();
      if (!contact.reportValidity()) return;
      contact.reset();
      showToast("Thanks for your message. This demo did not send it.");
    });
    const account = document.getElementById("account-form");
    if (account) account.addEventListener("submit", event => {
      event.preventDefault();
      if (!account.reportValidity()) return;
      showToast("Sign-in is a proposed feature and is not connected in this demo.");
    });
    const track = document.getElementById("track-form");
    if (track) track.addEventListener("submit", event => {
      event.preventDefault();
      if (!track.reportValidity()) return;
      document.getElementById("tracking-result").innerHTML = `<div class="policy-card" style="margin-top:20px"><h2>Order lookup isn't connected</h2><p>This prototype has no order database. For help with an existing purchase, please contact the store directly at +91 90969 71199.</p></div>`;
    });
  }
  function addToCart(id) {
    const row = state.cart.find(item => item.id === id);
    if (row) row.qty += 1;
    else state.cart.push({ id, qty: 1 });
    writeStore("phoolrani-cart", state.cart);
    render();
    showToast(`${productById(id).name} added to your bag.`);
  }
  function answerAssistant(query) {
    const text = query.toLowerCase();
    const categoriesByKeyword = [
      [/\b(cotton|handloom)\b/, "Cotton Saree"],
      [/\b(kathpadar|kath)\b/, "Kathpadar Saree"],
      [/\b(printed|print)\b/, "Printed Saree"],
      [/\b(designer|party|wedding|bridal|festive|occasion)\b/, "Designer Saree"]
    ];
    const matchedCategory = categoriesByKeyword.find(([pattern]) => pattern.test(text));
    const budgetMatch = text.match(/\b(?:under|below|within|budget(?:\s+of)?|less than|up to|upto)\s*(?:₹|rs\.?\s*)?([\d,]+(?:\.\d+)?)\s*(k)?\b/i)
      || text.match(/[₹]\s*([\d,]+(?:\.\d+)?)\s*(k)?/i)
      || text.match(/\b([\d,]+(?:\.\d+)?)\s*(k|rupees|rs\.?)\b/i);
    const budget = budgetMatch ? Number(budgetMatch[1].replace(/,/g, "")) * (budgetMatch[2] && budgetMatch[2].toLowerCase() === "k" ? 1000 : 1) : null;
    let matches = products.filter(item => (!matchedCategory || item.category === matchedCategory[1]) && (budget === null || item.price <= budget));
    if (!matchedCategory && /\b(cheap|affordable|budget|low price)\b/.test(text)) matches = matches.filter(item => item.price <= 1500);
    if (!matchedCategory && /\b(premium|silk|luxury)\b/.test(text)) matches = matches.filter(item => item.price >= 4000 || item.category === "Designer Saree");
    if (!matchedCategory && !budget && /\b(new|latest|arrival)\b/.test(text)) matches = matches.filter(item => /new arrival|limited offer/i.test(item.badge));
    if (!matchedCategory && /\b(bestseller|popular|best seller)\b/.test(text)) matches = matches.filter(item => /bestseller|trending/i.test(item.badge));
    const ranked = matches.sort((a, b) => {
      const score = item => (text.includes(item.name.toLowerCase()) ? 5 : 0) + (text.includes(item.category.toLowerCase()) ? 3 : 0) + (/bestseller|trending/i.test(item.badge) ? 1 : 0);
      return score(b) - score(a) || a.price - b.price;
    }).slice(0, 3);
    let reply;
    if (!ranked.length) {
      reply = budget === null
        ? "I couldn't find an exact match in this sample collection. Try a style like cotton, printed, Kathpadar or designer—or call our boutique for personal help."
        : `I couldn't find a matching style under ${rupees(budget)} in this sample collection. Try a higher budget or call our boutique and we'll be happy to help.`;
    } else {
      const label = matchedCategory ? matchedCategory[1].replace(" Saree", " sarees") : "these lovely styles";
      reply = `Here are ${label}${budget !== null ? ` within ${rupees(budget)}` : ""}. Tap “Add to bag” on anything you love; I'll help you discover the right drape.`;
    }
    state.assistantMessages.push({ sender: "assistant", text: reply, products: ranked.map(item => item.id) });
  }
  function sendAssistantMessage(value) {
    const text = value.trim();
    if (!text) return;
    state.assistantMessages.push({ sender: "user", text });
    answerAssistant(text);
    state.assistantMessages = state.assistantMessages.slice(-30);
    render();
    const messages = document.getElementById("assistant-messages");
    if (messages) messages.scrollTop = messages.scrollHeight;
    document.getElementById("assistant-input")?.focus();
  }
  function toggleWishlist(id) {
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter(item => item !== id);
      showToast("Removed from your wishlist.");
    } else {
      state.wishlist.push(id);
      showToast("Saved to your wishlist.");
    }
    writeStore("phoolrani-wishlist", state.wishlist);
    render();
  }
  function setFilter(kind, value) {
    if (kind === "category") state.category = value;
    if (kind === "price") state.priceBand = value;
    if (kind === "badge") state.badge = value;
    render();
  }
  function clearFilters() {
    state.query = "";
    state.category = "";
    state.badge = "";
    state.priceBand = "";
    state.sort = "featured";
    location.hash = "/products";
    render();
  }
  document.addEventListener("click", event => {
    const element = event.target.closest("[data-action],[data-route]");
    if (!element) return;
    const action = element.dataset.action;
    if (element.dataset.route) {
      location.hash = `/${element.dataset.route}`;
      return;
    }
    if (action === "menu") {
      state.mobileMenu = !state.mobileMenu;
      render();
    } else if (action === "search") {
      state.searchOpen = true;
      render();
      document.getElementById("site-search")?.focus();
    } else if (action === "assistant-toggle") {
      state.assistantOpen = !state.assistantOpen;
      render();
      if (state.assistantOpen) document.getElementById("assistant-input")?.focus();
    } else if (action === "assistant-close") {
      state.assistantOpen = false;
      render();
    } else if (action === "assistant-suggestion") {
      sendAssistantMessage(element.dataset.prompt || "");
    } else if (action === "close-search") {
      if (event.target === element || element.classList.contains("icon-button")) {
        state.searchOpen = false;
        render();
      }
    } else if (action === "submit-search") {
      state.query = document.getElementById("site-search")?.value.trim() || "";
      state.searchOpen = false;
      state.category = "";
      state.badge = "";
      state.priceBand = "";
      location.hash = `/products?q=${encodeURIComponent(state.query)}`;
      render();
    } else if (action === "account-mode") {
      state.accountMode = state.accountMode === "login" ? "register" : "login";
      render();
    } else if (action === "product-image") {
      const mainImage = document.getElementById("product-main-image");
      if (mainImage) mainImage.src = element.dataset.src;
      document.querySelectorAll(".detail-thumb").forEach(button => button.classList.toggle("active", button === element));
    } else if (action === "add-cart") {
      event.preventDefault();
      addToCart(element.dataset.id);
    } else if (action === "wishlist") {
      event.preventDefault();
      event.stopPropagation();
      toggleWishlist(element.dataset.id);
    } else if (action === "quantity") {
      const row = state.cart.find(item => item.id === element.dataset.id);
      if (row) row.qty += Number(element.dataset.change);
      state.cart = state.cart.filter(item => item.qty > 0);
      writeStore("phoolrani-cart", state.cart);
      render();
    } else if (action === "remove-cart") {
      state.cart = state.cart.filter(item => item.id !== element.dataset.id);
      writeStore("phoolrani-cart", state.cart);
      render();
      showToast("Item removed from your bag.");
    } else if (action === "clear-filters") {
      clearFilters();
    }
  });
  document.addEventListener("change", event => {
    if (event.target.matches("[data-filter]")) setFilter(event.target.dataset.filter, event.target.value);
    if (event.target.matches('[data-change="sort"]')) {
      state.sort = event.target.value;
      render();
    }
  });
  document.addEventListener("submit", event => {
    if (event.target.id !== "assistant-form") return;
    event.preventDefault();
    const input = document.getElementById("assistant-input");
    if (input) sendAssistantMessage(input.value);
  });
  document.addEventListener("input", event => {
    if (event.target.id === "site-search") {
      state.query = event.target.value.trim();
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && state.searchOpen) {
      state.searchOpen = false;
      render();
    }
    if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-photo")) {
      location.hash = `/${event.target.dataset.route}`;
    }
    if (event.key === "Enter" && event.target.id === "site-search") {
      event.preventDefault();
      document.querySelector('[data-action="submit-search"]')?.click();
    }
  });
  window.addEventListener("hashchange", () => {
    state.mobileMenu = false;
    render();
    window.scrollTo(0,0);
  });
  render();
})();
