# Contributing

Thanks for helping with www.curinga.corsica! The site is plain static HTML/CSS/JS — no build step, no framework — so edits are simple. This guide covers how to change content, translations and styles, and how changes get deployed.

## Getting started

```sh
git clone git@github.com:CuringaCorsica/www.curinga.corsica.git
cd www.curinga.corsica
git checkout -b my-change        # work on a branch, then open a PR (or push to main if you prefer)
python3 -m http.server 8000      # serve locally
# open http://localhost:8000/
```

## Site structure

```
├── index.html                  # page markup; visible text via data-i18n attributes
├── assets/
│   ├── style.css               # all styles (incl. the mobile media query)
│   └── script.js               # translations + language switcher
├── CNAME                       # custom domain for GitHub Pages (www.curinga.corsica)
└── .github/workflows/deploy.yml
```

## Changing text / translations

All visible strings live in the `translations` object at the top of
`assets/script.js`. Each language (`co`, `fr`, `en`) has these keys:

| key        | used for                                              |
|------------|-------------------------------------------------------|
| `langName` | the locale's own name, shown on the selector button (`data-i18n="langName"`) |
| `heading`  | the big heading (`data-i18n="heading"` in the card)   |
| `message`  | the paragraph below it (`data-i18n="message"`)        |
| `footer`   | the footer line (`data-i18n="footer"`)                |
| `title`    | the browser tab title (`<title>`)                     |
| `navLabel` | the `aria-label` of the language selector             |

The `footer` value may contain `{year}`, which is replaced at runtime with the
current year (so the copyright stays up to date automatically).

- **Corsican (`co`) is the default** — the markup in `index.html` ships with the Corsican text so the page is correct even before JS runs.
- Keep the markup's default (`lang="co"`) content in sync with the `co` entry in `script.js`.
- The visitor's language choice is stored in `localStorage` under `lang`.

### Adding a new language

1. Add an option in `index.html` inside `.lang-menu`, e.g. `<li role="none"><button type="button" role="option" data-lang="it" aria-selected="false">Italiano</button></li>`.
2. Add a matching entry in `translations` in `assets/script.js` with all six keys.

### Editing the markup

Change `index.html` for structure/content. Any element whose text should be translated needs a `data-i18n="key"` attribute matching a key in `script.js`; add new keys to **every** language entry.

## Changing styles

Edit `assets/style.css`. Check both desktop and a narrow viewport (~375px) — there is a `@media (max-width: 600px)` block for small screens, and long strings (like the domain in the `h1`) rely on `overflow-wrap` to not overflow.

## Adding new files or pages

Anything not excluded gets deployed to the site root. If you add a **repo-only** file (docs, config), add it to the `--exclude` list in the staging step of `.github/workflows/deploy.yml` — currently `README.md`, `LICENSE`, `CONTRIBUTING.md`, `.gitignore` are excluded.

## Deploying

Deployment is automatic: every push to `main` runs `.github/workflows/deploy.yml`, which stages the static files, uploads them as a Pages artifact and publishes to GitHub Pages (custom domain `www.curinga.corsica`, see `CNAME`). Watch the run under the repo's **Actions** tab. Until the DNS `CNAME` for `www` points at `curingacorsica.github.io`, the site is also visible at `https://curingacorsica.github.io/www.curinga.corsica/`.

## Commit style

Short imperative subject lines, e.g. `Add Italian translation`, `Fix card padding on mobile`. The generated-by trailer is added automatically when committing with the usual tooling.

## Checklist before pushing

- [ ] Page looks right in **all three languages** (Corsu / Français / English)
- [ ] Looks right on mobile (~375px wide) and desktop
- [ ] No browser console errors
- [ ] Repo-only files are excluded from the deploy artifact (see above)
- [ ] Workflow run on `main` is green after pushing
