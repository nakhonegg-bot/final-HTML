// --- Price Formatter (native LAK) ---
function formatKip(amount) {
  return Math.round(amount).toLocaleString('en-US') + ' ກີບ';
}

// --- Product Data (prices in LAK) ---
const products = [
  {
    id: 1,
    name: "Canon EOS R6",
    category: "ກ້ອງ Mirrorless",
    filterGroup: "camera",
    price: 54500000,
    desc: "Full-frame CMOS, 20fps, 4K video, Dual DIGIC X processor.",
    image: "https://cdn.media.amplience.net/i/canon/eos-r6-rf24-105mm-f4_7.1_is_stm_front-on_square_6412568cc0e7484b96bd55e43069a56c"
  },
  {
    id: 2,
    name: "Sony A7 IV",
    category: "ກ້ອງ Mirrorless",
    filterGroup: "camera",
    price: 61000000,
    desc: "33MP BSI sensor, 4K 60p, real-time eye AF, 10fps continuous.",
    image: "https://d1ncau8tqf99kp.cloudfront.net/converted/92650_original_local_1200x1050_v3_converted.webp"
  },
  {
    id: 3,
    name: "DJI RS4 Gimbal",
    category: "ອຸປະກອນຄວາມໝັ້ນຄົງ",
    filterGroup: "accessories",
    price: 8250000,
    desc: "3-axis stabilization, 3kg payload, 12hr battery, OLED touchscreen.",
    image: "https://www-cdn.djiits.com/dps/217e4161ba59686dd4b0ef051abb3344@origin.png"
  },
  {
    id: 4,
    name: "Sigma 24-70mm f/2.8",
    category: "ເລນກ້ອງ",
    filterGroup: "lens",
    price: 28300000,
    desc: "DG DN Art lens, fast AF, 9-blade aperture, dust/splash resistant.",
    image: "https://www.sigma-global.com/en/news/images/24_70_28_dgdn_ii_a024_news_2.png"
  },
  {
    id: 5,
    name: "Rode VideoMic Pro",
    category: "ອຸປະກອນສຽງ",
    filterGroup: "accessories",
    price: 5430000,
    desc: "Directional condenser, ultra-low noise, Rycote Lyre suspension.",
    image: "https://edge.rode.com/images/page/129/modules/4104/R%C3%98DE_VideoMic_Pro_3_QUARTER_LEFT_FRONT-1080x1080-rgb.png"
  },
  {
    id: 6,
    name: "Godox Softbox Kit",
    category: "ໄຟສະຕູດິໂອ",
    filterGroup: "accessories",
    price: 4120000,
    desc: "60×90cm softbox, 200W daylight LED, Bowens mount, portable.",
    image: "https://www.godox.com/static/upload/image/20250508/1746698214165237.png"
  },
  {
    id: 7,
    name: "Sony FE 85mm f/1.4",
    category: "ເລນກ້ອງ",
    filterGroup: "lens",
    price: 39200000,
    desc: "Portrait prime lens, GM optical design, bokeh, fast precise AF.",
    image: "https://sonyimages.blob.core.windows.net/productr/large/SEL85F14GM.SYX_0.png"
  },
  {
    id: 8,
    name: "DJI Mini 4 Pro",
    category: "ໂດຣນ",
    filterGroup: "camera",
    price: 16550000,
    desc: "4K/60fps drone, omnidirectional obstacle sensing, 34min flight time.",
    image: "https://se-cdn.djiits.com/tpc/uploads/spu/cover/43a1010b1534f4cb708ebe3ff40e2645@ultra.png"
  },
  {
    id: 9,
    name: "SanDisk 1TB SSD",
    category: "ອຸປະກອນເກັບຂໍ້ມູນ",
    filterGroup: "accessories",
    price: 2800000,
    desc: "Portable NVMe SSD, 2000MB/s read speed, USB-C, rugged design.",
    image: "https://www.sandisk.com/content/dam/store/en-us/assets/products/portable/extreme-pro-usb-3-1-ssd/gallery/extreme-pro-usb-3-1-ssd-right.png.wdthumb.1280.1280.png"
  },
  {
    id: 10,
    name: "Manfrotto Tripod 055",
    category: "ຂາຕັ້ງກ້ອງ",
    filterGroup: "accessories",
    price: 7600000,
    desc: "Aluminium 3-section tripod, 90° centre column, 9kg load, ball head.",
    image: "https://cdn11.bigcommerce.com/s-e9bd7/products/47129/images/73953/photo-tripod-kit-manfrotto-055-mk055cxpro4bhqr__76236.1718027341.370.370.png?c=2"
  },
  {
    id: 11,
    name: "Canon RF 50mm f/1.2",
    category: "ເລນກ້ອງ",
    filterGroup: "lens",
    price: 50100000,
    desc: "Ultra-fast prime, stunning bokeh, weather-sealed, L-series glass.",
    image: "https://th.canon/media/image/2018/09/05/04f92fafc7944b94a1f30d38920ee421_RF50mm+f1.2L+USM.png"
  },
  {
    id: 12,
    name: "Elgato Key Light",
    category: "ໄຟສະຕູດິໂອ",
    filterGroup: "accessories",
    price: 4340000,
    desc: "80W professional LED, app-controlled, 2800-7000K, desk mount.",
    image: "https://www.scan.co.uk/images/infopages/elgato/keylightair/topimg.png"
  }
];

