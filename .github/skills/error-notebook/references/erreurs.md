# Carnet des erreurs du projet

Une fiche par cause et contexte, selon le [format du carnet](../SKILL.md). Placer les nouvelles fiches en tête.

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
