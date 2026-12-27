# Audit rédactionnel : Cachot, Égouts et dialogues du Ver

> Annexe de [AUDIT-REDACTIONNEL-2026-12-27.md](AUDIT-REDACTIONNEL-2026-12-27.md). Inventaire produit en lecture seule le 27/12/2026. Les données sensibles visant des personnes réelles sont caviardées ; aucune réponse d'énigme n'est citée.

Audit en lecture seule. Aucun texte du site n'a été modifié ni réécrit.

## Périmètre et méthode

- Pages : 8 pages du Cachot (`corpus-cachot.json`) et la page `/egouts/` (`corpus-egouts.json`). Aucune redirection.
- Sources JS et données ajoutées comme lignes : `cachot.js`, `cachot-vie.js` (avec les textes `data-q` des reliques), `cachot-paroles.js`, `cachot-plan.js`, `cachot-chapelle.js`, `dedale.js`, `dedale-3d.js`, `livre.js` avec `egouts/normandie-romanesque/livre.json`, `ver.js` et `coins.js`. `coins.js` occupe deux lignes : la voix du Ver, puis l'interface partagée avec Tristana.
- Grille : `grille-redactionnelle.md`.
- Ces couches sont cachées et en `noindex`. Pour elles :
  - P1 est réservé aux contradictions internes certaines.
  - P2 vaut pour un défaut dans une chaîne d'action essentielle ou dans un texte public partagé.
  - Les questions de style restent en P3.
- Secret ARG : aucune réponse d'énigme, aucun code, aucune empreinte, aucun itinéraire et aucun emplacement de relique n'est cité.
  - Une chaîne qui sert de réponse est désignée comme « chaîne de validation (non citée) ».
  - La question de la porte des égouts est désignée comme « question-énigme ».
- Mot interdit (« nazi ») :
  - absent des pages et des scripts audités ;
  - présent une fois dans `oracle-cachot.json`, dans le titre d'une page du Mode Putride (couche cachée). Cette mention est informative et ne relève pas du P1.

## Inventaire

