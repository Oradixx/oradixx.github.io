import { projects, categories } from "../../assets/projects.js";
import { sea } from "./sea.js";

const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const pressed = (button, on) => button.setAttribute("aria-pressed", String(on));
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let lang = navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
try {
  const saved = localStorage.getItem("portfolio-language");
  if (["fr", "en"].includes(saved)) lang = saved;
} catch {}
const t = (fr, en) => (lang === "fr" ? fr : en);
const labels = all("[data-en]").map((el) => [el, el.textContent]);
function translate() {
  document.documentElement.lang = lang;
  for (const [el, fr] of labels) el.textContent = t(fr, el.dataset.en);
  all(".langs button").forEach((button) =>
    pressed(button, button.lang === lang),
  );
  renderCatalog();
  factory();
  readout();
}
for (const button of all(".langs button")) {
  button.onclick = () => {
    lang = button.lang;
    try {
      localStorage.setItem("portfolio-language", lang);
    } catch {}
    translate();
  };
}

// A different guilloché print for each project, indexed in catalogue order.
function print(index) {
  const n = index + 2;
  const colors = ["#80eed5", "#ff814f", "#fff4d9", "#acd1e4"];
  $("#print").style.background = colors[index % 4];
  let lines = "";
  for (let i = 0; i < 76; i++) {
    const a = i / 76;
    let path = "";
    for (let j = 0; j <= 170; j++) {
      const angle = (j * Math.PI) / 85;
      const radius =
        1 +
        0.22 * Math.sin((3 + (n % 6)) * angle + a * 5) +
        0.1 * Math.cos(9 * angle - n + a * 3);
      const x = 270 + (160 + 90 * a) * radius * Math.cos(angle + a * 0.7);
      const y = 95 + (56 + 32 * a) * radius * Math.sin(angle + a * 0.7);
      path += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    lines += '<path d="' + path + '"/>';
  }
  $("#print").innerHTML =
    '<g stroke="#08232d" fill="none" stroke-width=".85">' + lines + "</g>";
}
let selected = projects[0],
  filter = -1;
const demo = categories.length;
function renderCatalog() {
  const tabs = [
    t("Tous", "All"),
    ...categories.map((c) => t(...c)),
    t("Démos", "Demos"),
  ];
  const set = $(".filters");
  set.replaceChildren();
  tabs.forEach((name, i) => {
    const button = document.createElement("button");
    const key = i - 1;
    button.textContent =
      key === -1 ? name + " (" + projects.length + ")" : name;
    pressed(button, filter === key);
    button.onclick = () => {
      filter = key;
      renderList();
      $("#list").scrollTop = 0;
      [...set.children].forEach((b) => pressed(b, b === button));
    };
    set.append(button);
  });
  renderList();
}
function renderList() {
  const list = $("#list");
  const results = projects.filter(
    (p) => filter === -1 || (filter === demo ? p.demo : p.category === filter),
  );
  if (!results.includes(selected)) selected = results[0];
  list.replaceChildren();
  for (const p of results) {
    const button = document.createElement("button");
    const rank = document.createElement("small");
    rank.textContent = String(projects.indexOf(p) + 1).padStart(2, "0");
    button.append(rank, p.name);
    button.setAttribute("aria-controls", "project");
    button.onclick = () => {
      selected = p;
      showProject();
    };
    list.append(button);
  }
  showProject();
}
function showProject() {
  all("#list button").forEach((b) =>
    pressed(b, b.lastChild.textContent === selected.name),
  );
  const { name, url, description, tech, demo } = selected;
  print(projects.indexOf(selected));
  $("#project h3").textContent = name;
  $("#project p").textContent = t(...description);
  $(".tech").textContent = tech.join(" · ");
  const actions = $("#project .actions");
  actions.replaceChildren();
  function link(label, href) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    a.insertAdjacentHTML(
      "beforeend",
      '<svg aria-hidden="true"><use href="#out"/></svg>',
    );
    actions.append(a);
  }
  if (demo) link(t("Ouvrir la démo", "Open demo"), demo);
  link("GitHub", url);
  actions.firstChild.className = "primary";
}

// Physical network links and routing decisions are separate. A local task never
// lights a remote link. Scenarios advance manually, including in reduced motion.
const nodes = all(".network button");
const modes = all(".modes button");
let node = 0,
  mode = -1,
  step = 0;
