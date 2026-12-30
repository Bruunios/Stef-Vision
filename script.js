// ===== STEF VISION — LOJA + ANIMAÇÕES =====
// Bibliotecas: GSAP + ScrollTrigger + SplitText + Lenis (pasta js/vendor)

/* ---------- DADOS ---------- */
const P = (id, name, cat, brand, badge, color, colorName, base, desc) => ({
  id, name, cat, brand, badge, color, colorName, price: 84.99, desc,
  img: `img/${base}_ft1.webp`,
  photos: [
    { src: `img/${base}_ft1.webp`, label: 'Vista geral' },
    { src: `img/${base}_ft2.webp`, label: 'Detalhe' },
    { src: `img/${base}_ft3.webp`, label: 'No corpo' }
  ]
});
const D_BF = '100% algodão penteado, corte Regular Fit. Listras verticais que alongam a silhueta, logo beija-flor bordado no peito esquerdo. Gola careca com acabamento interno contrastante.';
const D_POLO = 'O primeiro polo da história, criado em 1933. 100% algodão Petit Piqué Nominated Cotton™, Classic Fit. 2 botões de madrepérola genuína. Crocodilo verde bordado com 2.367 pontos de bordado.';
const D_LACO = 'Jersey de algodão 100% gramatura pesada, corte Regular Fit. Estampa acolchoada oversized com crocodilo e escrita LACOSTE efeito 3D no peito.';
const D_ALEA = '60% algodão + 40% poliéster, blend resistente e de secagem rápida. Listras horizontais em blocos largos, gola careca canelada. Logo bordado do jogador de golfe.';

const PRODUCTS = [
  P(1, 'T-Shirt Listrada Brooksfield', 'Camisetas', 'Brooksfield', null, '#1a4d8f', 'Azul', 'bf_azul', D_BF),
  P(2, 'T-Shirt Listrada Brooksfield', 'Camisetas', 'Brooksfield', null, '#0f6b3a', 'Verde', 'bf_verde', D_BF),
  P(3, 'T-Shirt Listrada Brooksfield', 'Camisetas', 'Brooksfield', null, '#1a1a1a', 'Preta', 'bf_preta', D_BF),
  P(5, 'Polo L.12.12 Classic Fit', 'Polos', 'Lacoste', null, '#f0f0f0', 'Branco', 'camisaPolo_bran', D_POLO),
  P(6, 'Polo L.12.12 Classic Fit', 'Polos', 'Lacoste', null, '#cc2233', 'Vermelho', 'camisaPolo_ver', D_POLO),
  P(7, 'Polo L.12.12 Classic Fit', 'Polos', 'Lacoste', null, '#1a1a1a', 'Preta', 'camisaPolo_preta', D_POLO),
  P(8, 'Camiseta Crocodilo Logo Lacoste', 'Camisetas', 'Lacoste', 'NEW', '#1a2744', 'Azul', 'laco_azul', D_LACO),
  P(9, 'Camiseta Crocodilo Logo Lacoste', 'Camisetas', 'Lacoste', 'NEW', '#b01830', 'Vermelho', 'laco_ver', D_LACO),
  P(10, 'Camiseta Crocodilo Logo Lacoste', 'Camisetas', 'Lacoste', 'NEW', '#f0f0f0', 'Branco', 'laco_bran', D_LACO),
  P(11, 'Camiseta Listrada Aleatory', 'Camisetas', 'Aleatory', 'NEW', '#cc2233', 'Vermelho', 'alea_verm', D_ALEA),
  P(14, 'Camiseta Listrada Aleatory', 'Camisetas', 'Aleatory', null, '#1a4d8f', 'Azul', 'alea_azul', D_ALEA),
  P(16, 'Camiseta Listrada Aleatory', 'Camisetas', 'Aleatory', null, '#1a1a1a', 'Preta', 'alea_pre', D_ALEA)
];
const byId = id => PRODUCTS.find(p => p.id === +id);
const variantsOf = p => PRODUCTS.filter(x => x.name === p.name);
const SIZES = ['P', 'M', 'G', 'GG'];
const FREE_SHIP = 299;
const SHIP_COST = 19.9;
const IG_DM = 'https://ig.me/m/stef.vision';
const fmt = n => n.toFixed(2).replace('.', ',');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- ESTADO (salvo no navegador) ---------- */
const store = {
  get() { try { return JSON.parse(localStorage.getItem('sv_store') || '{}'); } catch (e) { return {}; } },
  set(v) { try { localStorage.setItem('sv_store', JSON.stringify(v)); } catch (e) {} }
};
const saved = store.get();
let cart = Array.isArray(saved.cart) ? saved.cart.filter(i => i && byId(i.id) && SIZES.includes(i.size))
  .map(i => ({ id: i.id, size: i.size, qty: Math.min(10, Math.max(1, parseInt(i.qty, 10) || 1)) })) : [];
