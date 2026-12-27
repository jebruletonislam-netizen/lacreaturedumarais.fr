# Audit rédactionnel — 27 décembre 2026

Inventaire en lecture seule : aucun texte du site n'a été réécrit. Les propositions de correction se limitent aux coquilles d'un seul mot.

## Périmètre et méthode

- 112 lignes d'inventaire : 36 pages publiques, 56 pages du Mode Putride, 8 pages du Cachot, la page des Égouts et 11 scripts ou fichiers de données porteurs de texte (`cachot*.js`, `dedale*.js`, `livre.js` et `livre.json`, `ver.js`, `coins.js`).
- Texte extrait du rendu Jekyll local (`_site`) et des sources. Les pages de redirection sont ignorées.
- Grille commune : [redactionnel-grille.md](redactionnel-grille.md). Colonnes : URL, titre, type, fonction, ton, répétitions, formulations artificielles, clarté, contradictions factuelles potentielles, éléments à préserver, priorité, verdict.
- Types : informatif, littéraire, satirique, fiction, archive (document fictif), biographie, présentation musicale, technique et interface ([EDITORIAL-VOICE-MATRIX.md](../EDITORIAL-VOICE-MATRIX.md)).
- Verdicts : « défaut véritable », « choix stylistique volontaire », « à confirmer par l'auteur », « RAS ».
- Ne sont jamais classés d'office comme défauts : vulgarité, phrase longue, répétition, vocabulaire religieux ou médiéval, outrance, rupture de registre, contradiction volontaire d'un personnage, faute volontaire dans la bouche d'un personnage, archaïsme, néologisme.
- Aucune réponse d'énigme, aucun code, aucune route secrète n'est cité. Les données sensibles visant des personnes réelles sont caviardées dans les annexes.

## Inventaires détaillés

| Couche | Annexe | Lignes | P1 | P2 | P3 | — |
|---|---|---|---|---|---|---|
| Public | [redactionnel-public.md](redactionnel-public.md) | 36 | 4 | 11 | 18 | 3 |
| Mode Putride | [redactionnel-putride.md](redactionnel-putride.md) | 56 | 4 | 10 | 22 | 20 |
| Cachot, Égouts et scripts | [redactionnel-cachot-egouts.md](redactionnel-cachot-egouts.md) | 20 | 3 | 2 | 7 | 8 |

Chaque annexe contient le tableau complet, une synthèse, les choix stylistiques à protéger et les limites de lecture.

## P1 — faits faux ou contradictoires

| # | Couche | Constat | Sources |
|---|---|---|---|
| R1 | Public | La liste des clips diverge : `/faq/` annonce « Tous les clips » et en cite cinq, sans Monsieur Clergé. Le clip de Jubilé est affirmé par `/presse/` et `/en/press/`, absent de `/videos/`, `/faq/`, `/discographie/in-odium-fidei/` et du PDF presse. | `/faq/`, `/videos/`, `/presse/`, `/discographie/jubile/` |
| R2 | Public | Le crédit d'Omerta434 et de Chyren sur les plateformes se contredit (nom d'artiste « Omerta434 » ou profil de la Créature avec « Omerta434 » ajouté au titre). | `/discographie/omerta434/`, `/discographie/chyren/`, `/` |
| R3 | Public | La citation de presse « Confiteor est moins un album… » est attribuée à la page Confiteor, où elle ne figure pas. | `/presse/`, `/en/press/`, `/discographie/confiteor/` |
| R4 | Public | `/faq/` place l'infolettre « en bas » de `/nouvelles/` ; elle est en haut. | `/faq/`, `/nouvelles/` |
| R5 | Putride | Nicaise et Mellon sont tous deux présentés comme premier évêque de Rouen. | `/mode-putride/bestiaire/saints-de-rouen/` |
| R6 | Putride | Vampirix dit que seul Misérables est sorti, alors que trois singles le sont ; « quatre volets » annoncés, trois listés. | `/mode-putride/bestiaire/vampirix/`, `/mode-putride/in-odium-fidei/` |
| R7 | Putride | Fiches de personnes réelles identifiables : détails civils vérifiables placés à côté de qualificatifs injurieux. Consentement à confirmer par l'auteur ; le ton n'est pas en cause. | `jean-marie-gomis`, `herve-martin` (et à moindre degré `thierry-haye`, `territoire`, `vampirix`) |
| R8 | Cachot | « Quarante films » (accueil, archives, fiche du prisonnier) contre 32 + 10 = 42 films listés sur la même page des archives. | `/cachot/`, `/cachot/archives/`, `/cachot/puanteur-putride/` |

