# Audit visuel — 27 décembre 2026

Première phase : constat seulement. Aucune page, aucun CSS, aucun texte n'a été modifié.

## Méthode

- Outil : [`_outils/audit_visuel.py`](../../_outils/audit_visuel.py), Playwright Python sur Edge (`channel='msedge'`), rendu Jekyll local `_site` construit par `_outils/qualite.py`.
- Appareils : ordinateur 1440 × 900, tablette 820 × 1180 (tactile), mobile 390 × 844 (tactile).
- Périmètre : 100 pages HTML de `_site` (35 publiques, 56 Mode Putride, 8 Cachot, 1 Égouts), soit 300 captures pleine page (coupées à 8 000 px).
- Couches cachées : le contexte de navigation reçoit l'état « visiteur avancé » déjà utilisé par `test_navigation.py` et `test_ver.py` (constante `ETAT_AVANCE`). Aucune réponse d'énigme n'est saisie ; sans cet état, les pages putrides renvoient vers `/egouts/`.
- Réseau : les pages sont servies depuis `_site`. Seuls les tiers nécessaires au rendu passent (Google Fonts, vignettes YouTube, Leaflet et tuiles OpenStreetMap). Sont bloqués et donc **non vérifiés** : lecteurs YouTube (`youtube.com`, `youtube-nocookie.com`), Genius, Instagram, Cloudflare Insights. Les rectangles gris (nuage) ou blancs à la place des lecteurs viennent de ce blocage, pas du site.
- Mesures par page : débordement horizontal, débordements et chevauchements d'éléments, éléments masqués, contrastes (texte sur fond uni), cibles tactiles < 24 px, textes < 12 px, polices chargées, images cassées, agrandies, déformées ou sans `alt`, animations infinies, erreurs console, requêtes 4xx, `h1`, `lang`, focus visible au clavier (3 × Tab), comportement en mouvement réduit.
- Auto-contrôle : `python -X utf8 _outils\audit_visuel.py --self-test` réussi (page piège, repli 404, fichier à nom encodé).

### Artefacts de l'outil corrigés avant conclusion

1. Les URL d'images contenant espaces ou accents n'étaient pas décodées : faux 404. Correction (`unquote`), 6 pages ré-auditées. Résultat : 0 image cassée.
2. L'état avancé levait une erreur `sessionStorage` dans les iframes tierces : fausses erreurs console sur 20 pages. Correction (`try … catch`), pages ré-auditées. Résultat : 0 erreur console.

### Ce qui a réellement été regardé

