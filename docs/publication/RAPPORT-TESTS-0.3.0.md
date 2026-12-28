# Rosacordia 0.3.0 : rapport de tests et de compatibilité

Essais du 28/12/2026, sur les fichiers définitifs (empreintes dans `SHA256SUMS.txt`), sauf mention contraire.

## Systèmes utilisés
- **Windows 11 Pro 64 bits**, contrôle intelligent des applications actif.
- **Ubuntu 24.04 x86_64 sous WSL2** : vrai noyau Linux et vraie distribution, affichage virtuel (Xvfb).
- **Wine**, sous Ubuntu, pour l'installateur Windows `.exe`.

## Résultats

| Distribution | Essais | Résultat |
|---|---|---|
| Windows, installateur `.exe` | **sous Wine seulement** : installation par-dessus Rosacorde 0.2.0, puis désinstallation. Le programme installé n'a pas été ouvert par ce moyen | réussi |
| Windows, installation sans exe | remplacement de Rosacorde 0.2.0, usage, désinstallation (sans créer de raccourcis) | réussi |
| Windows, portable | démarrage, redémarrage, déplacement, traces hors du dossier | réussi |
| Linux, `.deb` | remplacement de Rosacorde 0.2.0, usage, désinstallation, données conservées | réussi |
| Linux, AppImage | démarrage, redémarrage, réglages conservés | réussi |
| Linux, portable | mêmes essais que Windows portable | réussi |

**Tests automatisés :** 120 fichiers, 3 420 vérifications, sous Windows comme sous Linux. Aucun échec sous Windows. Sous Linux, un contrôle de vitesse a échoué pendant que l'ordinateur était chargé, puis réussi une fois relancé seul.

**Passage de la 0.2.0 à la 0.3.0 :** une clé enregistrée avec Rosacorde 0.2.0 est retrouvée et lisible dans Rosacordia 0.3.0, sous Windows (sans exe) et sous Linux (`.deb`).

**Français :** 35 écrans comparés à la 0.2.0. Seuls changent le nom, la version et le choix de la langue.

**Anglais, néerlandais, allemand :** 35 écrans parcourus dans chaque langue, aucun texte ne déborde. Les traductions n'ont pas été validées par une personne : voir [TRANSLATIONS.md](../../TRANSLATIONS.md).

## Non vérifié
- **L'installateur `.exe` sur un vrai Windows** : le contrôle intelligent des applications du PC d'essai l'a bloqué, car il n'est pas signé. La protection n'a pas été désactivée. L'archive « sans exe » et la version portable, elles, fonctionnent.
- PC Linux physique, bureaux GNOME et KDE complets, distributions autres qu'Ubuntu 24.04.
- Windows 10, processeurs ARM, second ordinateur réel, clé USB réelle.
- Micro, caméra et lecture audio sous Linux.
- Vraies réponses d'IA avec la 0.3.0 : les essais de la 0.2.0 sur dix instances OmniRoute n'ont pas été refaits.

## Problèmes rencontrés et solutions

| Problème | Solution |
|---|---|
| Electron 38.8.6 avait des failles connues | Passage à Electron 44.13.3 ; `npm audit` ne signale plus rien |
| Electron 44 ne se télécharge plus tout seul avec `npm ci` | Téléchargement lancé par le projet après l'installation |
| La copie d'un rapport dans le presse-papiers dépendait d'une fonction modifiée par Electron | Code adapté |
| Deux fenêtres ouvertes en même temps ont planté une fois, pendant que la suite Linux occupait l'ordinateur (2,4 Go de mémoire libre mesurés juste après) | Cause probable : manque de mémoire, non prouvée. Dix parcours complets ensuite, dont trois fenêtres à la fois, sans plantage |
| L'installation aurait laissé deux programmes, Rosacorde et Rosacordia | L'ancien programme est retiré ; les données sont conservées |
