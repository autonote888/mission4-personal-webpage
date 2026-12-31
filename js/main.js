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


// ===== JS-1: mode gelap =====

const themeButton = document.querySelector('#theme-button');

// State: tema saat ini. Diambil dari localStorage supaya tetap sama setelah dimuat ulang
let theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';

// Render: pasang data-theme pada <html>, lalu CSS mengganti semua warna
function renderTheme() {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  themeButton.textContent = isDark ? '☀️' : '🌙';
  themeButton.setAttribute('aria-pressed', String(isDark));
}

// Event: tombol diklik -> state berubah dan disimpan -> layar diperbarui
themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});

renderTheme(); // pasang tema yang tersimpan saat halaman dibuka


// ===== JS-2: tombol ke atas dan warna header =====

const HEADER_CHANGE_AT = 60;
const TOP_BUTTON_AT = 300;

const header = document.querySelector('#header');
const topButton = document.querySelector('#top-button');

// State: posisi scroll saat ini
let scrollPosition = window.scrollY;

// Render
function renderScroll() {
  header.classList.toggle('is-scrolled', scrollPosition >= HEADER_CHANGE_AT);
  topButton.classList.toggle('is-visible', scrollPosition >= TOP_BUTTON_AT);
}

// Event: halaman di-scroll -> state berubah -> layar diperbarui
window.addEventListener('scroll', () => {
  scrollPosition = window.scrollY;
  renderScroll();
});

topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0 }); // gerak halusnya diatur oleh scroll-behavior di CSS
});

renderScroll();


// ===== JS-3: animasi scroll =====

const sections = document.querySelectorAll('.section');

// State: bagian yang sudah pernah terlihat
const seenSections = new Set();

// Render
function renderSections() {
  sections.forEach((section) => {
    section.classList.toggle('is-visible', seenSections.has(section));
  });
}

// Event: bagian masuk ke layar -> state berubah -> layar diperbarui
// threshold 0: cukup terlihat sedikit, jadi bagian yang panjang tetap muncul di HP
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      seenSections.add(entry.target);
      sectionObserver.unobserve(entry.target);
    }
  });
  renderSections();
}, { threshold: 0 });

sections.forEach((section) => {
  section.classList.add('reveal');
  sectionObserver.observe(section);
});


// ===== JS-4: pemeriksaan form =====
// Form ini hanya latihan, tidak mengirim email sungguhan

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const formFields = contactForm.querySelectorAll('input, textarea');

// State: pesan error tiap kolom, dan apakah form sudah lolos pemeriksaan
let formErrors = {};
let isFormValid = false;

function checkForm() {
  const errors = {};
  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();

  if (name === '') {
    errors.name = 'Please enter your name.';
  }
  if (email === '') {
    errors.email = 'Please enter your email.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email, for example name@example.com.';
  }
  if (message === '') {
    errors.message = 'Please enter a message.';
  }
  return errors;
}

// Render: error tampil di bawah kolomnya masing-masing
function renderForm() {
  formFields.forEach((field) => {
    const error = formErrors[field.id] || '';
    document.querySelector(`#${field.id}-error`).textContent = error;
    field.classList.toggle('has-error', error !== '');
    field.setAttribute('aria-invalid', String(error !== ''));
  });
  formSuccess.textContent = isFormValid
    ? 'Success! All fields are correct. This is a practice form, so no email was sent.'
    : '';
}

// Event: form dikirim -> state berubah -> layar diperbarui
contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // supaya halaman tidak dimuat ulang
  formErrors = checkForm();
  isFormValid = Object.keys(formErrors).length === 0;
  renderForm();

  if (isFormValid) {
    contactForm.reset();
  } else {
    contactForm.querySelector('.has-error').focus();
  }
});


// ===== TODO JS-5: GitHub API =====
// 4 state: loading, success, error, empty
// Repository hasil fork (fork: true) tidak ditampilkan
const GITHUB_ID = 'autonote888';
const USE_SAMPLE_DATA = true; // ubah ke false untuk memakai repository asli
const REPOS_URL = USE_SAMPLE_DATA
  ? 'data/sample-repos.json'
  : `https://api.github.com/users/${GITHUB_ID}/repos?sort=updated`;
