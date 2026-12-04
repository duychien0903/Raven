/**
 * ♛RAVEN𓅨 JEWELRY — Interactive Storefront Script (ES6+)
 * Cấu hình nhận đơn hàng & đăng ký bản tin qua Google Sheets + Web3Forms Email.
 */

const INTEGRATION_CONFIG = {
  // 1. Dán URL Web App triển khai từ Google Apps Script (xem hướng dẫn trong SETUP-GUIDE.md)
  googleSheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbxjNV_Qqd_57S74NyLqOwmWqO8iChwhYEVvBPVozy7iyhlHW-FrWLdK4EnZx_jZrBgc/exec",
  // 2. Dán Access Key lấy miễn phí tại https://web3forms.com để nhận đơn về Gmail/Email
  web3FormsAccessKey: ""
};

const PRODUCTS = [
  {
    id: "golden-eternity-ring",
    name: "Golden Eternity Ring",
    category: "rings",
    categoryLabel: "Nhẫn — Rings",
    price: 3850000,
    oldPrice: 4400000,
    badge: "Best Seller",
    image: "assets/images/prod-golden-eternity.svg",
    sizes: ["Size 5", "Size 6", "Size 7", "Size 8"],
    description:
      "Thiết kế vòng tròn liền mạch mang biểu tượng gắn kết bền lâu, sắc vàng champagne ấm áp dễ dàng đeo đơn lẻ hoặc xếp lớp."
  },
  {
    id: "diamond-classic-ring",
    name: "Diamond Classic Ring",
    category: "rings",
    categoryLabel: "Nhẫn — Rings",
    price: 6900000,
    oldPrice: null,
    badge: "New",
    image: "assets/images/prod-diamond-classic.svg",
    sizes: ["Size 5", "Size 6", "Size 7", "Size 8"],
    description:
      "Kiểu dáng solitaire kinh điển với đai nhẫn thanh mảnh giúp tôn trọn điểm sáng trung tâm trong mọi góc nhìn."
  },
  {
    id: "pearl-elegance-necklace",
    name: "Pearl Elegance Necklace",
    category: "necklaces",
    categoryLabel: "Dây chuyền — Necklaces",
    price: 4200000,
    oldPrice: 4750000,
    badge: "Best Seller",
    image: "assets/images/prod-pearl-necklace.svg",
    sizes: ["40 cm", "45 cm", "50 cm"],
    description:
      "Dây chuyền mảnh kết hợp mặt ngọc trai tối giản, mang lại nét dịu dàng hiện đại cho trang phục công sở lẫn dạ tiệc."
  },
  {
    id: "golden-heart-necklace",
    name: "Golden Heart Necklace",
    category: "necklaces",
    categoryLabel: "Dây chuyền — Necklaces",
    price: 3450000,
    oldPrice: null,
    badge: "New",
    image: "assets/images/prod-golden-heart.svg",
    sizes: ["40 cm", "45 cm"],
    description:
      "Mặt dây chuyền dáng trái tim tiết chế đường nét, gợi ý tinh tế cho quà tặng kỷ niệm hoặc lễ tình nhân."
  },
  {
    id: "crystal-drop-earrings",
    name: "Crystal Drop Earrings",
    category: "earrings",
    categoryLabel: "Bông tai — Earrings",
    price: 2950000,
    oldPrice: 3350000,
    badge: "New",
    image: "assets/images/prod-crystal-drop.svg",
    sizes: ["Tiêu chuẩn"],
    description:
      "Dáng giọt buông nhẹ chuyển động uyển chuyển theo từng bước đi, bắt sáng tinh tế quanh đường nét gương mặt."
  },
  {
    id: "minimal-gold-bracelet",
    name: "Minimal Gold Bracelet",
    category: "bracelets",
    categoryLabel: "Vòng tay — Bracelets",
    price: 3150000,
    oldPrice: null,
    badge: "Best Seller",
    image: "assets/images/prod-minimal-bracelet.svg",
    sizes: ["15 cm", "16.5 cm", "18 cm"],
    description:
      "Vòng tay bản mảnh với khóa gài ẩn gọn gàng, phù hợp đeo hằng ngày hoặc phối cùng đồng hồ cổ điển."
  },
  {
    id: "royal-diamond-ring",
    name: "Royal Diamond Ring",
    category: "rings",
    categoryLabel: "Nhẫn — Rings",
    price: 8400000,
    oldPrice: 9200000,
    badge: "Best Seller",
    image: "assets/images/prod-royal-diamond.svg",
    sizes: ["Size 5", "Size 6", "Size 7", "Size 8"],
    description:
      "Điểm nhấn nổi bật lấy cảm hứng từ vẻ đẹp hoàng gia đương đại, lý tưởng cho những buổi tiệc tối sang trọng."
  },
  {
    id: "elegant-pearl-earrings",
    name: "Elegant Pearl Earrings",
    category: "earrings",
    categoryLabel: "Bông tai — Earrings",
    price: 2650000,
    oldPrice: null,
    badge: "New",
    image: "assets/images/prod-pearl-earrings.svg",
    sizes: ["Tiêu chuẩn"],
    description:
      "Đôi khuyên tai thanh lịch cân bằng giữa vẻ cổ điển của ngọc trai và phom dáng gọn gàng thời thượng."
  }
];

