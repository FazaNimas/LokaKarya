/**
 * LokaKarya — halaman lokasi bank sampah.
 * Data lokasi diambil dari LOKAKARYA_DATA.dropPoints di data.js.
 */

// Ikon kecil, sama dengan yang dipakai di landing page
const IKON_PIN = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
const IKON_JAM = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const IKON_PANAH = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

// Lokasi yang sedang dipilih (ditandai di daftar, pin, dan kartu info)
let idTerpilih = null;

document.addEventListener('DOMContentLoaded', function () {
  const kotakCari = document.getElementById('locationSearch');
  const pilihanJenis = document.querySelector('.chip-group');
  const daftar = document.getElementById('locations');
  const lapisanPin = document.getElementById('mapPins');

  // Gambar ulang daftar setiap kata kunci atau filter berubah
  kotakCari.addEventListener('input', tampilkanLokasi);
  pilihanJenis.addEventListener('change', tampilkanLokasi);

  daftar.addEventListener('click', function (event) {
    if (event.target.closest('[data-reset]')) {
      kotakCari.value = '';
      document.getElementById('jenisSemua').checked = true;
      tampilkanLokasi();
      kotakCari.focus();
      return;
    }
    // Klik tautan Google Maps dibiarkan membuka tautannya
    if (event.target.closest('a')) {
      return;
    }
    const kartu = event.target.closest('.location-card');
    if (kartu) {
      pilihDariDaftar(kartu.dataset.id);
    }
  });

  // Kartu juga bisa dipilih dengan keyboard (Enter atau spasi)
  daftar.addEventListener('keydown', function (event) {
    const kartu = event.target;
    if (kartu.classList.contains('location-card') && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      pilihDariDaftar(kartu.dataset.id);
    }
  });

  // Klik pin di peta: pilih lokasi dan gulir ke kartunya
  lapisanPin.addEventListener('click', function (event) {
    const pin = event.target.closest('.map-pin');
    if (pin) {
      pilihLokasi(pin.dataset.id);
      // Di layar kecil peta ada di atas daftar, jadi tidak perlu menggulir ke kartu
      if (!layarKecil()) {
        daftar.querySelector('.location-card[data-id="' + pin.dataset.id + '"]')
          .scrollIntoView({ block: 'nearest' });
      }
    }
  });

  // Bila gambar peta gagal dimuat, tampilkan pesan cadangan
  const gambarPeta = document.querySelector('.map-box > img');
  function tandaiPetaRusak() {
    document.querySelector('.map-box').classList.add('is-broken');
  }
  gambarPeta.addEventListener('error', tandaiPetaRusak);
  if (gambarPeta.complete && gambarPeta.naturalWidth === 0) {
    tandaiPetaRusak();
  }

  tampilkanLokasi();
});

// Sama dengan batas "lg" Bootstrap: peta dan daftar bertumpuk
function layarKecil() {
  return window.matchMedia('(max-width: 991.98px)').matches;
}

// Pilih dari daftar; di layar kecil gulir ke peta supaya hasilnya kelihatan
function pilihDariDaftar(id) {
  pilihLokasi(id);
  if (layarKecil()) {
    document.querySelector('.map-wrap').scrollIntoView({ block: 'start' });
  }
}

// Ambil lokasi yang cocok dengan kata kunci dan jenis sampah
function saringLokasi(daftarLokasi, kataKunci, jenis) {
  const hasil = [];
  const kunci = kataKunci.trim().toLowerCase();
  for (let i = 0; i < daftarLokasi.length; i++) {
    const lokasi = daftarLokasi[i];
    const teks = (lokasi.name + ' ' + lokasi.address).toLowerCase();
    const cocokKata = teks.includes(kunci);
    const cocokJenis = jenis === '' || lokasi.acceptedWasteTypes.includes(jenis);
    if (cocokKata && cocokJenis) {
      hasil.push(lokasi);
    }
  }
  return hasil;
}

