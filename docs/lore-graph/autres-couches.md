# Graphe du lore — Cachot, Égouts, Ver et site public

Table détaillée de [LORE-GRAPH](../LORE-GRAPH.md). Extraite le 2026-12-27 ; citations contrôlées automatiquement contre les sources.

**Périmètre.** Couches couvertes :
- le **Cachot** : `cachot/**`, `cachot*.js` ;
- les **Égouts** : `egouts/index.html`, `dedale.js`, `livre.js` ;
- le **Ver** : `coins.js`, `ver.js` ;
- le **site public** : `index.html`, `biographie/`, `discographie/**`, `videos/**`, `video/**`, `nouvelles/**`, `presse/`, `en/press/`, `la-creature-du-marais/`, `faq/`, `merch/`, `_includes/discographie-content.html`, `_data/clip_galleries.yml` ;
- `README.md`.

Les pages `mode-putride*` sont exclues. `docs/CHARACTERS.md` et `docs/LORE.md` ont servi de comparaison seulement. Ils ne sont jamais cités comme source.

**Légende des statuts**
- *fait public vérifiable* : date, durée, liste de titres ou crédit tels que le site public les affiche. Ils ne sont pas vérifiés hors du site.
- *canon affirmé* : la narration du site l’affirme sans l’attribuer à un locuteur.
- *canon affirmé (doc README)* : seul `README.md` l’affirme. C’est la documentation de maintenance.
- *témoignage attribué à X* : propos d’un locuteur fictif ou d’un document fictif (le Ver, Tristana, Kavod, *La Gazette du Prisonnier*, @TancredeCharon).
- *rumeur* : formulation de type « On dit… ».
- *inconnu* : nature ou portée non établie.
- *référence réelle* : lieu, personne, œuvre ou figure historique, religieuse ou mythologique du monde réel.

**Conventions**
- Les chemins partent de la racine du dépôt et les lignes sont numérotées à partir de 1.
- Les orthographes sont exactes (casse, apostrophes typographiques) et les citations font au plus 15 mots.
- Les dates sont reprises telles qu’écrites, y compris les dates postérieures à 2025.
- Pour une énigme, seule son existence est consignée.
- Deux noms ne sont fusionnés que si une source le dit explicitement.

## Entités

