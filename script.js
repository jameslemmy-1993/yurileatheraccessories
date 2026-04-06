// --- MASTER PRODUCTS WITH NAMES, PRICES, AND PHOTOS ---
// Load configuration from config.json
let config = {
  email: 'yurileather@yahoo.com',
  whatsapp: '254768511708',
  siteName: 'Yuri Leather Accessories'
};

// Load config from external file if available (optional enhancement)
fetch('/config.json')
  .then(response => response.json())
  .then(data => {
    config = { ...config, ...data };
  })
  .catch(() => {
    // Using default config when external config.json is unavailable
  });

const allProducts = {
  'Shoes': [
    { name: 'Classic Oxford', price: 80, photo: 'images/shoes1.jpg' },
    { name: 'Running Shoe', price: 60, photo: 'images/shoes2.jpg' },
    { name: 'Slip-On', price: 65, photo: 'images/shoes7.jpg' }
  ],
  'Belts': [
    { name: 'Dog Collar', price: 40, photo: 'images/belts1.jpg' },
    { name: 'Slim Belt', price: 45, photo: 'images/belts6.jpg' },
    { name: 'Wide Belt', price: 65, photo: 'images/belts7.jpg' }
  ],
  'Couples': [
    { name: 'Matching Belts', price: 80, photo: 'images/couples1.jpg' },
    { name: 'Couple Bracelets', price: 100, photo: 'images/couples2.jpg' },
    { name: 'His and Hers Wallets', price: 120, photo: 'images/couples3.jpg' }
  ],
  'Jewelry': [
    { name: 'Silver Bracelet', price: 120, photo: 'images/jewelry1.jpg' },
    { name: 'Cufflinks', price: 70, photo: 'images/jewelry6.jpg' },
    { name: 'Pendant', price: 60, photo: 'images/jewelry7.jpg' }
  ],
  'Home': [
    { name: 'Leather Sofa', price: 500, photo: 'images/home1.jpg' },
    { name: 'Vase', price: 60, photo: 'images/home6.jpg' },
    { name: 'Chair', price: 200, photo: 'images/home7.jpg' }
  ],
  'Travel': [
    { name: 'Travel Bag', price: 90, photo: 'images/travel1.jpg' },
    { name: 'Toiletry Bag', price: 35, photo: 'images/travel6.jpg' },
    { name: 'Neck Pillow', price: 25, photo: 'images/travel7.jpg' }
  ],
  'Bags': [
    { name: 'Messenger Bag', price: 120, photo: 'images/bags1.jpg' },
    { name: 'Briefcase Bag', price: 140, photo: 'images/bags6.jpg' },
    { name: 'Travel Bag', price: 110, photo: 'images/bags7.jpg' }
  ],
  'Briefcases': [
    { name: 'Executive Briefcase', price: 250, photo: 'images/briefcases1.jpg' },
    { name: 'Document Bag', price: 150, photo: 'images/briefcases6.jpg' },
    { name: 'Messenger Case', price: 160, photo: 'images/briefcases7.jpg' }
  ],
  'Wallets': [
    { name: 'Slim Wallet', price: 40, photo: 'images/wallets1.jpg' },
    { name: 'Leather Wallet', price: 60, photo: 'images/wallets6.jpg' },
    { name: 'ID Holder', price: 30, photo: 'images/wallets7.jpg' }
  ],
  'Craft': [
    { name: 'Craft Item 1', price: 15, photo: 'images/craft1.jpg' },
    { name: 'Craft Item 3', price: 25, photo: 'images/craft3.jpg' },
    { name: 'Craft Item 4', price: 30, photo: 'images/craft4.jpg' }
  ],
  'Heritage': [
    { name: 'Heritage Item 1', price: 50, photo: 'images/heritage1.jpg' },
    { name: 'Heritage Item 3', price: 60, photo: 'images/heritage3.jpg' },
    { name: 'Heritage Item 4', price: 65, photo: 'images/heritage4.jpg' }
  ],
  'Atelier': [
    { name: 'Atelier Item 1', price: 80, photo: 'images/atelier1.jpg' },
    { name: 'Atelier Item 3', price: 90, photo: 'images/atelier3.jpg' },
    { name: 'Atelier Item 4', price: 95, photo: 'images/atelier4.jpg' }
  ],
  'Aesthetics': [
    { name: 'Aesthetics Item 1', price: 70, photo: 'images/aesthetics1.jpg' },
    { name: 'Aesthetics Item 3', price: 80, photo: 'images/aesthetics3.jpg' },
    { name: 'Aesthetics Item 4', price: 85, photo: 'images/aesthetics4.jpg' }
  ]
};

const scrollPositions = { '/deep-dive': {} };

// FIX #24: Enhanced State Management for Full Navigation Restoration
const navigationState = {
  history: [],
  saveState(viewType, data = {}) {
    this.history.push({
      viewType,
      category: data.category || '',
      query: data.query || '',
      scrollY: window.scrollY || 0,
      timestamp: Date.now()
    });
    if (this.history.length > 50) this.history.shift(); // Keep last 50 states
  },
  restoreState(state) {
    if (!state) return;
    setTimeout(() => {
      window.scrollTo(0, state.scrollY || 0);
    }, 50);
  }
};

