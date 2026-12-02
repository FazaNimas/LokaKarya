/**
 * LokaKarya — interaksi landing page (index.html).
 * Data berasal dari assets/js/data.js (LOKAKARYA_DATA), jadi data.js dimuat lebih dulu.
 */

// Ikon kecil untuk kartu lokasi
const ICON_PIN = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
const ICON_ARROW = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

// Jumlah produk yang ditambahkan setiap kali "Muat Lebih Banyak"
const PRODUK_PER_MUAT = 4;

// Pilihan katalog yang sedang aktif
let kategoriAktif = 'Semua';
let jumlahTampil = PRODUK_PER_MUAT;

// Jalankan setelah seluruh HTML selesai dibaca browser
document.addEventListener('DOMContentLoaded', function () {
  tampilkanManfaat();
  siapkanCarousel();
  siapkanKatalog();
  tampilkanCuplikanLokasi();
  siapkanForm();
  siapkanNavigasi();
  siapkanAnimasi();
});

// Tautan WhatsApp dengan pesan otomatis
function buatLinkWhatsApp(pesan) {
  const nomor = LOKAKARYA_DATA.meta.contact.whatsappNumber;
  return 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(pesan);
}

// "Rp85.000" menjadi "Rp 85.000"
function formatHarga(produk) {
  return produk.priceFormatted.replace('Rp', 'Rp ');
}

/* ---------- Manfaat ---------- */
function tampilkanManfaat() {
  let html = '';
  for (let i = 0; i < LOKAKARYA_DATA.benefits.length; i++) {
    const manfaat = LOKAKARYA_DATA.benefits[i];
    html += '<div class="col-md-4"><article class="benefit-card">' +
      '<span class="benefit-icon"><img src="' + manfaat.icon + '" alt="" width="20" height="20"></span>' +
      '<div><h3>' + manfaat.title + '</h3><p>' + manfaat.description + '</p></div>' +
      '</article></div>';
  }
  document.getElementById('benefits').innerHTML = html;
}

/* ---------- Carousel produk di hero ---------- */
function ambilProdukHero() {
  const hasil = [];
  for (let i = 0; i < LOKAKARYA_DATA.heroProductIds.length; i++) {
    const id = LOKAKARYA_DATA.heroProductIds[i];
    for (let j = 0; j < LOKAKARYA_DATA.products.length; j++) {
      if (LOKAKARYA_DATA.products[j].id === id) {
        hasil.push(LOKAKARYA_DATA.products[j]);
      }
    }
  }
  return hasil;
}