| id | type | nom exact | alias attestés | couche | source | statut |
|---|---|---|---|---|---|---|
| tancrede-charon | personnage (auteur) | Tancrède Charon | — | public, ver | presse/index.html:19 | fait public vérifiable |
| la-creature-du-marais | personnage | La Créature du Marais | « la Créature » | public, cachot, ver, égouts | faq/index.html:14 | fait public vérifiable |
| cul-pointu | personnage (nom d’artiste) | Cul-Pointu | — | public | faq/index.html:13 | fait public vérifiable |
| anna-o | personnage | Anna.o | — | public | discographie/omerta434/index.html:4 | fait public vérifiable |
| groupe-omerta434 | structure/organisation (groupe) | Omerta434 | — | public | discographie/omerta434/index.html:41 | fait public vérifiable |
| puanteur-putride-productions | structure/organisation | PUANTEUR PUTRIDE Productions | « PUANTEUR PUTRIDE » (cachot/puanteur-putride/index.html:43) ; « la maison » (cachot/puanteur-putride/index.html:70) ; « le label de la Créature du Marais » (coins.js:1470) | public, cachot, ver | faq/index.html:19 | canon affirmé |
| puanteur-putride | personnage | PUANTEUR PUTRIDE | « PUANTEUR » ; « LE TYRAN SATANIQUE » (cachot/puanteur-putride/index.html:34) ; « le Tyran Satanique » (cachot/index.html:58) | cachot, public | cachot/puanteur-putride/index.html:34 | canon affirmé |
| retard-tinables | structure/organisation (groupe) | les Retard-Tinables | — | public, cachot, ver | index.html:958 | canon affirmé |
| christophe-chevanne | personnage | Christophe Chevanne | — | public | index.html:958 | inconnu (réel ou fictif non précisé) |
| herve-martin | personnage | Hervé Martin | — | public | index.html:958 | inconnu (réel ou fictif non précisé) |
| jean-marie-gomis | personnage | Jean-Marie Gomis | — | public | index.html:958 | inconnu (réel ou fictif non précisé) |
| thierry-haye | personnage | Thierry Haye | — | public | index.html:958 | inconnu (réel ou fictif non précisé) |
| tristana | personnage | Tristana | « l’attachée de presse du site » (faq/index.html:24) | public, ver | presse/index.html:15 | canon affirmé |
| gillou | personnage | Gillou | — | public | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21 | inconnu |
| sanayahxoxo | personnage (actrice) | @sanayahxoxo | — | public | videos/la-cote-sainte-catherine/index.html:43 | fait public vérifiable |
| compte-tancredecharon | personnage (compte) | @TancredeCharon | — | cachot | cachot-paroles.js:4 | témoignage attribué à @TancredeCharon |
| album-les-machines-infernales | album | Les Machines Infernales | — | public, ver | discographie/les-machines-infernales/index.html:18 | fait public vérifiable |
| album-omerta434 | album | Omerta434 | — | public, ver | discographie/omerta434/index.html:4 | fait public vérifiable |
| album-chyren | album | Chyren | « Omerta434 : Chyren » (discographie/chyren/index.html:51) | public, cachot, ver | _includes/discographie-content.html:7 | fait public vérifiable |
| album-confiteor | album | Confiteor | — | public, ver | _includes/discographie-content.html:6 | fait public vérifiable |
| album-in-odium-fidei | album | In Odium Fidei | — | public, ver, doc | _includes/discographie-content.html:5 | fait public vérifiable (annoncé) |
| l-incontinence | inconnu (œuvre citée) | L’incontinence | — | public | index.html:958 | inconnu |
| jubile | chanson (single) | Jubilé | — | public, ver | discographie/jubile/index.html:18 | fait public vérifiable |
| miserables | chanson (single) | Misérables | — | public, ver | discographie/miserables/index.html:18 | fait public vérifiable |
| monsieur-clerge | chanson (single) | Monsieur Clergé | — | public, ver | discographie/monsieur-clerge/index.html:18 | fait public vérifiable |
| scatholique | chanson (single annoncé) | Scatholique | — | public, doc | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21 | fait public vérifiable (annoncé) |
| clip-chimaera-rothomagensis | clip | Chimaera Rothomagensis | — | public, égouts | videos/chimaera-rothomagensis/index.html:11 | fait public vérifiable |
| clip-la-cote-sainte-catherine | clip | La côte Sainte-Catherine | — | public | videos/la-cote-sainte-catherine/index.html:42 | fait public vérifiable |
| clip-la-chute | clip | La Chute | — | public | videos/la-chute/index.html:11 | fait public vérifiable |
| clip-dis-ferme-un-instant-les-yeux | clip | Dis, ferme un instant les yeux | « Version censurée » | public | videos/dis-ferme-un-instant-les-yeux/index.html:20 | fait public vérifiable |
| clip-miserables | clip | Misérables | — | public | video/clip-miserables/index.html:23 | fait public vérifiable |
| clip-monsieur-clerge | clip | Monsieur Clergé | — | public | discographie/monsieur-clerge/index.html:15 | fait public vérifiable |
| video-jubile | clip (vidéo) | Jubilé | — | public | discographie/jubile/index.html:20 | fait public vérifiable |
| clip-scatholique | clip (annoncé) | Scatholique | — | public, doc | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21 | fait public vérifiable (annoncé) |
| charmante-creature | chanson | Charmante Créature | — | public | discographie/les-machines-infernales/index.html:22 | fait public vérifiable |
| tous-les-appareils-se-mettent-en-action | chanson | Tous les Appareils se mettent en Action | — | public | discographie/les-machines-infernales/index.html:23 | fait public vérifiable |
| punitions-anales | chanson | Punitions Anales | — | public | discographie/les-machines-infernales/index.html:24 | fait public vérifiable |
| les-machines-avancent | chanson | Les Machines Avancent | — | public | discographie/les-machines-infernales/index.html:25 | fait public vérifiable |
| rouge-sang | chanson | Rouge Sang | — | public | discographie/les-machines-infernales/index.html:26 | fait public vérifiable |
| castration | chanson | Castration | — | public | discographie/les-machines-infernales/index.html:27 | fait public vérifiable |
| purgatoire | chanson | Purgatoire | — | public | discographie/les-machines-infernales/index.html:28 | fait public vérifiable |
| assimilation | chanson | Assimilation | — | public | discographie/les-machines-infernales/index.html:29 | fait public vérifiable |
| une-tendre-berceuse | chanson | Une Tendre Berceuse | — | public | discographie/les-machines-infernales/index.html:30 | fait public vérifiable |
| fletries | chanson | Flétries | — | public | discographie/les-machines-infernales/index.html:31 | fait public vérifiable |
| un-trou-beant | chanson | Un Trou Béant | — | public | discographie/les-machines-infernales/index.html:32 | fait public vérifiable |
| que-les-larmes | chanson | Que les Larmes | — | public | discographie/les-machines-infernales/index.html:33 | fait public vérifiable |
| defonce-par-les-machines | chanson | Défoncé par les Machines | — | public | discographie/les-machines-infernales/index.html:34 | fait public vérifiable |
| des-souvenirs | chanson | Des Souvenirs | — | public | discographie/les-machines-infernales/index.html:35 | fait public vérifiable |
| masochiste | chanson | Masochiste | — | public | discographie/les-machines-infernales/index.html:36 | fait public vérifiable |
| le-peuple | chanson | Le Peuple | — | public | discographie/les-machines-infernales/index.html:37 | fait public vérifiable |
| armoire-a-horreurs | chanson | Armoire à Horreurs | — | public | discographie/les-machines-infernales/index.html:38 | fait public vérifiable |
| mange-la-merde | chanson | Mange la Merde | — | public | discographie/les-machines-infernales/index.html:39 | fait public vérifiable |
| tes-guerres-internes | chanson | Tes Guerres Internes | — | public | discographie/les-machines-infernales/index.html:40 | fait public vérifiable |
| redemption | chanson | Rédemption | — | public | discographie/les-machines-infernales/index.html:41 | fait public vérifiable |
| preambule | chanson | Préambule | — | public | discographie/omerta434/index.html:22 | fait public vérifiable |
| la-chambre-de-sodome | chanson | La Chambre de Sodome | — | public | discographie/omerta434/index.html:23 | fait public vérifiable |
| possede-par-les-bras-de-morphee | chanson | Possédé par les bras de Morphée | — | public | discographie/omerta434/index.html:24 | fait public vérifiable |
| arriere-gout | chanson | Arrière-goût | — | public | discographie/omerta434/index.html:25 | fait public vérifiable |
| au-bord-du-vice | chanson | Au bord du vice | — | public | discographie/omerta434/index.html:26 | fait public vérifiable |
| perdition | chanson | Perdition | — | public | discographie/omerta434/index.html:27 | fait public vérifiable |
| filature | chanson | Filature | — | public | discographie/omerta434/index.html:28 | fait public vérifiable |
| putrides-emanations | chanson | Putrides émanations | — | public | discographie/omerta434/index.html:29 | fait public vérifiable |
| transition | chanson | Transition | — | public | discographie/omerta434/index.html:30 | fait public vérifiable |
| romance | chanson | Romance | — | public | discographie/omerta434/index.html:31 | fait public vérifiable |
| avancee-a-tatons | chanson | Avancée à tâtons | — | public | discographie/omerta434/index.html:32 | fait public vérifiable |
| l-enfer-c-est-les-autres | chanson | L’Enfer, c’est les autres | — | public | discographie/omerta434/index.html:33 | fait public vérifiable |
| braises | chanson | Braises | — | public | discographie/omerta434/index.html:34 | fait public vérifiable |
| la-nuit-nuptiale-a-rouen | chanson | La nuit nuptiale à Rouen | — | public | discographie/omerta434/index.html:35 | fait public vérifiable |
| les-champs-sombres-et-chaotiques | chanson | Les champs sombres et chaotiques | — | public | discographie/omerta434/index.html:36 | fait public vérifiable |
| jesus-et-hades | chanson | Jésus et Hadès | — | public | discographie/omerta434/index.html:37 | fait public vérifiable |
| epilogue | chanson | Épilogue | — | public | discographie/omerta434/index.html:38 | fait public vérifiable |
| le-fils-prodigue | chanson | Le Fils Prodigue | — | public | discographie/chyren/index.html:22 | fait public vérifiable |
| recapitulatif-historique | chanson | Récapitulatif Historique | — | public | discographie/chyren/index.html:23 | fait public vérifiable |
| les-temps-sont-la | chanson | Les Temps sont là | — | public | discographie/chyren/index.html:24 | fait public vérifiable |
| d-une-humeur-a-fables | chanson | D’une Humeur à Fables | — | public | discographie/chyren/index.html:25 | fait public vérifiable |
| refuge | chanson | Refuge | — | public | discographie/chyren/index.html:26 | fait public vérifiable |
| il-existe-un-homme | chanson | Il Existe un Homme | — | public | discographie/chyren/index.html:27 | fait public vérifiable |
| gesta-dei-per-francos | chanson | Gesta Dei per Francos | — | public | discographie/chyren/index.html:28 | fait public vérifiable |
| le-cavalier-blanc | chanson | Le Cavalier Blanc | — | public | discographie/chyren/index.html:29 | fait public vérifiable |
| catastrophes | chanson | Catastrophes | — | public | discographie/chyren/index.html:30 | fait public vérifiable |
| la-rue-des-carmes | chanson | La rue des Carmes | — | public | discographie/chyren/index.html:31 | fait public vérifiable |
| la-compagne-des-derniers-jours | chanson | La Compagne des Derniers Jours | — | public | discographie/chyren/index.html:32 | fait public vérifiable |
| le-lys-m-a-fait-voir-sa-gloire | chanson | Le Lys m’a fait voir sa Gloire | — | public | discographie/chyren/index.html:33 | fait public vérifiable |
| babylone | chanson | Babylone | — | public | discographie/chyren/index.html:34 | fait public vérifiable |
| l-antechrist | chanson | L’Antéchrist | — | public | discographie/chyren/index.html:35 | fait public vérifiable |
| l-avertissement | chanson | L’Avertissement | — | public | discographie/chyren/index.html:36 | fait public vérifiable |
| la-marque-de-la-bete | chanson | La Marque de la Bête | — | public | discographie/chyren/index.html:37 | fait public vérifiable |
| la-mort | chanson | La Mort | — | public | discographie/chyren/index.html:38 | fait public vérifiable |
| funerailles | chanson | Funérailles | — | public | discographie/chyren/index.html:39 | fait public vérifiable |
| 42-mois-d-horreur | chanson | 42 mois d’Horreur | — | public | discographie/chyren/index.html:40 | fait public vérifiable |
| offrons-a-dieu-le-sang-des-morts | chanson | Offrons à Dieu le Sang des Morts | — | public | discographie/chyren/index.html:41 | fait public vérifiable |
| adieux-a-rouen | chanson | Adieux à Rouen | — | public | discographie/chyren/index.html:42 | fait public vérifiable |
| l-appel-des-elus | chanson | L’Appel des Élus | — | public | discographie/chyren/index.html:43 | fait public vérifiable |
| chyren-titre | chanson | Chyren | — | public | discographie/chyren/index.html:44 | fait public vérifiable |
| la-derniere-croisade | chanson | La Dernière Croisade | — | public | discographie/chyren/index.html:45 | fait public vérifiable |
| regnum-dei-hic-est | chanson | Regnum Dei hic Est | — | public | discographie/chyren/index.html:46 | fait public vérifiable |
| extreme-onction | chanson | Extrême-Onction | — | public | discographie/chyren/index.html:47 | fait public vérifiable |
| aimant-et-mal-aime | chanson | Aimant et mal-aimé | — | public | discographie/confiteor/index.html:22 | fait public vérifiable |
| la-cote-sainte-catherine | chanson | La côte Sainte-Catherine | — | public | discographie/confiteor/index.html:23 | fait public vérifiable |
| mourir-sans-mourir | chanson | Mourir sans mourir | — | public | discographie/confiteor/index.html:24 | fait public vérifiable |
| lugubre-beaute | chanson | Lugubre Beauté | — | public | discographie/confiteor/index.html:25 | fait public vérifiable |
| solution-finale | chanson | Solution Finale | — | public | discographie/confiteor/index.html:26 | fait public vérifiable |
| nabuchodonosor | chanson | Nabuchodonosor | — | public | discographie/confiteor/index.html:27 | fait public vérifiable |
| caverne | chanson | Caverne | — | public | discographie/confiteor/index.html:28 | fait public vérifiable |
| la-tentation-incarnee | chanson | La Tentation Incarnée | — | public | discographie/confiteor/index.html:29 | fait public vérifiable |
| in-morte-sumus | chanson | In Morte Sumus | — | public | discographie/confiteor/index.html:30 | fait public vérifiable |
| gravats-d-hier | chanson | Gravats d’Hier | — | public | discographie/confiteor/index.html:31 | fait public vérifiable |
| le-caveau-des-artistes | chanson | Le Caveau des Artistes | — | public | discographie/confiteor/index.html:32 | fait public vérifiable |
| o-salutaris-hostia | chanson | O Salutaris Hostia | — | public | discographie/confiteor/index.html:33 | fait public vérifiable |
| l-excommunie | chanson | L’Excommunié | — | public | discographie/confiteor/index.html:34 | fait public vérifiable |
| oasis | chanson | Oasis | — | public | discographie/confiteor/index.html:35 | fait public vérifiable |
| lubricite | chanson | Lubricité | — | public | discographie/confiteor/index.html:36 | fait public vérifiable |
| le-monstre | chanson | Le Monstre | — | public | discographie/confiteor/index.html:37 | fait public vérifiable |
| licencieuserie-interdite | chanson | Licencieuserie Interdite pour Cause de Racisme Assumé | — | public | discographie/confiteor/index.html:38 | fait public vérifiable |
| le-soleil-disparait | chanson | Le Soleil disparaît | — | public | discographie/confiteor/index.html:39 | fait public vérifiable |
| le-proscrit-des-cent-vedettes | chanson | Le Proscrit des Cent Vedettes | — | public | discographie/confiteor/index.html:40 | fait public vérifiable |
| oraison | chanson | Oraison | — | public | discographie/confiteor/index.html:41 | fait public vérifiable |
| la-nausee-de-tout | chanson | La Nausée de Tout | — | public | discographie/confiteor/index.html:42 | fait public vérifiable |
| la-nuit-du-15-octobre | chanson | La Nuit du 15 octobre | — | public | discographie/confiteor/index.html:43 | fait public vérifiable |
| la-regente-de-mes-soucis | chanson | La Régente de mes Soucis | — | public | discographie/confiteor/index.html:44 | fait public vérifiable |
| ora-pro-me | chanson | Ora pro me ad Dominum Deum nostrum | — | public | discographie/confiteor/index.html:45 | fait public vérifiable |
| charia-blanche | chanson | Charia Blanche | — | public | discographie/confiteor/index.html:46 | fait public vérifiable |
| domine-salvam-fac-galliam | chanson | Domine, salvam fac Galliam | — | public | discographie/confiteor/index.html:47 | fait public vérifiable |
| ego-te-glorifico | chanson | Ego te Glorifico | — | public | discographie/confiteor/index.html:48 | fait public vérifiable |
| qu-on-m-accorde-mon-eve | chanson | Qu’on m’accorde mon Ève | — | public | discographie/confiteor/index.html:49 | fait public vérifiable |
| le-signe | chanson | Le Signe | — | public | discographie/confiteor/index.html:50 | fait public vérifiable |
| dis-ferme-un-instant-les-yeux | chanson | Dis, ferme un instant les yeux | — | public | discographie/confiteor/index.html:51 | fait public vérifiable |
| le-sot-valet-de-coeur | chanson | Le sot valet de cœur | — | public | discographie/confiteor/index.html:52 | fait public vérifiable |
| panegyrique-de-l-inconscience | chanson | Panégyrique de l’Inconscience | — | public | discographie/confiteor/index.html:53 | fait public vérifiable |
| chimaera-rothomagensis | chanson | Chimaera Rothomagensis | — | public, égouts | discographie/confiteor/index.html:54 | fait public vérifiable |
| la-chute | chanson | La Chute | — | public, ver | discographie/confiteor/index.html:55 | fait public vérifiable |
| le-ver | personnage | le Ver du baptistère | « le Ver » ; « Le Ver, l’Oracle » (coins.js:179) | ver, égouts, cachot, public | coins.js:163 | canon affirmé (README.md:196) ; autoportrait = témoignage attribué au Ver |
| kobal | personnage | Kobal | — | ver, doc | coins.js:163 | témoignage attribué au Ver ; canon affirmé (doc README, README.md:196) |
| gargouille-de-rouen | personnage | la Gargouille de Rouen | « the Gargoyle of Rouen » (en/press/index.html:95) | public, ver, doc | index.html:839 | canon affirmé |
| gargouille-du-collecteur | inconnu (figure ou objet) | la Gargouille | — | égouts | dedale.js:52 | canon affirmé (identité non précisée) |
| madame-edwarda | personnage | Madame Edwarda | — | public, ver | video/clip-miserables/index.html:38 | canon affirmé (légende) ; témoignage attribué au Ver (coins.js:1383) |
| les-vampires | famille (groupe) | les vampires | — | ver, cachot | coins.js:163 | témoignage attribué au Ver ; canon affirmé (cachot/puanteur-putride/index.html:46) |
| vampirix | inconnu | Vampirix | — | ver | coins.js:168 | inconnu (seulement nommé dans une question) |
| ephebus | personnage | Éphébus | — | public, cachot, égouts | biographie/index.html:44 | canon affirmé |
| famille-d-ephebus | famille | la famille d’Éphébus | — | cachot | cachot/chapelle/index.html:35 | canon affirmé |
| ephebelle | personnage | Éphébelle | — | public | index.html:1317 | canon affirmé (légende photo) |
| fecalitus | inconnu (lieu ou personnage) | Fécalitus | — | public | index.html:1309 | inconnu |
| tritus | personnage | Tritus | — | public | index.html:1323 | canon affirmé (légende photo) |
| ratus | personnage | Ratus | — | public | index.html:1350 | canon affirmé (légende photo) |
| delice | inconnu | Délice | — | public | index.html:1360 | inconnu (légende photo) |
| ange-noir | personnage | Ange noir | « L’ange noir » (_data/clip_galleries.yml:55) | public | _data/clip_galleries.yml:41 | canon affirmé (légende) |
| professeur-sida | personnage | professeur Sida | — | public | _data/clip_galleries.yml:81 | inconnu |
| diva | personnage | Diva | « Diva des poubelles » (index.html:1312, non fusionné d’office) | public | _data/clip_galleries.yml:77 | inconnu |
| fourolle | inconnu | la Fourolle | — | ver | coins.js:1395 | témoignage attribué au Ver |
| epouvantus-diallo | personnage | Épouvantus Diallo | « père Kitz-Latouch » ; « père qui se la touche » (README.md:605-606) | doc, égouts | README.md:605 | canon affirmé (doc README) |
| kavod-tinkiwizkhi | personnage | Kavod TinkiWizkhi | « Kavod » | cachot | cachot/index.html:43 | canon affirmé |
| noo-noo | personnage | Noo-Noo | « aspirateur aux yeux écarquillés » (cachot/noo-noo/index.html:32) | cachot | cachot/noo-noo/index.html:34 | canon affirmé |
| baron-van-metzergerstein | personnage | Baron Van Metzergerstein | « Le Baron Van Metzergerstein » (cachot/archives/index.html:8) | cachot | cachot/puanteur-putride/index.html:38 | canon affirmé |
| fantomette-l-extravertie | personnage | Fantomette l’Extravertie | — | cachot | cachot/archives/index.html:37 | canon affirmé |
| eniacoc | personnage | Eniacoc | — | cachot | cachot/kavod-tinkiwizkhi/index.html:48 | témoignage attribué à Kavod (« Tchernobyl 2.0 ») |
| gerard | personnage | Gérard | — | cachot | cachot/kavod-tinkiwizkhi/index.html:51 | canon affirmé |
| gargamelites | structure/organisation | les Gargamélites | « les troupes des Gargamélites » | cachot | cachot/index.html:58 | canon affirmé |
| gargamel | personnage | Gargamel | — | cachot | cachot-paroles.js:305 | témoignage attribué à @TancredeCharon |
| les-autorites | structure/organisation | les autorités | — | cachot | cachot/noo-noo/index.html:46 | canon affirmé |
| araignee-des-cachots | personnage | l'araignée des cachots | — | cachot | cachot-paroles.js:1 | canon affirmé (commentaire de code) |
| chateau-de-fengsel | lieu | château de Fengsel | — | cachot | cachot/index.html:34 | canon affirmé |
| les-cachots | lieu | les cachots du château de Fengsel | « le cachot » (cachot/index.html:34) | cachot, égouts, doc | cachot/puanteur-putride/index.html:37 | canon affirmé |
| cachot-portail | lieu | Le portail | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-nef | lieu | La nef : les archives | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-bas-cote-nord | lieu | Bas-côté nord : Puanteur Putride | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-bas-cote-sud | lieu | Bas-côté sud : Noo-Noo | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-choeur | lieu | Le chœur : Kavod TinkiWizkhi | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-abside | lieu | L’abside : la tombe de Kavod | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-absidiole-nord | lieu | Absidiole nord : la Gazette, page 13 | — | cachot | cachot/index.html:43 | canon affirmé |
| cachot-absidiole-sud | lieu | Absidiole sud : la chapelle | — | cachot | cachot/index.html:43 | canon affirmé |
| chapelle-des-cachots | lieu | La chapelle désaffectée du château de Fengsel | « La chapelle des cachots » (cachot/chapelle/index.html:44) | cachot | cachot/chapelle/index.html:8 | canon affirmé |
| egouts | lieu | les égouts | — | cachot, égouts, public | cachot/index.html:34 | canon affirmé |
| baptistere | lieu | le baptistère | « la cuve du baptistère » (dedale.js:51) | ver, égouts, cachot | coins.js:163 | canon affirmé |
| reseau-de-baptisteres | structure/organisation (réseau) | réseau de baptistères | — | ver | ver.js:1 | canon affirmé (commentaire de code) |
| vampirium | lieu | le Vampirium | — | ver, doc, public | coins.js:163 | témoignage attribué au Ver ; nommé aussi README.md:21-22, _data/clip_galleries.yml:57 |
| remise-du-vampirium | lieu | La remise du Vampirium | — | égouts, doc | README.md:21-22 | canon affirmé (doc README) |
| panvampirium | inconnu (lieu ou événement) | Panvampirium | — | cachot, ver | cachot/puanteur-putride/index.html:46 | canon affirmé |
| theatres-de-l-enfer | lieu | les théâtres de l’Enfer | — | ver | coins.js:1383 | témoignage attribué au Ver |
| plantation-de-gaufres | lieu | plantation de gaufres | — | cachot | cachot/kavod-tinkiwizkhi/index.html:48 | témoignage attribué à Kavod |
| asiles | lieu | les asiles | — | cachot | cachot/puanteur-putride/index.html:35 | canon affirmé |
| saint-delice | inconnu | Saint-Délice | — | public | biographie/index.html:44 | inconnu |
| reseau-de-la-cote-sainte-catherine | lieu (souterrain fictif) | réseau de la côte Sainte-Catherine | — | égouts, doc | README.md:19 | canon affirmé (doc README) |
| dedale-niveau-chateau | lieu | I · Le château | — | égouts | dedale.js:24 | canon affirmé |
| dedale-niveau-souterrains | lieu | II · Les souterrains | — | égouts | dedale.js:26 | canon affirmé |
| dedale-niveau-caves | lieu | III · Les caves | — | égouts | dedale.js:28 | canon affirmé |
| dedale-niveau-egouts | lieu | IV · Les égouts | — | égouts | dedale.js:30 | canon affirmé |
| aqueduc-bas | lieu | aqueduc bas | — | égouts | dedale.js:39 | canon affirmé |
| chambre-polygonale | lieu | chambre polygonale | — | égouts | dedale.js:41 | canon affirmé |
| grand-reservoir | lieu | grand réservoir | — | égouts | dedale.js:44 | canon affirmé |
| puits-de-regard | lieu | puits de regard | — | égouts | dedale.js:46 | canon affirmé |
| collecteur | lieu | collecteur | — | égouts, doc | dedale.js:52 | canon affirmé |
| marecage-spirituel | lieu (notion) | marécage spirituel | — | public | la-creature-du-marais/index.html:15 | canon affirmé |
| post-france | lieu (notion) | post-France | — | public | index.html:700 | canon affirmé |
| moyen-age-2 | lieu (notion) | Moyen-âge 2 | « Moyen Âge 2 » (coins.js:530) | public, ver | discographie/miserables/index.html:20 | canon affirmé |
| gazette-du-prisonnier | archive (journal fictif) | La Gazette du Prisonnier | « la Gazette » (cachot/index.html:43) | cachot, ver | cachot/index.html:58 | canon affirmé (document fictif) |
| gazette-page-13 | archive | La Gazette du Prisonnier, page 13 | — | cachot | cachot/gazette/page-13/index.html:32 | canon affirmé (page déclarée jamais retrouvée) |
| dossier-medical-puanteur | archive | le dossier médical de PUANTEUR PUTRIDE | — | cachot | cachot/gazette/page-13/index.html:35 | canon affirmé (contenu inconnu) |
| document-tchernobyl-2-0 | archive | « Tchernobyl 2.0 » (document) | — | cachot | cachot/kavod-tinkiwizkhi/index.html:48 | canon affirmé ; contenu = témoignage attribué à Kavod |
| fonds-puanteur-putride | archive | Fonds PUANTEUR PUTRIDE | — | cachot | cachot/archives/index.html:37 | canon affirmé |
| fonds-baron | archive | Fonds du Baron Van Metzergerstein | — | cachot | cachot/archives/index.html:38 | canon affirmé |
| tweets-tancredecharon | archive | Tweets de @TancredeCharon, juin à octobre 2026 | — | cachot | cachot-paroles.js:4 | témoignage attribué à @TancredeCharon |
| blason-ppp | objet | le blason de PUANTEUR PUTRIDE Productions | « Le blason de la maison » | cachot | cachot/puanteur-putride/index.html:41 | canon affirmé |
| armoiries-ppp | objet | Armoiries de PUANTEUR PUTRIDE Productions | « ses armes » (cachot/puanteur-putride/index.html:70) | cachot | cachot/puanteur-putride/index.html:71 | canon affirmé |
| affiches-ppp | objet | trois affiches | — | cachot | cachot/puanteur-putride/index.html:67 | canon affirmé |
| affiche-la-france-putride | objet | La France Putride ! | — | cachot | cachot/puanteur-putride/index.html:68 | canon affirmé |
| litanie-ppp | objet (texte) | la litanie de PUANTEUR PUTRIDE Productions | — | cachot | cachot/puanteur-putride/index.html:72 | canon affirmé |
| traits-316 | objet | 316 traits | — | cachot | cachot/puanteur-putride/index.html:58 | canon affirmé |
| tete-a-antenne | objet (attribut) | la tête à antenne | — | cachot | cachot/puanteur-putride/index.html:47 | canon affirmé |
| costume-du-catholique-sage | objet (figure) | le costume du catholique sage | — | cachot | cachot/puanteur-putride/index.html:46 | canon affirmé |
| vitrail-d-ephebus | objet | Le vitrail d’Éphébus | — | cachot | cachot/chapelle/index.html:33 | canon affirmé |
| tombe-de-kavod | lieu | la tombe de Kavod | — | cachot | cachot/kavod-tinkiwizkhi/index.html:44 | canon affirmé |
| epitaphe-kavod | objet | l’épitaphe : « Reviens Kavod, s’il te plaît. » | « prière en légende » (cachot/kavod-tinkiwizkhi/index.html:53) | cachot | cachot/kavod-tinkiwizkhi/respects/index.html:113 | canon affirmé |
| masque-d-ephebus | objet | masque d’Éphébus | — | public | index.html:1345 | canon affirmé (légende photo) |
| bonnet-d-ephebelle | objet | Bonnet d’Éphébelle | — | public | index.html:1356 | canon affirmé (légende photo) |
| cagoule-de-fantomette | objet | Cagoule de Fantomette l’extravertie | — | public | index.html:1357 | canon affirmé (légende photo) |
| dictionnaire-infernal | objet | Dictionnaire infernal | — | public | _data/clip_galleries.yml:113 | inconnu (légende) |
| gobelet-du-gueux | objet | Le gobelet du gueux | — | égouts | dedale.js:59 | canon affirmé |
| livre-bosquet | objet | La Normandie romanesque et merveilleuse | « Un gros volume de 1845 » | égouts, doc | dedale.js:60 | référence réelle (ouvrage) ; liseuse livre.js:1 |
| pot-de-chambre | objet | Le pot de chambre | — | égouts | dedale.js:61 | canon affirmé |
| conduite-ancienne | objet | La conduite ancienne | — | égouts | dedale.js:62 | canon affirmé |
| livre-enchaine | objet | Le livre enchaîné | — | égouts | dedale.js:63 | canon affirmé |
| sceau-du-carnaval | objet | Le sceau du carnaval | — | égouts | dedale.js:64 | canon affirmé |
| obole-du-passeur | objet | L’obole du passeur | — | égouts | dedale.js:65 | canon affirmé |
| billet-tache | objet | Le billet taché | — | égouts | dedale.js:66 | canon affirmé |
| passage-du-pere-kitz-latouch | objet | Le passage du père Kitz-Latouch | — | égouts | dedale.js:67 | canon affirmé |
| sonnette-du-pere-kitz-latouch | objet | La sonnette du père Kitz-Latouch | — | doc | README.md:59 | canon affirmé (doc README) |
| tricycle | objet | Un tricycle | — | égouts | dedale.js:54 | canon affirmé |
| barque | objet | Une barque | — | égouts | dedale.js:52 | canon affirmé |
| lecteur-chimaera | objet | Chimaera Rothomagensis — l’écho du collecteur | « le lecteur de Chimaera Rothomagensis » (README.md:58) | égouts, doc | dedale.js:1050 | canon affirmé |
| film-fantomette-sadomaso-story | archive (film) | Fantomette Sadomaso Story | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-nouvelle-introduction-2 | archive (film) | Nouvelle Introduction #2 | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-enfant-anus-peureux | archive (film) | L’enfant qui avait un anus peureux | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-vieille-gertrude | archive (film) | L’histoire de la Vieille Gertrude ménopausée… | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-puanteur-la-fin | archive (film) | PUANTEUR PUTRIDE, la fin ? | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-fans-reagissent | archive (film) | Des fans réagissent à « PUANTEUR PUTRIDE, la fin ? » | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-puanteur-2017 | archive (film) | PUANTEUR PUTRIDE 2017 | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-trailer-le-retour | archive (film) | Trailer : PUANTEUR PUTRIDE, le Retour | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-famille-de-puanteur | archive (film) | La famille de PUANTEUR PUTRIDE | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-la-ou-est-puanteur | archive (film) | Là où est PUANTEUR maintenant, et il ne reviendra peut-être jamais… | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-end-2016 | archive (film) | #END (fonds PUANTEUR PUTRIDE) | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-blague-a-l-asile | archive (film) | PUANTEUR fait une petite blague à l’asile | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-triste-verite | archive (film) | La triste vérité sur PUANTEUR | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-puanteur-a-un-an | archive (film) | PUANTEUR a un an ! | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-edk-1 | archive (film) | EDK (Extermination des Kikoos) #1 | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-la-fin-de-puanteur | archive (film) | La Fin de PUANTEUR… | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-soleil-des-teletubbies | archive (film) | Compilation du soleil des Télétubbies | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-dans-ma-tete | archive (film) | Dans ma tête… | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-des-nouvelles-de-puanteur | archive (film) | Des nouvelles de PUANTEUR PUTRIDE | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-le-retour | archive (film) | PUANTEUR PUTRIDE : le Retour | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-videos-malsaines | archive (film) | Compilation de vidéos malsaines | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-le-reve-de-puanteur | archive (film) | Le rêve de PUANTEUR | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-gerard-et-le-papier-peint | archive (film) | Gérard et le papier peint | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-le-suicide | archive (film) | PUANTEUR PUTRIDE : le Suicide | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-ba1-la-resurrection | archive (film) | Bande-annonce n° 1 : PUANTEUR PUTRIDE, la Résurrection | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-ba-la-resurrection | archive (film) | Bande-annonce « PUANTEUR PUTRIDE : la Résurrection » | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-la-resurrection | archive (film) | PUANTEUR PUTRIDE : la Résurrection | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-laa-laa | archive (film) | Laa-Laa : un lundi comme les autres | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-3eme-nouvelle-introduction | archive (film) | 3ème nouvelle introduction | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-ba1-le-proces | archive (film) | Bande-annonce n° 1 : PUANTEUR PUTRIDE, le Procès | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-ba2-le-proces | archive (film) | Bande-annonce n° 2 : PUANTEUR PUTRIDE, le Procès | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-le-proces | archive (film) | Le Procès de PUANTEUR PUTRIDE (épisode pilote, saison 1 : L’épopée des disciples putrides) | — | cachot | cachot/archives/index.html:42 | canon affirmé |
| film-fabrication-des-salameche | archive (film) | La Fabrication des Salamèche | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-tchernobyl-2-0 | archive (film) | Tchernobyl 2.0 ! | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-verite-sur-kavod | archive (film) | La vÉrItÉ SuR KaVoD ! C’EsT TrÈs gRaVe ! | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-chanson-de-tchernobyl | archive (film) | La Chanson de Tchernobyl | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-kavod-australie | archive (film) | Kavod part en Australie ! | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-kavod-moldavie | archive (film) | Kavod TinkiWizkhi en Moldavie | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-anniversaire-de-kavod | archive (film) | L’anniversaire de Kavod | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-noo-noo | archive (film) | Noo-Noo | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-end-2015 | archive (film) | #END (fonds du Baron) | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| film-la-mort-de-kavod | archive (film) | La Mort de Kavod | — | cachot | cachot/archives/index.html:45 | canon affirmé |
| meurtre-de-kavod | événement | meurtre filmé (de Kavod) | « le meurtre par Noo-Noo » (cachot/kavod-tinkiwizkhi/index.html:53) | cachot | cachot/index.html:49 | canon affirmé |
| arrestation-de-puanteur | événement | appréhendé « au petit matin » | « À l’aube » (cachot/puanteur-putride/index.html:52) | cachot | cachot/index.html:58 | canon affirmé |
| proces-de-puanteur | événement | son procès | — | cachot | cachot/puanteur-putride/index.html:45 | canon affirmé |
| sentence-de-puanteur | événement | la sentence | — | cachot | cachot/puanteur-putride/index.html:55 | canon affirmé |
| naissance-de-fantomette | événement | naissance de Fantomette l’Extravertie | — | cachot | cachot/archives/index.html:37 | canon affirmé |
| puanteur-se-devoile | événement | PUANTEUR PUTRIDE se dévoile au grand jour | — | cachot | cachot/puanteur-putride/index.html:61 | canon affirmé |
| messe-de-l-horreur | événement | messe de l’horreur | « LA MESSE DE L'HORREUR » (cachot-paroles.js:117) | égouts, cachot | dedale.js:66 | canon affirmé (billet) ; témoignage attribué à @TancredeCharon (tweet) |
| enigme-porte-des-cachots | énigme | formulaire de porte des Égouts | — | égouts | egouts/index.html:34 | canon affirmé (existence seule) |
| enigme-cadenas-de-la-tombe | énigme | cadenas de la tombe de Kavod | — | cachot | cachot/kavod-tinkiwizkhi/respects/index.html:93 | canon affirmé (existence seule) |
| enigme-reliques | énigme | neuf reliques cachées | « les reliques cachées » (cachot-vie.js:284) | cachot, ver | cachot-vie.js:6 | canon affirmé (existence seule ; aussi coins.js:6-8) |
| enigme-code | énigme | « pour qui connaît le code » | — | cachot | cachot-vie.js (mécanisme non décrit) | canon affirmé (existence seule) |
| verrou-mode-putride | énigme (verrou) | mode putride « verrouillé » | — | doc | README.md:107 | canon affirmé (doc README ; existence seule) |
| rouen | lieu | Rouen | — | public, cachot, ver, égouts | presse/index.html:20 | référence réelle |
| normandie | lieu | Normandie | — | public | presse/index.html:20 | référence réelle |
| saint-patrice-de-rouen | lieu | Saint-Patrice de Rouen | « sa paroisse Saint-Patrice » (videos/chimaera-rothomagensis/index.html:27) | public | biographie/index.html:21 | référence réelle |
| gricigliano | lieu | Gricigliano | — | public | biographie/index.html:23 | référence réelle |
| cote-sainte-catherine | lieu | côte Sainte-Catherine | — | public | videos/la-chute/index.html:37 | référence réelle |
| saint-pierre-du-chatel | lieu | Saint-Pierre-du-Châtel | — | public | videos/la-cote-sainte-catherine/index.html:42 | référence réelle |
| ile-lacroix | lieu | île Lacroix | — | public | videos/la-cote-sainte-catherine/index.html:42 | référence réelle |
| seine | lieu | la Seine | — | public | videos/la-cote-sainte-catherine/index.html:42 | référence réelle |
| robec | lieu | Robec | — | public | videos/la-cote-sainte-catherine/index.html:48 | référence réelle |
| aubette | lieu | Aubette | — | public | videos/la-cote-sainte-catherine/index.html:48 | référence réelle |
| aitre-saint-maclou | lieu | aître Saint-Maclou | — | public | _data/clip_galleries.yml:47 | référence réelle |
| saint-maclou | lieu | Saint-Maclou | — | public | video/clip-miserables/index.html:53 | référence réelle |
| pont-boieldieu | lieu | pont Boieldieu | — | public | _data/clip_galleries.yml:45 | référence réelle |
| place-de-la-rougemare | lieu | place de la Rougemare | — | public | _data/clip_galleries.yml:55 | référence réelle |
| chapelle-saint-louis | lieu | chapelle Saint-Louis | — | public | _data/clip_galleries.yml:49 | référence réelle |
| maison-natale-de-fontenelle | lieu | maison natale de Fontenelle | — | public | _data/clip_galleries.yml:65 | référence réelle |
| rue-saint-romain | lieu | rue Saint-Romain | — | public | _data/clip_galleries.yml:67 | référence réelle |
| musee-des-antiquites | lieu | Musée des Antiquités | — | public | _data/clip_galleries.yml:69 | référence réelle |
| fontaine-sainte-marie | lieu | fontaine Sainte-Marie | — | public | _data/clip_galleries.yml:71 | référence réelle |
| croix-de-jeanne-d-arc | lieu | croix de Jeanne d’Arc | — | public | _data/clip_galleries.yml:73 | référence réelle |
| chapelle-vauquelin | lieu | Chapelle Vauquelin | — | public | _data/clip_galleries.yml:93 | référence réelle |
| cimetiere-de-l-ouest | lieu | cimetière de l’Ouest | — | cachot | cachot/kavod-tinkiwizkhi/index.html:44 | référence réelle |
| tchernobyl | lieu | Tchernobyl | — | cachot | cachot/kavod-tinkiwizkhi/index.html:48 | référence réelle |
| moldavie | lieu | Moldavie | — | cachot | cachot/archives/index.html:45 | référence réelle |
| australie | lieu | Australie | — | cachot | cachot/archives/index.html:45 | référence réelle |
| fetes-jeanne-d-arc | événement | fêtes Jeanne d’Arc | — | public | video/clip-miserables/index.html:23 | référence réelle |
| saint-romain | personnage | Saint Romain de Rouen | « saint Romain » ; « Saint Romain, patron saint of Rouen » (en/press/index.html:95) | public, cachot | cachot/puanteur-putride/index.html:72 | référence réelle |
| notre-dame-de-bonsecours | personnage | Notre-Dame de Bonsecours | — | cachot | cachot/puanteur-putride/index.html:72 | référence réelle |
| saint-michel-archange | personnage | Saint Michel Archange | — | cachot | cachot/puanteur-putride/index.html:72 | référence réelle |
| sainte-marie-d-egypte | personnage | Sainte Marie d’Égypte | — | cachot | cachot/puanteur-putride/index.html:72 | référence réelle |
| sainte-therese-de-lisieux | personnage | Sainte Thérèse de Lisieux | — | cachot | cachot/puanteur-putride/index.html:72 | référence réelle |
| jeanne-d-arc | personnage | Sainte Jeanne d’Arc | « Jeanne d’Arc » | cachot, public | cachot/puanteur-putride/index.html:72 | référence réelle |
| nostradamus | personnage | Nostradamus | — | public | discographie/chyren/index.html:51 | référence réelle |
| grand-chyren | personnage | Grand Chyren | — | public | discographie/chyren/index.html:51 | référence réelle (figure prophétique) |
| grand-monarque | personnage | Grand Monarque | — | public | biographie/index.html:24 | référence réelle (figure prophétique) |
| henri-v-de-la-croix | personnage | Henri V de la Croix | — | public | biographie/index.html:24 | référence réelle (figure prophétique) |
| marie-julie-jahenny | personnage | Marie-Julie Jahenny | — | public | biographie/index.html:24 | référence réelle |
| abbe-souffrant | personnage | abbé Souffrant | — | public | biographie/index.html:24 | référence réelle |
| secret-de-la-salette | objet (texte) | Secret de La Salette | — | public | biographie/index.html:24 | référence réelle |
| francois-villon | personnage | François Villon | « Villon » (dedale.js:59) | public, égouts | biographie/index.html:39 | référence réelle |
| huysmans | personnage | Joris-Karl Huysmans | « Huysmans » (index.html:702) | public | biographie/index.html:39 | référence réelle |
| baudelaire | personnage | Charles Baudelaire | « Baudelaire » (index.html:702) | public | biographie/index.html:39 | référence réelle |
| musset | personnage | Alfred de Musset | — | public | biographie/index.html:39 | référence réelle |
| rabelais | personnage | Rabelais | — | public | index.html:702 | référence réelle |
| verlaine | personnage | Verlaine | — | public | index.html:702 | référence réelle |
| celine | personnage | Céline | — | public | index.html:702 | référence réelle |
| jacques-le-lieur | personnage | Jacques Le Lieur | — | égouts | dedale.js:63 | référence réelle |
| confrerie-des-conards | structure/organisation | la confrérie des Conards | « les Conards » (README.md:57) | égouts, doc | dedale.js:64 | référence réelle |
| amelie-bosquet | personnage | Amélie Bosquet | — | égouts, doc | dedale.js:60 | référence réelle |
| gaalor | objet (marque) | GAALOR | — | égouts | dedale.js:62 | inconnu (marque inscrite sur l’objet ; référent réel non précisé par la source) |
| charon-passeur | personnage | Charon | « L’obole du passeur » (dedale.js:65) | égouts, doc | dedale.js:65 | référence réelle (mythologie) |
| teletubbies | structure/organisation (série) | Télétubbies | — | cachot | cachot/archives/index.html:42 | référence réelle |
| laa-laa | personnage | Laa-Laa | — | cachot | cachot/archives/index.html:42 | référence réelle |

