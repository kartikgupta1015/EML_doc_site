async function loadMarkdown(file) {
  const response = await fetch(file);
  const text = await response.text();

  const html = marked.parse(text);
  document.getElementById("doc-content").innerHTML = html;
}

// Default page
loadMarkdown("markdown/introduction.md");

function setActiveLink(path) {
  document.querySelectorAll(".sidebar-nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("onclick")?.includes(path));
  });
}

async function loadMarkdown(file) {
  const response = await fetch(file);
  const text = await response.text();
  document.getElementById("doc-content").innerHTML = marked.parse(text);
  setActiveLink(file);
}
