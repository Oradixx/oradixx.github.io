// One classic script shared by the standalone pages and the two Vite builds.
(() => {
  const base = new URL("../", document.currentScript.src);
  // Default page palettes: background, text, accent and highlight.
  const versions = [
    [
      "editorial",
      "./",
      "Éditorial",
      "Ivoire & cobalt",
      "Ivory & cobalt",
      ["#fafaf7", "#13161d", "#2044ed", "#e86c16"],
    ],
    [
      "maree",
      "showcase/",
      "Marée",
      "Showcase animé",
      "Animated showcase",
      ["#08232d", "#fff4d9", "#80eed5", "#ff814f"],
    ],
    [
      "react",
      "react/",
      "React",
      "Jeu · Plonk UI",
      "Play · Plonk UI",
      ["#1a1238", "#f4f0ff", "#ffe600", "#e0006f"],
    ],
    [
      "interactive",
      "interactive.html",
      "Interactive",
      "Stickers & Canvas",
      "Stickers & Canvas",
      ["#eef0f7", "#14163a", "#2b3fe6", "#ffd43b"],
    ],
    [
      "simple",
      "archive/simple.html",
      "Simple",
      "Classique sobre",
      "Classic",
      ["#f4f5f6", "#1c1b19", "#c2410c", "#2b6cb0"],
    ],
    [
      "night",
      "react-night/",
      "React Night",
      "Archive sombre",
      "Dark archive",
      ["#07151b", "#e6f2ef", "#ffb84d", "#5fd4c4"],
    ],
  ];
  const css = `
    :host{display:block;position:sticky;top:0;z-index:9999;height:var(--strip-height)}
    *{box-sizing:border-box}
    ${versions.map(([id, , , , , [bg, fg, accent]]) => `nav.${id}{--bg:${bg};--fg:${fg};--accent:${accent}}`).join("")}
    nav{--soft:color-mix(in srgb,var(--accent) 12%,var(--bg));--line:color-mix(in srgb,var(--fg) 20%,var(--bg));
      height:100%;font:500 13px/1.2 system-ui,sans-serif;background:var(--bg);color:var(--fg);box-shadow:inset 0 -1px var(--line);letter-spacing:normal}
    .bar,.rail,a,button{display:flex;align-items:center}
    .bar{max-width:1184px;height:100%;margin:auto;padding:0 12px;gap:8px}
    .rail{flex:1;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain;gap:6px}
    .rail::-webkit-scrollbar{display:none}
    [hidden]{display:none}
    a{flex:0 0 156px;min-width:0;height:46px;padding:5px;gap:7px;text-decoration:none;color:inherit;border:1px solid transparent;border-radius:8px;white-space:nowrap}
    a:hover,button:hover,a[aria-current]{background:var(--soft)}
    a[aria-current]{border-color:var(--accent)}
    a>span{min-width:0}
    b,small{display:block;text-overflow:ellipsis;overflow:hidden}
    small{margin-top:3px;opacity:.78;font-size:10.5px;letter-spacing:-.15px}
    button{flex:none;justify-content:center;gap:5px;width:36px;height:100%;padding:0;font:inherit;color:inherit;background:none;border:0;border-radius:8px;cursor:pointer}
    button:disabled{opacity:.35;cursor:default;background:none}
    svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
    .toggle{width:100px;font-weight:650}
    kbd{font:500 11px/16px monospace;border:1px solid var(--line);border-radius:4px;width:18px}
    [aria-expanded=false] svg{transform:rotate(180deg)}
    .cycle{margin-left:auto;width:78px;height:min(34px,100%);background:var(--accent);color:var(--bg);font-weight:700;font-variant-numeric:tabular-nums;border-radius:20px}
    .cycle:hover{background:color-mix(in srgb,var(--accent) 85%,var(--fg))}
    :focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
    .cycle:focus-visible{outline-color:var(--bg)}
    i{flex:none;width:40px;height:32px;border-radius:5px;box-shadow:inset 0 0 0 1px #74808a45;display:block;overflow:hidden;position:relative}
    i:after{content:'';position:absolute;inset:23% 51% 58% 10%;background:currentColor;box-shadow:0 5px,0 13px;font-size:0}
    .editorial-thumb{background:repeating-radial-gradient(ellipse at 82% 100%,#2044ed 1px,#fff 2px 3px) right bottom /50% 80% no-repeat,#fafaf7;color:#13161d}
    .maree-thumb{background:radial-gradient(circle at 60% 41%,#ff814f 21%,transparent 23%),#08232d;color:#fff4d9}
    .maree-thumb:after{inset:38% -10% -55% 0;transform:rotate(-25deg);border-radius:50%;background:repeating-radial-gradient(ellipse,#80eed5 0 1px,#08515b 2px 3px)}
    .react-thumb{background:radial-gradient(circle at 75% 36%,#e0006f 17%,#fff 18% 21%,transparent 22%),linear-gradient(18deg,#23e5ff 30%,#1a1238 30%);color:#ffe600}
    .interactive-thumb{background:radial-gradient(circle at 75% 60%,#ff5d73 18%,white 20% 24%,transparent 26%),linear-gradient(-16deg,#ffd43b 37%,#eef0f7 37%);color:#14163a}
    .simple-thumb{background:repeating-linear-gradient(#999 0 1px,transparent 1px 5px) 90% 50% /38% 55% no-repeat,#fff;color:#5a5855}
    .night-thumb{background:linear-gradient(155deg,transparent 56%,#ffb84d 57% 59%,transparent 60%),#07151b;color:#e6f2ef}
    .colors{display:flex;position:absolute;inset:0;align-items:center;justify-content:center;background:var(--bg);z-index:1;opacity:0}
    .colors span{width:9px;height:9px;border-radius:50%;box-shadow:inset 0 0 0 1px #8886}
    a:is(:hover,:focus-visible) .colors{opacity:1}
    @media(prefers-reduced-motion:no-preference){nav,a,button,.colors{transition:background-color 150ms,color 150ms,border-color 150ms,opacity 150ms}}
    @media(min-width:1210px){.prev,.next{display:none}}
    @media(max-width:650px){.bar{padding:0 4px;gap:2px}.toggle{width:36px}.toggle[aria-expanded=true] span,kbd{display:none}.toggle[aria-expanded=false]{width:80px}.cycle{width:66px}.prev,.next{width:32px}}
    @media print{:host{display:none}}
  `;
  const icon = (path) =>
    `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${path}"/></svg>`;
  class StyleStrip extends HTMLElement {
    connectedCallback() {
      const current = this.getAttribute("current");
      const index = versions.findIndex(([id]) => id === current);
      const root = this.shadowRoot || this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${css}</style><nav class="${current}"><div class="bar">
        <button class="toggle" aria-controls="rail" aria-keyshortcuts="Alt+T">${icon("M5 12l5-5 5 5")}<span>Styles</span><kbd>⌥T</kbd></button>
        <button class="prev">${icon("M13 4l-6 6 6 6")}</button>
        <div id="rail" class="rail">${versions
          .map(
            ([id, path, name, , , palette]) =>
              `<a href="${new URL(path, base)}" ${id === current ? 'aria-current="page"' : ""}>
            <i aria-hidden="true" class="${id}-thumb"><span class="colors">${palette.map((c) => `<span style="background:${c}"></span>`).join("")}</span></i>
            <span><b>${name}</b><small></small></span></a>`,
          )
          .join("")}</div>
        <button class="next">${icon("M7 4l6 6-6 6")}</button>
        <button class="cycle">${icon("M16.5 9a6.6 6.6 0 1 1-2-4L17 7M17 2v5h-5")}${index + 1}/${versions.length}</button>
      </div></nav>`;
      const nav = root.querySelector("nav");
      const [toggle, prev, next, cycle] = root.querySelectorAll("button");
      const rail = root.querySelector(".rail");
      const links = [...rail.children];
      const following = (index + 1) % links.length;
      const translate = () => {
        const fr = document.documentElement.lang.startsWith("fr");
        nav.ariaLabel = fr ? "Styles du portfolio" : "Portfolio styles";
        toggle.ariaLabel = toggle.title = fr
          ? "Afficher ou masquer les styles (Alt+T)"
          : "Show or hide styles (Alt+T)";
        prev.ariaLabel = fr ? "Styles précédents" : "Previous styles";
        next.ariaLabel = fr ? "Styles suivants" : "Next styles";
        cycle.ariaLabel = cycle.title =
          (fr ? "Style suivant · " : "Next style · ") + versions[following][2];
        links.forEach(
          (a, i) =>
            (a.querySelector("small").textContent = versions[i][fr ? 3 : 4]),
        );
      };
      translate();
      this.language = new MutationObserver(translate);
      this.language.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"],
      });
      const update = () => {
        prev.disabled = rail.scrollLeft <= 1;
        next.disabled =
          rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
      };
      const key = "portfolio.style-strip";
      let left = 0,
        collapsed = false;
      try {
        const saved = JSON.parse(sessionStorage.getItem(key));
        left = saved?.left || 0;
        collapsed = saved?.collapsed === true;
      } catch {}
      const save = () => {
        if (!rail.hidden) left = rail.scrollLeft;
        try {
          sessionStorage.setItem(
            key,
            JSON.stringify({ left, collapsed: rail.hidden }),
          );
        } catch {}
      };
      const setCollapsed = (closed) => {
        if (closed && !rail.hidden) left = rail.scrollLeft;
        this.toggleAttribute("collapsed", closed);
        rail.hidden = prev.hidden = next.hidden = closed;
        toggle.setAttribute("aria-expanded", String(!closed));
        nav.className = current;
        if (!closed) rail.scrollLeft = left;
        update();
      };
      rail.hidden = true;
      setCollapsed(collapsed);
      this.size = new ResizeObserver(update);
      this.size.observe(rail);
      rail.onscroll = update;
      toggle.onclick = () => {
        setCollapsed(!rail.hidden);
        save();
      };
      const beforeNavigation = () => {
        // A second click can arrive while the incoming page is still fading in.
        document.activeViewTransition?.skipTransition();
        save();
      };
      cycle.onclick = () => {
        beforeNavigation();
        location.assign(links[following].href);
      };
      rail.addEventListener("click", beforeNavigation, true);
      this.events = new AbortController();
      const { signal } = this.events;
      window.addEventListener("pagehide", save, { signal });
      const behavior = () =>
        matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth";
      prev.onclick = () => rail.scrollBy({ left: -162, behavior: behavior() });
      next.onclick = () => rail.scrollBy({ left: 162, behavior: behavior() });
      rail.addEventListener(
        "wheel",
        (e) => {
          if (
            e.ctrlKey ||
            !e.deltaY ||
            Math.abs(e.deltaX) >= Math.abs(e.deltaY) ||
            (e.deltaY < 0 ? prev : next).disabled
          )
            return;
          e.preventDefault();
          rail.scrollBy({
            left: e.deltaY * (e.deltaMode ? 35 : 1),
            behavior: Math.abs(e.deltaY) > 60 ? behavior() : "instant",
          });
        },
        { passive: false },
      );
      links.forEach((a, i) => {
        a.onmouseenter = a.onfocus = () => (nav.className = versions[i][0]);
        a.onmouseleave = a.onblur = () => {
          const selected =
            rail.querySelector("a:focus-visible") ||
            rail.querySelector("a:hover");
          nav.className = versions[links.indexOf(selected)]?.[0] || current;
        };
      });
      const focus = (i) => {
        if (rail.hidden) setCollapsed(false);
        const link = links[(i + links.length) % links.length];
        link.focus({ preventScroll: true });
        const card = link.getBoundingClientRect(),
          view = rail.getBoundingClientRect();
        rail.scrollLeft +=
          Math.min(0, card.left - view.left) +
          Math.max(0, card.right - view.right);
      };
      document.addEventListener(
        "keydown",
        (e) => {
          const target = e.composedPath()[0];
          if (
            e.defaultPrevented ||
            e.ctrlKey ||
            e.metaKey ||
            e.isComposing ||
            target.isContentEditable ||
            target.matches?.("input,textarea,select") ||
            document.querySelector('[aria-modal="true"], dialog:modal')
          )
            return;
          const inside = !!root.activeElement;
          const selected = links.indexOf(root.activeElement);
          const start = selected < 0 ? index : selected;
          if (e.altKey && e.code === "KeyT") {
            if (!rail.hidden && inside) {
              toggle.focus({ preventScroll: true });
              setCollapsed(true);
              save();
            } else focus(index);
          } else if (inside && (e.key === "[" || e.key === "ArrowLeft"))
            focus(start - 1);
          else if (inside && (e.key === "]" || e.key === "ArrowRight"))
            focus(start + 1);
          else if (inside && e.key === "Home") focus(0);
          else if (inside && e.key === "End") focus(links.length - 1);
          else if (inside && e.key === "Escape") {
            toggle.focus({ preventScroll: true });
            setCollapsed(true);
            save();
          } else return;
          e.preventDefault();
        },
        { signal },
      );
    }
    disconnectedCallback() {
      this.events.abort();
      this.size.disconnect();
      this.language.disconnect();
    }
  }
  customElements.define("style-strip", StyleStrip);
})();
