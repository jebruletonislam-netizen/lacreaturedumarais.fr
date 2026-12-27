# Direction des images

Inventaire du 27/12/2026 et règles de choix. Procédure d'ajout, de crédit et de redimensionnement : compétence `media-library` (`.github/skills/media-library/SKILL.md`).

## Fonds existants

| Dossier | Contenu | Formats | Couche |
|---|---|---|---|
| `images/` (racine) | Pochettes (`pochette-*.webp`/`.jpg`), photos de séances (ange noir dans Rouen, côte Sainte-Catherine) avec vignettes `*.th.webp`, en-têtes (`entete-creature-v4.webp`, `entete-milieu-v2.webp` 1700 × 479), logos (`logo-pp-blanc.webp`, `logo-ppp-entete.webp`) | 126 WebP, 86 JPG, 7 PNG | Public et partagé |
| `images/apercu/` | Aperçus | 8 JPG | Partagé |
| `images/infolettre/` | Visuels de l'infolettre | 6 PNG, 1 JPG | Infolettre |
| `images/rouen/` | Photographies et gravures de Rouen, crédits Wikimedia Commons (CC BY-SA ou domaine public) | 58 WebP | Mode Putride |
| `images/putride/` (+ `dossiers/`) | Bestiaire, archives, discographie étendue, détourages | 590 WebP, 547 JPG, 3 PNG | Mode Putride |
| `images/retard-tinables/` | Archives du groupe | 15 JPG, 15 WebP | Mode Putride |
| `images/cachot/` | Matières (`mur.webp`, `grain.webp`), décors, plans | 47 WebP, 8 SVG | Cachot |

Les Égouts reposent sur la scène 3D (`dedale-3d.js`, `egouts/vendor/`), pas sur des photographies.

## Ce que doit montrer une image

- **Public** : l'artiste, les pochettes, les clips, la presse. Image documentaire ou officielle, sans élément des couches cachées.
- **Mode Putride** : grotesque, détournement, archive compromettante, Rouen gothique (cathédrale, Saint-Maclou, Aître Saint-Maclou et sa danse macabre, Saint-Ouen, place du Vieux-Marché). La gravure ancienne y côtoie la photo de téléphone : le contraste fait partie du ton.
- **Égouts** : pierre, voûte, vitrail, eau, lumière verte. Rendu 3D, pas de photographie plaquée.
- **Cachot** : pierre, fer, or, chapelle, documents de prison et de gazette. Matières photographiques sombres et grain.

## Critères de choix

1. L'image vient du projet ou d'une source dont le droit est vérifié et crédité. Aucune banque d'images ni illustration générique.
2. Un point focal par composition. Une image d'ambiance ne concurrence pas une image documentaire.
3. La lumière de l'image s'accorde avec la couche : vitrail et néon au public, slime et violet au Mode Putride, torche et pierre au Cachot.
4. Le recadrage mobile garde le sujet. Vérifier avec `_outils/audit_visuel.py` sur 390 × 844.
5. Pas d'agrandissement au-delà de la taille native (constat V7 : deux images de `patrick-servanin` et une vignette YouTube `hqdefault`).
6. Texte alternatif qui décrit ce que l'image apporte, pas son fichier.
7. Dimensions `width` et `height` explicites ; `loading="lazy"` sous la ligne de flottaison.

## Crédits

- Format observé sur `/mode-putride/bestiaire/rouen/` : `<figcaption>` puis `<small>Photo : auteur, licence · lien Wikimedia Commons</small>`.
- Le crédit doit rester lisible : il est aujourd'hui à 8,16 px (constat V2). Un crédit illisible ne remplit plus l'obligation d'attribution de la licence CC BY-SA.
- Ne jamais inventer un auteur, une date, une licence ni une provenance. En cas de doute, signaler.

## Interdits

- Image d'une couche cachée dans une page publique, une métadonnée `og:image` publique ou le sitemap.
- Image générée ou de banque d'images présentée comme un document d'archive.
- Suppression, renommage ou recompression d'un original sans accord.
- Personne réelle identifiable ajoutée au bestiaire sans validation de l'artiste (voir R7 de l'[audit rédactionnel](audits/AUDIT-REDACTIONNEL-2026-12-27.md)).
