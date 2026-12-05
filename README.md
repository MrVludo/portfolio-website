# portfolio-website

Personal portfolio of Vladimir Osmekhin. Plain HTML, CSS and JavaScript, no dependencies.

```
index.html             home: intro, links, work, volunteering, projects, skills, achievements, education
projects.html          best projects in full + "Other projects" (collapsed)
skills.html            every skill, with details in drop-downs
assets/js/content.js   ALL text and links. Edit this.
assets/js/render.js    puts content.js into the pages
assets/css/tokens.css  colour scheme, font, sizes
assets/css/style.css   layout; reads only the tokens
tools/serve.js         local server (npm start)
tools/build.js         copies the site into dist/ for hosting (npm run build)
render.yaml            Render deploy settings
```

## Run locally

```
npm start
```

Opens on http://localhost:8080/ and prints the address other devices on the same network can use.

## Common changes

- **Text, links, jobs, achievements, education:** `content.js`.
- **Links inside descriptions:** write the description as a list of pieces: `["Built at ", { text: "Arivin", href: "https://…" }, "."]`. Addresses used in several places are in `LINK` at the top of `content.js`.
- **Which projects are "best":** `featured: true` shows a project on the home page and at the top of the projects page. `featured: false` puts it under "Other projects".
- **Skill details:** write a skill as `{ name: "C++", details: "…" }` and it gets a drop-down on the skills page.
- **Hide a section:** empty its list in `content.js`.
- **Colour scheme:** change the `@import` line at the top of `assets/css/tokens.css` to one of the files in `assets/css/schemes/` (harvest, olive, cherry, linen, ember, dusk). Each scheme is seven `light-dark(day, night)` colours; copy one to make your own.
- **Font:** `--f-text` in `tokens.css` + the Google Fonts `<link>` in the HTML files.
- **Section headings and order:** the HTML files.
- **New page:** put `page.html` in the project root. It is published automatically. For the short address `/page`, copy the `projects` block under `routes:` in `render.yaml` and change the names; the build stops with a message if you forget.
- **New folder besides `assets/`:** add it to the copy list in `tools/build.js`.

Text from `content.js` is always inserted as plain text, so it can't break the markup.

## Deploy on Render

1. On Render: **New → Blueprint**, pick this repository. It reads `render.yaml` and creates a free static site.
2. Every push to `main` redeploys automatically.

Render runs `npm run build` and publishes only `dist/` (the pages and `assets/`), so the README, tools and git history are never online.
