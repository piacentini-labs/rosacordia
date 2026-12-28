# Rosacordia 0.3.0

**Rosacorde devient Rosacordia.** Même logiciel, gratuit et libre (GPL-3.0-only), pour Windows et Linux, édité par Piacentini Labs. Mise à jour conseillée à tous : elle corrige des failles connues d'Electron, le moteur du logiciel.

## Quel fichier choisir

| Votre besoin | Fichier |
|---|---|
| Windows, installer | `Rosacordia-0.3.0-Windows-Installation.exe` |
| Windows, installer sur un PC qui bloque les programmes non signés | `Rosacordia-0.3.0-Windows-Installation-sans-exe.zip`, puis `Installer.bat` |
| Windows, sans installer | `Rosacordia-0.3.0-Windows-portable.zip`, puis `Lancer-Rosacordia.bat` |
| Debian, Ubuntu, Linux Mint | `Rosacordia-0.3.0-Linux-installation.deb` |
| Autre Linux | `Rosacordia-0.3.0-Linux-x86_64.AppImage` |
| Linux, sans installer | `Rosacordia-0.3.0-Linux-portable.tar.gz`, puis `lancer-rosacordia.sh` |

**Guides :** [installation et versions portables (PDF)](https://github.com/piacentini-labs/rosacordia/blob/v0.3.0/Documentation/Manuels/pdf/Rosacordia-0.3.0-09-Installation-et-versions-portables.pdf) · [démarrage rapide (PDF)](https://github.com/piacentini-labs/rosacordia/blob/v0.3.0/Documentation/Manuels/pdf/Rosacordia-0.3.0-01-Demarrage-rapide.pdf) · [tous les manuels](https://github.com/piacentini-labs/rosacordia/tree/v0.3.0/Documentation/Manuels)

**Vérifier un fichier** avec `SHA256SUMS.txt` : `Get-FileHash .\NOM-DU-FICHIER -Algorithm SHA256` sous Windows, `sha256sum -c SHA256SUMS.txt --ignore-missing` sous Linux.

## Nouveautés
- **Nouveau nom et nouveau logo.**
- **Quatre langues** : français, anglais, néerlandais et allemand, à choisir dans Paramètres › Général. Les traductions n'ont pas encore été validées par une personne : [état et corrections](https://github.com/piacentini-labs/rosacordia/blob/v0.3.0/TRANSLATIONS.md).
- **Sécurité** : Electron passe de la version 38.8.6 à la 44.13.3.
- **Corrigé** : des rubriques manquaient dans les Paramètres au premier lancement.

## Vous utilisez Rosacorde ?
Fermez-le, puis installez Rosacordia : l'ancien programme est remplacé, et vos clés, réglages et discussions sont conservés. En version portable, décompressez la nouvelle à côté, puis déplacez-y `Donnees-personnelles`, `Projets` et `moteur`.

## À savoir
- **Fichiers non signés.** Windows peut bloquer l'installateur `.exe` : c'est arrivé sur notre PC d'essai. Ne désactivez pas cette protection ; utilisez l'archive « sans exe » ou la version portable.
- **Version portable :** la personne qui possède le dossier `Donnees-personnelles` peut utiliser vos clés. Ne le partagez jamais.
- **OmniRoute** reste nécessaire pour les modèles distants. Il s'installe à part.
- **Linux :** x86_64 seulement, essayé sous Ubuntu 24.04 (WSL2). Micro, caméra et son pas encore testés sur un vrai PC.

Détail des essais : [rapport de tests](https://github.com/piacentini-labs/rosacordia/blob/v0.3.0/docs/publication/RAPPORT-TESTS-0.3.0.md).