function siapkanCarousel() {
  const carouselEl = document.getElementById('heroCarousel');
  const wadahSlide = document.getElementById('heroSlides');
  const wadahTitik = document.getElementById('heroDots');
  const produkHero = ambilProdukHero();

  let slide = '';
  let titik = '';
  for (let i = 0; i < produkHero.length; i++) {
    const p = produkHero[i];
    const pertama = i === 0;
    slide += '<div class="carousel-item' + (pertama ? ' active' : '') + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' dari ' + produkHero.length + '">' +
      '<div class="hero-slide">' +
      '<img src="' + p.image + '" alt="' + p.name + ' dari ' + p.materials.toLowerCase() + '" width="564" height="564" decoding="async"' + (pertama ? ' fetchpriority="high"' : '') + '>' +
      '<div class="hero-caption"><div>' +
      '<span class="tag">' + p.category + '</span>' +
      '<h3>' + p.name + '</h3>' +
      '<span class="hero-price">' + formatHarga(p) + '</span>' +
      '</div>' +
      '<a href="produk.html?id=' + p.id + '">Lihat produk</a>' +
      '</div></div></div>';
    titik += '<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="' + i + '" aria-label="Tampilkan ' + p.name + '"' + (pertama ? ' aria-current="true"' : '') + '></button>';
  }
  wadahSlide.innerHTML = slide;
  wadahTitik.innerHTML = titik;

  // Tanpa Bootstrap JS (misalnya CDN gagal): tampilkan slide pertama saja, sembunyikan kontrol
  if (!window.bootstrap || produkHero.length <= 1) {
    const kontrol = carouselEl.querySelectorAll('.hero-nav, .hero-carousel-bar');
    for (let i = 0; i < kontrol.length; i++) {
      kontrol[i].hidden = true;
    }
    return;
  }

  // Bila pengguna mengurangi animasi, carousel tidak berganti otomatis
  const otomatis = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const carousel = new bootstrap.Carousel(carouselEl, { interval: 4000, ride: false, pause: false, touch: true, wrap: true });
  wadahSlide.setAttribute('aria-live', otomatis ? 'off' : 'polite');

  function jeda() {
    carousel.pause();
  }
  // Jalan lagi hanya kalau fokus keyboard sudah tidak ada di dalam carousel
  function lanjut() {
    if (otomatis && !carouselEl.contains(document.activeElement)) {
      carousel.cycle();
    }
  }

  carouselEl.addEventListener('mouseenter', jeda);
  carouselEl.addEventListener('mouseleave', lanjut);
  carouselEl.addEventListener('focusin', jeda);
  carouselEl.addEventListener('focusout', function (event) {
    if (otomatis && !carouselEl.contains(event.relatedTarget)) {
      carousel.cycle();
    }
  });

  // Tandai titik sesuai slide yang tampil
  carouselEl.addEventListener('slide.bs.carousel', function (event) {
    const semuaTitik = wadahTitik.querySelectorAll('button');
    for (let i = 0; i < semuaTitik.length; i++) {
      if (i === event.to) {
        semuaTitik[i].setAttribute('aria-current', 'true');
      } else {
        semuaTitik[i].removeAttribute('aria-current');
      }
    }
  });

  lanjut();
}

/* ---------- Katalog produk ---------- */
function siapkanKatalog() {
  const grid = document.getElementById('products');
  const wadahFilter = document.getElementById('productFilters');
  const tombolMuat = document.getElementById('loadMore');

  let chip = '';
  for (let i = 0; i < LOKAKARYA_DATA.categories.length; i++) {
    const nama = LOKAKARYA_DATA.categories[i].name;
    chip += '<button type="button" class="chip" data-category="' + nama + '" aria-pressed="' + (nama === kategoriAktif) + '">' + nama + '</button>';
  }
  wadahFilter.innerHTML = chip;

  wadahFilter.addEventListener('click', function (event) {
    const diklik = event.target.closest('.chip');
    if (diklik) {
      pilihKategori(diklik.dataset.category);
    }
  });

  // Tombol "Tampilkan semua produk" saat kategori kosong
  grid.addEventListener('click', function (event) {
    if (event.target.closest('[data-reset-products]')) {
      pilihKategori('Semua');
    }
  });

  tombolMuat.addEventListener('click', function () {
    const urutanBaru = jumlahTampil;
    jumlahTampil += PRODUK_PER_MUAT;
    tampilkanProduk();
    // Pindahkan fokus ke produk pertama yang baru dimuat (untuk pengguna keyboard)
    const kartuBaru = grid.children[urutanBaru];
    if (kartuBaru) {
      kartuBaru.querySelector('h3 a').focus({ preventScroll: true });
    }
  });

  tampilkanProduk();
  // Saat halaman baru dibuka, pembaca layar tidak perlu diberi pengumuman
  document.getElementById('productStatus').textContent = '';
}

function pilihKategori(nama) {
  kategoriAktif = nama;
  jumlahTampil = PRODUK_PER_MUAT;
  const semuaChip = document.querySelectorAll('#productFilters .chip');
  for (let i = 0; i < semuaChip.length; i++) {
    semuaChip[i].setAttribute('aria-pressed', semuaChip[i].dataset.category === nama);
  }
  tampilkanProduk();
}

function saringProduk(kategori) {
  const hasil = [];
  for (let i = 0; i < LOKAKARYA_DATA.products.length; i++) {
    const p = LOKAKARYA_DATA.products[i];
    if (kategori === 'Semua' || p.category === kategori) {
      hasil.push(p);
    }
  }
  return hasil;
}

