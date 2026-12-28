# Journal des versions

## 0.3.0 (28/12/2026)
**Nouveau nom**
- **Rosacorde devient Rosacordia** : nom, logo, programmes, installateurs et guides. Vos données restent au même endroit et sont retrouvées sans rien faire : les dossiers `rosacorde` et `Documents/Rosacorde`, les fichiers exportés et le chiffrement des clés ne changent pas.
- L'installation de Rosacordia remplace celle de Rosacorde (Windows et paquet `.deb`).

**Langues**
- Interface et guides intégrés en anglais, néerlandais et allemand, à choisir dans Paramètres › Général. État des traductions : [TRANSLATIONS.md](TRANSLATIONS.md).
- Les demandes écrites dans ces langues sont comprises : images, vidéos, recherche sur Internet, mémoire, Atelier (`/workshop`, `/werkplaats`, `/werkstatt`).

**Sécurité**
- Electron passe de la version 38.8.6 à la 44.13.3, qui corrige les failles connues de l'ancienne. La mise à jour est conseillée à tous.

**Corrections**
- Au premier lancement sans clé, 14 des 34 rubriques manquaient dans les Paramètres. La liste se complète maintenant toute seule.

**Limites connues**
- Fichiers non signés numériquement.
- Linux : pas de dictée hors ligne ; micro, caméra et son pas encore testés sur un vrai PC.
- Manuels et installateurs en français seulement.

## 0.2.0 (22/12/2026)
**Quatre distributions**
- Windows : installation (`.exe`, ou archive « sans exe » pour les PC qui bloquent les programmes non signés) et version portable (ZIP).
- Linux, pour la première fois : installation (`.deb`, ou AppImage) et version portable (`tar.gz`).
- Version portable : réglages, clés, projets et instances OmniRoute restent dans son dossier. Après un déplacement, les chemins enregistrés sont corrigés au lancement.
- Paramètres : mode utilisé (installé ou portable), choix du dossier des projets, copie de l'environnement vers une version portable.

**Améliorations**
- Réglages, clés et données de la 0.1.0 repris sans conversion.
- Linux : clés chiffrées par le trousseau du bureau, ou par une clé locale s'il n'y en a pas ; OmniRoute trouvé dans les emplacements habituels ; lecture d'images et voix hors ligne par Tesseract et eSpeak NG.
- Les dossiers de données portables et `.omniroute*` sont protégés contre l'agent.
- L'installateur refuse d'écraser une version portable ou un dossier contenant autre chose.

**Documentation**
- Manuels PDF et HTML entièrement actualisés pour Windows et Linux, avec de nouvelles captures.
- Nouveau guide : installation et versions portables.

**Limites connues**
- Fichiers non signés numériquement.
- Linux : pas de dictée hors ligne ; micro, caméra et son pas encore testés sur un vrai PC.
- Au tout premier lancement, la liste des Paramètres est incomplète jusqu'à ce qu'on les ferme et les rouvre (déjà le cas en 0.1.0).

**Construction et tests**
- Un seul outil pour toutes les distributions : `outils-construction/construire.js`.
- Tests exécutés en parallèle, sous Windows et Linux ; essais des logiciels empaquetés dans `_session-patches/tests-distributions`.

## 0.1.0
Première version de Rosacorde : discussions et agent autonome, projets liés à un dossier ou autonomes, bibliothèque de fichiers, interface en modules, plusieurs instances OmniRoute.
