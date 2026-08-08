document.addEventListener("DOMContentLoaded", () => {
  /* ===================================================================
      MODE SOMBRE / CLAIR + localStorage
     =================================================================== */
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const root = document.documentElement;

  // On récupère le thème déjà choisi par l'utilisateur, sinon thème sombre par défaut
  const savedTheme = localStorage.getItem("cv-theme") || "dark";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const current =
      root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("cv-theme", next); // sauvegarde du choix
  });

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      themeIcon.className = "fa-solid fa-sun";
    } else {
      root.removeAttribute("data-theme");
      themeIcon.className = "fa-solid fa-moon";
    }
  }

  /* ===================================================================
      MENU HAMBURGER (mobile) — ouvre/ferme la sidebar + scroll fluide
     =================================================================== */
  const navToggle = document.getElementById("navToggle");
  const sidebar = document.getElementById("sidebar");

  navToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    navToggle.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Ferme la sidebar dès qu'un lien du menu est cliqué (mobile)
  // Le défilement fluide vers la section est géré en CSS (scroll-behavior: smooth)
  document.querySelectorAll(".sidebar__nav a").forEach((link) => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ===================================================================
     ANIMATION DES BARRES DE COMPÉTENCES / LANGUES (IntersectionObserver)
     =================================================================== */
  const skillItems = document.querySelectorAll(".skill");

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const percent = item.getAttribute("data-percent");
          const fill = item.querySelector(".skill__fill");
          fill.style.width = percent + "%"; // déclenche la transition CSS définie sur .skill__fill
          observer.unobserve(item); // on n'anime qu'une seule fois
        }
      });
    },
    { threshold: 0.3 },
  );

  skillItems.forEach((item) => skillObserver.observe(item));

  /* ===================================================================
     ANIMATION GÉNÉRALE D'APPARITION DES BLOCS AU SCROLL
     =================================================================== */
  const revealTargets = document.querySelectorAll(
    ".section .container, .timeline__item, .project-card, .exp-card",
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealTargets.forEach((target) => revealObserver.observe(target));

  /* ===================================================================
     FORMULAIRE DE CONTACT — VALIDATION CÔTÉ CLIENT
     =================================================================== */
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  // Expression régulière simple pour vérifier le format d'un e-mail
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // empêche l'envoi réel (pas de back-end ici)
    formSuccess.textContent = "";

    let isValid = true;

    // Champ Nom : ne doit pas être vide
    if (nameInput.value.trim() === "") {
      showError(nameInput, nameError, "Veuillez indiquer votre nom.");
      isValid = false;
    } else {
      clearError(nameInput, nameError);
    }

    // Champ E-mail : ne doit pas être vide ET doit respecter le format
    if (emailInput.value.trim() === "") {
      showError(emailInput, emailError, "Veuillez indiquer votre e-mail.");
      isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, emailError, "Format d'e-mail invalide.");
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    // Champ Message : ne doit pas être vide
    if (messageInput.value.trim() === "") {
      showError(messageInput, messageError, "Veuillez écrire un message.");
      isValid = false;
    } else {
      clearError(messageInput, messageError);
    }

    if (isValid) {
      formSuccess.textContent =
        "Merci ! Votre message a bien été pris en compte.";
      form.reset();
    }
  });

  function showError(input, errorEl, message) {
    input.classList.add("invalid");
    errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    input.classList.remove("invalid");
    errorEl.textContent = "";
  }

  /* ===================================================================
     BOUTON "RETOUR EN HAUT"
     =================================================================== */
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