function buatKartuKatalog(p) {
  const linkDetail = 'produk.html?id=' + p.id;
  return '<div class="col-6 col-lg-3"><article class="product-card">' +
    '<a class="product-media" href="' + linkDetail + '" tabindex="-1" aria-hidden="true">' +
    '<img src="' + p.image + '" alt="" loading="lazy" width="564" height="564"></a>' +
    '<div class="product-info">' +
    '<span class="tag">' + p.category + '</span>' +
    '<h3><a href="' + linkDetail + '">' + p.name + '</a></h3>' +
    '<p class="material">Bahan: ' + p.materials + '</p>' +
    '<strong class="price">' + formatHarga(p) + '</strong>' +
    '<a class="btn btn-wa" href="' + buatLinkWhatsApp(p.whatsappText) + '" target="_blank" rel="noopener">Beli via WhatsApp</a>' +
    '<a class="link-market" href="' + linkDetail + '">Lihat Detail Produk</a>' +
    '</div></article></div>';
}

function tampilkanProduk() {
  const grid = document.getElementById('products');
  const tombolMuat = document.getElementById('loadMore');
  // Pembaca layar cukup mendengar ringkasan, bukan seluruh isi grid
  const status = document.getElementById('productStatus');
  const daftar = saringProduk(kategoriAktif);

  if (daftar.length === 0) {
    status.textContent = 'Belum ada produk pada kategori ' + kategoriAktif + '.';
    grid.innerHTML = '<div class="col-12"><div class="empty-state">' +
      '<p>Belum ada produk pada kategori ini.</p>' +
      '<button type="button" class="btn btn-outline-primary" data-reset-products>Tampilkan semua produk</button>' +
      '</div></div>';
    tombolMuat.hidden = true;
    return;
  }

  const banyak = Math.min(jumlahTampil, daftar.length);
  let html = '';
  for (let i = 0; i < banyak; i++) {
    html += buatKartuKatalog(daftar[i]);
  }
  grid.innerHTML = html;
  status.textContent = 'Menampilkan ' + banyak + ' dari ' + daftar.length + ' produk kategori ' + kategoriAktif + '.';
  tombolMuat.hidden = jumlahTampil >= daftar.length;
}

/* ---------- Cuplikan bank sampah (versi lengkap: lokasi.html) ---------- */
function tampilkanCuplikanLokasi() {
  const lokasiSemua = LOKAKARYA_DATA.dropPoints;
  let kartu = '';
  let pin = '';

  for (let i = 0; i < lokasiSemua.length; i++) {
    const x = lokasiSemua[i];
    // Pin di peta cuplikan hanya hiasan (seluruh peta adalah tautan)
    pin += '<span class="map-pin" style="top:' + x.pinPosition.top + ';left:' + x.pinPosition.left + '"><span>' + x.number + '</span></span>';

    // Kartu hanya untuk 3 lokasi pertama
    if (i < 3) {
      let jenis = '';
      for (let j = 0; j < x.acceptedWasteTypes.length; j++) {
        jenis += '<span>' + x.acceptedWasteTypes[j] + '</span>';
      }
      kartu += '<article class="location-card is-preview">' +
        '<span class="loc-num" aria-hidden="true">' + x.number + '</span>' +
        '<div><h3>' + x.name + '</h3>' +
        '<p class="loc-meta">' + ICON_PIN + '<span>' + x.address + '</span></p>' +
        '<div class="loc-tags">' + jenis + '</div></div>' +
        '<a class="loc-go" href="' + x.mapsUrl + '" target="_blank" rel="noopener" aria-label="Rute ke ' + x.name + ' di Google Maps">Rute ' + ICON_ARROW + '</a>' +
        '</article>';
    }
  }

  document.getElementById('locationPreview').innerHTML = kartu;
  document.getElementById('previewPins').innerHTML = pin;
}

