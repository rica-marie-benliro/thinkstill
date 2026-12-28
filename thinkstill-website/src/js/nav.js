import { $ } from "./utils.js";

export function initNav() {
  const closeMenu = () => {
    $("navLinks").classList.remove("open");
    $("menuToggle").setAttribute("aria-expanded", "false");
    $("menuToggle").textContent = "Menu ☰";
  };
  $("menuToggle").addEventListener("click", () => {
    const open = $("navLinks").classList.toggle("open");
    $("menuToggle").setAttribute("aria-expanded", String(open));
    $("menuToggle").textContent = open ? "Close ×" : "Menu ☰";
  });
  document.querySelectorAll("#navLinks a").forEach((l) => l.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  addEventListener(
    "scroll",
    () => {
      $("nav").classList.toggle("scrolled", scrollY > 20);
      $("toTop").classList.toggle("show", scrollY > 700);
    },
    { passive: true },
  );
  $("toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("yr").textContent = new Date().getFullYear();
}
