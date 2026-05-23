const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a, .footer-nav a");

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeNav() {
  navToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeNav();
  });
});

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

function initStaggeredReveals() {
  const staggerContainers = document.querySelectorAll(
    ".card-grid, .gallery-grid, .photo-grid, .photo-mosaic, .news-grid, .workshop-grid, .stats"
  );

  staggerContainers.forEach((container) => {
    container.querySelectorAll(".reveal").forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${index * 0.1}s`);
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

initStaggeredReveals();

function initLightbox() {
  const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (!triggers.length) return;

  const slides = triggers.map((trigger) => {
    const img = trigger.querySelector("img") || trigger;
    return {
      src: img.dataset.full || img.src,
      alt: img.alt || "",
      caption: trigger.dataset.caption || img.dataset.caption || img.alt || "",
    };
  });

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Sluiten">×</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Vorige foto">‹</button>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Volgende foto">›</button>
    <div class="lightbox-stage">
      <img src="" alt="">
    </div>
    <p class="lightbox-caption"></p>
    <p class="lightbox-counter" aria-live="polite"></p>
  `;
  document.body.appendChild(lightbox);

  const image = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  const counter = lightbox.querySelector(".lightbox-counter");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const prevButton = lightbox.querySelector(".lightbox-prev");
  const nextButton = lightbox.querySelector(".lightbox-next");
  let lastFocus = null;
  let currentIndex = 0;
  let touchStartX = 0;

  function updateNavState() {
    const hasMultiple = slides.length > 1;
    prevButton.hidden = !hasMultiple;
    nextButton.hidden = !hasMultiple;
    counter.hidden = !hasMultiple;
  }

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];
    image.src = slide.src;
    image.alt = slide.alt;
    caption.textContent = slide.caption;
    caption.hidden = !slide.caption;
    counter.textContent = `${currentIndex + 1} / ${slides.length}`;
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    showSlide(index);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    updateNavState();
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    image.src = "";
    if (lastFocus) lastFocus.focus();
  }

  function showPrevious() {
    showSlide(currentIndex - 1);
  }

  function showNext() {
    showSlide(currentIndex + 1);
  }

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => openLightbox(index));
  });

  closeButton.addEventListener("click", closeLightbox);
  prevButton.addEventListener("click", (event) => {
    event.stopPropagation();
    showPrevious();
  });
  nextButton.addEventListener("click", (event) => {
    event.stopPropagation();
    showNext();
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPrevious();
    if (event.key === "ArrowRight") showNext();
  });

  lightbox.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].screenX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0].screenX;
      const delta = touchEndX - touchStartX;
      if (Math.abs(delta) < 50) return;
      if (delta > 0) showPrevious();
      else showNext();
    },
    { passive: true }
  );
}

function initFloatingWhatsApp() {
  if (document.querySelector(".floating-whatsapp")) return;

  const link = document.createElement("a");
  link.className = "floating-whatsapp";
  link.href = "https://wa.me/31658983150";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "WhatsApp ons");
  link.innerHTML = `<img src="https://hetambachtshuisje.nl/wp-content/uploads/2025/04/Whatsapp-ico.png" alt="" width="28" height="28">`;
  document.body.appendChild(link);
}

initLightbox();
initFloatingWhatsApp();
