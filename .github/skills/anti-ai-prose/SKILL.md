---
name: anti-ai-prose
description: "Utiliser pour détecter, en français, les formulations artificielles ou typiques des textes générés par IA : remplissage, emphase creuse, triades réflexes, transitions mécaniques, conclusions de synthèse. Remplace Scoville Scribe (introuvable ; la variante trouvée ne gère que l'allemand et l'anglais). Signale sans réécrire d'office."
---

# Prose anti-IA en français

Scoville Scribe n'a pas été installé : le dépôt demandé renvoie 404. La variante `benjaminstelzer/scoville-clear-prose` (MIT) ne gère que l'allemand et l'anglais. Cette compétence en reprend l'objectif pour le français, sans son contenu.

## Signes à repérer

- Ouvertures toutes faites : « Plongez dans », « Dans un monde où », « Bienvenue dans l'univers de ».
- Emphase creuse : « véritable », « incontournable », « unique en son genre », « au cœur de », « riche et complexe ».
- Métadiscours : « Il est important de noter que », « Il convient de souligner », « Force est de constater ».
- Structures réflexes : triades systématiques, « non seulement… mais aussi », « Que vous soyez… ou… », série de « Ce n'est pas X, c'est Y ».
- Conclusions de synthèse : « En somme », « En définitive », « Au final » qui répètent ce qui précède.
- Promesses vagues : « une expérience inoubliable », « un voyage », « une plongée ».
- Ponctuation d'imitation : tirets cadratins en rafale, deux-points dramatiques à chaque phrase, émojis.
- Abstraction à la place du concret : « des thématiques fortes » au lieu de nommer le thème.

## Procédure

1. Lire le passage entier et le classer avec `docs/EDITORIAL-VOICE-MATRIX.md`.
2. Relever chaque signe avec sa citation exacte et son emplacement.
3. Écarter les faux positifs : parodie volontaire de communication, voix d'un personnage qui parle ainsi, citation.
4. Pour un vrai défaut, proposer soit une suppression, soit le terme précis déjà présent dans les sources. Sinon, signaler sans réécrire.
5. Faire valider le sens par `semantic-integrity` avant toute application.

## Qualité et limites

- Un seul signe ne prouve rien ; c'est la densité qui alerte.
- Ne jamais inventer un fait concret pour remplacer une formule vague.
- Ne pas appliquer ces règles aux archives fictives, aux paroles ni aux citations.
