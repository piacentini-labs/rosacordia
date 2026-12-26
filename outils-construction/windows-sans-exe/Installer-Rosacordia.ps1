# ===== Installation de Rosacordia depuis l'archive « sans exe » =====
# Livré DANS l'archive « Rosacordia-<version>-Windows-Installation-sans-exe.zip ». Décompressez l'archive, puis double-cliquez « Installer.bat ».
# Copie l'application dans %LOCALAPPDATA%\Programs\Rosacordia (pour l'utilisateur courant, sans droits administrateur), crée les
# raccourcis Bureau et menu Démarrer, et un script de désinstallation. Vos données (conversations, clés, réglages) restent dans
# %APPDATA%\rosacorde : elles ne sont jamais copiées, modifiées ni supprimées par ce script (ni par la désinstallation).
# L'exécutable est l'Electron officiel, NON modifié : il garde sa réputation auprès du contrôle des applications de Windows.
# Options : -SansRaccourciBureau ; -SansRaccourcis (aucun raccourci) ; -Cible <dossier> (autre dossier d'installation, ex. essai) ;
# -Ancien <dossier> (programme Rosacorde à remplacer, s'il n'est pas à l'emplacement habituel).
param([switch]$SansRaccourciBureau, [switch]$SansRaccourcis, [string]$Cible = '', [string]$Ancien = '')
$ErrorActionPreference = 'Stop'
$source = $PSScriptRoot
$parDefaut = -not $Cible
$cible = if ($Cible) { $Cible } else { Join-Path $env:LOCALAPPDATA 'Programs\Rosacordia' }
$exe = Join-Path $cible 'Rosacordia.exe'
Write-Host 'Installation de Rosacordia' -ForegroundColor Cyan
if (-not (Test-Path (Join-Path $source 'Rosacordia.exe'))) { throw 'Fichiers introuvables : lancez ce script depuis le dossier décompressé de lʼarchive.' }
$ouverte = Get-CimInstance Win32_Process -Filter "Name='Rosacordia.exe' OR Name='Rosacorde.exe'" -ErrorAction SilentlyContinue
if ($ouverte) { throw 'Rosacordia est ouvert (ou lʼancien Rosacorde) : fermez-le, puis relancez lʼinstallation.' }
if ((Test-Path (Join-Path $cible 'portable.json')) -or (Test-Path (Join-Path $cible 'Donnees-personnelles'))) { throw "Ce dossier contient une version portable et ses données : choisissez un autre dossier ($cible)." }
if ((Test-Path $cible) -and (Get-ChildItem $cible -Force | Select-Object -First 1) -and -not (Test-Path (Join-Path $cible 'resources\app\src\main.js'))) { throw "Ce dossier contient autre chose que Rosacordia : choisissez un dossier vide ou nouveau ($cible)." }
if (Test-Path $cible) { Write-Host "Mise à jour de lʼinstallation existante : $cible"; Get-ChildItem $cible | Where-Object { $_.Name -ne 'Desinstaller.ps1' } | Remove-Item -Recurse -Force }
New-Item -ItemType Directory -Force $cible | Out-Null
Get-ChildItem $source | Where-Object { $_.Name -notin @('Installer.bat', 'Installer-Rosacordia.ps1') } | Copy-Item -Destination $cible -Recurse -Force
$sh = New-Object -ComObject WScript.Shell
if (-not $SansRaccourcis) { $menu = Join-Path ([Environment]::GetFolderPath('Programs')) 'Rosacordia.lnk'; $s = $sh.CreateShortcut($menu); $s.TargetPath = $exe; $s.WorkingDirectory = $cible; $s.Description = 'Rosacordia'; $s.Save() }
if (-not $SansRaccourciBureau -and -not $SansRaccourcis) { $b = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Rosacordia.lnk'; $s = $sh.CreateShortcut($b); $s.TargetPath = $exe; $s.WorkingDirectory = $cible; $s.Description = 'Rosacordia'; $s.Save() }
$des = @'
# Désinstallation de Rosacordia : retire le programme et ses raccourcis. Vos données (%APPDATA%\rosacorde) sont CONSERVÉES.
$cible = Split-Path -Parent $MyInvocation.MyCommand.Path
$sh = New-Object -ComObject WScript.Shell   # seuls les raccourcis de CETTE installation sont retirés
foreach ($l in @((Join-Path ([Environment]::GetFolderPath('Programs')) 'Rosacordia.lnk'), (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Rosacordia.lnk'))) { if ((Test-Path $l) -and ($sh.CreateShortcut($l).TargetPath -eq (Join-Path $cible 'Rosacordia.exe'))) { Remove-Item $l -Force } }
Set-Location $env:TEMP; Remove-Item $cible -Recurse -Force
Write-Host 'Rosacordia a été désinstallé (vos données sont conservées dans %APPDATA%\rosacorde).'
'@
[IO.File]::WriteAllText((Join-Path $cible 'Desinstaller.ps1'), $des, (New-Object Text.UTF8Encoding $true))
# Le logiciel s'appelait Rosacorde jusqu'à la 0.2.0 : son programme et ses raccourcis sont retirés pour ne pas en avoir deux (les données sont communes, et conservées).
foreach ($l in @((Join-Path ([Environment]::GetFolderPath('Programs')) 'Rosacorde.lnk'), (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Rosacorde.lnk'))) { if (-not $SansRaccourcis -and (Test-Path $l) -and ($sh.CreateShortcut($l).TargetPath -eq (Join-Path $cible 'Rosacorde.exe'))) { Remove-Item $l -Force } }
if (-not $Ancien -and $parDefaut) { $Ancien = Join-Path $env:LOCALAPPDATA 'Programs\Rosacorde' }
if ($Ancien -and (Test-Path (Join-Path $Ancien 'Rosacorde.exe'))) {
  $d = Join-Path $Ancien 'Desinstaller.ps1'
  if ((Test-Path $d) -and (Test-Path (Join-Path $Ancien 'resources\app\src\main.js')) -and -not (Test-Path (Join-Path $Ancien 'portable.json')) -and -not (Test-Path (Join-Path $Ancien 'Donnees-personnelles'))) {
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $d | Out-Null
    if (Test-Path (Join-Path $Ancien 'Rosacorde.exe')) { Write-Host "Lʼancien programme Rosacorde nʼa pas pu être retiré : $Ancien" -ForegroundColor Yellow } else { Write-Host 'Ancien programme Rosacorde retiré (vos données sont conservées).' }
  } else { Write-Host "Lʼancien programme Rosacorde est toujours installé : désinstallez-le depuis les Paramètres de Windows ($Ancien). Vos données seront conservées." -ForegroundColor Yellow }
}
Write-Host "Installé dans : $cible" -ForegroundColor Green
Write-Host 'Prérequis à installer une fois si ce nʼest pas déjà fait : Node.js (https://nodejs.org) et OmniRoute (npm install -g omniroute).'
Write-Host 'Au premier lancement : Paramètres › Démarrage et dépannage indique ce qui manque, avec lʼaction à faire.'
