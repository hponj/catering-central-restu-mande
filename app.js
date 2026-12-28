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

// Markup tetap untuk semua halaman. Isian pengunjung hanya dibaca saat menyusun draf.
document.body.insertAdjacentHTML('beforeend', `
  <svg class="symbols" aria-hidden="true" focusable="false">
    <symbol id="i-wa" viewBox="0 0 24 24">
      <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.198.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.049-.372-.025-.52-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.478 0 1.461 1.064 2.874 1.213 3.072.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.123-.272-.198-.57-.346M12.052 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.451 4.437-9.885 9.89-9.885 2.64.001 5.122 1.031 6.99 2.9a9.826 9.826 0 0 1 2.893 6.994c-.002 5.45-4.437 9.885-9.889 9.885M20.465 3.49A11.815 11.815 0 0 0 12.053 0C5.495 0 .158 5.337.155 11.893c0 2.096.547 4.142 1.588 5.945L.057 24l6.304-1.654a11.89 11.89 0 0 0 5.687 1.448h.005c6.557 0 11.895-5.337 11.898-11.894a11.82 11.82 0 0 0-3.486-8.41Z"/>
    </symbol>
  </svg>
  <dialog id="pesan" aria-labelledby="judul-pesan" aria-describedby="topik-pesan catatan-pesan">
    <form id="konsultasi" method="dialog" autocomplete="off" novalidate>
      <div class="dialog-heading">
        <div>
          <p class="eyebrow">Catering Central Restu Mande</p>
          <h2 id="judul-pesan">Konsultasi catering</h2>
        </div>
        <button class="close" type="button" id="tutup" aria-label="Tutup formulir">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18"/>
          </svg>
        </button>
      </div>
      <p id="topik-pesan" hidden></p>
      <div class="form-grid primary-fields">
        <div class="field">
          <label for="nama">Nama <span>(wajib)</span></label>
          <input id="nama" name="nama" type="text" maxlength="80" required autofocus>
        </div>
        <div class="field">
          <label for="pilihan">Layanan <span>(wajib)</span></label>
          <select id="pilihan" name="layanan" required></select>
        </div>
      </div>
      <p class="recipient" role="status" aria-live="polite" aria-atomic="true">
        <svg aria-hidden="true"><use href="#i-wa"/></svg>
        <span id="admin"></span>
        <strong id="nomor"></strong>
      </p>
      <fieldset id="detail-acara">
        <legend>Detail acara <span>(opsional)</span></legend>
        <div class="form-grid">
          <div class="field">
            <label for="acara">Jenis acara</label>
            <input id="acara" name="acara" type="text" maxlength="80">
          </div>
          <div class="field">
            <label for="porsi">Jumlah porsi</label>
            <input id="porsi" name="porsi" type="number" inputmode="numeric" min="1" max="999999" step="1">
          </div>
          <div class="field">
            <label for="tanggal">Perkiraan tanggal</label>
            <input id="tanggal" name="tanggal" type="date" max="9999-12-31">
          </div>
          <div class="field">
            <label for="jam">Perkiraan jam (WIB)</label>
            <input id="jam" name="jam" type="time">
          </div>
          <div class="field full-row">
            <label for="lokasi">Lokasi acara</label>
            <input id="lokasi" name="lokasi" type="text" maxlength="160">
          </div>
        </div>
      </fieldset>
      <fieldset id="detail-hotel" hidden disabled>
        <legend>Detail hotel <span>(opsional)</span></legend>
        <div class="form-grid">
          <div class="field full-row">
            <label for="nama-hotel">Nama hotel</label>
            <input id="nama-hotel" name="hotel" type="text" maxlength="100">
          </div>
          <div class="field">
            <label for="periode">Periode atau frekuensi</label>
            <input id="periode" name="periode" type="text" maxlength="100">
          </div>
          <div class="field">
            <label for="volume">Porsi per pengiriman</label>
            <input id="volume" name="volume" type="number" inputmode="numeric" min="1" max="999999" step="1">
          </div>
        </div>
      </fieldset>
      <div class="field">
        <label for="catatan">Catatan <span>(opsional)</span></label>
        <textarea id="catatan" name="catatan" rows="2" maxlength="600"></textarea>
      </div>
      <div class="dialog-actions">
        <p id="catatan-pesan">Periksa draf di WhatsApp. Anda sendiri yang menekan <strong>Kirim</strong> saat siap.</p>
        <button class="button" type="submit" disabled>
          <svg aria-hidden="true"><use href="#i-wa"/></svg>Lanjut ke WhatsApp
        </button>
      </div>
    </form>
  </dialog>
`);

const dialog = document.querySelector('#pesan');
const form = document.querySelector('#konsultasi');
const service = document.querySelector('#pilihan');
const topic = document.querySelector('#topik-pesan');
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
let inquiry;

for (const [key, choice] of Object.entries(WHATSAPP.services)) {
  service.add(new Option(choice.label, key));
}

function todayInJakarta() {
  const parts = jakartaDate.formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

function setInquiry(label) {
  inquiry = label ? { service: service.value, label } : null;
  topic.textContent = inquiry ? `Topik: ${inquiry.label}` : '';
  topic.hidden = !inquiry;
}

function syncService() {
  const key = service.value;
  if (inquiry && inquiry.service !== key) setInquiry();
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
  const dessert = inquiry?.service === 'umum';
  const lines = [
    dessert
      ? 'Halo Admin Restu Mande, saya ingin bertanya melalui Catering Central Restu Mande.'
      : 'Halo Admin Restu Mande, saya ingin meminta penawaran melalui Catering Central Restu Mande.',
    '',
    `Nama: ${data.get('nama').trim()}`,
    `Layanan: ${label}`
  ];
  if (inquiry) {
    lines.push(dessert ? `${inquiry.label} apa saja yang tersedia?` : `Pilihan: ${inquiry.label}`);
  }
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
  setInquiry();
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
      setInquiry(button.dataset.paket);
      syncService();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    button.disabled = false;
  }
}
