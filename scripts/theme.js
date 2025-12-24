const themes = [
  { id: "graphite", name: "Graphite" },
  { id: "cyan", name: "Cyan" },
  { id: "violet", name: "Violet" },
  { id: "green", name: "Green" },
];

const slider = document.getElementById("themeSlider");
const label = document.getElementById("themeName");

/* Load saved theme */
const savedIndex = localStorage.getItem("themeIndex") || 0;
applyTheme(savedIndex);
slider.value = savedIndex;

/* Slider change */
slider.addEventListener("input", () => {
  applyTheme(slider.value);
});

function applyTheme(index) {
  const theme = themes[index];
  document.documentElement.setAttribute("data-theme", theme.id);
  label.textContent = theme.name;
  localStorage.setItem("themeIndex", index);
}