const routes = {
  '#/': showHome,
  '#/Shoes': () => openDive('Shoes'),
  '#/Belts': () => openDive('Belts'),
  '#/Jewelry': () => openDive('Jewelry'),
  '#/Home': () => openDive('Home'),
  '#/Travel': () => openDive('Travel'),
  '#/Bags': () => openDive('Bags'),
  '#/Briefcases': () => openDive('Briefcases'),
  '#/Wallets': () => openDive('Wallets'),
  '#/Craft': () => openDive('Craft'),
  '#/Heritage': () => openDive('Heritage'),
  '#/Atelier': () => openDive('Atelier'),
  '#/Aesthetics': () => openDive('Aesthetics'),
  '#/wishlist': openWishlist
};

const categoryMap = {
  shoe: 'Shoes',
  shoes: 'Shoes',
  belt: 'Belts',
  belts: 'Belts',
  jewel: 'Jewelry',
  jewelry: 'Jewelry',
  home: 'Home',
  travel: 'Travel',
  bag: 'Bags',
  bags: 'Bags',
  briefcase: 'Briefcases',
  briefcases: 'Briefcases',
  wallet: 'Wallets',
  wallets: 'Wallets'
};

function navigate(hash) {
  scrollPositions[window.location.hash || '#/'] = window.scrollY || 0;
  window.location.hash = hash;
  if(scrollPositions[hash] !== undefined){
    setTimeout(() => window.scrollTo(0, scrollPositions[hash]), 10);
  }
}

window.onhashchange = () => {
  const hash = window.location.hash || '#/';
  navigationState.restoreState(navigationState.history[navigationState.history.length - 1]);
  if (hash.startsWith('#/search?q=')) {
    const query = decodeURIComponent(hash.split('?q=')[1] || '');
    performSearchFromHash(query);
  } else if (routes[hash]) {
    routes[hash]();
  } else {
    showHome(false);
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay && searchOverlay.classList.contains('active')) {
      toggleSearch();
    }
    if (cart && cart.classList.contains('active')) {
      hideCart();
    }
    if (currentDive) {
      showHome(false);
    }
  }
});

const overlay = document.getElementById('overlay-bg');
const cart = document.getElementById('cart-sidebar');
const cartCount = document.getElementById('cart-count');

let cartItems = [], currentDive = '';

// ✅ EXTRACTED: Unified Cart Addition Logic
function handleAddToCart(btn) {
  const optionsPanel = btn.closest('.options-panel');
  const qtyEl = optionsPanel ? optionsPanel.querySelector('.quantity-value') : btn.parentElement.querySelector('.quantity-value');
  const sizeInputMan = optionsPanel ? optionsPanel.querySelector('.size-input-man') : btn.parentElement.querySelector('.size-input-man');
  const sizeInputLady = optionsPanel ? optionsPanel.querySelector('.size-input-lady') : btn.parentElement.querySelector('.size-input-lady');
  const sizeInput = optionsPanel ? optionsPanel.querySelector('.size-input') : btn.parentElement.querySelector('.size-input');

  const qty = parseInt(qtyEl?.textContent || '1', 10) || 1;

  // Check for Man/Lady sizes (Craft, Heritage, Atelier, Aesthetics)
  if (sizeInputMan && sizeInputLady) {
    const manSize = sizeInputMan.value;
    const ladySize = sizeInputLady.value;
    if (!manSize && !ladySize) {
      showToast('Please select at least one size (Man or Lady)', 3000);
      return;
    }
    const sizes = [];
    if (manSize) sizes.push(manSize);
    if (ladySize) sizes.push(ladySize);
    const sizeLabel = sizes.join(' + ');
    addToCart({
      name: btn.dataset.name,
      price: parseFloat(btn.dataset.price),
      qty: qty,
      size: sizeLabel
    });
  } else if (sizeInput) {
    // This is a Shoes or Belts product - validate size
    const size = sizeInput.value;
    if (!size) {
      showToast('Please select a size before adding to cart', 3000);
      return;
    }
    addToCart({
      name: btn.dataset.name,
      price: parseFloat(btn.dataset.price),
      qty: qty,
      size: size
    });
  } else {
    // Other products (Jewelry, Home, Travel, Bags, Briefcases)
    addToCart({
      name: btn.dataset.name,
      price: parseFloat(btn.dataset.price),
      qty: qty
    });
  }
}

// ✅ FIX #23: Toast Notification for Better Feedback
function showToast(message, duration = 3000) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.classList.add('toast');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.display = 'block';
  clearTimeout(toast.timeoutId);
  toast.timeoutId = setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => { toast.style.display = 'none'; }, 300);
  }, duration);
}

// --- WISHLIST & FAVORITES ---
let liked = [];

function saveWishlist() {
  localStorage.setItem('wishlist', JSON.stringify(liked));
}