const GIFT_OCCASIONS = {
  birthday: {
    label: "Gợi ý phù hợp cho dịp Sinh nhật:",
    text: "Pearl Elegance Necklace hoặc Minimal Gold Bracelet — thanh lịch, dễ đeo hằng ngày và vừa vặn nhiều phong cách.",
    category: "necklaces"
  },
  anniversary: {
    label: "Gợi ý phù hợp cho dịp Kỷ niệm:",
    text: "Golden Eternity Ring hoặc Royal Diamond Ring — biểu tượng gắn kết sang trọng cho cột mốc đáng nhớ.",
    category: "rings"
  },
  valentine: {
    label: "Gợi ý phù hợp cho Lễ tình nhân:",
    text: "Golden Heart Necklace hoặc Diamond Classic Ring — lời nhắn dịu dàng được gói ghém trong hộp nhung ♛RAVEN𓅨.",
    category: "necklaces"
  },
  special: {
    label: "Gợi ý cho Quà tặng đặc biệt:",
    text: "Crystal Drop Earrings hoặc Elegant Pearl Earrings — lựa chọn an toàn về kích thước nhưng giàu dấu ấn thẩm mỹ.",
    category: "earrings"
  }
};

const POLICY_CONTENT = {
  shipping: {
    title: "Chính sách giao hàng (Minh họa)",
    paragraphs: [
      "♛RAVEN𓅨 áp dụng quy trình đóng gói 2 lớp kèm hộp quà nhung và túi giấy sang trọng cho mọi đơn hàng.",
      "Đơn hàng demo từ 3.000.000₫ được hỗ trợ miễn phí vận chuyển tiêu chuẩn toàn quốc (thời gian dự kiến 2–4 ngày làm việc)."
    ]
  },
  returns: {
    title: "Chính sách đổi trả (Minh họa)",
    paragraphs: [
      "Hỗ trợ đổi kích thước nhẫn hoặc vòng tay trong vòng 7 ngày kể từ khi nhận hàng nếu sản phẩm còn nguyên trạng và đầy đủ hộp phụ kiện.",
      "Đội ngũ tư vấn luôn sẵn sàng hỗ trợ đo size trước khi xác nhận đơn."
    ]
  },
  privacy: {
    title: "Chính sách bảo mật (Minh họa)",
    paragraphs: [
      "Trong phiên bản giao diện demo này, thông tin giỏ hàng, danh sách yêu thích và tài khoản mẫu chỉ được lưu cục bộ trên trình duyệt của bạn qua localStorage.",
      "Website không thu thập dữ liệu lên máy chủ và không thực hiện giao dịch thanh toán thật."
    ]
  },
  social: {
    title: "Kênh kết nối ♛RAVEN𓅨 (Demo)",
    paragraphs: [
      "Các liên kết mạng xã hội đang ở chế độ minh họa cho bài tập thiết kế website.",
      "Bạn có thể đăng ký email tại mục Bản tin (Newsletter) để xem thông báo phản hồi tương tác."
    ]
  }
};

const STORAGE_KEYS = {
  CART: "raven_demo_cart",
  WISHLIST: "raven_demo_wishlist",
  ACCOUNT: "raven_demo_account"
};

const FREE_SHIPPING_THRESHOLD = 3000000;

const state = {
  activeCategory: "all",
  searchQuery: "",
  sortBy: "featured",
  activeOccasion: "birthday",
  cart: loadFromStorage(STORAGE_KEYS.CART, []),
  wishlist: loadFromStorage(STORAGE_KEYS.WISHLIST, []),
  account: loadFromStorage(STORAGE_KEYS.ACCOUNT, null)
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage ở chế độ riêng tư
  }
}

