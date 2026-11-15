const dropdown = document.querySelector(".dropdown");
const dropdownButton = document.querySelector(".nav-trigger");
const navbar = document.querySelector(".navbar");
const mobileToggle = document.querySelector(".mobile-toggle");

dropdownButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = dropdown.classList.toggle("open");
  dropdownButton.setAttribute("aria-expanded", String(isOpen));
});

mobileToggle.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("menu-open");
  mobileToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove("open");
    dropdownButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    dropdown.classList.remove("open");
    dropdownButton.setAttribute("aria-expanded", "false");
    navbar.classList.remove("menu-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    dropdownButton.focus();
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (link.closest(".dropdown-menu")) {
      dropdown.classList.remove("open");
      dropdownButton.setAttribute("aria-expanded", "false");
    }
  });
});
