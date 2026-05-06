// ========== CART UTILITIES ==========
async function addToCart(id, name, price, unit) {
  const res = await fetch('/cart/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, name, price, unit, quantity: 1 })
  });
  const data = await res.json();
  if (data.success) {
    updateCartCount(data.cart);
    showToast('🛒 ' + name + ' কার্টে যোগ হয়েছে!');
  }
}

async function updateCartCount(cart) {
  if (!cart) {
    const res = await fetch('/cart/');
    const data = await res.json();
    cart = data.cart || [];
  }
  const total = cart.reduce((s, i) => s + i.quantity, 0);
  const el = document.getElementById('cart-count');
  if (el) {
    el.textContent = total;
    el.style.display = total > 0 ? 'inline' : 'none';
  }
}

// ========== TOAST ==========
function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'toast' + (type === 'error' ? ' error' : '');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== USER SESSION ==========
async function loadUserNav() {
  const res = await fetch('/auth/me');
  const data = await res.json();
  const userBtn = document.getElementById('user-btn');
  if (userBtn) {
    if (data.user) {
      userBtn.innerHTML = `<span>👤</span><span>${data.user.name.split(' ')[0]}</span>`;
      userBtn.href = '#';
      userBtn.onclick = async (e) => {
        e.preventDefault();
        await fetch('/auth/logout');
        showToast('লগআউট হয়েছে');
        setTimeout(() => location.reload(), 1000);
      };
    } else {
      userBtn.innerHTML = `<span>👤</span><span>লগইন</span>`;
      userBtn.href = '/login';
    }
  }
}

// ========== SEARCH ==========
function setupSearch() {
  const btn = document.getElementById('search-btn');
  const input = document.getElementById('search-input');
  if (btn && input) {
    btn.onclick = () => {
      const q = input.value.trim();
      if (q) window.location.href = '/products?search=' + encodeURIComponent(q);
    };
    input.onkeydown = (e) => {
      if (e.key === 'Enter') btn.onclick();
    };
  }
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  loadUserNav();
  updateCartCount();
  setupSearch();
});