## Relations

| sujet | relation | objet | source | citation ≤ 15 mots | statut |
|---|---|---|---|---|---|
| cul-pointu | est le nom de publication de | tancrede-charon | faq/index.html:13 | « Cul-Pointu est le nom sous lequel Tancrède Charon… publie sa musique » | fait public vérifiable |
| la-creature-du-marais | est le personnage de | tancrede-charon | faq/index.html:14 | « La Créature du Marais est son personnage et le nom du site » | fait public vérifiable |
| la-creature-du-marais | est le nom de scène de | tancrede-charon | presse/index.html:18 | « Nom de scène: La Créature du Marais · Cul-Pointu » | fait public vérifiable |
| la-creature-du-marais | a pour alias | cul-pointu | presse/index.html:29 | « La Créature du Marais, alias Cul-Pointu » | fait public vérifiable |
| la-creature-du-marais | est le projet artistique de | tancrede-charon | la-creature-du-marais/index.html:14 | « nom du projet artistique de Tancrède Charon » | fait public vérifiable |
| la-creature-du-marais | relève de | puanteur-putride-productions | la-creature-du-marais/index.html:14 | « au sein de PUANTEUR PUTRIDE Productions » | fait public vérifiable |
| tancrede-charon | a pour nom civil | Tancrède Charon | presse/index.html:19 | « Nom civil: Tancrède Charon » | fait public vérifiable |
| tancrede-charon | est situé à | rouen | presse/index.html:20 | « Rouen, Normandie, France » | fait public vérifiable |
| tancrede-charon | pousse la porte de | saint-patrice-de-rouen | biographie/index.html:21 | « En février 2022, Tancrède Charon pousse la porte de Saint-Patrice de Rouen » | fait public vérifiable |
| tancrede-charon | reçoit le baptême à | gricigliano | biographie/index.html:23 | « En juillet 2023, Tancrède reçoit le baptême à Gricigliano, en Italie. » | fait public vérifiable |
| tristana | tient le bureau de presse de | puanteur-putride-productions | presse/index.html:15 | « tient le bureau de presse et les archives de PUANTEUR PUTRIDE Productions » | canon affirmé |
| tristana | est attachée de presse du | site | faq/index.html:24 | « Tristana, l’attachée de presse du site » | canon affirmé |
| tristana | runs | puanteur-putride-productions (bureau de presse, archives) | en/press/index.html:18 | « Tristana runs the press office and the archives » | canon affirmé |
| tristana | est attachée de presse et archiviste de | puanteur-putride-productions | coins.js:164 | « attachée de presse et archiviste de PUANTEUR PUTRIDE Productions » | témoignage attribué à Tristana |
| puanteur-putride-productions | conserve | archives du projet | faq/index.html:19 | « conserve aussi les archives du projet » | fait public vérifiable |
| puanteur-putride-productions | conserve | traces de la première mythologie | cachot/puanteur-putride/index.html:43 | « conserve les traces de la première mythologie de la Créature » | canon affirmé |
| puanteur-putride-productions | est publisher de | jubile | discographie/jubile/index.html:15 | « "publisher" … PUANTEUR PUTRIDE Productions » | fait public vérifiable |
| groupe-omerta434 | est formé avec | anna-o | discographie/omerta434/index.html:41 | « Omerta434 est le nom du groupe formé avec Anna.o » | fait public vérifiable |
| album-omerta434 | est un album de | cul-pointu ; anna-o | discographie/omerta434/index.html:4 | « album de Cul-Pointu et Anna.o (2022) » | fait public vérifiable |
| album-omerta434 | porte le nom de | groupe-omerta434 | biographie/index.html:22 | « Omerta434, du nom du groupe qu’il forme avec Anna.o » | fait public vérifiable |
| album-omerta434 | est décrit comme | conte noir | discographie/omerta434/index.html:5 | « conte noir où un satyre et une femme errante se croisent » | fait public vérifiable |
| album-omerta434 | est « encore un conte » | — | biographie/index.html:22 | « C’est encore un conte, pas un journal de conversion. » | fait public vérifiable |
| album-les-machines-infernales | est le premier album de | cul-pointu | discographie/les-machines-infernales/index.html:44 | « premier album de Cul-Pointu, publié le 25 mai 2021 » | fait public vérifiable |
| album-les-machines-infernales | est le premier grand album sous le nom de | cul-pointu | biographie/index.html:18 | « premier grand album publié sous le nom de Cul-Pointu » | fait public vérifiable |
| album-les-machines-infernales | sort le | 25/05/2021 | _includes/discographie-content.html:9 | « 25/05/2021 · 20 titres · 49 min 30 s » | fait public vérifiable |
| album-omerta434 | sort le | 10/06/2022 | _includes/discographie-content.html:8 | « 10/06/2022 · 17 titres · 1 h 02 min 52 s » | fait public vérifiable |
| album-omerta434 | paraît le | 10 juin (2022) | biographie/index.html:22 | « Le 10 juin paraît Omerta434 » | fait public vérifiable |
| album-chyren | sort le | 01/11/2023 | _includes/discographie-content.html:7 | « 01/11/2023 · 26 titres · 1 h 28 » | fait public vérifiable |
| album-chyren | est publié par | la-creature-du-marais | discographie/chyren/index.html:51 | « Avec Chyren, publié le 1er novembre 2023, La Créature du Marais plonge » | fait public vérifiable |
| album-chyren | fait référence à | grand-chyren ; nostradamus | discographie/chyren/index.html:51 | « Le titre fait référence au Grand Chyren des Prophéties de Nostradamus » | fait public vérifiable |
| album-chyren | porte sur les plateformes le titre | « Omerta434 : Chyren » | discographie/chyren/index.html:51 | « l’album porte le titre « Omerta434 : Chyren » » | fait public vérifiable |
| album-chyren | est associé par titre à | groupe-omerta434 | discographie/chyren/index.html:51 | « a ajouté Omerta434 au titre pour l’associer au groupe formé avec Anna.o » | fait public vérifiable |
| album-chyren | s’ouvre sur / quitte / se referme sur | le-fils-prodigue ; adieux-a-rouen ; extreme-onction | discographie/chyren/index.html:50 | « « Adieux à Rouen » quitte la ville et « Extrême-Onction » le referme » | fait public vérifiable |
| album-chyren | est nourri par | grand-monarque ; henri-v-de-la-croix ; marie-julie-jahenny ; abbe-souffrant ; secret-de-la-salette | biographie/index.html:24 | « appartiennent aux motifs catholiques apocalyptiques qui nourrissent ce cycle » | fait public vérifiable |
| album-confiteor | sort le | 11/09/2024 | _includes/discographie-content.html:6 | « 11/09/2024 · 34 titres · 2 h 00 min 43 s » | fait public vérifiable |
| album-confiteor | compte | trente-quatre morceaux | discographie/confiteor/index.html:58 | « trente-quatre morceaux, d’une durée d’environ deux heures » | fait public vérifiable |
| album-in-odium-fidei | est annoncé comme | prochain album | _includes/discographie-content.html:5 | « Prochain album · 3 titres déjà sortis » | fait public vérifiable |
| album-in-odium-fidei | est marqué | à venir | discographie/in-odium-fidei/index.html:19 | « À VENIR » | fait public vérifiable |
| jubile | ouvre le chemin vers | album-in-odium-fidei | biographie/index.html:25 | « Jubilé (2025) ouvre le chemin vers In Odium Fidei » | fait public vérifiable |
| jubile | est le premier single de | album-in-odium-fidei | discographie/jubile/index.html:18 | « Premier single d’In Odium Fidei · 6 décembre 2025 · 3 min 34 s » | fait public vérifiable |
| jubile | est le manifeste de | puanteur-putride-productions | discographie/jubile/index.html:23 | « le premier manifeste d’une nouvelle époque pour PUANTEUR PUTRIDE Productions » | fait public vérifiable |
| tancrede-charon | construit le personnage de | poète maudit | discographie/jubile/index.html:23 | « Tancrède poursuit ainsi la construction de son personnage de poète maudit » | fait public vérifiable |
| jubile | a pour vidéo | video-jubile | discographie/jubile/index.html:20 | (identifiant vidéo affiché sur la page) | fait public vérifiable |
| miserables | est le second single de | album-in-odium-fidei | discographie/miserables/index.html:18 | « Second single d’In Odium Fidei · sorti le 31 octobre 2026 à 19 h 15 » | fait public vérifiable |
| miserables | a pour clip | clip-miserables | discographie/miserables/index.html:20 | « Le morceau et son clip sont sortis le 31 octobre 2026 à 19 h 15. » | fait public vérifiable |
| miserables | se situe dans | moyen-age-2 ; post-france | discographie/miserables/index.html:20 | « Moyen-âge 2 » ; « post-France » | fait public vérifiable |
| monsieur-clerge | est le troisième single de | album-in-odium-fidei | discographie/monsieur-clerge/index.html:18 | « Troisième single d’In Odium Fidei · piste 3 · sorti le 30 novembre 2026 » | fait public vérifiable |
| monsieur-clerge | a pour clip | clip-monsieur-clerge | discographie/monsieur-clerge/index.html:15 | « "uploadDate" » 2026-11-30T18:30 ; durée PT4M8S | fait public vérifiable |
| monsieur-clerge | est annoncé pour | 30 novembre, 18h30 | nouvelles/monsieur-clerge-rendez-vous-le-30-novembre/index.html:22 | « Le 30 novembre à 18h30, « Monsieur Clergé » et son clip sortiront. » | fait public vérifiable |
| monsieur-clerge | met en scène | fidèle rejeté | index.html:705 | « transformation d’un fidèle rejeté en épouvantail de sa propre paroisse » | fait public vérifiable |
| scatholique | est le quatrième single de | album-in-odium-fidei | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21 | « quatrième single d’In Odium Fidei » | fait public vérifiable (annoncé) |
| scatholique | est la piste 4 de | album-in-odium-fidei | README.md:707-708 | « piste 4 d'In Odium Fidei » | canon affirmé (doc README) |
| scatholique | a pour clip annoncé | clip-scatholique | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21 | clip annoncé « à 18 h 30 » | fait public vérifiable (annoncé) |
| scatholique | est annoncé dans un message « de la part de » | gillou | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21 | « Joyeux Noël de la part de Gillou et de ses légions chanoinesques » | canon affirmé |
| scatholique | met en scène | fidèle mis à la porte | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:22 | « un fidèle… mis à la porte de sa paroisse » | fait public vérifiable |
| ephebus | écoute le sermon dans | scatholique | nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:23 | « À Éphébus, cette fois, d’écouter le sermon » | canon affirmé |
| album-in-odium-fidei | contient (JSON-LD, pos. 1) | jubile | discographie/in-odium-fidei/index.html:15 | position 1 : Jubilé | fait public vérifiable |
| album-in-odium-fidei | contient (JSON-LD, pos. 2) | miserables | discographie/in-odium-fidei/index.html:15 | position 2 : Misérables | fait public vérifiable |
| album-in-odium-fidei | contient (JSON-LD, pos. 3) | monsieur-clerge | discographie/in-odium-fidei/index.html:15 | position 3 : Monsieur Clergé | fait public vérifiable |
| album-in-odium-fidei | liste visible | jubile « 2. » ; monsieur-clerge « 3. » ; miserables « ?. » | discographie/in-odium-fidei/index.html:23 | « 2. » Jubilé ; « 3. » Monsieur Clergé ; « ?. » Misérables | fait public vérifiable |
| tancrede-charon | cite comme influences | francois-villon ; huysmans ; baudelaire ; musset | biographie/index.html:39 | François Villon, Joris-Karl Huysmans, Charles Baudelaire, Alfred de Musset | fait public vérifiable |
| la-creature-du-marais | a pour influences | baudelaire ; rabelais ; francois-villon ; huysmans ; verlaine ; celine | index.html:702 | Baudelaire, Rabelais, Villon, Huysmans, Verlaine, Céline | fait public vérifiable |
| la-creature-du-marais | page de présentation évoque | marecage-spirituel | la-creature-du-marais/index.html:15 | « marécage spirituel » | canon affirmé (lien exact non précisé) |
| ephebus | est cité avec | saint-delice | biographie/index.html:44 | « Le personnage d’Éphébus et l’univers développé autour de Saint-Délice » | fait public vérifiable |
| album-les-machines-infernales | contient (piste 1) | charmante-creature | discographie/les-machines-infernales/index.html:22 | Charmante Créature | fait public vérifiable |
| album-les-machines-infernales | contient (piste 2) | tous-les-appareils-se-mettent-en-action | discographie/les-machines-infernales/index.html:23 | Tous les Appareils se mettent en Action | fait public vérifiable |
| album-les-machines-infernales | contient (piste 3) | punitions-anales | discographie/les-machines-infernales/index.html:24 | Punitions Anales | fait public vérifiable |
| album-les-machines-infernales | contient (piste 4) | les-machines-avancent | discographie/les-machines-infernales/index.html:25 | Les Machines Avancent | fait public vérifiable |
| album-les-machines-infernales | contient (piste 5) | rouge-sang | discographie/les-machines-infernales/index.html:26 | Rouge Sang | fait public vérifiable |
| album-les-machines-infernales | contient (piste 6) | castration | discographie/les-machines-infernales/index.html:27 | Castration | fait public vérifiable |
| album-les-machines-infernales | contient (piste 7) | purgatoire | discographie/les-machines-infernales/index.html:28 | Purgatoire | fait public vérifiable |
| album-les-machines-infernales | contient (piste 8) | assimilation | discographie/les-machines-infernales/index.html:29 | Assimilation | fait public vérifiable |
| album-les-machines-infernales | contient (piste 9) | une-tendre-berceuse | discographie/les-machines-infernales/index.html:30 | Une Tendre Berceuse | fait public vérifiable |
| album-les-machines-infernales | contient (piste 10) | fletries | discographie/les-machines-infernales/index.html:31 | Flétries | fait public vérifiable |
| album-les-machines-infernales | contient (piste 11) | un-trou-beant | discographie/les-machines-infernales/index.html:32 | Un Trou Béant | fait public vérifiable |
| album-les-machines-infernales | contient (piste 12) | que-les-larmes | discographie/les-machines-infernales/index.html:33 | Que les Larmes | fait public vérifiable |
| album-les-machines-infernales | contient (piste 13) | defonce-par-les-machines | discographie/les-machines-infernales/index.html:34 | Défoncé par les Machines | fait public vérifiable |
| album-les-machines-infernales | contient (piste 14) | des-souvenirs | discographie/les-machines-infernales/index.html:35 | Des Souvenirs | fait public vérifiable |
| album-les-machines-infernales | contient (piste 15) | masochiste | discographie/les-machines-infernales/index.html:36 | Masochiste | fait public vérifiable |
| album-les-machines-infernales | contient (piste 16) | le-peuple | discographie/les-machines-infernales/index.html:37 | Le Peuple | fait public vérifiable |
| album-les-machines-infernales | contient (piste 17) | armoire-a-horreurs | discographie/les-machines-infernales/index.html:38 | Armoire à Horreurs | fait public vérifiable |
| album-les-machines-infernales | contient (piste 18) | mange-la-merde | discographie/les-machines-infernales/index.html:39 | Mange la Merde | fait public vérifiable |
| album-les-machines-infernales | contient (piste 19) | tes-guerres-internes | discographie/les-machines-infernales/index.html:40 | Tes Guerres Internes | fait public vérifiable |
| album-les-machines-infernales | contient (piste 20) | redemption | discographie/les-machines-infernales/index.html:41 | Rédemption | fait public vérifiable |
| redemption | marque le début du | tournant spirituel | biographie/index.html:18 | « marque le début du tournant spirituel » | fait public vérifiable |
| album-omerta434 | contient (piste 1) | preambule | discographie/omerta434/index.html:22 | Préambule | fait public vérifiable |
| album-omerta434 | contient (piste 2) | la-chambre-de-sodome | discographie/omerta434/index.html:23 | La Chambre de Sodome | fait public vérifiable |
| album-omerta434 | contient (piste 3) | possede-par-les-bras-de-morphee | discographie/omerta434/index.html:24 | Possédé par les bras de Morphée | fait public vérifiable |
| album-omerta434 | contient (piste 4) | arriere-gout | discographie/omerta434/index.html:25 | Arrière-goût | fait public vérifiable |
| album-omerta434 | contient (piste 5) | au-bord-du-vice | discographie/omerta434/index.html:26 | Au bord du vice | fait public vérifiable |
| album-omerta434 | contient (piste 6) | perdition | discographie/omerta434/index.html:27 | Perdition | fait public vérifiable |
| album-omerta434 | contient (piste 7) | filature | discographie/omerta434/index.html:28 | Filature | fait public vérifiable |
| album-omerta434 | contient (piste 8) | putrides-emanations | discographie/omerta434/index.html:29 | Putrides émanations | fait public vérifiable |
| album-omerta434 | contient (piste 9) | transition | discographie/omerta434/index.html:30 | Transition | fait public vérifiable |
| album-omerta434 | contient (piste 10) | romance | discographie/omerta434/index.html:31 | Romance | fait public vérifiable |
| album-omerta434 | contient (piste 11) | avancee-a-tatons | discographie/omerta434/index.html:32 | Avancée à tâtons | fait public vérifiable |
| album-omerta434 | contient (piste 12) | l-enfer-c-est-les-autres | discographie/omerta434/index.html:33 | L’Enfer, c’est les autres | fait public vérifiable |
| album-omerta434 | contient (piste 13) | braises | discographie/omerta434/index.html:34 | Braises | fait public vérifiable |
| album-omerta434 | contient (piste 14) | la-nuit-nuptiale-a-rouen | discographie/omerta434/index.html:35 | La nuit nuptiale à Rouen | fait public vérifiable |
| album-omerta434 | contient (piste 15) | les-champs-sombres-et-chaotiques | discographie/omerta434/index.html:36 | Les champs sombres et chaotiques | fait public vérifiable |
| album-omerta434 | contient (piste 16) | jesus-et-hades | discographie/omerta434/index.html:37 | Jésus et Hadès | fait public vérifiable |
| album-omerta434 | contient (piste 17) | epilogue | discographie/omerta434/index.html:38 | Épilogue | fait public vérifiable |
| Jésus et Hadès (figures nommées en presse) | se disputent | les deux amants | presse/index.html:37 | « Jésus et Hadès se disputent les deux amants » | fait public vérifiable (rattachement à la piste jesus-et-hades non affirmé) |
| album-chyren | contient (piste 1) | le-fils-prodigue | discographie/chyren/index.html:22 | Le Fils Prodigue | fait public vérifiable |
| album-chyren | contient (piste 2) | recapitulatif-historique | discographie/chyren/index.html:23 | Récapitulatif Historique | fait public vérifiable |
| album-chyren | contient (piste 3) | les-temps-sont-la | discographie/chyren/index.html:24 | Les Temps sont là | fait public vérifiable |
| album-chyren | contient (piste 4) | d-une-humeur-a-fables | discographie/chyren/index.html:25 | D’une Humeur à Fables | fait public vérifiable |
| album-chyren | contient (piste 5) | refuge | discographie/chyren/index.html:26 | Refuge | fait public vérifiable |
| album-chyren | contient (piste 6) | il-existe-un-homme | discographie/chyren/index.html:27 | Il Existe un Homme | fait public vérifiable |
| album-chyren | contient (piste 7) | gesta-dei-per-francos | discographie/chyren/index.html:28 | Gesta Dei per Francos | fait public vérifiable |
| album-chyren | contient (piste 8) | le-cavalier-blanc | discographie/chyren/index.html:29 | Le Cavalier Blanc | fait public vérifiable |
| album-chyren | contient (piste 9) | catastrophes | discographie/chyren/index.html:30 | Catastrophes | fait public vérifiable |
| album-chyren | contient (piste 10) | la-rue-des-carmes | discographie/chyren/index.html:31 | La rue des Carmes | fait public vérifiable |
| album-chyren | contient (piste 11) | la-compagne-des-derniers-jours | discographie/chyren/index.html:32 | La Compagne des Derniers Jours | fait public vérifiable |
| album-chyren | contient (piste 12) | le-lys-m-a-fait-voir-sa-gloire | discographie/chyren/index.html:33 | Le Lys m’a fait voir sa Gloire | fait public vérifiable |
| album-chyren | contient (piste 13) | babylone | discographie/chyren/index.html:34 | Babylone | fait public vérifiable |
| album-chyren | contient (piste 14) | l-antechrist | discographie/chyren/index.html:35 | L’Antéchrist | fait public vérifiable |
| album-chyren | contient (piste 15) | l-avertissement | discographie/chyren/index.html:36 | L’Avertissement | fait public vérifiable |
| album-chyren | contient (piste 16) | la-marque-de-la-bete | discographie/chyren/index.html:37 | La Marque de la Bête | fait public vérifiable |
| album-chyren | contient (piste 17) | la-mort | discographie/chyren/index.html:38 | La Mort | fait public vérifiable |
| album-chyren | contient (piste 18) | funerailles | discographie/chyren/index.html:39 | Funérailles | fait public vérifiable |
| album-chyren | contient (piste 19) | 42-mois-d-horreur | discographie/chyren/index.html:40 | 42 mois d’Horreur | fait public vérifiable |
| album-chyren | contient (piste 20) | offrons-a-dieu-le-sang-des-morts | discographie/chyren/index.html:41 | Offrons à Dieu le Sang des Morts | fait public vérifiable |
| album-chyren | contient (piste 21) | adieux-a-rouen | discographie/chyren/index.html:42 | Adieux à Rouen | fait public vérifiable |
| album-chyren | contient (piste 22) | l-appel-des-elus | discographie/chyren/index.html:43 | L’Appel des Élus | fait public vérifiable |
| album-chyren | contient (piste 23) | chyren-titre | discographie/chyren/index.html:44 | Chyren | fait public vérifiable |
| album-chyren | contient (piste 24) | la-derniere-croisade | discographie/chyren/index.html:45 | La Dernière Croisade | fait public vérifiable |
| album-chyren | contient (piste 25) | regnum-dei-hic-est | discographie/chyren/index.html:46 | Regnum Dei hic Est | fait public vérifiable |
| album-chyren | contient (piste 26) | extreme-onction | discographie/chyren/index.html:47 | Extrême-Onction | fait public vérifiable |
| album-confiteor | contient (piste 1) | aimant-et-mal-aime | discographie/confiteor/index.html:22 | Aimant et mal-aimé | fait public vérifiable |
| album-confiteor | contient (piste 2) | la-cote-sainte-catherine | discographie/confiteor/index.html:23 | La côte Sainte-Catherine | fait public vérifiable |
| album-confiteor | contient (piste 3) | mourir-sans-mourir | discographie/confiteor/index.html:24 | Mourir sans mourir | fait public vérifiable |
| album-confiteor | contient (piste 4) | lugubre-beaute | discographie/confiteor/index.html:25 | Lugubre Beauté | fait public vérifiable |
| album-confiteor | contient (piste 5) | solution-finale | discographie/confiteor/index.html:26 | Solution Finale | fait public vérifiable |
| album-confiteor | contient (piste 6) | nabuchodonosor | discographie/confiteor/index.html:27 | Nabuchodonosor | fait public vérifiable |
| album-confiteor | contient (piste 7) | caverne | discographie/confiteor/index.html:28 | Caverne | fait public vérifiable |
| album-confiteor | contient (piste 8) | la-tentation-incarnee | discographie/confiteor/index.html:29 | La Tentation Incarnée | fait public vérifiable |
| album-confiteor | contient (piste 9) | in-morte-sumus | discographie/confiteor/index.html:30 | In Morte Sumus | fait public vérifiable |
| album-confiteor | contient (piste 10) | gravats-d-hier | discographie/confiteor/index.html:31 | Gravats d’Hier | fait public vérifiable |
| album-confiteor | contient (piste 11) | le-caveau-des-artistes | discographie/confiteor/index.html:32 | Le Caveau des Artistes | fait public vérifiable |
| album-confiteor | contient (piste 12) | o-salutaris-hostia | discographie/confiteor/index.html:33 | O Salutaris Hostia | fait public vérifiable |
| album-confiteor | contient (piste 13) | l-excommunie | discographie/confiteor/index.html:34 | L’Excommunié | fait public vérifiable |
| album-confiteor | contient (piste 14) | oasis | discographie/confiteor/index.html:35 | Oasis | fait public vérifiable |
| album-confiteor | contient (piste 15) | lubricite | discographie/confiteor/index.html:36 | Lubricité | fait public vérifiable |
| album-confiteor | contient (piste 16) | le-monstre | discographie/confiteor/index.html:37 | Le Monstre | fait public vérifiable |
| album-confiteor | contient (piste 17) | licencieuserie-interdite | discographie/confiteor/index.html:38 | Licencieuserie Interdite pour Cause de Racisme Assumé | fait public vérifiable |
| album-confiteor | contient (piste 18) | le-soleil-disparait | discographie/confiteor/index.html:39 | Le Soleil disparaît | fait public vérifiable |
| album-confiteor | contient (piste 19) | le-proscrit-des-cent-vedettes | discographie/confiteor/index.html:40 | Le Proscrit des Cent Vedettes | fait public vérifiable |
| album-confiteor | contient (piste 20) | oraison | discographie/confiteor/index.html:41 | Oraison | fait public vérifiable |
| album-confiteor | contient (piste 21) | la-nausee-de-tout | discographie/confiteor/index.html:42 | La Nausée de Tout | fait public vérifiable |
| album-confiteor | contient (piste 22) | la-nuit-du-15-octobre | discographie/confiteor/index.html:43 | La Nuit du 15 octobre | fait public vérifiable |
| album-confiteor | contient (piste 23) | la-regente-de-mes-soucis | discographie/confiteor/index.html:44 | La Régente de mes Soucis | fait public vérifiable |
| album-confiteor | contient (piste 24) | ora-pro-me | discographie/confiteor/index.html:45 | Ora pro me ad Dominum Deum nostrum | fait public vérifiable |
| album-confiteor | contient (piste 25) | charia-blanche | discographie/confiteor/index.html:46 | Charia Blanche | fait public vérifiable |
| album-confiteor | contient (piste 26) | domine-salvam-fac-galliam | discographie/confiteor/index.html:47 | Domine, salvam fac Galliam | fait public vérifiable |
| album-confiteor | contient (piste 27) | ego-te-glorifico | discographie/confiteor/index.html:48 | Ego te Glorifico | fait public vérifiable |
| album-confiteor | contient (piste 28) | qu-on-m-accorde-mon-eve | discographie/confiteor/index.html:49 | Qu’on m’accorde mon Ève | fait public vérifiable |
| album-confiteor | contient (piste 29) | le-signe | discographie/confiteor/index.html:50 | Le Signe | fait public vérifiable |
| album-confiteor | contient (piste 30) | dis-ferme-un-instant-les-yeux | discographie/confiteor/index.html:51 | Dis, ferme un instant les yeux | fait public vérifiable |
| album-confiteor | contient (piste 31) | le-sot-valet-de-coeur | discographie/confiteor/index.html:52 | Le sot valet de cœur | fait public vérifiable |
| album-confiteor | contient (piste 32) | panegyrique-de-l-inconscience | discographie/confiteor/index.html:53 | Panégyrique de l’Inconscience | fait public vérifiable |
| album-confiteor | contient (piste 33) | chimaera-rothomagensis | discographie/confiteor/index.html:54 | Chimaera Rothomagensis | fait public vérifiable |
| album-confiteor | contient (piste 34) | la-chute | discographie/confiteor/index.html:55 | La Chute | fait public vérifiable |
| la-creature-du-marais | commence à se catholiciser en | 2021 | discographie/confiteor/index.html:58 | « au début de cette année que la Créature du Marais commence à se catholiciser » | fait public vérifiable |
| album-confiteor | prolonge sa géographie dans | chimaera-rothomagensis | discographie/confiteor/index.html:58 | « Cette géographie trouve son prolongement dans « Chimaera Rothomagensis » » | fait public vérifiable |
| la-chute | referme | album-confiteor | discographie/confiteor/index.html:58 | « « La Chute » referme l’album » | fait public vérifiable |
| narrateur de Confiteor | tombe de | cote-sainte-catherine | discographie/confiteor/index.html:58 | « Le narrateur tombe finalement de la côte Sainte-Catherine » | fait public vérifiable |
| album-in-odium-fidei | montre la Créature qui | se relève | discographie/confiteor/index.html:58 | « la Créature ne se contente plus de tomber : elle se relève. » | fait public vérifiable |
| la-cote-sainte-catherine | a pour clip | clip-la-cote-sainte-catherine | discographie/confiteor/index.html:23 | (lien de clip vers /video/clip-cote-sainte-catherine/) | fait public vérifiable |
| clip-la-cote-sainte-catherine | est tourné le / mis en ligne le | 8 juin 2025 / 15 octobre 2025 | videos/la-cote-sainte-catherine/index.html:42 | (dates affichées ; aussi en/press/index.html:86) | fait public vérifiable |
| clip-la-cote-sainte-catherine | est tourné dans | saint-pierre-du-chatel ; ile-lacroix ; seine | videos/la-cote-sainte-catherine/index.html:42 | « ruines de Saint-Pierre-du-Châtel, au-dessus de la Seine à l’île Lacroix » | fait public vérifiable |
| clip-la-cote-sainte-catherine | a pour acteur | tancrede-charon | videos/la-cote-sainte-catherine/index.html:27 | « Tancrède Charon » | fait public vérifiable |
| clip-la-cote-sainte-catherine | a pour actrice | sanayahxoxo | videos/la-cote-sainte-catherine/index.html:43 | « L’actrice du clip est @sanayahxoxo. » | fait public vérifiable |
| clip-la-cote-sainte-catherine | est le prélude de | clip-la-chute | videos/la-cote-sainte-catherine/index.html:39 | « prélude direct à « La Chute » » | fait public vérifiable |
| clip-la-cote-sainte-catherine | forme un diptyque avec | clip-la-chute | videos/la-cote-sainte-catherine/index.html:58 | « diptyque » (aussi videos/la-chute/index.html:41) | fait public vérifiable |
| clip-la-cote-sainte-catherine | évoque | robec ; aubette | videos/la-cote-sainte-catherine/index.html:48 | « Malam paludem » ; « mauvais marais » | fait public vérifiable |
| clip-la-cote-sainte-catherine | galerie : légende | saint-pierre-du-chatel | _data/clip_galleries.yml:21 | « Dans les ruines de Saint-Pierre-du-Châtel » | fait public vérifiable |
| clip-la-cote-sainte-catherine | galerie : légende | ile-lacroix | _data/clip_galleries.yml:33 | « Au-dessus de la Seine à l’île Lacroix » | fait public vérifiable |
| la-chute | a pour clip | clip-la-chute | videos/index.html:14 | (entrée de la liste des vidéos) | fait public vérifiable |
| clip-la-chute | sort le | 22 juillet 2026 | en/press/index.html:79 | (date affichée ; aussi videos/la-chute/index.html:11) | fait public vérifiable |
| la-creature-du-marais | saute de | cote-sainte-catherine | videos/la-chute/index.html:37 | « La Créature du Marais saute de la côte Sainte-Catherine. » | canon affirmé |
| clip-la-chute | montre une | métamorphose | videos/la-chute/index.html:23 | « métamorphose » | fait public vérifiable |
| clip-la-chute | galerie : légende | chapelle-vauquelin | _data/clip_galleries.yml:93 | « Chapelle Vauquelin » | fait public vérifiable |
| clip-la-chute | galerie : légende | cote-sainte-catherine | _data/clip_galleries.yml:95 | « Préparation à la chute de la côte » | fait public vérifiable |
| dis-ferme-un-instant-les-yeux | a pour clip | clip-dis-ferme-un-instant-les-yeux | videos/index.html:15 | « VERSION CENSURÉE » | fait public vérifiable |
| clip-dis-ferme-un-instant-les-yeux | sort le | 12 août 2026 | en/press/index.html:69 | (date affichée, version censurée) | fait public vérifiable |
| dis-ferme-un-instant-les-yeux | intervient après | le-signe | videos/dis-ferme-un-instant-les-yeux/index.html:23 | « Le morceau intervient après « Le Signe » » | fait public vérifiable |
| clip-dis-ferme-un-instant-les-yeux | reprend le costume de | clip-la-chute | videos/dis-ferme-un-instant-les-yeux/index.html:24 | « C’est le costume de « La Chute » » | fait public vérifiable |
| clip-dis-ferme-un-instant-les-yeux | galerie : légende | diva | _data/clip_galleries.yml:77 | « Diva » | fait public vérifiable |
| clip-dis-ferme-un-instant-les-yeux | galerie : légende | professeur-sida | _data/clip_galleries.yml:81 | « En bas des escaliers du professeur Sida » | fait public vérifiable |
| chimaera-rothomagensis | a pour clip | clip-chimaera-rothomagensis | discographie/confiteor/index.html:54 | (lien de clip vers /video/clip-chimaera/) | fait public vérifiable |
| clip-chimaera-rothomagensis | sort le | 19 septembre 2025 | en/press/index.html:94 | (date affichée ; aussi videos/chimaera-rothomagensis/index.html:11) | fait public vérifiable |
| la-creature-du-marais | frappe aux portes de | saint-patrice-de-rouen | videos/chimaera-rothomagensis/index.html:27 | « la Créature frappe aux portes de sa paroisse Saint-Patrice » | canon affirmé |
| la-creature-du-marais | cherche refuge dans | une secte | videos/chimaera-rothomagensis/index.html:27 | « quérir un refuge dans une secte » | canon affirmé |
| gargouille-de-rouen | devient double ou juge de | la-creature-du-marais | videos/chimaera-rothomagensis/index.html:22 | « La gargouille devient presque son double ou son juge » | canon affirmé |
| gargoyle of Saint Romain | poursuit dans la ville | la-creature-du-marais | en/press/index.html:95 | « chased through the city by the gargoyle of Saint Romain » | canon affirmé |
| saint-romain | est patron de | rouen | en/press/index.html:95 | « Saint Romain, patron saint of Rouen » | référence réelle |
| ange-noir | apparaît devant | gravure du blason normand | _data/clip_galleries.yml:41 | « Ange noir devant une gravure du blason normand » | canon affirmé (légende) |
| ange-noir | apparaît sur | pont-boieldieu | _data/clip_galleries.yml:45 | « Ange noir sur un socle du pont Boieldieu » | canon affirmé (légende) |
| ange-noir | apparaît à | aitre-saint-maclou | _data/clip_galleries.yml:47 | « Ange noir à l’aître Saint-Maclou » (aussi index.html:1197) | canon affirmé (légende) |
| clip-chimaera-rothomagensis | galerie : légende | chapelle-saint-louis | _data/clip_galleries.yml:49 | « devant la chapelle Saint-Louis » | fait public vérifiable |
| ange-noir | apparaît | place-de-la-rougemare | _data/clip_galleries.yml:55 | « L’ange noir se claque le cul place de la Rougemare » | canon affirmé (légende) |
| clip-chimaera-rothomagensis | galerie : légende | vampirium | _data/clip_galleries.yml:57 | « Devant le Vampirium » | canon affirmé (légende ; bâtiment réel non identifié) |
| clip-chimaera-rothomagensis | galerie : légende | ile-lacroix | _data/clip_galleries.yml:61 | « Devant les lions normands de l’île Lacroix » | fait public vérifiable |
| clip-chimaera-rothomagensis | galerie : légende | maison-natale-de-fontenelle | _data/clip_galleries.yml:65 | « Tournage devant la maison natale de Fontenelle » | fait public vérifiable |
| clip-chimaera-rothomagensis | galerie : légende | rue-saint-romain | _data/clip_galleries.yml:67 | « Tournage rue Saint-Romain · 2 » | fait public vérifiable |
| clip-chimaera-rothomagensis | galerie : légende | musee-des-antiquites | _data/clip_galleries.yml:69 | « Musée des Antiquités vidé pour faire place à la profanation municipale » | canon affirmé (légende satirique) |
| clip-chimaera-rothomagensis | galerie : légende | fontaine-sainte-marie | _data/clip_galleries.yml:71 | « Derrière la fontaine Sainte-Marie » | fait public vérifiable |
| clip-chimaera-rothomagensis | galerie : légende | croix-de-jeanne-d-arc | _data/clip_galleries.yml:73 | « Torche de nuit devant la croix de Jeanne d’Arc » | fait public vérifiable |
| clip-miserables | sort le | 31 octobre 2026 | en/press/index.html:62 | (date affichée) | fait public vérifiable |
| clip-miserables | met en scène | néo-clodos ; fetes-jeanne-d-arc | video/clip-miserables/index.html:23 | « Entre les fêtes Jeanne d’Arc et la misère naturelle, les néo-clodos festoient. » | canon affirmé |
| clip-miserables | légende | fecalitus | video/clip-miserables/index.html:25 | « Fécalitus » | canon affirmé (légende) |
| clip-miserables | légende | ephebelle | video/clip-miserables/index.html:33 | « Éphébelle » | canon affirmé (légende) |
| clip-miserables | légende | madame-edwarda | video/clip-miserables/index.html:38 | « Madame Edwarda » | canon affirmé (légende) |
| clip-miserables | légende | tritus | video/clip-miserables/index.html:39 | « Tritus » | canon affirmé (légende) |
| clip-miserables | légende | saint-maclou | video/clip-miserables/index.html:53 | « Saint-Maclou » | fait public vérifiable |
| clip-monsieur-clerge | sort le | 30 novembre 2026 | en/press/index.html:57 | (date affichée) | fait public vérifiable |
| clip-monsieur-clerge | galerie : légende | « Monsieur Clergé » | _data/clip_galleries.yml:98 | « Monsieur Clergé » | canon affirmé (légende) |
| clip-monsieur-clerge | galerie : légende | baptistère (légende) | _data/clip_galleries.yml:100 | « Le baptistère » | canon affirmé (légende) |
| clip-monsieur-clerge | galerie : légende | ephebus | _data/clip_galleries.yml:103 | « Éphébus Hitler » (aussi index.html:1293) | canon affirmé (légende) |
| clip-monsieur-clerge | galerie : légende | le-ver | _data/clip_galleries.yml:107 | « Y a le Ver qui danse ! » (aussi index.html:1297) | canon affirmé (légende) |
| clip-monsieur-clerge | galerie : légende | dictionnaire-infernal | _data/clip_galleries.yml:113 | « Dictionnaire infernal » | canon affirmé (légende) |
| faq | énumère « Tous les clips » | clip-miserables ; clip-chimaera-rothomagensis ; clip-la-cote-sainte-catherine ; clip-la-chute ; clip-dis-ferme-un-instant-les-yeux | faq/index.html:18 | « Tous les clips… : Misérables, Chimaera Rothomagensis, La côte Sainte-Catherine, La Chute et Dis » | fait public vérifiable |
| videos/index | liste | clip-monsieur-clerge | videos/index.html:10 | (entrée Monsieur Clergé) | fait public vérifiable |
| singles d’In Odium Fidei | sont chacun accompagnés d’un | clip | presse/index.html:31 | « chacun accompagné d’un clip » (aussi en/press/index.html:34) | fait public vérifiable |
| ephebus | masque découvert | masque-d-ephebus | index.html:1345 | « Découverte du masque d’Éphébus » | canon affirmé (légende photo) |
| cagoule-de-fantomette | est attribuée par légende à | « Fantomette l’extravertie » | index.html:1357 | « Cagoule de Fantomette l’extravertie » | canon affirmé (légende ; identité avec fantomette-l-extravertie non affirmée) |
| ephebelle | a pour objet | bonnet-d-ephebelle | index.html:1356 | « Bonnet d’Éphébelle » | canon affirmé (légende photo) |
| légende photo | nomme | fecalitus | index.html:1309 | « La nuit tombe sur Fécalitus » | canon affirmé (légende ; nature inconnue) |
| puanteur-putride | constitue | couche archéologique du projet | index.html:957 | « PUANTEUR PUTRIDE constitue la couche archéologique du projet » | canon affirmé (structure, homme ou archive : non précisé) |
| retard-tinables | sont nés de | l-incontinence ; christophe-chevanne | index.html:958 | « Nés de L’incontinence de Christophe Chevanne, les Retard-Tinables » | canon affirmé |
| retard-tinables | comptent | herve-martin ; jean-marie-gomis ; thierry-haye | index.html:958 | (noms cités dans la même phrase) | canon affirmé |
| retard-tinables | sont dominés et dirigés par | la-creature-du-marais | index.html:958 | « dominés et dirigés par la Créature » | canon affirmé |
| la-creature-du-marais | fait sa première véritable apparition (contexte Retard-Tinables) | — | index.html:958 | « première véritable apparition de la Créature » | canon affirmé (objet exact non précisé) |
| puanteur-putride-productions | conserve une partie des traces de | retard-tinables (contexte) | index.html:960 | « PUANTEUR PUTRIDE Productions en conserve une partie des traces » | canon affirmé |
| album-les-machines-infernales | est le dernier album des | retard-tinables | index.html:961 | « c’est le dernier album des Retard-Tinables » | canon affirmé |
| album-omerta434 | est l’album éponyme du groupe formé avec | anna-o | index.html:962 | « album éponyme du groupe formé avec Anna.o » | fait public vérifiable |
| puanteur-putride | est condamné à errer dans | les-cachots | cachot/index.html:8 | « où PUANTEUR PUTRIDE est condamné à errer pour l’éternité » | canon affirmé |
| les-cachots | se trouvent sous | egouts | cachot/index.html:34 | « Sous les égouts, il y a le cachot. » | canon affirmé |
| les-cachots | appartiennent à | chateau-de-fengsel | cachot/index.html:34 | « dédale anarchique des cachots du château de Fengsel » | canon affirmé |
| chateau-de-fengsel | est bâti comme | église flamboyante | cachot/index.html:41 | « bâti comme une église flamboyante » | canon affirmé |
| cachot-nef | abrite | fonds-puanteur-putride ; fonds-baron | cachot/index.html:43 | « La nef : les archives » | canon affirmé |
| cachot-bas-cote-nord | est consacré à | puanteur-putride | cachot/index.html:43 | « Bas-côté nord : Puanteur Putride » | canon affirmé |
| cachot-bas-cote-sud | est consacré à | noo-noo | cachot/index.html:43 | « Bas-côté sud : Noo-Noo » | canon affirmé |
| cachot-choeur | est consacré à | kavod-tinkiwizkhi | cachot/index.html:43 | « Le chœur : Kavod TinkiWizkhi » | canon affirmé |
| cachot-abside | abrite | tombe-de-kavod | cachot/index.html:43 | « L’abside : la tombe de Kavod » | canon affirmé |
| cachot-absidiole-nord | abrite | gazette-page-13 | cachot/index.html:43 | « Absidiole nord : la Gazette, page 13 » | canon affirmé |
| cachot-absidiole-sud | abrite | chapelle-des-cachots | cachot/index.html:43 | « Absidiole sud : la chapelle » | canon affirmé |
| kavod-tinkiwizkhi | meurt le | 15 février 2015 | cachot/index.html:49 | « Mort le 15 février 2015, à la suite d’un meurtre filmé. » | canon affirmé |
| kavod-tinkiwizkhi | a pour dates | ? – 15 février 2015 | cachot/kavod-tinkiwizkhi/index.html:36 | « ? – 15 février 2015 ap. J.-C. » | canon affirmé |
| document-tchernobyl-2-0 | documente la rencontre entre | kavod-tinkiwizkhi ; puanteur-putride | cachot/index.html:50 | « Le document de la rencontre entre Kavod et PUANTEUR. » | canon affirmé |
| fonds-puanteur-putride ; fonds-baron | comptent ensemble | quarante films | cachot/index.html:52 | « Quarante films, répartis en deux fonds. » | canon affirmé |
| gazette-du-prisonnier | titre en une que | puanteur-putride est suspecté | cachot/index.html:57 | « PUANTEUR PUTRIDE suspecté du meurtre de Kavod TinkiWizkhi » | témoignage attribué à La Gazette du Prisonnier |
| gargamelites | appréhendent | puanteur-putride | cachot/index.html:58 | « appréhendé au petit matin par les troupes des Gargamélites » | canon affirmé |
| corps de kavod-tinkiwizkhi | est découvert | flottant sur l’eau | cachot/index.html:58 | « la découverte du corps de Kavod TinkiWizkhi, flottant sur l’eau » | canon affirmé |
| puanteur-putride | désigne comme coupable | noo-noo | cachot/index.html:58 | « le Tyran Satanique a désigné sans hésiter un autre coupable : Noo-Noo » | canon affirmé |
| puanteur-putride | est | prisonnier du cachot | cachot/puanteur-putride/index.html:34 | « LE TYRAN SATANIQUE · PRISONNIER DU CACHOT » | canon affirmé |
| puanteur-putride | n’est plus voulu par | asiles | cachot/puanteur-putride/index.html:35 | « Celui que les asiles ne veulent plus voir. » | canon affirmé |
| puanteur-putride | dirige | puanteur-putride-productions | cachot/puanteur-putride/index.html:36 | « Dirigeant de PUANTEUR PUTRIDE » | canon affirmé |
| puanteur-putride | partage son nom avec | puanteur-putride-productions | cachot/puanteur-putride/index.html:43 | « le nom d’une structure et celui de l’homme qui la dirige » | canon affirmé |
| puanteur-putride | est documenté par | fonds-puanteur-putride ; fonds-baron | cachot/puanteur-putride/index.html:38 | « Fonds PUANTEUR PUTRIDE · Fonds du Baron Van Metzergerstein » | canon affirmé |
| blason-ppp | est le blason de | puanteur-putride-productions | cachot/puanteur-putride/index.html:41 | « le blason de PUANTEUR PUTRIDE Productions » | canon affirmé |
| puanteur-putride | a pris l’apparence humaine pour | proces-de-puanteur | cachot/puanteur-putride/index.html:45 | « il ne l’a prise que pour son procès » | canon affirmé |
| la-creature-du-marais | a porté | costume-du-catholique-sage | cachot/puanteur-putride/index.html:46 | « a porté pendant des années le costume du catholique sage, jusqu’à l’album Chyren » | canon affirmé |
| panvampirium | impose de ne pas paraître à visage nu devant | les-vampires | cachot/puanteur-putride/index.html:46 | « on ne se présente pas à visage nu devant les vampires » | canon affirmé |
| ephebus | porte | soutane | cachot/puanteur-putride/index.html:46 | « comme Éphébus en soutane » | canon affirmé |
| puanteur-putride | a sous son costume | tete-a-antenne | cachot/puanteur-putride/index.html:47 | « Sous le costume de PUANTEUR, il y avait la tête à antenne » | canon affirmé |
| kavod-tinkiwizkhi | connut sans déguisement | « le » (référent ambigu) | cachot/puanteur-putride/index.html:47 | « Kavod fut sans doute le seul à le connaître sans déguisement » | canon affirmé (formulé « sans doute ») |
| kavod-tinkiwizkhi | est très proche de | puanteur-putride | cachot/kavod-tinkiwizkhi/index.html:37 | « Très proche de PUANTEUR PUTRIDE » (aussi cachot/puanteur-putride/index.html:52) | canon affirmé |
| kavod-tinkiwizkhi | part une troisième fois à | tchernobyl | cachot/kavod-tinkiwizkhi/index.html:48 | « son troisième départ à Tchernobyl » | témoignage attribué à Kavod |
| eniacoc | reste s’occuper de | puanteur-putride | cachot/kavod-tinkiwizkhi/index.html:48 | « Il est parti sans Eniacoc, resté s’occuper de PUANTEUR » | témoignage attribué à Kavod |
| puanteur-putride | est retrouvé blessé dans | plantation-de-gaufres | cachot/kavod-tinkiwizkhi/index.html:48 | « baignant dans son sang et bien amoché » | témoignage attribué à Kavod |
| kavod-tinkiwizkhi | qualifie | puanteur-putride | cachot/kavod-tinkiwizkhi/index.html:48 | « un autre pervers » ; « PUANTEUR est rouge » | témoignage attribué à Kavod |
| les-autorites | sollicitent | puanteur-putride | cachot/noo-noo/index.html:46 | « Lorsque les autorités ont sollicité PUANTEUR PUTRIDE » | canon affirmé |
| gazette-du-prisonnier | relève la déclaration de | puanteur-putride | cachot/noo-noo/index.html:46 | « La Gazette du Prisonnier a relevé la déclaration » | canon affirmé |
| film-noo-noo | donne raison à | puanteur-putride | cachot/noo-noo/index.html:46 | « Le film lui donne raison. » (aussi cachot/puanteur-putride/index.html:52) | canon affirmé |
| noo-noo | tue | kavod-tinkiwizkhi | cachot/noo-noo/index.html:35 | « Dix-huit secondes de film suffisent : Noo-Noo tue Kavod. » | canon affirmé |
| kavod-tinkiwizkhi | est assassiné par | noo-noo | cachot/kavod-tinkiwizkhi/index.html:34 | « MORT EN 2015 · ASSASSINÉ PAR NOO-NOO » | canon affirmé |
| noo-noo | est accusé par | puanteur-putride | cachot/noo-noo/index.html:37 | « Accusé par PUANTEUR PUTRIDE, qui l’avait désigné d’emblée » | canon affirmé |
| film-noo-noo | se place entre | film-anniversaire-de-kavod ; film-end-2015 | cachot/noo-noo/index.html:42 | « entre l’anniversaire de Kavod et « #END », juste avant La Mort de Kavod » | canon affirmé |
| gazette-page-13 | annonce | dossier-medical-puanteur | cachot/gazette/page-13/index.html:35 | « le dossier médical de PUANTEUR PUTRIDE a été débloqué » | témoignage attribué à La Gazette du Prisonnier |
| gazette-page-13 | n’a pas été | retrouvée | cachot/gazette/page-13/index.html:42 | « La page n’a pas été retrouvée. » | canon affirmé |
| gazette-page-13 | évoque | retard-tinables | cachot/gazette/page-13/index.html:42 | « l’entrée en beauté des Retard-Tinables avec « Le Retour du Gaulois » » | canon affirmé |
| puanteur-putride | est frappé d’une | sentence-de-puanteur | cachot/puanteur-putride/index.html:55 | « la sentence ne prévoit pas de sortie » | canon affirmé |
| fonds-puanteur-putride ; fonds-baron | tiennent le journal de | errance de puanteur-putride | cachot/puanteur-putride/index.html:55 | « tiennent le journal de cette errance » | canon affirmé |
| traits-316 | couvrent | 18 janvier – 29 novembre 2016 | cachot/puanteur-putride/index.html:58 | « 316 traits, du 18 janvier au 29 novembre 2016 » | canon affirmé |
| puanteur-putride | se dévoile le | 6 juillet 2015 | cachot/puanteur-putride/index.html:61 | « PUANTEUR PUTRIDE se dévoile au grand jour » | canon affirmé |
| film-nouvelle-introduction-2 | est l’offrande de | kavod-tinkiwizkhi | cachot/puanteur-putride/index.html:61 | « offrande de Kavod pour sa venue au monde, préparée ensemble avant sa mort » | canon affirmé |
| film-gerard-et-le-papier-peint | annonce le retour de | gerard ; kavod-tinkiwizkhi | cachot/kavod-tinkiwizkhi/index.html:51 | « Gérard et Kavod reviennent pour de nouvelles aventures » | canon affirmé |
| films posthumes de Kavod | sont expliqués par | préparation commune | cachot/kavod-tinkiwizkhi/index.html:51 | « d’où ces dates qui semblent impossibles » | canon affirmé |
| « Les sept grands épisodes » | regroupent | film-puanteur-la-fin ; film-trailer-le-retour ; film-la-fin-de-puanteur ; film-le-retour ; film-le-suicide ; film-la-resurrection ; film-le-proces | cachot/puanteur-putride/index.html:63-65 | « Les sept grands épisodes » | canon affirmé |
| puanteur-putride-productions | fait sa propagande par | affiches-ppp | cachot/puanteur-putride/index.html:67 | « a toujours soigné sa propagande : trois affiches, trois humeurs » | canon affirmé |
| affiches-ppp | comprennent | affiche « PUANTEUR PUTRIDE 2022 » datée MMXVII ; affiche-la-france-putride | cachot/puanteur-putride/index.html:68 | « La France Putride ! » — « Vous avez besoin de PUANTEUR ! » | canon affirmé |
| armoiries-ppp | portent | tete-a-antenne ; plume ; croix ; crosse ; laurier | cachot/puanteur-putride/index.html:70 | « un écu à la tête à antenne, une plume, une croix et une crosse » | canon affirmé |
| litanie-ppp | invoque | saint-romain ; notre-dame-de-bonsecours ; saint-michel-archange ; sainte-marie-d-egypte ; sainte-therese-de-lisieux ; jeanne-d-arc | cachot/puanteur-putride/index.html:72 | « la litanie de PUANTEUR PUTRIDE Productions invoque Saint Romain de Rouen » | canon affirmé |
| litanie-ppp | demande de sauver la France à | jeanne-d-arc | cachot/puanteur-putride/index.html:72 | « demande à la dernière de sauver la France » | canon affirmé |
| kavod-tinkiwizkhi | est le proche dont la mort a conduit au cachot | puanteur-putride | cachot/puanteur-putride/index.html:75 | « le proche dont la mort l’a conduit ici » | canon affirmé |
| noo-noo | est l’assassin désigné par | puanteur-putride | cachot/puanteur-putride/index.html:76 | « l’assassin, qu’il avait désigné » | canon affirmé |
| puanteur-putride | se tient devant | tombe-de-kavod (cimetiere-de-l-ouest) | cachot/kavod-tinkiwizkhi/index.html:44 | « devant la tombe de Kavod, au cimetière de l’Ouest, à Rouen » | canon affirmé (« Cliché d’archive ») |
| baron-van-metzergerstein | a sauvé | fonds-baron | cachot/kavod-tinkiwizkhi/index.html:53 | « a sauvé ses autres films avant que la « justice » ne les supprime » | canon affirmé |
| fonds-baron | couvre | 6 mars 2014 – 15 février 2015 | cachot/kavod-tinkiwizkhi/index.html:53 | « Ses films vont du 6 mars 2014 au 15 février 2015. » | canon affirmé |
| epitaphe-kavod | est inscrite sur | tombe-de-kavod | cachot/kavod-tinkiwizkhi/respects/index.html:113 | « Sur la stèle, l’épitaphe : « Reviens Kavod, s’il te plaît. » » | canon affirmé |
| tombe-de-kavod | ne doit pas rester seule longtemps | — | cachot/kavod-tinkiwizkhi/respects/index.html:114 | « On dit qu’il ne faut pas le laisser seul trop longtemps. » | rumeur |
| fonds-puanteur-putride ; fonds-baron | ont été sauvées avant suppression par | « justice » | cachot/archives/index.html:35 | « sauvées avant que la « justice » ne les supprime » | canon affirmé |
| fonds-puanteur-putride | compte | 32 films | cachot/archives/index.html:37 | « 32 films, de la naissance de Fantomette l’Extravertie, en juillet 2014, au 29 novembre 2016 » | canon affirmé |
| fonds-baron | compte | 10 films | cachot/archives/index.html:38 | « 10 films, dont ceux de Kavod » | canon affirmé |
| fonds-baron | a des dates partielles | — | cachot/archives/index.html:44 | « seules certaines ont retrouvé leur date » | canon affirmé |
| chapelle-des-cachots | appartient à | chateau-de-fengsel | cachot/chapelle/index.html:8 | « La chapelle désaffectée du château de Fengsel » | canon affirmé |
| vitrail-d-ephebus | orne | chapelle-des-cachots | cachot/chapelle/index.html:33 | « Le vitrail d’Éphébus » | canon affirmé |
| chateau-de-fengsel | appartient à | famille-d-ephebus | cachot/chapelle/index.html:35 | « Le château de Fengsel appartient à la famille d’Éphébus » | canon affirmé |
| chapelle-des-cachots | est filmée le | 14 juillet 2026 | cachot/chapelle/index.html:44 | « La chapelle des cachots, filmée le 14 juillet 2026. » | canon affirmé |
| araignee-des-cachots | prononce | tweets-tancredecharon | cachot-paroles.js:1 | « Paroles de l'araignée des cachots » | canon affirmé (commentaire de code) |
| tweets-tancredecharon | sont attribués à | compte-tancredecharon | cachot-paroles.js:4 | « Tweets de @TancredeCharon, juin à octobre 2026, tels que publiés » | témoignage attribué à @TancredeCharon |
| compte-tancredecharon | affirme l’existence du | ver (minuscule) | cachot-paroles.js:32 | « Le ver existe » | témoignage attribué à @TancredeCharon |
| compte-tancredecharon | évoque | baptistère | cachot-paroles.js:42 | « Je peux pas prendre le baptistère en photo sinon je vais en prison » | témoignage attribué à @TancredeCharon |
| compte-tancredecharon | annonce | messe-de-l-horreur | cachot-paroles.js:117 | « LA MESSE DE L'HORREUR » | témoignage attribué à @TancredeCharon |
| gargamel | a persuadé | compte-tancredecharon | cachot-paroles.js:305 | « Gargamel m'a persuadé de ma sale immortalité » | témoignage attribué à @TancredeCharon |
| plan du cachot (baptistère) | fait entendre | le-ver | cachot-plan.js:12 | « ploc » ou « rire du ver » | canon affirmé (code) |
| fonds-puanteur-putride | contient (« Avant le cachot · 2014–2015 ») | film-fantomette-sadomaso-story | cachot/archives/index.html:42 | « naissance de Fantomette l’Extravertie, nuit du 14 au 15 juillet 2014 » | canon affirmé |
| fonds-puanteur-putride | contient (« Avant le cachot · 2014–2015 ») | film-nouvelle-introduction-2 | cachot/archives/index.html:42 | « 16 juillet 2015 · offrande de Kavod » | canon affirmé |
| fonds-puanteur-putride | contient | film-enfant-anus-peureux | cachot/archives/index.html:42 | daté du 18 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-vieille-gertrude | cachot/archives/index.html:42 | daté du 22 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-puanteur-la-fin | cachot/archives/index.html:42 | daté du 24 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-fans-reagissent | cachot/archives/index.html:42 | daté du 24 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-puanteur-2017 | cachot/archives/index.html:42 | daté du 25 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-trailer-le-retour | cachot/archives/index.html:42 | daté du 26 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-famille-de-puanteur | cachot/archives/index.html:42 | daté du 28 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-la-ou-est-puanteur | cachot/archives/index.html:42 | daté du 31 janvier 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-end-2016 | cachot/archives/index.html:42 | daté du 18 février 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-blague-a-l-asile | cachot/archives/index.html:42 | daté du 27 février 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-triste-verite | cachot/archives/index.html:42 | daté du 27 février 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-puanteur-a-un-an | cachot/archives/index.html:42 | daté du 22 mars 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-edk-1 | cachot/archives/index.html:42 | daté du 23 avril 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-la-fin-de-puanteur | cachot/archives/index.html:42 | daté du 23 avril 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-soleil-des-teletubbies | cachot/archives/index.html:42 | daté du 27 avril 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-dans-ma-tete | cachot/archives/index.html:42 | daté du 13 mai 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-des-nouvelles-de-puanteur | cachot/archives/index.html:42 | daté du 5 juillet 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-le-retour | cachot/archives/index.html:42 | daté du 8 juillet 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-videos-malsaines | cachot/archives/index.html:42 | daté du 12 juillet 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-le-reve-de-puanteur | cachot/archives/index.html:42 | daté du 29 juillet 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-gerard-et-le-papier-peint | cachot/archives/index.html:42 | daté du 1er août 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-le-suicide | cachot/archives/index.html:42 | daté du 16 août 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-ba1-la-resurrection | cachot/archives/index.html:42 | daté du 17 août 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-ba-la-resurrection | cachot/archives/index.html:42 | daté du 19 août 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-la-resurrection | cachot/archives/index.html:42 | daté du 2 septembre 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-laa-laa | cachot/archives/index.html:42 | daté du 11 septembre 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-3eme-nouvelle-introduction | cachot/archives/index.html:42 | daté du 13 septembre 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-ba1-le-proces | cachot/archives/index.html:42 | daté du 27 septembre 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-ba2-le-proces | cachot/archives/index.html:42 | daté du 29 octobre 2016 | canon affirmé |
| fonds-puanteur-putride | contient | film-le-proces | cachot/archives/index.html:42 | daté du 29 novembre 2016 | canon affirmé |
| fonds-baron | contient (rang 1, sans date) | film-fabrication-des-salameche | cachot/archives/index.html:45 | (sans date affichée) | canon affirmé |
| fonds-baron | contient (rang 2, sans date) | film-tchernobyl-2-0 | cachot/archives/index.html:45 | (sans date affichée) | canon affirmé |
| fonds-baron | contient (rang 3) | film-verite-sur-kavod | cachot/archives/index.html:45 | daté du 6 mars 2014 | canon affirmé |
| fonds-baron | contient (rang 4, sans date) | film-chanson-de-tchernobyl | cachot/archives/index.html:45 | (sans date affichée) | canon affirmé |
| fonds-baron | contient (rang 5, sans date) | film-kavod-australie | cachot/archives/index.html:45 | (sans date affichée) | canon affirmé |
| fonds-baron | contient (rang 6) | film-kavod-moldavie | cachot/archives/index.html:45 | daté du 18 avril 2014 | canon affirmé |
| fonds-baron | contient (rang 7) | film-anniversaire-de-kavod | cachot/archives/index.html:45 | daté du 23 avril 2014 | canon affirmé |
| fonds-baron | contient (rang 8) | film-noo-noo | cachot/archives/index.html:45 | daté du 25 mai 2014 · 18 secondes | canon affirmé |
| fonds-baron | contient (rang 9) | film-end-2015 | cachot/archives/index.html:45 | daté du 17 mai 2015 · 57 secondes | canon affirmé |
| fonds-baron | contient (rang 10) | film-la-mort-de-kavod | cachot/archives/index.html:45 | daté du 15 février 2015 | canon affirmé |
| le-ver | se présente comme serviteur de | kobal | coins.js:163 | « Je suis le Ver du baptistère, serviteur de Kobal. » | témoignage attribué au Ver |
| le-ver | a pour maître / est ami de | kobal ; gargouille-de-rouen | README.md:196 | « Le Ver est ami de la Gargouille de Rouen ; Kobal reste son maître. » | canon affirmé (doc README) |
| le-ver | est ami de | gargouille-de-rouen | coins.js:1380 | « La Gargouille de Rouen est mon amie… Kobal est mon maître » | témoignage attribué au Ver |
| kobal | possède | la-creature-du-marais ; madame-edwarda | coins.js:1383 | « Mon maître possède la Créature et Madame Edwarda. » | témoignage attribué au Ver |
| kobal | dirige | theatres-de-l-enfer | coins.js:1383 | « Il dirige les théâtres de l’Enfer » | témoignage attribué au Ver |
| le-ver | hante | vampirium | coins.js:1386 | « Je hante le Vampirium » | témoignage attribué au Ver |
| le-ver | hante | vampirium | ver.js:1 | « hante le Vampirium » | canon affirmé (commentaire de code) |
| le-ver | est maître du | reseau-de-baptisteres | ver.js:1 | « maître du réseau de baptistères » | canon affirmé (commentaire de code) |
| chaos du Vampirium | a poussé au crime fécal | la-creature-du-marais | coins.js:1386 | « Ce chaos a poussé la Créature au crime fécal. » | témoignage attribué au Ver |
| kobal | a distribué les rôles à | les-vampires | coins.js:1386 | « Kobal leur a distribué les rôles » | témoignage attribué au Ver |
| les-vampires | se croient | maîtres de cérémonie | coins.js:1386 | « Les vampires se croient les maîtres de cérémonie » | témoignage attribué au Ver |
| le-ver | circule par | caves et conduites des fontaines | coins.js:173 | « Je passe d’une margelle à l’autre par les caves et les conduites des fontaines. » | témoignage attribué au Ver |
| le-ver | se glisse dans | caves de Rouen | coins.js:1608 | « Je me glisse dans les caves de Rouen et je ressors sous une autre margelle. » | témoignage attribué au Ver |
| le-ver | nage dans | sang du baptistère | coins.js:1609 | « D’ordinaire, je nage dans le sang du baptistère. » | témoignage attribué au Ver |
| le-ver | traite de | puanteur-putride ; fonds ; gazette-du-prisonnier | coins.js:165 | « les prisonniers, les fonds, la Gazette » | canon affirmé (code) |
| le-ver | propose les questions sur | vampirix ; gargouille-de-rouen | coins.js:168 | « Les témoignages sur Vampirix » ; « Qui est la Gargouille de Rouen ? » | canon affirmé (code) |
| fourolle | ouvre à la Créature le monde des prophéties dans | album-chyren | coins.js:1395 | « Dans Chyren, la Fourolle ouvre à la Créature le monde des prophéties. » | témoignage attribué au Ver |
| album-confiteor | vient après | panvampirium | coins.js:1395 | « Après le Panvampirium, Confiteor ramène le combat dans la conscience » | témoignage attribué au Ver |
| album-in-odium-fidei | repart de | la-chute | coins.js:1395 | « In Odium Fidei repart de La Chute. » | témoignage attribué au Ver |
| le-ver | voit en la Gargouille | double ou juge | coins.js:1401 | « la Gargouille un double ou un juge » | témoignage attribué au Ver |
| le-ver | se nomme | « Le Ver, l’Oracle » | coins.js:179 | « Le Ver, l’Oracle » | canon affirmé (code) |
| tristana | est la seule voix du | site normal | coins.js:1 | « sur le site normal, seulement Tristana » | canon affirmé (commentaire de code) |
| tristana | explique son nom par | « triste » et « tana » | coins.js:1470 | « Tristana : « triste » et « tana » » | témoignage attribué à Tristana |
| puanteur-putride-productions | est le label de | la-creature-du-marais | coins.js:1470 | « le label de la Créature du Marais » | témoignage attribué à Tristana |
| tristana | garde certaines boîtes | fermées | coins.js:1470 | « Certaines boîtes, en revanche, restent fermées. » | témoignage attribué à Tristana |
| tristana | présente | tancrede-charon | coins.js:1480 | « Tancrède Charon, Rouen… Confiteor (2024), puis le cycle In Odium Fidei » | témoignage attribué à Tristana |
| tristana | est nourrie des textes de | album-confiteor | README.md:200-209 | « nourrie des textes de Confiteor » | canon affirmé (doc README) |
| le-ver | suit la direction artistique de | album-in-odium-fidei | README.md:200-209 | « le Ver suit plutôt la direction artistique d'In Odium Fidei » | canon affirmé (doc README) |
| scène ver.js | est refusée à | tristana | README.md:120-126 | « est refusée pour Tristana » | canon affirmé (doc README) |
| le-ver | est un farceur au service de | kobal | README.md:541 | « farceur attachant au service de Kobal » | canon affirmé (doc README) |
| eau sous le baptistère | devient | sang du Ver | README.md:48-50 | « Sous le baptistère, il devient rouge et coule de la cuve : le sang du Ver » | canon affirmé (doc README) |
| jonction caves/égouts/baptistères | appartient à | fiction du site | README.md:53-56 | « leur jonction avec les caves, égouts et baptistères appartient à la fiction du site » | canon affirmé (doc README) |
| epouvantus-diallo | est | vampire de Rouen centre | README.md:605-606 | « Le vampire de Rouen centre s'appelle Épouvantus Diallo » | canon affirmé (doc README) |
| epouvantus-diallo | a pour surnoms | père Kitz-Latouch ; père qui se la touche | README.md:605-606 | « surnoms : père Kitz-Latouch, père qui se la touche » | canon affirmé (doc README) |
| reseau-de-la-cote-sainte-catherine | compte | quatre volumes | README.md:21 | « quatre volumes distincts reliés en boucle » | canon affirmé (doc README) |
| reseau-de-la-cote-sainte-catherine | a pour volumes | galerie voûtée basse ; chambre de partage polygonale ; haut réservoir à passerelle ; puits de regard à escalier | README.md:19-21 | (noms des volumes seulement) | canon affirmé (doc README) |
| dedale-niveau-chateau ; dedale-niveau-souterrains ; dedale-niveau-caves ; dedale-niveau-egouts | sont les niveaux du | dédale des Égouts | dedale.js:24-30 | « I · Le château » … « IV · Les égouts » | canon affirmé |
| aqueduc-bas | suit | une rigole | dedale.js:39 | « Un aqueduc bas suit une rigole. » | canon affirmé |
| chambre-polygonale | partage l’eau entre | rigoles | dedale.js:41 | « Une chambre polygonale partage l’eau entre plusieurs rigoles. » | canon affirmé |
| grand-reservoir | se tient sous | hauts piliers | dedale.js:44 | « Un grand réservoir sous de hauts piliers. » | canon affirmé |
| puits-de-regard | comporte | escalier en lacets | dedale.js:46 | « Un puits de regard, un escalier en lacets et un jour très haut. » | canon affirmé |
| le-ver | pend sous | baptistere | dedale.js:51 | « Sous la cuve du baptistère, le Ver pend du plafond, la tête en bas. » | canon affirmé |
| le-ver | est suspendu sous | baptistere | egouts/index.html:29 | « Parler au Ver suspendu sous le baptistère » | canon affirmé |
| barque | attend sous | gargouille-du-collecteur | dedale.js:52 | « Un collecteur ouvre sur une eau noire. Une barque attend sous la Gargouille. » | canon affirmé |
| scène de détour (dedale.js:53) | montre | cierges ; flacons de sang chaud | dedale.js:53 | « Des étagères de cierges, des flacons de sang chaud » | canon affirmé |
| tricycle | attend dans | la pénombre | dedale.js:54 | « Un tricycle attend dans la pénombre. » | canon affirmé |
| gobelet-du-gueux | évoque | francois-villon | dedale.js:59 | « Villon aurait pu boire ici » | canon affirmé |
| livre-bosquet | est un ouvrage de | amelie-bosquet | dedale.js:60 | « Un gros volume de 1845 » | référence réelle (aussi README.md:61 ; liseuse livre.js:1) |
| pot-de-chambre | porte la marque | rouen | dedale.js:61 | « Les cent clochers tiennent dans une cuvette. » ; marque « ROUEN » | canon affirmé |
| conduite-ancienne | porte la marque | gaalor | dedale.js:62 | marque « GAALOR » | canon affirmé |
| livre-enchaine | est le rouleau de | jacques-le-lieur | dedale.js:63 | « le rouleau de Jacques Le Lieur, retenu par sa chaîne » | canon affirmé |
| sceau-du-carnaval | a été laissé par | confrerie-des-conards | dedale.js:64 | « La confrérie des Conards a laissé son sceau » | canon affirmé |
| obole-du-passeur | évoque | charon-passeur | dedale.js:65 | « Charon n’a pas besoin de ton nom. » | canon affirmé |
| obole-du-passeur | dit de | rouen | dedale.js:65 | « Rouen garde ses monstres, même après les avoir brûlés » | canon affirmé |
| billet-tache | annonce | messe-de-l-horreur ; sermon d’ephebus | dedale.js:66 | « Demain : messe de l’horreur. » ; « sermon d’Éphébus » ; marque « NOËL 2025 » | canon affirmé |
| passage-du-pere-kitz-latouch | évoque | epouvantus-diallo (père Kitz-Latouch) | dedale.js:67 | « n’a pas besoin d’une grande avenue pour faire son cirque » | canon affirmé |
| objets à examiner | évoquent | francois-villon ; confrerie-des-conards ; pot-de-chambre ; charon-passeur | README.md:57-58 | « évoquent Villon, les Conards, le pot de chambre de la Normandie et Charon » | canon affirmé (doc README) |
| lecteur-chimaera | diffuse | chimaera-rothomagensis | dedale.js:1050 | « Chimaera Rothomagensis — l’écho du collecteur » | canon affirmé |
| collecteur | abrite | lecteur-chimaera | README.md:58 | « Au collecteur, le lecteur de Chimaera Rothomagensis » | canon affirmé (doc README) |
| sonnette-du-pere-kitz-latouch | appartient à | epouvantus-diallo (père Kitz-Latouch) | README.md:59 | « La sonnette du père Kitz-Latouch » | canon affirmé (doc README) |
| egouts | ont une bouche vers | Mode Putride | egouts/index.html:50 | « vers le Mode Putride » | canon affirmé (lien public) |
| enigme-porte-des-cachots | se trouve dans | egouts | egouts/index.html:34 | (existence seule) | canon affirmé |
| album-chyren | a pour accroche | « une prophétie en vingt-six chants » | coins.js:525 | « une prophétie en vingt-six chants » | canon affirmé (texte de partage) |
| album-confiteor | a pour accroche | confession | coins.js:526 | « Deux heures de confession : le désir, la foi, la chute. » | canon affirmé (texte de partage) |
| album-in-odium-fidei | a pour accroche | la Créature se relève | coins.js:527 | « En haine de la foi : la Créature se relève. » | canon affirmé (texte de partage) |
| jubile | a pour accroche | Rouen jardin des Oliviers | coins.js:528 | « Revenu d’entre les morts, il fait de Rouen son jardin des Oliviers. » | canon affirmé (texte de partage) |
| album-les-machines-infernales | a pour accroche | « Premier laboratoire. » | coins.js:529 | « Premier laboratoire. » | canon affirmé (texte de partage) |
| miserables | a pour accroche | moyen-age-2 | coins.js:530 | « Une cour de gueux catholiques festoie dans un Moyen Âge 2. » | canon affirmé (texte de partage) |
| album-omerta434 | a pour accroche | conte noir | coins.js:531 | « Un satyre, une errante, la nuit de Rouen : un conte noir. » | canon affirmé (texte de partage) |
| monsieur-clerge | a pour accroche | sermon, soutane | coins.js:532 | « Un sermon, une soutane, et quelque chose qui ne meurt pas. » | canon affirmé (texte de partage) |
| album-chyren | a pour accroche (clé Mode Putride) | cercle catholique | coins.js:536 | « Le cercle catholique où tout est machination. » | canon affirmé (texte de partage) |
| retard-tinables | ont pour accroche | arrivée en Tesla | coins.js:540 | « Les Retard-Tinables arrivent. En Tesla. » | canon affirmé (texte de partage) |
| l-incontinence (clé de code) | a pour accroche | premier cri de la Créature | coins.js:543 | « Le premier cri de la Créature : Christophe ne mourra jamais. » | canon affirmé (texte de partage) |
| album-les-machines-infernales | a pour accroche (clé Mode Putride) | premier album au grand jour | coins.js:544 | « Le premier album au grand jour, laboratoire de chair et de fer. » | canon affirmé (texte de partage) |
| retard-tinables | ont pour accroche | Tome II | coins.js:547 | « Les Retard-Tinables sont putrides. Tome II. » | canon affirmé (texte de partage) |

