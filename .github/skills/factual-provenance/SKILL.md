---
name: factual-provenance
description: "Utiliser pour tracer l'origine de chaque fait d'un texte ou d'un rapport : page source, fichier, métadonnée, source externe, confirmation du propriétaire ou inconnu. Sert avant toute affirmation publique, biographique, musicale ou historique."
---

# Provenance des faits

## Niveaux de preuve

1. **Source du site** : chemin et ligne d'un fichier du dépôt.
2. **Métadonnée** : JSON-LD, `sitemap.xml`, `_data/`, `llms.txt`.
3. **Source externe** : URL fiable déjà citée par le site ou trouvée et notée.
4. **Propriétaire** : confirmation explicite, datée.
5. **Inconnu** : à signaler, jamais à combler.

## Procédure

1. Isoler chaque affirmation vérifiable : date, nom, titre, chiffre, relation, lieu, citation.
2. Lui associer un niveau et une référence précise.
3. Signaler les écarts entre sources (par exemple texte de page contre JSON-LD).
4. Ne publier ou ne proposer que les faits de niveau 1 à 4.

## Qualité et limites

- Ne pas déduire une date de l'ordre des fichiers ni d'une date de commit.
- Une source fictive (archive, personnage) prouve le récit, pas la réalité.
