# Intégrité sémantique

Une correction de forme ne doit rien changer au sens. Ce document fixe ce qu'il faut comparer avant et après toute retouche de texte. Compétence d'application : `semantic-integrity`.

## Ce qui doit rester identique

| Élément | Exemples | Contrôle |
|---|---|---|
| Faits | Titres, nombres de titres, crédits, plateformes | Même valeur avant et après |
| Dates | Sorties (Confiteor le 11/09/2024, Scatholique le 06/01/2027), dates fictives du Cachot | Même date, même format ou format équivalent |
| Relations | Le Ver et son maître Kobal ; le Ver ami de la Gargouille de Rouen | Mêmes liens, même sens de la relation |
| Références historiques et religieuses | Saints de Rouen, latin liturgique, danse macabre de l'aître Saint-Maclou | Même référence, même graphie |
| Sous-entendus | Allusion, double sens, ironie | Encore lisibles après correction |
| Répétitions voulues | Litanies, refrains, anaphores | Présentes |
| Contradictions voulues | Narrateur peu fiable, personnage qui se dédit | Présentes ; signalées, pas résolues |
| Voix | Registre, adresse, tics d'un personnage | Reconnaissables |
| Liens et balises | `href`, ancres, attributs lus par un script | Identiques |

## Contrôle en cinq questions

Pour chaque correction proposée :

1. Une information a-t-elle disparu, été ajoutée ou déplacée ?
2. Une idée précise a-t-elle été remplacée par une formule plus générale ?
3. Le degré de certitude a-t-il changé (« peut-être » devenu « certainement », ou l'inverse) ?
4. La cible, la nuance ou l'ironie sont-elles encore là ?
5. Un personnage parle-t-il encore comme lui-même ?

Une seule réponse défavorable : la correction est rejetée ou reformulée.

## Cas limites

- **Faute volontaire** : une faute dans une réplique ou une archive est une donnée. La conserver.
- **Contradiction entre pages** : ne pas trancher. La consigner dans [audits/LORE-CONTRADICTIONS.md](audits/LORE-CONTRADICTIONS.md) avec ses sources, puis demander à l'auteur.
- **Fait extérieur au dépôt** (date historique, presse, plateforme) : ne pas le corriger sans source extérieure vérifiable ; signaler.
- **Texte faible** : ne pas le combler. Marquer `[À compléter par l'auteur]`.
- **Traduction** (`/en/`) : même sens que la version française ; ne pas améliorer l'une sans l'autre.

## Preuve à fournir

Toute proposition de retouche montre : le passage avant, le passage après, le type de texte, la raison en une ligne et la réponse aux cinq questions. Sans cette preuve, la retouche n'est pas recevable.
