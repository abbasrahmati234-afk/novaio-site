const ICONS = {
  accounting: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M7 7h10M7 11h3m4 0h3M7 15h3m4 0h3M7 19h3m4 0h3"/></svg>`,
  inventory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m4 7 8-4 8 4-8 4-8-4Z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/></svg>`,
  invoice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 2h9l3 3v17l-3-2-3 2-3-2-3 2V2Z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`,
  service: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-3-3 2.4-2.4Z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h5M7 13h10M16 16h2"/></svg>`,
  backup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 16.5A4.5 4.5 0 0 0 17.5 8 6 6 0 0 0 6 9.5 4 4 0 0 0 6 17h12"/><path d="m9 14 3-3 3 3M12 11v9"/></svg>`
};

const PRODUCTS = [
  {
    id: 1,
    title: 'ایران همراه Pro',
    category: 'accounting',
    categoryLabel: 'حسابداری',
    description: 'مدیریت فروش، خرید، موجودی، اقساط و چاپ فاکتور مخصوص فروشگاه‌های موبایل.',
    price: 2490000,
    oldPrice: 2890000,
    badge: 'پرفروش',
    gradient: 'linear-gradient(135deg,#6e5cff,#8c5cf7 48%,#00b8d9)',
    icon: 'accounting',
    version: 'نسخه 4.2',
    systems: 'Windows 10/11',
    license: 'لایسنس دائمی',
    support: '۱۲ ماه پشتیبانی'
  },
  {
    id: 2,
    title: 'StockFlow',
    category: 'business',
    categoryLabel: 'انبارداری',
    description: 'کنترل هوشمند انبار، بارکد، هشدار موجودی و گزارش‌های دقیق برای فروشگاه‌ها.',
    price: 1790000,
    oldPrice: 0,
    badge: 'جدید',
    gradient: 'linear-gradient(135deg,#00a5c8,#02d3b5)',
    icon: 'inventory',
    version: 'نسخه 2.8',
    systems: 'Windows 10/11',
    license: '۱ دستگاه',
    support: '۶ ماه پشتیبانی'
  },
  {
    id: 3,
    title: 'Invoice Studio',
    category: 'business',
    categoryLabel: 'فاکتور و فروش',
    description: 'ساخت فاکتورهای حرفه‌ای با قالب اختصاصی، لوگو، مالیات و خروجی PDF.',
    price: 990000,
    oldPrice: 1250000,
    badge: 'ویژه',
    gradient: 'linear-gradient(135deg,#ff4f9a,#ff7d68)',
    icon: 'invoice',
    version: 'نسخه 3.1',
    systems: 'Windows 8.1/10/11',
    license: 'لایسنس دائمی',
    support: '۶ ماه پشتیبانی'
  },
  {
    id: 4,
    title: 'ServiceDesk',
    category: 'tools',
    categoryLabel: 'مدیریت خدمات',
    description: 'ثبت پذیرش، تعمیرات، قطعات مصرفی، وضعیت مشتری و پیامک آماده تحویل.',
    price: 1890000,
    oldPrice: 0,
    badge: 'کاربردی',
    gradient: 'linear-gradient(135deg,#ff8a3d,#ffd15a)',
    icon: 'service',
    version: 'نسخه 1.9',
    systems: 'Windows 10/11',
    license: '۲ دستگاه',
    support: '۱۲ ماه پشتیبانی'
  },
  {
    id: 5,
    title: 'CheckMate',
    category: 'finance',
    categoryLabel: 'مالی',
    description: 'مدیریت چک، اقساط و سررسیدها با هشدار چندروزه و گزارش بدهکاران.',
    price: 840000,
    oldPrice: 0,
    badge: 'سبک و سریع',
    gradient: 'linear-gradient(135deg,#2b75ff,#69a7ff)',
    icon: 'check',
    version: 'نسخه 2.0',
    systems: 'Windows 10/11',
    license: 'لایسنس دائمی',
    support: '۳ ماه پشتیبانی'
  },
  {
    id: 6,
    title: 'BackupOne',
    category: 'tools',
    categoryLabel: 'ابزار ویندوز',
    description: 'پشتیبان‌گیری زمان‌بندی‌شده و بازیابی سریع اطلاعات مهم نرم‌افزارها.',
    price: 590000,
    oldPrice: 790000,
    badge: 'امن',
    gradient: 'linear-gradient(135deg,#26263a,#6d6d86)',
    icon: 'backup',
    version: 'نسخه 1.5',
    systems: 'Windows 10/11',
    license: '۳ دستگاه',
    support: '۳ ماه پشتیبانی'
  }
];