function factory() {
  const machines = [
    [
      "Mac · Apple M5",
      t(
        "Sur mon Mac de 24 Go, T3 Code coordonne les assistants. Bief affiche les quotas dans la barre des menus. Le proxy InstaADE ouvre une liaison à sens unique vers la VM.",
        "On my 24 GB Mac, T3 Code coordinates the assistants. Bief shows quotas in the menu bar. The InstaADE proxy opens a one-way link to the VM.",
      ),
    ],
    [
      "iPhone · T3 Connect",
      t(
        "Un raccourci iOS réveille la VM Linux. T3 Connect me permet de reprendre une session à distance.",
        "An iOS shortcut wakes the Linux VM. T3 Connect lets me resume a session remotely.",
      ),
    ],
    [
      "InstaBox · Linux",
      t(
        "Le serveur T3 Code tourne sur la VM Linux avec 4 vCPU et 8 Go de RAM. Il se met en pause après 30 minutes d’inactivité. La VM n’héberge aucun modèle local.",
        "The T3 Code server runs on a Linux VM with 4 vCPUs and 8 GB of RAM. It pauses after 30 minutes of inactivity. The VM hosts no local models.",
      ),
    ],
  ];
  const paths = [
    [
      [
        t("Qualification", "Assessment"),
        t(
          "La tâche modifie un script de sauvegarde qui supprime les anciennes copies. Le risque de perte de données rend ce changement critique.",
          "The task changes a backup script that deletes old copies. A mistake could lose data, so the change is critical.",
        ),
      ],
      [
        t("Délégation", "Delegation"),
        t(
          "L’orchestrateur confie la réalisation à un autre agent avec l’objectif, les limites et la commande de validation.",
          "The orchestrator gives another agent the goal, constraints and validation command.",
        ),
      ],
      [
        t("Relecture croisée", "Cross-review"),
        t(
          "Un modèle d’une autre famille vérifie que le script conserve la dernière sauvegarde valide. Je corrige les erreurs avant d’intégrer le changement.",
          "A model from another family checks that the script keeps the last valid backup. I fix any issues before merging the change.",
        ),
      ],
    ],
    [
      [
        t("Lancement direct", "Direct launch"),
        t(
          "Je lance la tâche directement sur le Mac. Aucun orchestrateur cloud ne reçoit la demande.",
          "I start the task directly on the Mac. No cloud orchestrator receives the request.",
        ),
      ],
      [
        t("Exécution isolée", "Isolated execution"),
        t(
          "qwen4 s’exécute sous sandbox-exec sans réseau sortant. Pour les images, j’utilise mflux hors ligne.",
          "qwen4 runs under sandbox-exec with no outbound network access. For images, I use mflux offline.",
        ),
      ],
    ],
    [
      [
        t("Contenu protégé", "Protected content"),
        t(
          "Les secrets, données sensibles et documents confidentiels restent réservés aux fournisseurs de confiance.",
          "Secrets, sensitive data and confidential documents can only go to trusted providers.",
        ),
      ],
      [
        t("Contenu ordinaire", "Ordinary content"),
        t(
          "Le code de projet ordinaire peut aussi être traité par d’autres modèles. Hors liste de confiance, ils tournent dans un OpenCode isolé, sans accès au Trousseau.",
          "Other models can also process ordinary project code. Those outside the trust list run in an isolated OpenCode instance with no access to Keychain.",
        ),
      ],
    ],
  ];
  nodes.forEach((b, i) => pressed(b, i === node));
  modes.forEach((b, i) => pressed(b, i === mode));
  all(".route").forEach((line, i) =>
    line.classList.toggle("on", mode === -1 && (node === i || node === 2)),
  );
  const path = paths[mode];
  const progress = $(".progress");
  progress.replaceChildren();
  if (path)
    path.forEach((_, i) => {
      const segment = document.createElement("span");
      if (i <= step) segment.className = "done";
      progress.append(segment);
    });
  const [title, copy] = path ? path[step] : machines[node];
  $(".explain h3").textContent = title;
  $(".explain p").textContent = copy;
  $("#step").textContent = !path
    ? t("Simuler une tâche", "Simulate a task")
    : step === path.length - 1
      ? t("Recommencer", "Restart")
      : t("Étape suivante", "Next step") +
        " · " +
        (step + 1) +
        "/" +
        path.length;
  $("#step").onclick = () => {
    if (!path) mode = 0;
    step = path ? (step + 1) % path.length : 0;
    node = 0;
    factory();
  };
}
nodes.forEach(
  (b, i) =>
    (b.onclick = () => {
      node = i;
      mode = -1;
      factory();
    }),
);
modes.forEach(
  (b, i) =>
    (b.onclick = () => {
      node = 0;
      mode = i;
      step = 0;
      factory();
    }),
);

