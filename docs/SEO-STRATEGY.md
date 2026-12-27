# SEO strategy

## Public indexation

- Keep canonical public URLs, public images, and approved videos in `sitemap.xml`.
- Keep canonical URLs and `lastmod` values accurate.
- Preserve titles, descriptions, JSON-LD, image metadata, and video fields from the rendered page.
- Keep `llms.txt` and visible public content aligned; do not make unsupported entity claims.

## Hidden layers

- Mode Putride, Cachot, and Égouts pages remain crawlable with `noindex`.
- Keep those pages out of the public sitemap.
- Keep private Ver registries governed by the existing `robots.txt` rule.
- These measures do not make a URL private or enforce access control.

## Checks

- Source tests: `python -X utf8 -m unittest discover -s _outils -p "test_*seo.py"`.
- Rendered build: `python -X utf8 _outils\controle_seo.py _site`.
- Local rendered server: `python -X utf8 _outils\controle_seo.py --base-url <URL>`.

The checker validates site structure, not search-engine indexing decisions.
