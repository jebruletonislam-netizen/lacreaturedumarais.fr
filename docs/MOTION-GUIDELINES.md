# Mouvement

État vérifié le 27/12/2026 dans le code et par mesure navigateur ([audit visuel](audits/AUDIT-VISUEL-2026-12-27.md), V3 et V12).

## Mécanisme existant

1. Un script en ligne, en tête des pages du Mode Putride, du Cachot et des Égouts, calcule `window.CALME` : la valeur de `localStorage["lcdm-calme"]` si elle existe (`"1"` = calme), sinon `prefers-reduced-motion: reduce`. Il ajoute alors la classe `calme` sur `<html>`.
2. Le bouton « Couper les effets » / « Rétablir les effets » de `coins.js` écrit `lcdm-calme` puis recharge la page à la même hauteur (`sessionStorage["lcdm-fx"]`).
3. Les scripts animés lisent `window.CALME` et retombent sur `prefers-reduced-motion` s'il est absent : `putride.js`, `slime.js`, `ver.js`, `kitz.js`, `fourolle.js`, `fete.js`, `plusbas.js`, `cachot.js`, `cachot-vie.js`, `cachot-plan.js` (met en pause les SVG animés), `coins.js`, scripts en ligne de `/mode-putride/territoire/`.
4. Certains scripts n'écoutent que la requête média : `lightbox.js`, `lecteur.js`, `apercu.js`.
5. Requêtes `prefers-reduced-motion` en CSS : `putride.css` 8, `cachot.css` 6, `cachot-base.css` 4, `cachot-chateau.css` 3, `egout.css` 1. Aucune dans `style.css`, `seo-pages.css`, `dedale.css`, `livre.css`.

Mesure du 27/12/2026 : en mouvement réduit émulé, aucune animation infinie ne reste active sur les 100 pages auditées.

## Inventaire mesuré

- **Public** : aucune animation infinie mesurée. Transitions de survol et lecteur audio.
- **Mode Putride** : `ver-tic` sur chaque page ; 15 animations sur `territoire`, 7 sur `archives`. Objets flottants (bocal en canvas, bouton étoile) ; le bocal recouvre un mot de l'introduction de `/mode-putride/discographie/` sur mobile (vu).
- **Égouts** : scène WebGL (`dedale-3d.js`) ; aucune animation CSS infinie mesurée.
- **Cachot** : 57 à 127 animations infinies par page (`cr-vacille`, `ce-fum`, `pas-*`, `pl-pouls`…), 127 sur `/cachot/kavod-tinkiwizkhi/respects/`. Coût processeur et batterie non mesuré.

## Règles

1. Un mouvement doit signifier quelque chose : une lumière qui vacille (cierge, torche, néon), une matière vivante (slime, fumée), un retour d'action, une révélation du récit. Pas d'apparition au défilement systématique, pas de flottement perpétuel décoratif, pas de parallaxe gratuite.
2. Tout nouveau mouvement respecte `window.CALME` d'abord, puis `prefers-reduced-motion`. Reprendre l'expression déjà utilisée :

   ```js
   var calm=(window.CALME!=null?window.CALME:window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
   ```

3. En mode calme, l'état final reste visible et utilisable : rien ne doit dépendre d'une animation pour apparaître.
4. Aucun objet animé ne recouvre du texte ou une commande à l'arrivée sur la page.
5. Pas de clignotement de plus de trois éclairs par seconde (WCAG 2.3.1).
6. Le son ne démarre jamais sans geste de l'utilisateur et se coupe toujours (bouton « Couper le son » des Égouts).
7. Par couche : public sobre ; Mode Putride vivant mais lisible ; Égouts lents et spatiaux ; Cachot flamboyant, sous réserve de mesurer son coût sur mobile.

## Vérifier

```powershell
python -X utf8 _outils\audit_visuel.py --pages <chemin> --sortie <dossier>
```

L'outil compte les animations infinies et vérifie l'état en mouvement réduit. Regarder ensuite les captures : le compte ne dit pas si un mouvement gêne la lecture.
