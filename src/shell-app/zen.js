/* AstroPhys "Zen" chrome: own icon set, the left rail on wide screens, the phone tab bar icons,
   and the light/dark switch (remembered in astro:theme, otherwise follows the device). */
(function () {
  const L = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const F = 'fill="currentColor" opacity=".22"';
  const ICONS = {
    home: `<path d="M4 11 12 4.5l8 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" ${F}/><path d="M4 11 12 4.5l8 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" ${L}/><circle cx="12" cy="14" r="2.6" ${L}/><path d="M7.6 15.4c1.2.4 7.6-1.4 8.8-2.8" ${L}/>`,
    chapters: `<path d="M3 6c3-1.6 6-1.4 9 .6 3-2 6-2.2 9-.6v12.5c-3-1.6-6-1.4-9 .6-3-2-6-2.2-9-.6z" ${F}/><path d="M3 6c3-1.6 6-1.4 9 .6 3-2 6-2.2 9-.6v12.5c-3-1.6-6-1.4-9 .6-3-2-6-2.2-9-.6zM12 6.6V19" ${L}/><path d="M17 1.8v2.4M15.8 3h2.4" ${L}/>`,
    trainers: `<circle cx="11" cy="13" r="8" ${F}/><circle cx="11" cy="13" r="8" ${L}/><circle cx="11" cy="13" r="4" ${L}/><path d="m11 13 8.5-8.5M16.5 4.5h3v3" ${L}/>`,
    lookup: `<circle cx="10.5" cy="10.5" r="6.5" ${F}/><circle cx="10.5" cy="10.5" r="6.5" ${L}/><path d="m15.5 15.5 5 5" ${L}/><path d="m10.5 7.6.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor"/>`,
    models: `<path d="M12 4 18.5 7.7v7.6L12 19l-6.5-3.7V7.7z" ${F}/><path d="M12 4 18.5 7.7v7.6L12 19l-6.5-3.7V7.7zM12 11.5l6.5-3.8M12 11.5V19M12 11.5 5.5 7.7" ${L}/><ellipse cx="12" cy="11.5" rx="10.5" ry="3.6" transform="rotate(-20 12 11.5)" ${L} stroke-dasharray="2 3"/>`,
    explore: `<path d="m3.5 11.5 12-6 2 4-12 6z" ${F}/><path d="m3.5 11.5 12-6 2 4-12 6zM15.5 5.5l3-1.5 2 4-3 1.5M10 13.2 7 21M11.6 12.4 15 21" ${L}/><circle cx="20" cy="15" r=".9" fill="currentColor"/>`,
    exams: `<path d="M6 3h8.5L19 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" ${F}/><path d="M6 3h8.5L19 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5M8.5 14l2.2 2.2L15.5 11.5" ${L}/>`,
    progress: `<path d="M4 20V14h4v6zM10 20v-9h4v9zM16 20V8h4v12z" ${F}/><path d="M4 20V14h4v6M10 20v-9h4v9M16 20V8h4v12M3 20h18M5 10l5-4 4 2 5-4.5" ${L}/>`,
    settings: `<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" ${L}/><circle cx="15" cy="7" r="2.2" ${L}/><circle cx="9" cy="12" r="2.2" ${L}/><circle cx="17" cy="17" r="2.2" ${L}/>`,
    more: `<rect x="4" y="4" width="7" height="7" rx="2.2" ${F}/><rect x="4" y="4" width="7" height="7" rx="2.2" ${L}/><rect x="13" y="4" width="7" height="7" rx="2.2" ${L}/><rect x="4" y="13" width="7" height="7" rx="2.2" ${L}/><circle cx="16.5" cy="16.5" r="3.6" ${L}/>`,
    moon: `<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" ${L}/>`,
    sun: `<circle cx="12" cy="12" r="4" ${L}/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" ${L}/>`,
    logo: `<circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-24 12 12)" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
  };
  const svg = (k, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${ICONS[k]}</svg>`;
  const SECTIONS = [["home", "Home", "00 Home", "✦ AstroPhys"], ["chapters", "Chapters", "Chapters", "Chapters"], ["trainers", "Trainers", "Trainers", "Trainers"], ["lookup", "Look Up", "Look Up", "Look Up"],
    ["models", "3D", "3D Models", "3D"], ["explore", "Explore", "Explore", "Explore"], ["exams", "Exams", "Exam Prep", "Exams"], ["progress", "Progress", "Progress", "Progress"]];

  // ---------- theme
  const root = document.documentElement;
  const saved = () => { try { return localStorage.getItem("astro:theme"); } catch (e) { return null; } };
  const isDark = () => root.classList.contains("zd");
  const meta = () => document.querySelector('meta[name="theme-color"]');
  const apply = d => { root.classList.toggle("zd", d); root.classList.toggle("zl", !d); const m = meta(); if (m) m.content = d ? "#0f0d1f" : "#ece9fb"; paintToggle(); };
  const paintToggle = () => document.querySelectorAll(".zen-theme").forEach(b => { b.innerHTML = svg(isDark() ? "sun" : "moon", 19); b.title = isDark() ? "Light mode" : "Dark mode"; b.setAttribute("aria-label", b.title); });
  const toggle = () => { const d = !isDark(); try { localStorage.setItem("astro:theme", d ? "dark" : "light"); } catch (e) {} apply(d); };
  if (!root.classList.contains("zl") && !root.classList.contains("zd")) apply(saved() ? saved() === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => { if (!saved()) apply(e.matches); });
  window.OCZen = { toggle, apply, icon: svg };

  // ---------- rail
  const rail = document.createElement("nav"); rail.id = "zen-rail"; rail.setAttribute("aria-label", "Sections");
  rail.innerHTML = `<a class="zr-logo" href="#/00 Home" title="AstroPhys">${svg("logo", 30)}</a>` +
    SECTIONS.map(([k, label, page, sec]) => `<a class="zr" data-sec="${sec}" href="#/${page}">${svg(k)}<span>${label}</span></a>`).join("") +
    `<div class="zr-sp"></div><a class="zr" data-sec="Settings" href="#!settings">${svg("settings")}<span>Settings</span></a>`;
  const mount = () => { if (!rail.isConnected) document.body.prepend(rail); };

  // ---------- phone tab bar: new icons, Trainers in the middle as the big button
  const bar = () => {
    const b = document.getElementById("oc-tabbar"); if (!b || b.dataset.zen) return; b.dataset.zen = "1";
    const map = { "✦ AstroPhys": "home", "Chapters": "chapters", "Trainers": "trainers", "Look Up": "lookup", "Progress": "progress", "More": "more" };
    const order = ["✦ AstroPhys", "Chapters", "Trainers", "Look Up", "Progress", "More"];
    const as = [...b.querySelectorAll("a")]; as.sort((x, y) => order.indexOf(x.dataset.sec) - order.indexOf(y.dataset.sec)); as.forEach(a => b.append(a));
    const ord2 = ["✦ AstroPhys", "Chapters", "Trainers", "Look Up", "Progress", "More"]; // Trainers sits third: the centre of six
    ord2.forEach(s => { const a = b.querySelector(`a[data-sec="${s}"]`); if (a) b.append(a); });
    for (const a of b.querySelectorAll("a")) {
      const k = map[a.dataset.sec]; const old = a.querySelector("svg"); if (!k || !old) continue;
      const t = document.createElement("span"); t.innerHTML = svg(k, 23); const ns = t.firstChild;
      if (k === "trainers") { const f = document.createElement("span"); f.className = "zfab"; f.append(ns); old.replaceWith(f); } else old.replaceWith(ns);
    }
  };

  // ---------- per page: active section, theme toggle + avatar in the top bar
  const sync = () => {
    mount(); bar();
    const site = document.querySelector('#oc-page .callout[data-callout="site"] .callout-content p');
    let active = site ? ((site.querySelector("strong a") || {}).textContent || "").trim() : "";
    if (location.hash === "#!settings") active = "Settings";
    if (!active) { const h = decodeURIComponent(location.hash || ""); if (h === "" || h === "#" || /^#\/00 Home/.test(h)) active = "✦ AstroPhys"; }
    for (const a of rail.querySelectorAll("a.zr")) a.classList.toggle("is-on", a.dataset.sec === active);
    const tb = document.getElementById("oc-tabbar");
    if (tb && active) for (const a of tb.querySelectorAll("a")) a.classList.toggle("is-on", a.dataset.sec === active || (active === "Settings" && a.dataset.sec === "More"));
    const btns = site && site.querySelector(".oc-appbtns");
    if (btns && !btns.querySelector(".zen-theme")) {
      const t = document.createElement("a"); t.className = "oc-iconbtn zen-theme"; t.href = "#"; t.onclick = e => { e.preventDefault(); e.stopPropagation(); toggle(); };
      btns.prepend(t);
      const av = document.createElement("a"); av.className = "zen-avatar"; av.href = "#/Progress"; av.title = "Your progress"; av.textContent = "✦";
      btns.append(av); paintToggle();
    }
  };
  const start = () => {
    sync();
    const page = document.getElementById("oc-page");
    if (page) new MutationObserver(() => requestAnimationFrame(sync)).observe(page, { childList: true });
    window.addEventListener("hashchange", () => setTimeout(sync, 0));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
