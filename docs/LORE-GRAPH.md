# Graphe du lore

Graphe relationnel de l'univers de La Créature du Marais, relevé le 27/12/2026. Chaque relation renvoie à une ligne du dépôt. Aucune relation n'est déduite par symétrie, vraisemblance ou supposition. Les tensions entre sources sont consignées dans [audits/LORE-CONTRADICTIONS.md](audits/LORE-CONTRADICTIONS.md) sans être tranchées.

Synthèses narratives : [LORE.md](LORE.md), [CHARACTERS.md](CHARACTERS.md), [CHRONOLOGY.md](CHRONOLOGY.md). Ce graphe ne les remplace pas : il sert à vérifier qu'un fait y est bien porté par une source.

## Tables détaillées

| Table | Couches | Entités | Relations | Liens entre couches | Contradictions | Statuts incertains |
|---|---|---|---|---|---|---|
| [mode-putride.md](lore-graph/mode-putride.md) | Mode Putride (`mode-putride/**`, `putride.js`, `kitz.js`, `ephebito.js`, `fourolle.js`) | 261 lignes | 691 lignes, soit 959 arêtes une fois les « ×n » développés | — | 20 | 78 |
| [autres-couches.md](lore-graph/autres-couches.md) | site public, Cachot, Égouts, Ver, `README.md` | 336 lignes | 435 lignes | 25 | 15 | 40 |

Une même entité peut figurer dans les deux tables sous le même identifiant (`ephebus`, `le-ver`, `tancrede-charon`…). Les deux tables ne sont pas fusionnées : rapprocher deux entités de noms différents demande l'accord du mainteneur.

## Méthode et vérification

1. Deux relevés indépendants (agent Archiviste) ont lu les pages sources, pas les résumés : l'un pour le Mode Putride, l'autre pour les autres couches.
2. Les chemins abrégés ont été développés et trois préfixes erronés corrigés.
3. `python -X utf8 _outils\verif_lore.py` vérifie chaque citation « … » et chaque nom d'entité à trois lignes près de la source indiquée. Résultat du 27/12/2026 : « 1949 citations et noms contrôlés, 0 introuvables. »
4. Douze citations ou noms qui ne figuraient pas mot pour mot dans la source ont été corrigés ou passés en italique (désignation descriptive).

Limite de cette vérification : une relation sans citation n'est contrôlée que sur l'existence du fichier source.

## Statuts

| Statut (table Putride) | Statut (autres couches) | Sens |
|---|---|---|
| canon | canon affirmé | La page ou la fiche l'affirme sans l'attribuer à un locuteur. |
| — | fait public vérifiable | Date, durée, crédit ou liste de titres affichés par le site public. Non vérifié hors du site. |
| — | canon affirmé (doc README) | Seul `README.md` l'affirme (documentation de maintenance). |
| témoignage (X) | témoignage attribué à X | Propos d'un personnage ou d'un document fictif ; peut être faux à dessein. |
| rumeur | rumeur | Formulation du type « On dit… ». |
| ironie ou satire possible | — | Énoncé que le contexte peut retourner. |
| inconnu / incertain | inconnu | Nature ou portée non établie. |
| réf. réelle | référence réelle | Lieu, personne, œuvre ou figure historique, religieuse ou mythologique réelle. |

`*` signale, dans la table Putride, une fiche inspirée d'une personne réelle.

## Vue d'ensemble

Extrait des tables détaillées, pour s'orienter. Chaque ligne y figure avec sa source.

### Noms et structure

| Sujet | Relation | Objet | Source | Citation | Statut |
|---|---|---|---|---|---|
| cul-pointu | est le nom de publication de | tancrede-charon | faq/index.html:13 | « Cul-Pointu est le nom sous lequel Tancrède Charon… publie sa musique » | fait public vérifiable |
| la-creature-du-marais | est le personnage de | tancrede-charon | faq/index.html:14 | « La Créature du Marais est son personnage et le nom du site » | fait public vérifiable |
| tancrede-charon | donne une voix à | la-creature-du-marais | mode-putride/bestiaire/createur/index.html:41 | « Tancrède Charon, artiste rouennais, donne à la Créature du Marais une voix » | canon |
| la-creature-du-marais | relève de | puanteur-putride-productions | la-creature-du-marais/index.html:14 | « au sein de PUANTEUR PUTRIDE Productions » | fait public vérifiable |
| tristana | tient le bureau de presse de | puanteur-putride-productions | presse/index.html:15 | « tient le bureau de presse et les archives de PUANTEUR PUTRIDE Productions » | canon affirmé |
| tancrede-charon | développe son univers depuis | les-retard-tinables | mode-putride/bestiaire/createur/index.html:42 | « il développe depuis les Retard-Tinables un univers » | canon |
| groupe-omerta434 | est formé avec | anna-o | discographie/omerta434/index.html:41 | « Omerta434 est le nom du groupe formé avec Anna.o » | fait public vérifiable |

### Lignée d'Éphébus

