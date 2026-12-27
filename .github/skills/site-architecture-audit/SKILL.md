---
name: site-architecture-audit
description: "Utiliser pour cartographier et auditer l'architecture du site : couches, gabarits, ressources partagées, redirections, exclusions Jekyll, dépendances entre pages et scripts."
---

# Audit d'architecture du site

Référence : `docs/ARCHITECTURE.md`.

## Procédure

1. Construire `_site` avec `python -X utf8 _outils\qualite.py`.
2. Classer chaque page par couche (public, Mode Putride, Égouts, Cachot) et par gabarit (`_layouts/seo-page.html`, `index.html`, pages autonomes).
3. Lister les ressources partagées et leurs versions `?v=N` ; repérer les versions divergentes.
4. Lister les pages-relais de redirection et vérifier leur cible.
5. Vérifier les exclusions de `_config.yml` (`docs/`, `AGENTS.md`, outils) dans `_site`.
6. Rapporter les dépendances fragiles : script chargé par plusieurs couches, CSS non utilisé mais déployé.

## Qualité et limites

- Audit en lecture seule ; aucune réorganisation sans demande.
- Ne pas fusionner les politiques d'accès ou de contenu des couches.