/* ---------- Form setor sampah ---------- */
function cariLokasi(id) {
  for (let i = 0; i < LOKAKARYA_DATA.dropPoints.length; i++) {
    if (LOKAKARYA_DATA.dropPoints[i].id === id) {
      return LOKAKARYA_DATA.dropPoints[i];
    }
  }
  return null;
}

function siapkanForm() {
  const form = document.getElementById('depositForm');
  const status = document.getElementById('formStatus');
  const tanggal = document.getElementById('depositDate');
  const jenisSampah = document.getElementById('wasteType');
  const tujuanSelect = document.getElementById('destination');
  const bantuanTujuan = document.getElementById('destination-help');
  const pesanTanggal = document.getElementById('depositDate-err');
  const bantuanAwal = bantuanTujuan.textContent;
  const inputTelepon = document.getElementById('whatsapp');

  // Tanggal minimum = hari ini menurut zona waktu lokal (bukan UTC)
  const sekarang = new Date();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0');
  const hariIni = String(sekarang.getDate()).padStart(2, '0');
  tanggal.min = sekarang.getFullYear() + '-' + bulan + '-' + hariIni;

  // Lokasi tujuan hanya yang menerima jenis sampah terpilih.
  // Mengembalikan nama lokasi yang terpaksa dibatalkan, atau '' kalau tidak ada.
  function isiPilihanTujuan() {
    const jenis = jenisSampah.value;
    const sebelumnya = cariLokasi(tujuanSelect.value);
    let pilihan = '<option value="">Pilih lokasi tujuan</option>';
    let masihAda = false;

    for (let i = 0; i < LOKAKARYA_DATA.dropPoints.length; i++) {
      const x = LOKAKARYA_DATA.dropPoints[i];
      if (jenis === '' || x.acceptedWasteTypes.includes(jenis)) {
        pilihan += '<option value="' + x.id + '">' + x.name + '</option>';
        if (sebelumnya && x.id === sebelumnya.id) {
          masihAda = true;
        }
      }
    }
    tujuanSelect.innerHTML = pilihan;

    if (masihAda) {
      tujuanSelect.value = sebelumnya.id;
      return '';
    }
    return sebelumnya ? sebelumnya.name : '';
  }

  // Tanggal harus jatuh di hari buka lokasi tujuan; jam bukanya ditampilkan di bawah pilihan
  function cekJadwal() {
    const lokasi = cariLokasi(tujuanSelect.value);
    let tutup = false;
    if (lokasi && tanggal.value) {
      const hari = new Date(tanggal.value + 'T00:00').getDay();
      tutup = !lokasi.openDays.includes(hari);
    }

    bantuanTujuan.textContent = lokasi ? 'Jam buka: ' + lokasi.operatingHours : bantuanAwal;
    tanggal.setCustomValidity(tutup ? 'Lokasi tutup pada hari itu.' : '');
    tanggal.classList.toggle('is-invalid', tutup);
    if (tutup) {
      pesanTanggal.textContent = lokasi.name + ' tutup pada hari itu. Buka ' + lokasi.operatingHours + '.';
    } else {
      pesanTanggal.textContent = 'Pilih tanggal hari ini atau setelahnya.';
    }
  }

  tanggal.addEventListener('change', cekJadwal);
  tujuanSelect.addEventListener('change', cekJadwal);
  jenisSampah.addEventListener('change', function () {
    const dibatalkan = isiPilihanTujuan();
    cekJadwal();
    if (dibatalkan) {
      bantuanTujuan.textContent = dibatalkan + ' tidak menerima ' + jenisSampah.value + '. Pilih lokasi lain.';
    }
  });
  isiPilihanTujuan();

  // Datang dari tombol "Setor ke sini" di halaman lokasi: tujuan langsung terpilih
  const tujuan = new URLSearchParams(window.location.search).get('tujuan');
  if (cariLokasi(tujuan)) {
    tujuanSelect.value = tujuan;
  }
  cekJadwal();

  // Nomor boleh diketik dengan spasi, strip, titik, atau kurung; dibersihkan sebelum dicek
  function rapikanTelepon() {
    inputTelepon.value = inputTelepon.value.replace(/[\s.()-]/g, '');
  }
  inputTelepon.addEventListener('blur', rapikanTelepon);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    rapikanTelepon();
    status.className = 'status';
    status.textContent = '';

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.classList.add('error');
      status.textContent = 'Periksa kembali kolom yang ditandai.';
      const salahPertama = form.querySelector(':invalid');
      if (salahPertama) {
        salahPertama.focus();
      }
      return;
    }

    // Pendaftaran dikirim sebagai pesan WhatsApp; website tidak menyimpan data
    const pesan = [
      'Halo LokaKarya, saya ingin setor sampah.',
      'Nama: ' + document.getElementById('fullName').value.trim(),
      'No. WhatsApp: ' + inputTelepon.value,
      'Jenis sampah: ' + jenisSampah.value,
      'Tanggal: ' + tanggal.value,
      'Lokasi tujuan: ' + tujuanSelect.options[tujuanSelect.selectedIndex].text,
      'Metode: ' + form.querySelector('input[name="method"]:checked').value,
      'Catatan: ' + (document.getElementById('notes').value.trim() || '-')
    ].join('\n');
    const url = buatLinkWhatsApp(pesan);
    window.open(url, '_blank', 'noopener');

    status.classList.add('success');
    // Tautan cadangan kalau tab baru diblokir browser
    status.innerHTML = 'Lanjutkan di WhatsApp, lalu tekan kirim. <a target="_blank" rel="noopener">Buka WhatsApp</a>';
    status.querySelector('a').href = url;
  });
}