function loadWishlist() {
  try {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        liked = parsed;
      }
    }
  } catch (err) {
    console.error('Wishlist load error:', err);
    liked = [];
  }
}

function isInWishlist(itemName) {
  return liked.includes(itemName);
}

function toggleWishlist(itemName) {
  if (!itemName) return;
  const index = liked.indexOf(itemName);
  if (index === -1) {
    liked.push(itemName);
    showToast(`★ ${itemName} added to LIKED`, 2500);
  } else {
    liked.splice(index, 1);
    showToast(`☆ ${itemName} removed from LIKED`, 2500);
  }
  saveWishlist();
  updateLikedCount();
  applyWishlistIcons();
}

function updateLikedCount() {
  const favCount = document.getElementById('wishlist-count');
  if (favCount) {
    const textSpan = favCount.querySelector('.text');
    if (textSpan) {
      textSpan.textContent = `LIKED (${liked.length})`;
    }
  }
}

function applyWishlistIcons() {
  document.querySelectorAll('.fav-btn').forEach(btn => {
    const name = btn.dataset.name;
    if (!name) return;
    btn.classList.toggle('active', isInWishlist(name));
    btn.textContent = isInWishlist(name) ? '♥' : '♡';
  });
}

function changeQty(btn, delta) {
  const qtyEl = btn.parentElement.querySelector('.quantity-value');
  let qty = parseInt(qtyEl.textContent, 10) || 1;
  qty += delta;
  if (qty < 1) qty = 1;
  if (qty > 99) qty = 99;
  qtyEl.textContent = qty;
}

function updateThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  button.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeToggle();
}

function toggleMenu() {
  const m = document.getElementById('menu-overlay');
  const overlay = document.getElementById('overlay-bg');
  const home = document.getElementById('home');
  const deepDive = document.getElementById('deep-dive');
  m.classList.toggle('active');
  if (m.classList.contains('active')) {
    overlay.classList.add('active');
    home.style.display = 'none';
    // Keyboard navigation
    const buttons = m.querySelectorAll('button');
    let currentIndex = 0;
    buttons.forEach((btn, idx) => {
      btn.setAttribute('tabindex', idx + 1);
      if (idx === 0) btn.focus();
    });
    const handleKey = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        currentIndex = (currentIndex + 1) % buttons.length;
        buttons[currentIndex].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        currentIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        buttons[currentIndex].focus();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        buttons[currentIndex].click();
      } else if (e.key === 'Escape') {
        toggleMenu();
      }
    };
    document.addEventListener('keydown', handleKey);
    m._keyHandler = handleKey; // store to remove later
  } else {
    overlay.classList.remove('active');
    if (!deepDive.classList.contains('active')) {
      home.style.display = 'block';
    }
    // Remove keyboard navigation
    const buttons = m.querySelectorAll('button');
    buttons.forEach(btn => btn.removeAttribute('tabindex'));
    if (m._keyHandler) {
      document.removeEventListener('keydown', m._keyHandler);
      delete m._keyHandler;
    }
  }
}

// Image Modal Functions
function openImageModal(imageSrc) {
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  if (modal && modalImage) {
    modalImage.src = imageSrc;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

function closeImageModal() {
  const modal = document.getElementById('image-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking outside the image
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('image-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeImageModal();
      }
    });
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeImageModal();
      }
    });
  }
});

function openWishlist() {
  // Close any open overlays
  if (document.getElementById('menu-overlay').classList.contains('active')) toggleMenu();
  if (document.getElementById('search-overlay').classList.contains('active')) toggleSearch();
  if (cart.classList.contains('active')) hideCart();

  // Ensure modal and overlay are closed
  document.getElementById('image-modal').classList.add('hidden');
  document.getElementById('overlay-bg').classList.remove('active');

  const home = document.getElementById('home');
  const wishlistSection = document.getElementById('wishlist-section');
  const container = document.getElementById('wishlist-container');
  
  home.style.display = 'none';
  
  // Hide category grid specifically
  const categoryGrid = document.querySelector('.category-grid');
  if (categoryGrid) {
    categoryGrid.style.display = 'none';
  }
  
  wishlistSection.classList.remove('hidden');
  wishlistSection.classList.add('active');
  document.body.style.overflow = 'visible';
  document.getElementById('backBtn').style.display = 'flex';
  window.location.hash = '#/wishlist';

  // Ensure container has proper class
  container.className = 'gallery-grid';
  container.classList.remove('no-items');

  let html = '';
  // Show all products
  for (const [category, items] of Object.entries(allProducts)) {
    items.forEach(item => {
      if (liked.includes(item.name)) {
        html += createProductHTML(item, category);
      }
    });
  }

  container.innerHTML = html;
  
  // If no liked items, show message
  if (html === '') {
    container.innerHTML = '<p class="empty-msg">No liked items yet</p>';
    return;
  }

  // Attach event listeners to add-to-cart buttons
  container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAddToCart(btn));
  });

  // Apply wishlist icons styling
  applyWishlistIcons();
}

