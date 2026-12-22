;==============================================================================
;  Inno Setup Script - NEXT Desktop Instalador
;  Projeto: Plataforma de Estudos para Concursos Públicos
;  Versao: 1.0.0
;==============================================================================

#define MyAppName "NEXT"
#define MyAppVersion "1.0.0"
#define MyAppPublisher "Bruno - Plataforma NEXT"
#define MyAppURL "https://github.com/eubrunoleao/NEXT"
#define MyAppExeName "launch-app.bat"
#define MyAppIcon "..\src-tauri\icons\icon.ico"

[Setup]
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
AppSupportURL={#MyAppURL}
AppUpdatesURL={#MyAppURL}
DefaultDirName={pf}\{#MyAppName}
DefaultGroupName={#MyAppName}
AllowNoIcons=yes
AllowRootDirectory=yes
LicenseFile=
Uninstallable=yes
ChangesEnvironment=yes
OutputDir=installer
OutputBaseFilename=NEXT Setup {#MyAppVersion}
Compression=lzma
SolidCompression=yes
InternalCompressLevel=ultra
WizardStyle=modern
PrivilegesRequired=admin

[Languages]
Name: "portugues"; MessagesFile: "compiler:Languages\Portuguese.isl"

[Files]
Source: "{#MyAppIcon}"; DestDir: "{app}\icons"; Flags: ignoreversion
Source: "..\launch-app.bat"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\README.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\docs\INSTALACAO-WINDOWS.md"; DestDir: "{app}\docs"; Flags: ignoreversion
Source: "..\public\*"; DestDir: "{app}\public"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\icons\icon.ico"
Name: "{group}\Desinstalar {#MyAppName}"; Filename: "{uninstallexe}"
Name: "{commondesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\icons\icon.ico"; Tasks: desktopicon

[Tasks]
Name: "desktopicon"; Description: "Criar atalho na Area de Trabalho"; GroupDescription: "Atalhos adicionais:"; Flags: unchecked

[Run]
Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; Description: "Executar {#MyAppName}"; Flags: nowait postinstall skipifsilent