Toutes les pages ont été capturées et mesurées automatiquement. L'examen à l'œil (lecture d'image) n'a porté que sur :

- planches : public ordinateur 1, public mobile 1, putride ordinateur 1, putride mobile 2, cachot ordinateur 1, égouts mobile 1 (haut de page de chaque vignette) ;
- captures : accueil ordinateur (pleine page), `/faq/` mobile, `/video/clip-la-chute/` mobile, `/mode-putride/discographie/` mobile (zoom), `/mode-putride/in-odium-fidei/` mobile (2 400 premiers px), `/cachot/archives/` ordinateur (1 400 premiers px).

Les autres planches (tablette, public 2, putride 1 et 3 sur mobile…) et captures n'ont pas été examinées à l'œil. Les constats qui en dépendent sont marqués « mesuré, non vu ».

Les captures et planches restent locales dans `_audits/visuel/` (ignoré par Git) : elles montrent les couches cachées et ne doivent pas être publiées. Les liens ci-dessous ne fonctionnent donc que sur un poste où l'audit a été lancé.

## Synthèse chiffrée

| Couche | Pages | Défilement horizontal | Polices en échec | Images cassées | Erreurs console | Requêtes 4xx | `h1`/`lang` incorrects |
|---|---|---|---|---|---|---|---|
| Public | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Mode Putride | 56 | 0 | 0 | 0 | 0 | 0 | 0 |
| Cachot | 8 | 0 | 0 | 0 | 0 | 0 | 0 |
| Égouts | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

Focus clavier visible sur toutes les pages (ordinateur). En `prefers-reduced-motion: reduce`, aucune animation infinie ne subsiste ; le Cachot garde 3 à 7 animations finies.

## Identités des couches (vu)

| Couche | Fond `body` mesuré | Polices dominantes mesurées | Constat visuel |
|---|---|---|---|
| Public | `rgb(0, 0, 0)` | Bebas Neue, Religath | Fond de vitrail bleu-violet, cadre bleu, titres Religath jaunes, navigation rouge à gauche (ordinateur), pied de page néon. Gabarit identique sur toutes les pages. |
| Mode Putride | `rgb(11, 0, 22)` | Religath 16 px, Bebas Neue | Vitrail violet sombre, coulure verte sous l'en-tête, étiquettes Bebas vertes, boutons violets, corps Religath en capitales, liens jaunes, objets flottants (bocal, bouton étoile). |
| Cachot | `rgb(6, 6, 6)` | Religath, Bebas Neue | Arcs gothiques au néon blanc, blason, dégradé rouge sang et violet, mur de pierre, plan latéral du château, étiquettes rouges. |
| Égouts | `rgb(0, 0, 0)` | Bebas Neue, Cinzel, system-ui | Voûte gothique en 3D, vitraux, lumière bleue, chemin vert lumineux, commande « Couper le son » en Cinzel. |

Les quatre identités sont nettement distinctes. Aucune ne ressemble à une interface générique de SaaS.

Planches : [public ordinateur](../../_audits/visuel/planches/public-ordinateur-1.jpg), [putride mobile](../../_audits/visuel/planches/putride-mobile-2.jpg), [cachot ordinateur](../../_audits/visuel/planches/cachot-ordinateur-1.jpg), [égouts mobile](../../_audits/visuel/planches/egouts-mobile-1.jpg).

## P1 — à traiter en premier

### V1. Contraste insuffisant des boutons du bestiaire (mesuré, non vu)

`button.btn` à 3,69:1 (seuil AA 4,5:1 pour ce corps de texte) sur 7 fiches, mobile et ordinateur : `christophe-chevanne`, `createur`, `herve-martin`, `jean-marie-gomis`, `pacificsound3003`, `patrick-servanin`, `thierry-haye` (`/mode-putride/bestiaire/…`). À confirmer à l'œil : la mesure lit la couleur de fond calculée, pas l'image éventuelle derrière.

### V2. Textes de 8 à 10 px

- `/mode-putride/bestiaire/rouen/` (ordinateur, mesuré) : 48 éléments < 12 px, dont les crédits photo (`figcaption small`, 8,16 px ; lien « Wikimedia Commons » de 92 × 10 px) et les légendes (9,6 px). Mêmes motifs sur `saints-de-rouen` (20).
- `/cachot/archives/` (ordinateur, vu) : 42 éléments, surtout les numéros romains du plan SVG (8,5 px en unités SVG ; taille réelle à confirmer) et la légende du plan latéral, petite à l'œil sur la capture.
- `/mode-putride/discographie/gemissements/` (13) et `christophe-chevanne` (11) : mesuré, non vu.

Les crédits de licence doivent rester lisibles : c'est aussi une obligation CC BY-SA.

## P2 — défauts réels ou probables, impact modéré

### V3. Objets flottants du Mode Putride sur le texte (vu)

Sur `/mode-putride/discographie/` mobile, le bocal dessiné par `putride.js` (objet `cro`) recouvre un mot du paragraphe d'introduction (« pendant … tu navigues »). Sur `in-odium-fidei`, il recouvre la pochette. Sur ordinateur, `button.cro-btn` masque un lien `a.lk` sur `ephebelle` et `ephebito` (mesuré). L'objet est interactif et voulu : la question est son point d'arrêt initial, pas sa présence.

### V4. Cibles tactiles sous 24 px (mesuré, partiellement vu)

Pages publiques : 27 sur 35 ; putrides : 17 à 20. Exemples relevés sur mobile :

- `/videos/` : liens d'album `span.clip-album a` de 62 × 15 px en 11,2 px ; titres `h3 a` de 23 px de haut ;
- `/discographie/confiteor/` : fil d'Ariane 21 px, `a.clip-link` « Clip ▶ » 48 × 18 px dans un `summary`, liens précédent/suivant 19 px ;
- bestiaire putride : listes `dd a.lk` de 16 px de haut (`retard-tinables` 11, `createur` 8, `ephebus` 8).

Le WCAG 2.5.8 exempte les liens dans une phrase et les cibles assez espacées : une partie de ces cas est conforme. Les `clip-link` dans un `summary` et les fils d'Ariane ne le sont probablement pas.

### V5. Longs textes en capitales (vu)

Biographie, albums, corps putride et Cachot composent des paragraphes entiers en capitales Religath. C'est un trait d'identité, pas un défaut automatique ; mais sur mobile, le long texte de `/video/clip-la-chute/` (vu) se lit difficilement. À arbitrer par la direction artistique : garder les capitales pour les textes courts, ou prévoir une composition en bas de casse pour les textes longs.

### V6. Contraste d'un lien du Territoire (mesuré, non vu)

`/mode-putride/territoire/` : un lien `a` à 4,16:1 (mobile et ordinateur).

### V7. Images agrandies au-delà de leur taille native (mesuré, non vu)

`/images/putride/bg-rt-patrick-servanin.webp` et `cut-rt-patrick-servanin.webp` (`patrick-servanin`), une vignette YouTube `hqdefault` sur `mauvaises-nouvelles-des-enfers-1`. Risque de flou.

## P3 — finitions et choix à arbitrer

- **V8. Bande centrale d'en-tête étirée de 4 %** (ordinateur, public et putride) : `.mid` mesure 42,32 × 11,45 rem (rapport 3,70) pour une image de 1700 × 479 (rapport 3,55), avec `width:100%; height:100%` (`index.html:255-256`, `putride.css:26-27`, `cachot-base.css:28-29`). Peu visible ; les liens sont placés en pourcentage sur cette bande.
- **V9. Gabarit public uniforme** (vu) : toutes les pages publiques partagent le même cadre ; seul le contenu change. Les pages éditoriales (biographie, presse, albums) gagneraient une mise en page propre à leur fonction.
- **V10. Fiches du bestiaire répétitives** (vu) : photo, titre, liste, longs textes, dans le même ordre sur chaque fiche.
- **V11. En-tête mobile public** (vu) : deux rangées (logo et réseaux, puis icônes) occupent environ 130 px sur 844.
- **V12. Animations infinies nombreuses au Cachot** (mesuré) : 57 à 127 par page (`cr-vacille`, `ce-fum`, `pas-*`, `pl-pouls`…), 127 sur `/cachot/kavod-tinkiwizkhi/respects/`. Le mouvement réduit est respecté ; le coût en batterie et en processeur sur mobile n'a pas été mesuré. Putride : `ver-tic` sur chaque page, 15 animations sur `territoire`, 7 sur `archives`.
- **V13. Captures coupées à 8 000 px** : quelques pages longues ne sont pas vues en entier.

## Faux positifs écartés

- `/faq/` et `/video/clip-la-chute/` : 8 chevauchements « p / p » et 6 éléments « p sous summary ». Les captures (vues) sont propres : ce sont les réponses des `<details>` fermés, que le navigateur place sous leur `summary`.
- `a.lk / a.lk` sur `in-odium-fidei`, `vampirix`, `gemissements`… : liens en ligne coupés sur deux lignes (« La / Fourolle » vu sur `in-odium-fidei`), dont les boîtes englobantes se croisent sans chevauchement visible.
- Non vérifiés à l'œil : « figcaption / figcaption » sur `saints-de-rouen` et « p / figcaption » sur `rouen`.

## Relancer l'audit

```powershell
python -X utf8 _outils\qualite.py
python -X utf8 _outils\audit_visuel.py --appareils ordinateur,tablette,mobile
python -X utf8 _outils\audit_visuel.py --rapport
```

`--pages /a/,/b/` réécrit `mesures-<appareil>.json` : utiliser `--sortie <dossier>` pour une reprise partielle.
