const toggleMain = (checked) => {
  const root = document.documentElement;
  const live = document.querySelector(".phone-live");
  const modeIndicator = live?.querySelector(".mode-indicator");
  if (checked) {
    root.setAttribute("data-theme", "dark");
    live?.setAttribute("data-theme", "dark");
    if (modeIndicator) modeIndicator.textContent = "🌙";
  } else {
    root.setAttribute("data-theme", "light");
    live?.setAttribute("data-theme", "light");
    if (modeIndicator) modeIndicator.textContent = "☀️";
  }
};

const initToggle = () => {
  const toggles = [document.getElementById("themeToggle"), document.getElementById("themeToggleCard")];
  toggles.forEach((t) => {
    if (!t) return;
    t.addEventListener("change", () => {
      const checked = t.checked;
      toggles.forEach((other) => {
        if (other && other !== t) other.checked = checked;
      });
      toggleMain(checked);
    });
  });
};

document.addEventListener("DOMContentLoaded", initToggle);

