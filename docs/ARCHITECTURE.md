# Architecture

## Sources

- The site is generated with Jekyll and published through GitHub Pages.
- Normal public pages use `_layouts/seo-page.html` where applicable.
- `index.html`, `albums/`, `discographie/`, `nouvelles/`, `presse/`, `videos/`, and related folders hold public content.
- `mode-putride/` and `cachot/` are separate hidden layers. `egouts/` is the exploratory 3D entrance.
- Shared behavior lives in root CSS and JavaScript files; `charte.css` defines shared design tokens.
- `_outils/` contains Python generators and tests. `_ver-worker/` contains the separate Ver worker.

## Quality and release

- In VS Code, run **LCDM: contrôle complet** from **Tasks: Run Task**. It runs the source checks, Jekyll build, SEO and internal link checks, visual navigation comparisons and browser journeys. Lighthouse is a separate task for a chosen URL.
- `python -X utf8 _outils\qualite.py` builds `_site` with `--future` and checks the result without publishing. Windows uses RubyInstaller + Devkit under `%LOCALAPPDATA%\LCDM\Ruby33` or Jekyll on `PATH`. Install Jekyll 4.4.1 in that Ruby environment. No Docker or global PATH edit is required.
- Local browser tests use Playwright for Python, Pillow and Edge. `EGOUTS_BASE_URL=local` starts a temporary loopback server for the tests only. An explicit preview URL is also accepted. The consent test simulates the service on the same HTTPS origin; it does not test the deployed service or CORS.
- `test_navigation.py` compares the homepage and public template navigation against Git `HEAD` at 390 × 844 and 1440 × 900. A size change or a per-channel difference above 6 fails the test and saves both images in a temporary folder. `LCDM_REFERENCE` selects a reviewed Git reference. This is not a full-site screenshot comparison.
- `python -X utf8 _outils\audit_visuel.py` serves `_site` locally and captures every page in Edge at 1440 × 900, 820 × 1180 and 390 × 844. It measures overflow, overlaps, contrast, small text, tap targets, infinite animations, images, console errors and blocked third-party requests. Output goes to `_audits/visuel/` (ignored by Git, because it contains hidden layers). `--pages /a/,/b/` rewrites `mesures-<device>.json`; use `--sortie <folder>` for a partial run. `--self-test` checks the tool itself. Build `_site` with `qualite.py` first.
- `python -X utf8 _outils\verif_lore.py [files.md]` checks that every « quote » and entity name in the lore graph appears within three lines of its cited `path:line` source. Default input: `docs/lore-graph/*.md`; also pass `docs/LORE-GRAPH.md` and `docs/audits/LORE-CONTRADICTIONS.md`. Rows without a quote are only checked for file existence. `--self-test` checks the tool itself.
- The local pre-commit hook checks a temporary export of the Git index. It selects browser tests and a build based on the staged paths. On a new clone, inspect existing hooks first. If none are in use, enable it with `git config --local core.hooksPath _outils/hooks`. Include the new tools and tests in the first commit. `git hook run pre-commit` runs the check without committing. On a release branch, set `LCDM_AS_OF` to the release date (Paris, ISO): its SEO check then uses `--as-of`, as the release CI does.
- `.github/workflows/jekyll-docker.yml` checks source files, browser journeys and navigation against the first parent in Chromium. It builds with Docker and verifies SEO, links and the exclusion of `docs/`. The scheduled release workflow also checks the generated links and excludes internal documentation before publication.

## Copilot connections

Open a new Copilot chat after changing `.mcp.json`. The project provides `context7` for public documentation, `github` for read-only repository queries, `playwright` and `devtools-edge` for isolated headless sessions. The last two run through `_outils/mcp-navigateur.mjs` on Windows with Node.js and its bundled npm. The bridge filters discovery and rejects non-listed tool calls. It does not control servers installed separately by the user.

Use `devtools-edge` for this workspace. It runs Chrome DevTools MCP with the signed Microsoft Edge executable, not the separate Chrome-only plugin. Only Google Chrome and Chrome for Testing have upstream support. Do not send project files, secrets or private queries to Context7.

## Boundaries

The normal site, Mode Putride, Égouts, and Cachot have different audiences, indexing rules, and visual identities. Keep shared code shared, but never merge their access or content policies.

The `docs/` directory is excluded from Jekyll output. It stores project references, not visitor pages.