| Sujet | Relation | Objet | Source | Citation | Statut |
|---|---|---|---|---|---|
| la-fourolle | est la compagne de | ephebus | mode-putride/bestiaire/la-fourolle/index.html:65 | « la Fourolle est la compagne d’Éphébus » | canon |
| ephebus | est le père de | ephebelle | mode-putride/bestiaire/ephebus/index.html:87 | « il est le père d’Éphébelle » | canon |
| la-fourolle | est la mère de | ephebelle | mode-putride/bestiaire/la-fourolle/index.html:40 | « la compagne d’Éphébus et la mère d’Éphébelle » | canon |
| ephebelle | est la mère de | ephebito | mode-putride/bestiaire/ephebelle/index.html:51 | « mère d’Éphébito » | canon |
| madame-edwarda | est parent de | ephebito | mode-putride/univers/index.html:43 | « Éphébito est né d’elle et de Madame Edwarda » | canon ; la fiche d'Éphébito l'omet (LC-10) |
| madame-edwarda | demande pour parrain | la-creature-du-marais | mode-putride/bestiaire/ephebus/index.html:85 | « vouloir la Créature pour parrain » | canon ; parrainage discuté (LC-23) |

### Organisations et lieux

| Sujet | Relation | Objet | Source | Citation | Statut |
|---|---|---|---|---|---|
| vampirix | dirige | secte-des-vampires | mode-putride/bestiaire/createur/index.html:48 | « Vampirix, chef de la secte des vampires » | canon |
| ephebus | est vicaire au | vampirium | mode-putride/univers/index.html:41 | « le Vampirium, siège du vicaire Éphébus » | canon |
| le-ver | se présente comme serviteur de | kobal | coins.js:163 | « Je suis le Ver du baptistère, serviteur de Kobal. » | témoignage attribué au Ver ; allégeance discutée (LC-18) |
| le-ver | hante | vampirium | coins.js:1386 | « Je hante le Vampirium » | témoignage attribué au Ver |
| les-cachots | se trouvent sous | egouts | cachot/index.html:34 | « Sous les égouts, il y a le cachot. » | canon affirmé |
| les-cachots | appartiennent à | chateau-de-fengsel | cachot/index.html:34 | « dédale anarchique des cachots du château de Fengsel » | canon affirmé |
| puanteur-putride | est condamné à errer dans | les-cachots | cachot/index.html:8 | « où PUANTEUR PUTRIDE est condamné à errer pour l’éternité » | canon affirmé |
| noo-noo | tue | kavod-tinkiwizkhi | cachot/noo-noo/index.html:35 | « Dix-huit secondes de film suffisent : Noo-Noo tue Kavod. » | canon affirmé ; voir LC-17 |

### Liens entre couches

Vingt-cinq entités traversent plusieurs couches : le Ver, la Gargouille de Rouen, la Créature, PUANTEUR PUTRIDE Productions, Tristana, Éphébus, Madame Edwarda, le Vampirium, le Panvampirium, le baptistère, *Chyren*… Détail et sources : [autres-couches.md, section « Liens entre couches »](lore-graph/autres-couches.md#liens-entre-couches). Un nom partagé n'établit pas à lui seul l'identité de deux entités : le tableau le précise ligne par ligne.

## Énigmes

Seuls le nom, la couche et la page hôte sont consignés. Aucune réponse, étape, condition ni valeur n'apparaît dans ce graphe ni dans ses tables.

| Nœud | Couche | Page hôte |
|---|---|---|
| formulaire de porte des Égouts | Égouts | egouts/index.html:34 |
| cadenas de la tombe de Kavod | Cachot | cachot/kavod-tinkiwizkhi/respects/index.html:93 |
| neuf reliques cachées | Cachot, Ver | cachot-vie.js:6 |
| « pour qui connaît le code » | Cachot | `cachot-vie.js` (mécanisme non décrit) |
| indice du Ver | Mode Putride | mode-putride/bestiaire/ver/index.html:44 |
| question de sécurité « Plus bas » | Mode Putride | mode-putride/archives/ordures/index.html:37 |
| verrouillage du Dédale | Égouts | README.md:13-15 |

L'audit de sécurité des énigmes n'est pas versionné (`_audits/`, ignoré par Git).

## Mise à jour

- Ajouter une relation seulement si une phrase précise la porte ; citer `chemin:ligne` et un fragment exact de quinze mots au plus.
- Après une modification d'une page source, les numéros de ligne peuvent glisser : relancer `python -X utf8 _outils\verif_lore.py docs\lore-graph\mode-putride.md docs\lore-graph\autres-couches.md docs\LORE-GRAPH.md docs\audits\LORE-CONTRADICTIONS.md` et corriger les lignes signalées.
- Une contradiction se consigne dans [LORE-CONTRADICTIONS](audits/LORE-CONTRADICTIONS.md) ; elle ne se corrige ni dans le graphe ni dans le site sans décision de l'auteur.
- Compétences associées : `lore-graph`, `narrative-continuity`, `canon-protection` ; agent : `canon-keeper`.

## Limites

- Non lus pour ce graphe : l'OCR du livre de 1845 (`egouts/normandie-romanesque/texte.json`), les corpus `oracle-*.json`, les articles de presse en images des dossiers putrides et les réponses générées par l'IA distante du Ver.
- Les faits du monde réel (dates historiques, hagiographie, presse) ne sont pas vérifiés hors du dépôt.
- Les identifiants sont ceux des relevés ; ils ne sont pas harmonisés entre les deux tables (`retard-tinables` et `les-retard-tinables`, par exemple).
