# Typographie

État vérifié le 27/12/2026 dans les feuilles et dans le rendu ([audit visuel](audits/AUDIT-VISUEL-2026-12-27.md)). Les règles ci-dessous encadrent les retouches ; elles n'imposent aucune refonte.

## Polices présentes

| Police | Source | Rôle | Couches |
|---|---|---|---|
| Religath | `fonts/RELIGATH-Demo.otf`, `@font-face` avec `unicode-range:U+0000-0151,U+0154-10FFFF` | Titres ; corps du Mode Putride, du Cachot et de certaines pages publiques | Toutes |
| Religath Ligatures | `fonts/RELIGATH-LIGATURES.otf`, `unicode-range:U+0152-0153` | Seulement Œ et œ | Toutes |
| Bebas Neue | Google Fonts | Interface : navigation, étiquettes, boutons | Toutes |
| Cinzel | Google Fonts (`wght@500` ; 500 à 700 au Cachot) | Secours de `--f-title` ; texte de la scène des Égouts | Égouts, Mode Putride, Cachot |
| EB Garamond, UnifrakturCook | Google Fonts, chargées par les pages du Cachot | Bulles de dialogue du Ver au Cachot (`coins.js`, classes `.cn-cachot`, `.cn-p.cn-cachot`) | Cachot |
| system-ui | Système | Relevée par l'audit sur certains contrôles de la page | Égouts |

Les deux `@font-face` Religath sont déclarées ensemble dans `style.css`, `seo-pages.css`, `putride.css`, `cachot-base.css` et `dedale.css`. Les garder ensemble : sans la seconde, « œ » retombe sur Cinzel.

Piles de `charte.css` :

```css
--f-title:"Religath","Religath Ligatures","Cinzel",Georgia,serif;
--f-ui:"Bebas Neue","Arial Narrow",Impact,sans-serif;
```

## Licences

- `RELIGATH-Demo.otf` : le nom évoque une version de démonstration. Aucune licence n'est documentée dans le dépôt. À vérifier par l'artiste avant tout usage commercial (merch, pochettes) ; ne rien supposer.
- Bebas Neue, Cinzel, EB Garamond, UnifrakturCook : polices de Google Fonts sous licence libre de fonderie. Leur chargement contacte `fonts.googleapis.com` ; à mentionner dans la politique de confidentialité si elle évolue.

## Règles par couche

- **Public** : titres en `--f-title`, jaune `#fc0` ; interface en `--f-ui`. Les textes longs doivent rester lisibles sur mobile.
- **Mode Putride** : Religath en capitales pour le corps est un trait d'identité. Le garder pour les textes courts ; pour un texte long, discuter d'une composition en bas de casse avec le Directeur artistique.
- **Égouts** : Cinzel pour le texte de scène, les lettres et le champ de saisie (`dedale.css`), Bebas (`--f-ui`) pour le reste de l'interface. `dedale.css` déclare aussi Religath. La liseuse (`livre.css`) suit son propre style de page.
- **Cachot** : Religath et Bebas, plus EB Garamond et UnifrakturCook dans les bulles du Ver. Aucune de ces deux dernières n'est à exporter vers une autre couche.

## Tailles et lisibilité

- Aucun texte de lecture sous 12 px ; aucune légende ni crédit sous 11 px. L'audit a mesuré des textes de 8 à 10 px : crédits photo `figcaption small` à 8,16 px sur les pages Rouen du Mode Putride, chiffres romains du plan SVG du Cachot à 8,5 px, `span.clip-album a` à 11,2 px sur `/videos/`.
- Cibles tactiles de 24 × 24 px au minimum (WCAG 2.2, critère 2.5.8). Exemples mesurés sous ce seuil : liens `dd a.lk` de 16 px de haut au bestiaire, lien Wikimedia de 92 × 10 px.
- `h1` public de référence (README) : Religath 49,94 px, `#fc0`, centré sur noir.

## Typographie française

- Espace insécable avant `:`, `;`, `!`, `?`, `»` et après `«`.
- Ligatures Œ et œ conservées (cœur, œuvre, Œdipe), jamais remplacées par « oe ».
- Apostrophe typographique ’ dans le texte visible ; l'apostrophe droite reste acceptable dans le code et les attributs.
- Les capitales gardent leurs accents (É, À, Ç).
- Détail des règles de rédaction : [EDITORIAL-STYLE-GUIDE.md](EDITORIAL-STYLE-GUIDE.md).

## Interdits

- Toute nouvelle police sans licence vérifiée et sans accord de l'artiste.
- Une police neutre (Inter, Roboto, Arial seule) pour un titre.
- Un paragraphe long entièrement en Bebas Neue.
- Un mélange des polices propres à une couche (UnifrakturCook du Cachot, par exemple) dans une autre couche.
