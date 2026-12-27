---
name: typographic-art-direction
description: "Utiliser pour choisir, vérifier ou corriger polices, tailles, graisses, capitales, ligatures et typographie française dans une couche du site. Couvre Religath, Religath Ligatures, Cinzel, Bebas Neue et les piles de secours."
---

# Direction typographique

## Repères vérifiés

- `charte.css` : `--f-title` = Religath, Religath Ligatures, Cinzel, Georgia ; `--f-ui` = Bebas Neue, Arial Narrow, Impact.
- `fonts/RELIGATH-Demo.otf` couvre U+0000-0151 et U+0154-10FFFF ; `fonts/RELIGATH-LIGATURES.otf` couvre seulement Œ et œ (U+0152-0153). Les deux `@font-face` doivent rester ensemble.
- Bebas Neue et Cinzel viennent de Google Fonts.
- Détail : `docs/TYPOGRAPHY.md`.

## Procédure

1. Lire les `@font-face` et `font-family` de la feuille de la couche, pas seulement `charte.css`.
2. Mesurer en rendu : `_outils/audit_visuel.py` relève les polices chargées et les styles calculés de `body`, `h1`, `h2`, `p`, `a` et `nav a`.
3. Vérifier que chaque police attendue a le statut `loaded`, que la police de secours ne casse pas la mise en page et que Œ/œ s'affichent.
4. Vérifier la typographie française : espaces insécables, guillemets « », apostrophe ’, capitales accentuées.
5. Ajuster tailles et interlignes par couche, sans changer de famille.

## Qualité et limites

- Aucune nouvelle police sans licence vérifiée et accord. La licence de Religath Demo n'est pas documentée dans le dépôt : la signaler, ne pas la supposer.
- Ne pas composer de longs paragraphes en Bebas Neue sur le site public.
- Le Putride peut employer des capitales continues ; vérifier seulement la lisibilité.
