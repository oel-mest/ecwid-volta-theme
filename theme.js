(() => {
const start = () => {
  if (window.vtTheme || !document.querySelector('#ec-instantsite')) return;
  window.vtTheme = 'workshop-1';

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
  const esc = s => `${s ?? ''}`.replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const div = (cls, html) => {
    const e = D.createElement('div');
    e.className = cls;
    e.innerHTML = `<div class="vt-in">${html}</div>`;
    return e;
  };
  const links = a => a.map(([t, u, img]) => `<a href="${esc(u)}">${img ? `<img alt="" src="${esc(img)}">` : ''}${esc(t)}</a>`).join('');
  const page = async u => { const r = await fetch(u); if (!r.ok) throw new Error('Page unavailable'); return new DOMParser().parseFromString(await r.text(), 'text/html'); };
  const cats = r => [...r.querySelectorAll('.grid-category')].flatMap(c => { const a = $('a', c); return a ? [[a.title || a.textContent.trim(), a.getAttribute('href'), $('img', c)?.getAttribute('src')]] : []; });

  const logo = `<a class="vt-logo" href="/">${esc(C.name)}</a>`;
  const account = [['Account', '/products/account'], ['Cart', '/products/cart']];
  const tel = [C.phone, 'tel:' + C.phone.replace(/[^+\d]/g, '')];
  const mail = ['Contact us', 'mailto:' + C.email];

  const head = D.createElement('header');
  head.className = 'vt-head';
  head.append(
    div('vt-top', `<span>${esc(C.left)}</span><p></p><span>${links(account.slice(0, 1))}</span>`),
    div('vt-main', `<button class="vt-burger" aria-label="Menu" aria-expanded="false" aria-controls="vt-menu"></button>${logo}<form action="/products/search"><input name="keyword" type="search" aria-label="Search" placeholder="${esc(C.search)}"><button aria-label="Search"></button></form><div class="vt-tel">Call us${links([tel])}</div><a class="vt-acc" href="/products/account">Account</a><a class="vt-cart" href="/products/cart"><em>0</em>Cart<b></b></a>`),
    div('vt-nav', `<a class="vt-all" href="/products">Shop by category</a><nav id="vt-menu" aria-label="Main navigation"></nav>${links([mail])}`));
  B.prepend(head);

  const foot = div('vt-foot', `<div>${logo}${links([tel, [C.email, mail[1]]])}${esc(C.address)}</div><div class="vt-shop"></div><div><h4>Account</h4>${links(account)}</div><p class="vt-copy">© ${new Date().getFullYear()} ${esc(C.name)}</p>`);
  $('#ec-instantsite').after(foot);
  K.add('vt');

  const closeMenu = () => { K.remove('vt-open'); $('.vt-burger').setAttribute('aria-expanded', 'false'); };
  $('.vt-burger').onclick = () => $('.vt-burger').setAttribute('aria-expanded', String(K.toggle('vt-open')));
  head.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); $('.vt-burger').focus(); } });
  head.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });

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
  }).catch(() => menu([['All products', '/products']]));


  // The workshop landing page is an overlay; native catalog and checkout stay intact.
  const inquiry = subject => 'mailto:' + C.email + '?subject=' + encodeURIComponent(subject);
  const renderHome = () => {
    const isHome = location.pathname.replace(/\/+$/, '') === '' && !/^#!?\//.test(location.hash);
    K.toggle('vt-home', isHome);
    const old = $('.vt-w-workshop');
    if (!isHome) { old?.remove(); return; }
    if (old) return;
    const home = D.createElement('div');
    home.innerHTML = `<div class="vt-w-workshop">
    <section class="vt-w-hero">
      <div class="vt-w-hero-copy">
        <p class="vt-w-eyebrow">
          <span>
          </span> AUTOMOTIVE LIFTS & WORKSHOP EQUIPMENT
        </p>
        <h1>RAISE YOUR WORKSHOP.
RAISE YOUR STANDARD.</h1>
        <p class="vt-w-intro">
          Vehicle lifts and workshop equipment for your next project. Explore the APlusLift range and find your setup.
        </p>
        <div class="vt-w-actions">
          <a class="vt-w-button vt-w-yellow" href="#vt-equipment">EXPLORE EQUIPMENT <span>↗</span>
          </a>
          <a class="vt-w-text-link" href="#vt-lift-guide">Find your setup →</a>
        </div>
        <div class="vt-w-hero-bottom">
          <span>YOUR SPACE. YOUR NEXT PROJECT.</span>
          <span>01 — WORKSHOP SERIES</span>
        </div>
      </div>
      <div class="vt-w-hero-visual">
        <div class="vt-w-visual-top">
          <span>APLUSLIFT / HW-10KOH-A</span>
          <span>01</span>
        </div>
        <img src="https://apluslift.com/cdn/shop/products/apluslift-hw-10koh-2-post-over-head-car-lift_1200x1200.jpg?v=1779970199" alt="APlusLift two-post overhead lift supporting a vehicle" fetchpriority="high" />
        <div class="vt-w-capacity">
          <strong>10,000<span>LB</span>
          </strong>
          <span>RATED LIFTING CAPACITY</span>
        </div>
      </div>
    </section>
    <div class="vt-w-spec-strip">
      <span>
        <b>01</b> VEHICLE LIFTS</span>
      <span>
        <b>02</b> GARAGE EQUIPMENT</span>
      <span>
        <b>03</b> POWERSPORTS TABLES</span>
      <span>
        <b>04</b> PARTS & ACCESSORIES</span>
    </div>
    <section id="vt-equipment" class="vt-w-equipment vt-w-section-pad">
      <div class="vt-w-section-heading">
        <div>
          <p class="vt-w-eyebrow">
            EQUIP YOUR SPACE
          </p>
          <h2>THE RIGHT LIFT.<br>THE NEXT LEVEL.</h2>
        </div>
        <p>From a home garage to a dedicated service bay,<br class="vt-w-desktop" /> start with the equipment that fits your work.</p>
      </div>
      <div class="vt-w-filters" role="group" aria-label="Equipment categories">
        <button type="button" data-vt-filter="0" aria-pressed="true">All equipment</button><button type="button" data-vt-filter="1" aria-pressed="false">Two-post lifts</button><button type="button" data-vt-filter="2" aria-pressed="false">Four-post lifts</button><button type="button" data-vt-filter="3" aria-pressed="false">Motorcycle lifts</button>
      </div>
      <div class="vt-w-product-grid">
        <article data-vt-equipment="1" class="vt-w-product-card">
          <div class="vt-w-product-photo">
            <span class="vt-w-product-tag">SERVICE &amp; REPAIR</span>
            <img src="https://apluslift.com/cdn/shop/products/apluslift-hw-10koh-2-post-over-head-car-lift_1200x1200.jpg?v=1779970199" alt="APlusLift Two-post overhead lift" loading="lazy" />
          </div>
          <div class="vt-w-product-copy">
            <p class="vt-w-model">
              APLUSLIFT · HW-10KOH-A
            </p>
            <h3>Two-post overhead lift</h3>
            <p>Open access around the vehicle for a dedicated service bay.</p>
            <div class="vt-w-product-spec">
              <span>Capacity</span>
              <strong>10,000 lb</strong>
            </div>
            <a href="${esc(inquiry("Equipment enquiry: HW-10KOH-A"))}" class="vt-w-product-cta">ASK ABOUT THIS MODEL <span>↗</span>
            </a>
            <a class="vt-w-source-link" href="https://apluslift.com/collections/2-post-lifts/products/apluslift-2-post-car-lift-hw-10koh" target="_blank" rel="noopener">Manufacturer specifications ↗</a>
          </div>
        </article>
<article data-vt-equipment="2" class="vt-w-product-card">
          <div class="vt-w-product-photo">
            <span class="vt-w-product-tag">PARKING &amp; STORAGE</span>
            <img src="https://apluslift.com/cdn/shop/files/APlusLift_HW-8S_HW-8SXLT_8000LB_Lift_Front_View_1200x1200.jpg?v=1778762417" alt="APlusLift Four-post parking lift" loading="lazy" />
          </div>
          <div class="vt-w-product-copy">
            <p class="vt-w-model">
              APLUSLIFT · HW-8S / HW-8SXLT
            </p>
            <h3>Four-post parking lift</h3>
            <p>A drive-on platform for parking, storage, and service.</p>
            <div class="vt-w-product-spec">
              <span>Capacity</span>
              <strong>8,000 lb</strong>
            </div>
            <a href="${esc(inquiry("Equipment enquiry: HW-8S / HW-8SXLT"))}" class="vt-w-product-cta">ASK ABOUT THIS MODEL <span>↗</span>
            </a>
            <a class="vt-w-source-link" href="https://apluslift.com/collections/4-post-parking-and-alignment-lifts/products/apluslift-4-post-car-lift-8000lb" target="_blank" rel="noopener">Manufacturer specifications ↗</a>
          </div>
        </article>
<article data-vt-equipment="3" class="vt-w-product-card">
          <div class="vt-w-product-photo">
            <span class="vt-w-product-tag">MOTORCYCLE &amp; ATV</span>
            <img src="https://apluslift.com/cdn/shop/products/apluslift-mt1500x-motorcycle-lift-table_1200x1200.jpg?v=1780080099" alt="APlusLift Motorcycle lift table" loading="lazy" />
          </div>
          <div class="vt-w-product-copy">
            <p class="vt-w-model">
              APLUSLIFT · MT1500X
            </p>
            <h3>Motorcycle lift table</h3>
            <p>A wide working platform for motorcycles and powersports projects.</p>
            <div class="vt-w-product-spec">
              <span>Capacity</span>
              <strong>1,500 lb</strong>
            </div>
            <a href="${esc(inquiry("Equipment enquiry: MT1500X"))}" class="vt-w-product-cta">ASK ABOUT THIS MODEL <span>↗</span>
            </a>
            <a class="vt-w-source-link" href="https://apluslift.com/collections/motorcycles-trikes-atv-utv-lift-tables/products/apluslift-motorcycle-lift-mt1500x" target="_blank" rel="noopener">Manufacturer specifications ↗</a>
          </div>
        </article>
      </div>
      <p class="vt-w-catalog-note">
        Ask for current pricing, availability, and delivery options for your location.
      </p>
    </section>
    <section class="vt-w-feature">
      <div class="vt-w-feature-photo">
        <img src="https://apluslift.com/cdn/shop/files/APlusLift_HW-8S_HW-8SXLT_8000LB_Lift_Front_View_1200x1200.jpg?v=1778762417" alt="APlusLift four-post parking and storage lift" loading="lazy" />
        <span>MAKE ROOM FOR MORE.</span>
      </div>
      <div class="vt-w-feature-copy">
        <p class="vt-w-eyebrow">
          A BETTER USE OF SPACE
        </p>
        <h2>YOUR GARAGE.<br>REIMAGINED.</h2>
        <p>
          Give your next project the space it deserves.
          Explore four-post equipment for parking and storage, or build a service-focused setup around a two-post lift.
        </p>
        <a href="#vt-equipment" class="vt-w-button vt-w-yellow" data-vt-select="2">EXPLORE FOUR-POST LIFTS <span>↗</span>
        </a>
      </div>
    </section>
    <section id="vt-lift-guide" class="vt-w-section-pad vt-w-guide">
      <div class="vt-w-section-heading">
        <div>
          <p class="vt-w-eyebrow">
            BEFORE YOU CHOOSE
          </p>
          <h2>PLAN THE BAY.<br>THEN PICK THE LIFT.</h2>
        </div>
        <p>A few measurements now make for<br class="vt-w-desktop" /> a better equipment decision later.</p>
      </div>
      <div class="vt-w-guide-grid">
        <article>
          <span>01 / THE VEHICLE</span>
          <h3>Know your load.</h3>
          <p>Check vehicle weight, dimensions, and lifting-point requirements against the selected lift’s manual.</p>
        </article>
        <article>
          <span>02 / THE SPACE</span>
          <h3>Measure your bay.</h3>
          <p>Review ceiling height, clearances, floor specifications, and electrical requirements for the exact model.</p>
        </article>
        <article>
          <span>03 / THE ARRIVAL</span>
          <h3>Plan the delivery.</h3>
          <p>Confirm freight access, unloading equipment, and installation arrangements before ordering.</p>
        </article>
      </div>
      <p class="vt-w-manual-note">
        Always follow the manufacturer’s installation and operating instructions. This guide does not replace the model-specific manual.
      </p>
    </section>
    <section class="vt-w-contact-band">
      <div>
        <p class="vt-w-eyebrow">
          LET’S BUILD YOUR SETUP
        </p>
        <h2>WHAT’S NEXT<br>FOR YOUR WORKSHOP?</h2>
        <p>Send us the model, your ZIP code, and a few details about your space.</p>
      </div>
      <a href="${esc(inquiry('Help choosing workshop equipment'))}" class="vt-w-button vt-w-dark">GET IN TOUCH <span>↗</span>
      </a>
    </section>
  </div>`;
    const section = home.firstElementChild;
    $('#ec-instantsite').before(section);
    const filter = value => {
      section.querySelectorAll('[data-vt-filter]').forEach(b => {
        const active = b.dataset.vtFilter === value;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('vt-w-active', active);
      });
      section.querySelectorAll('[data-vt-equipment]').forEach(card => { card.hidden = value !== '0' && card.dataset.vtEquipment !== value; });
    };
    section.addEventListener('click', e => {
      const b = e.target.closest('[data-vt-filter], [data-vt-select]');
      if (b) filter(b.dataset.vtFilter || b.dataset.vtSelect);
    });
    filter('0');
  };
  renderHome();
  window.addEventListener('popstate', renderHome);
  window.addEventListener('hashchange', renderHome);

  let pageRevision = 0;
  const onPage = async p => {
    const revision = ++pageRevision;
    renderHome();
    closeMenu();
    D.querySelectorAll('.vt-band,.vt-chips,.vt-perks').forEach(e => e.remove());
    K.remove('vt-open', 'vt-cat');
    const h = $('.page-title__name'), tile = $('#tile-product-details');
    if (p.type != 'CATEGORY' || !p.categoryId || !h || !tile) return;
    const band = div('vt-band', `<div>${$('.ec-breadcrumbs')?.outerHTML || ''}<h1>${esc(h.textContent)}</h1><p>${esc($('.grid__description')?.textContent || '')}</p></div>`);
    tile.before(band, div('vt-chips', links(cats(D))));
    if (C.perks[0]) tile.after(div('vt-perks', C.perks.map(k => { const [title, text = ''] = k.split('|'); return `<div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`; }).join('')));
    K.add('vt-cat');
    let img;
    try { img = $('[property="og:image"]', await page(location.href))?.content; } catch (_) { return; }
    if (revision !== pageRevision || !band.isConnected) return;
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
      const updateCart = c => {
        $('.vt-cart em').textContent = c.productsQuantity || 0;
        E.Cart.calculateTotal(o => total(o?.total || 0));
      };
      E.OnCartChanged.add(updateCart);
      E.Cart.get(updateCart);
    });
  }, 200);
};
document.readyState == 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

