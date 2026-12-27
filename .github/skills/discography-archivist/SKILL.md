---
name: discography-archivist
description: "Utiliser pour vérifier ou documenter la discographie : albums, singles, titres, numéros de piste, durées, dates, pochettes, clips, liens de plateformes, versions publique et Mode Putride."
---

# Archiviste de la discographie

## Sources

- Pages publiques : `discographie/<album>/index.html` (JSON-LD `MusicAlbum`, `numTracks`, `datePublished`, ancres `#titre-N`).
- Synthèse : `presse/index.html`, `llms.txt`.
- Miroir : `mode-putride/discographie/` (mêmes albums, mêmes titres, mêmes paroles ; seuls les textes de présentation changent).
- Clips : `video/`, `videos/`, `_data/clip_galleries.yml`.

## Procédure

1. Construire la liste à partir du JSON-LD, puis la comparer au texte visible et au miroir Putride.
2. Vérifier titres au caractère près, ordre des pistes, dates et liens de plateformes.
3. Signaler tout écart entre pages, sans corriger sans demande.

## Qualité et limites

- Ne jamais inventer une durée, un crédit ou un identifiant de plateforme.
- Les titres non sortis restent sous embargo (`_outils/paroles.py`).
