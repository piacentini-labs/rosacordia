; Rosacordia : ne jamais installer PAR-DESSUS une version portable (la désinstallation effacerait ses données personnelles).
!macro customPageAfterChangeDir
  Page custom RosacordiaVerifierDossier
  Function RosacordiaVerifierDossier
    IfFileExists "$INSTDIR\portable.json" 0 rosacordia_ok
      MessageBox MB_OK|MB_ICONEXCLAMATION "Ce dossier contient une version portable de Rosacordia et ses données. Relancez l'installation et choisissez un autre dossier."
      Quit
    rosacordia_ok:
    Abort ; page sans contenu : on passe à la suivante
  FunctionEnd
!macroend
; Installation silencieuse (/S) : les pages ne s'affichent pas, la même vérification se fait au démarrage.
!macro customInit
  IfSilent 0 rosacordia_init_ok
  IfFileExists "$INSTDIR\portable.json" 0 rosacordia_init_ok
    SetErrorLevel 3
    Quit
  rosacordia_init_ok:
!macroend
