@echo off
rem Installe Rosacordia pour l'utilisateur courant (voir Installer-Rosacordia.ps1). Vos donnees ne sont jamais touchees.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Installer-Rosacordia.ps1" %*
echo.
pause
