---
name: visual-storytelling
description: "Utiliser pour concevoir ou évaluer la manière dont images, ordre des sections, transitions et indices visuels racontent l'univers d'une page à l'autre, du site public au Mode Putride, aux Égouts et au Cachot, sans dévoiler trop tôt."
---

# Récit visuel

## Procédure

1. Établir le parcours réel du visiteur : entrées, liens, verrous et redirections (voir `docs/ARG-MECHANICS.md`, sans solution).
2. Pour chaque étape, noter ce que l'image montre, ce qu'elle cache et le niveau de révélation de la couche.
3. Vérifier que l'ordre des sections suit le récit : un point focal, puis le détail, puis la sortie.
4. Contrôler les légendes, `alt` et titres : ils décrivent sans divulgâcher.
5. Capturer les étapes avec `_outils/audit_visuel.py` et lire la suite des planches comme un storyboard.

## Qualité et limites

- Une image du Cachot ou des Égouts ne passe jamais dans une page publique ni dans ses métadonnées.
- Ne pas ajouter d'image pour illustrer un récit qui n'existe pas dans les sources.
- Coordonner tout indice visuel nouveau avec `arg-architect` et `foreshadowing-audit`.