let wishlist = Array.isArray(saved.wishlist) ? saved.wishlist.filter(id => byId(id)) : [];
const persist = () => store.set({ cart, wishlist });

const root = document.documentElement;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
const anim = hasGSAP && !reduceMotion;
let lenis = null;

const HEART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>';

/* ---------- TOAST ---------- */
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('#toasts').appendChild(el);
  if (anim) gsap.from(el, { y: 30, autoAlpha: 0, duration: 0.5, ease: 'back.out(2)' });
  setTimeout(() => {
    if (anim) gsap.to(el, { y: 20, autoAlpha: 0, duration: 0.3, onComplete: () => el.remove() });
    else el.remove();
  }, 2800);
}

/* ---------- CARD DE PRODUTO ---------- */
function cardHTML(p) {
  const wished = wishlist.includes(p.id);
  const sw = variantsOf(p).map(v =>
    `<button class="swatch${v.id === p.id ? ' on' : ''}" style="background:${v.color}" data-variant="${v.id}" aria-label="Cor ${esc(v.colorName)}" title="${esc(v.colorName)}"></button>`
  ).join('');
  return `
  <article class="p-card" data-id="${p.id}">
    <div class="p-top">
      <button class="p-media" data-open="${p.id}" data-cursor="Ver" aria-label="Ver ${esc(p.name)} ${esc(p.colorName)}">
        <img class="img-main" src="${p.photos[0].src}" alt="${esc(p.name)} ${esc(p.colorName)}" loading="lazy">
        <img class="img-alt" src="${p.photos[2].src}" alt="" loading="lazy" aria-hidden="true">
      </button>
      ${p.badge ? `<span class="p-badge">${p.badge}</span>` : ''}
      <button class="p-wish${wished ? ' on' : ''}" data-wish="${p.id}" aria-label="Favoritar">${HEART}</button>
      <button class="p-quick" data-open="${p.id}">Escolher tamanho</button>
    </div>
    <div class="p-body">
      <div class="p-meta"><span class="p-cat">${p.cat}</span><span class="p-brand">${p.brand}</span></div>
      <button class="p-name" data-open="${p.id}">${esc(p.name)}</button>
      <div class="p-foot">
        <span class="p-price">R$ ${fmt(p.price)}</span>
        <div class="swatches">${sw}</div>
      </div>
    </div>
  </article>`;
}

/* ---------- DROPS ---------- */
$('#drops-grid').innerHTML = [8, 5, 11, 1].map(id => cardHTML(byId(id))).join('');

/* ---------- CATÁLOGO ---------- */
const filters = { cat: 'TUDO', brand: 'TODAS', sort: 'default' };
const CATS = ['TUDO', 'Camisetas', 'Polos', 'Favoritos'];
const BRANDS = ['TODAS', ...new Set(PRODUCTS.map(p => p.brand))];

function renderFilters() {
  $('#cat-filter').innerHTML = CATS.map(c => {
    const n = c === 'TUDO' ? PRODUCTS.length : c === 'Favoritos' ? wishlist.length : PRODUCTS.filter(p => p.cat === c).length;
    const label = c === 'Favoritos' ? '♥ Favoritos' : c;
    return `<button class="chip red-chip${filters.cat === c ? ' active' : ''}" data-cat="${c}" role="tab" aria-selected="${filters.cat === c}">${label} <small>${n}</small></button>`;
  }).join('');
  $('#brand-filter').innerHTML = BRANDS.map(b =>
    `<button class="chip${filters.brand === b ? ' active' : ''}" data-brand-filter="${b}">${b}</button>`
  ).join('');
}

function filtered() {
  let list = PRODUCTS.filter(p =>
    (filters.cat === 'TUDO' || (filters.cat === 'Favoritos' ? wishlist.includes(p.id) : p.cat === filters.cat)) &&
    (filters.brand === 'TODAS' || p.brand === filters.brand));
  if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (filters.sort === 'new') list = [...list.filter(p => p.badge), ...list.filter(p => !p.badge)];
  return list;
}