## Liens entre couches

| entité | couche A (source) | couche B (source) | remarque |
|---|---|---|---|
| le-ver | ver : coins.js:163 ; ver.js:1 | égouts : dedale.js:51 ; egouts/index.html:29 — cachot : cachot-plan.js:12 (« rire du ver ») — public : _data/clip_galleries.yml:107 ; index.html:1297 (« Y a le Ver qui danse ! ») | même nom « Ver » ; les légendes publiques ne précisent pas qu’il s’agit du Ver du baptistère |
| gargouille-de-rouen | public : videos/chimaera-rothomagensis/index.html:22 ; en/press/index.html:95 ; index.html:839 | ver : coins.js:1380 ; coins.js:1401 — doc : README.md:196 | même nom explicite « Gargouille de Rouen » dans les deux couches |
| chimaera-rothomagensis | public : discographie/confiteor/index.html:54 | égouts : dedale.js:1050 — doc : README.md:57-58 | le titre du morceau est repris tel quel |
| la-creature-du-marais | public : faq/index.html:14 ; videos/la-chute/index.html:37 | cachot : cachot/puanteur-putride/index.html:46 — ver : coins.js:1383 ; coins.js:1386 | même nom « la Créature » |
| puanteur-putride-productions | public : faq/index.html:19 ; presse/index.html:15 ; la-creature-du-marais/index.html:14 | cachot : cachot/puanteur-putride/index.html:43, :67, :71, :72 — ver : coins.js:164 ; coins.js:1470 | même nom exact |
| puanteur-putride | public : index.html:957 | cachot : cachot/puanteur-putride/index.html:34-36, :43 | le nom désigne une structure et un homme (cachot/puanteur-putride/index.html:43) |
| retard-tinables | public : index.html:958, :961 | cachot : cachot/gazette/page-13/index.html:42 — ver : coins.js:540 ; coins.js:547 | même nom exact |
| tristana | public : presse/index.html:15 ; faq/index.html:24 ; en/press/index.html:18 | ver : coins.js:1 ; coins.js:164 ; coins.js:1470 — doc : README.md:120-126, :200-209 | même nom ; même fonction (attachée de presse) |
| tancrede-charon | public : presse/index.html:19 ; biographie/index.html:21 | ver : coins.js:1480 | le compte @TancredeCharon (cachot-paroles.js:4) reste une entité distincte |
| album-chyren | public : discographie/chyren/index.html:51 | cachot : cachot/puanteur-putride/index.html:46 (« jusqu’à l’album Chyren ») — ver : coins.js:525 ; coins.js:1395 | même titre |
| la-chute → album-in-odium-fidei | public : discographie/confiteor/index.html:58 (« elle se relève ») | ver : coins.js:1395 (« In Odium Fidei repart de La Chute. ») | formulations convergentes |
| panvampirium | cachot : cachot/puanteur-putride/index.html:46 | ver : coins.js:1395 | même nom exact |
| vampirium | ver : coins.js:163 ; coins.js:1386 ; ver.js:1 | doc/égouts : README.md:21-22 — public : _data/clip_galleries.yml:57 | même nom ; le bâtiment réel photographié n’est pas identifié |
| ephebus | public : biographie/index.html:44 ; nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:23 ; _data/clip_galleries.yml:103 | cachot : cachot/chapelle/index.html:33, :35 ; cachot/puanteur-putride/index.html:46 — égouts : dedale.js:66 (« sermon d’Éphébus ») | même nom exact |
| baptistere | égouts : dedale.js:51 ; egouts/index.html:29 | cachot : cachot-plan.js:12 ; cachot-paroles.js:42 — ver : ver.js:1 ; coins.js:163 ; coins.js:1609 | la légende publique « Le baptistère » (_data/clip_galleries.yml:100) n’est pas identifiée au baptistère fictif |
| sang du baptistère | ver : coins.js:1609 | doc : README.md:48-50 — égouts : dedale.js:51 (« Des gouttes rouges tombent. ») | même motif |
| madame-edwarda | public : video/clip-miserables/index.html:38 ; index.html:1322 | ver : coins.js:1383 | même nom exact |
| messe-de-l-horreur | cachot : cachot-paroles.js:117 | égouts : dedale.js:66 | mêmes mots ; identité de l’événement non affirmée |
| gazette-du-prisonnier ; prisonniers ; fonds | cachot : cachot/index.html:57-58 ; cachot/archives/index.html:37-38 | ver : coins.js:165 ; coins.js:170 | le Ver propose des sujets sur le Cachot |
| les-cachots ; egouts | cachot : cachot/index.html:34 (« Sous les égouts, il y a le cachot. ») | égouts : egouts/index.html:34 (énigme de porte, existence seule) | lien de voisinage affirmé ; aucune route décrite ici |
| epouvantus-diallo (père Kitz-Latouch) | doc : README.md:605-606 ; README.md:59 | égouts : dedale.js:67 | alias explicitement donné par README.md:605-606 |
| francois-villon | public : biographie/index.html:39 ; index.html:702 | égouts : dedale.js:59 ; README.md:57 | référence réelle |
| saint-romain ; rouen | public : en/press/index.html:95 | cachot : cachot/puanteur-putride/index.html:72 | référence réelle |
| jeanne-d-arc | public : video/clip-miserables/index.html:23 ; _data/clip_galleries.yml:73 | cachot : cachot/puanteur-putride/index.html:72 | référence réelle |
| côte Sainte-Catherine (nom) | public : videos/la-chute/index.html:37 ; discographie/confiteor/index.html:23 | égouts/doc : README.md:19 (« réseau de la côte Sainte-Catherine ») | nom partagé seulement ; voir la section *Statut canonique incertain* |

