(() => {
const start = () => {
  if (window.vtTheme || !document.querySelector('#ec-instantsite')) return;
  window.vtTheme = true;

  const C = {
    name: 'TAccessofamily',
    left: 'Wilmington, DE',
    search: 'Search products',
    phone: '+1 321-758-4066',
    email: 'tyler.tennant@sedmail.xyz',
    address: '403 Cushman Rd, Wilmington, DE 19804',
    promos: [], // e.g. ['Free shipping over $50']; empty hides the message
    menu: [], // empty = your top-level categories; or [['Deals', '/products/deals'], ...]
    perks: [], // e.g. ['Easy returns|Within 30 days.']; empty hides the strip
  };

  const D = document, B = D.body, K = B.classList;
  const $ = (s, r = D) => r.querySelector(s);
  // text from the store (category names, URLs) is always escaped before it goes into HTML
  const esc = s => `${s}`.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
  const div = (cls, html) => {
    const e = D.createElement('div');
    e.className = cls;
    e.innerHTML = `<div class="vt-in">${html}</div>`;
    return e;
  };
  const links = a => a.map(([t, u, img]) => `<a href="${esc(u)}">${img ? `<img alt="" src="${esc(img)}">` : ''}${esc(t)}</a>`).join('');
  const page = async u => new DOMParser().parseFromString(await (await fetch(u)).text(), 'text/html');
  const cats = r => [...r.querySelectorAll('.grid-category')].map(c => [$('a', c).title, $('a', c).href, $('img', c)?.src]);

  const logo = `<a class="vt-logo" href="/">${C.name}</a>`;
  const account = [['Account', '/products/account'], ['Cart', '/products/cart']];
  const tel = [C.phone, 'tel:' + C.phone.replace(/[^+\d]/g, '')];
  const mail = ['Contact us', 'mailto:' + C.email];

  const head = D.createElement('header');
  head.className = 'vt-head';
  head.append(
    div('vt-top', `<span>${C.left}</span><p></p><span>${links(account.slice(0, 1))}</span>`),
    div('vt-main', `<button class="vt-burger" aria-label="Menu"></button>${logo}<form action="/products/search"><input name="keyword" type="search" aria-label="Search" placeholder="${C.search}"><button aria-label="Search"></button></form><div class="vt-tel">Call us${links([tel])}</div><a class="vt-acc" href="/products/account">Account</a><a class="vt-cart" href="/products/cart"><em>0</em>Cart<b></b></a>`),
    div('vt-nav', `<a class="vt-all" href="/products">Shop by category</a><nav></nav>${links([mail])}`));
  B.prepend(head);

  const foot = div('vt-foot', `<div>${logo}${links([tel, [C.email, mail[1]]])}${C.address}</div><div class="vt-shop"></div><div><h4>Account</h4>${links(account)}</div><p class="vt-copy">© ${new Date().getFullYear()} ${C.name}</p>`);
  $('#ec-instantsite').after(foot);
  K.add('vt');

  $('.vt-burger').onclick = () => K.toggle('vt-open');

  let n = 0;
  const tick = () => { $('.vt-top p').textContent = C.promos[n++ % C.promos.length]; };
  if (C.promos[0]) {
    tick();
    setInterval(tick, 5000);
  } else $('.vt-top p').style.visibility = 'hidden';

  // the menu and the footer's Shop column fill themselves from the top-level categories
  const menu = a => {
    $('.vt-nav nav').innerHTML = links(a.slice(0, 7).map(c => c.slice(0, 2)));
    $('.vt-shop').innerHTML = '<h4>Shop</h4>' + links(a.slice(0, 5).map(c => c.slice(0, 2)));
  };
  C.menu[0] ? menu(C.menu) : page('/products').then(d => {
    const a = cats(d);
    menu(a[0] ? a : [['All products', '/products']]);
  });

  const onPage = async p => {
    D.querySelectorAll('.vt-band,.vt-chips,.vt-perks').forEach(e => e.remove());
    K.remove('vt-open', 'vt-cat');
    const h = $('.page-title__name'), tile = $('#tile-product-details');
    if (p.type != 'CATEGORY' || !p.categoryId || !h) return;
    const band = div('vt-band', `<div>${$('.ec-breadcrumbs')?.outerHTML || ''}<h1>${esc(h.textContent)}</h1><p>${esc($('.grid__description')?.textContent || '')}</p></div>`);
    tile.before(band, div('vt-chips', links(cats(D))));
    if (C.perks[0]) tile.after(div('vt-perks', C.perks.map(k => `<div><h3>${k.replace('|', '</h3>')}</div>`).join('')));
    K.add('vt-cat');
    const img = $('[property="og:image"]', await page(location.href))?.content;
    if (img) band.firstChild.insertAdjacentHTML('beforeend', `<img alt="" src="${esc(img)}">`);
  };

  // touch Ecwid only after it says it is ready; calling it earlier breaks its cart
  const wait = setInterval(() => {
    const E = window.Ecwid;
    if (!E?.OnAPILoaded) return;
    clearInterval(wait);
    E.OnAPILoaded.add(() => {
      const total = v => { $('.vt-cart b').textContent = E.formatCurrency(v); };
      total(0);
      E.OnPageLoaded.add(onPage);
      E.OnCartChanged.add(c => {
        $('.vt-cart em').textContent = c.productsQuantity || 0;
        E.Cart.calculateTotal(o => total(o?.total || 0));
      });
    });
  }, 200);
};
document.readyState == 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
