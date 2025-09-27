document.addEventListener("DOMContentLoaded", () => {
  // set year in footer
  document.getElementById("year").innerText = new Date().getFullYear();

  // restore name from localStorage (if ada)
  const storedName = localStorage.getItem("perak_name");
  const nameInput = document.getElementById("nameInput");
  const welcomeText = document.getElementById("welcome-text");
  if (storedName) {
    welcomeText.innerText = `Hi, ${storedName}!`;
    if (nameInput) nameInput.value = storedName;
  }

  // say hi button
  const sayHiBtn = document.getElementById("sayHiBtn");
  if (sayHiBtn) {
    sayHiBtn.addEventListener("click", () => {
      const v = nameInput.value.trim();
      if (v) {
        welcomeText.innerText = `Hi, ${v}!`;
        localStorage.setItem("perak_name", v);
        flashNotice("Nama tersimpan. Halo, " + v + " 👋");
      } else {
        welcomeText.innerText = `Hi, Guest!`;
        localStorage.removeItem("perak_name");
        flashNotice("Nama dihapus — kamu dikenalkan sebagai Guest.");
      }
    });
  }

  // contact form submit
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearValidation(form);

      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const phone = document.getElementById("cPhone").value.trim();
      const message = document.getElementById("cMessage").value.trim();

      let valid = true;

      if (!name) {
        setInvalid("cName", "Nama wajib diisi.");
        valid = false;
      }

      if (!email) {
        setInvalid("cEmail", "Email wajib diisi.");
        valid = false;
      } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        setInvalid("cEmail", "Format email tidak valid.");
        valid = false;
      }

      if (!phone) {
        setInvalid("cPhone", "No. telepon wajib diisi.");
        valid = false;
      } else if (!/^\d{6,15}$/.test(phone)) {
        setInvalid("cPhone", "Gunakan 6-15 digit angka (tanpa spasi atau simbol).");
        valid = false;
      }

      if (!message) {
        setInvalid("cMessage", "Pesan tidak boleh kosong.");
        valid = false;
      }

      if (!valid) {
        flashNotice("Periksa kembali form — ada yang belum valid.", true);
        return;
      }

      // Tampilkan hasil submit di halaman (sesuai instruksi tugas)
      const out = document.getElementById("formOutput");
      out.innerHTML = `
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title">Submitted Data</h5>
            <p class="mb-1"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p class="mb-1"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p class="mb-1"><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p class="mb-0"><strong>Message:</strong> ${escapeHtml(message)}</p>
          </div>
        </div>
      `;

      // reset form fields (optional)
      form.reset();
    });
  }
});

/* --- Helper functions --- */
function setInvalid(id, message) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("is-invalid");
  const fb = el.parentElement.querySelector(".invalid-feedback");
  if (fb) fb.textContent = message;
}
function clearValidation(form) {
  const inputs = form.querySelectorAll(".form-control");
  inputs.forEach(i => {
    i.classList.remove("is-invalid");
    const fb = i.parentElement.querySelector(".invalid-feedback");
    if (fb) fb.textContent = "";
  });
}
function flashNotice(msg, isError = false) {
  // simple temporary notice under welcome text
  const container = document.querySelector("#hero .container");
  const existing = document.getElementById("tempNotice");
  if (existing) existing.remove();
  const div = document.createElement("div");
  div.id = "tempNotice";
  div.className = `alert ${isError ? "alert-danger" : "alert-success"} mt-3`;
  div.textContent = msg;
  container.querySelector(".row").prepend(div);
  setTimeout(() => { div.remove(); }, 3000);
}
function escapeHtml(text) {
  return text.replace(/[&<>"']/g, function (m) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
  });
}
