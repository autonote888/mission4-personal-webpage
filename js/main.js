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


// ===== BONUS: ganti bahasa Indonesia / Korea =====
// Terjemahannya ada di js/korean.js

const languageButton = document.querySelector('#language-button');

// State: 'ko' atau 'id'. Disimpan di localStorage seperti tema.
// Pengunjung baru melihat bahasa Korea dulu
let language = localStorage.getItem('language') === 'id' ? 'id' : 'ko';

// Simpan teks asli (Indonesia) supaya bisa dikembalikan
const originalTexts = new Map();
document.querySelectorAll('[data-translate]').forEach((element) => {
  originalTexts.set(element, element.textContent);
});

const originalLabels = [];
['aria-label', 'alt'].forEach((attribute) => {
  document.querySelectorAll(`[${attribute}]`).forEach((element) => {
    if (element !== languageButton) {
      originalLabels.push({ element, attribute, text: element.getAttribute(attribute) });
    }
  });
});

// Teks yang tidak ada di kamus dibiarkan dalam bahasa Indonesia
function translate(text) {
  return language === 'ko' ? KOREAN[text] || text : text;
}

// Render: ganti semua teks, termasuk pesan form dan kartu proyek
function renderLanguage() {
  document.documentElement.lang = language;
  originalTexts.forEach((text, element) => {
    element.textContent = translate(text);
  });
  originalLabels.forEach(({ element, attribute, text }) => {
    element.setAttribute(attribute, translate(text));
  });

  // Tombol menampilkan bahasa tujuan
  const isKorean = language === 'ko';
  languageButton.textContent = isKorean ? 'ID' : 'KO';
  languageButton.lang = isKorean ? 'id' : 'ko';
  languageButton.setAttribute('aria-label', isKorean ? 'Ganti ke bahasa Indonesia' : '한국어로 변경');

  renderForm();
  renderProjects();
}

// Event: tombol diklik -> state berubah dan disimpan -> layar diperbarui
languageButton.addEventListener('click', () => {
  language = language === 'ko' ? 'id' : 'ko';
  localStorage.setItem('language', language);
  renderLanguage();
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
    errors.name = 'Nama wajib diisi.';
  }
  if (email === '') {
    errors.email = 'Email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Masukkan email yang benar, contohnya nama@example.com.';
  }
  if (message === '') {
    errors.message = 'Pesan wajib diisi.';
  }
  return errors;
}

// Render: error tampil di bawah kolomnya masing-masing
function renderForm() {
  formFields.forEach((field) => {
    const error = translate(formErrors[field.id] || '');
    document.querySelector(`#${field.id}-error`).textContent = error;
    field.classList.toggle('has-error', error !== '');
    field.setAttribute('aria-invalid', String(error !== ''));
  });
  formSuccess.textContent = isFormValid
    ? translate('Berhasil! Semua kolom sudah benar. Form ini hanya latihan, jadi tidak ada email yang dikirim.')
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


// ===== JS-5: GitHub API =====

const GITHUB_ID = 'autonote888';
const USE_SAMPLE_DATA = false; // true: data latihan, false: repository asli
const REPOS_URL = USE_SAMPLE_DATA
  ? 'data/sample-repos.json'
  : `https://api.github.com/users/${GITHUB_ID}/repos?sort=updated&per_page=100`;

const projectStatus = document.querySelector('#project-status');
const projectGrid = document.querySelector('#project-grid');

// State: salah satu dari 'loading', 'success', 'error', 'empty', dan daftar repository
let projectState = 'loading';
let projects = [];

// Membuat satu kartu. Pakai textContent supaya teks dari luar tidak dibaca sebagai HTML
function createProjectCard(repo) {
  const card = document.createElement('article');
  card.className = 'card';

  const title = document.createElement('h3');
  const link = document.createElement('a');
  link.href = repo.html_url;
  link.textContent = repo.name;
  title.append(link);

  const description = document.createElement('p');
  description.textContent = repo.description || translate('Belum ada deskripsi.');

  const details = document.createElement('p');
  details.className = 'card-details';
  details.textContent = `${repo.language || translate('Lainnya')} · ★ ${repo.stargazers_count}`;

  card.append(title, description, details);
  return card;
}

// Render: setiap state punya tampilannya sendiri
function renderProjects() {
  projectStatus.replaceChildren();
  projectGrid.replaceChildren();

  if (projectState === 'loading') {
    projectStatus.textContent = translate('Memuat proyek...');
  } else if (projectState === 'error') {
    const message = document.createElement('p');
    message.textContent = translate('Proyek tidak bisa dimuat.');

    const retryButton = document.createElement('button');
    retryButton.type = 'button';
    retryButton.className = 'button';
    retryButton.textContent = translate('Coba lagi');
    retryButton.addEventListener('click', loadProjects);

    projectStatus.append(message, retryButton);
  } else if (projectState === 'empty') {
    projectStatus.textContent = translate('Tidak ada proyek untuk ditampilkan.');
  } else {
    projectGrid.append(...projects.map(createProjectCard));
  }
}

// Event: halaman dibuka atau tombol "Try again" diklik -> state berubah -> layar diperbarui
async function loadProjects() {
  projectState = 'loading';
  renderProjects();

  try {
    const response = await fetch(REPOS_URL);
    if (!response.ok) { // fetch tidak otomatis gagal pada status 404 atau 403
      throw new Error(`HTTP ${response.status}`);
    }
    const repos = await response.json();
    projects = repos.filter((repo) => !repo.fork); // hasil fork tidak ditampilkan
    projectState = projects.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error('Cannot load projects:', error);
    projectState = 'error';
  }
  renderProjects();
}

renderLanguage(); // pasang bahasa yang tersimpan saat halaman dibuka
loadProjects();
