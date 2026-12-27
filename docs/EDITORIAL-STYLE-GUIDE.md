# Guide de style éditorial

Règles de forme communes aux textes du site. Le ton par type de texte est décrit dans [EDITORIAL-VOICE-MATRIX.md](EDITORIAL-VOICE-MATRIX.md), les voix des personnages dans [CHARACTER-VOICE-GUIDE.md](CHARACTER-VOICE-GUIDE.md).

## Hiérarchie des règles

1. Les faits, les voix et les choix de l'auteur priment sur ce guide.
2. Une archive ou une réplique de personnage garde ses fautes, ses archaïsmes et ses graphies.
3. Ce guide s'applique pleinement aux textes informatifs, techniques et d'interface ; avec souplesse aux autres.

## Typographie française

- Espace insécable avant `:`, `;`, `!`, `?` et `»`, après `«`. En HTML : `&nbsp;` ou l'espace fine `&#8239;` devant `;`, `!`, `?`.
- Guillemets français « … » ; guillemets anglais “…” à l'intérieur d'une citation.
- Apostrophe typographique ’ dans le texte visible.
- Majuscules accentuées : É, È, À, Ç.
- Ligatures œ et Œ (cœur, œuvre, sœur).
- Heures : forme à arbitrer par l'auteur, l'audit relève « 18h30 » et « 18 h 30 ». Une fois choisie, l'appliquer partout.
- « Moyen Âge » (norme de l'Imprimerie nationale) ; l'audit relève aussi « Moyen-âge ».
- Titres d'œuvres en italique, sans guillemets. Capitale au premier mot et aux noms propres seulement, sauf graphie voulue par l'artiste (PUANTEUR, Omerta434).
- Nombres : en lettres dans un texte littéraire, en chiffres dans un texte informatif.

## Adresse au lecteur

- L'audit relève un tutoiement dans l'interface (`coins.js`) et un vouvoiement chez Tristana. Règle actuelle : chaque personnage garde son adresse ; l'interface neutre n'est pas encore tranchée. Décision à prendre par l'artiste, puis à noter ici.

## Identité de l'artiste

Six formulations coexistent pour lier La Créature du Marais, Cul-Pointu et Tancrède Charon (« nom de scène », « projet artistique », « personnage », « alias »…). Ne pas en créer une septième. La formulation de référence doit être choisie par l'artiste ; en attendant, reprendre celle du JSON-LD (`@id …/#musicgroup`, `name` « Cul-Pointu », `alternateName` « La Créature du Marais »).

## Noms et graphies

- Respecter la graphie des titres et pseudonymes telle que publiée, même irrégulière (titres de YouTubeurs, tweets « tels que publiés »).
- Label : « PUANTEUR PUTRIDE Productions ».
- Lieux rouennais avec leur nom complet à la première mention (« aître Saint-Maclou », « abbatiale Saint-Ouen »).

## Mots à proscrire sur les pages publiques

- « nazi » : remplacer par « de la Seconde Guerre mondiale » ou « historique ».
- Aucune donnée sensible sur une personne réelle (religion, origine, santé) sans accord explicite.

## Liens et sources

- Un lien porte un texte qui dit où il mène ; jamais « cliquez ici ».
- Une citation de presse renvoie à la page qui la contient réellement (constat R3).
- Ne pas modifier une ancre, un `href` ou un attribut utilisé par un script.

## Ce que l'on ne corrige pas sans l'auteur

Contradictions entre narrateurs, dates fictives, généalogies, allégeances, détails de lore. Les signaler dans [audits/LORE-CONTRADICTIONS.md](audits/LORE-CONTRADICTIONS.md).