function formatVND(amount) {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

/* ==========================================================================
   Catalog Filtering, Sorting & Rendering
   ========================================================================== */

function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  let items = PRODUCTS.filter((item) => {
    const matchCategory = state.activeCategory === "all" || item.category === state.activeCategory;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  if (state.sortBy === "price-asc") {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    items = [...items].sort((a, b) => b.price - a.price);
  }
  return items;
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const meta = document.getElementById("results-meta");
  if (!grid || !meta) return;

  const items = getFilteredProducts();
  meta.textContent = `Hiển thị ${items.length} / ${PRODUCTS.length} thiết kế`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p>Không tìm thấy thiết kế phù hợp với từ khóa hoặc bộ lọc hiện tại.</p>
        <button type="button" class="btn btn--dark" id="reset-filters-btn">Xem tất cả sản phẩm</button>
      </div>
    `;
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.activeCategory = "all";
        state.searchQuery = "";
        state.sortBy = "featured";
        syncFilterUI();
        renderProducts();
      });
    }
    return;
  }

  grid.innerHTML = items
    .map((product) => {
      const isWishlisted = state.wishlist.includes(product.id);
      const badgeClass = product.badge === "New" ? "product-badge product-badge--new" : "product-badge";
      const oldPriceHtml = product.oldPrice
        ? `<span class="price-old">${formatVND(product.oldPrice)}</span>`
        : "";

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-card__media">
            <img src="${product.image}" alt="${product.name}" width="800" height="1000" loading="lazy">
            ${product.badge ? `<span class="${badgeClass}">${product.badge}</span>` : ""}
            <button
              type="button"
              class="wishlist-toggle ${isWishlisted ? "is-active" : ""}"
              data-action="toggle-wishlist"
              data-id="${product.id}"
              aria-label="${isWishlisted ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}"
              aria-pressed="${isWishlisted}"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <button type="button" class="product-quick-hover" data-action="quick-view" data-id="${product.id}">
              Xem nhanh chi tiết
            </button>
          </div>
          <div class="product-card__body">
            <span class="product-card__category">${product.categoryLabel}</span>
            <h3 class="product-card__title" data-action="quick-view" data-id="${product.id}">${product.name}</h3>
            <div class="product-card__price">
              <span class="price-current">${formatVND(product.price)}</span>
              ${oldPriceHtml}
            </div>
            <button type="button" class="product-card__add" data-action="add-to-cart" data-id="${product.id}">
              Thêm vào giỏ hàng
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncFilterUI() {
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab.dataset.filter === state.activeCategory;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  const searchInput = document.getElementById("inline-search-input");
  if (searchInput && searchInput.value !== state.searchQuery) {
    searchInput.value = state.searchQuery;
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.value = state.sortBy;
  }
}

function setCategoryAndScroll(category) {
  state.activeCategory = category;
  syncFilterUI();
  renderProducts();
  scrollToSection("#collection");
}

/* ==========================================================================
   Cart & Wishlist State Management
   ========================================================================== */

function addToCart(productId, selectedSize = null, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const size = selectedSize || product.sizes[0];
  const existing = state.cart.find((item) => item.id === productId && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, size, qty });
  }

  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
  showToast(`Đã thêm "${product.name}" (${size}) vào giỏ hàng.`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const exists = state.wishlist.includes(productId);
  if (exists) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast(`Đã bỏ "${product.name}" khỏi danh sách yêu thích.`);
  } else {
    state.wishlist.push(productId);
    showToast(`Đã lưu "${product.name}" vào yêu thích.`);
  }

  saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  renderProducts();
  renderWishlist();
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const countBadge = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");
  const progressText = document.getElementById("shipping-progress-text");
  const progressFill = document.getElementById("shipping-progress-fill");
  if (!container || !countBadge || !totalEl) return;

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  countBadge.textContent = String(totalQty);

  let subtotal = 0;

  if (state.cart.length === 0) {
    container.innerHTML = `<p class="body-text">Giỏ hàng của bạn đang trống. Hãy chọn một thiết kế yêu thích từ bộ sưu tập.</p>`;
  } else {
    container.innerHTML = state.cart
      .map((entry, idx) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return "";
        subtotal += product.price * entry.qty;
        return `
          <div class="drawer-item">
            <img src="${product.image}" alt="${product.name}" width="76" height="95">
            <div class="drawer-item__info">
              <h4>${product.name}</h4>
              <div class="drawer-item__meta">Kích thước: ${entry.size}</div>
              <strong>${formatVND(product.price * entry.qty)}</strong>
              <div class="drawer-item__controls">
                <div class="qty-control">
                  <button type="button" data-cart-qty="${idx}" data-delta="-1" aria-label="Giảm số lượng">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-qty="${idx}" data-delta="1" aria-label="Tăng số lượng">+</button>
                </div>
                <button type="button" class="remove-link" data-cart-remove="${idx}">Xóa</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  totalEl.textContent = formatVND(subtotal);

  if (progressText && progressFill) {
    const ratio = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    progressFill.style.width = `${ratio}%`;
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      progressText.textContent = "Bạn đã đạt mức miễn phí giao hàng toàn quốc (Demo).";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      progressText.textContent = `Thêm ${formatVND(remaining)} để đạt miễn phí giao hàng (Demo).`;
    }
  }
}

function renderWishlist() {
  const container = document.getElementById("wishlist-items-container");
  const badge = document.getElementById("wishlist-count");
  if (!container || !badge) return;

  badge.textContent = String(state.wishlist.length);

  if (state.wishlist.length === 0) {
    container.innerHTML = `<p class="body-text">Chưa có sản phẩm nào trong danh sách yêu thích của bạn.</p>`;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return "";
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" width="76" height="95">
          <div class="drawer-item__info">
            <h4>${product.name}</h4>
            <div class="drawer-item__meta">${product.categoryLabel}</div>
            <strong>${formatVND(product.price)}</strong>
            <div class="drawer-item__controls">
              <button type="button" class="btn btn--dark" style="padding:8px 12px;font-size:11px;" data-wishlist-add="${product.id}">Thêm vào giỏ</button>
              <button type="button" class="remove-link" data-wishlist-remove="${product.id}">Bỏ lưu</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

/* ==========================================================================
   Modals, Drawers & Quick View
   ========================================================================== */

function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("is-open");
  el.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("is-open");
  el.setAttribute("aria-hidden", "true");
  const anyOpen = document.querySelector(".drawer.is-open, .modal.is-open, .mobile-drawer.is-open");
  if (!anyOpen) {
    document.body.classList.remove("no-scroll");
  }
}

function closeAllOverlays() {
  document.querySelectorAll(".drawer.is-open, .modal.is-open, .mobile-drawer.is-open").forEach((el) => {
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
  });
  document.body.classList.remove("no-scroll");
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const target = document.getElementById("quickview-content");
  if (!product || !target) return;

  let selectedSize = product.sizes[0];

  target.innerHTML = `
    <div class="quickview-media">
      <img src="${product.image}" alt="${product.name}" width="800" height="1000">
    </div>
    <div class="quickview-info">
      <span class="eyebrow eyebrow--dark">${product.categoryLabel}</span>
      <h2 id="qv-title">${product.name}</h2>
      <div class="product-card__price">
        <span class="price-current" style="font-size:20px;">${formatVND(product.price)}</span>
        ${product.oldPrice ? `<span class="price-old">${formatVND(product.oldPrice)}</span>` : ""}
      </div>
      <p class="body-text">${product.description}</p>
      <div>
        <strong style="font-size:13px;letter-spacing:0.06em;text-transform:uppercase;">Chọn kích thước (Demo):</strong>
        <div class="size-options" id="qv-size-options">
          ${product.sizes
            .map(
              (size, i) =>
                `<button type="button" class="size-pill ${i === 0 ? "is-active" : ""}" data-size="${size}">${size}</button>`
            )
            .join("")}
        </div>
      </div>
      <div style="display:grid;gap:10px;">
        <button type="button" class="btn btn--gold btn--full" id="qv-add-btn">Thêm vào giỏ hàng</button>
        <button type="button" class="btn btn--dark btn--full" id="qv-wishlist-btn">
          ${state.wishlist.includes(product.id) ? "Đã lưu trong Yêu thích" : "Lưu vào Yêu thích"}
        </button>
      </div>
      <p class="demo-note">Dữ liệu sản phẩm minh họa cho giao diện ♛RAVEN𓅨 JEWELRY.</p>
    </div>
  `;

  target.querySelectorAll(".size-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      target.querySelectorAll(".size-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedSize = btn.dataset.size;
    });
  });

  document.getElementById("qv-add-btn").addEventListener("click", () => {
    addToCart(product.id, selectedSize, 1);
    closeOverlay("quickview-modal");
    openOverlay("cart-drawer");
  });

  document.getElementById("qv-wishlist-btn").addEventListener("click", (e) => {
    toggleWishlist(product.id);
    e.currentTarget.textContent = state.wishlist.includes(product.id)
      ? "Đã lưu trong Yêu thích"
      : "Lưu vào Yêu thích";
  });

  openOverlay("quickview-modal");
}

