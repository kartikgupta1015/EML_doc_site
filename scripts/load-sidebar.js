document.addEventListener("DOMContentLoaded", () => {
  fetch("partials/sidebar.html")
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("sidebar").innerHTML = html;
    })
    .catch((err) => console.error("Sidebar load failed", err));
});
