// Adds .is-visible to [data-reveal] elements when they enter the viewport.
// Content stays visible without JS and with prefers-reduced-motion.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
  items.forEach((el) => io.observe(el));
}

// FutureLink on touch: a tap shows the «Розділ у розробці» note for 2 s (hover does it on desktop).
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  let t: number | undefined;
  const show = () => {
    el.classList.add("is-tapped");
    window.clearTimeout(t);
    t = window.setTimeout(() => el.classList.remove("is-tapped"), 2000);
  };
  el.addEventListener("click", show);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(); } });
});
