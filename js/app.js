/**
 * Samsara Creation — Shared UI, Catalogue, Lightbox, Instagram & Enquiry Form Logic
 */

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const catalog = window.CATALOG_DATA || { categories: [], products: [] };
  const INSTAGRAM_URL =
    window.INSTAGRAM_URL ||
    cfg.instagramUrl ||
    "https://www.instagram.com/samsara_creation?gwpx=MTBmMXI1MjNjNjFwcg==";

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCurrentPageName() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function instagramSvg(size) {
    const s = size || 16;
    return `
      <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5"></rect>
        <circle cx="12" cy="12" r="4"></circle>
        <circle cx="17.5" cy="6.5" r="1"></circle>
      </svg>
    `;
  }

  function getProductOptionsHtml(selectedName) {
    const customOpt = `<option value="Custom Handmade Order"${selectedName === "Custom Handmade Order" ? " selected" : ""}>Custom Handmade Order</option>`;
    const prodOpts = catalog.products
      .map(
        (p) =>
          `<option value="${escapeHtml(p.name)}"${selectedName === p.name ? " selected" : ""}>${escapeHtml(p.name)}</option>`
      )
      .join("");
    return customOpt + prodOpts;
  }

  /* ------------------------------------------------------------------------
     Shared Header & Footer Injection
     ------------------------------------------------------------------------ */
  function renderHeader() {
    const container = document.getElementById("site-header-mount");
    if (!container) return;

    const currentPage = getCurrentPageName();
    const params = new URLSearchParams(window.location.search);
    const currentCat = params.get("category") || "";
    const logoSrc = cfg.logoPath || "assets/logo/logo.png";

    const navItems = [
      { label: "Home", href: "index.html", active: currentPage === "index.html" || currentPage === "" },
      {
        label: "Collections",
        href: "collection.html",
        active: currentPage === "collection.html" && !currentCat
      },
      {
        label: "Dolls & Toys",
        href: "collection.html?category=dolls-toys",
        active: currentPage === "collection.html" && currentCat === "dolls-toys"
      },
      {
        label: "Accessories",
        href: "collection.html?category=hair-accessories",
        active:
          currentPage === "collection.html" &&
          (currentCat === "hair-accessories" || currentCat === "rings-bands" || currentCat === "woolen-accessories")
      },
      {
        label: "Keychains & Charms",
        href: "collection.html?category=keychains-charms",
        active: currentPage === "collection.html" && currentCat === "keychains-charms"
      },
      { label: "About Us", href: "about.html", active: currentPage === "about.html" },
      { label: "Contact", href: "contact.html", active: currentPage === "contact.html" }
    ];

    const navHtml = navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="nav-link${item.active ? " is-active" : ""}">${escapeHtml(item.label)}</a>`
      )
      .join("");

    const mobileNavHtml = navItems
      .map((item) => `<a href="${item.href}">${escapeHtml(item.label)}</a>`)
      .join("");

    container.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="${escapeHtml(cfg.brandName)} — Home">
            <img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(cfg.brandName)} — ${escapeHtml(cfg.brandTagline)}" class="brand-logo-img" />
          </a>

          <nav class="nav-desktop" aria-label="Primary Navigation">
            ${navHtml}
          </nav>

          <div class="header-actions">
            <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="Visit Samsara Creation on Instagram" title="Instagram ${escapeHtml(cfg.instagramHandle)}">
              ${instagramSvg(20)}
            </a>
            <button type="button" class="icon-btn" id="toggle-search-btn" aria-label="Search products" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <button type="button" class="icon-btn hamburger-btn" id="open-mobile-nav" aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div class="header-search-bar" id="header-search-bar">
          <div class="container">
            <form class="header-search-form" id="header-search-form">
              <input
                type="search"
                class="header-search-input"
                id="header-search-input"
                placeholder="Search crochet dolls, rings, keychains, woolen bags, flowers..."
                aria-label="Search handmade products"
              />
              <button type="submit" class="btn btn--primary btn--sm">Search</button>
              <button type="button" class="icon-btn" id="close-search-btn" aria-label="Close search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div class="mobile-nav-overlay" id="mobile-nav-overlay"></div>
      <aside class="mobile-nav-drawer" id="mobile-nav-drawer" aria-label="Mobile Navigation">
        <div class="mobile-nav-head">
          <img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(cfg.brandName)}" style="height:38px;width:auto;object-fit:contain;" />
          <button type="button" class="icon-btn" id="close-mobile-nav" aria-label="Close menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <nav class="mobile-nav-links">
          ${mobileNavHtml}
        </nav>
        <div style="margin-top:auto;display:grid;gap:10px;">
          <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="btn btn--instagram btn--block">
            ${instagramSvg(16)}
            <span>ASK FOR PRICE</span>
          </a>
          <button type="button" class="btn btn--outline btn--block" data-open-enquiry="Custom Handmade Order">
            ASK A QUESTION
          </button>
        </div>
      </aside>
    `;

    // Sticky scroll effect
    const header = document.getElementById("site-header");
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 12) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
      },
      { passive: true }
    );

    // Search drawer toggle
    const searchToggle = document.getElementById("toggle-search-btn");
    const searchBar = document.getElementById("header-search-bar");
    const searchInput = document.getElementById("header-search-input");
    const closeSearch = document.getElementById("close-search-btn");
    const searchForm = document.getElementById("header-search-form");

    searchToggle.addEventListener("click", () => {
      const open = searchBar.classList.toggle("is-open");
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open) searchInput.focus();
    });

    closeSearch.addEventListener("click", () => {
      searchBar.classList.remove("is-open");
      searchToggle.setAttribute("aria-expanded", "false");
    });

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      window.location.href = q ? `collection.html?q=${encodeURIComponent(q)}` : "collection.html";
    });

    // Mobile drawer toggle
    const openMob = document.getElementById("open-mobile-nav");
    const closeMob = document.getElementById("close-mobile-nav");
    const overlay = document.getElementById("mobile-nav-overlay");
    const drawer = document.getElementById("mobile-nav-drawer");

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      overlay.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    openMob.addEventListener("click", () => setDrawer(true));
    closeMob.addEventListener("click", () => setDrawer(false));
    overlay.addEventListener("click", () => setDrawer(false));
  }

  function renderFooter() {
    const container = document.getElementById("site-footer-mount");
    if (!container) return;

    const logoSrc = cfg.logoPath || "assets/logo/logo.png";
    const categoryLinks = catalog.categories
      .map(
        (cat) =>
          `<li><a href="collection.html?category=${encodeURIComponent(cat.id)}">${escapeHtml(cat.name)}</a></li>`
      )
      .join("");

    container.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo" style="margin-bottom:16px;">
                <img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(cfg.brandName)} — ${escapeHtml(cfg.brandTagline)}" class="footer-logo-img" />
              </a>
              <p style="font-size:0.9rem;color:var(--muted-text);max-width:34ch;margin-bottom:18px;">
                ${escapeHtml(cfg.brandDescription)}
              </p>
              <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="btn btn--instagram btn--sm">
                ${instagramSvg(15)}
                <span>VISIT OUR INSTAGRAM</span>
              </a>
            </div>

            <div>
              <h3 class="footer-heading">Quick Links</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="collection.html">All Collections</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact &amp; Enquiry</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Categories</h3>
              <ul class="footer-links">
                ${categoryLinks}
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Atelier Location</h3>
              <ul class="footer-links">
                <li><strong>${escapeHtml(cfg.brandName)}</strong></li>
                <li>${escapeHtml(cfg.businessLocation)}</li>
                <li>
                  <strong>Instagram:</strong>
                  <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">
                    ${escapeHtml(cfg.instagramHandle)}
                  </a>
                </li>
              </ul>
              <div style="margin-top:14px;">
                <button type="button" class="btn btn--outline btn--sm" data-open-enquiry="Custom Handmade Order">
                  ASK A QUESTION
                </button>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; ${escapeHtml(cfg.copyrightYear)} ${escapeHtml(cfg.brandName)} &mdash; ${escapeHtml(cfg.brandTagline)}.</p>
            <p>${escapeHtml(cfg.businessLocation)} &bull; Handcrafted to Order</p>
          </div>
        </div>
      </footer>
    `;
  }

  /* ------------------------------------------------------------------------
     Shared Enquiry Form Validation & Submission Handler (4 Fields Only)
     ------------------------------------------------------------------------ */
  function attachEnquiryFormHandler(formEl, feedbackEl, ids) {
    if (!formEl || !feedbackEl) return;

    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Clear prior errors
      formEl.querySelectorAll(".form-error-text").forEach((el) => el.remove());
      feedbackEl.className = "form-feedback";
      feedbackEl.innerHTML = "";

      const nameInput = document.getElementById(ids.name);
      const productInput = document.getElementById(ids.product);
      const qtyInput = document.getElementById(ids.quantity);
      const msgInput = document.getElementById(ids.message);

      const fullName = (nameInput?.value || "").trim();
      const product = (productInput?.value || "").trim();
      const qtyVal = (qtyInput?.value || "").trim();
      const qtyNum = Number(qtyVal);
      const message = (msgInput?.value || "").trim();

      let hasError = false;

      function showFieldError(inputEl, text) {
        hasError = true;
        if (!inputEl) return;
        const err = document.createElement("span");
        err.className = "form-error-text";
        err.textContent = text;
        inputEl.parentNode.appendChild(err);
      }

      if (fullName.length < 2) {
        showFieldError(nameInput, "Please enter your full name (at least 2 characters).");
      }
      if (!product) {
        showFieldError(productInput, "Please select a product of interest.");
      }
      if (!qtyVal || Number.isNaN(qtyNum) || qtyNum < 1) {
        showFieldError(qtyInput, "Please enter a valid quantity (1 or more).");
      }
      if (message.length < 5) {
        showFieldError(msgInput, "Please share a short message or custom requirements.");
      }

      if (hasError) return;

      const payload = {
        fullName,
        productOfInterest: product,
        quantityRequired: qtyNum,
        message
      };

      const formattedText = [
        `Hello ${cfg.brandName}!`,
        `Name: ${fullName}`,
        `Product of Interest: ${product}`,
        `Quantity Required: ${qtyNum}`,
        `Message / Custom Requirements: ${message}`
      ].join("\n");

      // If a real backend API endpoint is configured in js/config.js, submit to it
      if (cfg.enquiryEndpoint && cfg.enquiryEndpoint.trim()) {
        try {
          feedbackEl.className = "form-feedback is-visible form-feedback--info";
          feedbackEl.textContent = "Submitting your enquiry...";
          const res = await fetch(cfg.enquiryEndpoint.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error("Submission failed");
          feedbackEl.className = "form-feedback is-visible form-feedback--info";
          feedbackEl.textContent = "Thank you! Your enquiry has been received by our studio.";
          formEl.reset();
        } catch (err) {
          feedbackEl.className = "form-feedback is-visible form-feedback--warn";
          feedbackEl.innerHTML = `
            <strong>Could not deliver enquiry automatically.</strong><br/>
            Please copy your message below and send it to us on Instagram (<a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">${escapeHtml(cfg.instagramHandle)}</a>).
          `;
        }
        return;
      }

      // Static frontend state (no backend configured yet — never falsely claim delivered)
      feedbackEl.className = "form-feedback is-visible form-feedback--warn";
      feedbackEl.innerHTML = `
        <strong>Online form submission is not yet connected to a backend service.</strong><br/>
        Your enquiry details are validated and ready—copy them below and message us directly on Instagram for pricing and custom orders.
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button type="button" class="btn btn--soft btn--sm" data-copy-enquiry>Copy Enquiry Details</button>
          <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="btn btn--instagram btn--sm">
            ${instagramSvg(14)}
            <span>ASK ON INSTAGRAM</span>
          </a>
        </div>
      `;

      const copyBtn = feedbackEl.querySelector("[data-copy-enquiry]");
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard.writeText(formattedText).then(() => {
            copyBtn.textContent = "Copied!";
          });
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Global Modals: Ask a Question Form & Image Lightbox
     ------------------------------------------------------------------------ */
  function injectModals() {
    if (document.getElementById("enquiry-modal-backdrop")) return;

    const modalWrapper = document.createElement("div");
    modalWrapper.innerHTML = `
      <!-- Ask a Question Modal -->
      <div class="modal-backdrop" id="enquiry-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title">
        <div class="modal-dialog">
          <div class="modal-header">
            <div>
              <span class="eyebrow" style="margin-bottom:4px;">${escapeHtml(cfg.brandName)} Atelier</span>
              <h2 id="enquiry-modal-title">Ask a Question</h2>
            </div>
            <button type="button" class="modal-close-btn" id="enquiry-modal-close" aria-label="Close modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <form class="form-grid" id="enquiry-modal-form" novalidate>
            <div class="form-field">
              <label for="enq-name">Full Name *</label>
              <input type="text" id="enq-name" name="fullName" placeholder="Enter your full name" required />
            </div>

            <div class="form-row-2">
              <div class="form-field">
                <label for="enq-product">Product of Interest *</label>
                <select id="enq-product" name="productOfInterest" required>
                  ${getProductOptionsHtml("Custom Handmade Order")}
                </select>
              </div>
              <div class="form-field">
                <label for="enq-qty">Quantity Required *</label>
                <input type="number" id="enq-qty" name="quantity" min="1" value="1" required />
              </div>
            </div>

            <div class="form-field">
              <label for="enq-message">Message / Custom Requirements *</label>
              <textarea id="enq-message" name="message" rows="3" placeholder="Share preferred yarn colors, dimensions, or custom gift notes..." required></textarea>
            </div>

            <div class="form-feedback" id="enq-feedback"></div>

            <div class="modal-actions">
              <button type="submit" class="btn btn--primary" style="flex:1;">Submit Enquiry</button>
              <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="btn btn--instagram">
                ${instagramSvg(15)}
                <span>ASK FOR PRICE</span>
              </a>
              <button type="button" class="btn btn--outline" id="enq-cancel-btn">Close</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div class="modal-backdrop" id="lightbox-backdrop" role="dialog" aria-modal="true" aria-label="Product Image Preview">
        <div class="modal-dialog lightbox-dialog">
          <button type="button" class="modal-close-btn" id="lightbox-close" aria-label="Close preview" style="position:absolute;top:16px;right:16px;z-index:2;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <img src="" alt="" class="lightbox-img" id="lightbox-img" />
          <p class="lightbox-caption" id="lightbox-caption"></p>
        </div>
      </div>
    `;
    document.body.appendChild(modalWrapper);

    const backdrop = document.getElementById("enquiry-modal-backdrop");
    const closeBtn = document.getElementById("enquiry-modal-close");
    const cancelBtn = document.getElementById("enq-cancel-btn");
    const form = document.getElementById("enquiry-modal-form");
    const feedback = document.getElementById("enq-feedback");

    attachEnquiryFormHandler(form, feedback, {
      name: "enq-name",
      product: "enq-product",
      quantity: "enq-qty",
      message: "enq-message"
    });

    function closeEnquiry() {
      backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeEnquiry);
    cancelBtn.addEventListener("click", closeEnquiry);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeEnquiry();
    });

    // Lightbox events
    const lbBackdrop = document.getElementById("lightbox-backdrop");
    const lbClose = document.getElementById("lightbox-close");

    function closeLightbox() {
      lbBackdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    lbClose.addEventListener("click", closeLightbox);
    lbBackdrop.addEventListener("click", (e) => {
      if (e.target === lbBackdrop) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeEnquiry();
        closeLightbox();
      }
    });
  }

  window.openEnquiryModal = function (productName, variationName) {
    const backdrop = document.getElementById("enquiry-modal-backdrop");
    const productSelect = document.getElementById("enq-product");
    const msgInput = document.getElementById("enq-message");
    const feedback = document.getElementById("enq-feedback");
    const form = document.getElementById("enquiry-modal-form");

    if (!backdrop || !productSelect) return;

    form.querySelectorAll(".form-error-text").forEach((el) => el.remove());

    if (productName) {
      const match = Array.from(productSelect.options).find((o) => o.value === productName);
      if (match) productSelect.value = productName;
    }

    if (variationName && msgInput) {
      msgInput.value = `Interested in color/style: ${variationName}. `;
    }

    if (feedback) {
      feedback.className = "form-feedback";
      feedback.innerHTML = "";
    }

    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const nameInput = document.getElementById("enq-name");
    if (nameInput) setTimeout(() => nameInput.focus(), 60);
  };

  window.openLightbox = function (src, caption) {
    const lbBackdrop = document.getElementById("lightbox-backdrop");
    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");
    if (!lbBackdrop || !lbImg) return;

    lbImg.src = src;
    lbImg.alt = caption || "Handmade crochet product";
    lbCaption.textContent = caption || "";
    lbBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  // Delegated click handler for Ask a Question and Lightbox triggers
  document.addEventListener("click", (e) => {
    const askBtn = e.target.closest("[data-open-enquiry]");
    if (askBtn) {
      e.preventDefault();
      const prodName = askBtn.getAttribute("data-open-enquiry");
      const variation = askBtn.getAttribute("data-variation") || "";
      window.openEnquiryModal(prodName, variation);
      return;
    }

    const zoomBtn = e.target.closest("[data-lightbox-src]");
    if (zoomBtn) {
      e.preventDefault();
      const src = zoomBtn.getAttribute("data-lightbox-src");
      const caption = zoomBtn.getAttribute("data-lightbox-caption") || "";
      window.openLightbox(src, caption);
    }
  });

  /* ------------------------------------------------------------------------
     Reusable Product Card Renderer
     ------------------------------------------------------------------------ */
  function renderProductCard(product) {
    const mainImg = (product.images && product.images[0]) || "";
    const badge = product.isNew
      ? `<span class="product-badge">New Creation</span>`
      : product.featured
        ? `<span class="product-badge">Featured</span>`
        : "";

    return `
      <article class="product-card">
        <div class="product-card-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}">
            <img src="${escapeHtml(mainImg)}" alt="${escapeHtml(product.name)}" loading="lazy" />
          </a>
          ${badge}
          <button
            type="button"
            class="product-zoom-btn"
            data-lightbox-src="${escapeHtml(mainImg)}"
            data-lightbox-caption="${escapeHtml(product.name)}"
            aria-label="Zoom image of ${escapeHtml(product.name)}"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="11" y1="8" x2="11" y2="14"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
          </button>
        </div>
        <div class="product-card-body">
          <span class="product-card-category">${escapeHtml(product.categoryLabel)}</span>
          <h3 class="product-card-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a>
          </h3>
          <p class="product-card-desc">${escapeHtml(product.shortDescription)}</p>
          <div class="product-card-actions">
            <a
              href="${escapeHtml(INSTAGRAM_URL)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary btn--sm btn--ask"
            >
              ${instagramSvg(14)}
              <span>ASK FOR PRICE</span>
            </a>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn--soft btn--sm">
              Details
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Page Initializers
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const catMount = document.getElementById("home-categories-grid");
    if (catMount) {
      catMount.innerHTML = catalog.categories
        .map(
          (cat) => `
            <a href="collection.html?category=${encodeURIComponent(cat.id)}" class="category-card">
              <div class="category-card-media">
                <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" />
              </div>
              <div class="category-card-body">
                <div>
                  <h3 class="category-card-title">${escapeHtml(cat.name)}</h3>
                  <p class="category-card-desc">${escapeHtml(cat.description)}</p>
                </div>
                <span class="category-card-link">Explore &rarr;</span>
              </div>
            </a>
          `
        )
        .join("");
    }

    function mountByCategory(mountId, catIds, limit) {
      const el = document.getElementById(mountId);
      if (!el) return;
      const items = catalog.products.filter((p) => catIds.includes(p.category)).slice(0, limit || 4);
      el.innerHTML = items.map(renderProductCard).join("");
    }

    mountByCategory("home-dolls-grid", ["dolls-toys"], 4);
    mountByCategory("home-accessories-grid", ["rings-bands", "hair-accessories"], 4);
    mountByCategory("home-keychains-grid", ["keychains-charms"], 3);
    mountByCategory("home-bags-grid", ["woolen-accessories"], 3);
    mountByCategory("home-flowers-grid", ["home-decor-gifts"], 3);

    const newMount = document.getElementById("home-new-arrivals-grid");
    if (newMount) {
      const arrivals = catalog.products.filter((p) => p.isNew).slice(0, 4);
      newMount.innerHTML = arrivals.map(renderProductCard).join("");
    }

    // Homepage Enquiry Form
    const homeProductSelect = document.getElementById("home-enq-product");
    if (homeProductSelect) {
      homeProductSelect.innerHTML = getProductOptionsHtml("Custom Handmade Order");
    }
    attachEnquiryFormHandler(
      document.getElementById("home-enquiry-form"),
      document.getElementById("home-enq-feedback"),
      {
        name: "home-enq-name",
        product: "home-enq-product",
        quantity: "home-enq-qty",
        message: "home-enq-message"
      }
    );
  }

  function initCollectionPage() {
    const grid = document.getElementById("collection-products-grid");
    const pillsWrap = document.getElementById("collection-filter-pills");
    const searchInput = document.getElementById("collection-search-input");
    const sortSelect = document.getElementById("collection-sort-select");
    const countLabel = document.getElementById("collection-count-label");
    if (!grid || !pillsWrap) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "all";
    let searchQuery = params.get("q") || "";
    let sortBy = "newest";

    if (searchInput && searchQuery) {
      searchInput.value = searchQuery;
    }

    function renderPills() {
      const allPill = `<button type="button" class="filter-pill${activeCategory === "all" ? " is-active" : ""}" data-cat="all">All Creations</button>`;
      const catPills = catalog.categories
        .map(
          (cat) =>
            `<button type="button" class="filter-pill${activeCategory === cat.id ? " is-active" : ""}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.shortName || cat.name)}</button>`
        )
        .join("");
      pillsWrap.innerHTML = allPill + catPills;
    }

    function applyFiltersAndRender() {
      let list = [...catalog.products];

      if (activeCategory !== "all") {
        list = list.filter((p) => p.category === activeCategory);
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      if (sortBy === "newest") {
        list.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      } else if (sortBy === "az") {
        list.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortBy === "za") {
        list.sort((a, b) => b.name.localeCompare(a.name));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} handmade ${list.length === 1 ? "creation" : "creations"}`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3 style="font-size:1.6rem;margin-bottom:8px;">No matching creations found</h3>
            <p style="color:var(--muted-text);margin-bottom:20px;">Try clearing your search or choosing another category, or ask us about a custom order.</p>
            <button type="button" class="btn btn--primary btn--sm" id="reset-filters-btn">Show All Creations</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeCategory = "all";
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            renderPills();
            applyFiltersAndRender();
          });
        }
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join("");
    }

    pillsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-cat");
      renderPills();
      applyFiltersAndRender();
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        applyFiltersAndRender();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        sortBy = e.target.value;
        applyFiltersAndRender();
      });
    }

    renderPills();
    applyFiltersAndRender();
  }

  function initProductPage() {
    const mount = document.getElementById("product-detail-mount");
    const relatedMount = document.getElementById("related-products-grid");
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const product = catalog.products.find((p) => p.id === id) || catalog.products[0];

    if (!product) {
      mount.innerHTML = `<p>Product not found.</p>`;
      return;
    }

    document.title = `${product.name} — ${cfg.brandName}`;

    const breadcrumbProduct = document.getElementById("breadcrumb-product-name");
    const breadcrumbCat = document.getElementById("breadcrumb-category-link");
    if (breadcrumbProduct) breadcrumbProduct.textContent = product.name;
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.categoryLabel;
      breadcrumbCat.href = `collection.html?category=${encodeURIComponent(product.category)}`;
    }

    let selectedVariation =
      product.variations && product.variations.length ? product.variations[0].name : "";

    const thumbsHtml =
      product.images.length > 1
        ? `<div class="detail-thumbs">
            ${product.images
              .map(
                (src, idx) => `
                <button type="button" class="detail-thumb-btn${idx === 0 ? " is-active" : ""}" data-thumb-src="${escapeHtml(src)}" aria-label="View image ${idx + 1}">
                  <img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)} view ${idx + 1}" />
                </button>`
              )
              .join("")}
          </div>`
        : "";

    const swatchesHtml =
      product.variations && product.variations.length
        ? `<div class="swatches-wrap">
            <span class="swatches-label">Available Color / Style Variations: <span id="selected-variation-label">${escapeHtml(selectedVariation)}</span></span>
            <div class="swatches-list" id="detail-swatches-list">
              ${product.variations
                .map(
                  (v, idx) => `
                  <button type="button" class="swatch-chip${idx === 0 ? " is-selected" : ""}" data-variation-name="${escapeHtml(v.name)}">
                    <span class="swatch-dot" style="background-color:${escapeHtml(v.hex)};"></span>
                    <span>${escapeHtml(v.name)}</span>
                  </button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    mount.innerHTML = `
      <div class="product-detail-grid">
        <div>
          <div class="detail-gallery-main" id="detail-main-image-wrap" data-lightbox-src="${escapeHtml(product.images[0])}" data-lightbox-caption="${escapeHtml(product.name)}">
            <img src="${escapeHtml(product.images[0])}" alt="${escapeHtml(product.name)}" id="detail-main-img" />
          </div>
          ${thumbsHtml}
        </div>

        <div>
          <span class="eyebrow">${escapeHtml(product.categoryLabel)}</span>
          <h1 class="detail-title">${escapeHtml(product.name)}</h1>
          <p class="detail-description">${escapeHtml(product.description)}</p>

          <div class="detail-meta-box">
            <div class="detail-meta-row">
              <strong>Handmade Craftsmanship</strong>
              <span>${escapeHtml(product.craftsmanship)}</span>
            </div>
            <div class="detail-meta-row">
              <strong>Materials</strong>
              <span>${escapeHtml(product.materials)}</span>
            </div>
            <div class="detail-meta-row">
              <strong>Dimensions</strong>
              <span>${escapeHtml(product.dimensions)}</span>
            </div>
          </div>

          ${swatchesHtml}

          <div class="detail-actions">
            <a
              href="${escapeHtml(INSTAGRAM_URL)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary"
            >
              ${instagramSvg(16)}
              <span>ASK FOR PRICE</span>
            </a>
            <button
              type="button"
              class="btn btn--outline"
              id="detail-ask-question-btn"
              data-open-enquiry="${escapeHtml(product.name)}"
              data-variation="${escapeHtml(selectedVariation)}"
            >
              ASK A QUESTION
            </button>
          </div>

          <p class="detail-note">
            <strong>Custom Orders Welcome:</strong> Want this creation in a different yarn palette, size, or gift bundle? Click &ldquo;ASK FOR PRICE&rdquo; to message us on Instagram or use &ldquo;ASK A QUESTION&rdquo; below.
          </p>
        </div>
      </div>
    `;

    // Thumbnail switching
    mount.querySelectorAll(".detail-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-thumb-src");
        const mainImg = document.getElementById("detail-main-img");
        const mainWrap = document.getElementById("detail-main-image-wrap");
        if (mainImg) mainImg.src = src;
        if (mainWrap) mainWrap.setAttribute("data-lightbox-src", src);
        mount.querySelectorAll(".detail-thumb-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    // Variation swatch switching
    mount.querySelectorAll(".swatch-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedVariation = chip.getAttribute("data-variation-name");
        const label = document.getElementById("selected-variation-label");
        const askQBtn = document.getElementById("detail-ask-question-btn");
        if (label) label.textContent = selectedVariation;
        if (askQBtn) askQBtn.setAttribute("data-variation", selectedVariation);
        mount.querySelectorAll(".swatch-chip").forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");
      });
    });

    // Product detail inline enquiry form
    const prodSelect = document.getElementById("prod-enq-product");
    if (prodSelect) {
      prodSelect.innerHTML = getProductOptionsHtml(product.name);
    }
    attachEnquiryFormHandler(
      document.getElementById("product-enquiry-form"),
      document.getElementById("prod-enq-feedback"),
      {
        name: "prod-enq-name",
        product: "prod-enq-product",
        quantity: "prod-enq-qty",
        message: "prod-enq-message"
      }
    );

    // Related products
    if (relatedMount) {
      const related = catalog.products
        .filter((p) => p.id !== product.id && p.category === product.category)
        .concat(catalog.products.filter((p) => p.id !== product.id && p.category !== product.category))
        .slice(0, 4);
      relatedMount.innerHTML = related.map(renderProductCard).join("");
    }
  }

  function initContactPage() {
    const productSelect = document.getElementById("c-product");
    if (productSelect) {
      productSelect.innerHTML = getProductOptionsHtml("Custom Handmade Order");
    }

    attachEnquiryFormHandler(
      document.getElementById("contact-page-form"),
      document.getElementById("contact-form-feedback"),
      {
        name: "c-name",
        product: "c-product",
        quantity: "c-qty",
        message: "c-message"
      }
    );
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    injectModals();

    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "collection") initCollectionPage();
    if (page === "product") initProductPage();
    if (page === "contact") initContactPage();
  });
})();
