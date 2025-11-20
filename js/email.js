// EmailJS sozlamalari
const SERVICE_ID = "service_wljqoyj";
const TEMPLATE_ID = "template_gign2no";
const PUBLIC_KEY = "6uypU01pQBsG8-4ju";

// EmailJS init
(function () {
  emailjs.init(PUBLIC_KEY);
})();

// DOM elementlar
const form = document.querySelector(".contact__form");
const btn = document.querySelector(".form__btn");
const statusEl = document.querySelector(".status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  btn.disabled = true;
  btn.textContent = "Yuborilmoqda...";
  statusEl.textContent = "";

  // Form ma’lumotlari
  const templateParams = {
    familya: form.familya.value,
    ism: form.ism.value,
    ota: form.ota.value,
    kompaniya: form.kompaniya.value,
    email: form.email.value,
    telefon: form.telefon.value,
    xabar: form.xabar.value,
  };

  // Yuborish
  emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
    .then(() => {
      btn.textContent = "✅ Yuborildi!";
      statusEl.textContent = "Xabar muvaffaqiyatli yuborildi!";
      setTimeout(() => {
        btn.textContent = "Submit";
        btn.disabled = false;
        form.reset();
        statusEl.textContent = "";
        
      }, 2000);
    })
    .catch(() => {
      btn.textContent = "❌ Xato!";
      btn.style.background = "#dc3545";
      statusEl.style.color = "red";
      statusEl.textContent = "Xabar yuborilmadi, qayta urinib ko‘ring!";
      setTimeout(() => {
        btn.textContent = "Submit";
        btn.classList.add('form__btn')
      }, 2000);
    });
});
