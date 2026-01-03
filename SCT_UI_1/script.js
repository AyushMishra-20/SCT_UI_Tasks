document.addEventListener("DOMContentLoaded", () => {
  const modeButtons = document.querySelectorAll(".mode-selector .pill");
  const tabButtons = document.querySelectorAll(".tab");
  const tabPanels = document.querySelectorAll(".tab-content");
  const chips = document.querySelectorAll(".chip-group .chip");

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      tabButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.content === tab);
      });
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.parentElement.classList.contains("wrap")) {
        chip.classList.toggle("active");
      } else {
        chip.parentElement.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
      }
    });
  });
});