// Play Hero Video
function playHeroVideo() {
  const video = document.getElementById('hero-video');
  if (video) {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }
}

// STRIPE (placeholder)
async function payOnline() {
  if (!cartItems.length) {
    showToast('Your cart is empty. Add items to proceed with online payment.', 4000);
    return;
  }
  showToast('Stripe backend not connected yet. Checkout via WhatsApp or Email instead.', 4500);
}

function openCartCenter() {
  if (!cart || !overlay) {
    console.error('Cart or overlay element not found in DOM');
    return;
  }
  const orderPanel = document.getElementById('order-options');
  const orderBtn = document.getElementById('order-toggle-btn');
  const footer = document.getElementById('cart-footer');
  if (orderPanel) orderPanel.classList.add('hidden');
  if (orderBtn) orderBtn.textContent = 'ORDER';
  if (orderBtn && orderPanel && footer) footer.insertBefore(orderBtn, orderPanel);
  cart.classList.add('active', 'center');
  overlay.classList.add('active');
  updateCart();
}

function hideCart() {
  if (!cart || !overlay) {
    console.error('Cart or overlay element not found in DOM');
    return;
  }
  cart.classList.remove('active', 'center');
  overlay.classList.remove('active');
}

// Cart Display
function updateCart() {
  try {
    let total = 0;
    const cartList = document.getElementById('cart-list');
    if (!cartList) {
      console.error('cart-list element not found in DOM');
      return;
    }

    if (cartItems.length === 0) {
      cartList.innerHTML = '<p class="cart-empty-msg">Your cart is empty</p>';
    } else {
      let html = '';
      cartItems.forEach((i, index) => {
        const itemLabel = i.size ? `${i.name} (Size ${i.size})` : i.name;
        html += `
          <div class="cart-item-row">
            <span style="flex:1;">${itemLabel} x${i.qty} = $${(i.price * i.qty).toFixed(2)}</span>
            <div class="cart-item-actions">
              <button onclick="decreaseQty(${index})">−</button>
              <button onclick="increaseQty(${index})">+</button>
              <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
            </div>
          </div>
        `;
        total += i.price * i.qty;
      });
      cartList.innerHTML = html;
    }

    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
      cartTotal.textContent = 'TOTAL: $' + total.toFixed(2);
    }
    if (cartCount) {
      const textSpan = cartCount.querySelector('.text');
      if (textSpan) {
        textSpan.textContent = 'Cart(' + cartItems.reduce((a,b)=>a+b.qty,0) + ')';
      }
    }
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  } catch (error) {
    console.error('Error updating cart display:', error);
  }
}

// FIX #3: Add Error Handling
function addToCart(item) {
  try {
    if (!item || !item.name || typeof item.price !== 'number') {
      throw new Error('Invalid item object');
    }
    if (item.sizes) {
      item.sizes.forEach(size => {
        addToCart({ ...item, name: `${item.name} (${size})`, size, sizes: undefined });
      });
      return;
    }
    const qtyToAdd = item.qty || 1;
    const itemKey = item.size ? `${item.name} (Size ${item.size})` : item.name;
    let existing = cartItems.find(i => (i.size ? `${i.name} (Size ${i.size})` : i.name) === itemKey);
    if (existing) {
      existing.qty += qtyToAdd;
      showToast(item.name + ' - Updated quantity to ' + existing.qty);
    } else {
      cartItems.push({ ...item, qty: qtyToAdd });
      showToast('✓ ' + item.name + (item.size ? ` (Size ${item.size})` : '') + ' added to cart!');
    }
    updateCart();
    openCartCenter();
  } catch (error) {
    console.error('Error adding item to cart:', error);
    showToast('Failed to add item. Please try again.', 4000);
  }
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  updateCart();
}

function increaseQty(index) {
  cartItems[index].qty++;
  updateCart();
}

function decreaseQty(index) {
  cartItems[index].qty--;
  if (cartItems[index].qty <= 0) cartItems.splice(index, 1);
  updateCart();
}

// ✅ FIX #2, #14: Improved Cart Persistence with Validation
function getCartTotal() {
  return cartItems.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.every(item => 
        item && typeof item.name === 'string' && 
        typeof item.price === 'number' && 
        typeof item.qty === 'number' && item.qty > 0
      )) {
        cartItems = parsed;
      } else {
        console.warn('Invalid cart data, clearing corrupted cache');
        localStorage.removeItem('cartItems');
        cartItems = [];
      }
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
    }
    updateThemeToggle();

    loadWishlist();
    updateLikedCount();
    applyWishlistIcons();
    updateCart();
    initSearch();
    
    // Add event listeners for .box elements
    document.querySelectorAll('.box').forEach(box => {
      box.addEventListener('click', () => {
        const cat = box.dataset.category;
        if (cat) openDive(cat);
      });
    });
    
    // Initialize hash routing
    const initialHash = window.location.hash || '#/';
    if (initialHash !== '#/') {
      window.onhashchange();
    }
  } catch (error) {
    console.error('Error restoring cart from localStorage:', error);
    localStorage.removeItem('cartItems');
    cartItems = [];
    updateCart();
  }
});

