const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLabel = document.querySelector(".nav-toggle-label");

function setMenuOpen(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navLabel.textContent = isOpen ? "Close menu" : "Open menu";
}

navToggle.addEventListener("click", () => {
  setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.querySelector(".brand").addEventListener("click", () => {
  if (navToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    navToggle.focus();
  }
});

document.querySelectorAll(".sunflower").forEach((flower) => {
  const spin = flower.querySelector(".sunflower-spin");

  flower.addEventListener("click", () => {
    spin.classList.remove("is-spinning");
    void spin.offsetWidth;
    spin.classList.add("is-spinning");
  });

  spin.addEventListener("animationend", () => {
    spin.classList.remove("is-spinning");
  });
});
