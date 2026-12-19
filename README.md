# raphaelomotosho.github.io-

The portfolio of **Raphael Omotosho** — software engineer, systems design and solutions architecture.

The site is a CLI-style operator console: a working terminal, live architecture animations,
and a data-driven showcase of every repository on [github.com/romotosho10](https://github.com/romotosho10).

## What is inside

- **Boot sequence** with a skip on click or key press (runs once per session).
- **Hero terminal** — a real command interpreter. Try `help`, `ls repos`, `open lid`, `whoami`, `sudo hire-me`, `theme`, `deploy`.
- **Live system graph** — an SVG hub with packages flowing to `next.js`, `fastapi`, `redis`, `kafka`, `postgres`, `docker` and more, plus a simulated feed (labelled as a simulation).
- **command palette** — open it with `⌘K` / `Ctrl+K`, `/`, or the `>_` button. Same commands, works from any scroll position.
- **About** — profile, animated counters and three engineering principles.
- **Stack** — grouped capabilities, each one backed by a repo on this page.
- **Repos** — all 10 owned repos plus the EARL AI team project. Filter by category, search, open live sites, or press `inspect` for architecture notes.
- **Design review** — three animated architecture case studies (LID, EARL AI, Geodetic Store) with the decisions and trade-offs behind each one.
- **Contact** — email, GitHub and one-click copy.
- **Dark console + paper theme**, keyboard accessible, and respects `prefers-reduced-motion`.

No framework, no build step, no dependencies.

## Files

```
index.html   page structure
styles.css   theme, layout, animations
data.js      all content: repos, stack, case studies, profile
app.js       terminal, palette, graph, filters, modal, animations
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server 5173
```

## Update content

Everything shown about the repos lives in `data.js`. Add or edit one object in
`window.PORTFOLIO.repos` and the card, the filter counts, the `ls repos`
command and the `inspect` modal update together.

## Deploy

Static site on Vercel:

```bash
vercel --prod
```

Vercel serves `index.html` and the static assets directly. No build command is needed.
