const mobileMenu = document.querySelector(".mobile-menu");

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest(".mobile-menu-panel a")) {
    mobileMenu.open = false;
  }
});

mobileMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector("summary").focus();
  }
});

document.addEventListener("click", (event) => {
  if (mobileMenu.open && !mobileMenu.contains(event.target)) {
    mobileMenu.open = false;
  }
});

const desktopLayout = window.matchMedia("(min-width: 1024px)");
desktopLayout.addEventListener("change", (event) => {
  if (event.matches) mobileMenu.open = false;
});

if ("IntersectionObserver" in window &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    observer.observe(element);
  });
}
