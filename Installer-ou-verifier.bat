@echo off
rem Installation / verification de Rosacordia (n'installe rien hors de ce dossier ; voir installer.ps1).
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0installer.ps1" %*
echo.
pause
