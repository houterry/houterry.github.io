/* ===========================================================
   Terry Hou's Portfolio — interactions
   - mobile nav toggle
   - back-to-top button
   - image carousel(s)
   =========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---- Mobile nav toggle ---- */
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("is-open"));
  }

  /* ---- Back to top ---- */
  const toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.classList.toggle("is-visible", window.scrollY > 400);
    });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---- Carousel(s) ---- */
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector(".carousel__track");
    const slides = track ? track.children.length : 0;
    let index = 0;

    const update = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
    };
    const go = (dir) => {
      index = (index + dir + slides) % slides;
      update();
    };

    const prev = carousel.querySelector(".carousel__btn--prev");
    const next = carousel.querySelector(".carousel__btn--next");
    if (prev) prev.addEventListener("click", () => go(-1));
    if (next) next.addEventListener("click", () => go(1));
  });
});