function renderCatalog(animate) {
  const grid = $('#catalog-grid');
  const list = filtered();
  const paint = () => {
    grid.innerHTML = list.map(cardHTML).join('');
    $('#empty-msg').hidden = list.length > 0;
    $('#cat-total').textContent = `(${list.length})`;
    if (animate && anim) {
      gsap.fromTo(grid.children, { y: 40, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.05, ease: 'expo.out', clearProps: 'transform' });
    }
    if (anim) ScrollTrigger.refresh();
    bindTilt(grid);
  };
  if (animate && anim && grid.children.length) {
    gsap.to(grid.children, { y: 20, autoAlpha: 0, duration: 0.22, stagger: 0.02, ease: 'power2.in', onComplete: paint });
  } else paint();
}
renderFilters();
renderCatalog(false);

document.addEventListener('click', e => {
  const c = e.target.closest('[data-cat]');
  if (c) { filters.cat = c.dataset.cat; renderFilters(); renderCatalog(true); }
  const b = e.target.closest('[data-brand-filter]');
  if (b) { filters.brand = b.dataset.brandFilter; renderFilters(); renderCatalog(true); }
});
$('#sort-select').addEventListener('change', e => { filters.sort = e.target.value; renderCatalog(true); });

/* ---------- CLIQUES NOS CARDS ---------- */
document.addEventListener('click', e => {
  const sw = e.target.closest('.p-card .swatch');
  if (sw) {
    const card = sw.closest('.p-card');
    const p = byId(sw.dataset.variant);
    const fresh = document.createElement('div');
    fresh.innerHTML = cardHTML(p).trim();
    const el = fresh.firstElementChild;
    card.replaceWith(el);
    bindTilt(el.parentElement);
    if (anim) gsap.from(el.querySelector('.img-main'), { scale: 1.15, autoAlpha: 0, duration: 0.6, ease: 'expo.out' });
    return;
  }
  const w = e.target.closest('[data-wish]');
  if (w) { toggleWish(+w.dataset.wish); return; }
  const o = e.target.closest('[data-open]');
  if (o) { openProduct(+o.dataset.open); }
});

/* ---------- FAVORITOS ---------- */
function updateWishUI() {
  const n = wishlist.length;
  const badge = $('#wish-count');
  badge.textContent = n; badge.hidden = n === 0;
  $$('[data-wish]').forEach(b => b.classList.toggle('on', wishlist.includes(+b.dataset.wish)));
}
function toggleWish(id) {
  const on = !wishlist.includes(id);
  wishlist = on ? [...wishlist, id] : wishlist.filter(x => x !== id);
  persist(); updateWishUI(); renderFilters();
  $$(`[data-wish="${id}"]`).forEach(b => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
  if (current && current.id === id) $('#pm-wish').classList.toggle('on', on);
  toast(on ? '♥ Adicionado aos favoritos' : 'Removido dos favoritos');
  if (filters.cat === 'Favoritos') renderCatalog(true);
}
$('#wish-open').addEventListener('click', () => {
  filters.cat = 'Favoritos'; filters.brand = 'TODAS';
  renderFilters(); renderCatalog(true); scrollToTarget('#catalogo');
});
updateWishUI();

/* ---------- MODAL DO PRODUTO ---------- */
const modal = $('#product-modal');
let current = null, size = null, qty = 1, photoIdx = 0, lastFocus = null;

function setPhoto(i) {
  photoIdx = i;
  const img = $('#pm-img');
  const ph = current.photos[i];
  const apply = () => { img.src = ph.src; img.alt = `${current.name} — ${ph.label}`; };
  if (anim) gsap.to(img, { autoAlpha: 0, scale: 1.04, duration: 0.18, onComplete: () => { apply(); gsap.to(img, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'expo.out' }); } });
  else apply();
  $$('#pm-thumbs button').forEach((b, k) => b.classList.toggle('on', k === i));
}

function fillProduct(p) {
  current = p; photoIdx = 0;
  $('#pm-img').src = p.photos[0].src;
  $('#pm-img').alt = `${p.name} — ${p.photos[0].label}`;
  $('#pm-thumbs').innerHTML = p.photos.map((ph, i) => `<button class="${i === 0 ? 'on' : ''}" data-photo="${i}" aria-label="${ph.label}"><img src="${ph.src}" alt=""></button>`).join('');
  $('#pm-cat').textContent = p.cat;
  $('#pm-brand').textContent = p.brand;
  $('#pm-badge').hidden = !p.badge;
  $('#pm-name').textContent = p.name;
  $('#pm-price').innerHTML = `R$ ${fmt(p.price)}<small>ou 3x de R$ ${fmt(p.price / 3)} sem juros</small>`;
  $('#pm-desc').textContent = p.desc;
  $('#pm-color-name').textContent = p.colorName;
  $('#pm-swatches').innerHTML = variantsOf(p).map(v => `<button class="${v.id === p.id ? 'on' : ''}" style="background:${v.color}" data-pm-variant="${v.id}" aria-label="Cor ${esc(v.colorName)}" title="${esc(v.colorName)}"></button>`).join('');
  $('#pm-wish').classList.toggle('on', wishlist.includes(p.id));
}