| URL | Titre | Type | Fonction | Ton | Répétitions | Formulations artificielles | Clarté | Contradictions factuelles potentielles | À préserver | Priorité | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| /cachot/ | Les cachots · Le cachot | page d'entrée (fiction) | Présenter cachots, prisonnier, plan et fonds | Chronique carcérale et liturgique, pince-sans-rire | « Reliques cachées : 0 / 9 » (gabarit : pied commun à toutes les pages) | — | Le plan apparaît deux fois au rendu (SVG et liste). Le titre fait alterner « cachots » et « cachot ». | « Quarante films, répartis en deux fonds. », alors que /cachot/archives/ compte 32 + 10. Topographie à confirmer : « Sous les égouts, il y a le cachot » face à « logés comme la crypte sous le chœur » et au bouton « REMONTER AU CHÂTEAU ». | « Renonçons au péché. La Mort vient. » ; le vocabulaire du plan d'église (portail, nef, absidioles) | P1 | défaut véritable |
| /cachot/archives/ | Les cachots · Archives | catalogue de films | Lister les deux fonds de films datés | Inventaire d'archiviste, sec | « daté du … » (gabarit des fiches) | — | Méta : « fonds PUANTEUR PUTRIDE et Le Baron Van Metzergerstein » ; coquille possible : « et Le Baron » → « et le Baron » (à confirmer si « Le » appartient au nom). Libellé du plan « Puanteur Putride » en casse mixte. | Le surtitre « Quarante films · deux fonds » et la méta « trente et dix films » contredisent « 32 films » et « 10 films » affichés sur la même page. | Titres de films d'époque, « PUANTEUR a un an ! », « Laa-Laa : un lundi comme les autres » | P1 | défaut véritable |
| /cachot/puanteur-putride/ | Les cachots · PUANTEUR PUTRIDE | fiche de personnage et essai | Fiche du prisonnier : arrestation, jours, chronologie, affiches | Dossier judiciaire, puis essai moral | « trois affiches, trois humeurs » (gabarit) | « Personne ne se montre tel qu'il est la première fois qu'il entre quelque part » ; « la réponse est la même que pour tout le monde : pour être accepté » | L'essai « Pourquoi l'apparence d'un homme ? » sort de la fiction (Créature, album *Chyren*, Rouen). Cette rupture de couche est à confirmer. | « les quarante films des deux fonds » (42 affichés). « PUANTEUR a un an ! » (22 mars 2016) face à « 6 juillet 2015 — … se dévoile » et à la « venue au monde » du 16 juillet 2015. « 316 traits, du 18 janvier au 29 novembre 2016 » : 317 jours en comptant les deux bornes, écart négligeable. | La litanie des saints rouennais ; l'arrestation par les Gargamélites ; « PUANTEUR PUTRIDE Productions, MMXVII » | P1 | défaut véritable |
| /cachot/noo-noo/ | Les cachots · Noo-Noo | fiche de personnage | Désigner l'assassin et présenter son film | Fait divers sec, procès-verbal | « daté du 25 mai 2014 » ×3 (gabarit : fiche, récit, vignette) | — | « entre l'anniversaire de Kavod et « #END », juste avant La Mort » : « juste avant » est inexact, puisque « #END » s'intercale. | Meurtre filmé daté du 25 mai 2014, mort le 15 février 2015, alors que /cachot/ écrit « Mort … à la suite d'un meurtre filmé ». La Gazette « suspecte » PUANTEUR, le film « lui donne raison », et PUANTEUR est pourtant condamné. | « Dix-huit secondes de film suffisent : Noo-Noo tue Kavod. » | P3 | à confirmer par l'auteur |
| /cachot/kavod-tinkiwizkhi/ | Les cachots · Kavod TinkiWizkhi | fiche de personnage | Présenter la victime, sa rencontre et ses films | Hagiographie absurde, chronique | « Reviens Kavod, s'il te plaît. » (volontaire : écho de l'épitaphe) | — | Clair : les dates postérieures à la mort sont expliquées dans le texte. | Aucune : le 15 février 2015 est constant sur /cachot/, les archives et la fiche de PUANTEUR. | « La vÉrItÉ SuR KaVoD ! C'EsT TrÈs gRaVe ! » ; Eniacoc ; Teletubbies détournés | — | RAS |
| /cachot/kavod-tinkiwizkhi/respects/ | Les cachots · Payer ses respects à Kavod | page interactive (hommage) | Tombe, cadenas et cierges à allumer | Recueillement parodique, épitaphe latine | « Reviens Kavod, s'il te plaît. » (volontaire) | Titre « Payer ses respects » : calque de l'anglais, peut-être un jeu sur le paiement (à confirmer). | Le bouton « ALLUMER UN CIERGE » envoie un formulaire PayPal de 1,00 EUR. Ni le montant, ni le mot « payer », ni PayPal ne sont visibles avant le clic. | Aucune : « soixante-cinq heures » concorde avec la fiche de Kavod. | « Requiescat in pace » ; « ? – 2015 ap. J.-C. » ; le sac à main au pied de la tombe | P2 | défaut véritable |
| /cachot/gazette/page-13/ | Les cachots · La Gazette du Prisonnier, page 13 | archive fictive | Annoncer un dossier médical introuvable | Pastiche de presse à sensation | « La Gazette du Prisonnier » ×3 (volontaire : nom du journal) | — | Clair : « La page n'a pas été retrouvée. Quand elle le sera, elle sera publiée ici. » | — | « après de longues hésitations » (pastiche) ; « Le Retour du Gaulois » | — | choix stylistique volontaire |
| /cachot/chapelle/ | Les cachots · La chapelle des cachots | image explorable | Faire explorer la chapelle désaffectée | Constat de ruine, mystère | Phrase du vitrail reprise par sa zone cliquable (volontaire : écho) | — | Clair. La méta « Une image à explorer. » est fonctionnelle. | Aucune : « filmée le 14 juillet 2026 » correspond à « REC 14/07/2026 ». | Château de Fengsel ; vitres brisées, gravats | — | RAS |
| /egouts/ | Les égouts | page-jeu (dédale) | Entrée du dédale : porte, choix, retour | Laconique, signalétique, impératif | — | — | Le texte statique se limite à la question-énigme (non citée) et aux boutons. Le `h2` est vide au rendu statique (rempli par script, à vérifier). Pas de méta description, sans effet en `noindex`. | — | « ↑ REMONTER À LA SURFACE », « ÉCOUTER L'ÉCHO » | — | RAS |
| cachot.js | Tombe, cierges et cadenas | script d'interaction | Messages de la tombe, des cierges et de la bombe | Narration feutrée, humour noir | « cierge » dans chaque retour (volontaire : objet central) | — | Retours clairs : « Le cierge n'a pas été allumé. », « Ce retour n'a pas été reconnu : aucun cierge n'a été ajouté. » Aucun ne mentionne le paiement (voir la ligne respects). | Aucune : le délai de soixante-cinq heures est constant. | « Pendant votre absence, la bombe a sauté… La vieille dame en a racheté un autre. » ; note de Noël signée « K. » | P3 | à confirmer par l'auteur |
| cachot-vie.js (+ `data-q` des reliques) | Araignée, reliques, vitrail | script d'interaction et textes de reliques | Faire parler l'araignée, décrire les neuf reliques | Inventaire ironique, chutes sèches | « Même aux cachots, on danse. Surtout aux cachots. » (gabarit de chute) ; « Pointure inconnue, talon impeccable. » (gabarit) | — | Libellés ARIA précis : « tirez dans une direction puis lâchez… », « flèches du clavier aussi ». La réplique de récompense du code clavier secret n'est pas citée. | « rince-cochon … fontaine Sainte-Marie » : lieu réel non vérifié. Gaufre et tartines cohérentes avec la fiche de Kavod. | « Elle a tout entendu, mais personne ne lui a encore soufflé ce qu'il faut dire. » | P3 | à confirmer par l'auteur |
| cachot-paroles.js | Répliques de l'araignée (tweets @TancredeCharon) | corpus de citations | Fournir à l'araignée les tweets « tels que publiés » | Brut, transgressif, majuscules hurlées | « Le ver existe » (volontaire : motif) | — | Coquilles à confirmer contre les originaux : « ENTENDR » → « ENTENDRE » ; « TUTE DÉGUISES » → « TU TE DÉGUISES » ; « LEUR REVENDICATION SACERDOTALES » → « LEURS REVENDICATIONS SACERDOTALES » ; « UN OASIS » → « UNE OASIS ». | L'en-tête (non visible) annonce « juin à octobre 2026 », mais les entrées vont jusqu'au 22 novembre 2026. Mention d'Hitler en couche cachée, sans le mot interdit : informatif. | Fautes volontaires « destruit », « je m'en va », « estudiantes » | P3 | à confirmer par l'auteur |
| cachot-plan.js | Plan des cachots | script de navigation | Ouvrir le plan, faire réagir le baptistère | Muet ; bruitages (ploc, rire) | — | — | Aucune chaîne visible propre ; le plan reprend les libellés HTML. | — | Le rire du ver au baptistère | — | RAS |
| cachot-chapelle.js | Zones de la chapelle | script d'interaction | Décrire vitrail, vitres, gravats et enregistrement | Constat sobre, inquiétude | Phrase du vitrail reprise de la page (volontaire : écho) | — | Clair | Aucune : « REC 14/07/2026 » concorde avec la page. | « Quelqu'un filmait. Personne ne dit qui, ni pour qui. » | — | RAS |
| dedale.js | Salles, traces et messages du dédale | script de jeu et textes | Guider le parcours, décrire salles et traces | Guide sobre ; traces érudites et grivoises | « ← REBROUSSER CHEMIN » et « ← REVENIR SUR SES PAS » (accidentelle : deux libellés pour la même action) ; chute finale de chaque trace (gabarit) | — | Les erreurs de réponse tutoient (« Raté. Le fluide te remercie. »), la narration vouvoie. La trace « Le livre enchaîné » décrit un « rouleau ». Les erreurs de son sont claires. | Amélie Bosquet, 1845 : conforme à livre.json. Kitz-Latouch : graphie constante dans le dépôt. | « Les pages sont collées par l'humidité. Réessayez plus tard. » ; Villon ; confrérie des Conards ; « Même sous terre, Rouen trouve encore de quoi se foutre des puissants. » | P3 | à confirmer par l'auteur |
| dedale-3d.js | Rendu 3D du dédale | script technique | Rendu 3D, messages console seulement | Technique | — | — | Aucune chaîne visible. La console écrit « Le dedale » sans accent (non visible). | — | — | — | RAS |
| livre.js + livre.json | Liseuse « La Normandie romanesque et merveilleuse » | liseuse et métadonnées | Lire, chercher et marquer le livre de 1845 | Interface sobre, erreurs diégétiques | « Réessayez » dans deux erreurs (gabarit) | — | « Déchiffrage du livre… » ; coquille possible : « Déchiffrage » → « Déchiffrement » (à confirmer). L'aide sur les chiffres romains est claire. La lacune est signalée : « Un feuillet manque : pages 367 et 368. » | Aucune : Bosquet, Techener / Le Brument, 1845, 546 pages, cohérent avec la trace de dedale.js. | « sortiléges » (graphie de 1845) ; « Quelques mots abîmés peuvent échapper à la recherche. » | P3 | à confirmer par l'auteur |
| ver.js | Ver animé | script d'animation | Faire ramper le Ver, ouvrir son dialogue | Ludique, minimal | — | — | Infobulle claire : « Parler au Ver du baptistère · glisser pour le faire ramper ». | Aucune : le commentaire interne concorde avec le bestiaire (Vampirium, Kobal). | — | — | RAS |
| coins.js (voix du Ver) | Dialogue local du Ver | dialogue de personnage | Répondre sur le lore, le cachot et les égouts ; donner des énigmes | Gouaille servile, ironie de coulisses | « suspendre le sérieux » ×2 (accidentelle) ; « Moi, je… » en tête de nombreuses répliques (gabarit) | « Sa critique vise le partisanisme, quand un camp devient une identité et remplace la discussion » ; « ce n'est pas une raison pour faire du mal aux gens » | Infobulle « Le Ver, l'Oracle : questions sur le lore » (anglicisme). Accueil des égouts « Ne lève pas la bouche. » (« la tête » ? à confirmer). Questions de relance en série sur le modèle « X ou Y ? ». Énigmes des reliques non citées. | « Kobal possède la Créature et Madame Edwarda » : la possession d'Edwarda n'est pas attestée dans le bestiaire du Ver. Genre : « opéra gothique électronique catholique traditionnel » ici, contre « chanson gothique et baroque, post-punk » chez Tristana. | « Je suis payé en courants d'air » ; « Il suffit d'être plus étroit que leurs certitudes. » ; sortie du personnage vers le 3114 ou le 112 | P3 | à confirmer par l'auteur |
| coins.js (interface partagée, Tristana) | Panneau de dialogue en mode Tristana | interface et dialogue publics | Consentement IA, dictée, erreurs, réponses de Tristana | Tristana vouvoie ; l'interface tutoie | « Réessaie » dans quatre erreurs IA (gabarit) | — | Sur le site public, l'interface tutoie alors que Tristana vouvoie : « Ta question à Tristana », « Tu modifies ta question », « Dicter ta question », « Copie impossible : sélectionne le texte à la main. ». Le fournisseur d'IA n'est nommé que via « En savoir plus ». « le service doit être mis à jour » ne dit pas qui agit. | Les mentions légales disent « dans le panneau du Ver » ; le panneau public est celui de Tristana, ce qui n'est précisé que plus loin. | Avis de dictée nommant Google, Microsoft ou Apple ; « Elle peut se tromper ; n'envoyez rien de confidentiel. » | P2 | défaut véritable |

