// Scroll-triggered fade-in animations
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    ".concept-text__inner, .artwork-single, .artwork-pair__item, .artwork-trio__item, .artwork-grid__item, .artist__portrait, .artist__info, .timeline__item, .exhibitions__block, .epigraph blockquote"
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
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
});
