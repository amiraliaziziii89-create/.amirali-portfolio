const toggle = document.getElementById("langToggle");
let currentLang = "en";

function setLanguage(lang) {
  currentLang = lang;
  const isFa = lang === "fa";
  document.documentElement.lang = lang;
  document.documentElement.dir = isFa ? "rtl" : "ltr";
  document.body.classList.toggle("fa", isFa);
  document.querySelectorAll("[data-en][data-fa]").forEach(el => {
    el.textContent = isFa ? el.dataset.fa : el.dataset.en;
  });
  document.querySelectorAll("[data-en-html][data-fa-html]").forEach(el => {
    el.innerHTML = isFa ? el.dataset.faHtml : el.dataset.enHtml;
  });
  toggle.textContent = isFa ? "EN / FA" : "FA / EN";
  document.title = isFa ? "امیرعلی عزیزی — توسعه‌دهنده خلاق" : "Amirali Azizi — Creative Developer";
}
toggle.addEventListener("click", () => setLanguage(currentLang === "en" ? "fa" : "en"));

const revealTargets = document.querySelectorAll(".section-kicker, .intro-grid, .work-heading, .project, .cap-grid, .contact-content");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
