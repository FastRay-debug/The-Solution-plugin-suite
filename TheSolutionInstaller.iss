; The Solution Suite - Windows installer with checkboxes (Inno Setup 6.3+)
;
; Expects the built plugins gathered next to this file in "The Solution\":
;   The Solution\VST3\*.vst3   The Solution\CLAP\*.clap   The Solution\Standalone\*.exe
;   The Solution\Skins\*.jpg   The Solution\AAX\*.aaxplugin (optional)
; Install.bat (option E) and the GitHub Actions build both create that folder.
;
; Build:  ISCC.exe TheSolutionInstaller.iss            (optional: /DAppVersion=1.2.3)

#ifndef AppVersion
  #define AppVersion "0.3.0"
#endif
#define Src "The Solution"
#define HasAAX DirExists(AddBackslash(SourcePath) + Src + "\AAX")

[Setup]
AppId={{33435123-E4D3-4049-893B-DA50E43A3F7E}
AppName=The Solution Suite
AppVersion={#AppVersion}
AppVerName=The Solution Suite {#AppVersion}
AppPublisher=Billet Audio Works
DefaultDirName={commonpf64}\Billet Audio Works\The Solution
; the company is now Billet Audio Works: install there even if an older build used "Billet Audio"
UsePreviousAppDir=no
DefaultGroupName=The Solution
UninstallDisplayName=The Solution Suite
OutputDir=OutputInstaller
OutputBaseFilename=The_Solution_Suite_Setup
Compression=lzma2/max
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=admin
CloseApplications=yes
; Pages: checkboxes -> install -> done. Everything else is automatic.
DisableWelcomePage=yes
DisableDirPage=yes
DisableProgramGroupPage=yes
DisableReadyPage=yes
DisableFinishedPage=no

[Types]
Name: "full";   Description: "Everything"
Name: "custom"; Description: "Choose what to install"; Flags: iscustom

[Components]
Name: "formats";            Description: "Plugin formats";                      Types: full custom
Name: "formats\vst3";       Description: "VST3  (most DAWs)";                   Types: full custom
Name: "formats\clap";       Description: "CLAP  (Bitwig, Reaper, FL Studio)";   Types: full
#if HasAAX
Name: "formats\aax";        Description: "AAX  (Pro Tools)";                    Types: full
#endif
Name: "formats\standalone"; Description: "Standalone apps + Start Menu shortcuts"; Types: full
Name: "utility";            Description: "Solution Utility (diagnostics: CPU cores, GPU, every Solution plugin)"; Types: full custom
Name: "pitwallapp";         Description: "The Pit Wall app: level whole files to -18 / -20, right-click menu on audio files, watch folder"; Types: full custom
Name: "skins";              Description: "Default skin (more skins + the Skin Editor: separate Skins installer)"; Types: full custom
Name: "facetrack";          Description: "Webcam head tracking (offline face model, about 23 MB)"; Types: full custom
Name: "models3d";           Description: "3D models: every unit in real 3D, The Crate's real turntables and mixer, The Pit Wall's real engines, and the Umi & Kyo cartoon cast as track creatures (about 105 MB)"; Types: full custom
Name: "worlds";             Description: "Worlds: 13 real-looking places wrapped round the 3D space - forest, campfire, riverbank, waterfall, crystal cave and more (about 52 MB)"; Types: full custom
Name: "aistems";            Description: "AI stems for The Crate (CLEAN) - small setup; the free AI model downloads when you run it (about 3 GB)"
Name: "modules";            Description: "Modules";                             Types: full custom
Name: "modules\bunker"; Description: "The Bunker"; Types: full custom
Name: "modules\stage"; Description: "The Stage"; Types: full custom
Name: "modules\land"; Description: "The Land"; Types: full custom
Name: "modules\loft"; Description: "The Loft"; Types: full custom
Name: "modules\orbit"; Description: "The Orbit"; Types: full custom
Name: "modules\bridge"; Description: "The Bridge"; Types: full custom
Name: "modules\void"; Description: "The Void"; Types: full custom
Name: "modules\anchor"; Description: "The Anchor"; Types: full custom
Name: "modules\aether"; Description: "The Aether"; Types: full custom
Name: "modules\mosaic"; Description: "The Mosaic"; Types: full custom
Name: "modules\innerspace"; Description: "Innerspace"; Types: full custom
Name: "modules\matrix"; Description: "The Matrix"; Types: full custom
Name: "modules\scope"; Description: "The Scope"; Types: full custom
Name: "modules\crate"; Description: "The Crate (beat swapper)"; Types: full custom
Name: "modules\pitwall"; Description: "The Pit Wall (automatic gain staging)"; Types: full custom

[Tasks]
Name: "cleanold"; Description: "Clean up leftovers from earlier or failed installs first (old or stray plugin copies, temp files - recommended)"

[InstallDelete]
; Programs from before the Billet Audio Works rename (the plugins themselves live in VST3\The Solution and CLAP\The Solution, unchanged).
Type: filesandordirs; Name: "{commonpf64}\Billet Audio\The Solution\Standalone"
Type: filesandordirs; Name: "{commonpf64}\Billet Audio\The Solution\Utility"
Type: dirifempty; Name: "{commonpf64}\Billet Audio\The Solution"
Type: dirifempty; Name: "{commonpf64}\Billet Audio"
; Old copies from the "Fast Ray Media" days: same plugin IDs as the new ones, so a DAW can list the old one
; (under the old company name) and hide the new one. Only our own plugin files are removed; the folder only if it's then empty.
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Bunker.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Bunker.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Stage.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Stage.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Land.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Land.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Loft.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Loft.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Orbit.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Orbit.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Bridge.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Bridge.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Void.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Void.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Anchor.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Anchor.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Aether.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Aether.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Mosaic.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Mosaic.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\Innerspace.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\Innerspace.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Matrix.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Matrix.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Scope.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Scope.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Crate.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Crate.clap"
Type: filesandordirs; Name: "{commoncf64}\VST3\Fast Ray Media\The Pit Wall.vst3"
Type: files; Name: "{commoncf64}\CLAP\Fast Ray Media\The Pit Wall.clap"
Type: dirifempty; Name: "{commoncf64}\VST3\Fast Ray Media"
Type: dirifempty; Name: "{commoncf64}\CLAP\Fast Ray Media"

[Files]
; Clean up leftovers: kept with the suite (Start menu + uninstaller) and run before installing (the "cleanold" task)
Source: "packaging\cleanup\SolutionCleanup.ps1"; DestDir: "{app}\Cleanup"; Flags: ignoreversion
Source: "packaging\cleanup\SolutionCleanup.ps1"; Flags: dontcopy
Source: "{#Src}\PitWall\Pit Wall.exe"; DestDir: "{app}\PitWall"; Components: pitwallapp; Flags: ignoreversion skipifsourcedoesntexist
Source: "docs\legal\*"; DestDir: "{app}\Licenses"; Flags: ignoreversion recursesubdirs
Source: "docs\WHATS_NEW.md"; DestDir: "{app}"; DestName: "What's new.md"; Flags: ignoreversion
Source: "{#Src}\Utility\Solution Utility.exe"; DestDir: "{app}\Utility"; Components: utility; Flags: ignoreversion skipifsourcedoesntexist
; The Bunker
Source: "{#Src}\VST3\The Bunker.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Bunker.vst3"; Components: formats\vst3 and modules\bunker; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Bunker.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\bunker; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Bunker.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Bunker.aaxplugin"; Components: formats\aax and modules\bunker; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Bunker.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\bunker; Flags: ignoreversion skipifsourcedoesntexist
; The Stage
Source: "{#Src}\VST3\The Stage.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Stage.vst3"; Components: formats\vst3 and modules\stage; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Stage.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\stage; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Stage.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Stage.aaxplugin"; Components: formats\aax and modules\stage; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Stage.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\stage; Flags: ignoreversion skipifsourcedoesntexist
; The Land
Source: "{#Src}\VST3\The Land.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Land.vst3"; Components: formats\vst3 and modules\land; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Land.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\land; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Land.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Land.aaxplugin"; Components: formats\aax and modules\land; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Land.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\land; Flags: ignoreversion skipifsourcedoesntexist
; The Loft
Source: "{#Src}\VST3\The Loft.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Loft.vst3"; Components: formats\vst3 and modules\loft; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Loft.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\loft; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Loft.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Loft.aaxplugin"; Components: formats\aax and modules\loft; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Loft.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\loft; Flags: ignoreversion skipifsourcedoesntexist
; The Orbit
Source: "{#Src}\VST3\The Orbit.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Orbit.vst3"; Components: formats\vst3 and modules\orbit; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Orbit.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\orbit; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Orbit.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Orbit.aaxplugin"; Components: formats\aax and modules\orbit; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Orbit.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\orbit; Flags: ignoreversion skipifsourcedoesntexist
; The Bridge
Source: "{#Src}\VST3\The Bridge.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Bridge.vst3"; Components: formats\vst3 and modules\bridge; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Bridge.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\bridge; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Bridge.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Bridge.aaxplugin"; Components: formats\aax and modules\bridge; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Bridge.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\bridge; Flags: ignoreversion skipifsourcedoesntexist
; The Void
Source: "{#Src}\VST3\The Void.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Void.vst3"; Components: formats\vst3 and modules\void; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Void.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\void; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Void.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Void.aaxplugin"; Components: formats\aax and modules\void; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Void.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\void; Flags: ignoreversion skipifsourcedoesntexist
; The Anchor
Source: "{#Src}\VST3\The Anchor.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Anchor.vst3"; Components: formats\vst3 and modules\anchor; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Anchor.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\anchor; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Anchor.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Anchor.aaxplugin"; Components: formats\aax and modules\anchor; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Anchor.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\anchor; Flags: ignoreversion skipifsourcedoesntexist
; The Aether
Source: "{#Src}\VST3\The Aether.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Aether.vst3"; Components: formats\vst3 and modules\aether; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Aether.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\aether; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Aether.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Aether.aaxplugin"; Components: formats\aax and modules\aether; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Aether.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\aether; Flags: ignoreversion skipifsourcedoesntexist
; The Mosaic
Source: "{#Src}\VST3\The Mosaic.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Mosaic.vst3"; Components: formats\vst3 and modules\mosaic; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Mosaic.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\mosaic; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Mosaic.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Mosaic.aaxplugin"; Components: formats\aax and modules\mosaic; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Mosaic.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\mosaic; Flags: ignoreversion skipifsourcedoesntexist
; Innerspace
Source: "{#Src}\VST3\Innerspace.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\Innerspace.vst3"; Components: formats\vst3 and modules\innerspace; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\Innerspace.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\innerspace; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\Innerspace.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\Innerspace.aaxplugin"; Components: formats\aax and modules\innerspace; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\Innerspace.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\innerspace; Flags: ignoreversion skipifsourcedoesntexist
; The Matrix
Source: "{#Src}\VST3\The Matrix.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Matrix.vst3"; Components: formats\vst3 and modules\matrix; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Matrix.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\matrix; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Matrix.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Matrix.aaxplugin"; Components: formats\aax and modules\matrix; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Matrix.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\matrix; Flags: ignoreversion skipifsourcedoesntexist
; The Scope
Source: "{#Src}\VST3\The Scope.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Scope.vst3"; Components: formats\vst3 and modules\scope; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Scope.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\scope; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Scope.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Scope.aaxplugin"; Components: formats\aax and modules\scope; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Scope.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\scope; Flags: ignoreversion skipifsourcedoesntexist
; The Crate
Source: "{#Src}\VST3\The Crate.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Crate.vst3"; Components: formats\vst3 and modules\crate; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Crate.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\crate; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Crate.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Crate.aaxplugin"; Components: formats\aax and modules\crate; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Crate.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\crate; Flags: ignoreversion skipifsourcedoesntexist
; The Pit Wall
Source: "{#Src}\VST3\The Pit Wall.vst3\*"; DestDir: "{commoncf64}\VST3\The Solution\The Pit Wall.vst3"; Components: formats\vst3 and modules\pitwall; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
Source: "{#Src}\CLAP\The Pit Wall.clap"; DestDir: "{commoncf64}\CLAP\The Solution"; Components: formats\clap and modules\pitwall; Flags: ignoreversion skipifsourcedoesntexist
#if HasAAX
Source: "{#Src}\AAX\The Pit Wall.aaxplugin\*"; DestDir: "{commoncf64}\Avid\Audio\Plug-Ins\The Solution\The Pit Wall.aaxplugin"; Components: formats\aax and modules\pitwall; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist
#endif
Source: "{#Src}\Standalone\The Pit Wall.exe"; DestDir: "{app}\Standalone"; Components: formats\standalone and modules\pitwall; Flags: ignoreversion skipifsourcedoesntexist
; Shared skins
Source: "{#Src}\Skins\lincoln69.jpg"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\Skins"; Components: skins; Flags: ignoreversion skipifsourcedoesntexist
Source: "{#Src}\FaceTracking\*"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\FaceTracking"; Components: facetrack; Flags: ignoreversion skipifsourcedoesntexist
; Each unit's real 3D model (off unless ticked), read by the plugins from here
Source: "{#Src}\3D\*.glb"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\3D"; Components: models3d; Flags: ignoreversion skipifsourcedoesntexist
Source: "packaging\models3d\*.glb"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\Models3D"; Components: models3d; Flags: ignoreversion skipifsourcedoesntexist
Source: "packaging\worlds\w_*.mp4"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\Worlds"; Components: worlds; Flags: ignoreversion skipifsourcedoesntexist
Source: "packaging\worlds\w_*.webp"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\Worlds"; Components: worlds; Flags: ignoreversion skipifsourcedoesntexist
; AI stems (off unless ticked): the setup, its cleanup and the helper script. The model itself is fetched by the setup.
Source: "packaging\ai-stems\*"; DestDir: "{commonappdata}\Billet Audio Works\The Solution\AI Stems"; Components: aistems; Flags: ignoreversion


[Registry]
; The Pit Wall right-click menu on audio files: The Pit Wall > Level to -18 / Level to -20 / Custom... (removed on uninstall)
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wav\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aif\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.aiff\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.flac\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.ogg\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.mp3\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.m4a\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall"; ValueType: string; ValueName: "MUIVerb"; ValueData: "The Pit Wall"; Components: pitwallapp; Flags: uninsdeletekey
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall"; ValueType: string; ValueName: "SubCommands"; ValueData: ""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall"; ValueType: string; ValueName: "Icon"; ValueData: """{app}\PitWall\Pit Wall.exe"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall\shell\1_18"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -18"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall\shell\1_18\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -18 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall\shell\2_20"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Level to -20"; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall\shell\2_20\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --target -20 ""%1"""; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall\shell\3_custom"; ValueType: string; ValueName: "MUIVerb"; ValueData: "Custom..."; Components: pitwallapp
Root: HKA; Subkey: "Software\Classes\SystemFileAssociations\.wma\shell\BilletPitWall\shell\3_custom\command"; ValueType: string; ValueName: ""; ValueData: """{app}\PitWall\Pit Wall.exe"" --custom ""%1"""; Components: pitwallapp

[Icons]
Name: "{group}\The Pit Wall (level files)"; Filename: "{app}\PitWall\Pit Wall.exe"; Components: pitwallapp
Name: "{group}\Licences and credits"; Filename: "{app}\Licenses"
Name: "{group}\What's new"; Filename: "{app}\What's new.md"
Name: "{group}\Solution Utility"; Filename: "{app}\Utility\Solution Utility.exe"; Components: utility
Name: "{group}\The Bunker"; Filename: "{app}\Standalone\The Bunker.exe"; Components: formats\standalone and modules\bunker; Check: StandaloneExists('The Bunker')
Name: "{group}\The Stage"; Filename: "{app}\Standalone\The Stage.exe"; Components: formats\standalone and modules\stage; Check: StandaloneExists('The Stage')
Name: "{group}\The Land"; Filename: "{app}\Standalone\The Land.exe"; Components: formats\standalone and modules\land; Check: StandaloneExists('The Land')
Name: "{group}\The Loft"; Filename: "{app}\Standalone\The Loft.exe"; Components: formats\standalone and modules\loft; Check: StandaloneExists('The Loft')
Name: "{group}\The Orbit"; Filename: "{app}\Standalone\The Orbit.exe"; Components: formats\standalone and modules\orbit; Check: StandaloneExists('The Orbit')
Name: "{group}\The Bridge"; Filename: "{app}\Standalone\The Bridge.exe"; Components: formats\standalone and modules\bridge; Check: StandaloneExists('The Bridge')
Name: "{group}\The Void"; Filename: "{app}\Standalone\The Void.exe"; Components: formats\standalone and modules\void; Check: StandaloneExists('The Void')
Name: "{group}\The Anchor"; Filename: "{app}\Standalone\The Anchor.exe"; Components: formats\standalone and modules\anchor; Check: StandaloneExists('The Anchor')
Name: "{group}\The Aether"; Filename: "{app}\Standalone\The Aether.exe"; Components: formats\standalone and modules\aether; Check: StandaloneExists('The Aether')
Name: "{group}\The Mosaic"; Filename: "{app}\Standalone\The Mosaic.exe"; Components: formats\standalone and modules\mosaic; Check: StandaloneExists('The Mosaic')
Name: "{group}\Innerspace"; Filename: "{app}\Standalone\Innerspace.exe"; Components: formats\standalone and modules\innerspace; Check: StandaloneExists('Innerspace')
Name: "{group}\The Matrix"; Filename: "{app}\Standalone\The Matrix.exe"; Components: formats\standalone and modules\matrix; Check: StandaloneExists('The Matrix')
Name: "{group}\The Scope"; Filename: "{app}\Standalone\The Scope.exe"; Components: formats\standalone and modules\scope; Check: StandaloneExists('The Scope')
Name: "{group}\The Crate"; Filename: "{app}\Standalone\The Crate.exe"; Components: formats\standalone and modules\crate; Check: StandaloneExists('The Crate')
Name: "{group}\The Pit Wall"; Filename: "{app}\Standalone\The Pit Wall.exe"; Components: formats\standalone and modules\pitwall; Check: StandaloneExists('The Pit Wall')
Name: "{group}\Uninstall The Solution Suite"; Filename: "{uninstallexe}"
Name: "{group}\Clean up leftovers"; Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{app}\Cleanup\SolutionCleanup.ps1"""; Comment: "Finds and removes old or stray plugin copies, temp files and broken entries from earlier installs (shows the list first; logs are kept)"
Name: "{group}\Set up AI stems (The Crate CLEAN)"; Filename: "{commonappdata}\Billet Audio Works\The Solution\AI Stems\Set up AI stems.bat"; Components: aistems
Name: "{group}\Remove AI stems"; Filename: "{commonappdata}\Billet Audio Works\The Solution\AI Stems\Remove AI stems.bat"; Components: aistems

[Run]
Filename: "{commonappdata}\Billet Audio Works\The Solution\AI Stems\Set up AI stems.bat"; Description: "Set up AI stems now (free, downloads about 3 GB, one time)"; Components: aistems; Flags: postinstall shellexec unchecked skipifsilent runasoriginaluser

[Code]
function StandaloneExists(Name: String): Boolean;
begin
  Result := FileExists(ExpandConstant('{app}\Standalone\') + Name + '.exe');
end;

function PowerShellExe(): String;
begin
  Result := ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe');
end;

// Before the files go in: clean up leftovers from earlier or failed installs (if ticked). No questions, nothing of yours.
procedure CurStepChanged(CurStep: TSetupStep);
var
  R: Integer;
begin
  if (CurStep = ssInstall) and WizardIsTaskSelected('cleanold') then
  begin
    WizardForm.StatusLabel.Caption := 'Cleaning up leftovers from earlier installs...';
    ExtractTemporaryFile('SolutionCleanup.ps1');
    if Exec(PowerShellExe(), '-NoProfile -ExecutionPolicy Bypass -File "' + ExpandConstant('{tmp}\SolutionCleanup.ps1') + '" -Mode Auto',
            '', SW_HIDE, ewWaitUntilTerminated, R) then
      Log('Clean up leftovers finished, code ' + IntToStr(R))
    else
      Log('Clean up leftovers could not start: ' + SysErrorMessage(R));
  end;
end;

// Uninstall: keep a copy of the cleanup before the suite's files go, then offer it at the end.
var
  CleanupCopy: String;

procedure CurUninstallStepChanged(CurUninstallStep: TUninstallStep);
var
  R: Integer;
begin
  if CurUninstallStep = usUninstall then
  begin
    CleanupCopy := AddBackslash(GetTempDir()) + 'SolutionCleanup_after_uninstall.ps1';
    if not FileCopy(ExpandConstant('{app}\Cleanup\SolutionCleanup.ps1'), CleanupCopy, False) then CleanupCopy := '';
  end;
  if (CurUninstallStep = usPostUninstall) and (CleanupCopy <> '') and FileExists(CleanupCopy) then
  begin
    if (not UninstallSilent) and (MsgBox('The Solution Suite is removed.' + #13#10#13#10 +
        'Also clean up leftovers now? It finds old or stray plugin copies, temp files and broken entries from earlier installs, ' +
        'shows you the list first, and asks separately before touching your settings and saved data. Logs are kept.',
        mbConfirmation, MB_YESNO) = IDYES) then
      Exec(PowerShellExe(), '-NoProfile -ExecutionPolicy Bypass -File "' + CleanupCopy + '" -Mode Uninstall', '', SW_SHOW, ewWaitUntilTerminated, R);
    DeleteFile(CleanupCopy);
  end;
end;

[Messages]
SelectComponentsLabel2=Tick what you want installed, then click Install.
FinishedLabelNoIcons=The Solution Suite is installed.%n%nOpen your DAW and rescan plugins - you'll find the modules under Billet Audio Works / The Solution.
FinishedLabel=The Solution Suite is installed.%n%nOpen your DAW and rescan plugins - you'll find the modules under Billet Audio Works / The Solution.