function renderSizes() {
  $('#pm-sizes').innerHTML = SIZES.map(s => `<button class="${s === size ? 'on' : ''}" data-size="${s}">${s}</button>`).join('');
  $('#pm-size-hint').hidden = !!size;
}

function openProduct(id) {
  const p = byId(id);
  if (!p) return;
  lastFocus = document.activeElement;
  size = null; qty = 1;
  $('#pm-qty').textContent = qty;
  $('#pm-add').classList.remove('done');
  $('#pm-add').textContent = 'Adicionar ao carrinho';
  fillProduct(p); renderSizes();
  modal.hidden = false;
  if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';
  if (anim) {
    gsap.fromTo('.modal-backdrop', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 });
    gsap.fromTo('.modal-sheet', { y: 80, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
    gsap.from('.pm-info > *', { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.04, delay: 0.15, ease: 'expo.out' });
  }
  setTimeout(() => $('.modal-close').focus(), 50);
}
function closeProduct() {
  const done = () => { modal.hidden = true; if (lenis) lenis.start(); else document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  if (anim) {
    gsap.to('.modal-sheet', { y: 60, autoAlpha: 0, duration: 0.3, ease: 'power2.in' });
    gsap.to('.modal-backdrop', { autoAlpha: 0, duration: 0.3, onComplete: done });
  } else done();
}
modal.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return closeProduct();
  const ph = e.target.closest('[data-photo]');
  if (ph) return setPhoto(+ph.dataset.photo);
  const v = e.target.closest('[data-pm-variant]');
  if (v) { fillProduct(byId(v.dataset.pmVariant)); if (anim) gsap.from('#pm-img', { scale: 1.1, autoAlpha: 0, duration: 0.5, ease: 'expo.out' }); return; }
  const s = e.target.closest('[data-size]');
  if (s) { size = s.dataset.size; renderSizes(); return; }
});
$('#pm-minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); $('#pm-qty').textContent = qty; });
$('#pm-plus').addEventListener('click', () => { qty = Math.min(10, qty + 1); $('#pm-qty').textContent = qty; });
$('#pm-wish').addEventListener('click', () => toggleWish(current.id));
$('#pm-add').addEventListener('click', () => {
  if (!size) {
    const h = $('#pm-size-hint');
    h.classList.remove('shake'); void h.offsetWidth; h.classList.add('shake');
    return;
  }
  addToCart(current.id, size, qty);
  const btn = $('#pm-add');
  btn.classList.add('done'); btn.textContent = '✓ Adicionado!';
  setTimeout(() => { closeProduct(); setTimeout(openCart, 350); }, 650);
});
// Arrastar/deslizar a foto no celular
(function swipe() {
  let x0 = null;
  const main = $('.pm-main');
  main.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  main.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) setPhoto((photoIdx + (dx < 0 ? 1 : -1) + 3) % 3);
    x0 = null;
  });
})();

