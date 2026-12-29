(() => {
  "use strict";

  const admin = { name: "Admin Produk Kemasan", url: "https://wa.me/62895401010740?text=" };
  const products = new Map([
    ["bumbu-rendang", "Bumbu Rendang Restu Mande 150 g"],
    ["keripik-kulit", "Keripik Kulit Restu Mande"]
  ]);
  const form = document.getElementById("tanya-produk");
  if (!form) return;

  const key = form.dataset.produk;
  const product = products.get(key);
  if (!product) return;

  const fieldset = form.querySelector("fieldset");
  const fields = fieldset.querySelectorAll("input, textarea");

  function validate(field, value) {
    let message = "";
    if (field.id === "jumlah" && value && !/^[1-9][0-9]{0,5}$/.test(value)) {
      message = "Masukkan bilangan bulat dari 1 sampai 999999, atau kosongkan kolom ini.";
    } else if (value.length > field.maxLength) {
      message = `Gunakan paling banyak ${field.maxLength} karakter.`;
    }

    let error = field.parentElement.querySelector(".field-error");
    if (message) {
      if (!error) {
        error = document.createElement("p");
        error.id = `${field.id}-error`;
        error.className = "field-error";
        error.setAttribute("role", "alert");
        field.after(error);
      }
      error.textContent = message;
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
    } else if (error) {
      error.remove();
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    return !message;
  }

  fields.forEach(field => {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) validate(field, field.value.trim());
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = {};
    let firstInvalid;
    for (const field of fields) {
      const value = field.value.trim();
      if (!validate(field, value) && !firstInvalid) firstInvalid = field;
      values[field.id] = value;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const { nama, kota, jumlah, catatan } = values;
    const draft = [
      `Halo ${admin.name}!${nama ? ` Saya ${nama}.` : ""}`,
      `Saya tertarik dengan ${product} di situs Catering Central.`,
      "Berapa harga dan berat per kemasan?",
      jumlah ? `Apakah tersedia ${jumlah} kemasan?` : "Berapa jumlah kemasan yang tersedia?",
      key === "keripik-kulit" && "Boleh minta foto kemasannya juga?",
      kota ? `Berapa ongkir ke ${kota}?` : "Bagaimana cara mengecek ongkir?",
      catatan && `Catatan: ${catatan}`,
      "Terima kasih."
    ].filter(Boolean).join("\n");

    window.location.assign(admin.url + encodeURIComponent(draft));
  });

  fieldset.disabled = false;
})();
