/**
 * LokaKarya — interaksi landing page (Vanilla JS).
 * Data berasal dari assets/js/data.js (LOKAKARYA_DATA).
 */
document.addEventListener('DOMContentLoaded', () => {
  const data = LOKAKARYA_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const ICON_PIN = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
  const ICON_CLOCK = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const ICON_ARROW = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  /* ---------- Manfaat ---------- */
  $('#benefits').innerHTML = data.benefits.map(b => `
    <div class="col-md-4">
      <article class="benefit-card">
        <span class="benefit-icon"><img src="${b.icon}" alt="" width="20" height="20"></span>
        <div><h3>${b.title}</h3><p>${b.description}</p></div>
      </article>
    </div>`).join('');

  /* ---------- Carousel produk di hero ---------- */
  const heroEl = $('#heroCarousel');
  const heroSlides = $('#heroSlides');
  const heroDots = $('#heroDots');
  const heroProducts = data.heroProductIds
    .map(id => data.products.find(p => p.id === id))
    .filter(Boolean);

  heroSlides.innerHTML = heroProducts.map((p, i) => `
    <div class="carousel-item${i === 0 ? ' active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} dari ${heroProducts.length}">
      <div class="hero-slide">
        <img src="${p.image}" alt="${p.name} dari ${p.materials.toLowerCase()}" width="564" height="564" decoding="async"${i === 0 ? ' fetchpriority="high"' : ''}>
        <div class="hero-caption">
          <div>
            <span class="tag">${p.category}</span>
            <h3>${p.name}</h3>
            <span class="hero-price">${p.priceFormatted.replace('Rp', 'Rp ')}</span>
          </div>
          <a href="produk.html?id=${p.id}">Lihat produk</a>
        </div>
      </div>
    </div>`).join('');

  heroDots.innerHTML = heroProducts.map((p, i) => `
    <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${i}" aria-label="Tampilkan ${p.name}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('');

  if (window.bootstrap && heroProducts.length > 1) {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroCarousel = new bootstrap.Carousel(heroEl, { interval: 4000, ride: false, pause: false, touch: true, wrap: true });
    // Bila pengguna mengurangi animasi, carousel tidak berganti otomatis (tetap bisa lewat panah/titik).
    const autoPlay = !reduceMotion;
    const resume = () => { if (autoPlay) heroCarousel.cycle(); };

    heroSlides.setAttribute('aria-live', autoPlay ? 'off' : 'polite');
    // Berhenti sementara selama kursor di atas carousel atau fokus keyboard ada di dalamnya.
    heroEl.addEventListener('mouseenter', () => heroCarousel.pause());
    heroEl.addEventListener('mouseleave', resume);
    heroEl.addEventListener('focusin', () => heroCarousel.pause());
    heroEl.addEventListener('focusout', e => { if (!heroEl.contains(e.relatedTarget)) resume(); });

    heroEl.addEventListener('slide.bs.carousel', e => {
      $$('button', heroDots).forEach((dot, i) => {
        if (i === e.to) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    });

    resume();
  } else {
    // Tanpa Bootstrap JS (mis. CDN gagal): tampilkan slide pertama saja, sembunyikan kontrol.
    $$('.hero-nav, .hero-carousel-bar', heroEl).forEach(el => { el.hidden = true; });
  }

  /* ---------- Katalog produk ---------- */
  const PAGE_SIZE = 4;
  const productGrid = $('#products');
  const filterGroup = $('#productFilters');
  const loadMoreBtn = $('#loadMore');
  let activeCategory = 'Semua';
  let visibleCount = PAGE_SIZE;

  const waLink = text => `https://wa.me/${data.meta.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

  filterGroup.innerHTML = data.categories.map(c => `
    <button type="button" class="chip" data-category="${c.name}" aria-pressed="${c.name === activeCategory}">${c.name}</button>`).join('');

  function setCategory(name) {
    activeCategory = name;
    visibleCount = PAGE_SIZE;
    $$('.chip', filterGroup).forEach(chip => chip.setAttribute('aria-pressed', chip.dataset.category === name));
    renderProducts();
  }

  // Screen reader cukup mendengar ringkasan hasil, bukan seluruh isi grid dibacakan ulang.
  const productStatus = $('#productStatus');
  const announce = text => { productStatus.textContent = text; };

  function renderProducts({ silent = false } = {}) {
    const list = activeCategory === 'Semua'
      ? data.products
      : data.products.filter(p => p.category === activeCategory);
    const shown = Math.min(visibleCount, list.length);
    if (!silent) {
      announce(list.length
        ? `Menampilkan ${shown} dari ${list.length} produk kategori ${activeCategory}.`
        : `Belum ada produk pada kategori ${activeCategory}.`);
    }

    if (!list.length) {
      productGrid.innerHTML = `
        <div class="col-12"><div class="empty-state">
          <p>Belum ada produk pada kategori ini.</p>
          <button type="button" class="btn btn-outline-primary" data-reset-products>Tampilkan semua produk</button>
        </div></div>`;
      loadMoreBtn.hidden = true;
      return;
    }

    productGrid.innerHTML = list.slice(0, visibleCount).map(p => `
      <div class="col-6 col-lg-3">
        <article class="product-card">
          <a class="product-media" href="produk.html?id=${p.id}" tabindex="-1" aria-hidden="true">
            <img src="${p.image}" alt="" loading="lazy" width="564" height="564">
          </a>
          <div class="product-info">
            <span class="tag">${p.category}</span>
            <h3><a href="produk.html?id=${p.id}">${p.name}</a></h3>
            <p class="material">Bahan: ${p.materials}</p>
            <strong class="price">${p.priceFormatted.replace('Rp', 'Rp ')}</strong>
            <a class="btn btn-wa" href="${waLink(p.whatsappText)}" target="_blank" rel="noopener">Beli via WhatsApp</a>
            ${p.marketplaceUrl ? `<a class="link-market" href="${p.marketplaceUrl}" target="_blank" rel="noopener">Lihat di Marketplace</a>` : ''}
          </div>
        </article>
      </div>`).join('');

    loadMoreBtn.hidden = visibleCount >= list.length;
  }

  filterGroup.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip) setCategory(chip.dataset.category);
  });
  productGrid.addEventListener('click', e => {
    if (e.target.closest('[data-reset-products]')) setCategory('Semua');
  });
  loadMoreBtn.addEventListener('click', () => {
    const firstNew = visibleCount;
    visibleCount += PAGE_SIZE;
    renderProducts();
    // Pindahkan fokus ke produk pertama yang baru dimuat (aksesibilitas keyboard).
    const newCard = productGrid.children[firstNew];
    if (newCard) $('h3 a', newCard).focus({ preventScroll: true });
  });
  renderProducts({ silent: true });

  /* ---------- Cuplikan bank sampah (versi lengkap: lokasi.html) ---------- */
  $('#locationPreview').innerHTML = data.dropPoints.slice(0, 3).map(x => `
    <article class="location-card is-preview">
      <span class="loc-num" aria-hidden="true">${x.number}</span>
      <div>
        <h3>${x.name}</h3>
        <p class="loc-meta">${ICON_PIN}<span>${x.address}</span></p>
        <div class="loc-tags">${x.acceptedWasteTypes.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
      <a class="loc-go" href="${x.mapsUrl}" target="_blank" rel="noopener" aria-label="Rute ke ${x.name} di Google Maps">Rute ${ICON_ARROW}</a>
    </article>`).join('');
  // Pin di peta cuplikan hanya hiasan (seluruh peta adalah tautan)
  $('#previewPins').innerHTML = data.dropPoints.map(x => `
    <span class="map-pin" style="top:${x.pinPosition.top};left:${x.pinPosition.left}"><span>${x.number}</span></span>`).join('');

  /* ---------- Form setor sampah ---------- */
  const form = $('#depositForm');
  const status = $('#formStatus');
  const dateInput = $('#depositDate');
  const wasteSelect = $('#wasteType');
  const destSelect = $('#destination');

  // Tanggal minimum = hari ini menurut zona waktu lokal (bukan UTC).
  const now = new Date();
  dateInput.min = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');

  // Lokasi tujuan hanya yang menerima jenis sampah terpilih (PRD §10).
  function renderDestinations() {
    const type = wasteSelect.value;
    const previous = destSelect.value;
    const list = type ? data.dropPoints.filter(x => x.acceptedWasteTypes.includes(type)) : data.dropPoints;
    destSelect.innerHTML = '<option value="">Pilih lokasi tujuan</option>' +
      list.map(x => `<option value="${x.id}">${x.name}</option>`).join('');
    if (list.some(x => x.id === previous)) destSelect.value = previous;
  }
  // Tanggal harus jatuh di hari buka lokasi tujuan; jam bukanya ditampilkan di bawah pilihan.
  const destHelp = $('#destination-help');
  const dateError = $('#depositDate-err');
  const destHelpAwal = destHelp.textContent;

  function cekJadwal() {
    const lokasi = data.dropPoints.find(x => x.id === destSelect.value);
    let tutup = false;
    if (lokasi && dateInput.value) {
      const hari = new Date(dateInput.value + 'T00:00').getDay();
      tutup = !lokasi.openDays.includes(hari);
    }
    destHelp.textContent = lokasi ? 'Jam buka: ' + lokasi.operatingHours : destHelpAwal;
    dateInput.setCustomValidity(tutup ? 'Lokasi tutup pada hari itu.' : '');
    dateInput.classList.toggle('is-invalid', tutup);
    dateError.textContent = tutup
      ? lokasi.name + ' tutup pada hari itu. Buka ' + lokasi.operatingHours + '.'
      : 'Pilih tanggal hari ini atau setelahnya.';
  }
  dateInput.addEventListener('change', cekJadwal);
  destSelect.addEventListener('change', cekJadwal);

  wasteSelect.addEventListener('change', () => { renderDestinations(); cekJadwal(); });
  renderDestinations();

  // Datang dari tombol "Setor ke sini" di halaman lokasi: tujuan langsung terpilih.
  const tujuan = new URLSearchParams(location.search).get('tujuan');
  if (data.dropPoints.some(x => x.id === tujuan)) destSelect.value = tujuan;
  cekJadwal();

  // Nomor WhatsApp boleh diketik dengan spasi, tanda hubung, titik, atau kurung (mis. "0812 3456 7890");
  // dibersihkan dulu sebelum dicocokkan dengan pola di atribut pattern.
  const phoneInput = $('#whatsapp');
  const normalizePhone = () => { phoneInput.value = phoneInput.value.replace(/[\s.()-]/g, ''); };
  phoneInput.addEventListener('blur', normalizePhone);

  form.addEventListener('submit', e => {
    e.preventDefault();
    normalizePhone();
    status.className = 'status';
    status.textContent = '';

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.classList.add('error');
      status.textContent = 'Periksa kembali kolom yang ditandai.';
      $(':invalid', form)?.focus();
      return;
    }

    // Pendaftaran dikirim sebagai pesan WhatsApp; website tidak menyimpan data.
    const pesan = [
      'Halo LokaKarya, saya ingin setor sampah.',
      'Nama: ' + $('#fullName').value.trim(),
      'No. WhatsApp: ' + phoneInput.value,
      'Jenis sampah: ' + wasteSelect.value,
      'Tanggal: ' + dateInput.value,
      'Lokasi tujuan: ' + destSelect.options[destSelect.selectedIndex].text,
      'Metode: ' + $('input[name="method"]:checked').value,
      'Catatan: ' + ($('#notes').value.trim() || '-')
    ].join('\n');
    const url = waLink(pesan);
    window.open(url, '_blank', 'noopener');

    status.classList.add('success');
    // Tautan cadangan kalau tab baru diblokir browser
    status.innerHTML = 'Lanjutkan di WhatsApp, lalu tekan kirim. <a target="_blank" rel="noopener">Buka WhatsApp</a>';
    $('a', status).href = url;
  });

  /* ---------- Navigasi: tanda section aktif ---------- */
  const navLinks = $$('.nav-links .nav-link');
  const targetOf = link => link.dataset.section || link.getAttribute('href');
  const sections = navLinks.map(link => $(targetOf(link))).filter(Boolean);

  function markActive(id) {
    navLinks.forEach(link => {
      const on = targetOf(link) === `#${id}`;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) markActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => sectionObserver.observe(s));
  }
  markActive('beranda');

  // Tutup menu mobile setelah memilih tautan.
  const navMenu = $('#navmenu');
  navMenu.addEventListener('click', e => {
    if (e.target.closest('a') && navMenu.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });

  /* ---------- Animasi masuk ringan ---------- */
  const revealTargets = $$('.benefit-card, .section-heading, .benefit-panel');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });
  }
});
