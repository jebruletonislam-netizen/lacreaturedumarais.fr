# Règles anti-slop

Le « slop » désigne un rendu ou un texte produit par défaut, sans décision : il pourrait appartenir à n'importe quel site. Ces règles servent à le repérer dans La Créature du Marais sans confondre défaut et choix d'auteur.

Compétences d'application : `creature-visual-unslop` (visuel), `creature-copy-editor` et `anti-ai-prose` (texte), `semantic-integrity` (contrôle du sens).

## Principe commun

- Un signe isolé n'est pas un défaut. Leur accumulation fait le gabarit.
- Juger l'absence de décision, pas une liste de mots ou d'effets interdits.
- Ne corriger qu'après avoir prouvé le défaut : capture réelle pour le visuel, citation exacte pour le texte.
- Corriger par la plus petite retouche. Ne jamais combler un vide par une invention.

## Visuel

### Signes de gabarit

1. Interface de SaaS : héros centré, deux boutons, grille de trois cartes à icône.
2. Cartes ou encadrés identiques répétés sans hiérarchie ni raison de contenu.
3. Dégradé décoratif sans lumière, matière ni signification.
4. Icônes de bibliothèque interchangeables là où une image du projet existe.
5. Titre en police neutre au lieu de `--f-title`.
6. Composition uniforme : même largeur, même rythme et même rayon de section en section.
7. Verre dépoli, ombres douces généralisées, rayons arrondis appliqués par réflexe.
8. Illustration de banque d'images sans rapport avec Rouen, la liturgie, le grotesque ou l'œuvre.
9. Animation gratuite : apparition au défilement, flottement perpétuel, parallaxe décorative.
10. Élément de remplissage : badge, compteur, séparateur, décor sans fonction.

Barème : 0 à 2 signes, ne rien changer sans raison ; 3 ou 4, corriger la structure la plus visible ; 5 et plus, revoir la composition avec le Directeur artistique avant d'écrire du CSS.

### Ce qui n'est pas du slop ici

- Le néon, le vitrail et le slime du Mode Putride : ils signifient la profanation.
- L'excès d'animations du Cachot, tant qu'il respecte le mode calme et ne coûte pas trop sur mobile.
- Les capitales Religath : trait d'identité, à doser sur les textes longs.
- Le gabarit public commun : cohérent pour la navigation, à varier seulement selon la fonction de la page.

### Direction à privilégier

Gothique rouennais, architecture médiévale, manuscrits, gravures, vitraux, matières de pierre, papier, métal et bois, composition théâtrale, contraste entre faste et déchéance, sacré et grotesque. Pas de parchemin partout : la matière suit la fonction et la couche ([VISUAL-DESIGN-SYSTEM.md](VISUAL-DESIGN-SYSTEM.md)).

## Texte

### Signes de prose automatique

Relevés réellement dans le dépôt ([audit rédactionnel](audits/AUDIT-REDACTIONNEL-2026-12-27.md)) :

1. Formules d'annonce : « Ce passage est capital », « Il est important de noter ».
2. Antithèses mécaniques : « Il ne s'agit pas de… mais de… », « n'est pas seulement… elle devient ».
3. Triades d'adjectifs en série.
4. Verbes passe-partout répétés : « devient » ×14 et « constitue » ×6 sur une seule page.
5. Conclusion qui résume ce qui vient d'être dit.
6. Abstraction qui remplace un fait précis (« un univers riche » au lieu du nom du lieu, du titre, de la date).
7. Réplique de personnage générique, interchangeable avec celle d'un autre.
8. Paragraphe repris à l'identique sur plusieurs pages sans raison.

### Ce qui n'est jamais un défaut d'office

Vulgarité, phrase longue, répétition, vocabulaire religieux, vocabulaire médiéval, formulation outrancière, rupture de registre, contradiction volontaire d'un personnage, faute volontaire dans la bouche d'un personnage, archaïsme, néologisme, graphie d'époque d'une archive.

### Correction

1. Citer le passage exact et classer son type ([EDITORIAL-VOICE-MATRIX.md](EDITORIAL-VOICE-MATRIX.md)).
2. Nommer le signe et dire pourquoi il nuit ici.
3. Proposer la plus petite suppression ou reformulation ; présenter avant et après.
4. Vérifier le sens avec [SEMANTIC-INTEGRITY.md](SEMANTIC-INTEGRITY.md).
5. S'il ne reste rien de précis à dire, écrire `[À compléter par l'auteur]` plutôt qu'inventer.

## Limites

- Les dépôts externes étudiés (Frontend Craft, Scoville Scribe) ne sont pas installés : le premier n'a pas de licence, le second est introuvable. Seuls leurs principes généraux sont repris, reformulés.
- Ces règles ne valent pas autorisation de modifier une page : toute retouche demande l'accord de l'artiste.
