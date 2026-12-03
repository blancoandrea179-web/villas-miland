/* =====================================================================
   VILLAS MILAND — interacción
   ===================================================================== */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const img = (name) => `img/${name}.jpg`;

  // dev/preview aids (gated behind query params — no effect for normal visitors)
  if ((location.hash + location.search).indexOf('previewall') !== -1) document.documentElement.classList.add('reveal-all');
  const _st = location.search.match(/[?&]scrollto=([a-z]+)/);
  if (_st) { const go = () => { const el = document.getElementById(_st[1]); if (el) el.scrollIntoView(); }; [120, 400, 900, 1600].forEach((t) => setTimeout(go, t)); }

  /* ---------- WHATSAPP (defined early so everything below can use it) ---------- */
  const defaultHost = '529999474107'; // Lizzette
  function waLink(phone, villa, extra) {
    let msg = `Hola Villas Miland, me interesa reservar.\n\n`;
    if (villa) msg += `Villa: ${villa}\n`;
    if (extra) msg += extra;
    msg += `\n¿Me confirman disponibilidad y precio? Gracias.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  }

  /* ---------- DATA ---------- */
  const villas = [
    {
      id: 'Villa 1 (2 habitaciones)',
      name: 'Villa 1',
      rooms: '2 habitaciones · baño en cada una',
      desc: 'Amplia y luminosa, ideal para familias. Sala-comedor totalmente amueblada, cocina completa y dos recámaras con baño propio.',
      feats: ['2 recámaras', '2 baños', 'Cocina completa', 'A/C + ventiladores', 'TV'],
      imgs: ['v1-09', 'v1-01', 'v1-03', 'v1-04', 'v1-05', 'v1-07', 'v1-08', 'v1-02', 'v1-06', 'v1-10'],
    },
    {
      id: 'Villa 2 (2 habitaciones)',
      name: 'Villa 2',
      rooms: '2 habitaciones · baño en cada una',
      desc: 'Espacios frescos con cocina equipada y comedor para compartir. Perfecta para grupos que buscan comodidad a pasos de la alberca.',
      feats: ['2 recámaras', '2 baños', 'Cocina completa', 'Comedor', 'A/C + ventiladores', 'Wi‑Fi'],
      imgs: ['v2-07', 'v2-01', 'v2-02', 'v2-06', 'v2-04', 'v2-05', 'v2-03', 'v2-08', 'v2-09', 'v2-10'],
    },
    {
      id: 'Villa 3 (1 habitación + alberca privada)',
      name: 'Villa 3',
      rooms: '1 habitación · baño · zona con alberca privada',
      desc: 'La más íntima y especial: una recámara con baño y su propia alberca privada. El escape romántico perfecto.',
      feats: ['1 recámara', '1 baño', 'Alberca privada', 'Cocina completa', 'A/C', 'TV'],
      imgs: ['v3-01', 'v3-02', 'v3-10', 'v3-08', 'v3-11', 'v3-06', 'v3-07', 'v3-04', 'v3-05', 'v3-09', 'v3-03', 'v3-12'],
    },
  ];

  const amenGeneral = ['Asador para carnes asadas', 'Alberca', 'Bar', 'Camastros', 'Sillas', 'Mesas', 'Regaderas', 'Baño para la alberca'];
  const amenVilla = [
    'Refrigerador', 'Cocina completa', 'Cafetera', 'Horno de microondas', 'Vajilla y cubiertos',
    'Batería de cocina', 'Agua caliente / fría', 'Internet de alta velocidad', 'Aire acondicionado',
    'Ventiladores', 'Regaderas con agua caliente', 'TV', 'Sala-comedor amueblada', 'Gas y luz incluidos',
  ];
  const rules = [
    ['🐾', 'Sí se aceptan mascotas (con previo aviso y costo extra)'],
    ['🚭', 'No fumar dentro de las villas'],
    ['🏊', 'Alberca disponible hasta las 10:00 p.m.'],
    ['🔇', 'Sin música altisonante'],
    ['🎉', 'No se permiten fiestas'],
    ['❄️', 'Apagar el aire al salir de las habitaciones'],
    ['🧒', 'Cuidar a los niños menores de edad'],
  ];
  const nearby = [
    ['🏪', 'Oxxo', 'a 3 km'],
    ['🍕', 'Pizzería', 'a 4.5 km'],
    ['🍽️', 'Restaurantes cercanos', ''],
    ['🏖️', 'Progreso', 'a 20 min'],
  ];
  const reviews = [
    { text: 'Volveremos pronto. ¡Todo impecable!', name: 'Huésped verificado', initial: 'S', color: '#8e5cd0' },
    { text: 'Superó nuestras expectativas.', name: 'Huésped verificado', initial: 'A', color: '#1f9b86' },
    { text: 'Buen lugar para descansar y disfrutar de tus vacaciones en estas villas.', name: 'Huésped verificado', initial: 'J', color: '#e0893b' },
  ];

  const galleryItems = [
    { src: 'cm-06', cap: 'Alberca y camastros' },
    { src: 'v3-01', cap: 'Alberca privada · Villa 3' },
    { src: 'cm-07', cap: 'Entrada · Villas Miland' },
    { src: 'v1-09', cap: 'Sala · Villa 1' },
    { src: 'cm-04', cap: 'Alberca y jardín' },
    { src: 'v2-07', cap: 'Sala · Villa 2' },
    { src: 'v3-04', cap: 'Comedor · Villa 3' },
    { src: 'cm-09', cap: 'Terraza con alberca' },
    { src: 'v1-01', cap: 'Recámara · Villa 1' },
    { src: 'v2-10', cap: 'Exterior · Villa 2' },
    { src: 'cm-01', cap: 'Alberca al aire libre' },
    { src: 'v3-06', cap: 'Sala · Villa 3' },
    { src: 'v1-05', cap: 'Comedor · Villa 1' },
    { src: 'cm-08', cap: 'Acceso principal' },
    { src: 'v2-01', cap: 'Recámara · Villa 2' },
    { src: 'v3-10', cap: 'Alberca privada' },
  ];

  /* ---------- LIGHTBOX ---------- */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCap = $('#lbCap');
  let lbSet = [];
  let lbIdx = 0;

  function openLightbox(set, idx) {
    lbSet = set; lbIdx = idx; renderLb();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    carousels.forEach((c) => c.stop());
  }
  function renderLb() {
    const item = lbSet[lbIdx];
    lbImg.src = item.src; lbImg.alt = item.cap || ''; lbCap.textContent = item.cap || '';
  }
  function closeLb() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    carousels.forEach((c) => c.start());
  }
  function step(d) { lbIdx = (lbIdx + d + lbSet.length) % lbSet.length; renderLb(); }
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => step(-1));
  $('#lbNext').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* ---------- CAROUSEL ---------- */
  const carousels = [];
  function makeCarousel(root, imgs, villaName) {
    const slides = imgs.map((im, i) =>
      `<img class="car-slide" src="${img(im)}" alt="${villaName} — foto ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}" draggable="false">`
    ).join('');
    const dots = imgs.map((_, i) => `<button class="car-dot${i === 0 ? ' on' : ''}" aria-label="Foto ${i + 1}"></button>`).join('');
    root.innerHTML = `
      <div class="car-track">${slides}</div>
      <button class="car-btn car-prev" aria-label="Foto anterior">‹</button>
      <button class="car-btn car-next" aria-label="Foto siguiente">›</button>
      <span class="car-count">1 / ${imgs.length}</span>
      <div class="car-dots">${dots}</div>`;

    const track = $('.car-track', root);
    const dotEls = $$('.car-dot', root);
    const count = $('.car-count', root);
    let idx = 0, timer = null;
    const n = imgs.length;

    const render = () => {
      track.style.transform = `translateX(${-idx * 100}%)`;
      dotEls.forEach((d, i) => d.classList.toggle('on', i === idx));
      count.textContent = `${idx + 1} / ${n}`;
    };
    const goTo = (i) => { idx = (i + n) % n; render(); };
    const next = () => goTo(idx + 1);
    const prev = () => goTo(idx - 1);

    const start = () => { if (n > 1 && !timer) timer = setInterval(next, 4500); };
    const stop = () => { clearInterval(timer); timer = null; };

    $('.car-next', root).addEventListener('click', (e) => { e.stopPropagation(); next(); });
    $('.car-prev', root).addEventListener('click', (e) => { e.stopPropagation(); prev(); });
    dotEls.forEach((d, i) => d.addEventListener('click', (e) => { e.stopPropagation(); goTo(i); }));
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);

    // click opens lightbox at current slide
    track.addEventListener('click', () =>
      openLightbox(imgs.map((im, i) => ({ src: img(im), cap: `${villaName} — foto ${i + 1}` })), idx)
    );

    // touch / swipe
    let x0 = null;
    track.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
      x0 = null; start();
    });

    render();
    const api = { start, stop, goTo };
    carousels.push(api);
    return api;
  }

  /* ---------- BUILD VILLAS ---------- */
  const villaList = $('#villaList');
  villas.forEach((v) => {
    const card = document.createElement('article');
    card.className = 'villa-card reveal';
    card.innerHTML = `
      <div class="villa-media">
        <span class="villa-badge">${v.name}</span>
        <div class="carousel"></div>
      </div>
      <div class="villa-body">
        <h3>${v.name}</h3>
        <span class="villa-rooms">${v.rooms}</span>
        <p>${v.desc}</p>
        <div class="villa-feat">${v.feats.map((f) => `<span>${f}</span>`).join('')}</div>
        <div class="villa-actions">
          <button class="btn btn-outline sm" data-gallery="${v.name}">Ver fotos (${v.imgs.length})</button>
          <a class="btn btn-primary sm" href="${waLink(defaultHost, v.name)}" target="_blank" rel="noopener">
            <svg class="ico-wa" viewBox="0 0 32 32"><use href="#wa-ico"/></svg> Reservar ${v.name}
          </a>
        </div>
      </div>`;
    villaList.appendChild(card);
    makeCarousel($('.carousel', card), v.imgs, v.name);
  });

  /* ---------- BUILD REVIEWS ---------- */
  const reviewsGrid = $('#reviewsGrid');
  if (reviewsGrid) {
    reviews.forEach((r, i) => {
      const card = document.createElement('article');
      card.className = 'review-card reveal';
      if (i) card.dataset.delay = i * 100;
      card.innerHTML = `
        <div class="g-mark"><span class="g-stars">★★★★★</span><span class="g-logo">G</span></div>
        <p class="review-text">“${r.text}”</p>
        <div class="review-author">
          <span class="review-ava" style="background:${r.color}">${r.initial}</span>
          <span class="review-meta"><strong>${r.name}</strong><small>Opinión en Google</small></span>
        </div>`;
      reviewsGrid.appendChild(card);
    });
  }

  /* ---------- BUILD AMENITIES / RULES / NEARBY ---------- */
  $('#amenGeneral').innerHTML = amenGeneral.map((a) => `<li>${a}</li>`).join('');
  $('#amenVilla').innerHTML = amenVilla.map((a) => `<li>${a}</li>`).join('');
  $('#rulesList').innerHTML = rules.map(([ic, t]) => `<li><span class="ic">${ic}</span>${t}</li>`).join('');
  $('#nearbyList').innerHTML = nearby
    .map(([ic, t, d]) => `<li><span class="ic">${ic}</span><span>${t}${d ? ` · <strong>${d}</strong>` : ''}</span></li>`)
    .join('');

  /* ---------- BUILD GALLERY (marquee en movimiento continuo) ---------- */
  const galleryMount = $('#galleryGrid');
  if (galleryMount) {
    const lbSetAll = galleryItems.map((x) => ({ src: img(x.src), cap: x.cap }));
    const half = Math.ceil(galleryItems.length / 2);
    const rows = [galleryItems.slice(0, half), galleryItems.slice(half)];
    const baseIdx = [0, half];

    rows.forEach((rowItems, rowNo) => {
      const row = document.createElement('div');
      row.className = 'marquee-row';
      const track = document.createElement('div');
      track.className = 'marquee-track' + (rowNo === 1 ? ' rev' : '');
      // duplicate the row twice for a seamless infinite loop
      [0, 1].forEach((dup) => {
        rowItems.forEach((g, i) => {
          const globalIdx = baseIdx[rowNo] + i;
          const fig = document.createElement('figure');
          fig.className = 'marquee-item';
          if (dup === 1) fig.setAttribute('aria-hidden', 'true');
          fig.innerHTML = `<img src="${img(g.src)}" alt="${g.cap}" loading="lazy" draggable="false"><span class="mi-cap">${g.cap}</span>`;
          fig.addEventListener('click', () => openLightbox(lbSetAll, globalIdx));
          track.appendChild(fig);
        });
      });
      row.appendChild(track);
      galleryMount.appendChild(row);
    });
  }

  /* ---------- OPEN VILLA GALLERY FROM "Ver fotos" ---------- */
  function villaGallery(name, startIdx = 0) {
    const v = villas.find((x) => x.name === name);
    if (!v) return;
    openLightbox(v.imgs.map((im, i) => ({ src: img(im), cap: `${v.name} — foto ${i + 1}` })), startIdx);
  }
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-gallery]');
    if (g) villaGallery(g.dataset.gallery, 0);
  });

  /* ---------- PRELOADER / YEAR ---------- */
  window.addEventListener('load', () => setTimeout(() => $('#preloader').classList.add('done'), 500));
  $('#year').textContent = new Date().getFullYear();

  /* ---------- NAVBAR ---------- */
  const nav = $('#navbar');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    $('#toTop').classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach((a) => a.addEventListener('click', () => {
    navLinks.classList.remove('open'); navToggle.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false');
  }));
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- BOOKING FORM ---------- */
  const form = $('#bookingForm');
  const summary = $('#bookingSummary');
  const fmtDate = (v) => v ? new Date(v + 'T00:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) : null;

  const todayStr = new Date().toISOString().split('T')[0];
  $('#f-in').min = todayStr; $('#f-out').min = todayStr;
  $('#f-in').addEventListener('change', () => { $('#f-out').min = $('#f-in').value || todayStr; });

  function buildSummary() {
    const villa = $('#f-villa').value;
    const ci = fmtDate($('#f-in').value), co = fmtDate($('#f-out').value);
    let nights = '';
    if ($('#f-in').value && $('#f-out').value) {
      const n = Math.round((new Date($('#f-out').value) - new Date($('#f-in').value)) / 86400000);
      if (n > 0) nights = ` · ${n} noche${n > 1 ? 's' : ''}`;
    }
    const parts = [villa];
    if (ci && co) parts.push(`${ci} → ${co}${nights}`);
    summary.textContent = parts.join('  ·  ');
  }
  ['f-villa', 'f-in', 'f-out', 'f-guests'].forEach((id) => $('#' + id).addEventListener('change', buildSummary));
  buildSummary();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = $('#f-host').value;
    const villa = $('#f-villa').value;
    const ci = fmtDate($('#f-in').value), co = fmtDate($('#f-out').value);
    const guests = $('#f-guests').value;
    const note = $('#f-msg').value.trim();
    let extra = `Huéspedes: ${guests}\n`;
    if (ci) extra += `Llegada: ${ci}\n`;
    if (co) extra += `Salida: ${co}\n`;
    if (note) extra += `Mensaje: ${note}\n`;
    window.open(waLink(phone, villa, extra), '_blank', 'noopener');
  });

  /* ---------- APARTAR / DEPÓSITO ---------- */
  // Mensaje de WhatsApp para enviar el comprobante del depósito
  const depositWa = $('#depositWa');
  if (depositWa) {
    const depositHost = '522291600504'; // Milena — titular de la cuenta del depósito
    const msg = 'Hola Villas Miland, acabo de hacer mi depósito de $1,500 MXN para apartar mi reservación. Les envío mi comprobante de transferencia. 📎';
    depositWa.href = `https://wa.me/${depositHost}?text=${encodeURIComponent(msg)}`;
  }

  // Copiar la CLABE con un toque
  const copyBtn = $('#copyClabe');
  const clabeEl = $('#clabeValue');
  if (copyBtn && clabeEl) {
    copyBtn.addEventListener('click', async () => {
      const clabe = clabeEl.textContent.replace(/\s+/g, '');
      try {
        await navigator.clipboard.writeText(clabe);
      } catch (_) {
        // Fallback para navegadores sin API de portapapeles
        const ta = document.createElement('textarea');
        ta.value = clabe; ta.setAttribute('readonly', '');
        ta.style.position = 'absolute'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (__) {}
        document.body.removeChild(ta);
      }
      const original = copyBtn.textContent;
      copyBtn.textContent = '¡Copiada!';
      copyBtn.classList.add('copied');
      clearTimeout(copyBtn._t);
      copyBtn._t = setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.classList.remove('copied');
      }, 2000);
    });
  }

  /* ---------- REVEAL ON SCROLL (IO + bulletproof scroll fallback) ---------- */
  const revealEl = (el) => { const d = el.dataset.delay || 0; setTimeout(() => el.classList.add('in'), d); };
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { revealEl(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  }
  // Fallback: reveal anything in (or above) the viewport. Runs on load/scroll/resize,
  // so content is NEVER stuck invisible even if the observer misbehaves.
  const revealInView = () => {
    $$('.reveal:not(.in)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.98 && r.bottom > -40) { revealEl(el); if (io) io.unobserve(el); }
    });
  };
  window.addEventListener('load', revealInView);
  window.addEventListener('scroll', revealInView, { passive: true });
  window.addEventListener('resize', revealInView, { passive: true });
  [100, 400, 1000].forEach((t) => setTimeout(revealInView, t));

  /* ---------- HERO PARALLAX ---------- */
  const heroBg = $('.hero-bg');
  if (heroBg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < innerHeight) heroBg.style.transform = `translateY(${y * 0.18}px)`;
    }, { passive: true });
  }

  // start autoplay once everything is ready
  window.addEventListener('load', () => carousels.forEach((c) => c.start()));
})();