Total : 20 lignes, soit P1 : 3, P2 : 2, P3 : 7 et — : 8.

## Synthèse

1. **P1 : le nombre de films se contredit.**
   - « Quarante films » apparaît sur /cachot/, en surtitre de /cachot/archives/ et sur /cachot/puanteur-putride/. La méta des archives dit « trente et dix films ».
   - La page des archives affiche pourtant « 32 films » et « 10 films », soit 42, et sa liste compte bien 32 + 10.
   - L'auteur doit fixer le chiffre canonique.
2. **P2 : le paiement n'est pas signalé** sur /cachot/kavod-tinkiwizkhi/respects/.
   - « ALLUMER UN CIERGE » ouvre un paiement PayPal de 1,00 EUR. Aucune mention de montant, de paiement ou de PayPal n'est visible.
   - Le titre « Payer ses respects » n'en tient pas lieu.
   - Les retours de cachot.js n'en parlent pas non plus.
   - Une obligation légale d'affichage pour un bouton de commande est possible ; elle n'a pas été vérifiée.
3. **P2 : le tutoiement de l'interface contredit la voix de Tristana** sur le site public (coins.js).
   - Le consentement IA a une variante au vouvoiement, ce qui montre l'intention.
   - Les libellés de saisie, de dictée, de copie et d'erreur restent au tutoiement.
