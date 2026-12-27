# Guide des voix de personnages

Voix relevées dans les sources lors de l'[audit rédactionnel](audits/AUDIT-REDACTIONNEL-2026-12-27.md) du 27/12/2026. Chaque trait cite sa source. Ce guide décrit, il n'invente rien : un personnage absent ici n'a pas de voix documentée, pas une voix libre. Fiches et relations : [CHARACTERS.md](CHARACTERS.md), [LORE-GRAPH.md](LORE-GRAPH.md).

Aucun texte d'énigme, aucune réponse ni aucun indice d'accès n'est reproduit.

## Règle générale

- Deux personnages ne partagent pas la même réplique.
- La faute, le tic, l'archaïsme ou la contradiction d'un personnage sont des données, pas des défauts.
- Une réplique de personnage ne devient jamais une phrase d'interface neutre.
- Si un trait manque, écrire `[À compléter par l'auteur]`.

## Personnages

### Le Ver

- **Rôle** : personnage du système de dialogue (`coins.js`, `ver.js`) ; maître : Kobal ; ami de la Gargouille de Rouen (README, [CHARACTERS.md](CHARACTERS.md)).
- **Adresse** : tutoie (`/mode-putride/bestiaire/ver/`, `coins.js`).
- **Registre** : servile et gouailleur, il rampe. Exemples : « Je suis payé en courants d'air » ; « Les grandes cérémonies ont toujours quelques problèmes de plomberie. » (`coins.js`).
- **Motifs** : litanie « Kobal » (`/mode-putride/bestiaire/ver/`) ; démentis d'allégeance (narrateur peu fiable, à confirmer).
- **Sortie du personnage** : en cas de détresse, « Je reste un personnage, pas un soignant. », puis le 3114 et le 112 (`coins.js`). À conserver tel quel.
- **À surveiller** : répliques de garde-fou génériques, « Moi, je… » en série, relances « X ou Y ? » mécaniques, anglicisme « lore » dans l'infobulle (`coins.js`).
- **Graphie** : « Ver » avec capitale dans les Égouts, `coins.js` et `ver.js` ; « ver » dans le plan du Cachot, les tweets et des légendes du bestiaire. Choix à arbitrer.

### Tristana

- **Rôle** : attachée de presse et archiviste du mode normal (README, [CHARACTERS.md](CHARACTERS.md)).
- **Adresse** : vouvoie. L'interface qu'elle partage avec le Ver tutoie encore dans ses libellés de saisie, de dictée, de copie et d'erreur (`coins.js`) : écart relevé.
- **Limite** : n'utilise que des extraits publics ; jamais de personnage ni de texte des couches cachées.

### La Fourolle

- **Registre** : prophétique (`/mode-putride/bestiaire/la-fourolle/`, `fourolle.js`).
- **Source érudite** : folklore normand d'après Amélie Bosquet.
- **Point ouvert** : « compagne » ou « épouse » selon les pages (voir [LORE-CONTRADICTIONS](audits/LORE-CONTRADICTIONS.md)).

### Dame-jeanne, Éphébito et le second parleur

- En interaction, ils puisent dans un réservoir commun (`putride.js`, fonctions `parle` et `tire`) et disent donc les mêmes répliques. À confirmer par l'auteur : faut-il des voix propres ?

### Kavod (Cachot)

- **Registre** : traité par l'épitaphe et la déploration : « Requiescat in pace », « Reviens Kavod, s'il te plaît. » (`/cachot/kavod-tinkiwizkhi/respects/`) ; graphie alternée « La vÉrItÉ SuR KaVoD ! » (`/cachot/kavod-tinkiwizkhi/`).

## Voix de narration

| Voix | Source | Traits |
|---|---|---|
| Accueil du Mode Putride | `/mode-putride/accueil/`, `/mode-putride/merch/` | Complice et olfactive ; vouvoie : « Respirez par la bouche, touchez à tout » |
| Discographie putride | `/mode-putride/discographie/` | Tutoie |
| Narrateur du dédale | `dedale.js`, `livre.js` | Vouvoie ; erreurs diégétiques (« Les pages sont collées par l'humidité. Réessayez plus tard. ») ; chute aphoristique en fin de trace. Ses messages d'erreur tutoient : écart relevé |
| Gazette du Prisonnier | `/cachot/gazette/page-13/` | Pastiche de presse |
| Cachot | `/cachot/` | Sentence liturgique : « Renonçons au péché. La Mort vient. » |
| Site public | pages publiques | Tutoie (« contacte », « Clique ») ; vouvoie sur `/merch/`, le bloc infolettre et `/presse/` |

## Personnes réelles citées

Les fiches du bestiaire qui visent des personnes réelles citent leurs propos et graphies d'origine (« tels que publiés »). Ces citations ne se corrigent pas. Elles ne deviennent pas non plus des voix de personnages à prolonger : aucune réplique nouvelle ne leur est attribuée. Consentement et risque juridique : constat R7, à trancher par l'artiste.

## Vérifier une réplique

1. La réplique pourrait-elle être dite par un autre personnage ? Si oui, elle manque de voix.
2. Respecte-t-elle l'adresse (tu, vous) du personnage ?
3. Contient-elle un fait de lore absent des sources ? Si oui, la retirer ou la faire valider par le `Gardien du canon`.