function openWhatsApp() {
  if (!cartItems.length) {
    showToast('Your cart is empty. Add items before checking out.', 4000);
    return;
  }
  let msg = 'Hello, I want to order:\n' + cartItems.map(i => `${i.qty}x ${i.name} - $${(i.price * i.qty).toFixed(2)}`).join('\n') + `\n\nTOTAL: $` + getCartTotal();
  window.open('https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(msg), '_blank');
}

function toggleOrderOptions() {
  const panel = document.getElementById('order-options');
  const btn = document.getElementById('order-toggle-btn');
  const footer = document.getElementById('cart-footer');
  if (!panel || !btn || !footer) return;
  const isHidden = panel.classList.contains('hidden');
  if (isHidden) {
    panel.classList.remove('hidden');
    panel.appendChild(btn); // move button to end of panel
    btn.textContent = 'HIDE ORDER';
  } else {
    panel.classList.add('hidden');
    footer.insertBefore(btn, panel); // move back before panel
    btn.textContent = 'ORDER';
  }
}

function openEmailCheckout() {
  if (!cartItems.length) {
    showToast('Your cart is empty. Add items before checking out.', 4000);
    return;
  }
  let msg = 'Hello, I want to order:\n' + cartItems.map(i => `${i.qty}x ${i.name} - $${(i.price * i.qty).toFixed(2)}`).join('\n') + `\n\nTOTAL: $` + getCartTotal();
  window.location.href = 'mailto:' + config.email + '?subject=Order&body=' + encodeURIComponent(msg);
}

function showHome(useTransition = true) {
  navigationState.saveState('home');
  const transition = document.getElementById('cream-transition');

  if (useTransition && transition) {
    transition.classList.add('active'); // start fade in
  }

  // 👇 WAIT until cream is fully visible
  setTimeout(() => {

    hideSearchOverlay();
    const home = document.getElementById('home');
    const deepDive = document.getElementById('deep-dive');
    const wishlistSection = document.getElementById('wishlist-section');

    deepDive.classList.remove('active');
    deepDive.classList.add('hidden');
    wishlistSection.classList.remove('active');
    wishlistSection.classList.add('hidden');
    home.style.display = 'block';
    document.body.style.overflow = '';
    document.getElementById('backBtn').style.display = 'none';

    window.scrollTo({ top: scrollPositions['#/'] || 0, behavior: 'auto' });
    currentDive = '';
    window.location.hash = '#/';

    const categoryGrid = document.querySelector('.category-grid');
    if (categoryGrid) {
      categoryGrid.style.display = '';  // Remove inline style to let CSS grid apply
    }

    // 👇 HOLD at full cream briefly
    setTimeout(() => {
      transition.classList.remove('active'); // fade out
    }, 200);

  }, 500); // must match CSS (1s)
}

// --- SEARCH ---
function toggleSearch() {
  const s = document.getElementById('search-overlay');
  if (!s) return;
  s.classList.toggle('active');
  if (s.classList.contains('active')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
  }
}

// FIX #18: Show Spinner Only if Search Takes > 300ms
let searchStartTime = null;
let spinnerTimeout = null;
let searchOverlayBTimeout = null;
let searchOverlayBHideTimeout = null;

function spinSearch(duration = 2000) {
  const spinner = document.getElementById('search-spinner');
  if (!spinner) return;
  
  searchStartTime = Date.now();
  spinnerTimeout = setTimeout(() => {
    spinner.style.display = 'block';
  }, 300);

  setTimeout(() => {
    if (spinnerTimeout) clearTimeout(spinnerTimeout);
    spinner.style.display = 'none';
  }, duration);
}

function stopSpinner() {
  if (spinnerTimeout) clearTimeout(spinnerTimeout);
  const spinner = document.getElementById('search-spinner');
  if (spinner) spinner.style.display = 'none';
}

// =========================
// FULL SEARCH SYSTEM
// =========================

function initSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  // Safeguard: only proceed if search elements exist
  if (!searchInput || !searchBtn) {
    console.warn('Search elements not found in DOM');
    return;
  }

  const categorySuggestionsEl = document.getElementById('category-suggestions');

  // -----------------------
  // PERFORM SEARCH (with Smart Spinner)
  // -----------------------
  function performSearch() {
    try {
      if (!searchInput) return;
      const q = searchInput.value.toLowerCase().trim();
      if (!q) return;

      const cream = document.getElementById('cream-transition');
      if (cream) {
        cream.classList.add('active');
      }

      const home = document.getElementById('home');
      if (home) home.style.display = 'none';

      spinSearch(1100);
      showSearchOverlayB();

      const overlay = document.getElementById('search-overlay');
      if (overlay) {
        overlay.classList.remove('active');
      }

      searchInput.blur();

      const resultsContainer = document.getElementById('search-results');
      if (resultsContainer) {
        resultsContainer.classList.remove('active');
      }

      const foundCategory = Object.keys(categoryMap).find(key => q === key || q === key + 's');

      if (foundCategory) {
        stopSpinner();
        openDive(categoryMap[foundCategory], false);
        setTimeout(() => {
          if (cream) cream.classList.remove('active');
        }, 400);
        return;
      }

      const results = [];
      Object.keys(allProducts).forEach(cat => {
        allProducts[cat].forEach(item => {
          if (item.name.toLowerCase().includes(q)) results.push(item);
        });
      });

      stopSpinner();
      if (results.length === 0) {
        showNoItemsPage(q);
        setTimeout(() => {
          if (cream) cream.classList.remove('active');
        }, 400);
        return;
      }

      openSearchResults(results, q);
      setTimeout(() => {
        if (cream) cream.classList.remove('active');
      }, 400);
    } catch (error) {
      console.error('Search error:', error);
      stopSpinner();
      alert('Search failed. Please try again.');
    }
  }

  // Event listeners
  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      performSearch();
    }
  });

  document.addEventListener('click', e => {
    if (!categorySuggestionsEl) return;
    if (e.target !== categorySuggestionsEl && !categorySuggestionsEl.contains(e.target)) {
      categorySuggestionsEl.style.display = 'none';
    }
  });

  document.querySelectorAll('.box[role="button"]').forEach(box => {
    box.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        box.click();
      }
    });
  });
  }