function renderSearchModalResults(keyword = "") {
  const list = document.getElementById("modal-search-results");
  if (!list) return;
  const q = keyword.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    list.innerHTML = `<p class="body-text">Không có sản phẩm nào khớp với "${keyword}".</p>`;
    return;
  }

  list.innerHTML = matches
    .map(
      (p) => `
      <div class="search-result-row" data-search-pick="${p.id}" role="button" tabindex="0">
        <div class="search-result-row__left">
          <img src="${p.image}" alt="${p.name}" width="48" height="60">
          <div>
            <strong>${p.name}</strong>
            <div style="font-size:12px;color:#777;">${p.categoryLabel}</div>
          </div>
        </div>
        <span style="font-weight:600;">${formatVND(p.price)}</span>
      </div>
    `
    )
    .join("");
}

function openPolicyModal(key) {
  const data = POLICY_CONTENT[key];
  const titleEl = document.getElementById("policy-modal-title");
  const bodyEl = document.getElementById("policy-modal-body");
  if (!data || !titleEl || !bodyEl) return;

  titleEl.textContent = data.title;
  bodyEl.innerHTML = data.paragraphs.map((p) => `<p class="body-text">${p}</p>`).join("");
  openOverlay("policy-modal");
}

/* ==========================================================================
   External Integrations (Google Sheets & Web3Forms)
   ========================================================================== */