4. **P3, à confirmer : chronologie du meurtre de Kavod.**
   - Le film de Noo-Noo est daté du 25 mai 2014 ; Kavod meurt le 15 février 2015, « à la suite d'un meurtre filmé ».
   - « juste avant La Mort » est inexact.
   - PUANTEUR reste condamné alors que le film « lui donne raison ». Rien ne permet de trancher entre un choix narratif et une erreur.
5. **P3, à confirmer : l'anniversaire de PUANTEUR.** « PUANTEUR a un an ! » (22 mars 2016) ne s'accorde ni avec « se dévoile au grand jour » (6 juillet 2015), ni avec la « venue au monde » (16 juillet 2015).
6. **P3, à confirmer : la topographie.** Le cachot est « sous les égouts », mais aussi logé « comme la crypte sous le chœur » d'un château. Les deux boutons « REMONTER AUX ÉGOUTS » et « REMONTER AU CHÂTEAU » laissent la verticale ambiguë.
7. **P3 : les graphies varient.**
   - « Puanteur Putride » (plan) contre « PUANTEUR PUTRIDE » ailleurs.
   - « Ver » (égouts, coins.js, ver.js) contre « ver » (plan des cachots, tweets, légendes du bestiaire).
   - « cachot » contre « cachots » ; « Le Baron » contre « le Baron ».
   - Points cohérents à garder : Kitz-Latouch ; Panvampirium et Vampirium, qui désignent deux lieux distincts du canon.