// === Search from hash ===
function performSearchFromHash(query) {
  if (!query) return;
  const foundCategory = Object.keys(categoryMap).find(key => query === key || query === key + 's');
  if (foundCategory) {
    openDive(categoryMap[foundCategory], false);
  } else {
    const results = [];
    Object.keys(allProducts).forEach(cat => {
      allProducts[cat].forEach(item => {
        if (item.name.toLowerCase().includes(query.toLowerCase())) results.push(item);
      });
    });
    if (results.length === 0) {
      showNoItemsPage(query);
      return;
    }
    openSearchResults(results, query);
  }
}

// === Cream Overlay B for search results ===
function showSearchOverlayB() {
  const overlayB = document.getElementById('search-overlay-b');
  if (!overlayB) return;

  if (searchOverlayBTimeout) {
    clearTimeout(searchOverlayBTimeout);
    searchOverlayBTimeout = null;
  }
  if (searchOverlayBHideTimeout) {
    clearTimeout(searchOverlayBHideTimeout);
    searchOverlayBHideTimeout = null;
  }

  overlayB.style.transition = 'opacity 1.5s ease';
  overlayB.classList.add('active');
  overlayB.style.opacity = '1';

  searchOverlayBTimeout = setTimeout(() => {
    overlayB.style.opacity = '0';
    searchOverlayBHideTimeout = setTimeout(() => {
      overlayB.classList.remove('active');
      searchOverlayBHideTimeout = null;
    }, 1500);
    searchOverlayBTimeout = null;
  }, 500);
}

function hideSearchOverlay() {
  const overlayB = document.getElementById('search-overlay-b');
  if (!overlayB) return;

  if (searchOverlayBTimeout) {
    clearTimeout(searchOverlayBTimeout);
    searchOverlayBTimeout = null;
  }
  if (searchOverlayBHideTimeout) {
    clearTimeout(searchOverlayBHideTimeout);
    searchOverlayBHideTimeout = null;
  }

  overlayB.style.transition = 'none';
  overlayB.style.opacity = '0';
  overlayB.classList.remove('active');
}

// -----------------------
// OPEN DEEP DIVE
// -----------------------

function openDive(category, useTransition = true) {
  const transition = document.getElementById('cream-transition');

  // Close any open overlays
  if (document.getElementById('menu-overlay')?.classList.contains('active')) toggleMenu();
  if (document.getElementById('search-overlay')?.classList.contains('active')) toggleSearch();
  if (cart?.classList.contains('active')) hideCart();

  // Ensure modal and overlay are closed
  document.getElementById('image-modal')?.classList.add('hidden');
  document.getElementById('overlay-bg')?.classList.remove('active');

  navigationState.saveState('dive', { category: category });
  const home = document.getElementById('home');
  const deepDive = document.getElementById('deep-dive');
  const galleryEl = document.getElementById('gallery');

  if (!scrollPositions['#/']) scrollPositions['#/'] = window.scrollY;

  function showDeepDive() {
    if (home) home.style.display = 'none';

    // Hide category grid
    const categoryGrid = document.querySelector('.category-grid');
    if (categoryGrid) {
      categoryGrid.style.display = 'none';
    }

    if (deepDive) {
      deepDive.classList.remove('hidden');
      deepDive.classList.add('active');
    }
    document.body.style.overflow = 'visible';
    document.getElementById('backBtn')?.style.display = 'flex';

    const items = allProducts[category] || [];
    let html = '';
    items.forEach(item => {
      html += createProductHTML(item, category);
    });

    if (galleryEl) {
      galleryEl.innerHTML = html;
      galleryEl.classList.remove('no-items');
      galleryEl.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => handleAddToCart(btn));
      });
    }

    applyWishlistIcons();

    document.querySelectorAll('.add-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.card');
        if (!card) return;
        const name = card.querySelector('h3')?.innerText || '';
        const price = card.querySelector('p')?.innerText || '';
        const qty = card.querySelector('.qty')?.value || 1;
        const size = card.querySelector('.size')?.value || '';

        addToCart({
          name,
          price,
          qty,
          size
        });
      });
    });

    if (!scrollPositions['/deep-dive']) scrollPositions['/deep-dive'] = {};
    currentDive = category;
    window.scrollTo({ top: scrollPositions['/deep-dive'][category] || 0, behavior: 'auto' });
    window.location.hash = '#/' + category;

    if (transition && useTransition) {
      setTimeout(() => {
        transition.classList.remove('active');
      }, 200);
    }
  }

  if (useTransition && transition) {
    transition.classList.add('active');
    setTimeout(showDeepDive, 500);
  } else {
    showDeepDive();
  }
}

