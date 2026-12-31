// Semua fitur dibuat dengan urutan yang sama:
// event -> perubahan state -> pembaruan layar (render)

// ===== CONTOH: menu mobile =====

// State: data yang mengingat kondisi saat ini
let isMenuOpen = false;

const menuButton = document.querySelector('#menu-button');
const menu = document.querySelector('#menu');

// Render: menyamakan layar dengan state
function renderMenu() {
  menu.classList.toggle('is-open', isMenuOpen);
  menuButton.setAttribute('aria-expanded', String(isMenuOpen));
}

// Event: tombol diklik -> state berubah -> layar diperbarui
menuButton.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  renderMenu();
});

// Event: link menu diklik -> menu ditutup
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    isMenuOpen = false;
    renderMenu();
  }
});


// ===== TODO JS-1: mode gelap =====
// Event : tombol #theme-button diklik
// State : tema saat ini, 'light' atau 'dark'
// Render: pasang data-theme pada <html>
// Simpan di localStorage supaya tetap sama setelah halaman dimuat ulang


// ===== TODO JS-2: tombol ke atas dan warna header =====
// Event : halaman di-scroll
// State : posisi scroll (window.scrollY)
// Render: tombol muncul di 300px, header berubah di 60px


// ===== TODO JS-3: animasi scroll =====
// Pakai IntersectionObserver supaya bagian muncul saat terlihat di layar


// ===== TODO JS-4: pemeriksaan form =====
// Event : form dikirim (pakai event.preventDefault())
// State : daftar error
// Render: tampilkan error di dekat kolomnya, atau pesan sukses
// Form ini hanya latihan, tidak mengirim email sungguhan


// ===== TODO JS-5: GitHub API =====
// 4 state: loading, success, error, empty
// Repository hasil fork (fork: true) tidak ditampilkan
const GITHUB_ID = 'autonote888';
const USE_SAMPLE_DATA = true; // ubah ke false untuk memakai repository asli
const REPOS_URL = USE_SAMPLE_DATA
  ? 'data/sample-repos.json'
  : `https://api.github.com/users/${GITHUB_ID}/repos?sort=updated`;