const formatPrice = n => new Intl.NumberFormat('fa-IR').format(n) + ' تومان';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let cart = JSON.parse(localStorage.getItem('novaio-cart') || '[]');
let activeCategory = 'all';

function logoMarkup(size=34) {
  return `<svg class="brand-mark" style="width:${size}px;height:${size}px" viewBox="0 0 64 64" aria-label="NOVAIO logo">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6e5cff"/><stop offset=".48" stop-color="#00b8d9"/><stop offset="1" stop-color="#ff4f9a"/></linearGradient></defs>
    <rect width="64" height="64" rx="20" fill="url(#g)"/>
    <path d="M17 45V19h8l14 17V19h8v26h-8L25 28v17h-8Z" fill="white"/>
    <circle cx="48" cy="17" r="4" fill="white" opacity=".85"/>
  </svg>`;
}

function renderProducts(list=PRODUCTS) {
  const grid = $('#productsGrid');
  if (!grid) return;
  const filtered = activeCategory === 'all' ? list : list.filter(p => p.category === activeCategory);
  grid.innerHTML = filtered.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-visual" style="background:${p.gradient}">
        <span class="product-badge">${p.badge}</span>
        <div class="product-icon">${ICONS[p.icon]}</div>
      </div>
      <div class="product-title-row">
        <div><h3>${p.title}</h3><p>${p.description}</p></div>
        <div class="product-price">${formatPrice(p.price)}</div>
      </div>
      <div class="product-meta"><span>${p.categoryLabel}</span><span>${p.systems}</span></div>
      <div class="product-actions">
        <button class="small-btn buy" data-add="${p.id}">افزودن به سبد</button>
        <button class="small-btn details" data-details="${p.id}">مشاهده جزئیات</button>
      </div>
    </article>`).join('');
}

function updateCart() {
  localStorage.setItem('novaio-cart', JSON.stringify(cart));
  const count = cart.length;
  $$('.cart-count').forEach(el => el.textContent = new Intl.NumberFormat('fa-IR').format(count));
  const box = $('#cartItems');
  const totalBox = $('#cartTotal');
  if (!box) return;
  if (!cart.length) {
    box.innerHTML = `<div class="empty-state"><div><div style="font-size:44px;margin-bottom:12px">🛍️</div><strong>سبد خرید شما خالی است</strong><p>یک نرم‌افزار انتخاب کنید تا اینجا نمایش داده شود.</p></div></div>`;
    totalBox.textContent = formatPrice(0);
    return;
  }
  box.innerHTML = cart.map(id => {
    const p = PRODUCTS.find(x=>x.id===id);
    return `<div class="cart-item">
      <div class="cart-thumb" style="background:${p.gradient}">${ICONS[p.icon]}</div>
      <div><h4>${p.title}</h4><small>${formatPrice(p.price)}</small></div>
      <button class="remove-item" data-remove="${p.id}" aria-label="حذف">×</button>
    </div>`;
  }).join('');
  const total = cart.reduce((sum,id)=>sum + PRODUCTS.find(p=>p.id===id).price,0);
  totalBox.textContent = formatPrice(total);
}

function addToCart(id) {
  cart.push(Number(id));
  updateCart();
  toast('به سبد خرید اضافه شد');
}
function removeFromCart(id) {
  const i = cart.indexOf(Number(id));
  if (i > -1) cart.splice(i,1);
  updateCart();
}
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window.__toast); window.__toast = setTimeout(()=>t.classList.remove('show'),2200);
}
function openLayer(el) {
  $('#overlay')?.classList.add('show');
  el?.classList.add('show');
  document.body.classList.add('no-scroll');
}
function closeLayers() {
  $$('.drawer,.modal').forEach(x=>x.classList.remove('show'));
  $('#overlay')?.classList.remove('show');
  document.body.classList.remove('no-scroll');
}
function showProduct(id) {
  const p = PRODUCTS.find(x=>x.id===Number(id));
  if (!p) return;
  $('#modalVisual').style.background = p.gradient;
  $('#modalIcon').innerHTML = ICONS[p.icon];
  $('#modalTitle').textContent = p.title;
  $('#modalDescription').textContent = p.description + ' نصب ساده، رابط کاربری فارسی و دریافت به‌روزرسانی‌های نسخه خریداری‌شده.';
  $('#modalPrice').textContent = formatPrice(p.price);
  $('#modalVersion').textContent = p.version;
  $('#modalSystem').textContent = p.systems;
  $('#modalLicense').textContent = p.license;
  $('#modalSupport').textContent = p.support;
  $('#modalAdd').dataset.add = p.id;
  openLayer($('#productModal'));
}
function doSearch(query='') {
  const res = $('#searchResults');
  if (!res) return;
  const q = query.trim().toLowerCase();
  const items = PRODUCTS.filter(p => !q || (p.title + p.description + p.categoryLabel).toLowerCase().includes(q));
  res.innerHTML = items.map(p=>`<div class="search-result" data-search-product="${p.id}"><div class="search-result-icon" style="background:${p.gradient}">${ICONS[p.icon]}</div><div><h4>${p.title}</h4><small>${p.categoryLabel} · ${formatPrice(p.price)}</small></div></div>`).join('') || `<p style="color:var(--muted);text-align:center">نتیجه‌ای پیدا نشد.</p>`;
}

function initHome() {
  renderProducts();
  updateCart();
  $$('.logo-slot').forEach(el=>el.innerHTML=logoMarkup(Number(el.dataset.size||34)));

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]'); if (add) addToCart(add.dataset.add);
    const remove = e.target.closest('[data-remove]'); if (remove) removeFromCart(remove.dataset.remove);
    const details = e.target.closest('[data-details]'); if (details) showProduct(details.dataset.details);
    const searchProduct = e.target.closest('[data-search-product]'); if (searchProduct) { $('#searchPanel').classList.remove('show'); showProduct(searchProduct.dataset.searchProduct); }
    const filter = e.target.closest('[data-filter]'); if (filter) { activeCategory=filter.dataset.filter; $$('.filter-btn').forEach(x=>x.classList.toggle('active',x===filter)); renderProducts(); }
    if (e.target.closest('[data-cart-open]')) openLayer($('#cartDrawer'));
    if (e.target.closest('[data-login-open]')) openLayer($('#loginModal'));
    if (e.target.closest('[data-close]') || e.target.id==='overlay') closeLayers();
    if (e.target.closest('[data-search-open]')) { $('#searchPanel').classList.add('show'); document.body.classList.add('no-scroll'); setTimeout(()=>$('#searchInput').focus(),100); doSearch(); }
    if (e.target.closest('[data-search-close]')) { $('#searchPanel').classList.remove('show'); document.body.classList.remove('no-scroll'); }
  });
  $('#searchInput')?.addEventListener('input', e=>doSearch(e.target.value));
  $('#newsletter')?.addEventListener('submit', e=>{ e.preventDefault(); toast('عضویت شما ثبت شد'); e.target.reset(); });
  $('#loginForm')?.addEventListener('submit', e=>{ e.preventDefault(); closeLayers(); toast('ورود آزمایشی انجام شد'); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ $('#searchPanel')?.classList.remove('show'); closeLayers(); } });
}

document.addEventListener('DOMContentLoaded', initHome);
