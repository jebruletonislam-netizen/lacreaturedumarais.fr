# Matrice des voix éditoriales

Chaque texte du site relève d'un type. Le type décide de ce qu'un correcteur peut toucher. Classement utilisé par l'[audit rédactionnel](audits/AUDIT-REDACTIONNEL-2026-12-27.md) et par la compétence `creature-copy-editor`.

## Les huit types

| Type | Exemples dans le dépôt | Fonction | Ton | Corrigeable | Intouchable | Signes d'alerte |
|---|---|---|---|---|---|---|
| 1. Informatif | `/faq/`, `/contact/`, `/droits-d-utilisation/`, mentions | Renseigner vite et juste | Clair, direct, voix de l'artiste possible | Ambiguïté, information fausse ou périmée, jargon, coquille | Faits vérifiés, liens, adresses | Information contredite par une autre page (R1, R4) |
| 2. Littéraire | Prose de l'artiste, textes poétiques, nouvelles | Faire ressentir | Libre, imagé, rythmé | Coquille, accident de syntaxe non voulu | Rythme, images, longueur, registre, répétitions | Formules d'annonce, triades, abstraction générique |
| 3. Satirique | Bestiaire et archives du Mode Putride, détournements | Moquer, dénoncer, faire rire | Outrancier, vulgaire, ironique | Coquille, fait réel faux | Cible, outrance, chute, insulte de personnage | Risque juridique sur une personne réelle (R7) : signaler, ne pas adoucir soi-même |
| 4. Fiction | Égouts, Cachot, livre de Bosquet, scènes, dialogues du Ver | Raconter, immerger | Voix du narrateur ou du personnage | Incohérence interne non voulue, coquille technique | Voix, contradictions de narrateur peu fiable, erreurs diégétiques | Personnages interchangeables, chronologie impossible (R8) |
| 5. Archive (document fictif) | Dossiers compromettants, gazette, épitaphes, tweets « tels que publiés » | Faire preuve dans le récit | Celui du rédacteur fictif ou de l'époque | Seulement les coquilles techniques du site (balise, encodage) | Orthographe d'époque, fautes du rédacteur, graphies (« sortiléges ») | Archive « corrigée » qui perd son authenticité |
| 6. Biographie | `/biographie/`, présentations de l'artiste, `/presse/` | Présenter l'artiste aux médias | Factuel, incarné | Fait non sourcé, date, divergence entre pages | Faits sourcés, nuances, voix de l'artiste | Identité formulée de six façons, influences divergentes |
| 7. Présentation musicale | `/discographie/*`, `/albums/*`, `/videos/*`, essais putrides des albums | Donner envie d'écouter, situer l'œuvre | Critique, évocateur | Fait (date, crédit, titre), duplication entre pages | Analyse de l'artiste, références religieuses et historiques | « devient » ×14, gabarits dupliqués, citation mal attribuée (R3) |
| 8. Technique et interface | Boutons, `aria-label`, `alt`, messages de `coins.js`, `cachot*.js`, `dedale*.js` | Permettre d'agir | Court, explicite, dans la couche | Libellé flou, incohérence d'adresse, accessibilité | Sélecteurs, ancres, clés de stockage, textes d'énigmes | Tutoiement contre vouvoiement, libellé générique |

## Par couche

| Couche | Types dominants | Particularités |
|---|---|---|
| Public | 1, 6, 7, 8 | Façade officielle. Aucun lore caché, aucun mot interdit. Faits sourcés et cohérents entre pages. |
| Mode Putride | 3, 5, 7 | L'outrance est la règle. Les essais d'albums y diffèrent des textes publics. Les personnes réelles demandent une validation. |
| Égouts | 4, 5, 8 | Textes courts de scène, livre ancien (OCR de 1845), interface de jeu. Ne jamais révéler une réponse. |
| Cachot | 4, 5, 8 | Récit carcéral, gazette, archives de films, chapelle. Chronologie interne à respecter. |

## Règles de passage d'un type à l'autre

- Un même fait (date, titre, crédit) doit être identique dans tous les types et toutes les couches, sauf contradiction voulue documentée.
- Un même texte ne doit pas être copié d'un type à un autre : une présentation musicale publique et son essai putride restent distincts.
- Une réplique de personnage ne devient jamais une phrase d'interface neutre, et inversement.

## Méthode de classement

1. Lire la page rendue, pas seulement la source.
2. Classer chaque bloc de texte, pas la page entière : une fiche peut mêler archive (citation), satire (commentaire) et interface (boutons).
3. Appliquer la ligne du type au bloc. En cas de doute entre deux types, appliquer le plus protecteur.
