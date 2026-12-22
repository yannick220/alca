# alca — le service

Des extras en hôtellerie-restauration. Chaque mission est servie sous cloche.

## Gestes
- Gauche ou droite : changer de mission
- Bas : ça m'intéresse
- Haut : écarter
- Toucher : ouvrir la fiche
- Logo : deux touches changent de rôle, trois ouvrent l'administration

## Organisation
- En haut à droite : critères, profil et réglages
- En haut : ce qu'on écarte
- Au centre : une mission ou un logement à la fois
- En bas : ce qu'on garde, puis qu'on valide

## Fichiers
- `index.html` : la page
- `core.css`, `core.js` : le moteur commun à alca et P. (ressorts, panneaux, thèmes, sons)
- `app.css`, `app.js` : les écrans de l'application
- `art.js` : les illustrations
- `alca3d.js` : la 3D, compilée depuis `src3d/`
- `fonts/` : Montserrat Alternates

## Tester
Réglages > Simulations rejoue chaque animation. Les données sont des exemples, gardées sur l'appareil.

## Recompiler la 3D
```
cd src3d && npm i three esbuild && npx esbuild alca.js --bundle --minify --format=iife --outfile=../alca3d.js
```
Sans WebGL, les dessins à plat s'affichent à la place.
