# Rosacordia 0.3.0 : version portable pour Windows

Rien à installer. Windows 10 ou 11 (64 bits).

## Utiliser
1. Décompressez toute l'archive où vous voulez (disque, clé USB). Évitez `Program Files`, où l'écriture est interdite.
2. Double-cliquez `Lancer-Rosacordia.bat` (ou `Rosacordia.exe`).

## Ce que contient le dossier
- `Donnees-personnelles` : vos réglages, clés, discussions et instances OmniRoute. Créé au premier lancement.
- `Projets` : dossier de départ de vos projets.
- `portable.json` : ne le supprimez pas, il indique que tout doit rester ici.

## Déplacer ou copier
Fermez Rosacordia (ses instances OmniRoute s'arrêtent avec lui) et attendez quelques secondes. Déplacez ensuite le dossier entier. Au lancement suivant, les chemins enregistrés sont corrigés tout seuls, y compris entre Windows et Linux.

## Protéger vos clés
Les clés API sont chiffrées, mais la clé de déchiffrement est dans le même dossier, pour que la version portable fonctionne partout. **Qui possède `Donnees-personnelles` peut utiliser vos clés.** Ne partagez et ne publiez jamais ce dossier. Pour donner Rosacordia à quelqu'un, donnez l'archive d'origine.

## Reprendre l'environnement de la version installée
Dans Rosacordia **installé** : Paramètres › Historique et stockage › « Copier mon environnement vers une version portable ». Sont copiés : comptes et clés, instances OmniRoute et leurs connexions, routage, apparence, réglages. Les discussions, projets et médias ne le sont pas.

## OmniRoute
Rosacordia utilise Node.js et OmniRoute de l'ordinateur s'ils y sont. Pour un ordinateur qui ne les a pas, double-cliquez `Ajouter-OmniRoute.bat` : ils sont placés dans ce dossier (`moteur`, environ 3 Go, connexion Internet nécessaire une fois).

Utiliser la copie portable et la version installée **en même temps, sur le même ordinateur** : les instances ont les mêmes ports. La première ouverte les fait tourner, la seconde s'y connecte.

## Mettre à jour
Décompressez la nouvelle version à côté, puis déplacez-y `Donnees-personnelles`, `Projets` et `moteur`.

## Supprimer
Supprimez le dossier. Rosacordia n'écrit ni dans le registre ni dans vos dossiers Windows.
