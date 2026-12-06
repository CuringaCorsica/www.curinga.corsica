# www.curinga.corsica

*Situ in custruzzione — Site en construction — Site under construction*

The family website for the **curinga.corsica** domain. For now it is a single
"under construction" page, available in **Corsican (default)**, **French** and
**English** (switcher in the top-right corner; the choice is remembered in
`localStorage`).

- Live at: <https://www.curinga.corsica/> (custom domain)
- Also at: <https://curingacorsica.github.io/www.curinga.corsica/> (redirects to the custom domain)

## How it works

The site is static — `index.html` plus `assets/style.css` and
`assets/script.js` — no build step, no dependencies. It is deployed to **GitHub Pages** by the
[`Deploy site to GitHub Pages`](.github/workflows/deploy.yml) workflow, which
runs on every push to `main` (or manually via *workflow_dispatch*):

```
push to main → stage static files → upload Pages artifact → deploy to github-pages
```

The [`CNAME`](CNAME) file binds the Pages site to `www.curinga.corsica`. For
this to resolve, the `www` DNS record at the registrar must be a
`CNAME → curingacorsica.github.io`; GitHub then serves the site and provisions
the HTTPS certificate automatically (Enforce HTTPS in *Settings → Pages*).

## Repository layout

```
├── index.html                  # page markup; text switched via data-i18n attributes
├── assets/
│   ├── style.css               # styles
│   └── script.js               # i18n strings + language switcher
├── CNAME                       # custom domain for GitHub Pages
├── .github/workflows/deploy.yml # Pages deployment workflow
├── README.md                   # this file (not deployed)
├── CONTRIBUTING.md             # how to edit the site (not deployed)
├── LICENSE                     # MIT (not deployed)
└── .gitignore
```

Repo-only files (`README.md`, `CONTRIBUTING.md`, `LICENSE`, `.gitignore`) are
excluded from the deployed artifact by the workflow's staging step.

## Run locally

Any static file server works, e.g.:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Editing the page

All text lives in the `translations` object in `assets/script.js` — one entry
per language (`co`, `fr`, `en`) with `langName`, `heading`, `message`,
`footer`, `title` and `navLabel` keys. Corsican (`co`) is the default. Commit to `main` and push;
the site redeploys automatically.

## Contributing

See [**CONTRIBUTING.md**](CONTRIBUTING.md) for the full guide: how to run the
site locally, change translations (including adding a new language), edit
styles, add files, and what happens on deploy.