8. **P3 : la voix du Ver s'émousse** dans coins.js.
   - Des répliques de garde-fou ou d'essai (« partisanisme », « faire du mal aux gens ») sonnent comme un assistant générique.
   - « suspendre le sérieux » revient deux fois et « Moi, je… » ouvre trop de répliques.
   - Les relances « X ou Y ? » sont mécaniques.
9. **P3 : la cohérence du dédale** (dedale.js).
   - Les erreurs tutoient, la narration vouvoie.
   - Le retour a deux libellés.
   - Chaque trace finit sur une chute aphoristique.
   - « livre » et « rouleau » désignent le même objet.
10. **P3 : formulations isolées.**
    - L'essai moralisant de /cachot/puanteur-putride/ franchit le quatrième mur.
    - Coquilles à confirmer dans cachot-paroles.js (« ENTENDR », « TUTE »).
    - « Déchiffrage » dans livre.js.
    - L'anglicisme « lore » dans l'infobulle du Ver.

## Choix stylistiques à protéger

- Teletubbies et Schtroumpfs détournés : Noo-Noo, TinkiWizkhi, Laa-Laa, Gargamélites (/cachot/noo-noo/, /cachot/archives/, /cachot/puanteur-putride/).
- Graphie alternée « La vÉrItÉ SuR KaVoD ! C'EsT TrÈs gRaVe ! » (/cachot/kavod-tinkiwizkhi/).
- Plan liturgique : portail, nef, bas-côtés, chœur, abside, absidioles (/cachot/).
- Latin et épitaphe : « Requiescat in pace », « ? – 2015 ap. J.-C. », « Reviens Kavod, s'il te plaît. » (/cachot/kavod-tinkiwizkhi/respects/).
- Litanie : Saint Romain de Rouen, Notre-Dame de Bonsecours, Sainte Thérèse de Lisieux… (/cachot/puanteur-putride/).
- « Renonçons au péché. La Mort vient. » (/cachot/).
- Pastiche de presse de la Gazette (/cachot/gazette/page-13/).
- Tweets bruts « tels que publiés », avec leurs fautes volontaires (cachot-paroles.js).
- Erreurs diégétiques :
  - « Les pages sont collées par l'humidité. Réessayez plus tard. » (dedale.js) ;
  - « Cette page refuse de s'ouvrir. Réessayez plus tard. » (livre.js).
- Traces érudites rouennaises : Villon, Amélie Bosquet, confrérie des Conards, la Gargouille (dedale.js).
- « sortiléges », graphie de 1845 (livre.json).
- Voix du Ver :
  - « Je suis payé en courants d'air » ;
  - « Les grandes cérémonies ont toujours quelques problèmes de plomberie. » (coins.js).
- Sortie du personnage en cas de détresse : « Je reste un personnage, pas un soignant. », puis le 3114 et le 112 (coins.js).
- Transparence de la dictée : « ton navigateur transmet ta voix à son service de reconnaissance (Google, Microsoft ou Apple) » (coins.js).

## Limites

- Non lu : l'OCR `egouts/normandie-romanesque/texte.json` (970 Ko).
- Non audités : les registres `oracle-*.json`, seulement sondés.
- Non observées : les réponses générées par l'IA distante.
- `coins.js` a été lu par extraction de chaînes et par des passages ciblés. Des répliques assemblées dynamiquement peuvent manquer.
- Aucun rendu navigateur n'a été fait. Les états dynamiques (bulles, toasts, `h2` des égouts, retour PayPal) sont déduits du code.
- Le corpus concatène les `<title>` SVG du plan au titre de page et répète le plan. C'est un artefact d'extraction, pas un défaut.
- Les secrets ne sont ni cités ni évalués pour leur justesse interne : énigmes, réponses, codes, empreinte, itinéraire, emplacements des reliques, indices de Tristana et du Ver vers les couches cachées.
- Non vérifiés :
  - les lieux et faits réels hors dépôt (fontaine Sainte-Marie, Conards) ;
  - la conformité juridique du paiement ;
  - les témoignages réels cités par le Ver en Mode Putride.
- La partie publique de Tristana n'est auditée que pour l'interface partagée.
