import { categories, projects } from "./projects.js";

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const menu = $(".menu");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
  if (open) $("#nav a").focus();
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("#nav").classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

const search = $("#search"),
  category = $("#category"),
  tech = $("#tech");
const languages = document.querySelectorAll(".language button");
let lang,
  expanded = false;
const t = (fr, en) => (lang ? en : fr);
const normalize = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const allTech = [...new Set(projects.flatMap((p) => p.tech))].sort((a, b) => a.localeCompare(b));
tech.add(new Option("", ""));
allTech.forEach((name) => tech.add(new Option(name, name)));
category.add(new Option("", ""));
categories.forEach((_, i) => category.add(new Option("", i)));

function projectRow(project) {
  const row = document.createElement("article");
  row.className = "project";
  const title = document.createElement("h4");
  const description = document.createElement("div");
  const stack = document.createElement("p");
  const actions = document.createElement("div");
  actions.className = "actions";
  title.textContent = project.name;
  description.textContent = project.description[lang];
  stack.className = "stack";
  stack.textContent = project.tech.join(" · ");
  if (stack.textContent) description.append(stack);
  for (const [label, url] of [
    ["GitHub", project.url],
    [t("Démo", "Demo"), project.demo],
  ]) {
    if (!url) continue;
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    link.setAttribute("aria-label", label + " · " + project.name);
    link.append($(".small .icon").cloneNode(true));
    actions.append(link);
  }
  row.append(title, description, actions);
  return row;
}

function render() {
  const query = normalize(search.value.trim());
  const filtered = query || category.value || tech.value;
  const matches = projects.filter(
    (p) =>
      (!tech.value || p.tech.includes(tech.value)) &&
      (!category.value || p.category === Number(category.value)) &&
      normalize([p.name, p.url, ...p.description, ...p.tech].join(" ")).includes(query),
  );
  const visible = expanded || filtered ? matches : matches.slice(0, 5);
  $("#count").textContent = matches.length
    ? visible.length + " / " + projects.length + t(" projets affichés", " projects shown")
    : t("Aucun résultat. Essayez un autre filtre.", "No results. Try another filter.");
  $("#results").replaceChildren(...visible.map(projectRow));
  $("#more").hidden = visible.length === matches.length;
}
for (const el of [search, tech, category]) el.oninput = render;
$("#reset").onclick = () => {
  search.value = category.value = tech.value = "";
  expanded = false;
  render();
  search.focus();
};
$("#more").onclick = () => {
  expanded = true;
  render();
  $("#results").children[5].querySelector("a").focus();
};

// Each ridge corresponds to one complete Paris day before the DST change.
// Connect adjacent hourly samples and days, leaving the measured values intact.
const snapshot = JSON.parse($("#fgfData").textContent);
const series = document.querySelectorAll(".series button");
function surface(key) {
  const values = snapshot[key].slice(14 * 24, 28 * 24);
  const peak = Math.max(...values);
  const peakIndex = values.indexOf(peak);
  const at = (day, hour) => values[(13 - day) * 24 + hour];
  const project = (day, hour, value = 305) => [
    225 + hour * 14.6 - day * 14.9,
    237 + hour * 4.1 + day * 7.5 - (value - 305) * 0.88,
  ];
  const point = (coords) => coords.map((x) => x.toFixed(1)).join(",");
  const paths = [];
  const base = (day, hour) => point(project(day, hour));
  for (let d = 0; d <= 13; d++) paths.push("M" + base(d, 0) + "L" + base(d, 23));
  for (let h = 0; h <= 23; h++) paths.push("M" + base(0, h) + "L" + base(13, h));
  let svg = '<path class="base" d="' + paths.join("") + '"/>';
  // Occlude the back rows with each nearer strip, then draw its fine mesh.
  const row = (day, h) => {
    const d = Math.floor(day),
      f = day - d;
    const value = at(d, h) * (1 - f) + at(Math.min(13, d + 1), h) * f;
    return project(day, h, value);
  };
  for (let i = 0; i <= 13 * 6; i++) {
    const d = i / 6;
    const points = Array.from({ length: 24 }, (_, h) => row(d, h));
    const outline = points.map(point).join("L");
    const back = points.map((_, h) => row(Math.max(0, d - 1 / 6), h));
    if (i) {
      const fill = "L" + back.slice().reverse().map(point).join("L") + "Z";
      svg += '<path class="sheet" d="M' + outline + fill + '"/>';
    }
    const lines = [];
    for (let h = 0; h < 23; h++) {
      for (let k = 0; k < 3; k++) {
        const sample = (a) => point(a[h].map((v, j) => v + ((a[h + 1][j] - v) * k) / 3));
        lines.push("M" + sample(back) + "L" + sample(points));
      }
    }
    svg += '<path class="mesh" d="' + lines.join("") + '"/>';
    svg += '<path class="ridge' + (i % 6 ? "" : " day") + '" d="M' + outline + '"/>';
  }
  const [x, y] = project(13 - Math.floor(peakIndex / 24), peakIndex % 24, peak);
  const label = (peak / 10).toLocaleString(root.lang) + " GW";
  svg += `<g class="peak" transform="translate(${x} ${y})">
    <path d="M0 0v-32l14-14h26"/><circle r="5"/>
    <text x="47" y="-41">${label}</text></g>
    <g class="axis"><text x="9" y="365">00h</text><text x="358" y="433">23h</text>
    <text x="552" y="365">24/10</text><text x="401" y="426">11/10</text></g>`;
  $("#surface").innerHTML = svg;
  $(".terrain").setAttribute(
    "aria-label",
    t("Pic de consommation ", "Peak demand ") +
      (key === "a" ? t("mesuré", "measured") : t("prévu", "forecast")) +
      " · " +
      label,
  );
  series.forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.key === key));
}
series.forEach((btn) => (btn.onclick = () => surface(btn.dataset.key)));
function language(code) {
  root.lang = code;
  lang = Number(code === "en");
  document.title = "Clément Vurpillot — " + t("Data & IA", "Data & AI");
  languages.forEach((btn) => btn.setAttribute("aria-pressed", btn.lang === code));
  tech.options[0].text = category.options[0].text = t("Toutes", "All");
  categories.forEach((name, i) => (category.options[i + 1].text = name[lang]));
  surface($('.series [aria-pressed="true"]').dataset.key);
  render();
}
languages.forEach(
  (btn) =>
    (btn.onclick = () => {
      language(btn.lang);
      try {
        localStorage.setItem("portfolio-language", btn.lang);
      } catch {}
    }),
);
language(root.lang);