## Contradictions potentielles

| # | sujet | source A — fragment | source B — fragment | lecture prudente |
|---|---|---|---|---|
| 1 | Ordre d’In Odium Fidei | discographie/in-odium-fidei/index.html:15 — positions 1 Jubilé, 2 Misérables, 3 Monsieur Clergé | discographie/in-odium-fidei/index.html:23 — « 2. » Jubilé ; « 3. » Monsieur Clergé ; « ?. » Misérables | Le « ?. » semble volontaire (énigme ou mystère d’ordre). discographie/jubile/index.html:18 dit « Premier single », et README.md:707-708 donne Scatholique en « piste 4 ». Non résolu. |
| 2 | Début de la conversion | discographie/confiteor/index.html:58 — « au début de cette année que la Créature… commence à se catholiciser » (2021) | biographie/index.html:21 — « En février 2022, Tancrède Charon pousse la porte de Saint-Patrice » | Tension faible : le personnage et la personne ne sont pas forcément dans le même registre. |
| 3 | Chute ou saut | discographie/confiteor/index.html:58 — « Le narrateur tombe finalement de la côte Sainte-Catherine » | videos/la-chute/index.html:37 — « La Créature du Marais saute de la côte Sainte-Catherine. » | Tension faible : le narrateur de l’album n’est pas le personnage du clip. |
| 4 | Machines : premier ou dernier album | biographie/index.html:18 — « premier grand album publié sous le nom de Cul-Pointu » | index.html:961 — « c’est le dernier album des Retard-Tinables » | Les deux sont peut-être compatibles (deux projets différents). À confirmer. |
| 5 | Liste des clips | faq/index.html:18 — « Tous les clips… : Misérables, Chimaera Rothomagensis, La côte Sainte-Catherine, La Chute et Dis » | videos/index.html:10 — entrée Monsieur Clergé ; faq/index.html:22 — Monsieur Clergé avec son clip | Page FAQ peut-être non mise à jour. |
| 6 | Vidéo de Jubilé | discographie/jubile/index.html:20 — vidéo présente ; presse/index.html:31 — « chacun accompagné d’un clip » | videos/index.html:10-15 — aucune entrée Jubilé | Statut « clip » ou simple vidéo non tranché. |
| 7 | Statut des noms | presse/index.html:18 — « Nom de scène: La Créature du Marais · Cul-Pointu » | faq/index.html:14 — « La Créature du Marais est son personnage » ; Cul-Pointu « nom d’artiste » | presse/index.html:29 dit « alias » et presse/index.html:31 « surnommée ». faq/index.html:14 parle de « trois noms pour un même projet ». |
| 8 | Nombre de films | cachot/index.html:52 — « Quarante films, répartis en deux fonds. » ; cachot/archives/index.html:8 — « trente et dix films » | cachot/archives/index.html:37-38 — « 32 films » + « 10 films » | 42 contre 40. Peut-être un arrondi ou un écart volontaire. |
| 9 | Chronologie du film « Noo-Noo » | cachot/noo-noo/index.html:42 — « juste avant La Mort de Kavod » | cachot/archives/index.html:45 — « #END » (17 mai 2015) entre « Noo-Noo » (25 mai 2014) et « La Mort de Kavod » (15 février 2015) | cachot/archives/index.html:44 dit « seules certaines ont retrouvé leur date ». cachot/kavod-tinkiwizkhi/index.html:53 omet « #END ». Possiblement volontaire. |
| 10 | Coupable du meurtre | cachot/index.html:57 — « PUANTEUR PUTRIDE suspecté du meurtre de Kavod TinkiWizkhi » | cachot/noo-noo/index.html:35 — « Noo-Noo tue Kavod. » | Journal fictif peu fiable, ou soupçon antérieur au film. La raison de l’emprisonnement n’est pas déduite ici. |
| 11 | Maître du Ver | ver.js:1 — « maître du réseau de baptistères » | README.md:196 — « Kobal reste son maître » ; coins.js:1383 — « Je sers Kobal » | Simple nuance : maître d’un réseau et serviteur d’un maître. |
| 12 | Influences littéraires | biographie/index.html:39 — Villon, Huysmans, Baudelaire, Musset | index.html:702 — Baudelaire, Rabelais, Villon, Huysmans, Verlaine, Céline | Listes partielles différentes. |
| 13 | Emplacement de la tombe de Kavod | cachot/kavod-tinkiwizkhi/index.html:44 — « au cimetière de l’Ouest, à Rouen » | cachot/index.html:43 — « L’abside : la tombe de Kavod » | Tension faible : cliché d’archive d’un côté, salle du cachot de l’autre. |
| 14 | Dates des affiches et des films | cachot/puanteur-putride/index.html:68 — affiche « PUANTEUR PUTRIDE 2022 » datée « MMXVII » | cachot/archives/index.html:42 — film « PUANTEUR PUTRIDE 2017 » daté du 25 janvier 2016 | Anachronismes probablement volontaires (satire). |
| 15 | Naissance de PUANTEUR | cachot/archives/index.html:42 — « PUANTEUR a un an ! » daté du 22 mars 2016 | cachot/puanteur-putride/index.html:61 — « se dévoile au grand jour » le 6 juillet 2015 ; « pour sa venue au monde » le 16 juillet 2015 | Aucune date de naissance n’est affirmée. Non résolu. |