// --- Coupon Codes ---
const COUPONS = { 'LAO2026': 5, 'STUDIO': 10 };

// --- State ---
let basket = [];
let appliedCoupon = null;
let discountPercent = 0;
let activeFilter = 'all';
let searchQuery = '';

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  generateStars();
  generateParticles();
  renderProducts();
  renderUI();
  initScrollReveal();
  initHeaderScroll();
});

// --- Background Effects ---
function generateStars() {
  const container = document.getElementById('bgStars');
  if (!container) return;
  for (let i = 0; i < 120; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    star.style.cssText = `
      width:${size}px;height:${size}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 4 + 2}s;
      animation-delay:${Math.random() * 5}s;
    `;
    container.appendChild(star);
  }
}

function generateParticles() {
  const container = document.getElementById('bgParticles');
  if (!container) return;
  const colors = ['#2FA084','#6FCF97','#00e5ff','#8b5cf6','#f472b6','#60a5fa'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random() * 100}%;
      background:${color};
      box-shadow:0 0 ${size * 3}px ${color};
      animation-duration:${Math.random() * 15 + 10}s;
      animation-delay:${Math.random() * 15}s;
    `;
    container.appendChild(p);
  }
}

// --- Scroll Reveal ---
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('revealed'), idx * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

// --- Header Scroll Effect ---
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// --- Search ---
function handleSearch(val) {
  searchQuery = val.trim().toLowerCase();
  const clearBtn = document.getElementById('searchClear');
  if (clearBtn) clearBtn.classList.toggle('visible', searchQuery.length > 0);
  applyFilters();
}

function clearSearch() {
  const input = document.getElementById('searchInput');
  if (input) { input.value = ''; input.focus(); }
  handleSearch('');
}

// --- Category Filter ---
function filterCategory(group, btn) {
  activeFilter = group;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
}

// --- Combined filter + search logic ---
function applyFilters() {
  const cards = document.querySelectorAll('.product-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const cardGroup = card.dataset.group;
    const cardName  = card.dataset.name || '';
    const matchCat  = activeFilter === 'all' || cardGroup === activeFilter;
    const matchSrch = !searchQuery || cardName.includes(searchQuery);
    const show = matchCat && matchSrch;

    if (show) {
      card.classList.remove('hidden');
      card.classList.remove('fade-in');
      void card.offsetWidth;
      card.classList.add('fade-in');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  let noMsg = document.getElementById('noResultsMsg');
  if (visibleCount === 0) {
    if (!noMsg) {
      noMsg = document.createElement('div');
      noMsg.id = 'noResultsMsg';
      noMsg.className = 'no-results-msg';
      noMsg.innerHTML = '<div style="font-size:2rem;opacity:0.3;">🔭</div><p>ບໍ່ພົບສິນຄ້າທີ່ຄົ້ນຫາ</p>';
      document.getElementById('productsGrid').appendChild(noMsg);
    }
    noMsg.style.display = 'block';
  } else if (noMsg) {
    noMsg.style.display = 'none';
  }
}

// --- Render Products Grid ---
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map((p, i) => `
    <div class="product-card fade-in scroll-reveal"
         data-id="${p.id}"
         data-group="${p.filterGroup}"
         data-name="${p.name.toLowerCase()} ${p.category.toLowerCase()}"
         style="animation-delay:${i * 0.06}s">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        <div class="product-badge">${p.filterGroup.toUpperCase()}</div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <span class="product-price">${formatKip(p.price)}</span>
          <button class="btn-add" onclick="addToCart(${p.id})">+ ເພີ່ມລົງກະຕ່າ</button>
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.product-card.scroll-reveal').forEach(el => observer.observe(el));
  }, 100);
}

