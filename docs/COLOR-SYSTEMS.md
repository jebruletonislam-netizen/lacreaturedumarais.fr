# Systèmes de couleurs

Valeurs relevées dans les feuilles le 27/12/2026. Contrastes calculés selon la formule WCAG 2.x (luminance relative), arrondis au centième.

## Jetons partagés (`charte.css`)

| Jeton | Valeur | Rôle déclaré | Sur noir | Remarque |
|---|---|---|---|---|
| `--c-yellow` | `#fc0` | Liens, titres, survol | 13,89:1 | Couleur commune aux couches |
| `--c-red` | `#f00` | Public : bordures, boutons, accent | 5,25:1 | 4,00:1 sur bleu nuit : réservé aux grands textes et aux traits |
| `--c-green` | `#39ff6e` | Mode Putride : bordures, accent | 15,70:1 | |
| `--c-violet` | `#9608f8` | Mode Putride : titres, piliers, logos | 3,69:1 | Insuffisant pour un texte courant ; acceptable pour un grand titre ou un aplat |
| `--c-violet-light` | `#c58bff` | Mode Putride : texte violet lisible | 8,51:1 | Préférer ce jeton pour du texte violet |
| `--c-night` | `#000080` | Public : fond de texte | — | Blanc dessus : 16,01:1 ; jaune : 10,59:1 |

Le constat V1 de l'audit (`button.btn` à 3,69:1 sur sept fiches du bestiaire) correspond exactement au couple `#9608f8` sur noir.

## Palettes par couche

### Site public

- Fond noir, cadres bleu nuit translucides (`rgba(0,0,128,.5)` à `.65`), texte blanc, titres et liens jaunes, accents rouges.
- `style.css` définit `--red:#800000` (bordeaux), `--blue:#000080` et `--yel:#ffcc00`.
- Pas de vert néon ni de violet en accent : ils appartiennent au Mode Putride.

### Mode Putride

- Fond calculé `rgb(11,0,22)` ; teintes `#0e001c`, `rgba(8,0,18,.84)`.
- Texte lavande `#e8dcff` (15,56:1 sur `#0e001c`), liens jaunes, accents vert `#39ff6e` et vert acide `#c6ff3c`, violet `#9608f8` et `rgba(122,45,214,.9)`, rouge sang `#ff1736` (variable `--sang`) et jaune bile `#ffcc00` (`--bile`) dans les portes `.gate`.
- Le violet saturé reste un aplat ou un titre. Le texte courant violet passe par `--c-violet-light`.

### Égouts

- Pierre sombre et verdâtre (`#070909`, `#090b0a`, `#101313`, `#111514`), gris pierre `#9aa19b` et `#b0b6af`, vert mousse `#7fd13a` et `#2c7a1c` (`egout.css`).
- Lumière chaude `#ffdf9e` et jaune `#fc0` pour les lettres (`dedale.css`).
- Liseuse : papier vert-de-gris `#c9d992`, encre `#1b2622` et `#2c3a36` (`livre.css`).

### Cachot

- Noirs profonds (`#030303`, `#050505`, `#070707`, fond calculé `rgb(6,6,6)`), blanc des arcs au néon, gris `#d9d9d9` et `#ececec`.
- Rouge cachot `#ff1736` (5,43:1 sur noir), `#c8001a`, `#ff2a3c` ; or `#e8b923` (11,40:1), crème `#fff1b8` (`cachot-chateau.css`) ; violet très sombre `#2b0a48` dans l'en-tête.
- Variables de matière : `--pierre` (`images/cachot/mur.webp`), `--grain` (`images/cachot/grain.webp`), `--fer:#1c1c1c`, `--fer-clair:#3a3a3a`, `--or:#e8b923`, `--sang`.
- Bulles du Ver au Cachot (`coins.js`) : `--c:#ff1736`, `--c2:#ffe23f`, texte `#ffe9a8`.

## Règles

1. Texte courant : contraste d'au moins 4,5:1. Grand texte (24 px, ou 18,66 px gras) et composants d'interface : au moins 3:1.
2. Une couleur d'accent appartient à sa couche. Le vert néon et le violet ne passent pas dans le public ; le jaune `#fc0` est le seul accent commun.
3. Un dégradé doit représenter une lumière (vitrail, torche, néon), une matière (pierre, slime, sang) ou une profondeur. Sinon, aplat.
4. Ne pas ajouter de valeur proche d'un jeton existant : utiliser le jeton.
5. Après tout changement de couleur, refaire la mesure : `python -X utf8 _outils\audit_visuel.py --pages <chemin> --sortie <dossier>` relève les contrastes faibles par élément.

## Points ouverts

- V1 : `button.btn` à 3,69:1 sur sept fiches du bestiaire.
- V6 : un lien à 4,16:1 sur `/mode-putride/territoire/`.

Aucun n'a été corrigé.
