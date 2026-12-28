import { $ } from "./utils.js";

/* Scroll reveal and stat counters (styles live in css/animations.css) */
export function initAnimations() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  const cio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        const end = +e.target.dataset.count;
        let n = 0;
        const t = setInterval(
          () => {
            n++;
            e.target.textContent = n;
            if (n >= end) clearInterval(t);
          },
          end > 4 ? 110 : 200,
        );
      }),
    { threshold: 0.6 },
  );
  document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
}
