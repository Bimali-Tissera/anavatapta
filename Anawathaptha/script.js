// Scroll-triggered fade-in animations
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    ".concept-text__inner, .artwork-single, .artwork-pair__item, .artwork-trio__item, .artwork-grid__item, .artist__portrait, .artist__info, .timeline__item, .exhibitions__block, .epigraph blockquote, .transition-section__inner, .footer__contact, .footer__curator"
  );

  targets.forEach((el) => el.classList.add("fade-in"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
  );

  targets.forEach((el) => observer.observe(el));

  // ============ LIGHTBOX ============

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector(".lightbox__img");
  const lightboxCaption = lightbox.querySelector(".lightbox__caption");
  const btnClose = lightbox.querySelector(".lightbox__close");
  const btnPrev = lightbox.querySelector(".lightbox__prev");
  const btnNext = lightbox.querySelector(".lightbox__next");

  // Collect all artwork images (exclude artist portrait and hero)
  const artworkImages = Array.from(
    document.querySelectorAll(
      ".artwork-single img, .artwork-pair__item img, .artwork-trio__item img, .artwork-grid__item img"
    )
  );

  let currentIndex = -1;

  // Get caption text from the sibling caption element
  function getCaption(img) {
    const container = img.closest(
      ".artwork-single, .artwork-pair__item, .artwork-trio__item, .artwork-grid__item"
    );
    if (!container) return "";
    const cap =
      container.querySelector(".artwork-caption") ||
      container.querySelector(".artwork-caption-sm");
    return cap ? cap.textContent : "";
  }

  function openLightbox(index) {
    currentIndex = index;
    const img = artworkImages[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = getCaption(img);
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  function navigate(direction) {
    currentIndex =
      (currentIndex + direction + artworkImages.length) % artworkImages.length;
    const img = artworkImages[currentIndex];
    // Brief fade for image swap
    lightboxImg.style.opacity = "0";
    setTimeout(() => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = getCaption(img);
      lightboxImg.style.opacity = "1";
    }, 200);
  }

  // Make artwork images clickable
  artworkImages.forEach((img, i) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => openLightbox(i));
  });

  btnClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });
  btnPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    navigate(-1);
  });
  btnNext.addEventListener("click", (e) => {
    e.stopPropagation();
    navigate(1);
  });

  // Close on backdrop click
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigate(-1);
    if (e.key === "ArrowRight") navigate(1);
  });
});