## P2 — défauts probables à impact modéré

- **Identité non stabilisée** (public) : six formulations différentes de la relation entre La Créature du Marais, Cul-Pointu et Tancrède Charon (« nom de scène », « projet artistique », « personnage », « alias »…). Un média ne sait laquelle reprendre.
- **Faits biographiques divergents** (public et putride) : influences littéraires différentes entre `/biographie/` et `/` ; Les Machines Infernales tantôt « premier album », « premier grand album », « dernier album des Retard-Tinables » ; Confiteor « deuxième grand moment » en oubliant Chyren.
- **Formules de rédaction automatique** dans les textes longs de présentation : « Ce passage est capital », « Il ne s'agit pas de… mais de… », « n'est pas seulement… elle devient », triades d'adjectifs, « devient » ×14 et « constitue » ×6 sur Confiteor. Même tic dans les essais putrides de Machines, Chyren et Confiteor. Ces passages tranchent avec la voix propre du projet (paroles, légendes, nouvelles, Ver).
- **Gabarits dupliqués** : textes de singles repris sur 3 ou 4 pages publiques ; `/musique/` identique à `/discographie/` ; l'essai putride de Machines partage 22 phrases avec la page publique, contre la promesse « seuls les textes de présentation changent ».
- **Paiement non annoncé** : sur `/cachot/kavod-tinkiwizkhi/respects/`, « Allumer un cierge » ouvre un paiement PayPal de 1 € sans mention préalable du montant ni du prestataire. Obligation légale non vérifiée.
- **Tutoiement de l'interface contre vouvoiement de Tristana** (`coins.js`, site public).
- **Rouen putride** : notes de travail restées dans le texte (« dont je n'ai ni la date ni l'auteur »), coquille « loup-garous » ×2.
- **Hors grille, à arbitrer** : filiation religieuse et nationale d'une personne réelle sur `/discographie/confiteor/` et `/` (donnée sensible) ; légende « Éphébus Hitler » sur `/video/clip-monsieur-clerge/`, proche de l'esprit de la consigne sur le vocabulaire de la Seconde Guerre mondiale.

## P3 — à confirmer par l'auteur

- Contradictions peut-être volontaires (narrateurs peu fiables) : allégeance du Ver à Vampirix, Fourolle « compagne » ou « épouse », lieu de l'épisode de la chemise, parents d'Éphébito, genre grammatical de la Créature.
- Chronologie du Cachot : film du meurtre daté du 25 mai 2014 pour une mort le 15 février 2015 ; « PUANTEUR a un an ! » le 22 mars 2016 contre une naissance en juillet 2015 ; verticalité château, cachot, égouts.
- Voix du Ver émoussée dans `coins.js` (répliques de garde-fou génériques, « Moi, je… » en série) ; répliques partagées entre la dame-jeanne, Éphébito et le second parleur (`putride.js`).
- Typographie : « 18h30 » contre « 18 h 30 », « Moyen Âge » contre « Moyen-âge », capitales de titres d'œuvres, séparateurs, apostrophes droites ; tutoiement et vouvoiement mêlés hors règle explicite.

## Choix stylistiques à protéger

Relevés en détail dans chaque annexe. Exemples : litanies de saints rouennais, latin liturgique et épitaphes, Teletubbies et Schtroumpfs détournés, graphies d'origine des titres de YouTubeurs et d'Hervé, tweets bruts « tels que publiés », erreurs diégétiques (« Les pages sont collées par l'humidité »), traces érudites rouennaises (Villon, Amélie Bosquet, confrérie des Conards), graphie de 1845 « sortiléges », voix servile et gouailleuse du Ver, prophéties de la Fourolle, pastiche de presse de la Gazette.

## Limites

- Non lus : l'OCR du livre de 1845 (`egouts/normandie-romanesque/texte.json`), les corpus `oracle-*.json` (sondés seulement), les réponses générées par l'IA distante, les articles de presse en images des dossiers putrides.
- Les états dynamiques (bulles, notifications, `h2` des égouts) sont déduits du code, pas observés.
- Les faits extérieurs au dépôt (dates historiques, presse, plateformes, consentement des personnes réelles) ne sont pas vérifiés.
- Les contradictions de lore sont reprises et sourcées dans [LORE-CONTRADICTIONS.md](LORE-CONTRADICTIONS.md).
