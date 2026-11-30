const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme = null;

try {
  savedTheme = localStorage.getItem("nexusiot-theme");
  if (savedTheme !== "light" && savedTheme !== "dark") savedTheme = null;
} catch (error) {
  console.warn("Tidak dapat membaca preferensi tema:", error);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    const dark = theme === "dark";
    const english = document.documentElement.lang === "en";
    const label = english
      ? (dark ? "Switch to light mode" : "Switch to dark mode")
      : (dark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
    toggle.setAttribute("aria-label", english ? "Dark mode" : "Mode gelap");
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.title = label;
    toggle.querySelector(".material-symbols-outlined").textContent = dark ? "light_mode" : "dark_mode";
  }
}

applyTheme(savedTheme || (systemTheme.matches ? "dark" : "light"));

systemTheme.addEventListener("change", (event) => {
  if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  applyTheme(document.documentElement.dataset.theme);
  toggle.addEventListener("click", () => {
    savedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(savedTheme);
    try {
      localStorage.setItem("nexusiot-theme", savedTheme);
    } catch (error) {
      console.warn("Tidak dapat menyimpan preferensi tema:", error);
    }
  });
});
