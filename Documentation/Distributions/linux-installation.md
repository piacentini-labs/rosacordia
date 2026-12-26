# Rosacordia 0.3.0 : installation sous Linux

**Il vous faut :** un Linux de bureau 64 bits (x86_64).

## Debian, Ubuntu, Linux Mint… (recommandé)
Double-cliquez `Rosacordia-0.3.0-Linux-installation.deb`, ou dans un terminal :
```
sudo apt install ./Rosacordia-0.3.0-Linux-installation.deb
```
Rosacordia apparaît dans le menu des applications (commande : `rosacordia`).

## Autres distributions : AppImage
```
chmod +x Rosacordia-0.3.0-Linux-x86_64.AppImage
./Rosacordia-0.3.0-Linux-x86_64.AppImage
```
Si le système signale que FUSE manque, ajoutez `--appimage-extract-and-run` à la commande.

Si des icônes s'affichent en carrés vides, installez les polices Noto (`fonts-noto-color-emoji` et `fonts-noto-core` sous Debian et Ubuntu ; le paquet `.deb` les propose déjà).

## Modèles d'IA : Node.js et OmniRoute
Installez Node.js 24 (par votre distribution, [nodejs.org](https://nodejs.org) ou nvm), puis `npm install -g omniroute`. Rosacordia le trouve dans `/usr`, `/usr/local`, `~/.npm-global`, `~/.local`, nvm, fnm et Volta.

## Facultatif : voix et reconnaissance de texte hors ligne
```
sudo apt install espeak-ng tesseract-ocr tesseract-ocr-fra
```

## Ce qui diffère de Windows
- Les clés sont chiffrées par le trousseau du bureau (GNOME, KDE). Sans trousseau : par une clé locale lisible par votre seul compte.
- La dictée intégrée de Windows n'existe pas : enregistrez un message audio (⏺), transcrit par le moteur choisi dans Paramètres › Audio et voix.

## Mettre à jour depuis Rosacorde 0.2.0
Le logiciel s'appelait Rosacorde. Installez le paquet Rosacordia : il remplace l'ancien, et vos données sont conservées. Avec l'AppImage, supprimez simplement l'ancien fichier.

## Désinstaller
`sudo apt remove rosacordia`. Vos données restent dans `~/.config/rosacorde` et `~/.omniroute*`.
