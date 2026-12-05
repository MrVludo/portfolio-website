/*
 * Fills every page from window.SITE (content.js).
 *   data-text="name"  -> element text = SITE.name
 *   data-list="x"     -> element children = renderers.x()
 * A list that renders nothing hides its whole <section>.
 */
(() => {
  "use strict";

  const site = window.SITE;
  if (!site) {
    console.error("content.js did not load (window.SITE is missing).");
    return;
  }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === "class") el.className = value;
      else el.setAttribute(key, String(value));
    }
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false || child === "") continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  }

  const isExternal = (href) => /^https?:\/\//.test(href);

  // External links open in a new tab and get a ↗ via CSS (a.ext).
  function link({ text, href }) {
    return isExternal(href)
      ? h("a", { href, class: "ext", target: "_blank", rel: "noopener noreferrer" }, text)
      : h("a", { href }, text);
  }

  // "Moose-counting drone" -> "moose-counting-drone", used as the anchor on projects.html
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const featured = site.projects.filter((p) => p.featured);

  const others = site.projects.filter((p) => !p.featured);

  const row = (years, ...body) =>
    h("li", { class: "row" }, h("span", { class: "row__years" }, years), h("div", null, ...body));

  // Text with optional inline links: "plain" or ["text ", { text, href }, " more text"].
  const richText = (value) =>
    (Array.isArray(value) ? value : [value]).map((part) => (typeof part === "string" ? part : link(part)));

  // One-colour icon (assets/icons/<name>.svg), drawn in the text colour so it follows the scheme.
  // Set as an inline style so the path is relative to the page, not to the stylesheet.
  const icon = (name) => {
    if (!name) return null;
    const el = h("span", { class: "icon", "aria-hidden": "true" });
    el.style.maskImage = el.style.webkitMaskImage = `url("assets/icons/${name}.svg")`;
    return el;
  };

  // Full-colour organisation logo (assets/icons/org/<name>.png). Decorative: the name is next to it.
  const logo = (name) =>
    name ? h("img", { class: "logo", src: `assets/icons/org/${name}.png`, alt: "", width: 16, height: 16 }) : null;

  // An organisation or event name: a link when it has a url, plain text otherwise. Logo first, if any.
  const org = (name, url, logoName) => [logo(logoName), url ? link({ text: name, href: url }) : name];

  // A role with its organisation and an optional one-line note (work, volunteering).
  const job = (e) =>
    row(e.years,
      h("span", { class: "row__title" }, e.role), ", ", org(e.org, e.url, e.logo),
      e.note ? h("p", { class: "row__note" }, richText(e.note)) : null);

  // A skill is "C++" or { name: "C++", details: "…" }.
  const skillName = (s) => (typeof s === "string" ? s : s.name);
  const skillIcon = (s) => icon((site.skillIcons || {})[skillName(s)]);
  const skillDetails = (s) => (typeof s === "string" ? null : s.details || null);

  // Home page: one line per skill group, group name on the left, names on the right.
  // `key` is "main" or "more"; groups with nothing under that key are skipped.
  const skillGroups = (key) =>
    (site.skills || [])
      .filter((g) => (g[key] || []).length)
      .map((g) =>
        h("li", { class: "skills__row" },
          h("span", { class: "skills__group" }, g.group),
          h("ul", { class: "tags" }, g[key].map((s) => h("li", null, skillIcon(s), skillName(s))))));

  // Skills page: every group with all its skills. Skills with details open like a drop-down.
  const skillPageGroups = () =>
    (site.skills || []).map((g) =>
      h("section", null,
        h("h2", null, g.group),
        h("ul", { class: "skill-list" },
          [...(g.main || []), ...(g.more || [])].map((s) =>
            skillDetails(s)
              ? h("li", null, h("details", { class: "skill", open: "" }, h("summary", null, skillIcon(s), skillName(s)), h("p", null, richText(skillDetails(s)))))
              : h("li", { class: "skill skill--plain" }, skillIcon(s), skillName(s))))));

  const renderers = {
    links: () => site.links.map((l) => h("li", null, link(l))),

    experience: () => site.experience.map(job),
    volunteering: () => (site.volunteering || []).map(job),

    "skills-main": () => skillGroups("main"),
    "skills-other": () => skillGroups("more"),
    "skills-other-count": () => [String((site.skills || []).reduce((n, g) => n + (g.more || []).length, 0))],
    "skills-all": skillPageGroups,

    // Education band: one column per school, with its course or exam list in a drop-down.
    education: () =>
      (site.education || []).map((e) =>
        h("article", { class: "col edu" },
          h("h3", null, org(e.school, e.url, e.logo)),
          h("p", null, e.programme),
          h("p", { class: "muted edu__years" }, e.years),
          (e.notes || []).length ? h("ul", { class: "edu__notes" }, e.notes.map((n) => h("li", null, richText(n)))) : null,
          e.list && e.list.items.length
            ? h("details", { class: "details--inline" },
                h("summary", null, `${e.list.title} (${e.list.items.length})`),
                h("ul", { class: "edu__list" },
                  e.list.items.map((c) =>
                    h("li", null,
                      c.url ? link({ text: c.name, href: c.url }) : c.name,
                      c.code ? [" ", h("span", { class: "muted edu__code" }, "· ", c.code)] : null,
                      c.note ? h("p", { class: "row__note" }, richText(c.note)) : null))))
            : null)),

    achievements: () =>
      site.achievements.map((a) => row(a.years, a.text, a.org ? [", ", org(a.org, a.url, a.logo)] : null)),

    // Home page: one line per featured project. The title links to the project itself (url), if it has one.
    "projects-short": () =>
      featured.map((p) =>
        row(p.year,
          p.url
            ? h("a", { class: "row__title ext", href: p.url, target: "_blank", rel: "noopener noreferrer" }, p.title)
            : h("span", { class: "row__title" }, logo(p.logo), p.title),
          h("p", { class: "row__note" }, richText(p.tagline)))),

    // Projects page: featured projects in full.
    "projects-featured": () =>
      featured.map((p) =>
        h("article", { class: "project", id: slug(p.title) },
          h("h2", null, logo(p.logo), p.title),
          h("p", { class: "project__meta" }, p.year, " · ", p.tech),
          h("p", null, richText(p.summary)),
          h("ul", { class: "links" }, p.links.map((l) => h("li", null, link(l)))))),

    // Projects page: everything else, one line each.
    "projects-other": () =>
      others.map((p) =>
        row(p.year, link({ text: p.title, href: p.links[0].href }), h("span", { class: "muted" }, " · ", p.tech))),

    "projects-other-count": () => [String(others.length)]
  };

  for (const el of document.querySelectorAll("[data-text]")) {
    const value = site[el.dataset.text];
    if (value != null) el.textContent = value;
  }

  for (const el of document.querySelectorAll("[data-list]")) {
    const renderer = renderers[el.dataset.list];
    if (!renderer) {
      console.warn(`No renderer for data-list="${el.dataset.list}"`);
      continue;
    }
    const nodes = renderer();
    el.replaceChildren(...nodes);
    if (nodes.length === 0) (el.closest("section, details") || el).hidden = true;
  }

  const photo = document.querySelector("[data-photo]");
  if (photo && site.photo?.src) {
    photo.src = site.photo.src;
    photo.alt = site.photo.alt || "";
    photo.hidden = false;
  }

  // Section links (the bar on phones): jumping to a section also opens its drop-downs.
  for (const a of document.querySelectorAll('.jump a[href^="#"]')) {
    a.addEventListener("click", () => {
      const target = a.hash && document.getElementById(a.hash.slice(1));
      if (target) for (const d of target.querySelectorAll("details")) d.open = true;
    });
  }

  // "Open all / Close all" button for a page of drop-downs.
  // <button data-toggle-all="details.skill"> controls every element matching that selector.
  for (const button of document.querySelectorAll("[data-toggle-all]")) {
    const targets = () => [...document.querySelectorAll(button.dataset.toggleAll)];
    const update = () => {
      const allOpen = targets().every((d) => d.open);
      button.textContent = allOpen ? "Close all" : "Open all";
      button.setAttribute("aria-expanded", String(allOpen));
    };
    button.addEventListener("click", () => {
      const open = !targets().every((d) => d.open);
      for (const d of targets()) d.open = open;
      update();
    });
    for (const d of targets()) d.addEventListener("toggle", update);
    button.hidden = targets().length === 0;
    update();
  }

  // Content is rendered after the browser tried to jump to #anchor; jump again now it exists.
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