// -----------------------
// OPEN SEARCH RESULTS
// -----------------------
function openSearchResults(results, query) {
  navigationState.saveState('search', { query: query });
  const home = document.getElementById('home');
  const deepDive = document.getElementById('deep-dive');
  const resultsContainer = document.getElementById('search-results');
  const resultsList = document.getElementById('search-results-list');
  const searchInputOverlay = document.getElementById('search-overlay');

  if (searchInputOverlay) {
    searchInputOverlay.classList.remove('active');
  }
  showSearchOverlayB();

  if (home) home.style.display = 'none';
  if (deepDive) deepDive.classList.add('hidden');
  document.body.style.overflow = 'visible';
  document.getElementById('backBtn').style.display = 'block';
  currentDive = '';
  window.location.hash = '#/search?q=' + encodeURIComponent(query);

  let html = '';
  results.forEach((item, idx) => {
    let category = '';
    for (const cat in allProducts) {
      if (allProducts[cat].some(i => i.name === item.name)) {
        category = cat;
        break;
      }
    }
    html += createProductHTML(item, category);
  });

  if (resultsList) {
    resultsList.innerHTML = html;
  }

  if (resultsContainer) {
    resultsContainer.classList.remove('active');
    requestAnimationFrame(() => {
      resultsContainer.classList.add('active');
    });
  }

  document.querySelectorAll('#search-results-list .add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAddToCart(btn));
  });
  applyWishlistIcons();
}

// -----------------------
// SHOW NO ITEMS PAGE
// -----------------------
function showNoItemsPage(query) {
  const home = document.getElementById('home');
  const deepDive = document.getElementById('deep-dive');
  const resultsList = document.getElementById('search-results-list');
  const searchInputOverlay = document.getElementById('search-overlay');

  if (searchInputOverlay) {
    searchInputOverlay.classList.remove('active');
  }

  navigationState.saveState('noItems', { query: query });

  if (home) home.style.display = 'none';
  if (deepDive) deepDive.classList.add('hidden');
  document.body.style.overflow = 'visible';
  const backButton = document.getElementById('backBtn');
  if (backButton) backButton.style.display = 'flex';
  currentDive = '';
  window.location.hash = '#/search?q=' + encodeURIComponent(query);

  if (resultsList) {
    resultsList.innerHTML = `
      <div class="no-items-container">
        <img class="no-items-img" src="images/no-items.png" alt="No items found">
        <div class="no-items-main-btns">
          <button class="main-btn" onclick="toggleSubOptions('notify-options')">Notify Me</button>
          <button class="main-btn" onclick="toggleSubOptions('design-options')">Custom Design</button>
        </div>

        <div id="notify-options" class="sub-options" style="display:none;">
          <button onclick="contactEmail('notify', '${query}')">Email</button>
          <button onclick="contactWhatsApp('notify', '${query}')">WhatsApp</button>
        </div>

        <div id="design-options" class="sub-options" style="display:none;">
          <button onclick="contactEmail('design', '${query}')">Email</button>
          <button onclick="contactWhatsApp('design', '${query}')">WhatsApp</button>
        </div>
      </div>
    `;
  }

  setTimeout(() => {
    showSearchOverlayB();
  }, 100);
}


// SCROLL POSITION SAVE
window.addEventListener('scroll', () => {
  if (currentDive) {
    scrollPositions['/deep-dive'][currentDive] = window.scrollY;
  } else {
    scrollPositions[window.location.hash || '#/'] = window.scrollY;
  }
});

// TOGGLE SUB-OPTIONS
// -----------------------
// CONTACT VIA EMAIL
// -----------------------
function contactEmail(type, query) {
  const subject = type === 'notify'
    ? `Notify me about ${query}`
    : `Custom design request for ${query}`;
  window.location.href = `mailto:${config.email}?subject=${encodeURIComponent(subject)}`;
}

