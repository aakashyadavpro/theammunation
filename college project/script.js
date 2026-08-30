const categories = [
  { id: 'handguns', label: 'Handguns', folder: 'handgun', note: 'Compact / close control' },
  { id: 'smg', label: 'SMG', folder: 'smg', note: 'Fast / controlled burst' },
  { id: 'short-gun', label: 'Short Guns', folder: 'short gun', note: 'Breach / stopping power' },
  { id: 'rifles', label: 'Rifles', folder: 'rifles', note: 'All-range / precision' },
  { id: 'snipers', label: 'Snipers', folder: 'snipers', note: 'Long-range / observation' },
  { id: 'machine-guns', label: 'Machine Guns', folder: 'machine guns', note: 'Sustained / heavy fire' },
  { id: 'mele', label: 'Melee', folder: 'mele', note: 'Silent / close quarters' }
];

const products = [
  { id: 'classic', name: 'Classic', type: 'Duty / Sidearm', category: 'handguns', folder: 'handgun', price: 200, image: 'classic.png', tag: '01 / platform' },
  { id: 'shorty', name: 'Shorty', type: 'Breach / Compact', category: 'handguns', folder: 'handgun', price: 300, image: 'shorty.png', tag: '02 / platform' },
  { id: 'frenzy', name: 'Frenzy', type: 'Compact / Automatic', category: 'handguns', folder: 'handgun', price: 400, image: 'frenzy.png', tag: '03 / platform' },
  { id: 'ghost', name: 'Ghost', type: 'Suppressed / Sidearm', category: 'handguns', folder: 'handgun', price: 500, image: 'ghost.png', tag: '04 / platform' },
  { id: 'bandit', name: 'Bandit', type: 'Semi auto / Sidearm', category: 'handguns', folder: 'handgun', price: 600, image: 'bandit.png', tag: '05 / platform' },
  { id: 'sheriff', name: 'Sheriff', type: 'Revolver / Sidearm', category: 'handguns', folder: 'handgun', price: 800, image: 'sherrif.png', tag: '06 / platform' },
  { id: 'stringer', name: 'Stringer', type: 'Utility / Compact', category: 'smg', folder: 'smg', price: 1100, image: 'stringer.png', tag: '07 / platform' },
  { id: 'specter', name: 'Specter', type: 'Fast / Burst', category: 'smg', folder: 'smg', price: 1600, image: 'specter.png', tag: '08 / platform' },
  { id: 'bucky', name: 'Bucky', type: 'Breach / Shotgun', category: 'short-gun', folder: 'short gun', price: 950, image: 'bucky.png', tag: '09 / platform' },
  { id: 'judge', name: 'Judge', type: 'Close range / Heavy', category: 'short-gun', folder: 'short gun', price: 1800, image: 'judge.png', tag: '10 / platform' },
  { id: 'bulldog', name: 'Bulldog', type: 'Heavy / Assault', category: 'rifles', folder: 'rifles', price: 2100, image: 'bulldog.png', tag: '11 / platform' },
  { id: 'guardian', name: 'Guardian', type: 'Tactical / Precision', category: 'rifles', folder: 'rifles', price: 2250, image: 'guardian.png', tag: '12 / platform' },
  { id: 'phantom', name: 'Phantom', type: 'Stealth / Mid-range', category: 'rifles', folder: 'rifles', price: 2900, image: 'phantom.png', tag: '13 / platform' },
  { id: 'vandal', name: 'Vandal', type: 'Rapid / Control', category: 'rifles', folder: 'rifles', price: 2900, image: 'vandal.png', tag: '14 / platform' },
  { id: 'marshal', name: 'Marshal', type: 'Long range / Field', category: 'snipers', folder: 'snipers', price: 1000, image: 'marshal.png', tag: '15 / platform' },
  { id: 'outlaw', name: 'Outlaw', type: 'Silent / Observation', category: 'snipers', folder: 'snipers', price: 2400, image: 'outlaw.png', tag: '16 / platform' },
  { id: 'operator', name: 'Operator', type: 'Precision / Scope', category: 'snipers', folder: 'snipers', price: 4700, image: 'operator.png', tag: '17 / platform' },
  { id: 'ares', name: 'Ares', type: 'Full auto / Machine gun', category: 'machine-guns', folder: 'machine guns', price: 1600, image: 'ares.png', tag: '18 / platform' },
  { id: 'odin', name: 'Odin', type: 'Heavy / Machine gun', category: 'machine-guns', folder: 'machine guns', price: 3200, image: 'odin.png', tag: '19 / platform' },
  { id: 'axe', name: 'Axe', type: 'Heavy / Close quarters', category: 'mele', folder: 'mele', price: 400, image: 'axe.png', tag: '20 / melee' },
  { id: 'knife', name: 'Knife', type: 'Fast / Quiet', category: 'mele', folder: 'mele', price: 300, image: 'knife.png', tag: '21 / melee' },
  { id: 'knuckles', name: 'Knuckles', type: 'Impact / Compact', category: 'mele', folder: 'mele', price: 250, image: 'knuckles.png', tag: '22 / melee' },
  { id: 'metallic-club', name: 'Metallic Club', type: 'Blunt / Heavy', category: 'mele', folder: 'mele', price: 350, image: 'metallic club.png', tag: '23 / melee' },
  { id: 'sword', name: 'Sword', type: 'Versatile / Precision', category: 'mele', folder: 'mele', price: 500, image: 'sword.png', tag: '24 / melee' }
];

