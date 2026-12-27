---
name: seo-entity-consistency
description: "Utiliser pour vérifier la cohérence des entités entre pages et métadonnées : artiste, alias, personne, label, albums, titres, vidéos, lieux, identifiants `@id` et liens `sameAs`."
---

# Cohérence des entités

## Repères vérifiés

- Groupe : `@id` `https://lacreaturedumarais.fr/#musicgroup`, nom « Cul-Pointu », `alternateName` « La Créature du Marais ».
- Éditeur : « PUANTEUR PUTRIDE Productions ».
- Artiste : Tancrède Charon (`presse/index.html`).

## Procédure

1. Extraire le JSON-LD de chaque page publique du rendu `_site`.
2. Vérifier qu'une entité garde le même `@id`, le même nom et les mêmes `sameAs` partout.
3. Comparer avec le texte visible, `llms.txt` et le dossier de presse.
4. Signaler doublons, variantes de graphie et identifiants orphelins.

## Qualité et limites

- Aucune entité des couches cachées dans le JSON-LD public.
- Ne pas inventer d'identifiant externe (Wikidata, ISNI, MusicBrainz) non vérifié.
