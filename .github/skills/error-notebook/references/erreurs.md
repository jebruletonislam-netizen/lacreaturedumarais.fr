# Carnet des erreurs du projet

Une fiche par cause et contexte, selon le [format du carnet](../SKILL.md). Placer les nouvelles fiches en tête.

## ERR-004 — Infolettre Scatholique : inversion Gmail iPhone et libellés non jaunes

- Date de dernière observation : 2026-12-30
- Statut : ouvert.
- Contexte et reproduction : mail en gabarit Buttondown `classic`, ouvert dans Gmail iPhone en sombre ; captures du propriétaire.
- Attendu / observé : cadre noir, texte clair sur bleu nuit et actions jaunes ; cadre blanc, texte sombre sur rose et actions orangées. Android affiche une police différente dans les boutons.
- Cause et preuve : les premières corrections de sélecteur réussissaient seulement dans la simulation. De nouvelles captures montrent encore le cadre blanc sur iPhone sombre et des fonds de petites images blanchis sur Android. Retirer les blocs CSS puis simuler l'inversion reproduit le cadre blanc `(255,255,255)` et le texte sombre `(17,17,17)` de l'ancien modèle : la protection dépendait entièrement du CSS d'en-tête. Le second paragraphe héritait sa couleur. La cause exacte de la perte de CSS et de la recoloration des petites images sur les appareils reste non établie sans le HTML reçu.
- Correction initiale non concluante : ciblage `u + div` et libellés seuls en PNG ; les neuf premiers contrôles ne couvraient pas le cadre sans CSS d'en-tête.
- Nouvelle correction : `_outils/infolettre/scatholique.html` conserve fonds et masques en styles inline, donne explicitement du blanc aux deux paragraphes et utilise des graphiques d'action complets à 4x. L'icône Instagram est intégrée ; aucune marge CSS ne peut être inversée indépendamment du graphique.
- Vérification : contrôles ciblés dans Edge avec la vraie vignette lue depuis la branche du clip : fond et contraste après perte du CSS d'en-tête, deux paragraphes sous une citation grise, liens jaunes et soulignements, absence de bandes CSS autour des boutons, sans polices distantes, à 320, 390, 700 et 1 440 px selon le contrôle.
- Retour réel : le propriétaire valide le dernier rendu Android et iPhone, sauf les liens texte blancs sur Android.
- Dernière correction : ajouter `background-color:#ffcc00` aux masques jaunes, en conservant leur dégradé et tous les autres styles. Sans dégradé jaune, l'ancien masque produit 0 pixel jaune et 696 pixels blancs dans un lien témoin ; avec ce fond de secours, il produit 696 pixels jaunes et 0 pixel blanc. Le test des liens couvre désormais ce scénario ; le test sombre existant réussit aussi.
- Prochaine vérification : jaune des liens dans le nouvel essai Android. Le déclencheur précis de la perte du dégradé sur l'appareil reste non établi ; le rendu iPhone validé doit rester inchangé.

## ERR-003 — Égouts : attente intermittente au démarrage sur Edge

- Date de dernière observation : 2026-12-27
- Statut : ouvert.
- Contexte et reproduction : `test_reseau_et_retour_sans_perdre_le_chemin` sur le rendu Jekyll, avec `EGOUTS_BASE_URL=local`.
- Attendu / observé : délai dépassé à la première attente d’état (`_outils/test_egouts.py:121`) à 390 × 844 avant la mise à jour 3D, puis à 1 440 × 900 et 844 × 390 avec celle-ci.
- Cause et preuve : à 844 × 390, Edge signale `net::ERR_CONNECTION_REFUSED` pour deux scripts du serveur local ; le moteur reste en `pending`. La cause précise des refus reste non établie.
- Contournement : passer en mémoire `ThreadingHTTPServer.request_queue_size` de 5 à 128 avant le démarrage du serveur temporaire, sans modifier le site, les délais ni les assertions.
- Vérification : huit tests sur huit réussis sans refus local sur le rendu Jekyll. WebGL actif en production à 1 440 × 900 et 390 × 844.
- Prochaine vérification : comparer plusieurs exécutions avec les deux tailles de file avant de modifier le serveur de test. Le 2026-12-27, sur les sources, une exécution a échoué (2 erreurs, 95 s au lieu d’environ 33 s, détail non capturé) ; les trois exécutions suivantes ont réussi sans changement.

## ERR-002 — Navigation : différence visuelle à sources identiques

- Date de dernière observation : 2026-12-26
- Statut : résolu.
- Contexte et reproduction : comparer la navigation sur ordinateur dans Edge pendant d’autres rendus.
- Attendu / observé : sources identiques, dimensions identiques, mais les PNG diffèrent.
- Cause et preuve : le fond présente un écart maximal de 6 niveaux par canal sous charge, nul sur trois captures isolées. Cause interne au navigateur non établie.
- Correction : `_outils/test_navigation.py` compare les dimensions et les canaux RVB, avec une tolérance de 6.
- Vérification : 4/4 tests réussis ; un changement volontaire d’opacité en mémoire a déclenché un seul échec et produit les deux captures.
- Prévention : examiner les images avant de modifier la tolérance.

## ERR-001 — Égouts : délai du test de consentement du Ver sur l’aperçu local

- Date de dernière observation : 2026-12-26
- Statut : résolu.
- Contexte et reproduction : lancer `test_egouts.py` avec `EGOUTS_BASE_URL=http://127.0.0.1:8861`.
- Attendu / observé : la réponse simulée doit apparaître après consentement ; attente expirée après 30 secondes (`_outils/test_egouts.py:272`).
- Cause et preuve : la console Edge confirme que `connect-src 'self'` bloque la requête vers le service simulé. L’échec se reproduit sur ce seul test.
- Correction : `_outils/test_egouts.py` intercepte la page et le service sur une origine HTTPS fictive commune. Les réponses de l’aperçu conservent leurs en-têtes.
- Vérification : 8/8 sur le port 8861, sur le serveur temporaire et sur le rendu Jekyll. Aucun appel au service réel.
- Prévention : ne pas modifier la politique de sécurité pour ce test. Tester le service réel et CORS séparément.