function tampilkanLokasi() {
  const kataKunci = document.getElementById('locationSearch').value;
  const jenis = document.querySelector('input[name="jenis"]:checked').value;
  const hasil = saringLokasi(LOKAKARYA_DATA.dropPoints, kataKunci, jenis);

  document.getElementById('locationCount').textContent = hasil.length + ' lokasi ditemukan';

  let kartu = '';
  let pin = '';
  let idMasihAda = false;
  for (let i = 0; i < hasil.length; i++) {
    kartu += buatKartu(hasil[i]);
    pin += buatPin(hasil[i]);
    if (hasil[i].id === idTerpilih) {
      idMasihAda = true;
    }
  }
  if (hasil.length === 0) {
    kartu = '<div class="empty-state">' +
      '<p>Lokasi tidak ditemukan. Coba ubah kata kunci atau filter.</p>' +
      '<button type="button" class="btn btn-outline-primary" data-reset>Hapus pencarian &amp; filter</button>' +
      '</div>';
  }
  document.getElementById('locations').innerHTML = kartu;
  document.getElementById('mapPins').innerHTML = pin;

  // Kalau lokasi terpilih tersaring hilang, pindah ke hasil pertama
  if (idMasihAda) {
    pilihLokasi(idTerpilih);
  } else if (hasil.length > 0) {
    pilihLokasi(hasil[0].id);
  } else {
    idTerpilih = null;
    document.getElementById('mapInfo').hidden = true;
  }
}

function buatKartu(lokasi) {
  let jenis = '';
  for (let i = 0; i < lokasi.acceptedWasteTypes.length; i++) {
    jenis += '<span>' + lokasi.acceptedWasteTypes[i] + '</span>';
  }
  return '<article class="location-card" tabindex="0" data-id="' + lokasi.id + '">' +
    '<span class="loc-num" aria-hidden="true">' + lokasi.number + '</span>' +
    '<div>' +
    '<h3><span class="visually-hidden">Lokasi ' + lokasi.number + ': </span>' + lokasi.name + '</h3>' +
    '<div class="loc-tags">' + jenis + '</div>' +
    '<p class="loc-meta">' + IKON_PIN + '<span>' + lokasi.address + '</span></p>' +
    '<p class="loc-meta">' + IKON_JAM + '<span>' + lokasi.operatingHours + '</span></p>' +
    '</div>' +
    '<a class="loc-go" href="' + lokasi.mapsUrl + '" target="_blank" rel="noopener" ' +
    'aria-label="Rute ke ' + lokasi.name + ' di Google Maps">Rute ' + IKON_PANAH + '</a>' +
    '</article>';
}

function buatPin(lokasi) {
  return '<button type="button" class="map-pin" data-id="' + lokasi.id + '" ' +
    'style="top:' + lokasi.pinPosition.top + ';left:' + lokasi.pinPosition.left + '" ' +
    'aria-label="Pilih ' + lokasi.name + '" aria-pressed="false">' +
    '<span>' + lokasi.number + '</span></button>';
}

// Tandai kartu dan pin yang dipilih, lalu isi kartu info di peta
function pilihLokasi(id) {
  idTerpilih = id;

  const semuaKartu = document.querySelectorAll('.location-card');
  for (let i = 0; i < semuaKartu.length; i++) {
    semuaKartu[i].classList.toggle('active', semuaKartu[i].dataset.id === id);
  }

  const semuaPin = document.querySelectorAll('.map-pin');
  for (let i = 0; i < semuaPin.length; i++) {
    const aktif = semuaPin[i].dataset.id === id;
    semuaPin[i].classList.toggle('active', aktif);
    semuaPin[i].setAttribute('aria-pressed', aktif);
  }

  const daftarLokasi = LOKAKARYA_DATA.dropPoints;
  for (let i = 0; i < daftarLokasi.length; i++) {
    const lokasi = daftarLokasi[i];
    if (lokasi.id === id) {
      const info = document.getElementById('mapInfo');
      info.innerHTML = '<h3>' + lokasi.name + '</h3>' +
        '<p>' + lokasi.operatingHours + '</p>' +
        '<p>' + lokasi.address + '</p>' +
        '<a class="btn btn-primary btn-sm" href="index.html?tujuan=' + lokasi.id + '#form-setor">Setor ke sini</a>' +
        '<a class="btn btn-outline-primary btn-sm" href="' + lokasi.mapsUrl + '" target="_blank" rel="noopener">Petunjuk arah</a>';
      info.hidden = false;
    }
  }
}
