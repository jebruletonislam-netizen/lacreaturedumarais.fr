---
name: music-seo
description: "Use when changing discoverability, metadata, credits, or structured data for artist, album, song, or video pages. Also covers music metadata (music-metadata): titles, track numbers, durations, ISRC-like identifiers, release dates and platform links."
---

# SEO musical

## Procédure

1. Verify artist, release, title, date, credits, links, and artwork against existing source pages.
2. Keep album, track, video, lyrics, press, and platform references consistent.
3. Use the existing SEO page layout and structured-data fields; do not duplicate canonical URLs.
4. Update the public sitemap and accurate `lastmod` only when the public page changes.
5. Run SEO source tests and inspect the rendered output.

## Métadonnées musicales

- Source de vérité : JSON-LD `MusicAlbum` et `MusicRecording` des pages `discographie/` (`numTracks`, `duration`, `datePublished`, ancres `#titre-N`, `sameAs`).
- Comparer avec le texte visible, le miroir `mode-putride/discographie/`, `presse/index.html` et `llms.txt`.
- Un identifiant de plateforme ou une durée absents restent absents ; signaler plutôt qu'estimer.

## Qualité et limites

- Do not invent release dates, credits, platform links, or identifiers.
- Keep hidden catalog content out of public metadata and sitemap.
- Follow embargo rules for unreleased music; do not reveal protected material.