## Statut canonique incertain

Aucun des liens suivants n’est établi par une source. Chacun est **non affirmé**.

1. **Vampirium / Panvampirium / Vampirix.** Sources : coins.js:163, cachot/puanteur-putride/index.html:46, coins.js:168. Les noms sont proches, mais leur identité ou leur lien n’est pas affirmé.
2. **Charon le passeur / Tancrède Charon.** Sources : dedale.js:65, presse/index.html:19. Les deux portent le même nom ; aucun lien n’est affirmé.
3. **@TancredeCharon / Tancrède Charon.** Sources : cachot-paroles.js:4, presse/index.html:19. Les tweets sont présentés « tels que publiés », mais l’identité de l’auteur n’est pas déclarée.
4. **Gargamel / Gargamélites.** Sources : cachot-paroles.js:305, cachot/index.html:58.
5. **Gargouille du collecteur / Gargouille de Rouen.** Sources : dedale.js:52, index.html:839.
6. **Fantomette l’Extravertie / légende « Fantomette l’extravertie ».** Sources : cachot/archives/index.html:37, index.html:1357. La casse diffère.
7. **« Le Retour du Gaulois » et les Retard-Tinables.** Source : cachot/gazette/page-13/index.html:42. La nature du « Retour du Gaulois » (chanson, film, événement) n’est pas précisée.
8. **L’incontinence / « Christophe » / Christophe Chevanne.** Sources : index.html:958, coins.js:543.
9. **Ratus / « les rats ».** Sources : index.html:1350, cachot/puanteur-putride/index.html:47 (« les rats ont vu pire »).
10. **« Malam paludem », « mauvais marais » / nom *La Créature du Marais*.** Source : videos/la-cote-sainte-catherine/index.html:48.
11. **« Lui connaît les égouts. » / couche Égouts / le Ver.** Source : nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:24. Le référent de « Lui » n’est pas précisé.
12. **« quelque part sous la surface ».** Source : merch/index.html:27. Formulation évasive ; rattachement non précisé.
13. **Éphébus / Saint-Délice / légende « Délice ».** Sources : biographie/index.html:44, index.html:1360.
14. **Légende « Monsieur Clergé ».** Source : _data/clip_galleries.yml:98. Personnage ou titre du morceau, non précisé.
15. **Légende « Éphébus Hitler » / uniforme de « La Chute ».** Sources : _data/clip_galleries.yml:103, videos/la-chute/index.html:23.
16. **Document « Tchernobyl 2.0 » / film « Tchernobyl 2.0 ! ».** Sources : cachot/kavod-tinkiwizkhi/index.html:48, cachot/archives/index.html:45.
17. **Les deux « #END ».** Sources : cachot/archives/index.html:42 et :45. Ce sont deux films distincts par la date et par le fonds ; un éventuel lien n’est pas affirmé.
18. **Noo-Noo, Laa-Laa et les Télétubbies (référence réelle).** Source : cachot/archives/index.html:42. La parenté de franchise n’est pas affirmée par le site.
19. **Référent de « le » dans « le seul à le connaître sans déguisement ».** Source : cachot/puanteur-putride/index.html:47. Il peut s’agir de PUANTEUR ou de la Créature.
20. **Tweet « LA MESSE DE L'HORREUR » / billet « Demain : messe de l’horreur. ».** Sources : cachot-paroles.js:117, dedale.js:66.
21. **« La famille de PUANTEUR PUTRIDE » (titre de film) / « la maison » (armoiries).** Sources : cachot/archives/index.html:42, cachot/puanteur-putride/index.html:70. Aucune parenté n’est affirmée.
22. **Causalité « crime fécal ».** Source : coins.js:1386. C’est un témoignage du seul Ver, sans confirmation narrative.
23. **Bâtiment « Devant le Vampirium ».** Source : _data/clip_galleries.yml:57. Le bâtiment réel photographié n’est pas identifié.
24. **Membres des Retard-Tinables (Hervé Martin, Jean-Marie Gomis, Thierry Haye) et Christophe Chevanne.** Source : index.html:958. Personnes réelles ou personnages : inconnu.
25. **Rôle d’une série de figures nommées seulement en légende.** Professeur Sida (_data/clip_galleries.yml:81), Ange noir (_data/clip_galleries.yml:41), Fécalitus (index.html:1309), Tritus (index.html:1323), Éphébelle (index.html:1317), Diva (_data/clip_galleries.yml:77), Gillou (nouvelles/scatholique-rendez-vous-le-6-janvier/index.html:21) et la Fourolle (coins.js:1395).
26. **Madame Edwarda (légende publique) / Madame Edwarda possédée par Kobal (« possède la Créature et Madame Edwarda »).** Sources : video/clip-miserables/index.html:38, coins.js:1383. Le nom est le même ; la possession n’est attestée que par le Ver.
27. **Épouvantus Diallo.** Source : README.md:605-606. Il n’apparaît que dans la documentation ; aucun texte public ou in-fiction cité ne donne ce nom.
28. **Légende « Le baptistère » / baptistère fictif du Ver.** Sources : _data/clip_galleries.yml:100, coins.js:163.
29. **Château de Fengsel / niveau du dédale « I · Le château ».** Sources : cachot/index.html:34, dedale.js:24.
30. **Référent de « PUANTEUR PUTRIDE » à index.html:957.** Structure, homme ou fonds d’archives ?
31. **Réseau « de la côte Sainte-Catherine » / côte Sainte-Catherine réelle.** Sources : README.md:19, videos/la-chute/index.html:37. README.md:53-56 rattache la jonction souterraine à la fiction.
32. **« harem ».** Source : index.html:961. Le mot est cité dans le contexte des Retard-Tinables ; référent et portée non précisés.
33. **Sigle « JPH ».** Source : coins.js:1272. Ni le rôle ni l’identité ne sont précisés.
34. **Tweet « Le ver existe » / le Ver du baptistère.** Sources : cachot-paroles.js:32, coins.js:163.
35. **Plantation de gaufres.** Source : cachot/kavod-tinkiwizkhi/index.html:48. Lieu connu uniquement par le témoignage de Kavod.
36. **La « justice » entre guillemets.** Sources : cachot/archives/index.html:35, cachot/kavod-tinkiwizkhi/index.html:53. L’instance n’est pas identifiée ; un lien avec les Gargamélites ou « les autorités » (cachot/noo-noo/index.html:46) n’est pas affirmé.
37. **Tombe de Kavod au cimetière de l’Ouest / tombe dans l’abside du cachot.** Sources : cachot/kavod-tinkiwizkhi/index.html:44, cachot/index.html:43. S’agit-il d’une même tombe ?
38. **Raison de l’emprisonnement de PUANTEUR alors que Noo-Noo est désigné assassin.** Sources : cachot/puanteur-putride/index.html:55, :75 et cachot/noo-noo/index.html:35. Le motif n’est pas expliqué ; aucune causalité n’est déduite.
39. **« Diva » / « Diva des poubelles ».** Sources : _data/clip_galleries.yml:77, index.html:1312.
40. **Panvampirium : lieu ou événement.** Sources : cachot/puanteur-putride/index.html:46 (« Au Panvampirium »), coins.js:1395 (« Après le Panvampirium »).

