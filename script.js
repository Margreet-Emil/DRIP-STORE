// ── Products Data ──
const products = [
  {
    id: 1, name: 'Void Hoodie', cat: 'tops', price: 138,
    img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&h=800&fit=crop&auto=format',
    tag: 'new'
  },
  {
    id: 2, name: 'Static Cargo Pant', cat: 'bottoms', price: 162, was: 200,
    img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop&auto=format',
    tag: 'sale'
  },
  {
    id: 3, name: 'Block Puffer Jacket', cat: 'outerwear', price: 298,
    img: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&h=800&fit=crop&auto=format',
    tag: 'hot'
  },
  {
    id: 4, name: 'Arch Graphic Tee', cat: 'tops', price: 68,
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop&auto=format',
    tag: 'new'
  },
  {
    id: 5, name: 'Tech Track Jacket', cat: 'outerwear', price: 178,
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop&auto=format',
    tag: ''
  },
  {
    id: 6, name: 'Ripstop Shorts', cat: 'bottoms', price: 98,
    img: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&h=800&fit=crop&auto=format',
    tag: ''
  },
  {
    id: 7, name: 'Utility Cap', cat: 'accessories', price: 52,
    img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=800&fit=crop&auto=format',
    tag: 'hot'
  },
  {
    id: 8, name: 'Canvas Crossbody', cat: 'accessories', price: 118, was: 148,
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop&auto=format',
    tag: 'sale'
  },
]

let cart = []

// ── Render Products ──
function renderGrid(list) {
  document.getElementById('grid').innerHTML = list.map(p => `
    <div class="card">
      <div class="card-thumb">
        ${p.tag ? `<div class="card-badge b-${p.tag}">${p.tag.toUpperCase()}</div>` : ''}
        <img
          src="${p.img}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <button class="card-add" onclick="addToCart(${p.id})">+ Add to Cart</button>
      </div>
      <div class="card-info">
        <div class="card-name">${p.name}</div>
        <div class="card-cat">${p.cat}</div>
        <div class="card-pricing">
          <span class="price">$${p.price}</span>
          ${p.was ? `<span class="price-old">$${p.was}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('')
}

// ── Filter ──
function doFilter(cat, btn) {
  document.querySelectorAll('.fil').forEach(b => b.classList.remove('on'))
  btn.classList.add('on')
  renderGrid(cat === 'all' ? products : products.filter(p => p.cat === cat))
}

// ── Cart: Add ──
function addToCart(id) {
  const p = products.find(x => x.id === id)
  const ex = cart.find(x => x.id === id)
  if (ex) ex.qty++
  else cart.push({ ...p, qty: 1 })
  updateCart()
  showToast(p.name + ' added')
}

// ── Cart: Remove ──
function removeItem(id) {
  cart = cart.filter(x => x.id !== id)
  updateCart()
  renderDrawer()
}

// ── Cart: Change Quantity ──
function changeQty(id, d) {
  const item = cart.find(x => x.id === id)
  if (!item) return
  item.qty += d
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id)
  updateCart()
  renderDrawer()
}

// ── Cart: Update Badge + Total ──
function updateCart() {
  document.getElementById('cartNum').textContent = cart.reduce((s, x) => s + x.qty, 0)
  document.getElementById('totalVal').textContent = '$' + cart.reduce((s, x) => s + x.price * x.qty, 0)
}

// ── Cart: Render Drawer Items ──
function renderDrawer() {
  const el = document.getElementById('drawerBd')
  if (!cart.length) {
    el.innerHTML = '<div class="drawer-empty">Your cart is empty</div>'
    return
  }
  el.innerHTML = cart.map(item => `
    <div class="c-item">
      <div class="c-img">
        <img src="${item.img}" alt="${item.name}" onerror="this.style.display='none'">
      </div>
      <div class="c-info">
        <div class="c-name">${item.name}</div>
        <div class="c-price">$${item.price}</div>
        <div class="c-qty">
          <button class="qb" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qn">${item.qty}</span>
          <button class="qb" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="c-rm" onclick="removeItem(${item.id})">Remove</button>
    </div>
  `).join('')
}

// ── Cart: Open / Close ──
function openCart() {
  renderDrawer()
  document.getElementById('drawer').classList.add('open')
  document.getElementById('overlay').classList.add('open')
}
function closeCart() {
  document.getElementById('drawer').classList.remove('open')
  document.getElementById('overlay').classList.remove('open')
}

// ── Checkout ──
function checkout() {
  if (!cart.length) { showToast('Cart is empty!'); return }
  showToast('Order placed — stay dripped!')
  cart = []
  updateCart()
  renderDrawer()
  closeCart()
}

// ── Newsletter ──
function subscribe() {
  const v = document.getElementById('emailInp').value
  if (!v || !v.includes('@')) { showToast('Enter a valid email'); return }
  showToast("You're on the list!")
  document.getElementById('emailInp').value = ''
}

// ── Toast ──
function showToast(msg) {
  const el = document.getElementById('toastEl')
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), 2600)
}

// ── Ticker ──
const words = [
  'Free Shipping Over $150', '★', 'No Restocks', '★',
  'SS26 Drop Live Now', '★', 'Members Get Early Access', '★',
  'Worldwide Shipping', '★', 'New Drops Every Friday', '★'
]
const track = document.getElementById('tickerTrack')
track.innerHTML = [...words, ...words].map(w => `<span class="ticker-item">${w}</span>`).join('')

// ── Scroll Reveal ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis')
      obs.unobserve(e.target)
    }
  })
}, { threshold: 0.1 })
document.querySelectorAll('.reveal').forEach(el => obs.observe(el))

// ── Init ──
renderGrid(products)
