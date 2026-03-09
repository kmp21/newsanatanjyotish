//let currentLang = localStorage.getItem("lang") || "en";

function loadLanguage(lang) {
  fetch(`lang/${lang}.json`)
    .then(res => res.json())
    .then(data => {
      document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (data[key]) el.innerText = data[key];
      });

      localStorage.setItem("lang", lang);

      const toggleBtn = document.getElementById("langToggle");
      if (toggleBtn) {
        toggleBtn.innerText = lang === "en" ? "हिंदी" : "English";
      }
    });
}

document.addEventListener("DOMContentLoaded", () => {
  loadLanguage(currentLang);
});

document.addEventListener("click", e => {
  if (e.target.id === "langToggle") {
    currentLang = currentLang === "en" ? "hi" : "en";
    loadLanguage(currentLang);
  }
});
