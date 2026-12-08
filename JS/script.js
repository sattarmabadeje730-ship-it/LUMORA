const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const courseCards = document.querySelectorAll(".course-card");
const emptyState = document.querySelector("#empty-state");

function filterCourses(category) {
  let visibleCount = 0;
  courseCards.forEach((card) => {
    const matches = category === "All" || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  if (emptyState) emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    filterCourses(category);
  });
});

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.filterLink;
    const matchingButton = Array.from(filterButtons).find((button) => button.dataset.filter === category);
    if (!matchingButton) return;
    matchingButton.click();
  });
});

const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const countElements = document.querySelectorAll("[data-count]");
if ("IntersectionObserver" in window && !reduceMotion) {
  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const target = Number(element.dataset.count);
      const duration = 900;
      const started = performance.now();
      const updateCount = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(updateCount);
      };
      requestAnimationFrame(updateCount);
      observer.unobserve(element);
    });
  }, { threshold: 0.7 });
  countElements.forEach((element) => countObserver.observe(element));
}

const testimonialCards = Array.from(document.querySelectorAll(".testimonial-card"));
let currentTestimonial = 0;

function showTestimonial(index) {
  if (!testimonialCards.length) return;
  currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;
  testimonialCards.forEach((card, cardIndex) => {
    const selected = cardIndex === currentTestimonial;
    card.classList.toggle("is-current", selected);
    card.setAttribute("aria-hidden", String(!selected));
  });
}

document.querySelector(".testimonial-prev")?.addEventListener("click", () => {
  showTestimonial(currentTestimonial - 1);
});
document.querySelector(".testimonial-next")?.addEventListener("click", () => {
  showTestimonial(currentTestimonial + 1);
});
showTestimonial(0);

const newsletterForm = document.querySelector("#newsletter-form");
const newsletterEmail = document.querySelector("#newsletter-email");
const newsletterMessage = document.querySelector("#newsletter-message");

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterEmail || !newsletterMessage) return;
  newsletterMessage.classList.remove("is-error");

  if (!newsletterEmail.value.trim() || !newsletterEmail.validity.valid) {
    newsletterMessage.textContent = "Please enter a valid email address.";
    newsletterMessage.classList.add("is-error");
    newsletterEmail.setAttribute("aria-invalid", "true");
    newsletterEmail.focus();
    return;
  }

  newsletterEmail.removeAttribute("aria-invalid");
  newsletterMessage.textContent = "Thanks! You're on the list (demo).";
  newsletterForm.reset();
});

newsletterEmail?.addEventListener("input", () => {
  newsletterEmail.removeAttribute("aria-invalid");
  if (newsletterMessage) {
    newsletterMessage.textContent = "";
    newsletterMessage.classList.remove("is-error");
  }
});

const floatingBackToTop = document.querySelector(".back-to-top-floating");
window.addEventListener("scroll", () => {
  floatingBackToTop?.classList.toggle("is-visible", window.scrollY > 520);
}, { passive: true });

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
