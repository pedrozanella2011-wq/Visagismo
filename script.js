const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-nav");
const links = menu.querySelectorAll("a");

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 32);
}

function closeMenu() {
  menu.classList.remove("open");
  header.classList.remove("menu-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
}

toggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  header.classList.toggle("menu-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

links.forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 980) closeMenu();
});
setHeaderState();

document.querySelector("#year").textContent = new Date().getFullYear();

