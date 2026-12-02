# Sitemap LokaKarya

## Status Proyek

LokaKarya saat ini merupakan project **frontend-only** untuk kebutuhan praktikum.

- Tidak menggunakan backend.
- Tidak menggunakan database.
- Tidak memproses checkout atau pembayaran.
- Tidak memiliki keranjang belanja atau sistem transaksi internal.
- Data produk, harga, lokasi, jam operasional, dan kontak bersifat simulasi.
- Form setor sampah hanya melakukan simulasi validasi dan konfirmasi frontend.

## Sitemap Aktual — Phase 1

```text
LokaKarya
└── Landing Page (`index.html`)
    ├── Header & Navigation
    │   ├── Logo LokaKarya → `#beranda`
    │   ├── Beranda → `#beranda`
    │   ├── Katalog Produk → `#katalog-produk`
    │   ├── Lokasi Bank Sampah → `lokasi.html`
    │   ├── Setor Sampah → `#form-setor`
    │   ├── Kontak → `#kontak`
    │   └── CTA Setor Sampah → `#form-setor`
    │
    ├── Beranda (`#beranda`)
    │   ├── Label "Langkah kecil, dampak besar"
    │   ├── Headline utama
    │   ├── Deskripsi platform
    │   ├── CTA Jelajahi Produk → `#katalog-produk`
    │   ├── CTA Cari Bank Sampah → `lokasi.html`
    │   ├── Label data simulasi
    │   └── Carousel 4 produk pilihan (ganti otomatis tiap 4 detik)
    │       ├── Foto, kategori, nama, dan harga produk
    │       ├── Lihat produk → `produk.html?id=`
    │       └── Kontrol: panah dan titik indikator
    │
    ├── Manfaat LokaKarya (`#manfaat`)
    │   ├── Produk UMKM Penuh Cerita
    │   ├── Bank Sampah Lebih Dekat
    │   └── Dukung Usaha Lokal
    │
    ├── Katalog Produk (`#katalog-produk`)
    │   ├── Judul dan deskripsi katalog
    │   ├── Filter Semua
    │   ├── Filter Plastik
    │   ├── Filter Kertas/Kardus
    │   ├── Filter Tekstil/Kain
    │   ├── Grid kartu produk simulasi (8 produk, tampil 4 per muatan)
    │   │   ├── Gambar produk
    │   │   ├── Badge kategori
    │   │   ├── Nama produk
    │   │   ├── Bahan
    │   │   ├── Harga simulasi
    │   │   ├── Beli via WhatsApp → kanal eksternal simulasi
    │   │   └── Lihat Detail Produk → produk.html?id=<id produk>
    │   ├── Muat Lebih Banyak
    │   └── Empty state + tombol tampilkan semua produk
    │
    ├── Cuplikan Lokasi Bank Sampah (`#lokasi-bank-sampah`)
    │   ├── Peta cuplikan + 3 lokasi simulasi
    │   └── Lihat semua lokasi → `lokasi.html`
    │
    ├── Form Setor Sampah (`#form-setor`)
    │   ├── Judul dan keterangan (dikirim lewat WhatsApp)
    │   ├── Nama lengkap
    │   ├── Nomor WhatsApp
    │   ├── Jenis sampah
    │   ├── Tanggal penyetoran
    │   ├── Lokasi tujuan (hanya lokasi yang menerima jenis sampah terpilih)
    │   ├── Catatan opsional
    │   ├── Metode penyetoran (radio)
    │   │   ├── Antar sendiri
    │   │   └── Minta dijemput
    │   ├── Validasi frontend (pesan error di bawah tiap kolom)
    │   │   ├── Field wajib tidak boleh kosong
    │   │   ├── Nomor WhatsApp harus valid (spasi/tanda hubung dibersihkan otomatis)
    │   │   └── Tanggal tidak boleh lewat (zona waktu lokal)
    │   ├── Kirim lewat WhatsApp (pesan berisi ringkasan isian)
    │   ├── Pesan lanjutkan di WhatsApp + tautan cadangan
    │   └── Panel manfaat dan panduan sebelum setor
    │
    └── Footer (`#kontak`)
        ├── Tentang LokaKarya
        ├── Tautan Katalog Produk → `#katalog-produk`
        ├── Tautan Lokasi Bank Sampah → `lokasi.html`
        ├── Tautan Setor Sampah → `#form-setor`
        ├── Email simulasi
        ├── WhatsApp simulasi
        ├── Media sosial simulasi
        ├── Hak cipta
        └── Label data simulasi untuk praktikum

