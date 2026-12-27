# Système visuel

Point d'entrée de la charte visuelle. Il décrit ce qui existe, mesuré le 27/12/2026 ([audit visuel](audits/AUDIT-VISUEL-2026-12-27.md)), et fixe les règles de décision. Il ne remplace pas [ART-DIRECTION.md](ART-DIRECTION.md) ni les instructions par couche de `.github/instructions/`.

Documents liés : [TYPOGRAPHY.md](TYPOGRAPHY.md), [COLOR-SYSTEMS.md](COLOR-SYSTEMS.md), [MOTION-GUIDELINES.md](MOTION-GUIDELINES.md), [IMAGE-DIRECTION.md](IMAGE-DIRECTION.md), [ANTI-SLOP-RULES.md](ANTI-SLOP-RULES.md).

## Principe

Quatre couches, quatre identités. Elles partagent des jetons (`charte.css`) et du code, jamais leur ambiance, leurs images ni leur niveau de révélation.

| Couche | Fonction | Feuilles | Matière dominante | Ce qu'elle ne doit pas devenir |
|---|---|---|---|---|
| Site public | Façade officielle : écouter, voir, contacter, presse | styles en ligne de `index.html`, `_layouts/seo-page.html`, `seo-pages.css`, `style.css`, `albums.css`, `recherche.css`, `charte.css` | Vitrail bleu-violet, cadres bleu nuit, rouge et jaune | Un parchemin, une plaquette de label générique, une copie du Mode Putride |
| Mode Putride | Envers grotesque : bestiaire, archives, discographie étendue | `putride.css`, `putride.js` | Vitrail violet profané, slime vert, objets dérisoires | Une page publique repeinte en violet ; un chaos illisible |
| Égouts | Seuil exploratoire en 3D | `dedale.css`, `egout.css`, `livre.css`, `dedale*.js` | Pierre, voûte gothique, vitraux, lumière verte | Une page de texte ; un jeu à interface générique |
| Cachot | Château de Fengsel, prison et chapelle | `cachot-base.css`, `cachot.css`, `cachot-chateau.css`, `cachot-entete.css`, `cachot.min.css` | Pierre, fer, or, arcs au néon, rouge sang | Un décor de jeu vidéo générique ; une variante du Mode Putride |

## Jetons partagés

Source unique : `charte.css`. Ne pas dupliquer une valeur déjà définie ; ne pas en ajouter sans accord.

- Couleurs : `--c-black`, `--c-white`, `--c-yellow #fc0`, `--c-red #f00`, `--c-green #39ff6e`, `--c-violet #9608f8`, `--c-violet-light #c58bff`, `--c-night #000080`.
- Polices : `--f-title` (Religath, Religath Ligatures, Cinzel, Georgia), `--f-ui` (Bebas Neue, Arial Narrow, Impact).
- Ombres : `--shadow-text`, `--shadow-glow-red`, `--shadow-glow-green`, `--shadow-glow-violet`.
- Liens : `--link-size 1em`, `--link-size-attr .8em`.
- Traits : `--border-thick .5rem` (bandeaux), `--border-thin .2rem` (boutons, cadres).
- Images : `:where(img[width][height]){height:auto}`.

Variables propres aux couches (sans équivalent public) : `--pierre`, `--fer`, `--fer-clair`, `--grain`, `--croix` (`cachot.css`) ; `--or`, `--arc` (`cachot-chateau.css`) ; `--sang`, `--bile` (`putride.css`, `cachot-base.css`).

## Structure observée

- En-tête commun sur ordinateur : arc et blason à gauche, bande centrale `.mid` d'icônes de plateformes (image `entete-milieu-v2.webp` avec liens positionnés en pourcentage), arc à droite. Sur mobile : deux rangées (logo et réseaux, puis navigation).
- Public : fil d'Ariane, titres Religath jaunes, corps dans un cadre bleu, navigation rouge, fond de vitrail bleu-violet.
- Mode Putride : coulure verte sous l'en-tête, étiquettes Bebas vertes, boutons violets, titres Religath en capitales, liens jaunes, liens `a.lk` dans des `dl` sur les fiches, bocal et bouton étoile flottants.
- Cachot : arcs au néon blanc, blason, dégradé rouge et violet, mur de pierre, plan latéral du château en SVG.
- Égouts : scène WebGL plein écran, une seule commande visible (« Couper le son »).

## Règles de décision

1. Partir de la page voisine de même couche et de même fonction. Réutiliser ses classes.
2. Une nouveauté visuelle doit servir une fonction (lire, écouter, comprendre, trouver) ou le récit de la couche. Sinon, ne pas l'ajouter.
3. Varier la composition selon la fonction : une fiche, un essai, une archive et un catalogue ne se composent pas pareil (voir [EDITORIAL-VOICE-MATRIX.md](EDITORIAL-VOICE-MATRIX.md)).
4. Toute retouche se vérifie dans un navigateur réel, sur les trois appareils, avant et après : `python -X utf8 _outils\audit_visuel.py --pages <chemin> --sortie <dossier>`.
5. Une feuille partagée modifiée impose d'incrémenter `?v=N` partout où elle est chargée.

## Points ouverts (audit du 27/12/2026)

- Contraste de `button.btn` sur 7 fiches du bestiaire (3,69:1).
- Crédits photo à 8 px sur les pages Rouen du Mode Putride.
- Bocal flottant du Mode Putride posé sur du texte à l'arrivée (mobile).
- Gabarit public identique pour toutes les fonctions de page.
- Bande `.mid` étirée de 4 % sur ordinateur.

Aucun de ces points n'a été corrigé : décision à prendre par l'artiste et le Directeur artistique.