const buildImagePath = (folder, fileName) => encodeURI(`${folder}/${fileName}`);

let cart = [];
let activeFilter = 'all';
const grid = document.querySelector('#productGrid');
const emptyState = document.querySelector('#emptyState');
const formatPrice = value => `$${value.toLocaleString('en-US')}`;

function renderProducts() {
  const query = document.querySelector('#productSearch').value.toLowerCase().trim();
  let cardIndex = 0;
  grid.innerHTML = categories.map((category, categoryIndex) => {
    const categoryProducts = products.filter(product => product.category === category.id);
    const visible = categoryProducts.filter(product => `${product.name} ${product.type}`.toLowerCase().includes(query));
    const isPlaceholder = categoryProducts.length === 0 && !query;
    if (!visible.length && !isPlaceholder) return '';
    const cards = isPlaceholder ? `<article class="product-card placeholder-card"><div class="placeholder-image"><span>+</span><p>Image slot<br>reserved</p></div><div class="product-info"><div class="product-topline"><h3 class="product-name">Coming soon</h3><span class="product-price">—</span></div><p class="product-type">Upload platform image</p></div></article>` : visible.map(product => {
      const card = `<article class="product-card" style="animation-delay: ${cardIndex++ * 45}ms"><div class="product-image"><img src="${buildImagePath(product.folder, product.image)}" alt="${product.name} platform" loading="lazy"><span class="product-tag">${product.tag}</span></div><div class="product-info"><div class="product-topline"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div><p class="product-type">${product.type}</p><button class="add-button" data-product="${product.id}" type="button">Add to cart <span>+</span></button></div></article>`;
      return card;
    }).join('');
    return `<section class="category-section" id="${category.id}"><div class="category-heading"><div><p class="eyebrow">${String(categoryIndex + 1).padStart(2, '0')} / category</p><h3>${category.label}<span>.</span></h3></div><p>${category.note}<br>${categoryProducts.length ? `${categoryProducts.length} platform${categoryProducts.length > 1 ? 's' : ''}` : 'Images pending upload'}</p></div><div class="product-rail">${cards}</div></section>`;
  }).join('');
  emptyState.hidden = grid.children.length > 0;
  grid.querySelectorAll('.add-button').forEach(button => button.addEventListener('click', () => addToCart(button.dataset.product)));
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
  showToast(`${product.name} added to your cart`);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector('#cartCount').textContent = count;
  document.querySelector('#drawerCount').textContent = `(${count})`;
  document.querySelector('#cartTotal').textContent = formatPrice(total);
  document.querySelector('#cartItems').innerHTML = cart.length ? cart.map(item => `
    <div class="cart-line"><img src="${buildImagePath(item.folder, item.image)}" alt="${item.name}"><div><h3>${item.name} <span>×${item.quantity}</span></h3><p>${item.type}</p></div><div><strong>${formatPrice(item.price * item.quantity)}</strong><button class="remove-item" data-remove="${item.id}" aria-label="Remove ${item.name}" type="button">×</button></div></div>`).join('') : '<div class="cart-empty"><span>+</span><p>Your cart is ready<br>when you are.</p></div>';
  document.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => { cart = cart.filter(item => item.id !== button.dataset.remove); renderCart(); }));
}

function toggleCart(open) {
  document.querySelector('#cartDrawer').classList.toggle('open', open);
  document.querySelector('#drawerBackdrop').classList.toggle('open', open);
  document.querySelector('#cartDrawer').setAttribute('aria-hidden', String(!open));
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelector('#productSearch').addEventListener('input', renderProducts);
document.querySelector('#cartTrigger').addEventListener('click', () => toggleCart(true));
document.querySelector('#closeCart').addEventListener('click', () => toggleCart(false));
document.querySelector('#drawerBackdrop').addEventListener('click', () => toggleCart(false));
document.querySelector('#checkoutButton').addEventListener('click', () => showToast(cart.length ? 'Checkout is ready for integration' : 'Your cart is empty'));
document.addEventListener('keydown', event => { if (event.key === 'Escape') toggleCart(false); });
renderProducts();