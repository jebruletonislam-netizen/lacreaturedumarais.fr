---
name: creature-visual-unslop
description: "Utiliser pour repérer et corriger un rendu générique, gabarit ou « fait par IA » dans une page de La Créature du Marais : cartes répétées, dégradés gratuits, icônes interchangeables, typographie neutre, effets de verre, animations sans fonction, remplissage. Couvre aussi la conception anti-gabarit (anti-template-design) et la retouche minimale par couche."
---

# Anti-slop visuel de La Créature du Marais

Principes lus dans Frontend Craft (`nattergabriel/frontend-craft`, dépôt sans licence : rien n'est copié, seules les idées sont reformulées) et adaptés au projet :

- Le rendu générique vient de décisions non prises : police, couleur, composition et matière laissées par défaut.
- Les signes changent avec les modes. Juger l'absence de décision, pas une liste figée.
- Un signe isolé n'est rien ; leur accumulation fait le gabarit.

## Avant de toucher

1. Identifier la couche et la tâche du visiteur. Lire l'instruction ciblée de `.github/instructions/`.
2. Capturer l'état actuel : `python -X utf8 _outils\audit_visuel.py --pages <chemin>` (ordinateur, tablette, mobile). Regarder les captures.
3. Compter les signes de la liste suivante. 0 à 2 : choix isolés, ne rien changer sans raison. 3 ou 4 : gabarit, corriger la structure la plus visible. 5 et plus : revoir la composition avec le Directeur artistique avant d'écrire du CSS.

## Signes interdits sans intention documentée

- Interface de SaaS : héros centré, deux boutons, grille de trois cartes à icône.
- Cartes ou encadrés identiques répétés sans hiérarchie ni raison de contenu.
- Dégradé décoratif sans lumière, matière ou signification.
- Icônes de bibliothèque interchangeables là où une image du projet existe (bustes, blasons, gravures de `images/`).
- Titre en police neutre : les titres passent par `--f-title` (Religath, Cinzel), l'interface par `--f-ui` (Bebas Neue).
- Composition uniforme : mêmes largeurs, même rythme, mêmes rayons d'une section à l'autre.
- Verre dépoli, ombres douces généralisées, néon ou rayon arrondi appliqués par réflexe.
- Illustration de banque d'images sans rapport avec Rouen, la liturgie, le grotesque ou l'œuvre.
- Animation gratuite : apparition au défilement systématique, flottement perpétuel, parallaxe décorative.
- Élément ajouté pour remplir : badge, compteur, séparateur, décor sans fonction.

## Direction à privilégier

- Gothique rouennais et architecture médiévale : arcs brisés, remplages, rosaces, voûtes, colombages. Lieux déjà cités par le site : cathédrale Notre-Dame, Saint-Maclou, Aître Saint-Maclou, abbatiale Saint-Ouen.
- Manuscrits, gravures et documents anciens, réservés aux archives et au Cachot.
- Vitraux, pierre, papier, métal et bois, avec une source de lumière motivée.
- Composition théâtrale : un point focal, un contraste franc, du vide assumé.
- Tension entre faste et déchéance, sacré et grotesque : l'or contre l'ordure, le vitrail contre le slime.
- Esthétique éditoriale : hiérarchie typographique nette, colonnes de lecture, légendes.

## Par couche, sans mélange

- Site public : noir, blanc, jaune `#fc0`, rouge, bleu nuit `#000080`. Lisibilité et accès aux sorties avant décor. Pas de parchemin.
- Mode Putride : violet, vert slime, vitrail profané (`putride.css`). L'excès est permis, la lisibilité reste exigée.
- Égouts : scène 3D de pierre et lumière verte (`dedale.css`, `egout.css`, `livre.css`).
- Cachot : pierre, fer, or et gothique (`cachot*.css`, variables `--pierre`, `--fer`, `--or`).

Références : `docs/VISUAL-DESIGN-SYSTEM.md`, `docs/ANTI-SLOP-RULES.md`. Pour un audit générique hors charte, la compétence `unslop` reste disponible.

## Retouche

1. Corriger d'abord le signe le plus visible avec le plus petit changement dans la feuille de la couche.
2. Réutiliser tokens et images existants. Aucune police, image ou dépendance nouvelle sans accord.
3. Recapturer les trois appareils et comparer avant et après. Vérifier contraste, focus et mouvement réduit (`window.CALME`).
4. Si une feuille partagée change, incrémenter `?v=N` dans chaque page qui la charge.

## Qualité et limites

- Ne pas transformer toutes les pages en parchemin : la matière suit la fonction.
- Ne pas reconstruire une page qui fonctionne. Signaler plutôt qu'inventer.
- L'excès volontaire du Mode Putride n'est pas un défaut en soi.
- Ne jamais revendiquer une vérification visuelle sans capture réelle.