// --- Cart ---
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = basket.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    basket.push({ ...product, qty: 1 });
  }
  renderUI();
  showToast(`✓ ${product.name} ເພີ່ມລົງກະຕ່າແລ້ວ`);
}

function removeFromCart(id) {
  basket = basket.filter(item => item.id !== id);
  renderUI();
}

// --- Totals (native LAK) ---
function getSubtotal() {
  return basket.reduce((sum, item) => sum + item.price * item.qty, 0);
}
function getTotal() {
  const sub = getSubtotal();
  return discountPercent > 0 ? sub * (1 - discountPercent / 100) : sub;
}

// --- Coupon (page-level, syncs with modal) ---
function applyCoupon() {
  const code = (document.getElementById('couponInput')?.value || '').trim().toUpperCase();
  _applyCode(code, 'couponMsg');
  renderUI();
}

function applyCouponModal() {
  const code = (document.getElementById('modalCouponInput')?.value || '').trim().toUpperCase();
  _applyCode(code, 'modalCouponMsg');
  renderUI();
  renderModalSummary();
}

function _applyCode(code, msgId) {
  const msgEl = document.getElementById(msgId);
  if (!msgEl) return;
  if (COUPONS[code]) {
    appliedCoupon = code;
    discountPercent = COUPONS[code];
    msgEl.textContent = `✓ ໃຊ້ໂຄດ ${code} ຫຼຸດ ${discountPercent}% ສຳເລັດ!`;
    msgEl.className = 'coupon-msg success';
    showToast(`🎉 ສ່ວນຫຼຸດ ${discountPercent}% ຖືກນຳໃຊ້ແລ້ວ`);
  } else {
    appliedCoupon = null;
    discountPercent = 0;
    msgEl.textContent = '✕ ລະຫັດບໍ່ຖືກຕ້ອງ ກະລຸນາລອງໃໝ່';
    msgEl.className = 'coupon-msg error';
  }
}

// --- Render UI ---
function renderUI() {
  renderCartSidebar();
  renderOrderSummary();
  updateCartCount();
}

