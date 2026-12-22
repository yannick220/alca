# alca — le service

Des extras en hôtellerie-restauration. Chaque mission est servie sous cloche.

## Gestes
- Gauche ou droite : changer de mission
- Bas : ça m'intéresse
- Haut : écarter
- Toucher : ouvrir la fiche
- Logo : trois touches ouvrent l'administration (comptes de démo)

## Organisation
- En haut à gauche : profil, camarades et réglages
- En haut à droite : filtres
- En haut : ce qu'on écarte
- Au centre : une mission ou un logement à la fois
- En bas : ce qu'on garde, puis qu'on valide

## Fichiers
- `index.html` : la page
- `core.css`, `core.js` : le moteur commun à alca et P. (ressorts, panneaux, thèmes, sons)
- `app.css`, `app.js` : les écrans de l'application
- `donnees.js` : les exemples
- `compte.js` : connexion, profil, photo
- `equipe.js` : camarades et tablée (candidature groupée)
- `tuto.js` : le tuto d'ouverture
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

## Comptes
Prototype sans serveur : comptes, camarades et candidatures restent sur l'appareil. Le mot de passe n'est conservé que sous forme d'empreinte salée (PBKDF2).