/* ---------- CARRINHO ---------- */
const drawer = $('#cart-drawer');
function addToCart(id, sz, q) {
  const ex = cart.find(i => i.id === id && i.size === sz);
  if (ex) ex.qty = Math.min(10, ex.qty + q); else cart.push({ id, size: sz, qty: q });
  persist(); renderCart();
  const c = $('#cart-count');
  c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  toast(`✓ ${byId(id).name} (${sz}) adicionado`);
}
function cartTotal() { return cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0); }
function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  $('#cart-count').textContent = count;
  $('#cart-items-label').textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
  const total = cartTotal();
  const body = $('#cart-body');
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><b>Seu carrinho está vazio</b><span>Bora escolher umas peças?</span></div>`;
    $('#cart-foot').hidden = true; $('#ship-bar').hidden = true;
    return;
  }
  $('#cart-foot').hidden = false; $('#ship-bar').hidden = false;
  body.innerHTML = cart.map((i, k) => {
    const p = byId(i.id);
    return `<div class="cart-item">
      <img src="${p.img}" alt="">
      <div>
        <div class="ci-name">${esc(p.name)}</div>
        <div class="ci-meta">${esc(p.colorName)} • Tamanho ${i.size}</div>
        <div class="ci-row">
          <div class="qty"><button data-ci-minus="${k}" aria-label="Diminuir">−</button><span>${i.qty}</span><button data-ci-plus="${k}" aria-label="Aumentar">+</button></div>
          <div><div class="ci-price">R$ ${fmt(p.price * i.qty)}</div><button class="ci-remove" data-ci-remove="${k}">remover</button></div>
        </div>
      </div>
    </div>`;
  }).join('');
  const free = total >= FREE_SHIP;
  $('#ship-text').className = free ? 'ok' : '';
  $('#ship-text').innerHTML = free ? '✓ Você ganhou frete grátis!' : `Faltam <b>R$ ${fmt(FREE_SHIP - total)}</b> para frete grátis`;
  $('#ship-fill').style.width = Math.min(100, total / FREE_SHIP * 100) + '%';
  $('#cart-subtotal').textContent = `R$ ${fmt(total)}`;
  $('#cart-ship').textContent = free ? 'Grátis' : `R$ ${fmt(SHIP_COST)}`;
  $('#cart-total').textContent = `R$ ${fmt(total + (free ? 0 : SHIP_COST))}`;
}
drawer.addEventListener('click', e => {
  if (e.target.closest('[data-close-cart]')) return closeCart();
  const m = e.target.closest('[data-ci-minus]'), pl = e.target.closest('[data-ci-plus]'), r = e.target.closest('[data-ci-remove]');
  if (m) { const i = cart[+m.dataset.ciMinus]; i.qty--; if (i.qty < 1) cart.splice(+m.dataset.ciMinus, 1); }
  else if (pl) { const i = cart[+pl.dataset.ciPlus]; i.qty = Math.min(10, i.qty + 1); }
  else if (r) cart.splice(+r.dataset.ciRemove, 1);
  else return;
  persist(); renderCart();
});
function openCart() {
  drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
  if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';
  if (anim) gsap.from('.cart-item', { x: 40, autoAlpha: 0, duration: 0.5, stagger: 0.06, delay: 0.2, ease: 'expo.out' });
}
function closeCart() {
  drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
  if (lenis) lenis.start(); else document.body.style.overflow = '';
}
$('#cart-open').addEventListener('click', openCart);
$('#checkout').addEventListener('click', async () => {
  const total = cartTotal(), free = total >= FREE_SHIP;
  const lines = cart.map(i => { const p = byId(i.id); return `• ${i.qty}x ${p.name} — ${p.colorName} — Tam. ${i.size} — R$ ${fmt(p.price * i.qty)}`; });
  const msg = `Olá, Stef Vision! Quero fazer esse pedido:\n\n${lines.join('\n')}\n\nSubtotal: R$ ${fmt(total)}\nFrete: ${free ? 'Grátis' : 'R$ ' + fmt(SHIP_COST)}\nTotal: R$ ${fmt(total + (free ? 0 : SHIP_COST))}`;
  let copied = false;
  try { await navigator.clipboard.writeText(msg); copied = true; } catch (e) {}
  toast(copied ? '✓ Pedido copiado! Cola no direct e envia' : 'Abrindo o direct da Stef Vision…');
  window.open(IG_DM, '_blank', 'noopener');
});
renderCart();

/* ---------- BUSCA ---------- */
const search = $('#search');
function openSearch() {
  search.hidden = false; $('#search-input').value = ''; $('#search-results').innerHTML = '';
  if (lenis) lenis.stop();
  if (anim) gsap.fromTo('.search-box', { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'expo.out' });
  setTimeout(() => $('#search-input').focus(), 40);
}
function closeSearch() { search.hidden = true; if (lenis) lenis.start(); }
$('#search-open').addEventListener('click', openSearch);
search.addEventListener('click', e => {
  if (e.target.closest('[data-close-search]')) return closeSearch();
  const it = e.target.closest('[data-open]');
  if (it) closeSearch();
});
$('#search-input').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  const out = $('#search-results');
  if (q.length < 2) { out.innerHTML = ''; return; }
  const res = PRODUCTS.filter(p => `${p.name} ${p.cat} ${p.brand} ${p.colorName}`.toLowerCase().includes(q));
  out.innerHTML = res.length ? res.map(p => `<button class="sr-item" data-open="${p.id}"><img src="${p.img}" alt=""><div><b>${esc(p.name)}</b><small>${p.brand} • ${p.colorName}</small></div><span>R$ ${fmt(p.price)}</span></button>`).join('')
    : `<div class="sr-empty">Nenhum resultado para "<b>${esc(q)}</b>"</div>`;
});

/* ---------- TECLADO ---------- */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!modal.hidden) closeProduct();
    else if (drawer.classList.contains('open')) closeCart();
    else if (!search.hidden) closeSearch();
    else if (nav.classList.contains('open')) setMenu(false);
  }
  if ((e.key === '/' || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) && search.hidden && !/input|select|textarea/i.test(document.activeElement.tagName)) {
    e.preventDefault(); openSearch();
  }
});

/* ---------- MENU MOBILE ---------- */
const nav = $('#nav'), menuToggle = $('#menu-toggle'), header = $('#header');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  if (lenis) open ? lenis.stop() : lenis.start();
  if (open && anim) gsap.from('.nav a', { y: 40, autoAlpha: 0, duration: 0.6, stagger: 0.06, delay: 0.2, ease: 'expo.out' });
}
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

/* ---------- LINKS INTERNOS ---------- */
function scrollToTarget(sel) {
  const el = document.querySelector(sel);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: sel === '#top' ? 0 : -60, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  e.preventDefault();
  if (nav.classList.contains('open')) setMenu(false);
  scrollToTarget(id);
});

/* ---------- MARCAS: clique filtra o catálogo ---------- */
$$('.brand-row').forEach(row => row.addEventListener('click', () => {
  filters.brand = row.dataset.brand; filters.cat = 'TUDO';
  renderFilters(); renderCatalog(true); scrollToTarget('#catalogo');
}));

/* ---------- HEADER AO ROLAR ---------- */
let lastY = 0;
function onScroll(y) {
  header.classList.toggle('scrolled', y > 40);
  header.classList.toggle('hidden', y > lastY && y > 600 && !nav.classList.contains('open'));
  lastY = y;
}
const navLinks = $$('.nav a');
function setActive(id) { navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id)); }

/* ---------- TILT 3D NOS CARDS ---------- */
function bindTilt(scope) {
  if (!anim || !finePointer || !scope) return;
  scope.querySelectorAll('.p-card:not([data-tilt])').forEach(card => {
    card.dataset.tilt = '1';
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 10);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
    });
    card.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
}

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */
if (!anim) {
  root.classList.remove('anim');
  window.__animReady = true;
  window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  const io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && setActive(en.target.id)), { rootMargin: '-45% 0px -45% 0px' });
  $$('section[id]').forEach(s => io.observe(s));
  $$('[data-count]').forEach(el => { el.textContent = (+el.dataset.count).toFixed(+(el.dataset.decimals || 0)); });
} else {
  init();
}

function init() {
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.085 });
    lenis.on('scroll', ({ scroll }) => { ScrollTrigger.update(); onScroll(scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop(); // trava a rolagem durante o preloader
  } else {
    window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  }

  gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => {
    const intro = preloader();
    intro.add(heroIntro(), '-=0.5');
    scrollAnimations();
    lookbook();
    brandPreview();
    $$('section[id]').forEach(section => {
      ScrollTrigger.create({ trigger: section, start: 'top 50%', end: 'bottom 50%', onToggle: s => s.isActive && setActive(section.id) });
    });
    bindTilt(document);
    ScrollTrigger.refresh();
  });

  if (finePointer) { customCursor(); magnetic(); logoParallax(); }
}

/* ---------- PRELOADER ---------- */
function preloader() {
  window.__animReady = true;
  const num = $('.pre-num');
  const counter = { v: 0 };
  const tl = gsap.timeline({ onComplete: () => { $('.preloader').remove(); if (lenis) lenis.start(); } });
  tl.from('.pre-word span', { yPercent: 120, duration: 0.7, stagger: 0.04, ease: 'expo.out' })
    .to(counter, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(counter.v); } }, 0.1)
    .to('.pre-word span', { yPercent: -120, duration: 0.5, stagger: 0.02, ease: 'expo.in' }, '+=0.1')
    .to('.pre-count', { autoAlpha: 0, duration: 0.3 }, '<')
    .to('.pre-navy', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.15')
    .to('.pre-red', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.75');
  return tl;
}

/* ---------- HERO ---------- */
function heroIntro() {
  let chars = [];
  if (window.SplitText) $$('.hero .split').forEach(el => { chars = chars.concat(new SplitText(el, { type: 'chars' }).chars); });
  gsap.set(['.hero [data-hero]', '.hero .split', '.hero-logo'], { visibility: 'visible' });

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero-logo', { scale: 0.3, rotate: -18, autoAlpha: 0, duration: 1.4, ease: 'back.out(1.6)' }, 0)
    .from('.burst', { scale: 0.2, autoAlpha: 0, duration: 1.6 }, 0)
    .from('.halo', { scale: 0, duration: 1.4 }, 0.1)
    .from(chars.length ? chars : '.hero .split', { yPercent: 120, rotate: 10, duration: 1.1, stagger: 0.03 }, 0.15)
    .from('.spark', { scale: 0, rotate: -180, duration: 1, stagger: 0.1, ease: 'back.out(3)' }, 0.5)
    .from('.hero [data-hero]', { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5)
    .add(() => countUp('.hero-stats [data-count]'), 0.9);

  // Ao rolar: logo sobe e gira, texto vai embora
  gsap.to('.logo-stage', { yPercent: -20, rotate: 8, scale: 0.9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-copy', { y: -120, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '25% top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-bg-word', { xPercent: -15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  return tl;
}

function countUp(sel) {
  $$(sel).forEach(el => {
    const o = { n: 0 }, dec = +(el.dataset.decimals || 0);
    gsap.to(o, { n: +el.dataset.count, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = o.n.toFixed(dec); } });
  });
}

/* ---------- AO ROLAR ---------- */
function scrollAnimations() {
  $$('[data-reveal]').forEach(el => {
    gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // Títulos das seções com efeito de "corte"
  $$('.section-title').forEach(t => {
    gsap.from(t, { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
  });

  // Cards entram em cascata com giro
  ScrollTrigger.batch('.product-grid .p-card', {
    start: 'top 92%', once: true,
    onEnter: b => gsap.from(b, { y: 80, rotate: 3, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'expo.out', clearProps: 'rotate,y' })
  });

  // Faixas cruzadas: aparecem esticando
  gsap.from('.tape-red', { scaleX: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.tapes', start: 'top 95%', once: true } });
  gsap.from('.tape-navy', { scaleX: 0, duration: 1.2, delay: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.tapes', start: 'top 95%', once: true } });

  // Marquee gigante que acelera e inclina com a velocidade da rolagem
  const track = $('#big-track');
  let x = 0, skew = 0, dir = 1, halfW = track.scrollWidth / 2;
  window.addEventListener('resize', () => { halfW = track.scrollWidth / 2; });
  const half = () => halfW;
  gsap.ticker.add(() => {
    const v = lenis ? lenis.velocity : 0;
    if (v) dir = v > 0 ? 1 : -1;
    x -= (1.2 + Math.abs(v) * 0.6) * dir;
    const h = half();
    if (x <= -h) x += h; if (x > 0) x -= h;
    track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
    skew += ((Math.max(-12, Math.min(12, -v * 0.8))) - skew) * 0.1;
  });

  // CTA
  gsap.from('.split-cta', { yPercent: 115, duration: 1.3, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.cta-title', start: 'top 88%', once: true } });
  gsap.fromTo('.cta-sticker', { rotate: -20, scale: 0.6 }, { rotate: 10, scale: 1, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Rodapé: nome gigante desliza
  gsap.from('.footer-giant', { yPercent: 60, autoAlpha: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer-giant', start: 'top 95%', once: true } });
}

/* ---------- LOOKBOOK: fixa e troca as cores ---------- */
function lookbook() {
  const pin = $('.look-pin');
  const colors = ['Branco', 'Vermelho', 'Preto'];
  const ids = [5, 6, 7];
  const colorEl = $('#look-color'), idxEl = $('#look-index'), btn = $('#look-open'), dots = $$('.look-dots i');
  let step = -1;
  function setStep(s) {
    if (s === step) return;
    const dirDown = s > step;
    step = s;
    pin.dataset.step = s;
    idxEl.textContent = '0' + (s + 1);
    btn.dataset.open = ids[s];
    dots.forEach((d, k) => d.classList.toggle('active', k === s));
    gsap.to(colorEl, {
      yPercent: dirDown ? -110 : 110, duration: 0.25, ease: 'power2.in', onComplete: () => {
        colorEl.textContent = colors[s];
        gsap.fromTo(colorEl, { yPercent: dirDown ? 110 : -110 }, { yPercent: 0, duration: 0.45, ease: 'expo.out' });
      }
    });
  }
  setStep(0);
  gsap.from('.look-text > *', { y: 60, autoAlpha: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: pin, start: 'top 70%', once: true } });
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin, start: 'top top', end: '+=200%', pin: true, scrub: 0.8,
      onUpdate: self => setStep(self.progress < 0.36 ? 0 : self.progress < 0.7 ? 1 : 2)
    }
  });
  tl.fromTo('.look-img[data-i="0"]', { scale: 1.25 }, { scale: 1, duration: 0.6 }, 0)
    .to('.look-img[data-i="1"]', { clipPath: 'inset(0% 0 0 0)', duration: 0.5, ease: 'none' }, 0.5)
    .fromTo('.look-img[data-i="1"]', { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'none' }, 0.5)
    .to('.look-img[data-i="2"]', { clipPath: 'inset(0% 0 0 0)', duration: 0.5, ease: 'none' }, 1.15)
    .fromTo('.look-img[data-i="2"]', { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'none' }, 1.15)
    .to('.look-frame', { rotate: 0, duration: 1.65 }, 0)
    .to({}, { duration: 0.2 });
  gsap.set('.look-frame', { rotate: -3 });
}

/* ---------- MARCAS: imagem segue o mouse ---------- */
function brandPreview() {
  if (!finePointer) return;
  const box = $('.brand-preview'), img = box.querySelector('img');
  const xTo = gsap.quickTo(box, 'x', { duration: 0.5, ease: 'power3' });
  const yTo = gsap.quickTo(box, 'y', { duration: 0.5, ease: 'power3' });
  const rTo = gsap.quickTo(box, 'rotation', { duration: 0.6, ease: 'power3' });
  let lastX = 0;
  $$('.brand-row').forEach(row => {
    row.addEventListener('mouseenter', () => { img.src = row.dataset.img; gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }); });
    row.addEventListener('mouseleave', () => gsap.to(box, { autoAlpha: 0, scale: 0.6, duration: 0.3 }));
    row.addEventListener('mousemove', e => {
      xTo(e.clientX + 30); yTo(e.clientY - 160);
      rTo(Math.max(-15, Math.min(15, (e.clientX - lastX) * 0.8))); lastX = e.clientX;
    });
  });
}

/* ---------- LOGO SEGUE O MOUSE (3D) ---------- */
function logoParallax() {
  const stage = $('#logo-stage'), hero = $('.hero');
  const rx = gsap.quickTo(stage, 'rotationX', { duration: 0.8, ease: 'power3' });
  const ry = gsap.quickTo(stage, 'rotationY', { duration: 0.8, ease: 'power3' });
  const fx = gsap.quickTo('.float-card', 'x', { duration: 1, ease: 'power3' });
  gsap.set(stage, { transformPerspective: 1000 });
  hero.addEventListener('mousemove', e => {
    const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
    ry(nx * 22); rx(-ny * 16); fx(nx * -30);
  });
  hero.addEventListener('mouseleave', () => { rx(0); ry(0); fx(0); });
}

/* ---------- CURSOR ---------- */
function customCursor() {
  root.classList.add('has-cursor');
  const dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = ring.querySelector('.cursor-label');
  gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
  const dX = gsap.quickTo(dot, 'x', { duration: 0.1 }), dY = gsap.quickTo(dot, 'y', { duration: 0.1 });
  const rX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), rY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  let mx = -100, my = -100, state = '';
  function update() {
    const el = document.elementFromPoint(mx, my);
    const view = el && el.closest('[data-cursor]');
    const link = el && el.closest('a, button, select');
    const next = view ? 'view' : link ? 'hover' : '';
    if (next === state && !(view && label.textContent !== view.dataset.cursor)) return;
    state = next;
    ring.classList.toggle('is-view', next === 'view');
    ring.classList.toggle('is-hover', next === 'hover');
    if (view) label.textContent = view.dataset.cursor;
    gsap.to(dot, { scale: next === 'view' ? 0 : 1, duration: 0.25, overwrite: 'auto' });
  }
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dX(mx); dY(my); rX(mx); rY(my); update(); }, { passive: true });
  let tick = false;
  const onS = () => { if (tick) return; tick = true; requestAnimationFrame(() => { tick = false; update(); }); };
  if (lenis) lenis.on('scroll', onS); else window.addEventListener('scroll', onS, { passive: true });
  document.addEventListener('mouseleave', () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 }));
  document.addEventListener('mouseenter', () => gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 }));
}

/* ---------- BOTÕES MAGNÉTICOS ---------- */
function magnetic() {
  $$('.magnetic').forEach(btn => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.3);
    });
    btn.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });
}
