/**
 * Navbar mengecil dan agak transparan setelah halaman di-scroll.
 * Batas pasang (40) dan lepas (10) dibedakan supaya tidak berkedip.
 */
const header = document.querySelector('.site-header');

function perbaruiNavbar() {
  if (window.scrollY > 40) {
    header.classList.add('is-scrolled');
  } else if (window.scrollY < 10) {
    header.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', perbaruiNavbar, { passive: true });
perbaruiNavbar();