async function sendToGoogleSheets(payload) {
  const url = INTEGRATION_CONFIG.googleSheetsWebAppUrl.trim();
  if (!url) return null;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Google Sheets HTTP ${response.status}`);
  }
  return "Google Sheets";
}

async function sendToWeb3Forms(subject, fields) {
  const accessKey = INTEGRATION_CONFIG.web3FormsAccessKey.trim();
  if (!accessKey) return null;

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject,
      from_name: "♛RAVEN𓅨 JEWELRY",
      ...fields
    })
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Web3Forms error");
  }
  return "Email (Web3Forms)";
}

async function dispatchSubmission(sheetsPayload, emailSubject, emailFields) {
  const hasSheets = Boolean(INTEGRATION_CONFIG.googleSheetsWebAppUrl.trim());
  const hasEmail = Boolean(INTEGRATION_CONFIG.web3FormsAccessKey.trim());

  if (!hasSheets && !hasEmail) {
    console.info("[♛RAVEN𓅨 Demo Submission]", { sheetsPayload, emailSubject, emailFields });
    return { mode: "demo", channels: [] };
  }

  const tasks = [];
  if (hasSheets) tasks.push(sendToGoogleSheets(sheetsPayload));
  if (hasEmail) tasks.push(sendToWeb3Forms(emailSubject, emailFields));

  const results = await Promise.allSettled(tasks);
  const succeeded = results
    .filter((r) => r.status === "fulfilled" && r.value)
    .map((r) => r.value);

  if (succeeded.length === 0) {
    const firstErr = results.find((r) => r.status === "rejected");
    throw new Error(firstErr?.reason?.message || "Không thể kết nối máy chủ gửi dữ liệu.");
  }

  return { mode: "live", channels: succeeded };
}

/* ==========================================================================
   Navigation, Scroll Reveal & Forms
   ========================================================================== */

function scrollToSection(hash) {
  if (!hash || !hash.startsWith("#")) return;
  const target = document.querySelector(hash);
  if (!target) return;
  const headerHeight = document.getElementById("site-header")?.offsetHeight || 76;
  const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 2;
  window.scrollTo({ top, behavior: "smooth" });
}

function initScrollEffects() {
  const header = document.getElementById("site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
}

function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  const input = document.getElementById("newsletter-email");
  const feedback = document.getElementById("newsletter-feedback");
  const submitBtn = form?.querySelector('button[type="submit"]');
  if (!form || !input || !feedback || !submitBtn) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = input.value.trim();
    feedback.className = "newsletter-feedback";

    if (!emailRegex.test(email)) {
      feedback.textContent = "Vui lòng nhập địa chỉ email hợp lệ (ví dụ: ten@domain.com).";
      feedback.classList.add("is-error");
      input.focus();
      return;
    }

    const originalLabel = submitBtn.textContent;
    submitBtn.classList.add("is-loading");
    submitBtn.textContent = "Đang gửi...";

    try {
      const nowIso = new Date().toLocaleString("vi-VN");
      const result = await dispatchSubmission(
        {
          recordType: "newsletter",
          timestamp: nowIso,
          email,
          source: "♛RAVEN𓅨 Landing Page Newsletter"
        },
        `[♛RAVEN𓅨] Đăng ký bản tin mới: ${email}`,
        {
          "Loại biểu mẫu": "Đăng ký bản tin (Newsletter)",
          "Email khách hàng": email,
          "Thời gian": nowIso
        }
      );

      feedback.classList.add("is-success");
      if (result.mode === "live") {
        feedback.textContent = `Cảm ơn ${email} đã đăng ký nhận tin! Dữ liệu đã gửi tới: ${result.channels.join(" & ")}.`;
        showToast("Đăng ký nhận bản tin ♛RAVEN𓅨 thành công.");
      } else {
        feedback.textContent = `Cảm ơn ${email} đã đăng ký (Chế độ demo — hãy điền URL/Key trong script.js để nhận dữ liệu thật).`;
        showToast("Đã ghi nhận email ở chế độ demo.");
      }
      form.reset();
    } catch (err) {
      feedback.classList.add("is-error");
      feedback.textContent = `Gửi thất bại: ${err.message}. Vui lòng thử lại sau.`;
      showToast("Không thể gửi đăng ký bản tin.");
    } finally {
      submitBtn.classList.remove("is-loading");
      submitBtn.textContent = originalLabel;
    }
  });
}

function getCartBreakdown() {
  let subtotal = 0;
  const detailedItems = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return null;
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;
      return {
        id: product.id,
        name: product.name,
        size: entry.size,
        qty: entry.qty,
        unitPrice: product.price,
        lineTotal
      };
    })
    .filter(Boolean);

  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 35000;
  return {
    items: detailedItems,
    subtotal,
    shippingFee,
    grandTotal: subtotal + shippingFee
  };
}

function renderCheckoutSummary() {
  const listEl = document.getElementById("checkout-summary-items");
  const subtotalEl = document.getElementById("checkout-subtotal");
  const shippingEl = document.getElementById("checkout-shipping");
  const grandTotalEl = document.getElementById("checkout-grand-total");
  if (!listEl || !subtotalEl || !shippingEl || !grandTotalEl) return;

  const { items, subtotal, shippingFee, grandTotal } = getCartBreakdown();

  if (items.length === 0) {
    listEl.innerHTML = `<p class="body-text" style="margin:0;">Giỏ hàng hiện đang trống.</p>`;
  } else {
    listEl.innerHTML = items
      .map(
        (item) => `
        <div class="checkout-summary__item">
          <div>
            <strong>${item.name}</strong>
            <small>${item.size} &times; ${item.qty}</small>
          </div>
          <span>${formatVND(item.lineTotal)}</span>
        </div>
      `
      )
      .join("");
  }

  subtotalEl.textContent = formatVND(subtotal);
  shippingEl.textContent = shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee);
  grandTotalEl.textContent = formatVND(grandTotal);
}

function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước.");
    return;
  }

  renderCheckoutSummary();

  const feedback = document.getElementById("checkout-feedback");
  if (feedback) {
    feedback.textContent = "";
    feedback.className = "newsletter-feedback";
  }

  const nameInput = document.getElementById("checkout-name");
  const emailInput = document.getElementById("checkout-email");
  if (state.account) {
    if (nameInput && !nameInput.value) nameInput.value = state.account.name || "";
    if (emailInput && !emailInput.value) emailInput.value = state.account.email || "";
  }

  closeOverlay("cart-drawer");
  openOverlay("checkout-modal");
  setTimeout(() => nameInput?.focus(), 60);
}

function initCheckoutForm() {
  const form = document.getElementById("checkout-form");
  const submitBtn = document.getElementById("checkout-submit-btn");
  const feedback = document.getElementById("checkout-feedback");
  if (!form || !submitBtn || !feedback) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^(0|\+84)[0-9]{8,10}$/;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    feedback.className = "newsletter-feedback";

    const { items, subtotal, shippingFee, grandTotal } = getCartBreakdown();
    if (items.length === 0) {
      feedback.classList.add("is-error");
      feedback.textContent = "Giỏ hàng đang trống, không thể gửi đơn.";
      return;
    }

    const name = document.getElementById("checkout-name")?.value.trim() || "";
    const rawPhone = document.getElementById("checkout-phone")?.value.trim() || "";
    const normalizedPhone = rawPhone.replace(/[\s.-]/g, "");
    const email = document.getElementById("checkout-email")?.value.trim() || "";
    const address = document.getElementById("checkout-address")?.value.trim() || "";
    const note = document.getElementById("checkout-note")?.value.trim() || "";
    const giftWrap = Boolean(document.getElementById("checkout-gift-wrap")?.checked);

    if (name.length < 2) {
      feedback.classList.add("is-error");
      feedback.textContent = "Vui lòng nhập họ và tên đầy đủ.";
      return;
    }
    if (!phoneRegex.test(normalizedPhone)) {
      feedback.classList.add("is-error");
      feedback.textContent = "Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0901234567).";
      return;
    }
    if (!emailRegex.test(email)) {
      feedback.classList.add("is-error");
      feedback.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
      return;
    }
    if (address.length < 6) {
      feedback.classList.add("is-error");
      feedback.textContent = "Vui lòng nhập địa chỉ giao hàng chi tiết.";
      return;
    }

    const orderCode = `LX-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowDisplay = new Date().toLocaleString("vi-VN");
    const itemsText = items
      .map((i) => `${i.qty}x ${i.name} (${i.size}) — ${formatVND(i.lineTotal)}`)
      .join("\n");

    const originalLabel = submitBtn.textContent;
    submitBtn.classList.add("is-loading");
    submitBtn.textContent = "Đang gửi đơn hàng...";

    try {
      const result = await dispatchSubmission(
        {
          recordType: "order",
          orderCode,
          timestamp: nowDisplay,
          customerName: name,
          phone: normalizedPhone,
          email,
          address,
          giftWrap: giftWrap ? "Có" : "Không",
          note,
          itemsText,
          subtotal,
          shippingFee,
          grandTotal
        },
        `[♛RAVEN𓅨] Đơn hàng mới ${orderCode} — ${name} (${formatVND(grandTotal)})`,
        {
          "Mã đơn hàng": orderCode,
          "Thời gian": nowDisplay,
          "Khách hàng": name,
          "Số điện thoại": normalizedPhone,
          "Email": email,
          "Địa chỉ giao hàng": address,
          "Đóng gói hộp quà": giftWrap ? "Có (Miễn phí)" : "Không",
          "Ghi chú": note || "Không có",
          "Chi tiết sản phẩm": itemsText,
          "Tạm tính": formatVND(subtotal),
          "Phí vận chuyển": shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee),
          "Tổng cộng": formatVND(grandTotal)
        }
      );

      state.cart = [];
      saveToStorage(STORAGE_KEYS.CART, state.cart);
      renderCart();
      renderCheckoutSummary();
      form.reset();

      feedback.classList.add("is-success");
      if (result.mode === "live") {
        feedback.textContent = `Đặt hàng thành công! Mã đơn ${orderCode} đã được gửi tới: ${result.channels.join(" & ")}.`;
        showToast(`Đã gửi đơn hàng ${orderCode} thành công.`);
      } else {
        feedback.textContent = `Đã ghi nhận đơn ${orderCode} (Chế độ demo — điền URL/Key trong script.js để nhận đơn thật về Google Sheets & Email).`;
        showToast(`Đơn hàng ${orderCode} đã ghi nhận (Demo).`);
      }
    } catch (err) {
      feedback.classList.add("is-error");
      feedback.textContent = `Không thể gửi đơn: ${err.message}. Giỏ hàng của bạn vẫn được giữ nguyên.`;
      showToast("Gửi đơn hàng thất bại, vui lòng thử lại.");
    } finally {
      submitBtn.classList.remove("is-loading");
      submitBtn.textContent = originalLabel;
    }
  });
}

