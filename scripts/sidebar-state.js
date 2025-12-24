document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  // 1️⃣ Close ALL groups initially
  document
    .querySelectorAll(".nav-group-content, .nav-subgroup-content")
    .forEach((group) => {
      group.classList.remove("open");
    });

  document.querySelectorAll(".chevron").forEach((ch) => {
    ch.textContent = "▸";
  });

  // 2️⃣ Find and activate current link
  document.querySelectorAll(".sidebar-nav a").forEach((link) => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      // Highlight active link
      link.classList.add("active");

      // 3️⃣ Open ONLY its parent groups
      let parent = link.parentElement;

      while (parent) {
        if (
          parent.classList.contains("nav-group-content") ||
          parent.classList.contains("nav-subgroup-content")
        ) {
          parent.classList.add("open");

          const toggleBtn = parent.previousElementSibling;
          if (toggleBtn && toggleBtn.querySelector(".chevron")) {
            toggleBtn.querySelector(".chevron").textContent = "▾";
          }
        }
        parent = parent.parentElement;
      }
    } else {
      // Remove active from others
      link.classList.remove("active");
    }
  });
});
