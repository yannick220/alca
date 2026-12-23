# alca — le service

Des extras en hôtellerie-restauration. Chaque mission est servie sous cloche.

## Gestes
- Gauche ou droite : changer de mission
- Bas : ça m'intéresse
- Haut : écarter
- Toucher : ouvrir la fiche

## Organisation
- En haut à gauche : profil, camarades et réglages
- En haut à droite : filtres
- En haut : ce qu'on écarte
- Au centre : une mission ou un logement à la fois
- En bas : ce qu'on garde, puis qu'on valide

## Fichiers
- `index.html` : la page
- `core.css`, `core.js` : le moteur commun à alca et toki (ressorts, panneaux, thèmes, sons)
- `app.css`, `app.js` : les écrans de l'application
- `donnees.js` : les missions d'exemple
- `compte.js` : connexion, profil, photo
- `admin.js` : outils d'administration
- `partenaires.js` : partenaires de la MDL, liste, validation et badge
- `equipe.js` : amis, messages et tablée (candidature groupée)
- `notifs.js` : notifications
- `qr.js` : QR codes, compilé depuis `src3d/`
- `art.js` : les illustrations
- `images.js`, `img/` : visuels 3D calculés à l’avance, lus comme de simples images (sources dans `src3d/`)
- `fonts/` : Montserrat Alternates


## Recompiler la 3D
```
- `images.js`, `img/` : visuels 3D calculés à l’avance, lus comme de simples images (sources dans `src3d/`)
```
Sans WebGL, les dessins à plat s'affichent à la place.

## Comptes
Prototype sans serveur : comptes, camarades et candidatures restent sur l'appareil. Le mot de passe n'est conservé que sous forme d'empreinte salée (PBKDF2).

Icônes : Phosphor Icons, licence MIT, https://phosphoricons.com
