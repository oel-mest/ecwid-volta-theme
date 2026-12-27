/* TAccessofamily storefront theme. Edit the store details at the top; everything else fills in from Ecwid. */
(() => {
const S = {
  name: 'TAccessofamily',
  phone: '+1 321-758-4066',
  email: 'tyler.tennant@sedmail.xyz',
  address: '403 Cushman Rd, Wilmington, DE 19804',
  hero: {
    image: 'https://images.pexels.com/photos/8985667/pexels-photo-8985667.jpeg?auto=compress&cs=tinysrgb&w=2000',
    title: 'Car lifts and shop equipment',
    text: 'Two-post, four-post and scissor lifts, motorcycle lift tables and tire machines.',
    button: 'Shop all products',
  },
  // [name, link]. A link starting with ? is a search; it shows only once the store has products.
  menu: [
    ['2-Post Lifts', '/products/2-post-car-lifts'],
    ['4-Post Lifts', '?parking'],
    ['Scissor Lifts', '?Scissor'],
    ['Motorcycle Lifts', '?Motorcycle'],
    ['Tire Machines', '?Tire'],
  ],
};

const D = document;
const $ = (s, r = D) => r.querySelector(s);
const esc = s => `${s ?? ''}`.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const el = (tag, cls, html) => Object.assign(D.createElement(tag), { className: cls, innerHTML: html });
const href = u => u[0] == '?' ? '/products/search?keyword=' + encodeURIComponent(u.slice(1)) : u;
const links = a => a.map(([t, u]) => `<a href="${esc(href(u))}">${esc(t)}</a>`).join('');
const tel = 'tel:' + S.phone.replace(/[^+\d]/g, '');
const mail = 'mailto:' + S.email;
const logo = `<a class="vt-logo" href="/">${esc(S.name)}</a>`;

const products = page => [...page.querySelectorAll('.grid-product')].map(p => {
  const a = $('a[href*="/products/"]', p), img = $('img', p);
  return {
    url: a?.getAttribute('href'),
    name: ($('.grid-product__title-inner', p) || a)?.textContent.trim(),
    price: $('.grid-product__price-value, .grid-product__price-amount', p)?.textContent.trim(),
    image: img?.getAttribute('src') || img?.dataset.src,
  };
}).filter(p => p.url && p.name);

const start = () => {
  const site = $('#ec-instantsite');
  if (window.vtTheme || !site) return;
  window.vtTheme = 'simple-1';
  const body = D.body.classList, home = location.pathname == '/';

  const head = el('header', 'vt-head', `
    <div class="vt-main"><div class="vt-in">
      <button class="vt-burger" aria-label="Menu" aria-expanded="false"></button>${logo}
      <form action="/products/search"><input name="keyword" type="search" aria-label="Search" placeholder="Search products"><button aria-label="Search"></button></form>
      <a class="vt-tel" href="${tel}">${esc(S.phone)}</a>
      <a class="vt-acc" href="/products/account">Account</a>
      <a class="vt-cart" href="/products/cart">Cart<em>0</em></a>
    </div></div>
    <nav class="vt-nav"><div class="vt-in"></div></nav>`);
  D.body.prepend(head);
  const burger = $('.vt-burger');
  burger.onclick = () => burger.setAttribute('aria-expanded', body.toggle('vt-open'));

  const foot = el('footer', 'vt-foot', `<div class="vt-in">
    <div>${logo}<a href="${tel}">${esc(S.phone)}</a><a href="${mail}">${esc(S.email)}</a><p>${esc(S.address)}</p></div>
    <div><h2>Shop</h2><div class="vt-shop"></div></div>
    <div><h2>Account</h2>${links([['Sign in', '/products/account'], ['Cart', '/products/cart']])}</div>
  </div>`);
  // Ecwid's own footer keeps the legal links, so ours goes right above it
  const legal = $('.ins-tile--footer');
  legal ? legal.before(foot) : site.after(foot);

  if (home) {
    const h = S.hero;
    head.after(el('main', 'vt-home', `
      <section class="vt-hero"><img alt="" src="${esc(h.image)}"><div class="vt-in">
        <h1>${esc(h.title)}</h1><p>${esc(h.text)}</p><a class="vt-btn" href="/products">${esc(h.button)}</a>
      </div></section>
      <section class="vt-products" hidden><div class="vt-in"><h2>Popular equipment</h2><a href="/products">View all</a><div class="vt-grid"></div></div></section>
      <section class="vt-help"><div class="vt-in"><div><h2>Need help choosing?</h2><p>Tell us what you want to lift and how much space you have.</p></div>
        <p><a class="vt-btn" href="${tel}">Call ${esc(S.phone)}</a><a class="vt-btn vt-line" href="${mail}">Email us</a></p></div></section>`));
    body.add('vt-ishome');
  }
  body.add('vt');

  const menu = hasProducts => {
    const items = [['All products', '/products'], ...S.menu.filter(m => hasProducts || m[1][0] != '?')];
    $('.vt-nav .vt-in').innerHTML = $('.vt-shop').innerHTML = links(items);
    const here = location.pathname + location.search;
    head.querySelectorAll('.vt-nav a').forEach(a => a.getAttribute('href') == here && a.setAttribute('aria-current', 'page'));
  };
  menu(false);
  fetch('/products').then(r => r.text()).then(t => {
    const list = products(new DOMParser().parseFromString(t, 'text/html'));
    menu(list.length > 0);
    const box = $('.vt-products');
    if (!box || !list.length) return;
    $('.vt-grid').innerHTML = list.slice(0, 8).map(p => `<a href="${esc(p.url)}"><span>${p.image ? `<img alt="" loading="lazy" src="${esc(p.image)}">` : ''}</span><h3>${esc(p.name)}</h3><b>${esc(p.price)}</b></a>`).join('');
    box.hidden = false;
  }).catch(() => {});

  // Every page starts as Ecwid's plain template until this file loads. Chrome and Edge can
  // prepare the next page while the pointer is on its link, so it opens already styled.
  if (HTMLScriptElement.supports?.('speculationrules')) {
    const rules = D.createElement('script');
    rules.type = 'speculationrules';
    rules.textContent = JSON.stringify({ prerender: [{ eagerness: 'moderate', where: { and: [
      { or: [{ href_matches: '/' }, { href_matches: '/products*' }, { href_matches: '/products/*' }] },
      { not: { href_matches: '/products/cart*' } }, { not: { href_matches: '/products/account*' } }, { not: { href_matches: '/products/checkout*' } },
    ] } }] });
    D.head.append(rules);
  }

  // Touch Ecwid only after it says it is ready; calling it earlier breaks its cart.
  const wait = setInterval(() => {
    const E = window.Ecwid;
    if (!E?.OnAPILoaded) return;
    clearInterval(wait);
    E.OnAPILoaded.add(() => {
      E.OnCartChanged.add(c => { $('.vt-cart em').textContent = c.productsQuantity || 0; });
      E.OnPageLoaded.add(p => {
        body.remove('vt-open');
        $('.vt-title')?.remove();
        // the store's front page has no heading of its own
        if (p.type == 'CATEGORY' && !p.categoryId && !home) $('#tile-product-details')?.prepend(el('h1', 'vt-title vt-in', 'All products'));
        // a menu link that is a search reads like a category page
        const item = p.type == 'SEARCH' && S.menu.find(m => m[1] == '?' + p.keywords), title = $('.page-title__name');
        body.toggle('vt-list', !!item);
        if (item && title) title.textContent = item[0];
      });
    });
  }, 100);
};
D.readyState == 'loading' ? D.addEventListener('DOMContentLoaded', start) : start();
})();
