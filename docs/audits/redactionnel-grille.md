# Grille d'audit rédactionnel — La Créature du Marais

> Annexe de [AUDIT-REDACTIONNEL-2026-12-27.md](AUDIT-REDACTIONNEL-2026-12-27.md). Inventaire produit en lecture seule le 27/12/2026. Les données sensibles visant des personnes réelles sont caviardées ; aucune réponse d'énigme n'est citée.

Audit en lecture seule. Ne réécris aucun texte. Ne propose pas de nouvelle formulation, sauf si une coquille évidente se corrige d'un seul mot (signale alors « coquille : X → Y »).

## Pour chaque page (ignorer les pages `redirect: true`)

Une ligne de tableau Markdown avec ces colonnes :

| URL | Titre | Type | Fonction | Ton | Répétitions | Formulations artificielles | Clarté | Contradictions factuelles potentielles | À préserver | Priorité | Verdict |

- **Type** : une ou deux catégories parmi : informatif, littéraire, satirique, fiction, archive (document fictif), biographie, présentation musicale, technique/interface.
- **Fonction** : ce que la page doit permettre au visiteur (≤ 10 mots).
- **Ton** : registre observé (≤ 8 mots), par ex. « solennel liturgique », « grotesque scatologique », « informatif sec », « pastiche administratif ».
- **Répétitions** : citer au plus deux occurrences (≤ 12 mots chacune). Classer : *volontaire* (anaphore, refrain, litanie, tic de personnage, motif) / *accidentelle* (même mot dans deux phrases voisines sans effet) / *gabarit* (même bloc répété sur plusieurs pages).
- **Formulations artificielles** : formules creuses ou typiques de rédaction automatique (« plongez dans », « un univers unique », « ce n'est pas X, c'est Y », triades d'adjectifs creux, superlatifs vides, conclusions moralisantes). Citer ≤ 15 mots. Le champ `patterns` du corpus est un indice, pas une preuve : vérifier dans le texte.
- **Clarté** : passage qui empêche de comprendre l'information ou l'action (pas la complexité voulue d'un texte littéraire).
- **Contradictions factuelles potentielles** : dates, titres, crédits, liens entre pages qui divergent. Citer les deux sources (URL). Si c'est peut-être une contradiction volontaire d'un personnage, le dire.
- **À préserver** : références historiques, religieuses, culturelles, sous-entendus, jeux de mots, liens sortants importants, termes propres au projet.
- **Priorité** : P1 (erreur factuelle, lien cassé visible, coquille dans un titre, information publique fausse ou mot interdit) / P2 (formulation artificielle ou répétition accidentelle dans un texte public important) / P3 (détail) / — (rien à signaler).
- **Verdict** : « défaut véritable », « choix stylistique volontaire », « à confirmer par l'auteur » ou « RAS ».

## Ne jamais qualifier automatiquement de défaut

Une vulgarité. Une phrase longue. Une répétition. Un vocabulaire religieux. Un vocabulaire médiéval. Une formulation outrancière. Une rupture de registre. Une contradiction volontaire d'un personnage. Une faute volontaire dans la bouche d'un personnage. Un archaïsme. Un néologisme.

## Interdits

- Ne révèle aucune réponse d'énigme, mot de passe, empreinte, route secrète ou étape de déverrouillage.
- N'invente aucun fait. Si une vérification est impossible, écrire « non vérifié ».
- Ne modifie aucun fichier du dépôt.

## Règle propre au site public

Sur les pages publiques, le mot « nazi » ne doit pas apparaître (consigne de l'artiste ; formulations admises : « de la Seconde Guerre mondiale », « historique »). Signaler toute occurrence en P1.

## Après le tableau

1. **Synthèse** : 5 à 10 constats transversaux classés par priorité (motifs récurrents, gabarits répétés, incohérences entre pages).
2. **Choix stylistiques à protéger** : liste des procédés volontaires observés, avec un exemple court et l'URL.
3. **Limites** : textes non lus (par exemple contenu chargé en JavaScript) et raisons.
