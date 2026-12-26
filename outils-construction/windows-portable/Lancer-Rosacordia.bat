@echo off
rem Lance Rosacordia (version portable) depuis ce dossier, ou qu'il se trouve. Rien n'est installe sur l'ordinateur.
set "ELECTRON_RUN_AS_NODE="
start "" "%~dp0Rosacordia.exe" %*