## Limites

**Périmètre**
- Les pages `mode-putride*` et `mode-putride/**` sont exclues. Leurs relations (par exemple *La Gazette du Prisonnier* du 21 septembre 2019) ne sont pas reprises.
- `docs/CHARACTERS.md` et `docs/LORE.md` ont servi de comparaison seulement. Ils ne sont jamais cités comme source.

**Omissions volontaires**
- Pour les énigmes (porte des Égouts, cadenas de la tombe, neuf reliques, code, verrou du Mode Putride), seule l’existence est consignée. Aucune réponse, aucun indice de résolution et aucune route ne sont transcrits.
- Certaines lignes du Cachot, des Égouts et du code du Ver ont été volontairement écartées pour cette raison. Les objets à examiner des Égouts ne sont rattachés à aucune salle.
- Ne sont pas reproduits :
  - les adresses e-mail ;
  - les identifiants techniques de clips annoncés ;
  - les tweets hors des cinq extraits cités ;
  - les détails personnels sur une personne réelle évoquée dans la page de Confiteor (filiation décrite dans l’à-propos).

**Conventions de lecture**
- Les dates postérieures à 2025 (2026, 2027) sont reprises telles qu’affichées, sans juger de leur réalité.
- Les numéros de ligne correspondent à l’état du dépôt lors de la lecture.
- Les citations en anglais viennent d’`en/press/index.html`. Les citations entre parenthèses non guillemetées sont des données affichées, pas du texte verbatim.

**Hors de ce fichier**
- Aucun changement du canon n’a été fait. Toute décision de canon (fusion d’entités, résolution d’une contradiction) demande la confirmation du mainteneur.

