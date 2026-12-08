(function () {
  const WHATSAPP = '5492604677070';
  const MENU = window.SANGU_MENU;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const money = n => '$' + n.toLocaleString('es-AR');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Datos planos ----------
  const ITEMS = {};
  MENU.forEach(cat => cat.groups.forEach((g, gi) => g.items.forEach((it, ii) => {
    const o = typeof it === 'string' ? { name: it } : it;
    const id = `${cat.id}-${gi}-${ii}`;
    ITEMS[id] = { id, cat, group: g, name: o.name, desc: o.desc || '', price: o.price ?? g.price, unit: o.unit || '' };
  })));

  // ---------- Intro con scroll ----------
  // El avance del scroll dentro de la sección (0 a 1) arma las capas, corta el sándwich y muestra la marca.
  // Todo depende de la posición, así que al subir se desarma igual.
  const intro = $('#intro');
  const tpl = $('#sw');
  $$('.half', intro).forEach(h => h.appendChild(tpl.cloneNode(true)).removeAttribute('id'));
  const layers = $$('.half .lay', intro);
  const halfL = $('.half--l', intro), halfR = $('.half--r', intro);
  const shadow = $('.intro__shadow', intro);
  const brand = $('.intro__brand', intro);
  const cue = $('#introCue');
  const clamp = v => Math.min(1, Math.max(0, v));
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function paintIntro(p) {
    // capas: cada una entra en su tramo (la de abajo ya está al empezar)
    layers.forEach(el => {
      const i = +el.style.getPropertyValue('--i');
      const t = i === 0 ? 1 : easeOut(clamp((p - 0.04 - (i - 1) * 0.1) / 0.14));
      el.style.opacity = t;
      el.style.transform = `translateY(${(1 - t) * -150}px)`;
    });
    const filled = clamp(p / 0.5);
    shadow.style.transform = `scaleX(${0.55 + filled * 0.45})`;
    shadow.style.transformOrigin = '200px 268px';
    // corte
    const c = easeInOut(clamp((p - 0.58) / 0.22));
    const d = window.innerWidth < 600 ? 44 : 150;
    halfL.setAttribute('transform', `translate(${-d * c} 0) rotate(${-6 * c} 200 250)`);
    halfR.setAttribute('transform', `translate(${d * c} 0) rotate(${6 * c} 200 250)`);
    // marca
    const m = easeOut(clamp((p - 0.7) / 0.16));
    brand.style.opacity = m;
    brand.style.transform = `translate(-50%, -50%) scale(${0.9 + m * 0.1})`;
    cue.style.opacity = 1 - clamp(p / 0.06);
  }

  let ticking = false;
  function onIntroScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const r = intro.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      paintIntro(span > 0 ? clamp(-r.top / span) : 1);
    });
  }
  if (reduced) {
    paintIntro(1);
  } else {
    window.addEventListener('scroll', onIntroScroll, { passive: true });
    window.addEventListener('resize', onIntroScroll);
    onIntroScroll();
  }

  // Entrada del hero cuando llega a la pantalla
  const heroIO = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { document.body.classList.add('is-ready'); heroIO.disconnect(); }
  }, { threshold: 0.2 });
  heroIO.observe($('#inicio'));

  // ---------- Nav ----------
  const nav = $('#nav');
  const onScroll = () => {
    const introEnd = intro.offsetTop + intro.offsetHeight - 76;
    nav.classList.toggle('is-on-dark', window.scrollY < introEnd);
    nav.classList.toggle('is-solid', window.scrollY >= introEnd);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Hero ----------
  $('#heroArt').innerHTML = window.illustrateMiga('Jamón cocido, tomate y huevo con lechuga');
  const ribbonWords = [];
  MENU.filter(c => c.kind === 'miga').forEach(c => c.groups.forEach(g => g.items.slice(0, 4).forEach(it => ribbonWords.push(typeof it === 'string' ? it : it.name))));
  const ribbonHTML = ribbonWords.map(w => `<span>${w}</span>`).join('');
  $('#ribbon').innerHTML = ribbonHTML + ribbonHTML;

  // ---------- Horarios ----------
  // Lunes a sábado 10–14 y 19–23; domingo cerrado. Hora de Mendoza.
  const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const SHIFTS = [[10, 14], [19, 23]];
  function mendozaNow() {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Mendoza', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = t => p.find(x => x.type === t).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day, h: (+get('hour') % 24) + (+get('minute')) / 60 };
  }
  function status() {
    const { day, h } = mendozaNow();
    if (day !== 0) {
      for (const [a, b] of SHIFTS) if (h >= a && h < b) return { open: true, text: `Abierto ahora · hasta las ${b} h` };
      const next = SHIFTS.find(([a]) => h < a);
      if (next) return { open: false, text: `Cerrado ahora · abrimos a las ${next[0]} h` };
    }
    const tomorrow = (day + 1) % 7;
    return { open: false, text: tomorrow === 0 ? 'Cerrado ahora · abrimos el lunes a las 10 h' : 'Cerrado ahora · abrimos mañana a las 10 h' };
  }
  const st = status();
  $$('[data-open-status]').forEach(el => { el.textContent = st.text; el.classList.toggle('is-open', st.open); });
  const today = mendozaNow().day;
  $('#hoursBody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr class="${d === today ? 'is-today' : ''}"><td>${DAYS[d]}${d === today ? ' (hoy)' : ''}</td><td>${d === 0 ? 'Cerrado' : '10 a 14 h · 19 a 23 h'}</td></tr>`).join('');

  // ---------- Sabores ----------
  $('#flavorsGrid').innerHTML = MENU.filter(c => c.kind === 'miga').map(cat => {
    const names = cat.groups.flatMap(g => g.items.map(it => typeof it === 'string' ? it : it.name));
    const prices = cat.groups.flatMap(g => g.items.map(it => (typeof it === 'object' && it.price) || g.price));
    const min = Math.min(...prices);
    return `<article class="flavor">
      <div class="flavor__art">${window.illustrate('miga', names[0])}</div>
      <div class="flavor__body">
        <div class="flavor__top"><h3>${cat.name}</h3><span class="flavor__count">${names.length} gustos · desde ${money(min)}</span></div>
        <ul class="chips">${names.slice(0, 8).map(n => `<li>${n}</li>`).join('')}${names.length > 8 ? `<li class="chips__more">+${names.length - 8} gustos más</li>` : ''}</ul>
        <button class="flavor__link" type="button" data-goto="${cat.id}">Ver en el menú y sumar <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
  }).join('');

  // ---------- Menú ----------
  const filters = $('#filters');
  const list = $('#menuList');
  let current = MENU[0].id;
  filters.innerHTML = MENU.map(c => `<button class="filter" role="tab" type="button" data-cat="${c.id}" aria-selected="${c.id === current}">${c.short}</button>`).join('');

  function renderMenu() {
    const cat = MENU.find(c => c.id === current);
    let n = 0;
    list.innerHTML = cat.groups.map((g, gi) => {
      const showHead = cat.groups.length > 1 || g.price;
      const cards = g.items.map((_, ii) => {
        const it = ITEMS[`${cat.id}-${gi}-${ii}`];
        return `<article class="item" style="--n:${n++}">
          <div class="item__art">${window.illustrate(cat.kind, it.name)}</div>
          <div class="item__body">
            <h4 class="item__name">${it.name}</h4>
            ${it.desc ? `<p class="item__desc">${it.desc}</p>` : ''}
            <div class="item__foot">
              <span class="price">${money(it.price)}${it.unit ? `<small>${it.unit}</small>` : ''}</span>
              <button class="btn btn--sumar" type="button" data-add="${it.id}" aria-label="Sumar ${it.name}">+ Sumar</button>
            </div>
          </div>
        </article>`;
      }).join('');
      const head = showHead ? `<div class="menu__group-head"><h3>${cat.groups.length > 1 ? g.label : cat.name}</h3>${g.price ? `<span class="menu__group-price">${money(g.price)}</span>` : ''}</div>` : '';
      return `<div class="menu__group">${head}<div class="menu__grid">${cards}</div></div>`;
    }).join('');
  }
  function selectCat(id, scroll) {
    current = id;
    $$('.filter', filters).forEach(b => b.setAttribute('aria-selected', b.dataset.cat === id));
    const btn = $(`.filter[data-cat="${id}"]`, filters);
    filters.scrollTo({ left: btn.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' });
    renderMenu();
    if (scroll) $('#menu').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
  filters.addEventListener('click', e => { const b = e.target.closest('.filter'); if (b) selectCat(b.dataset.cat); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-goto]'); if (b) selectCat(b.dataset.goto, true); });
  renderMenu();

  // ---------- Pedido ----------
  let cart = {};
  let refreshLink = () => {};
  try { cart = JSON.parse(localStorage.getItem('sangu-cart') || '{}'); } catch (e) { cart = {}; }
  Object.keys(cart).forEach(id => { if (!ITEMS[id]) delete cart[id]; });

  const drawer = $('#drawer');
  const toast = $('#toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1800);
  }
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((a, [id, q]) => a + ITEMS[id].price * q, 0);

  function renderCart(bump) {
    localStorage.setItem('sangu-cart', JSON.stringify(cart));
    const c = count();
    $$('[data-cart-count]').forEach(el => {
      el.textContent = c;
      if (bump && el.classList.contains('badge')) { el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump'); }
    });
    $$('[data-cart-total]').forEach(el => { el.textContent = money(total()); });
    $('#cartbar').hidden = c === 0;
    $('#cartEmpty').hidden = c > 0;
    $('#orderForm').hidden = c === 0;
    $('#sendOrder').setAttribute('aria-disabled', c === 0);
    refreshLink();
    $('#cartList').innerHTML = Object.entries(cart).map(([id, q]) => {
      const it = ITEMS[id];
      return `<li>
        <div class="cart__art">${window.illustrate(it.cat.kind, it.name)}</div>
        <div><p class="cart__name">${it.name}</p><p class="cart__price">${it.cat.short} · ${money(it.price)}${it.unit ? ' ' + it.unit : ''}</p></div>
        <div class="qty"><button type="button" data-dec="${id}" aria-label="Quitar uno">−</button><span>${q}</span><button type="button" data-inc="${id}" aria-label="Sumar uno">+</button></div>
      </li>`;
    }).join('');
  }

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add;
      cart[id] = (cart[id] || 0) + 1;
      renderCart(true);
      add.classList.add('is-added');
      add.textContent = '✓ Sumado';
      setTimeout(() => { add.classList.remove('is-added'); add.textContent = '+ Sumar'; }, 1100);
      showToast(`${ITEMS[id].name} · sumado al pedido`);
      return;
    }
    const inc = e.target.closest('[data-inc]');
    if (inc) { cart[inc.dataset.inc]++; renderCart(); return; }
    const dec = e.target.closest('[data-dec]');
    if (dec) { const id = dec.dataset.dec; cart[id]--; if (cart[id] <= 0) delete cart[id]; renderCart(); return; }
    if (e.target.closest('[data-open-cart]')) openCart();
    if (e.target.closest('[data-close-cart]')) closeCart();
  });

  let lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setTimeout(() => $('.drawer__head .icon-btn').focus(), 50);
  }
  function closeCart() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeCart(); });

  const form = $('#orderForm');
  form.addEventListener('change', () => {
    const envio = form.mode.value === 'envio';
    $$('[data-only="envio"]', form).forEach(el => { el.hidden = !envio; });
  });

  function orderURL() {
    const f = form.elements;
    const lines = ['¡Hola Sangu Moreno! Quiero hacer este pedido:', ''];
    Object.entries(cart).forEach(([id, q]) => {
      const it = ITEMS[id];
      lines.push(`• ${q} x ${it.name} (${it.cat.short}) · ${money(it.price * q)}`);
    });
    lines.push('', `Total estimado: ${money(total())}`, '');
    lines.push(`Nombre: ${f.nombre.value.trim()}`);
    lines.push(form.mode.value === 'envio' ? `Envío a: ${f.direccion.value.trim()}` : 'Retiro en el local (Av. Moreno y San Luis)');
    if (f.hora.value.trim()) lines.push(`Para: ${f.hora.value.trim()}`);
    lines.push(`Pago: ${form.pago.value}`);
    if (f.nota.value.trim()) lines.push(`Aclaraciones: ${f.nota.value.trim()}`);
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
  }
  const send = $('#sendOrder');
  refreshLink = () => { send.href = orderURL(); };
  form.addEventListener('input', refreshLink);
  form.addEventListener('change', refreshLink);

  // Es un link real, así funciona en cualquier navegador; solo se frena si faltan datos.
  send.addEventListener('click', e => {
    const hint = $('#orderHint');
    const f = form.elements;
    $$('.field', form).forEach(el => el.classList.remove('is-error'));
    if (!count()) { e.preventDefault(); return; }
    const missing = [];
    if (!f.nombre.value.trim()) missing.push(f.nombre);
    if (form.mode.value === 'envio' && !f.direccion.value.trim()) missing.push(f.direccion);
    if (missing.length) {
      e.preventDefault();
      missing.forEach(el => el.closest('.field').classList.add('is-error'));
      hint.textContent = missing.length > 1 ? 'Completá tu nombre y la dirección.' : (missing[0] === f.nombre ? 'Completá tu nombre.' : 'Completá la dirección de envío.');
      hint.classList.add('is-error');
      missing[0].focus();
      return;
    }
    hint.classList.remove('is-error');
    send.href = orderURL();
    hint.textContent = 'Abriendo WhatsApp con tu pedido…';
  });

  renderCart();
})();