// -----------------------
// CONTACT VIA WHATSAPP
// -----------------------
function contactWhatsApp(type, query) {
  const text = type === 'notify'
    ? `Notify me when "${query}" is available`
    : `I want a custom design for "${query}"`;
  window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
}

function createProductHTML(item, category) {
  const optionsHTML = getOptionsHTML(category);
  return `
    <div class="item-container" data-id="${item.name}">

      <div class="p-slot">
        <img src="${item.photo}" alt="${item.name}">
        <button class="fav-btn ${isInWishlist(item.name) ? 'active' : ''}" data-name="${item.name}" onclick="toggleWishlist(this.getAttribute('data-name'))" style="position: absolute; top: 8px; right: 8px; font-size: 20px; padding: 6px 10px; border-radius: 4px; cursor: pointer; z-index: 10;">${isInWishlist(item.name) ? '♥' : '♡'}</button>
      </div>

      <div class="info-block">
        <div class="info-content">
          <h3>${item.name}</h3>
          <p>$${item.price.toFixed(2)}</p>
        </div>
      </div>

      <div class="card-actions">
        <button class="view-options-btn">VIEW OPTIONS</button>
      </div>

      <div class="options-panel hidden">
        ${optionsHTML}
        <button class="option-btn add-to-cart-btn" data-name="${item.name}" data-price="${item.price}">Add to Cart</button>
        <button class="option-btn hide-options-btn">Hide Options</button>
      </div>

    </div>
  `;
}

function getOptionsHTML(category) {
  const quantityMarkup = `
      <div class="option-group">
        <label class="option-label">QUANTITY</label>
        <div class="quantity-container">
          <button class="qty-btn qty-minus" onclick="changeQty(this, -1)">−</button>
          <span class="quantity-value">1</span>
          <button class="qty-btn qty-plus" onclick="changeQty(this, 1)">+</button>
        </div>
      </div>
    `;

  if (category === 'Shoes') {
    return `
      <div class="option-group">
        <label class="option-label">SIZE</label>
        <select class="size-input option-select">
          <option value="">SIZE</option>
          ${Array.from({length: 26}, (_, i) => i + 20).map(size => `<option value="${size}">${size}</option>`).join('')}
        </select>
      </div>
      ${quantityMarkup}
    `;
  } else if (category === 'Belts') {
    return `
      <div class="option-group">
        <label class="option-label">SIZE</label>
        <select class="size-input option-select">
          <option value="">SIZE</option>
          ${Array.from({length: 20}, (_, i) => i + 30).map(size => `<option value="${size}">${size}</option>`).join('')}
        </select>
      </div>
      ${quantityMarkup}
    `;
  } else if (category === 'Couples' || ['Craft', 'Heritage', 'Atelier', 'Aesthetics'].includes(category)) {
    return `
      <div class="option-group couples-size">
        <div class="size-pair">
          <label class="option-label">MAN</label>
          <select class="size-input-man option-select">
            <option value="">Select</option>
            ${Array.from({length: 20}, (_, i) => i + 30).map(size => `<option value="M${size}">M${size}</option>`).join('')}
          </select>
        </div>
        <div class="size-pair">
          <label class="option-label">LADY</label>
          <select class="size-input-lady option-select">
            <option value="">Select</option>
            ${Array.from({length: 20}, (_, i) => i + 30).map(size => `<option value="L${size}">L${size}</option>`).join('')}
          </select>
        </div>
      </div>
      ${quantityMarkup}
    `;
  } else {
    return quantityMarkup;
  }
}

function toggleSubOptions(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.display = el.style.display === 'none' ? 'flex' : 'none';
  }
}

function toggleOptions(btn) {
  const itemContainer = btn.closest('.item-container');
  if (!itemContainer) return;

  const optionsPanel = itemContainer.querySelector('.options-panel');
  if (!optionsPanel) return;

  const viewButton = itemContainer.querySelector('.view-options-btn');
  if (!viewButton) return;

  const isViewButton = btn === viewButton;
  const isOpen = viewButton.textContent.trim().toUpperCase() === 'HIDE OPTIONS';

  if (isViewButton && !isOpen) {
    // Hide all other panels first
    document.querySelectorAll('.options-panel').forEach(panel => {
      if (panel !== optionsPanel) {
        panel.classList.add('hidden');
      }
    });
    document.querySelectorAll('.view-options-btn').forEach(b => {
      if (b !== viewButton) {
        b.textContent = 'VIEW OPTIONS';
      }
    });
    // Show this panel
    optionsPanel.classList.remove('hidden');
    viewButton.textContent = 'HIDE OPTIONS';
  } else {
    // Hide this panel and reset the view button
    optionsPanel.classList.add('hidden');
    viewButton.textContent = 'VIEW OPTIONS';
  }
}

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('view-options-btn') || e.target.classList.contains('hide-options-btn')) {
    toggleOptions(e.target);
  }
});

// Event delegation for data-category elements
document.addEventListener('click', (e) => {
  const category = e.target.closest('[data-category]');
  if (category) {
    const cat = category.dataset.category;
    if (cat) {
      openDive(cat);
    }
  }
});


