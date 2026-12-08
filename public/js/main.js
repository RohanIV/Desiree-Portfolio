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

const sections = ["about", "experience", "education", "skills", "contact"];

function sectionFromPath(pathname) {
  const name = pathname.replace(/^\/|\/$/g, "");
  return sections.includes(name) ? name : "";
}

function scrollToSection(id) {
  if (!id) {
    window.scrollTo({ top: 0 });
    return;
  }

  document.getElementById(id)?.scrollIntoView();
}

function rememberPath(path) {
  if (location.protocol === "file:") return;
  if (`${location.pathname}${location.hash}` === path) return;
  history.pushState({ section: path }, "", path);
}

function setCurrentRole(id) {
  document.querySelectorAll(".timeline a").forEach((link) => {
    const current = id !== "" && link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-current", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function updateCurrentRole() {
  const roles = document.querySelectorAll(".role[id]");
  const experience = document.querySelector("#experience").getBoundingClientRect();
  const onScreen = experience.bottom > 0 && experience.top < window.innerHeight;

  if (!onScreen) {
    setCurrentRole("");
    return;
  }

  const marker = window.innerHeight * 0.35;
  let currentId = roles[0]?.id || "";

  roles.forEach((role) => {
    if (role.getBoundingClientRect().top <= marker) currentId = role.id;
  });

  setCurrentRole(currentId);
}

let roleFrame = 0;

window.addEventListener("scroll", () => {
  cancelAnimationFrame(roleFrame);
  roleFrame = requestAnimationFrame(updateCurrentRole);
}, { passive: true });

window.addEventListener("load", updateCurrentRole);

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;

  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin) return;

  const roleId = url.hash.startsWith("#role-") ? url.hash.slice(1) : "";
  const sectionId = sectionFromPath(url.pathname);
  const isHome = url.pathname === "/" && !url.hash;

  if (!roleId && !sectionId && !isHome) return;

  event.preventDefault();
  setMenuOpen(false);

  if (roleId) {
    setCurrentRole(roleId);
    setTimelineOpen(false);
    scrollToSection(roleId);
    return;
  }

  rememberPath(sectionId ? `/${sectionId}` : "/");
  scrollToSection(sectionId);
});

window.addEventListener("popstate", () => {
  scrollToSection(sectionFromPath(location.pathname));
});

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function openCurrentLocation() {
  const hashId = location.hash.replace("#", "");

  if (sections.includes(hashId)) {
    if (location.protocol !== "file:") {
      history.replaceState({ section: `/${hashId}` }, "", `/${hashId}`);
    }
    scrollToSection(hashId);
    return;
  }

  if (hashId.startsWith("role-")) {
    if (location.protocol !== "file:") {
      history.replaceState(null, "", location.pathname);
    }
    scrollToSection(hashId);
    return;
  }

  const currentSection = sectionFromPath(location.pathname);
  if (currentSection) scrollToSection(currentSection);
}

window.addEventListener("load", openCurrentLocation);

const timelinePanel = document.querySelector(".timeline-panel");
const timelineFab = document.querySelector(".timeline-fab");
const timelineLabel = timelineFab.querySelector(".visually-hidden");

function setTimelineOpen(isOpen) {
  timelinePanel.classList.toggle("is-open", isOpen);
  timelineFab.classList.toggle("is-open", isOpen);
  timelineFab.setAttribute("aria-expanded", String(isOpen));
  timelineLabel.textContent = isOpen ? "Close timeline" : "Open timeline";
  document.body.classList.toggle("timeline-open", isOpen);
}

timelineFab.addEventListener("click", () => {
  setTimelineOpen(timelineFab.getAttribute("aria-expanded") !== "true");
});

timelinePanel.addEventListener("click", (event) => {
  if (event.target === timelinePanel) setTimelineOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (navToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    navToggle.focus();
    return;
  }

  if (timelineFab.getAttribute("aria-expanded") === "true") {
    setTimelineOpen(false);
    timelineFab.focus();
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