/* ---------- Navigasi: tanda menu aktif ---------- */
function siapkanNavigasi() {
  const semuaLink = document.querySelectorAll('.nav-links .nav-link');
  // Bagian halaman yang terakhir terlihat di tengah layar
  let bagianAktif = 'beranda';

  function tandaiMenu(id) {
    for (let i = 0; i < semuaLink.length; i++) {
      const target = semuaLink[i].dataset.section || semuaLink[i].getAttribute('href');
      const aktif = target === '#' + id;
      semuaLink[i].classList.toggle('active', aktif);
      if (aktif) {
        semuaLink[i].setAttribute('aria-current', 'location');
      } else {
        semuaLink[i].removeAttribute('aria-current');
      }
    }
  }

  // Footer terlalu pendek untuk mencapai tengah layar, jadi "Kontak" dicek dari dasar halaman
  function diDasarHalaman() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  }
  function perbaruiMenu() {
    tandaiMenu(diDasarHalaman() ? 'kontak' : bagianAktif);
  }

  if ('IntersectionObserver' in window) {
    const pengamat = new IntersectionObserver(function (daftar) {
      for (let i = 0; i < daftar.length; i++) {
        if (daftar[i].isIntersecting) {
          bagianAktif = daftar[i].target.id;
        }
      }
      perbaruiMenu();
    }, { rootMargin: '-45% 0px -50% 0px' });

    for (let i = 0; i < semuaLink.length; i++) {
      const target = semuaLink[i].dataset.section || semuaLink[i].getAttribute('href');
      const bagian = document.querySelector(target);
      if (bagian) {
        pengamat.observe(bagian);
      }
    }
    window.addEventListener('scroll', perbaruiMenu, { passive: true });
  }
  tandaiMenu('beranda');

  // Tutup menu mobile setelah memilih tautan
  const menu = document.getElementById('navmenu');
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a') && menu.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
}

/* ---------- Animasi masuk ringan ---------- */
function siapkanAnimasi() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const pengamat = new IntersectionObserver(function (daftar) {
    for (let i = 0; i < daftar.length; i++) {
      if (daftar[i].isIntersecting) {
        daftar[i].target.classList.add('is-visible');
        pengamat.unobserve(daftar[i].target);
      }
    }
  }, { threshold: 0.12 });

  const target = document.querySelectorAll('.benefit-card, .section-heading, .benefit-panel');
  for (let i = 0; i < target.length; i++) {
    target[i].classList.add('reveal');
    pengamat.observe(target[i]);
  }
}