const wave = sea($("#sea"));
const hour = $("#hour");
const play = $("#play");
let samples = [],
  start,
  formatter,
  low,
  high;
let running = !motion.matches,
  visible = false,
  frame,
  clock = 0,
  elapsed = 0,
  last;
function readout() {
  const label = running ? "Pause" : t("Lire", "Play");
  play.setAttribute("aria-label", label);
  play.title = label;
  play.querySelector("svg").innerHTML = running
    ? '<path d="M8 5v14m8-14v14" stroke-width="4"/>'
    : '<path d="M6 4v16l13-8z" fill="currentColor"/>';
  hour.setAttribute("aria-label", t("Heure de Paris", "Paris time"));
  if (!samples.length) return;
  formatter = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    timeZone: "Europe/Paris",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  updateHour();
}
function updateHour() {
  const index = hour.valueAsNumber;
  const date = formatter.format(start + index * 3600000);
  const power =
    (samples[index] / 10).toFixed(1).replace(".", t(",", ".")) + " GW";
  $(".numbers .date").textContent = date;
  $("#power").textContent = power;
  hour.setAttribute("aria-valuetext", date + " · " + power);
}
function draw() {
  const demand = samples.length
    ? (samples[hour.valueAsNumber] - low) / (high - low)
    : 0.65;
  wave.draw(clock, demand, !running || motion.matches);
}
function tick(now) {
  const delta = last ? Math.min(now - last, 60) : 0;
  last = now;
  elapsed += delta;
  if (!motion.matches) clock += delta / 1000;
  if (samples.length && elapsed >= 1150) {
    elapsed %= 1150;
    hour.value = (hour.valueAsNumber + 1) % samples.length;
    updateHour();
    if (motion.matches) draw();
  }
  if (!motion.matches) draw();
  frame = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(frame);
  last = 0;
  if (visible && !document.hidden) {
    draw();
    if (running) frame = requestAnimationFrame(tick);
  }
}
play.onclick = () => {
  running = !running;
  readout();
  sync();
};
hour.oninput = () => {
  running = false;
  elapsed = 0;
  readout();
  sync();
};
motion.onchange = () => {
  running = false;
  readout();
  sync();
};
document.addEventListener("visibilitychange", sync);
new ResizeObserver(() => {
  wave.size();
  sync();
}).observe($("#sea"));
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe($(".opening"));
$("#forecast").href = projects.find(
  (p) => p.name === "france-grid-forecast",
).demo;
translate();

async function loadSeries() {
  const response = await fetch("../index.html");
  if (!response.ok) throw Error();
  const doc = new DOMParser().parseFromString(
    await response.text(),
    "text/html",
  );
  const data = JSON.parse(doc.querySelector("#fgfData").textContent);
  // Same complete fortnight as the editorial view, before the clock change.
  const values = data.a.slice(14 * 24, 28 * 24);
  if (values.length !== 336 || !values.every(Number.isFinite)) throw Error();
  start = Date.parse(data.start) + 14 * 24 * 3600000;
  low = Math.min(...values);
  high = Math.max(...values);
  samples = values;
  hour.max = values.length - 1;
  hour.value = values.indexOf(high);
  $("#plot path").setAttribute(
    "d",
    values
      .map(
        (v, i) =>
          (i ? "L" : "M") +
          i * 2 +
          " " +
          (46 - (42 * (v - low)) / (high - low)),
      )
      .join(""),
  );
  $(".scrub").hidden = $(".numbers").hidden = false;
  readout();
  sync();
}
loadSeries().catch(() => {
  const caption = $(".caption");
  labels.find(([el]) => el === caption)[1] =
    "Mesures indisponibles. Ouvrir le projet pour les consulter.";
  caption.dataset.en = "Readings unavailable. Open the project to view them.";
  translate();
});