LokaKarya
└── Lokasi Bank Sampah (`lokasi.html`)
    ├── Header (menu Lokasi Bank Sampah aktif)
    ├── Judul halaman
    ├── Pencarian nama atau alamat, filter jenis sampah
    ├── Jumlah hasil dan daftar 4 lokasi simulasi (nama, jenis sampah, alamat, jam, Google Maps)
    ├── Peta skematik dengan pin bernomor (sinkron dengan kartu)
    ├── Kartu info lokasi terpilih + Petunjuk arah
    ├── Empty state + tombol hapus pencarian & filter
    └── Footer

LokaKarya
└── Detail Produk (`produk.html?id=<id produk>`, mis. `produk.html?id=prod-1`)
    ├── Dibuka dari: nama/foto kartu produk di katalog landing page
    ├── Header (menu Katalog Produk aktif, tautan → `index.html#...`)
    ├── Breadcrumb: Beranda / Katalog Produk / <nama produk>
    ├── Foto produk
    ├── Kategori, nama, harga, deskripsi
    ├── Bahan, asal material ("Informasi belum tersedia" bila kosong), penjual
    ├── Beli via WhatsApp → kanal eksternal simulasi
    ├── Lihat di Marketplace → kanal eksternal simulasi
    ├── Produk Lainnya (4 produk, kategori yang sama didahulukan)
    ├── Pesan "Produk tidak ditemukan" bila id salah/kosong
    └── Footer
```

## Struktur Teknis

```text
LokaKarya
├── index.html
├── produk.html
├── lokasi.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── data.js
│   │   ├── main.js
│   │   ├── lokasi.js
│   │   ├── produk.js
│   │   └── navbar.js
│   └── img/
│       ├── hero/
│       ├── icons/
│       ├── logo/
│       └── products/
├── docs/
│   ├── sitemap.md
│   └── *.png (screenshot UI & design system)
└── README.md
```

### Alur Data Frontend

```text
assets/js/data.js
    ├── meta
    ├── heroProductIds
    ├── categories
    ├── benefits
    ├── products
    └── dropPoints
            ↓
assets/js/main.js
    ├── render hero carousel
    ├── render benefits
    ├── render & filter products (+ muat lebih banyak)
    ├── render cuplikan lokasi
    ├── filter destination by waste type
    ├── validate deposit form
    └── mark active nav section
            ↓
index.html
    ├── DOM sections
    └── user interaction

assets/js/data.js (products)
            ↓
assets/js/produk.js
    ├── baca ?id= dari alamat
    ├── cari produk di data.js
    ├── isi detail produk
    ├── pilih & tampilkan produk lainnya
    └── tampilkan "Produk tidak ditemukan" bila id salah
            ↓
produk.html
```

`assets/js/lokasi.js` membaca `dropPoints` dari `data.js` untuk mengisi daftar, pin, dan kartu info di `lokasi.html`.

## Navigasi Eksternal

Landing page tidak memproses transaksi internal. Aksi berikut hanya membuka layanan eksternal atau simulasi:

| Aksi | Tujuan | Status |
|---|---|---|
| Beli via WhatsApp | Kanal WhatsApp UMKM simulasi | Eksternal |
| Lihat di Marketplace | Hasil pencarian marketplace simulasi | Eksternal |
| Buka Google Maps | Hasil pencarian lokasi simulasi | Eksternal |
| Email | Aplikasi email pengguna | Eksternal |

## Sitemap Rencana Fase Berikutnya

Bagian ini adalah rencana informasi, bukan halaman yang sudah tersedia.

```text
LokaKarya — Rencana Produk
├── Landing Page
├── Katalog Produk
│   ├── Daftar produk
│   ├── Filter dan pencarian
│   └── Detail Produk
├── Direktori Bank Sampah
│   ├── Daftar lokasi
│   ├── Filter material
│   ├── Detail lokasi
│   └── Peta interaktif
├── Form Setor Sampah
│   └── Status pengajuan
├── Autentikasi
│   ├── Login
│   └── Registrasi
├── Area Pengguna
│   ├── Profil
│   ├── Riwayat pengajuan
│   └── Status pengajuan
├── Area UMKM
│   └── Manajemen produk
└── Area Admin
    ├── Manajemen produk
    ├── Manajemen lokasi
    └── Manajemen pengajuan
```

Fase berikutnya **tidak otomatis berarti** checkout, pembayaran, atau transaksi internal akan dibuat. Fitur tersebut membutuhkan keputusan produk, backend, database, keamanan, dan aturan bisnis terpisah.

## Halaman dan Fitur yang Belum Tersedia

- Halaman katalog produk terpisah.
- Halaman login dan registrasi.
- Dashboard UMKM.
- Dashboard admin.
- Checkout dan pembayaran.
- Keranjang belanja.
- Riwayat transaksi.
- Backend dan database.
- Sistem reward atau poin.
- Pelacakan penjemputan real-time.

Dokumen ini diperbarui sebagai peta informasi project. Penambahan halaman atau fitur harus mengikuti scope yang disepakati terlebih dahulu.