function renderCartSidebar() {
  const cartItems  = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal  = document.getElementById('cartTotal');
  const discRow    = document.getElementById('cartDiscountRow');

  if (basket.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">ກະຕ່າຊື້ເຄື່ອງຫວ່າງ</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartItems.innerHTML = basket.map(item => `
    <div class="cart-item">
      <div class="cart-item-thumb">
        <img src="${item.image}" alt="${item.name}"/>
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">${formatKip(item.price * item.qty)}</p>
        <p class="cart-item-qty">ຈຳນວນ: ${item.qty}</p>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="ລຶບ">✕</button>
    </div>
  `).join('');

  const sub = getSubtotal();
  if (discountPercent > 0 && discRow) {
    discRow.style.display = 'flex';
    discRow.innerHTML = `<span>ສ່ວນຫຼຸດ (${discountPercent}%)</span><span>-${formatKip(sub * discountPercent / 100)}</span>`;
  } else if (discRow) {
    discRow.style.display = 'none';
  }

  cartTotal.textContent = formatKip(getTotal());
  cartFooter.style.display = 'block';
}

function renderOrderSummary() {
  const summary = document.getElementById('orderSummary');
  if (!summary) return;
  if (basket.length === 0) {
    summary.innerHTML = '<p class="empty-order">ຍັງບໍ່ມີສິນຄ້າໃນກະຕ່າ</p>';
    return;
  }

  const sub = getSubtotal();
  const discHTML = discountPercent > 0
    ? `<div class="summary-item discount-row">
        <span class="summary-item-name">ສ່ວນຫຼຸດ ${discountPercent}% (${appliedCoupon})</span>
        <span class="summary-item-price disc">-${formatKip(sub * discountPercent / 100)}</span>
       </div>`
    : '';

  const itemsHTML = basket.map(item => `
    <div class="summary-item">
      <span class="summary-item-name">${item.name} × ${item.qty}</span>
      <span class="summary-item-price">${formatKip(item.price * item.qty)}</span>
    </div>
  `).join('');

  summary.innerHTML = `
    ${itemsHTML}
    ${discHTML}
    <div class="summary-item">
      <span class="summary-item-name">ຄ່າຈັດສົ່ງ</span>
      <span class="summary-item-price" style="color:#6FCF97">ຟຣີ</span>
    </div>
    <div class="summary-total">
      <span>ຍອດລວມທັງໝົດ</span>
      <span>${formatKip(getTotal())}</span>
    </div>
  `;
}

function updateCartCount() {
  const count = basket.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartCount');
  const label = document.getElementById('cartCountLabel');
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
  if (label) label.style.display = count > 0 ? 'inline' : 'none';
}

// --- Cart Toggle ---
function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
}

// ============================================================
// CHECKOUT MODAL
// ============================================================

function openCheckoutModal() {
  if (basket.length === 0) {
    showToast('⚠️ ກະຕ່າຊື້ເຄື່ອງຫວ່າງ ກະລຸນາເພີ່ມສິນຄ້າ');
    return;
  }
  // Close cart sidebar if open
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');

  renderModalSummary();
  document.getElementById('checkoutModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('checkoutModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOnBackdrop(e) {
  if (e.target === document.getElementById('checkoutModal')) closeModal();
}

function renderModalSummary() {
  const el = document.getElementById('modalOrderSummary');
  if (!el) return;

  if (basket.length === 0) {
    el.innerHTML = '<p class="modal-empty">ຍັງບໍ່ມີສິນຄ້າໃນກະຕ່າ</p>';
    return;
  }

  const sub = getSubtotal();
  const itemsHTML = basket.map(item => `
    <div class="modal-order-item">
      <img src="${item.image}" alt="${item.name}" class="modal-item-thumb"/>
      <div class="modal-item-info">
        <p class="modal-item-name">${item.name}</p>
        <p class="modal-item-qty">ຈຳນວນ: ${item.qty}</p>
      </div>
      <p class="modal-item-price">${formatKip(item.price * item.qty)}</p>
    </div>
  `).join('');

  const discHTML = discountPercent > 0
    ? `<div class="modal-total-row modal-discount-row">
        <span>ສ່ວນຫຼຸດ ${discountPercent}% (${appliedCoupon})</span>
        <span>-${formatKip(sub * discountPercent / 100)}</span>
       </div>`
    : '';

  el.innerHTML = `
    <div class="modal-items-list">${itemsHTML}</div>
    <div class="modal-totals">
      <div class="modal-total-row">
        <span>ລາຄາລວມ</span>
        <span>${formatKip(sub)}</span>
      </div>
      ${discHTML}
      <div class="modal-total-row">
        <span>ຄ່າຈັດສົ່ງ</span>
        <span style="color:#6FCF97">ຟຣີ</span>
      </div>
      <div class="modal-total-row modal-grand-total">
        <span>ຍອດລວມທັງໝົດ</span>
        <span>${formatKip(getTotal())}</span>
      </div>
    </div>
  `;
}

function confirmModalOrder() {
  const name    = (document.getElementById('modalCustName')?.value   || '').trim();
  const phone   = (document.getElementById('modalCustPhone')?.value  || '').trim();
  const address = (document.getElementById('modalCustAddress')?.value|| '').trim();
  const paymentMethod = 'cod';

  if (!name || !phone || !address) {
    showToast('⚠️ ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນ');
    return;
  }
  if (basket.length === 0) {
    showToast('⚠️ ກະຕ່າຊື້ເຄື່ອງຫວ່າງ ກະລຸນາເພີ່ມສິນຄ້າ');
    return;
  }

  const sub = getSubtotal();
  const order = {
    customer: { name, phone, address },
    paymentMethod,
    items: basket,
    subtotal: sub,
    discountPercent,
    appliedCoupon,
    total: getTotal(),
    date: new Date().toLocaleString('lo-LA', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    }),
    orderId: 'LS-' + Date.now().toString().slice(-8)
  };

  localStorage.setItem('StudioOrder', JSON.stringify(order));
  window.location.href = 'receipt.html';
}

// --- Toast ---
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span class="toast-icon">◉</span> ${message}`;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}