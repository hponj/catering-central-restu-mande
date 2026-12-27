'use strict';

const WHATSAPP = {
  admins: {
    catering: { role: 'Admin catering', number: '62811229004' },
    kotak: { role: 'Admin nasi kotak', number: '6281918663800' }
  },
  services: {
    umum: { label: 'Konsultasi umum', admin: 'catering' },
    'nasi-kotak': { label: 'Nasi Kotak / Nasi Box Padang', admin: 'kotak' },
    prasmanan: { label: 'Prasmanan', admin: 'catering' },
    'snack-box': { label: 'Snack Box', admin: 'catering' },
    'coffee-break': { label: 'Coffee Break', admin: 'catering' },
    hotel: { label: 'Kebutuhan berkala hotel', admin: 'catering' }
  }
};

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigasi');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
  nav.classList.toggle('is-open', open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
}

menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
function closeOutsideMenu(event) {
  if (nav.classList.contains('is-open') &&
      !nav.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenu(false);
  }
}
document.addEventListener('click', closeOutsideMenu);
document.addEventListener('focusin', closeOutsideMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus({ preventScroll: true });
  }
});
window.matchMedia('(max-width: 54rem)').addEventListener('change', () => setMenu(false));

const dialog = document.querySelector('#pesan');
const form = document.querySelector('#konsultasi');
const service = document.querySelector('#pilihan');
const eventFields = document.querySelector('#detail-acara');
const hotelFields = document.querySelector('#detail-hotel');
const dateField = document.querySelector('#tanggal');
const adminRole = document.querySelector('#admin');
const adminNumber = document.querySelector('#nomor');
const closeButton = document.querySelector('#tutup');
const submitButton = form.querySelector('[type="submit"]');
const jakartaDate = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit'
});
let trigger;

for (const [key, choice] of Object.entries(WHATSAPP.services)) {
  service.add(new Option(choice.label, key));
}

function todayInJakarta() {
  const parts = jakartaDate.formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

function syncService() {
  const key = service.value;
  const choice = WHATSAPP.services[key];
  const admin = choice && WHATSAPP.admins[choice.admin];
  const hotel = key === 'hotel';

  // Fieldset nonaktif tetap menyimpan isian, tetapi tidak ikut validasi atau FormData.
  eventFields.hidden = eventFields.disabled = hotel;
  hotelFields.hidden = hotelFields.disabled = !hotel;
  dateField.min = todayInJakarta();

  if (!admin || typeof admin.number !== 'string' || !/^628[1-9]\d{7,10}$/.test(admin.number)) {
    adminRole.textContent = 'Tujuan WhatsApp belum tersedia.';
    adminNumber.textContent = '';
    return null;
  }

  const local = `0${admin.number.slice(2)}`;
  adminRole.textContent = admin.role;
  adminNumber.textContent = local.replace(/^(\d{4})(\d{3,4})(\d{3,5})$/, '$1 $2 $3');
  return { label: choice.label, number: admin.number };
}

function clearError() {
  const field = form.querySelector('[aria-invalid="true"]');
  if (!field) return;
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
  form.querySelector('.field-error').remove();
}

function showError(field, message) {
  const error = document.createElement('p');
  error.id = 'kesalahan';
  error.className = 'field-error';
  error.setAttribute('role', 'alert');
  field.after(error);
  error.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', error.id);
  field.focus();
}

function validationError(field) {
  const value = field.value.trim();
  if (field.required && !value) return 'Silakan isi nama Anda.';
  if (field.maxLength > 0 && field.value.length > field.maxLength) {
    return `Gunakan paling banyak ${field.maxLength} karakter.`;
  }
  if (field.type === 'number' && (!field.validity.valid || (value && !/^\d{1,6}$/.test(value)))) {
    return 'Isi jumlah porsi dengan bilangan bulat dari 1 hingga 999.999.';
  }
  if (field.type === 'date' && !field.validity.valid) {
    return 'Pilih tanggal yang lengkap, hari ini atau sesudahnya menurut waktu Jakarta (WIB).';
  }
  if (field.type === 'time' && !field.validity.valid) return 'Lengkapi jam dan menit (WIB).';
}

function makeDraft(label) {
  const data = new FormData(form);
  const lines = [
    'Halo Admin Restu Mande, saya ingin meminta penawaran melalui Catering Central Restu Mande.',
    '',
    `Nama: ${data.get('nama').trim()}`,
    `Layanan: ${label}`
  ];
  function add(key, title) {
    const value = data.get(key)?.trim();
    if (value) lines.push(`${title}: ${value}`);
  }

  add('acara', 'Jenis acara');
  add('tanggal', 'Perkiraan tanggal');
  add('jam', 'Perkiraan jam (WIB)');
  add('lokasi', 'Lokasi acara');
  add('porsi', 'Jumlah porsi');
  add('hotel', 'Nama hotel');
  add('periode', 'Periode atau frekuensi');
  add('volume', 'Porsi per pengiriman');
  add('catatan', 'Catatan');
  return lines.join('\n');
}

form.addEventListener('input', event => {
  if (event.target.hasAttribute('aria-invalid')) clearError();
});
service.addEventListener('change', () => {
  clearError();
  syncService();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!dialog.open) return;
  clearError();
  // Periksa ulang pilihan dan tanggal WIB, termasuk jika formulir terbuka semalaman.
  const route = syncService();
  if (!route) return showError(service, 'Silakan pilih layanan dengan tujuan WhatsApp yang tersedia.');
  for (const field of form.querySelectorAll('input, textarea')) {
    if (!field.willValidate) continue;
    const error = validationError(field);
    if (error) return showError(field, error);
  }
  const draft = makeDraft(route.label);
  window.location.assign(`https://wa.me/${route.number}?text=${encodeURIComponent(draft)}`);
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  trigger?.focus({ preventScroll: true });
  trigger = undefined;
});
dialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  if (event.shiftKey && event.target === closeButton) {
    event.preventDefault();
    submitButton.focus();
  } else if (!event.shiftKey && event.target === submitButton) {
    event.preventDefault();
    closeButton.focus();
  }
});

if (typeof dialog.showModal === 'function') {
  submitButton.disabled = false;
  for (const button of document.querySelectorAll('[data-wa]')) {
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.addEventListener('click', () => {
      trigger = button;
      clearError();
      service.value = button.dataset.wa;
      syncService();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    button.disabled = false;
  }
}
