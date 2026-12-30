# La Créature du Marais

Site officiel de [lacreaturedumarais.fr](https://lacreaturedumarais.fr), publié par
GitHub Pages (Jekyll). Trois couches :

- **mode normal** : accueil `index.html` et pages publiques indexées (`discographie/`,
  `nouvelles/`, `biographie/`, `contact/` (contact et presse réunis ; `presse/` n'est
  qu'une redirection), `faq/`…), la plupart sur le gabarit
  `_layouts/seo-page.html` ;
- **mode putride** (`mode-putride/`) : bestiaire, discographie d'archives, lore,
  pages en `noindex` ;
- **les cachots** (`cachot/`) : troisième couche, également en `noindex`.

Le bouton « entrer dans les égouts » mène au dédale `egouts/` (`noindex`, hors sitemap),
piloté par `dedale.js`, `dedale-3d.js` et `dedale.css` : I · Le château, II · Les souterrains,
III · Les caves, IV · Les égouts, où s'ouvre la bouche du mode putride. Ces noms sont des
repères de construction : aucun titre de niveau ni libellé « gauche / droite »
ne s'affiche dans le décor. Les baies restent cliquables et nommées pour les
lecteurs d'écran ; les flèches du clavier fonctionnent hors dialogue.
Le détour du carrefour des caves ouvre le réseau de la côte Sainte-Catherine : galerie
voûtée basse, chambre de partage polygonale, haut réservoir à passerelle et puits
de regard à escalier : quatre volumes distincts reliés en boucle. La remise du
Vampirium s'ouvre depuis la chambre de partage ; le passage du père Kitz-Latouch depuis le regard.
Les autres détours mènent sous le baptistère et au collecteur de la Seine.
Le bouton de retour rejoint le carrefour ou la salle d'origine sans effacer la
progression ni ouvrir le Mode Putride.
Les décors sont des volumes WebGL construits dans le navigateur : voûtes, murs
à ouvertures, galeries, escaliers, passerelles, cuve, barque et tricycle. Aucune
image générée ne sert de fond. Une perspective propre à chaque salle remplace les
façades schématiques ; les déplacements avancent vers le passage choisi et le
regard suit légèrement la souris. Les zones cliquables sont projetées depuis les
mêmes coordonnées 3D que les objets, y compris sur mobile. Le mouvement réduit
supprime ce suivi, les oscillations de lumière et l'écoulement animé.
Les sources lumineuses restent ponctuelles, les matériaux mats et les commandes
discrètes. Les références culturelles se découvrent par des objets, sans pancartes
nominatives ni lettres peintes sur le décor. Le blason orné fourni par l'auteur
(`images/putride/blason-orne-dedale.webp`) ne figure que sur la plaque de la bouche
du Mode Putride, en 3D comme en repli canvas.
Une rigole creusée dans le dallage porte un filet de fluide vert d'égout, calculé
dans un seul shader : lave verte à croûtes et veines lumineuses, bulles qui gonflent
et crèvent, éclats qui sautent. Elle se partage devant les deux passages de chaque
carrefour principal et s'élargit d'un niveau à l'autre (0,3 au château, 0,6, 0,9,
1,2 aux égouts) jusqu'à la largeur du filet devant la bouche (1,5). Le bras qui
rapproche du Mode Putride porte exactement un tiers de bulles et d'éclats en plus
(12 et 8 au lieu de 9 et 6) ; `dedale.js` transmet ce côté à `dedale-3d.js` sans
l'écrire en clair. Aux égouts, la rigole court sur une chaussée qui rejoint le quai
des deux passages. Les caves et les égouts portent chacun une affiche punaisée
(`images/putride/affiche-*.webp`) dont le bas ondule aux courants d'air.
Le réseau des caves, la remise, le passage du père Kitz-Latouch et la porte des cachots portent un
filet plus fin (0,3 à 0,4), qui suit leurs passages. Sous le baptistère, il devient
rouge et coule de la cuve : le sang du Ver. Le collecteur, déjà inondé, et le repli
canvas n'ont pas de rigole ; les affiches restent aux caves et aux égouts.
Les décors sont originaux : les références visuelles servent aux volumes, pas à
reprendre des personnages ou des plans. Les adductions anciennes de Gaalor, Carville
et Yonville, connues par le [Livre des fontaines de Jacques Le Lieur](https://gallica.bnf.fr/accueil/fr/html/le-livre-des-fontaines?mode=desktop),
inspirent les architectures ; leur jonction avec les caves, égouts et baptistères
appartient à la fiction du site, pas à une reconstitution topographique.
Les objets à examiner évoquent Villon, les Conards, le pot de chambre de
la Normandie et Charon. Au collecteur, le lecteur de *Chimaera Rothomagensis*
ne se charge qu'au clic et disparaît à la fermeture. La sonnette du père Kitz-Latouch reste
muette avant le clic.
Aux souterrains, *La Normandie romanesque et merveilleuse* d'Amélie Bosquet (1845)
s'ouvre dans une liseuse : `livre.js` et `livre.css` ne se chargent qu'au premier clic
sur le livre. Les 546 pages (`egouts/normandie-romanesque/NNN.webp`) viennent de la
numérisation Google de l'exemplaire de la BCU Lausanne, sans ses 5 premières et
4 dernières pages. `livre.json` porte les numéros imprimés, le sommaire et le feuillet
manquant (pages 367-368), signalé sous la page ; `texte.json` porte l'OCR qui sert à la
recherche et au surlignage. La liseuse offre un sommaire à gauche (tiroir sous 860 px),
la recherche, « Aller » à un numéro imprimé (romains minuscules pour la préface,
majuscules pour l'introduction), la double page quand la place le permet, le zoom
(boutons, `+`/`-`, double-clic), les signets, les fonds papier, nuit et blanc, le plein
écran, les flèches, Page préc./suiv., Début/Fin et le glissement tactile. La page,
les signets et le fond sont retenus (`lcdm-livre-page`, `lcdm-livre-signets`,
`lcdm-livre-theme`). Le bouton retour du téléphone referme le livre sans quitter le
dédale ; un glissement qui bute sur un bord ne déclenche pas le retour du navigateur.
Pour régénérer les pages : `pip install pymupdf pillow`, puis
`python -X utf8 _outils/livre_normandie.py "<pdf>"` ; `--ocr` régénère aussi
`texte.json` (OCR Windows en français, Windows uniquement).
L'ambiance sonore est synthétisée en WebAudio, sans fichier, et ne démarre qu'au
premier clic ou à la première flèche du clavier : gouttes, grondement étouffé et
bulles, de plus en plus denses et fortes du château (environ un son par seconde)
à la bouche (environ cinq). Sous le baptistère, les gouttes de sang tombent plus
souvent. « COUPER LE SON », en haut à droite, coupe l'ambiance et la sonnette ;
le choix est retenu (`localStorage["lcdm-son"]`) et le son part coupé en mode
calme. L'ambiance se suspend quand l'onglet est caché, baisse pendant un dialogue
et se tait pendant le lecteur du collecteur.
Au château, une porte mène aussi aux cachots avec le mot de passe de « Plus bas »,
qui reste un second accès. Le chemin est vérifié par empreinte et la réponse par `PB.juste`
(`plusbas.js`) : ne les écrire en clair ni dans `dedale.js` ni dans ce fichier. Le dessin
3D repose sur Three.js, fourni localement sous licence MIT dans
`egouts/vendor/three.dedale.min.js` : un paquet esbuild minifié qui ne garde que les
noms `THREE.*` employés par `dedale-3d.js` (587 Ko, 149 Ko compressés, contre 2,1 Mo
et 420 Ko pour les deux fichiers complets). Aucun CDN de rendu n'est requis. Pour le
reproduire : `cd _outils/dedale-assets`, `npm ci --ignore-scripts`, puis `npm run vendor`,
à relancer après tout nouveau nom `THREE.*` dans `dedale-3d.js` (`test_egouts` le vérifie).
Three.js et esbuild sont épinglés dans le manifeste et le verrou npm ; conserver la licence.
Les maçonneries sont fusionnées par salle, les ombres statiques ne sont calculées
qu'à sa construction et les géométries/ombres précédentes sont libérées au changement
de salle. La résolution est plafonnée à deux millions de pixels et au DPR 1,5.
Si WebGL est indisponible ou perdu, un message explicite annonce le repli canvas,
qui conserve le parcours et les interactions et réutilise `Slime.neon`. Le contexte
WebGL restauré reprend la scène sans changer la progression.
À l'arrivée, l'écran reste noir avec une goutte verte tant que le moteur 3D charge
(`modulepreload` dans `egouts/index.html`) : l'ancien décor canvas ne s'affiche
plus avant la 3D. Il ne démarre qu'en cas d'échec du chargement ou après 15 s
d'attente ; la 3D reprend alors la main si elle finit par arriver.

Le mode putride est verrouillé tant que le navigateur n'a pas atteint la bouche : chaque page
de `mode-putride/` porte, juste après le script `CALME`, un script qui renvoie vers `/egouts/`
sans `localStorage["lcdm-egouts"]`. Il garde l'adresse demandée dans `sessionStorage["lcdm-vers"]`,
et la bouche y mène une fois le dédale résolu. Toute nouvelle page putride reprend ce script ;
les pages de redirection n'en ont pas besoin. Les cachots ne sont pas verrouillés par le dédale.
Les tests Playwright qui ouvrent le mode putride posent `lcdm-egouts` dans leur contexte.
`python -X utf8 -m unittest discover -s _outils -p test_egouts.py` (lancé par la CI) vérifie
que chaque page putride porte ce script.
Avec `EGOUTS_BASE_URL` défini sur l'adresse du serveur de prévisualisation, la même
commande lance aussi les tests Playwright/Edge du réseau de caves, de son retour,
des autres embranchements, de la liseuse et du parcours principal, sur bureau et mobile.
Sans serveur, elle vérifie que les pages, les numéros, le sommaire, l'OCR et les
feuillets manquants de la liseuse concordent.
Sous le baptistère, `ver.js` dessine le Ver suspendu avec le corps et le visage déjà
utilisés ailleurs. Le bouton posé sur lui ouvre `coins.js`, sans bouton flottant
ailleurs dans le dédale. Son historique est séparé (`lcdm-oracle-baptistere-putride`) ;
le dialogue local donne des indices indirects et l'IA reste soumise au consentement.
La requête porte `scene: "baptistere"` et la page de la fiche du Ver, présente dans
le corpus. Le Worker ajoute le contexte de la rencontre sans solution ni mot de
passe ; cette scène est refusée pour Tristana. Les autres dialogues ne changent pas.

Les images vivent dans `images/` (et `SECTIONS/` pour les anciennes) ; une photo de
galerie s'affiche en vignette `X.th.webp` (grand côté ≤ 900 px) et ouvre la version
complète. Les scripts et styles partagés sont chargés avec `?v=N` : après une
modification, incrémenter `N` dans **toutes** les pages qui les chargent, accueil et
`_layouts/seo-page.html` compris. Jekyll, Ruby et Docker ne tournent pas sur le poste
local : prévisualiser avec un serveur statique (`python -m http.server`), en sachant
que les pages en `layout: seo-page` et les routes déclarées seulement par
`permalink` ne s'y affichent pas comme en production.

Le bandeau normal utilise des rangées automatiques de même hauteur dans `index.html`
et `seo-pages.css`, sans taille spéciale pour la dernière rubrique. Sur écran court,
la navigation reste défilable. Tester ses extraits HTML/CSS avec
`python -X utf8 -m unittest discover -s _outils -p test_navigation.py`
(Playwright Python et Edge), puis contrôler les pages complètes.
Sur mobile, la loupe du bandeau ouvre la recherche sous les rubriques.
`recherche.js` indexe les sections de l’accueil pour le mode normal et les seuls
lieux du plan pour les cachots. Le Mode Putride garde son propre index dans
`putride.js`. Le dédale n’a pas de barre de rubriques.

Le logo des archives putrides conserve son blason central ; son lettrage et sa
couronne utilisent le vert `#39ff6e` avec un fin contour violet `#9608f8`,
conformément à `charte.css`. Le logo du mode normal reste indépendant.

`apercu.js` affiche l'aperçu d'un lien interne au survol (souris seulement). L'image
retenue est, dans l'ordre : `og:image` de la page visée, portrait de sa fiche
(`.fiche2 [data-lb-src]`), puis la première image de contenu, en ignorant décors,
icônes, ailes, auras et en-têtes.

Sur les fiches du bestiaire, les galeries d’au moins trois clips affichent trois
clips par rangée dès 900 px et un seul en dessous. Les surnoms de Vampirix et
d’Éphébus figurent sur leurs fiches respectives, pas dans l’index ni sur les pages d’album.
Une fiche retirée du bestiaire redirige vers son index ; retirer aussi sa carte,
ses références dans les autres fiches, son entrée dans la recherche et les repères
liés à cette fiche, puis régénérer les registres. Cela ne supprime pas les crédits,
clips ou photos conservés ailleurs.

### Merch (cabinet de curiosités)

- Mode normal : `merch/` (rubrique MERCH avant CONTACT), en `noindex,follow` et hors
  `sitemap.xml` tant qu'il est « en construction ». L'ajouter au sitemap quand des
  pièces existent.
- Mode putride : `mode-putride/merch/` remplace l'ancienne rubrique MÉFAITS ;
  `mode-putride/mefaits/` et `mode-putride-mefaits.html` y redirigent. Comme en mode
  normal, la page affiche des vitrines vides et un état « en cours de préparation »,
  avec les couleurs vertes et violettes du Mode Putride et un lien vers l'infolettre.
  Aucun catalogue, prix, formulaire de commande ni script de vente n'est affiché.
- Aucune vente ouverte. Avant d'ajouter un catalogue et des commandes, choisir
  le mode de vente : vente directe (PayPal Business au nom de PUANTEUR PUTRIDE
  Productions, mentions légales et CGV complètes obligatoires) ou impression à la
  demande (la plateforme est le vendeur). L'adresse de livraison se saisit chez PayPal.

Sur les fiches du bestiaire, Instagram conserve les proportions du Reel. La largeur
de `.rt-video.reel` limite son encombrement ; `reel-instagram.js` ajuste la hauteur
à celle que le lecteur annonce, commandes comprises, sans masquer de contenu.

## Le Ver

Par défaut, le dialogue fonctionne localement, sans API ni modèle génératif. `coins.js` combine
des répliques sourcées, des échanges quotidiens écrits pour le personnage, la
recherche d'extraits (fautes, synonymes, noms et sous-sections) et le contexte des
questions précédentes. Les relances proposées suivent le sujet. Il décrit l'œuvre,
sans diagnostiquer son auteur ; les témoignages restent attribués, distincts du lore.
Après une modification éditoriale, lancer `python _outils/oracle.py` et incrémenter
la version des registres dans `coins.js`. Sur choix du propriétaire, les deux couches
connaissent désormais l'ensemble des textes publics, putrides et des cachots.
Les deux fichiers `oracle-*.json` contiennent les mêmes registres, tout en conservant
leurs adresses existantes. L'historique reste limité à 48 messages par couche dans
la session de l'onglet. Sans activation explicite de l'IA, aucun échange n'est envoyé
à un service d'IA. Le Ver est ami de la Gargouille de Rouen ; Kobal reste son maître.

### Tristana (mode normal)

Hors `/mode-putride/` et `/cachot/`, `coins.js` présente Tristana, attachée de presse
et archiviste de PUANTEUR PUTRIDE Productions (bouton au logo PP, en bas à droite).
Elle vouvoie, a ses propres répliques locales (`CAUSERIE_T`) et ne cite que des
extraits publics : le client vide les entrées non publiques en gardant leurs indices,
et le Worker refuse (`400`) une requête `persona: "tristana"` portant un extrait ou
une page non publics. Elle reçoit les notes de coulisses (pour comprendre l'artiste)
mais jamais le personnage du Ver. Mélancolique, touchante et provocante sans être
explicite, nourrie des textes de *Confiteor* ; le Ver suit plutôt la direction
artistique d'*In Odium Fidei*. Elle peut évoquer le mode putride et les cachots,
de façon évasive, sans jamais nommer d'adresse, de personnage ou d'épisode.

Les puces de départ dépendent de la page (`amorcesPage()`) : « Quel morceau écouter
en premier ? » sur un album, « D'où vient Cul-Pointu ? » sur la Biographie,
« Demander un dossier de presse » sur Contact et presse… Un bouton
`[data-tristana="question"]` dans une page ouvre la fenêtre et pose la question
(`Coins.pose(q)`), comme sur Contact et presse.

Les réponses sourcées de Tristana et du Ver peuvent montrer deux visuels publics,
avec légende, crédit, ouverture de l'original et lien vers leur page. `coins.js`
croise les images autorisées par `sitemap.xml` avec les `ImageObject` et les images
de contenu des pages concernées ; aucune URL d'image n'est fournie par le modèle.
Les fiches de la Créature et les disques putrides peuvent utiliser leur page
publique équivalente, jamais leurs images cachées. Les requêtes restent sur le site,
sont mises en cache pour la session et expirent après huit secondes ; un échec
affiche un message sans retirer la réponse textuelle.
Tester le rendu et ces limites avec `python -X utf8 _outils/test_ver.py http://127.0.0.1:8851 --images`.

Pour les moteurs et les IA externes, conserver les originaux dans le sitemap
d'images, des éléments HTML `img` avec texte alternatif, les métadonnées
`ImageObject` et les autorisations de `robots.txt`. `primary_image`,
`primary_image_alt` et, facultativement, `primary_image_thumbnail` décrivent
l'image principale d'une page `seo-page` (aperçus sociaux et `primaryImageOfPage`).
`llms.txt` donne aussi les liens directs du portrait officiel et de la miniature
de Chimaera, avec leurs pages sources. Ces signaux facilitent la découverte,
sans garantir une indexation ni un affichage par un service tiers.

Sur `/discographie/monsieur-clerge/`, les puces proposent « Qui est Monsieur Clergé ? »
dès le 30 novembre 2026 à 18 h 30 (`SORTIES` dans `coins.js`) ; avant cette date,
les pages normales proposent « Que se passe-t-il le 30 novembre ? ». Chaque réponse
peut être **partagée en image** (PNG 1080×1350 dessiné localement aux couleurs de la
couche, partage natif sinon téléchargement).

Chaque page d'album ou de single (`/discographie/<titre>/`, normal et putride) et
chaque fiche des Retard-Tinables (`/mode-putride/bestiaire/<nom>/` liée aux
Retard-Tinables, et la page du collectif) reçoit sous les
plateformes ou le texte d'accroche « Partager en image » (1080×1350) et
« Format story » (1080×1920), dessinés localement aux couleurs de la pochette ou du
personnage (`teinte()`), en Religath (texte) et Bebas (titres) :
- disque : pochette, titre, date, avant-goût court (`AVANT`, sinon la description de
  la page) et logos des plateformes trouvées dans les boutons de la page (Deezer,
  Apple Music, Spotify, YouTube, Bandcamp, SoundCloud), sinon le logo du site ;
- Retard-Tinable : détourage en ogive (ou bannière pour le collectif), surnoms et
  attributs ;
- mode normal seulement : QR code permanent vers l'adresse de la page, logo PP au
  centre (`qrcode.min.js`, qrcode-generator MIT, chargé à la demande).

Avant une sortie de `SORTIES`, un bandeau porte la date ; pendant 15 jours après,
« DISPONIBLE ». Crédit en bas : « © PUANTEUR PUTRIDE Productions, » suivi de l'année
de publication du contenu en chiffres romains (date du JSON-LD ou de la page) ; en
mode putride et dans les cachots, « Fourni par le Ver du Baptistère » en haut, en
petit. Les réponses de Tristana et du Ver se partagent aussi en post ou en story.
Quand Tristana parle d'une sortie, sa bulle propose une fois l'inscription à
l'infolettre (formulaire Buttondown, mode normal seulement). Quand on lui demande
un dossier ou un kit presse, elle propose à la place le lien de téléchargement
`/presse/dossier-de-presse.zip`.

Le panneau affiche un gros bouton « ACTIVER L'IA » (`.cn-ai-on`) dès que la
configuration du Worker répond ; l'interface ne nomme pas le fournisseur, que
seules les mentions légales (`#dialogue-ver`) déclarent.

### Aperçus de partage et kit presse

Chaque page de `discographie/` a pour `og_image` une carte paysage 1200 × 630
(`images/apercu/<slug>.jpg`), dessinée par le même moteur que les cartes
(`LCMApercu`, actif seulement avec `?apercu` dans l'adresse). Bandeau : le statut de
la fiche s'il existe (`<span class="status">À VENIR</span>`), sinon « DISPONIBLE »
une fois la date de sortie passée. Serveur local sur le port 8851 lancé, régénérer
avec `python -X utf8 _outils/apercus.py [slug]` : le script écrit les images et met à
jour `og_image` / `og_alt`. L'adresse de l'image ne change pas : après une carte
refaite, repasser la page dans le débogueur de partage de Facebook.
`python -X utf8 _outils/kit_presse.py` refait d'abord le PDF
(`_outils/dossier_presse.py` : HTML imprimé par Edge, A4, balisé, signets), puis
reconstruit `presse/dossier-de-presse.zip` (PDF, biographie, photos, pochettes,
aperçus ; le dossier `presse/` garde ces fichiers, l'ancienne page y est une
redirection vers `/contact/`) et met à jour sa taille sur la page Contact et presse.
Le PDF ne contient que des données du site : présentations, repères, extraits et
réseaux de `contact/index.html`,
sorties du JSON-LD des fiches, clips des pages vidéo. Mêmes données, mêmes octets.
Le dossier et les aperçus portent le blason, jamais le logo rond : blason blanc
(`images/cachot/blason-neon.webp`) sur fond sombre, blason rouge
(`images/cachot/blason-rouge.webp`) sur fond clair.
Relancer `apercus.py` puis `kit_presse.py` après une nouvelle sortie ou une retouche
de la page Contact et presse.

Version anglaise : `en/press/index.html` (`/en/press/`) traduit la page Contact et presse et
produit `presse/press-kit.pdf`, ajouté au ZIP avec `biography-en.txt`. Chaque
extrait y garde son original sous la traduction (`<p class="vo" lang="fr">`) ;
`_outils/test_presse.py` vérifie que ces originaux, leur ordre et les visuels
restent ceux de la page française. Toute retouche de la page Contact et presse se reporte
donc sur la page anglaise. La section « Music videos » de la page anglaise
(`<section class="clip-en" data-clip="/video/clip-…/">`) traduit la description de
chaque clip (`.clip-description` de la page vidéo) ; le PDF anglais la reprend sous
chaque clip, et `test_presse.py` vérifie qu'aucun clip n'y manque. Un nouveau clip ou
une description retouchée se reporte donc aussi dans cette section, avec un
vocabulaire neutre pour le costume (« de la Seconde Guerre mondiale »). Le layout lit `lang: en` et `alt_fr` sur la page
anglaise, `alt_en` sur la page française, pour la langue du document, les
`hreflang` réciproques, `og:locale` et `inLanguage`. Le corpus du Ver ignore `en/`.

Toutes les paroles passent par le lecteur Genius (`data-g` sur `.tp-static`, ou
titre de `.tl details` présent dans `putride-genius.js`). L'iframe `srcdoc` n'est
créée qu'au chargement ou au clic : aucun texte de paroles dans le HTML ni le
JSON-LD, pour que les moteurs ne les indexent pas.

### Statistiques des questions

Le Worker compte la première question de chaque conversation IA dans le KV `STATS`
(clé `q:<tristana|ver>:<AAAA-MM>:<question normalisée, 80 caractères>`, sans IP,
expirée après environ 13 mois). Lire les totaux :
`npx wrangler kv key list --binding STATS --remote` puis
`npx wrangler kv key get "<clé>" --binding STATS --remote` dans `_ver-worker`, ou
d'un coup, triées : `python -X utf8 _outils/faq_questions.py [AAAA-MM] [--tous]`
(Tristana seule par défaut ; `--tous` ajoute le Ver, à ne jamais verser dans la FAQ).
Le Worker compte aussi, par jour UTC et par persona, les requêtes servies
(`n:<persona>:<AAAA-MM-JJ>`) et les erreurs visibles
(`e:<persona>:<AAAA-MM-JJ>:<delai|reponse|service|quota|frequence>`), sans IP ni
texte, expirées après 90 jours. KV n'étant pas atomique, ces totaux sont
approchés. Taux par jour : `python -X utf8 _outils/erreurs_ia.py [jours]` (7 par défaut).
Chaque mois, les questions récurrentes de Tristana enrichissent `faq/index.html`
(texte visible et JSON-LD `FAQPage` identiques, rien du mode putride).
La fréquentation des pages passe par Cloudflare Web Analytics (sans cookie) :
`coins.js` injecte le beacon, seulement sur le domaine lacreaturedumarais.fr.

### Paroles des IA

`python -X utf8 _outils\paroles.py` récupère les paroles publiées sur Genius
(Cul-Pointu et Les Retard-Tinables) dans `_ver-worker/paroles.json`, ignoré par Git.
Le Worker joint le catalogue complet et les paroles entières des deux titres
évoqués ; un titre sous embargo (`EMBARGO`) reste « sous scellés » jusqu'à sa date.
Relancer le script à chaque nouvelle publication puis redéployer le Worker ;
`npm run deploy` refuse de partir si le fichier manque ou est vide.
Le message système donne aussi la date du jour (heure de Paris) : une sortie
annoncée pour une date passée est racontée au passé. Après une sortie, publier
quand même son article dans Nouvelles (accueil compris), régénérer les corpus et
mettre au passé l'actualité des notes de coulisses. Sans IA, « Quoi de neuf ? »
répond avec le premier article de `/nouvelles/`.

### Compte à rebours, infolettre et flux RSS

« Scatholique » est sorti le 6 janvier 2027 à minuit (Paris). Dans les Nouvelles,
l’annonce et l’article de sortie, `_includes/compte-a-rebours.html` affiche le
décompte du clip (18 h 30) et le teaser Instagram. Chaque paragraphe `data-fin` est
une échéance : le décompte vise la prochaine et disparaît après la dernière.
L’accueil reprend la première actualité de `#news-list`, et « Dernier méfait »
montre le bloc statique de « Scatholique ». L’étape du clip (voir « Sorties
programmées ») retire le décompte et place le clip en tête des Nouvelles avec
`_includes/clip-sortie.html`.
`flux.xml` (RSS 2.0, annoncé dans `<head>`) est généré par Jekyll : chaque article
public de `nouvelles/` porte `flux_date: "AAAA-MM-JJTHH:MM:SS+01:00"` dans son front
matter et entre seul dans le flux, du plus récent au plus ancien (pas de `flux_date`
sur une page noindex). Lancer `python -m unittest discover -s _outils -p test_flux.py`,
puis, après publication, la même commande avec `FLUX_URL=https://lacreaturedumarais.fr/flux.xml`.
L'infolettre (`_includes/infolettre.html`, page Nouvelles) inscrit les adresses sur
Buttondown (compte `lacreaturedumarais`, français, heure de Paris). Modèle de mail de
sortie : `_outils/infolettre/monsieur-clerge.html`, repris pour
`_outils/infolettre/scatholique.html` (document HTML complet, styles essentiels en ligne, sans ligne vide ;
remplacer `{{POCHETTE}}` et `{{CLIP}}` par des URL absolues du site et préfixer le corps
par `<!-- buttondown-editor-mode: plaintext -->`). Le plan gratuit refuse `naked`
(`Your current plan doesn't include the Naked email template`) : Monsieur Clergé l'a
utilisé, Scatholique passe par `classic`. Buttondown place alors le document dans
son propre gabarit et y applique son CSS : `classic` impose 16 px et 600 px aux `p`
et `div`, `modern` ajoute un en-tête (icône, sujet, date), un fond `#fafafa` et
`div{color:#000}`. Le bloc `<style>` « Sans le gabarit naked » du modèle neutralise
ces règles ; le reporter dans tout nouveau mail. Ne pas changer le modèle des confirmations
d'inscription. Le document fournit son fond noir, son viewport et un cadre de
640 px maximum, sans marge extérieure sur mobile. Le texte de présentation conserve
les paragraphes validés par l'auteur (trois pour Monsieur Clergé, deux pour Scatholique). Le texte utilise Religath et ses ligatures,
comme le site ; Cinzel, également prévu sur le site, prend le relais si Religath
échoue. Sans polices distantes, la pile locale est Trajan Pro, Palatino Linotype,
Book Antiqua, Palatino, Georgia, Times New Roman, puis `serif`, selon disponibilité.
Les capitales sont conservées par `text-transform:uppercase` en ligne, sans modifier
le texte source ; le corps reste à 16 px minimum. Bebas Neue reste prioritaire pour
les boutons, puis Arial Narrow et Arial. Dans Scatholique, les dix actions
sont des PNG `action-*.png` à 4x, en Bebas Neue et jaune `#ffcc00`, sur noir ou
rouge `#b00000` selon le bouton. Chaque graphique inclut le fond, les marges et
les bordures : aucun fond CSS séparé ne peut former une bande de couleur différente.
L'icône Instagram fait partie du même graphique que son libellé. Chaque image
porte le libellé en texte alternatif et reste hors des conteneurs de fusion Gmail.
Les fichiers `bouton-*.png` sont les anciens libellés seuls, inutilisés dans ce mail.
Les déclarations de polices externes sont
masquées à Outlook classique par une condition `!mso` : son moteur Word peut ignorer
la pile de repli lorsqu'il rencontre `@font-face`. Le titre en Religath et la signature du
site sont aussi fournis en PNG, avec texte alternatif, pour conserver leur dessin.
Chaque titre (`titre-<single>.png`, 1400 × 202 px, soit 700 × 101 à 2x) reproduit le
h1 du site : Religath 49,94 px `#fc0` centré sur noir, soulignement de .06em décalé
de .18em, halo `0 0 2.67px rgba(150,0,0,.55), 0 0 6.93px rgba(175,0,0,.45)`.
La vignette du clip (`<single>-clip.jpg`, 1088 × 612) porte au centre un bouton
lecture : anneau rouge de 64,5 à 70,5 px de rayon, disque noir à 75 %, triangle rouge.
Celle de Scatholique vient de la miniature du clip et n'existe que sur
`clip-scatholique` : elle paraît avec le clip, à 18 h 30. Sur `main`, les tests de
rendu de ce mail sont donc ignorés faute d'image.
Les PNG de `images/infolettre/` reprennent les visuels du projet : `blason-ppp-or.png`
est le blason fourni par le propriétaire, isolé des fragments de texte voisins et
centré sur fond noir ; la signature vient de `images/pied-titre.webp`, et l'icône
Instagram de `images/icone-instagram.webp`. Le même blason sert d'icône et d'image
de marque Buttondown, ainsi que de sceau en haut à droite et en bas au centre du mail.
Pour changer ce visuel par API, téléverser le PNG avec `POST /v1/images` (champ
multipart `image`). Les champs `icon` et `image` de la newsletter attendent la clé
de stockage `images/...` de l'image téléversée, tandis que le champ `image` d'un
email attend son URL absolue. Une URL externe affectée directement à l'icône est
préfixée par le stockage et devient invalide : vérifier l'URL retournée et comparer
le contenu téléchargé avec le PNG d'origine.
L'avatar affiché près de l'expéditeur dans une boîte de réception dépend de la
messagerie, pas seulement de ces réglages. Tous les liens du mail restent dans le
mode normal ou les réseaux officiels. Le modèle `naked` n'ajoute pas de pied de
page : conserver impérativement les liens visibles `{{ unsubscribe_url }}` et
`{{ manage_subscription_url }}` dans le cadre, sans remplacer ces variables lors
de l'envoi API. Buttondown les personnalise pour chaque destinataire.
Le titre, la pochette, les blasons et la vignette du clip sont cliquables ; les
actions existent aussi en texte si les images sont bloquées. L'article, les paroles,
le clip YouTube et sa page avec photos ont chacun leur lien.
Lancer `python -X utf8 -m unittest discover -s _outils -p test_infolettre.py`,
puis contrôler le corps récupéré par API avec son `template`, et le rendu à
320, 390, 700 et 1440 px, notamment sans polices distantes et sans bloc `<style>`.
Vérifier la police réellement utilisée, pas seulement `getComputedStyle().fontFamily`.
Ces simulations ne remplacent pas une réception réelle dans Gmail, Outlook ou Mail.
Un aperçu local du seul corps ne prouve pas l'absence de l'habillage Buttondown.
Le texte repose sur un dégradé bleu nuit `#000020` → `#000068` → `#000030`,
inspiré du bleu profond du site. Dans Monsieur Clergé, le dégradé reste dans le
bloc CSS. Dans Scatholique, les fonds et les masques de fusion sont en ligne :
la perte des blocs `<style>` ne doit plus désactiver la protection des couleurs.
Les deux paragraphes portent explicitement `color:#fff!important`, sans héritage
du gris d'un conteneur de citation. Les clients qui ignorent les dégradés gardent
un fond uni de secours ; ceux qui ignorent aussi les modes de fusion peuvent
perdre le bleu derrière le texte. Les essais ciblent Gmail avec un compte Google.
Gmail sur iPhone peut inverser les couleurs unies tout en conservant les dégradés :
ne jamais verrouiller seulement le fond, au risque d'obtenir du texte sombre sur
fond sombre. Scatholique garde `u + div` pour les retouches de l'habillage
Buttondown, mais ses fonds et masques ne dépendent plus de ce sélecteur.
Monsieur Clergé utilise encore `u + .lettre-body` avec son gabarit `naked`. Les deux
conteneurs `gmail-screen` / `gmail-difference` entourent seulement le texte,
jamais les images. Leur masque blanc protège le texte courant. Chaque libellé
cliquable ajoute, dans cet ordre, `gmail-yellow`, `gmail-yellow-multiply` et
`gmail-yellow-difference` : le masque du texte est teinté en jaune par multiplication
avant la fusion avec le fond, sans colorer le rectangle du lien. Dans Scatholique,
`gmail-yellow` porte aussi `background-color:#ffcc00` en ligne : si le dégradé jaune
n'est pas peint, ce fond uni évite que les liens ressortent blancs. Le dégradé
conserve la protection contre l'inversion iPhone. Conserver ces
trois couches à l'intérieur de `gmail-difference`, y compris pour les liens dans
les paragraphes et le pied de page. Hors Gmail ou sans CSS, les spans héritent
du jaune `#ffcc00` défini en ligne sur le lien ; Scatholique le répète explicitement
sur les masques, pour que le blanc du texte courant ne l'emporte pas.
Pour les liens soulignés, répéter
`text-decoration:underline` sur `gmail-yellow-difference` : le trait doit appartenir
au masque intérieur pour rester visible et jaune, notamment dans les paragraphes.
Les boutons pleins utilisent
ce jaune sur rouge `#b00000` pour conserver un contraste d'au moins 4,5:1.
Dans Scatholique, supprimer les blocs CSS conserve ensemble les fonds verrouillés
et les masques de texte en ligne. Les essais précédents ne reproduisaient pas cette
perte de CSS pour le cadre ; la simulation sans styles n'en vérifiait que le texte.
Source du correctif : [Gmail et les modes de fusion](https://www.hteumeuleu.com/2021/fixing-gmail-dark-mode-css-blend-modes/).
Les tests de rendu optionnels nécessitent Playwright Python et Pillow :
`$env:INFOLETTRE_RENDU='1'; python -X utf8 -m unittest discover -s _outils -p test_infolettre.py`.
Ils utilisent Edge par défaut ; définir aussi `$env:INFOLETTRE_MOTEUR='webkit'`
pour WebKit (installer ce moteur avec `python -m playwright install webkit` s'il manque).
Ils reproduisent la transformation observée, mesurent un contraste d'au moins
4,5:1 (sur le libellé de chaque lien, sans la marge des boutons : arrondie au
pixel, elle fausserait le fond mesuré ; chaque capture est recadrée sur les pixels
qui diffèrent du fond, sinon un bloc large autour d'un libellé court noierait ses
lettres), vérifient les pixels jaunes des libellés et de leur soulignement,
le fond noir, le dégradé bleu, les images et les débordements. Pour Scatholique,
ils vérifient aussi le cadre après perte des styles d'en-tête, les deux paragraphes
et leurs couleurs explicites sous une citation grise, ainsi que l'absence de
marges ou bordures CSS autour des graphiques d'action.
Vérifier la couleur peinte, pas seulement `color`, car les modes
de fusion modifient le rendu final. WebKit n'est pas
l'application Gmail iPhone : terminer par un test reçu sur l'appareil, en clair et
en sombre, avant de déclarer ce rendu validé.
Pendant les retouches, conserver le mail en brouillon (`status: draft`), même si une
ancienne `publish_date` reste renseignée. Aucun envoi, test ou programmation sans accord
du propriétaire. Après validation, programmer au moins 15 min après la publication
et vérifier que la page, les images et le clip sont accessibles avant l'envoi.
Les adresses des abonnés restent exclusivement chez Buttondown, jamais dans le dépôt.
Une inscription API de type `regular` suppose un accord préalable ; le formulaire
public conserve la double confirmation. Les tests utilisent
`POST /v1/emails/{id}/send-draft` avec le seul propriétaire dans `recipients`, sans
envoyer la campagne aux abonnés.

Le générateur conserve les permaliens, les libellés, les titres des morceaux,
les données de parution, les descriptions d'images et les paroles publiées des
compagnons. Les paragraphes sont indexés séparément : garder les expressions
caractéristiques et leur contexte dans le même paragraphe pour qu'ils soient
transmis ensemble. Les coupures de presse numérisées sont transcrites à la main dans
`_outils/transcriptions.json` (clé = adresse de l'image liée par la page) ; une
transcription orpheline fait échouer la génération. Dans le Mode Putride, les
Dossiers compromettants gardent leur vocabulaire d'origine ; l'adresse
`costume-historique/` redirige vers `deguise-en-nazi/`. `_outils/reperes.json` ajoute
des repères de culture générale sur les références que le site cite, rattachés à
la page qui les cite : ce ne sont pas des affirmations du site et aucune page n'est
modifiée. L'audio et les films ne sont pas transcrits : le Ver renvoie aux pièces
et aux descriptions existantes.
Le dialogue local ne comprend pas librement tous les sujets comme un modèle
génératif. Une question sans trace fiable reçoit une réponse d'incertitude.

### Récolte automatique des liens de Scatholique

Le workflow [Collecte des liens — Scatholique](.github/workflows/liens-scatholique.yml)
interroge les catalogues publics Apple Music et Deezer et la page Spotify officielle
de Cul-Pointu, sans clé API ni dépendance supplémentaire. Il cherche le titre exact,
vérifie l'artiste et refuse les éditions homonymes ambiguës. Les résultats ne sont
jamais remplacés par des liens de recherche. Odesli n'est pas utilisé : son endpoint
public renvoie désormais `401 PUBLIC_API_ACCESS_DEPRECATED`.

Les tentatives sont prévues toutes les trente minutes à partir du 6 janvier 2027,
00 h Paris, puis pendant les 6 et 7 janvier. Les crons GitHub peuvent arriver plusieurs
heures en retard : aucun horaire exact n'est garanti. Le lancement manuel depuis
`main` reste possible avec **Run workflow**. Chaque exécution fournit un résumé
et un artifact `liens-scatholique-…`, conservé trente jours, contenant le JSON des liens,
des plateformes manquantes et des erreurs. `en_attente` signifie que certains liens
ne sont pas encore trouvés ; `erreur` fait échouer la collecte et conserve les liens
déjà confirmés. Les tentatives suivantes continuent indépendamment.

Commande locale : `python -X utf8 _outils\recolter_liens.py "Scatholique" "$env:TEMP\liens-scatholique.json"`.
Tests : `python -X utf8 -m unittest discover -s _outils -p test_recolter_liens.py`.
Les liens Apple peuvent apparaître avant la sortie : leur présence dans le catalogue
ne prouve pas que l'écoute est disponible. La collecte ne modifie ni les pages du site,
ni le brouillon Buttondown, et ne programme ni n'envoie de mail. Les catalogues sont
actuellement petits ; atteindre 100 albums Deezer ou 200 résultats Apple nécessite
de compléter la pagination, avec une erreur explicite plutôt qu'un relevé tronqué.

### Interface du dialogue

- **Entrée** envoie, **Maj+Entrée** va à la ligne (champ multiligne, 2 000 caractères).
- Chaque réponse a un bouton **Copier** (texte brut, sans les numéros de renvoi).
- Un renvoi `[Sn]` du modèle devient un petit numéro en exposant, relié à sa page.
  Une page citée plusieurs fois garde un seul numéro et n'apparaît qu'une fois dans
  « Traces citées ». Le Worker retire les renvois inconnus et les titres recopiés
  entre crochets (`[Jubilé]`), sauf dans une citation.
- Le crayon d'une question la remet dans le champ : à l'envoi, l'échange reprend
  depuis elle et les réponses suivantes sont remplacées (Échap ou « Annuler » pour
  renoncer). Seules les questions encore dans l'historique de 48 messages se modifient.
- La dernière réponse de l'IA propose **Autre réponse** ; après une erreur,
  **Réessayer** renvoie la même question.
- Pendant une requête IA, le bouton d'envoi devient **Arrêter la réponse**. La
  réponse s'affiche au fil de l'eau ; arrêtée ou coupée, sa partie reçue reste
  visible avec une mention « Réponse arrêtée » ou « réponse incomplète ».
- La dernière réponse de l'IA propose aussi **Plus court**, **Développer** et
  **Plus simple** : la même question est renvoyée avec une consigne de forme.
- Au plus trois relances, qui passent à la ligne au lieu de défiler. Ordre :
  suites proposées par l'IA, puis relances du dialogue, du sujet en cours et de la
  page lue (ses sous-sections), enfin questions générales. Une question déjà posée
  n'est pas reproposée. Le corpus est chargé dès l'ouverture pour les préparer.
- « Résume cette page », « Que dit cette page ? » ou le titre d'une sous-section
  répondent localement à partir de la page lue.
- Un passage sélectionné sur la page (3 à 700 caractères) fait apparaître
  **Demander au Ver** : le Ver situe le passage, montre la suite et les entités
  qu'il convoque ; avec l'IA, l'extrait correspondant accompagne la question.
- Le micro dicte la question avec la reconnaissance vocale du navigateur, s'il
  en a une (`fr-FR`) : le texte va dans le champ, jamais envoyé seul. Le premier
  usage prévient que le navigateur peut passer par son propre service vocal.
- Boutons d'en-tête : **Nouvelle conversation** (efface l'historique de la couche),
  **Agrandir/Réduire** (mémorisé dans `localStorage`, clé `lcdm-ver-grand`). Une
  flèche ramène au bas du fil quand on a remonté.
- Les réponses de l'IA rendent `**gras**`, `*italique*` et les listes à tirets ;
  tout le reste est échappé.
- Le panneau porte `aria-busy="true"` tant qu'une réponse est en cours.

### Conversation IA facultative

`_ver-worker/worker.mjs` branche Cloudflare Workers AI, avec
`@cf/google/gemma-4-26b-a4b-it`. Le modèle reste sur leurs serveurs : pas de poids
à télécharger pour les visiteurs. Ce choix privilégie la conversation française,
la culture générale et un quota raisonnable ; ce n'est pas une garantie d'exactitude
ou d'intelligence équivalente aux plus grands assistants. Qwen3-30B-A3B a été
écarté : Cloudflare annonce son retrait le 20 novembre 2026.

L'accord est lié à l'adresse du service et à la session de l'onglet. Les messages
locaux antérieurs ne sont pas transmis. Le navigateur envoie le message courant,
au plus six paires question/réponse IA, dix indices d'extraits, l'adresse de la
page lue (`page`, refusée si elle n'est pas une page du corpus) et une forme
facultative (`court`, `long`, `simple`). La scène facultative `scene: "baptistere"`
est réservée au Ver ; toute autre scène ou une scène avec Tristana renvoie `400`.
Avec `stream: true`, le Worker répond en
NDJSON (`application/x-ndjson`) : lignes `{"d":…}` (texte), `{"t":…}` (attente),
puis `{"fin":true,"text","truncated","suites","sources"}` ou `{"error":…}`. Sans
`stream`, la réponse JSON reste celle d'avant. Le modèle termine par une ligne
`SUITES: q1 | q2 | q3`, retirée du texte et renvoyée dans `suites`. Le Worker vérifie
la révision du corpus et prend les textes dans sa propre copie ou dans le corpus
publié par le site, jamais dans un
texte documentaire fourni par le visiteur. Limites : 10 000 caractères d'historique,
15 000 de contexte documentaire (2 200 par extrait), 700 tokens de sortie (900 pour
« Développer »). Les seules citations
cliquables sont des liens du corpus. Les erreurs et réponses tronquées sont visibles,
sans bascule automatique vers des répliques locales présentées comme de l'IA.

La personnalité distingue le personnage, la légende, l'interprétation et les faits
sourcés. Le Ver n'est pas une parodie : farceur attachant au service de Kobal, il
pense par lui-même, propose des pistes et suit l'actualité de la Créature. Il
discute et analyse, mais ne sert pas à commander des œuvres, du code
ou de nouveaux épisodes du lore. Pas de recherche web ni de transcription audio.
Chaque extrait envoyé porte sa nature (texte du site, transcription de pièce, repère
culturel). Hors citation, le Worker remplace aussi « paroisse », « paroissien » et
« paroissial » par le vocabulaire du Vampirium (minuscules seulement, la « paroisse
Saint-… » historique et les noms propres restent intacts).
La mémoire n'est ni permanente ni exhaustive. Les consignes réduisent les inventions,
sans les rendre impossibles.

Le forfait **Workers Free** fournit actuellement 10 000 neurons par jour, partagés
avec les autres usages Workers AI du compte. Il refuse les requêtes au dépassement :
ne pas activer Workers Paid ou la facturation AI Gateway. Le volume réel dépend du
contexte et des réponses. Les limites applicatives (6 demandes/minute par IP,
30 globales/minute) sont approximatives et propres à chaque centre Cloudflare :
ce n'est pas un quota mondial strict ni une protection anti-bot absolue. CORS n'est
pas une authentification. Un abus peut épuiser l'allocation gratuite. Aucun stockage
de conversation, journal de contenu ou AI Gateway n'est configuré.

Déploiement, depuis `_ver-worker` :

```powershell
$env:WRANGLER_SEND_METRICS='false'
npm ci
npx wrangler login
npm test
npm run check
npm run deploy
```

Se connecter au compte du propriétaire, vérifier qu'il reste sur **Free**, puis
mettre l'URL HTTPS `https://le-ver.<sous-domaine>.workers.dev/chat` obtenue dans
`ver-ia.json`. Service actuel : `https://le-ver.vampirium.workers.dev/chat`. Un
premier déploiement exige un sous-domaine workers.dev choisi dans le tableau de bord ;
juste après, un 404 (10007) de propagation se règle en redéployant. Les URL
d'aperçu sont désactivées (`preview_urls: false`). Une URL vide conserve seulement
le dialogue local ; aucune IA n'est alors active. Aucune clé ni aucun identifiant
secret ne va dans le dépôt.
Le site reste sur GitHub Pages ; aucun changement DNS n'est nécessaire.

Notes de coulisses : `_ver-worker/coulisses.json` contient des notes privées de
l'auteur (un noyau toujours joint, puis au plus deux sections choisies par mots-clés
dans les derniers messages). Ce fichier est ignoré par Git, car le dépôt est public :
en garder une copie hors du dépôt. `npm test`, `npm run dev` et `npm run check`
créent un fichier vide s'il manque ; `npm run deploy` refuse de partir si les notes
sont absentes, vides ou mal formées.

Après chaque changement éditorial : régénérer les corpus, incrémenter leur version
dans `coins.js`, puis publier le site. Quand un visiteur envoie une révision que le
Worker n'embarque pas, il relit `https://lacreaturedumarais.fr/oracle-putride.json`
(au plus une lecture par minute et par instance). Les demandes simultanées
partagent cette lecture, limitée à quatre secondes. Si le fichier est accessible
et valide, le Ver utilise cette révision sans redéploiement. Une lecture impossible
renvoie une erreur de service explicite (503), sans utiliser les mauvais extraits ;
un nouvel essai est possible après une minute. Redéployer reste utile pour aligner
la copie embarquée, et obligatoire après un changement de `worker.mjs` ou des notes
de coulisses.
Une révision ni embarquée ni publiée renvoie 409 plutôt que de citer un autre passage.
Après toute modification de `coins.js`, incrémenter ses références sur toutes les
pages. Pour revenir au dialogue local uniquement, vider `url` dans `ver-ia.json`.
Le Ver reconnaît un personnage par le titre de sa fiche et par le champ « Surnom »
(variantes séparées par `·` ou `/`). Un surnom ne s'y reconnaît qu'à l'identique ;
seuls les surnoms d'un seul mot valent le titre de la fiche dans la recherche.
Le vampire de Rouen centre s'appelle Épouvantus Diallo (surnoms : père Kitz-Latouch,
père qui se la touche) ; « Kitz » seul est un raccourci privé, interdit dans les
textes que les IA lisent ou écrivent (consigne du Ver dans `worker.mjs`). Sa fiche
vit à `/mode-putride/bestiaire/epouvantus-diallo/` ; l'ancienne adresse
`pere-kitz-latouch/` redirige vers elle.

`npm test` et `npm run check` dans `_ver-worker` ne prouvent pas une vraie inférence :
tester aussi le service déployé et le consentement dans le navigateur. Le endpoint
`GET /health` expose modèle/révision sans appeler le modèle. La prévisualisation locale
doit ajouter explicitement son origine à `ORIGINES` ; ne pas la garder en production.
Le délai Worker de 25 secondes limite l'attente, pas nécessairement le calcul
d'une inférence déjà lancée. Aucun nouvel essai automatique ne consomme le quota.

Documentation vérifiée :
[quota gratuit](https://developers.cloudflare.com/workers-ai/platform/pricing/),
[modèle](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/),
[données](https://developers.cloudflare.com/workers-ai/platform/data-usage/).

Le bouton du dialogue est le nid du Ver : clic pour parler, glissement pour le
faire suivre le pointeur. Premier départ après 3 secondes sans interaction,
puis 13 secondes de promenade et 13 secondes de repos. Dialogue, survol, liseuse
et onglet masqué suspendent les départs. Le mode calme conserve le dialogue sans
promenade. Incrémenter les versions des scripts dans tous leurs chargeurs.

Tests ciblés : `python -m unittest discover -s _outils -p test_oracle.py`, puis
`python _outils/test_ver.py http://127.0.0.1:8851` avec Playwright Python et Edge.
Le second test mesure le cycle en temps réel et vérifie le dialogue et les gestes,
ainsi que la copie, la modification, la relance, les formes, le flux NDJSON et
l'arrêt avec une IA simulée (`--ia` pour ne lancer que cette partie), ainsi qu'un
flux lent servi en local pour prouver qu'on peut remonter lire pendant que la réponse
s'écrit. `--fenetre` ne vérifie que les relances, le résumé, l'agrandissement, le
passage surligné et ce défilement.
Les captures vont dans `VER_CAPTURES` (sinon le dossier temporaire).

## Citations des compagnons

Les cachots et le mode putride partagent les tweets de `cachot-paroles.js`.
Conserver le texte original. Pour une archive fournie sans date ni permalien,
utiliser `d:"Archives"` et ne pas inventer d’adresse : la bulle renvoie au compte.

Le workflow **Veille des citations X** ouvre le profil public chaque dimanche à
08 h 17 UTC, ou sur lancement manuel, dans un navigateur neuf, sans clé ni session.
Il capture les publications du compte visibles des huit derniers jours. L’artefact
GitHub Actions conserve pendant 30 jours les PNG et un relevé JSON (texte, date,
permalien). Les captures ne sont pas publiées automatiquement sur le site.
Sans connexion, X peut limiter la liste : le relevé n’est pas exhaustif. Un refus
ou un fil illisible fait échouer le contrôle, au lieu d’annoncer zéro publication.

Dans le Territoire, « Sur la carte » situe le Délycium sans déclencher la fête.
Seul le zoom maximal sur l’épingle souffle les cierges ; ils se rallument un à un.

## Collants et fil de l'araignée

Tirer les collants conserve leur attache ; déplacer le corps d'Éphébito déplace
aussi ses anneaux. La toile déplace l'attache de l'araignée horizontalement ; la
traction verticale sur la toile étire son fil. Le fil et le corps de l'araignée
se tirent dans les deux directions. Au lâcher, la longueur de repos ne change pas :
l'étirement et la vitesse du geste produisent un rebond amorti, même après un maintien.
Les flèches du clavier permettent toujours de régler la position et la longueur.

`python _outils/test_elastiques.py http://127.0.0.1:8851` vérifie les vrais scripts
dans Edge avec une horloge contrôlée : directions opposées, amplitudes, retour au
repos et stabilité à 30/120 Hz, sur des largeurs de 390 et 1366 px.

## Référencement

Le sitemap réunit seulement les URL canoniques publiques, leurs images et les
cinq clips. Garder les dates `lastmod` fidèles aux modifications réelles ; les
couches cachées conservent leur `noindex` et restent hors du sitemap.

La CI contrôle le rendu Jekyll avec `python _outils/controle_seo.py _site`.
Avant le build, `python -m unittest discover -s _outils -p "test_*seo.py"`
rejette aussi toute URL répétée dans le `sitemap.xml` source.
Pour un serveur local qui rend déjà les gabarits :
`python _outils/controle_seo.py --base-url http://127.0.0.1:8851`.
Le contrôle vérifie les URL, les canoniques, les directives robots, les images,
le JSON-LD et les champs vidéo. Il ne simule pas la décision d'indexation des moteurs.
Sur le site construit, il vérifie également le `noindex` de chaque page putride,
des cachots ou du dédale `egouts/`, anciennes adresses comprises. Laisser ces pages explorables pour
que les moteurs lisent la balise. Les registres JSON du Ver, sans balise HTML,
sont exclus de l’exploration par `robots.txt`. Ces règles ne limitent pas l’accès par URL.

Après synchronisation et publication, soumettre ou relire
`https://lacreaturedumarais.fr/sitemap.xml` dans Google Search Console et Bing
Webmaster Tools. Les exclusions volontaires (`noindex`, doublons avec canonical)
ne sont pas des pages à forcer dans l'index.

## Sorties programmées

La galerie de « Scatholique » arrive avec l’étape du clip, le 6 janvier 2027 à
18 h 30 (branche `clip-scatholique`), dans l’article du clip
(`nouvelles/scatholique-le-clip-est-sorti/`) : ni l’annonce, ni l’article du single,
ni la page du clip ne la reprennent. Son en-tête indique `gallery: scatholique` et
`clip_title: Scatholique`, et `{% include clip-gallery.html %}` suit « Photos de
tournage ». Pour ajouter des photos, poursuivre sur cette branche la numérotation
dans `_data/clip_galleries.yml`, sans `caption`, et déposer les trois formats
(`.png`, `.webp`, `.th.webp`) dans `images/`.

L’identifiant YouTube du clip est le `youtube_id` de `video/clip-scatholique/`
(branche `clip-scatholique`). Une fois la vidéo publique, vérifier son
`maxresdefault.jpg` sur `img.youtube.com` : les boutons de lecture l’affichent en
aperçu.

La miniature du clip, `images/miniature-scatholique.jpg` (1365 × 768, bandes
noires d’origine conservées, sans recadrage), arrive aussi avec l’étape du clip.
Comme pour Chimaera, la page vidéo la déclare en `primary_image` (avec
`primary_image_alt`) pour Open Graph et le JSON-LD, et `sitemap.xml` la reprend en
`video:thumbnail_loc` et `image:loc`. Les paroles Genius (identifiant 14888486) sont
inscrites dès le single dans `G` (`index.html`) et `LCM_G` (`putride-genius.js`) ;
le clip n’entre dans `CLIPS` (`putride.js`) qu’à 18 h 30. Un `data-g="Scatholique"`
ou un `data-t="Scatholique"` suffit à les afficher. `_outils/paroles.py` garde le
titre sous embargo jusqu’au 6 janvier 2027 à minuit (Paris).

Un nouveau single reprend la présentation habituelle des titres : même gabarit
discographique, lecteur Genius, bouton clip, page vidéo et liens entre ces pages.
Son statut de nouveauté se signale dans les actualités et la promotion, pas par une
présentation particulière dans la discographie. Les liens et lecteurs restent sur
la branche datée jusqu'à leur publication.

Une sortie datée se prépare sur une branche dédiée : pages, galeries, sitemap (avec
`lastmod` à la date de sortie, heure de Paris) et `llms.txt`. Le workflow
`.github/workflows/sortie-programmee.yml` fusionne la branche dans `main` à l'heure
prévue, après avoir testé, construit et contrôlé le site. « Scatholique » sort en
deux étapes, une entrée de la matrice chacune (`branche`, `cible`, `limite`, `page`,
`absent`) :

- **single**, branche `sortie-scatholique`, le **6 janvier 2027 à minuit (Paris,
  5 janvier 23 h UTC)** : fiche, paroles, piste 4 d'*In Odium Fidei*, dernier
  méfait, article de sortie. L'identifiant YouTube du clip (`absent`) ne doit
  apparaître nulle part dans le rendu de cette étape ;
- **clip**, branche `clip-scatholique`, construite sur la précédente, le **6 janvier
  à 18 h 30 (Paris, 17 h 30 UTC)** : page et article du clip, photos de tournage,
  vidéo dans la fiche, l'accueil, la discographie et la presse.

Après chaque modification de `sortie-scatholique`, la fusionner dans
`clip-scatholique` ; après chaque commit sur `main`, fusionner `main` dans les deux.
Les branches doivent être poussées sur GitHub : leur contenu y est donc visible avant
la date, car le dépôt est public. Pour une sortie suivante, adapter la matrice, les
crons, les branches suivies par `push`, le nom et les photos de l'artefact.

Les crons GitHub de ce dépôt partent avec 6 à 16 h de retard (mesures de novembre
et décembre 2026). Celui de « Monsieur Clergé », prévu le 30 novembre à 17 h UTC,
est parti le lendemain à 7 h 30 : la sortie avait dû être lancée à la main. Le
workflow sème donc un déclenchement toutes les 30 minutes pendant les 23 heures
qui précèdent chaque étape (du 5 janvier 0 h 07 au 6 janvier 17 h 07 UTC). Chaque
déclenchement traite les deux étapes l'une après l'autre, chacune avec sa propre
fenêtre :

- un déclenchement arrivé plus de 5 h avant l'heure s'arrête aussitôt, car un job
  GitHub dure au plus 6 h ;
- le premier arrivé moins de 5 h avant attend, prépare la fusion 5 minutes avant
  l'heure, la pousse dans `main` à l'heure exacte, puis demande le build Pages ;
- les suivants attendent leur tour, et GitHub annule ceux qui s'accumulent : des
  runs « Cancelled » sont donc normaux. Ceux qui s'exécutent après la publication
  trouvent la page de l'étape en ligne et s'arrêtent ;
- si aucun déclenchement n'arrive à temps, le premier arrivé après l'heure publie
  aussitôt. Deux jours après la sortie, les crons (annuels) sont ignorés.

Chaque push sur `main` ou sur une des deux branches lance une vérification des deux
étapes : fusion, tests, build Jekyll et contrôle SEO avec `--as-of` à la date de
sortie (heure de Paris), sans rien publier. Un échec signale le plus souvent un
conflit : fusionner `main` dans la branche, résoudre, puis pousser avant la date. Le
crochet local de commit fait le même contrôle SEO : sur une branche de sortie, donner
la date de sortie (heure de Paris) dans `LCDM_AS_OF`, par exemple
`$env:LCDM_AS_OF='2027-01-06'` avant `git commit`. Le
rendu HTML, les photos et les SHA contrôlés sont conservés dans les artefacts
`verification-single-scatholique` et `verification-clip-scatholique` (7 jours après
un push, 30 jours après un lancement manuel). Une fois une branche fusionnée ou
supprimée, sa vérification s'arrête d'elle-même.

Depuis Actions, « Sortie programmée — Scatholique », avec l'étape choisie et
**verification = true**
(valeur par défaut) répète la vérification et reconstruit aussi `main` en ligne
pour tester l'accès à Pages. Avec **verification = false**, le workflow publie,
mais seulement après l'heure prévue : cela sert à relancer une publication ou un
build Pages en échec, même si la branche est déjà fusionnée.

La publication demande un vrai build de **main** par l'API Pages avec `GITHUB_TOKEN`
et le droit `pages: write` (un push fait avec `GITHUB_TOKEN` ne déclenche pas Pages),
puis suit le **nouveau** workflow `pages build and deployment` jusqu'à son succès,
pour le SHA attendu (`actions: read`). Le statut de `/pages/builds/latest` n'est pas
utilisé : il peut rester sur un ancien build annulé du même SHA. Aucun secret
`PAGES_TOKEN` n'est nécessaire. Une branche introuvable, un conflit, un refus API ou
un build échoué fait échouer le workflow au lieu de signaler un faux succès. Pour
« Monsieur Clergé », fusion, tests et build ont pris 34 secondes, puis Pages
95 secondes.

Les branches ne touchent pas aux registres `oracle-*.json` (une seule ligne, donc
en conflit à chaque régénération) : le workflow les régénère après chaque fusion,
et un conflit limité à ces fichiers se règle de la même façon. Chaque branche
incrémente en revanche la version des registres dans `coins.js` ; le Worker relit
la révision publiée.
