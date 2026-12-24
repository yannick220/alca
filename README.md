# alca : le service

Des extras en hôtellerie-restauration pour les élèves du lycée. Chaque mission est servie sous cloche.

## Gestes
- Gauche ou droite : changer de mission
- Bas : ça m'intéresse
- Haut : écarter
- Toucher : ouvrir la fiche
- Appui long sur une ligne, puis glisser vers le milieu : remettre la mission dans le paquet

## Vie d'une mission
À l'heure de fin, elle disparaît partout et rejoint le CV des élèves validés. Pendant 7 jours, le professionnel peut signaler une absence : la mission quitte alors le CV.

## Fichiers
Communs à alca et itok (à modifier dans les deux dépôts à la fois) :
- `core.css`, `core.js` : ressorts, panneaux, thèmes, sons, icônes
- `commun.js` : comptes, photo, amis, QR codes, notifications, réglages
- `nuage.js` : comptes et données en ligne (Firebase). Les droits sont décidés par les règles du serveur, pas ici
- `sur.js` : signaler et bloquer. `regles.js` : texte des règles et de la confidentialité
- `eleves.js` : liste du lycée et validation des élèves
- `images.js` : lecture des visuels 3D calculés à l'avance (`img/`, sources dans `src3d/`)
- `firebase.js`, `qr.js` : bibliothèques compilées

Propres à alca :
- `app.css`, `app.js` : les écrans
- `compte.js` : connexion et profils. `equipe.js` : conversations et candidatures à plusieurs. `notifs.js` : nouveautés
- `admin.js`, `partenaires.js` : espace administrateur, partenaires de la MDL
- `art.js`, `donnees.js` : illustrations, missions d'exemple (hors ligne seulement)
- `sw.js` : cache hors ligne. Changer le numéro de `CACHE` à chaque publication

## Recompiler le lecteur de QR codes
```
cd src3d && npm i qrcode-generator jsqr esbuild
npx esbuild qr.js --bundle --minify --format=iife --outfile=../qr.js
```

Icônes : Phosphor Icons, licence MIT, https://phosphoricons.com