function initAccountDemo() {
  const form = document.getElementById("account-demo-form");
  const nameInput = document.getElementById("account-name-input");
  const emailInput = document.getElementById("account-email-input");
  const feedback = document.getElementById("account-feedback");
  if (!form || !nameInput || !emailInput || !feedback) return;

  if (state.account) {
    nameInput.value = state.account.name || "";
    emailInput.value = state.account.email || "";
    feedback.textContent = `Đang hiển thị hồ sơ mẫu: ${state.account.name}`;
    feedback.classList.add("is-success");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      feedback.className = "newsletter-feedback is-error";
      feedback.textContent = "Vui lòng nhập đầy đủ họ tên và email hợp lệ.";
      return;
    }

    state.account = { name, email };
    saveToStorage(STORAGE_KEYS.ACCOUNT, state.account);
    feedback.className = "newsletter-feedback is-success";
    feedback.textContent = `Xin chào ${name}, thông tin demo đã được lưu trên trình duyệt.`;
    showToast(`Đã cập nhật tài khoản mẫu: ${name}`);
  });
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */

function bindEvents() {
  // Smooth anchor scrolling & category navigation links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const navCat = link.dataset.navCategory || link.dataset.categoryTrigger;
      if (navCat) {
        e.preventDefault();
        setCategoryAndScroll(navCat);
        return;
      }
      if (href && href.length > 1) {
        e.preventDefault();
        scrollToSection(href);
      }
    });
  });

  // Filter tabs
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeCategory = tab.dataset.filter;
      syncFilterUI();
      renderProducts();
    });
  });

  // Inline search & sort
  const inlineSearch = document.getElementById("inline-search-input");
  if (inlineSearch) {
    inlineSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });
  }

  // Product grid delegated actions
  const productGrid = document.getElementById("product-grid");
  if (productGrid) {
    productGrid.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const { action, id } = actionEl.dataset;
      if (action === "add-to-cart") addToCart(id);
      if (action === "toggle-wishlist") toggleWishlist(id);
      if (action === "quick-view") openQuickView(id);
    });
  }

  // Review product links
  document.querySelectorAll("[data-quickview-id]").forEach((btn) => {
    btn.addEventListener("click", () => openQuickView(btn.dataset.quickviewId));
  });

  // Special Collection CTA
  const goldenCta = document.getElementById("golden-cta-btn");
  if (goldenCta) {
    goldenCta.addEventListener("click", (e) => {
      e.preventDefault();
      state.activeCategory = "all";
      state.searchQuery = "Gold";
      syncFilterUI();
      renderProducts();
      scrollToSection("#collection");
    });
  }

  // Gift occasion pills & CTA
  const giftBox = document.getElementById("gift-suggestion-box");
  document.querySelectorAll(".occasion-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".occasion-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      state.activeOccasion = pill.dataset.occasion;
      const info = GIFT_OCCASIONS[state.activeOccasion];
      if (giftBox && info) {
        giftBox.innerHTML = `
          <span class="gift-suggestion-box__label">${info.label}</span>
          <p class="gift-suggestion-box__text">${info.text}</p>
        `;
      }
    });
  });

  const giftCta = document.getElementById("gift-cta-btn");
  if (giftCta) {
    giftCta.addEventListener("click", (e) => {
      e.preventDefault();
      const info = GIFT_OCCASIONS[state.activeOccasion] || GIFT_OCCASIONS.birthday;
      setCategoryAndScroll(info.category);
    });
  }

  // Header buttons
  document.getElementById("open-cart-btn")?.addEventListener("click", () => openOverlay("cart-drawer"));
  document.getElementById("open-wishlist-btn")?.addEventListener("click", () => openOverlay("wishlist-drawer"));
  document.getElementById("open-account-btn")?.addEventListener("click", () => openOverlay("account-modal"));
  document.getElementById("open-search-btn")?.addEventListener("click", () => {
    renderSearchModalResults("");
    openOverlay("search-modal");
    setTimeout(() => document.getElementById("modal-search-input")?.focus(), 50);
  });

  // Modal Search live filter & selection
  document.getElementById("modal-search-input")?.addEventListener("input", (e) => {
    renderSearchModalResults(e.target.value);
  });

  document.getElementById("modal-search-results")?.addEventListener("click", (e) => {
    const row = e.target.closest("[data-search-pick]");
    if (!row) return;
    closeOverlay("search-modal");
    openQuickView(row.dataset.searchPick);
  });

  // Cart drawer actions
  document.getElementById("cart-items-container")?.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-cart-qty]");
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.cartQty), Number(qtyBtn.dataset.delta));
      return;
    }
    const removeBtn = e.target.closest("[data-cart-remove]");
    if (removeBtn) {
      removeFromCart(Number(removeBtn.dataset.cartRemove));
    }
  });

  document.getElementById("demo-checkout-btn")?.addEventListener("click", () => {
    openCheckoutModal();
  });

  // Wishlist drawer actions
  document.getElementById("wishlist-items-container")?.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-wishlist-add]");
    if (addBtn) {
      addToCart(addBtn.dataset.wishlistAdd);
      return;
    }
    const removeBtn = e.target.closest("[data-wishlist-remove]");
    if (removeBtn) {
      toggleWishlist(removeBtn.dataset.wishlistRemove);
    }
  });

  // Mobile drawer
  document.getElementById("mobile-menu-toggle")?.addEventListener("click", () => openOverlay("mobile-drawer"));
  document.querySelectorAll("[data-close-mobile]").forEach((el) => {
    el.addEventListener("click", () => closeOverlay("mobile-drawer"));
  });

  // Generic close triggers
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => closeOverlay(el.dataset.closeDrawer));
  });
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeOverlay(el.dataset.closeModal));
  });

  // Policy triggers
  document.querySelectorAll("[data-policy-trigger]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openPolicyModal(el.dataset.policyTrigger);
    });
  });

  // Escape key closes modals/drawers
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllOverlays();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  renderWishlist();
  initScrollEffects();
  initNewsletter();
  initAccountDemo();
  initCheckoutForm();
  bindEvents();
});
