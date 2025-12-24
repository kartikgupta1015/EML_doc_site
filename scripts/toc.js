document.addEventListener("DOMContentLoaded", () => {
  const headings = document.querySelectorAll("article h2");
  const toc = document.getElementById("toc-list");

  headings.forEach((h, i) => {
    const id = "section-" + i;
    h.id = id;

    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = h.textContent;

    li.appendChild(a);
    toc.appendChild(li);
  });
});
