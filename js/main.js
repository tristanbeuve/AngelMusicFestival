/* ==========================================================
   ANGEL MUSIC – Scripts de la page d'accueil
   ========================================================== */

// Date de début du festival (à adapter)
const FESTIVAL_DATE = new Date("2027-07-24T15:00:00+02:00"); // premier concert : samedi 24 juillet, 15h

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMobileMenu();
  initCountdown();
  initReveal();
  initCounters();
  initNewsletter();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

/* ---------- En-tête : ombre au défilement ---------- */
function initHeader() {
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Menu mobile ---------- */
function initMobileMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };

  burger.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* ---------- Compte à rebours ---------- */
function initCountdown() {
  const units = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]'),
  };
  if (!units.days) return; // pas de compte à rebours sur cette page

  const pad = (n, size = 2) => String(n).padStart(size, "0");

  const update = () => {
    const diff = Math.max(0, FESTIVAL_DATE - Date.now());
    const s = Math.floor(diff / 1000);
    units.days.textContent = pad(Math.floor(s / 86400), 3);
    units.hours.textContent = pad(Math.floor((s % 86400) / 3600));
    units.minutes.textContent = pad(Math.floor((s % 3600) / 60));
    units.seconds.textContent = pad(s % 60);
    if (diff === 0) clearInterval(timer);
  };

  update();
  const timer = setInterval(update, 1000);
}

/* ---------- Apparition des éléments au défilement ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    observer.observe(el);
  });
}

/* ---------- Compteurs animés (chiffres clés) ---------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const animate = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => observer.observe(el));
}

/* ---------- Newsletter (validation côté client) ---------- */
function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  const input = document.getElementById("email");
  const message = document.getElementById("newsletter-message");
  if (!form) return; // pas de newsletter sur cette page

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    message.className = "newsletter__message";

    if (!input.validity.valid) {
      message.textContent = "Merci de saisir une adresse e-mail valide.";
      message.classList.add("is-error");
      input.focus();
      return;
    }

    // TODO : brancher sur un service d'envoi (API, back-end…)
    message.textContent = "Merci ! Vous êtes bien inscrit·e à la newsletter.";
    message.classList.add("is-success");
    form.reset();
  });
}
