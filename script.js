const data = [
  {
    icon: "📁",
    bg: "rgba(124,92,252,0.2)",
    name: "Landing Page – Nexus",
    sub: "Updated 2 hours ago",
    type: "Project",
  },
  {
    icon: "📊",
    bg: "rgba(67,233,123,0.2)",
    name: "Dashboard Analytics v2",
    sub: "Updated yesterday",
    type: "Project",
  },
  {
    icon: "📱",
    bg: "rgba(252,92,125,0.2)",
    name: "Mobile App Redesign",
    sub: "Updated 3 days ago",
    type: "Project",
  },
  {
    icon: "🎨",
    bg: "rgba(249,115,22,0.2)",
    name: "Design System 3.0",
    sub: "48 components",
    type: "File",
  },
  {
    icon: "👤",
    bg: "rgba(59,130,246,0.2)",
    name: "Ana Beatriz",
    sub: "Senior Designer · São Paulo",
    type: "Person",
  },
  {
    icon: "👤",
    bg: "rgba(168,85,247,0.2)",
    name: "Pedro Costa",
    sub: "Developer · Rio de Janeiro",
    type: "Person",
  },
  {
    icon: "📝",
    bg: "rgba(234,179,8,0.2)",
    name: "Brand Guidelines 2025",
    sub: "PDF · 4.2 MB",
    type: "File",
  },
  {
    icon: "🔗",
    bg: "rgba(6,182,212,0.2)",
    name: "Portfolio Website",
    sub: "portfolio.design",
    type: "Link",
  },
];

const input = document.getElementById("searchInput");
const dd = document.getElementById("dropdown");
let selected = -1;

function fill(v) {
  input.value = v;
  input.focus();
  render(v);
}

function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, '<span class="hl">$1</span>');
}

function render(q) {
  const results = q
    ? data.filter(
        (d) =>
          d.name.toLowerCase().includes(q.toLowerCase()) ||
          d.sub.toLowerCase().includes(q.toLowerCase()),
      )
    : data.slice(0, 5);

  if (!results.length) {
    dd.innerHTML = `
        <div style="padding:24px;text-align:center;color:rgba(255,255,255,0.3);font-size:14px;">
            No results for "<strong style="color:#fff">${q}</strong>"
        </div>
    `;

    dd.classList.add("show");
    return;
  }

  const recents = results.filter((r) => r.type === "Project").slice(0, 3);
  const people = results.filter((r) => r.type === "Person");
  const files = results.filter(
    (r) => r.type !== "Project" && r.type !== "Person",
  );

  let html = "";
  if (!q) html += `<div class="dd-section-title">Recent</div>`;
  else
    html += `
        <div class="dd-section-title">
            ${results.length} result${results.length !== 1 ? "s" : ""}
        </div>
    `;

  results.forEach((r, i) => {
    html += `
        <div class="dd-item" onclick="pick(${data.indexOf(r)})">
            <div class="dd-icon" style="background:${r.bg}">${r.icon}</div>
            <div class="dd-text">
              <div class="dd-name">${highlight(r.name, q)}</div>
              <div class="dd-sub">${highlight(r.sub, q)}</div>
            </div>
            <div class="dd-type">${r.type}</div>
        </div>
    `;
  });

  html += `
    <div class="dd-footer">
      <div class="dd-hint"><kbd>↑↓</kbd> navigate &nbsp;<kbd>↵</kbd> select &nbsp;<kbd>esc</kbd> close</div>
    </div>
  `;

  dd.innerHTML = html;
  dd.classList.add("show");
  selected = -1;
}

function pick(i) {
  input.value = data[i].name;
  dd.classList.remove("show");
}

input.addEventListener("input", (e) => render(e.target.value));
input.addEventListener("focus", () => render(input.value));
input.addEventListener("blur", (e) => {
  setTimeout(() => dd.classList.remove("show"), 150);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    dd.classList.remove("show");
    input.blur();
  }

  if (e.metaKey && e.key === "k") {
    e.preventDefault();
    input.focus();
  }
});
