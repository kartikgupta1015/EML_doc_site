// Placeholder for future collapsible sidebar logic
document
  .querySelectorAll(".nav-group-title, .nav-subgroup-title")
  .forEach((button) => {
    button.addEventListener("click", () => {
      const parent = button.parentElement;
      parent.classList.toggle("open");
    });
  });

document.addEventListener("DOMContentLoaded", () => {
  // Find the active link
  const activeLink = document.querySelector(".sidebar-nav a.active");

  if (!activeLink) return;

  // Open parent nav-subgroup if exists
  const subgroup = activeLink.closest(".nav-subgroup");
  if (subgroup) {
    const subgroupContent = subgroup.querySelector(".nav-subgroup-content");
    if (subgroupContent) {
      subgroupContent.classList.add("open");
    }
  }

  // Open parent nav-group if exists
  const group = activeLink.closest(".nav-group");
  if (group) {
    const groupContent = group.querySelector(".nav-group-content");
    if (groupContent) {
      groupContent.classList.add("open");
    }
  }
});
