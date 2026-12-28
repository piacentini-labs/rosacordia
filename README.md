![Rosacordia](docs/identite-visuelle/github/banniere-fr.png)

# Rosacordia

**Toutes vos intelligences, un seul atelier.** · *Many minds. One workspace.*

Application gratuite pour Windows et Linux qui réunit plusieurs intelligences artificielles, fournisseurs, modèles, outils et agents dans un même atelier. Éditée par **Piacentini Labs**.

![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-2A2168) ![Linux](https://img.shields.io/badge/Linux-x86__64-2A2168) ![Electron](https://img.shields.io/badge/Electron-44-4B3BC4) ![Statut](https://img.shields.io/badge/version-0.3.0-4B3BC4) ![Licence](https://img.shields.io/badge/licence-GPL--3.0-blue)

## Télécharger la version 0.3.0

| | Installer | Portable (rien à installer, dossier déplaçable) |
|---|---|---|
| **Windows** 10 et 11 | [**Installateur .exe**](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/Rosacordia-0.3.0-Windows-Installation.exe) · [archive « sans exe »](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/Rosacordia-0.3.0-Windows-Installation-sans-exe.zip), si Windows bloque l'installateur | [**Archive .zip**](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/Rosacordia-0.3.0-Windows-portable.zip) |
| **Linux** x86_64 | [**Paquet .deb**](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/Rosacordia-0.3.0-Linux-installation.deb) (Ubuntu, Debian, Mint) · [AppImage](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/Rosacordia-0.3.0-Linux-x86_64.AppImage) (autres) | [**Archive .tar.gz**](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/Rosacordia-0.3.0-Linux-portable.tar.gz) |

[Empreintes SHA-256](https://github.com/piacentini-labs/rosacordia/releases/download/v0.3.0/SHA256SUMS.txt) · [Notes de version](https://github.com/piacentini-labs/rosacordia/releases/tag/v0.3.0) · [Toutes les versions, dont la 0.1.0](https://github.com/piacentini-labs/rosacordia/releases)

> **Les fichiers ne sont pas signés numériquement.** Windows peut afficher un avertissement ou bloquer l'installateur. Ne désactivez pas cette protection : utilisez l'archive « sans exe » ou la version portable, et [comparez l'empreinte](BUILD.md#5-vérifier-un-téléchargement).

**Première utilisation :** lancez Rosacordia, installez [Node.js](https://nodejs.org) et OmniRoute (`npm install -g omniroute`) pour les modèles distants, puis suivez le [guide de démarrage rapide](Documentation/Manuels/pdf/Rosacordia-0.3.0-01-Demarrage-rapide.pdf).

![L'écran principal de Rosacordia](Documentation/Manuels/sources/images/conversation-exemple.png)

Page du logiciel : https://jessy-piacentini.com/rosacordia · Contact : jessypiacentini1984@gmail.com

## Nouveautés de la 0.3.0
- **Rosacorde devient Rosacordia.** L'installation remplace l'ancien programme ; vos clés, réglages et discussions sont conservés.
- **Quatre langues** : français, anglais, néerlandais et allemand ([état des traductions](TRANSLATIONS.md)).
- **Sécurité** : moteur Electron 44, qui corrige les failles connues de la version précédente.

Détail : [CHANGELOG.md](CHANGELOG.md).

## L'origine de Rosacordia
*Le logiciel s'appelait Rosacorde jusqu'à la version 0.2.0.*

Rosacordia est né d'une réflexion commencée il y a plusieurs années, avec l'émergence de l'intelligence artificielle.

Chaque service a sa propre interface, ses propres modèles et ses propres limites. Je cherchais une solution plus simple, plus souple et plus adaptable pour utiliser différents modèles et différents fournisseurs, sans passer sans cesse d'un outil à l'autre ni dépendre d'un seul.

Depuis environ deux ans, je travaille sur plusieurs projets logiciels en parallèle. J'avance par étapes : concevoir, développer, expérimenter, tester. Rosacordia est issu de cette réflexion et de ce travail progressif.

Aujourd'hui, il réunit plusieurs fournisseurs et modèles dans un même atelier, que chacun adapte à ses besoins. Il est gratuit et libre.

### Une personne derrière le projet
Rosacordia est imaginé et dirigé par Jessy Piacentini. Ce projet est le fruit d'environ deux ans de réflexion et de travail, dont plusieurs mois de construction. L'intelligence artificielle a servi d'appui, notamment pour écrire le code et faire les tests. Les idées, les choix et les décisions viennent de son créateur.

**Créateur et concepteur :** Jessy Piacentini · **Éditeur :** Piacentini Labs

## Fonctions
- Discussions et **agent autonome** sur les dossiers que vous autorisez ; **Modes IA** ; recherche Web sourcée.
- **Mes projets** : dossiers liés (droits accordés à chaque session) et projets autonomes avec documents, versions et export.
- **Bibliothèque** : fichiers entrants et produits, aperçu, filtres, sélection multiple ; suppression vers la corbeille du système, après confirmation.
- Plusieurs fournisseurs et instances via OmniRoute, modèles gratuits ou payants.
- Interface en modules, cinq dispositions, thèmes clair et sombre, en quatre langues.

## Compatibilité

| Système | État |
|---|---|
| Windows 11 (64 bits) | testé : installation « sans exe », version portable, déplacement du dossier |
| Ubuntu 24.04 | testé dans WSL2 : `.deb`, AppImage, version portable, déplacement du dossier |
| Windows 10, PC Linux physique, autres distributions | prévu, pas encore testé |
| Micro, caméra et son sous Linux | pas encore testés |
| macOS, ARM | non pris en charge |

Détail : [rapport de tests](docs/publication/RAPPORT-TESTS-0.3.0.md).

## Documentation
| Vous voulez | Lisez |
|---|---|
| installer, déplacer, mettre à jour | [guide d'installation et des versions portables (PDF)](Documentation/Manuels/pdf/Rosacordia-0.3.0-09-Installation-et-versions-portables.pdf) |
| débuter | [démarrage rapide (PDF)](Documentation/Manuels/pdf/Rosacordia-0.3.0-01-Demarrage-rapide.pdf) |
| tout le reste | [les dix manuels](Documentation/Manuels/README.md), en PDF et en HTML hors ligne |

## Sécurité et confidentialité
- L'agent ne travaille que dans les dossiers que vous lui donnez.
- Les clés d'API sont chiffrées (par Windows, par le trousseau Linux, ou par une clé locale en version portable) et jamais affichées.
- **Version portable :** la personne qui possède le dossier `Donnees-personnelles` peut utiliser vos clés. Ne le partagez jamais.
- Pour signaler une faille : [SECURITY.md](SECURITY.md).

**Aucune télémétrie, aucun envoi à l'éditeur.** Détail dans la [politique de confidentialité](PRIVACY.md).

## Licence
Rosacordia est un logiciel libre distribué sous la **GNU General Public License, version 3 uniquement** (`GPL-3.0-only`, voir [LICENSE](LICENSE)).
Copyright © 2026 Jessy Piacentini (Piacentini Labs).

Vous pouvez l'utiliser, l'étudier, le modifier et le redistribuer. Si vous distribuez une version modifiée,
vous devez le faire sous la même licence et fournir son code source. Aucune garantie n'est donnée.
Piacentini Labs le distribue gratuitement ; la licence n'interdit pas à des tiers de vendre leurs propres
distributions, à condition de la respecter.

Le nom « Rosacordia » et son logo ne sont pas concédés comme marques : voir [NOTICE](NOTICE) et la [notice de marque](NOTICE-BRAND.md).
Contenus de tiers : [NOTICE](NOTICE).

## Nom et identité
Voir la [notice de marque](NOTICE-BRAND.md) ([PDF](NOTICE-BRAND.pdf)).

## Contribuer
[CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## Pour les développeurs
### Structure du dépôt
| Dossier ou fichier | Rôle |
|---|---|
| `src/` | l'application (Electron) |
| `apprentissage/` | guides intégrés à l'application |
| `_session-patches/tests-automatiques/` | tests automatiques (chemin conservé : l'application s'en sert aussi) |
| `docs/identite-visuelle/` | logo, icônes, bannières (SVG et PNG) |
| `outils-construction/` | construction des distributions Windows et Linux |
| `installer.ps1`, `*.bat` | démarrage depuis les sources sous Windows |
| `LICENSE`, `NOTICE`, `NOTICE-BRAND.md` | licence, mentions de tiers, notice de marque |

- Démarrage depuis les sources : [INSTALLATION.md](INSTALLATION.md).
- Tests : `node _session-patches/tests-automatiques/run_parallel.js` (objectif : 0 KO).
- Versions : [CHANGELOG.md](CHANGELOG.md).
- Compilation et publication : [BUILD.md](BUILD.md) · Rôles : [GOVERNANCE.md](GOVERNANCE.md) · Signature de code : [docs/signature](docs/signature/CODE-SIGNING-POLICY.md).

## Éditeur

![Piacentini Labs](docs/identite-visuelle/piacentini-labs/piacentini-labs-horizontal-clair.png)

Rosacordia est le premier logiciel publié par **Piacentini Labs**, éditeur fondé par Jessy Piacentini : [organisation GitHub](https://github.com/piacentini-labs) · [page officielle de Rosacordia](https://jessy-piacentini.com/rosacordia) · [tous les logiciels](https://jessy-piacentini.com/logiciels-gratuits) · [site de Jessy Piacentini](https://jessy-piacentini.com/)
