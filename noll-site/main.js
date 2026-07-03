const cartPanel = document.querySelector('[data-cart-panel]');
const cartOpenButtons = document.querySelectorAll('[data-cart-open]');
const cartCloseButtons = document.querySelectorAll('[data-cart-close]');
const cartList = document.querySelector('[data-cart-list]');
const cartEmpty = document.querySelector('[data-cart-empty]');
const cartCountEls = document.querySelectorAll('[data-cart-count]');
const addButtons = document.querySelectorAll('[data-add-cart]');

const STORAGE_KEY = 'nollCartItems';
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
  cart = [];
}

cart = cart.map((item) => ({
  name: item.name,
  price: Number(item.price || 0),
  quantity: Math.max(1, Number(item.quantity || 1)),
}));

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function formatPrice(value) {
  return `₩${Number(value || 0).toLocaleString('ko-KR')}`;
}

function getCartQuantity() {
  return cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
}

function openCart() {
  if (cartPanel) cartPanel.classList.add('open');
}

function closeCart() {
  if (cartPanel) cartPanel.classList.remove('open');
}

function renderCart() {
  if (!cartList || !cartEmpty) return;
  cartList.innerHTML = '';
  cartCountEls.forEach((el) => { el.textContent = getCartQuantity(); });
  cartEmpty.style.display = cart.length ? 'none' : 'block';

  cart.forEach((item, index) => {
    const quantity = Number(item.quantity || 1);
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item-main">
        <span>${item.name}</span>
        <small>Qty ${quantity}</small>
      </div>
      <strong>${formatPrice(Number(item.price) * quantity)}</strong>
      <button class="cart-remove" type="button" data-remove-cart="${index}" aria-label="${item.name} 삭제">×</button>
    `;
    cartList.appendChild(row);
  });
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
  renderOrderSummary();
}

function getQuantityFromButton(button) {
  const panel = button.closest('[data-product-panel]');
  const quantityValue = panel?.querySelector('[data-qty-value]');
  const quantity = Number(quantityValue?.textContent || 1);
  return Number.isFinite(quantity) ? Math.max(1, quantity) : 1;
}

function addCartItem(name, price, quantity = 1) {
  const existing = cart.find((item) => item.name === name && Number(item.price) === Number(price));
  if (existing) {
    existing.quantity = Number(existing.quantity || 1) + quantity;
  } else {
    cart.push({ name, price: Number(price || 89000), quantity });
  }
  saveCart();
  renderCart();
  renderOrderSummary();
}

cartOpenButtons.forEach((button) => button.addEventListener('click', openCart));
cartCloseButtons.forEach((button) => button.addEventListener('click', closeCart));

if (cartList) {
  cartList.addEventListener('click', (event) => {
    const removeButton = event.target.closest('[data-remove-cart]');
    if (!removeButton) return;
    removeCartItem(Number(removeButton.dataset.removeCart));
  });
}

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const quantity = getQuantityFromButton(button);
    addCartItem(button.dataset.name, Number(button.dataset.price || 89000), quantity);
    openCart();
  });
});

document.addEventListener('click', (event) => {
  const minus = event.target.closest('[data-qty-minus]');
  const plus = event.target.closest('[data-qty-plus]');
  if (!minus && !plus) return;

  const control = event.target.closest('[data-qty-control]');
  const value = control?.querySelector('[data-qty-value]');
  if (!value) return;

  const current = Number(value.textContent || 1);
  const next = plus ? current + 1 : Math.max(1, current - 1);
  value.textContent = next;
});

renderCart();

const orderButtons = document.querySelectorAll('[data-go-order]');
const orderList = document.querySelector('[data-order-list]');
const orderEmpty = document.querySelector('[data-order-empty]');
const orderSubtotal = document.querySelector('[data-order-subtotal]');
const orderTotal = document.querySelector('[data-order-total]');
const orderForm = document.querySelector('[data-order-form]');
const orderComplete = document.querySelector('[data-order-complete]');

function goOrder() {
  window.location.href = 'order.html';
}

function renderOrderSummary() {
  if (!orderList) return;

  orderList.innerHTML = '';
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);

  if (orderEmpty) orderEmpty.style.display = cart.length ? 'none' : 'block';
  if (orderSubtotal) orderSubtotal.textContent = formatPrice(subtotal);
  if (orderTotal) orderTotal.textContent = formatPrice(subtotal);

  cart.forEach((item, index) => {
    const quantity = Number(item.quantity || 1);
    const row = document.createElement('div');
    row.className = 'order-item';
    row.innerHTML = `
      <div>
        <span>${String(index + 1).padStart(2, '0')}</span>
        <strong>${item.name}</strong>
        <small>Qty ${quantity}</small>
      </div>
      <p>${formatPrice(Number(item.price || 0) * quantity)}</p>
    `;
    orderList.appendChild(row);
  });
}

orderButtons.forEach((button) => button.addEventListener('click', goOrder));

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (orderComplete) orderComplete.hidden = false;
  });
}

renderOrderSummary();


// Expandable search in the top navigation.
const searchForms = document.querySelectorAll('[data-search-form]');

const searchRoutes = [
  { keywords: ['01', 'veil', '베일', 'air', 'green', 'neroli', '네롤리'], url: 'veil.html' },
  { keywords: ['02', 'wood', '우드', 'cedar', 'sandalwood', 'skin'], url: 'wood.html' },
  { keywords: ['03', 'dusk', '더스크', 'amber', 'spice', 'tonka'], url: 'dusk.html' },
  { keywords: ['story', 'brand', 'about', '스토리', '브랜드'], url: 'index.html#story' },
  { keywords: ['journal', 'editorial', '저널'], url: 'index.html#journal' },
  { keywords: ['scents', 'perfume', 'collection', 'shop', '향수', '컬렉션'], url: 'index.html#scents' },
  { keywords: ['order', 'checkout', 'cart', '주문', '결제', '장바구니'], url: 'order.html' },
];

function resolveSearchUrl(query) {
  const value = query.trim().toLowerCase();
  if (!value) return '';
  const match = searchRoutes.find((route) => route.keywords.some((keyword) => value.includes(keyword.toLowerCase())));
  return match ? match.url : 'index.html#scents';
}

searchForms.forEach((form) => {
  const toggle = form.querySelector('[data-search-toggle]');
  const input = form.querySelector('[data-search-input]');
  const box = form.querySelector('.nav-search-box');

  toggle?.addEventListener('click', () => {
    const isOpen = form.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    box?.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) setTimeout(() => input?.focus(), 120);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const targetUrl = resolveSearchUrl(input?.value || '');
    if (targetUrl) window.location.href = targetUrl;
  });

  document.addEventListener('click', (event) => {
    if (!form.contains(event.target) && !(input?.value || '').trim()) {
      form.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
      box?.setAttribute('aria-hidden', 'true');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      form.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
      box?.setAttribute('aria-hidden', 'true');
    }
  });
});
