<#
  The Solution Suite - clean up leftovers (Billet Audio Works)

  Finds and removes what earlier, failed or half-removed installs left behind:
    1. stops The Solution's own apps (the standalone modules, Solution Utility, Skin Editor, the AI stems helper)
    2. temp and cache files the suite makes (AI split / clip temp folders, the window caches)
    3. old or stray copies of our plugins in every usual plugin folder - VST3, CLAP, AAX, user and system - checked
       to be ours (the file itself names Billet Audio / Fast Ray Media) before anything is touched, so another
       company's plugin with a similar name is never removed. The current install (the "The Solution" folders) is kept.
    4. old program folders, broken uninstall entries and dead Start-menu shortcuts from earlier installs
  Everything goes to the Recycle Bin (registry entries are exported to the log folder first).
  Logs are never deleted, and your settings / saved data are kept unless you choose to remove them (only after an uninstall).

  Modes:
    -Mode Clean      (default) show what it found, ask Y, clean.            Start menu: "Clean up leftovers"
    -Mode Auto       no questions: only orphaned installs and temp files.   The installer, before it installs
    -Mode Uninstall  like Clean, then asks separately about your settings.  The uninstaller, after it removes the suite
    -Mode Report     only lists what it would do.
    -Root <folder>   test only: look under this folder instead of the real drive (used by the build's test).
  Log: a numbered "Solution cleanup log N.txt" in %LOCALAPPDATA%\Billet Audio Works\Logs (never deleted).
#>
param(
  [ValidateSet('Clean', 'Auto', 'Uninstall', 'Report')] [string] $Mode = 'Clean',
  [string] $Root = '',
  [switch] $Yes
)
$ErrorActionPreference = 'Continue'
$Test = $Root -ne ''

# ---- where things are (under -Root when testing)
function Get-RealOrTestPath([string] $real) { if ($Test) { return Join-Path $Root ($real -replace '^[A-Za-z]:\\', '' -replace '%', '') } return $real }
$CommonFiles = Get-RealOrTestPath $env:CommonProgramFiles
if (-not $Test -and ${env:CommonProgramW6432}) { $CommonFiles = ${env:CommonProgramW6432} }
$ProgramFiles = Get-RealOrTestPath $(if (${env:ProgramW6432}) { ${env:ProgramW6432} } else { $env:ProgramFiles })
$LocalApp = Get-RealOrTestPath $env:LOCALAPPDATA
$ProgramData = Get-RealOrTestPath $env:ProgramData
$Temp = Get-RealOrTestPath $env:TEMP
$StartMenus = @((Get-RealOrTestPath "$env:ProgramData\Microsoft\Windows\Start Menu\Programs"), (Get-RealOrTestPath "$env:APPDATA\Microsoft\Windows\Start Menu\Programs"))

$Names = @('The Bunker', 'The Stage', 'The Land', 'The Loft', 'The Orbit', 'The Bridge', 'The Void', 'The Anchor', 'The Aether',
           'The Mosaic', 'Innerspace', 'The Matrix', 'The Scope', 'The Crate', 'The Pit Wall')
$Ours = @('Billet Audio', 'Fast Ray Media')          # "Billet Audio" also matches "Billet Audio Works"
$Current = @('The Solution')                          # today's install folders: never touched

# ---- log (numbered, never deleted)
$LogDir = Join-Path $LocalApp 'Billet Audio Works\Logs'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$n = 1; while (Test-Path (Join-Path $LogDir "Solution cleanup log $n.txt")) { $n++ }
$Log = Join-Path $LogDir "Solution cleanup log $n.txt"
function Say([string] $s, [string] $color = '') {
  $line = (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + '  ' + $s
  Add-Content -LiteralPath $Log -Value $line
  if ($Mode -ne 'Auto') { if ($color) { Write-Host $s -ForegroundColor $color } else { Write-Host $s } } else { Write-Output $s }
}
Say "===== The Solution - clean up leftovers ($Mode) ====="
Say "Log: $Log"

# ---- admin needed for Program Files; ask Windows once (not when the installer already runs us elevated)
if (-not $Test -and $Mode -ne 'Report') {
  $admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  if (-not $admin) {
    Say 'Asking Windows for permission (plugin folders are in Program Files)...'
    Start-Process powershell -Verb RunAs -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$PSCommandPath`"", '-Mode', $Mode)
    exit 0
  }
}

# ---- is this plugin file really ours? (the binary names our company)
function Test-Ours([string] $path) {
  $files = if (Test-Path -LiteralPath $path -PathType Container) {
    Get-ChildItem -LiteralPath $path -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -in '.vst3', '.clap', '.aaxplugin', '.dll', '.json', '.plist' -or $_.Name -eq 'moduleinfo.json' }
  } else { @(Get-Item -LiteralPath $path -ErrorAction SilentlyContinue) }
  foreach ($f in $files) {
    if (-not $f) { continue }
    try {
      $len = [Math]::Min($f.Length, 64MB)
      $fs = [IO.File]::OpenRead($f.FullName); $buf = New-Object byte[] $len; [void]$fs.Read($buf, 0, $len); $fs.Close()
      $txt = [Text.Encoding]::ASCII.GetString($buf)
      foreach ($o in $Ours) { if ($txt.Contains($o)) { return $true } }
      $u16 = [Text.Encoding]::Unicode.GetString($buf)
      foreach ($o in $Ours) { if ($u16.Contains($o)) { return $true } }
    } catch { }
  }
  return $false
}

$Found = New-Object System.Collections.ArrayList     # @{ Kind; Path; Why }
function Add-Found($kind, $path, $why) { [void]$Found.Add([pscustomobject]@{ Kind = $kind; Path = $path; Why = $why }) }

# ---- 1. running apps
$Procs = @()
if (-not $Test) {
  $exe = $Names + @('Solution Utility', 'Skin Editor', 'The Solution Skin Editor')
  $Procs = @(Get-Process -ErrorAction SilentlyContinue | Where-Object { $exe -contains $_.ProcessName })
  $Procs += @(Get-CimInstance Win32_Process -Filter "Name='python.exe'" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like '*billet_stems.py*' } |
              ForEach-Object { Get-Process -Id $_.ProcessId -ErrorAction SilentlyContinue })
}

# ---- 2. temp and cache files the suite makes
foreach ($pat in @('BilletStems_*', 'BilletCrateClips', 'billet_*_bin.txt')) {
  Get-ChildItem -LiteralPath $Temp -Filter $pat -Force -ErrorAction SilentlyContinue | ForEach-Object { Add-Found 'temp' $_.FullName 'temp files from an AI split or a promo clip' }
}
foreach ($wv in @('TheSolutionWebView2', 'BilletSkinEditorWebView2')) {
  foreach ($c in @('EBWebView\Default\Cache', 'EBWebView\Default\Code Cache', 'EBWebView\Default\GPUCache', 'EBWebView\ShaderCache', 'EBWebView\GrShaderCache')) {
    $p = Join-Path (Join-Path $Temp $wv) $c
    if (Test-Path -LiteralPath $p) { Add-Found 'temp' $p 'window cache (rebuilt automatically)' }
  }
}

# ---- 3. old / stray plugin copies (everywhere plugins usually live, except today's "The Solution" folders)
$PluginRoots = @(
  @{ Ext = '.vst3';      Dirs = @((Join-Path $CommonFiles 'VST3'), (Join-Path $LocalApp 'Programs\Common\VST3'), (Join-Path $ProgramFiles 'VST3'), (Join-Path $ProgramFiles 'Steinberg\VSTPlugins'), (Join-Path $ProgramFiles 'VSTPlugins'), (Get-RealOrTestPath 'C:\VST3')) },
  @{ Ext = '.clap';      Dirs = @((Join-Path $CommonFiles 'CLAP'), (Join-Path $LocalApp 'Programs\Common\CLAP')) },
  @{ Ext = '.aaxplugin'; Dirs = @((Join-Path $CommonFiles 'Avid\Audio\Plug-Ins')) }
)
foreach ($r in $PluginRoots) {
  foreach ($d in $r.Dirs) {
    if (-not (Test-Path -LiteralPath $d)) { continue }
    Get-ChildItem -LiteralPath $d -Recurse -Depth 3 -Force -ErrorAction SilentlyContinue |
      Where-Object { $_.Name -like "*$($r.Ext)" -and ($Names -contains [IO.Path]::GetFileNameWithoutExtension($_.Name)) } |
      Where-Object { $full = $_.FullName; -not ($Current | Where-Object { $full -like "*\$_\*" }) } |
      Where-Object { $full = $_.FullName; -not ($Found | Where-Object { $full -like ($_.Path + '\*') }) } |
      ForEach-Object {
        if (Test-Ours $_.FullName) { Add-Found 'plugin' $_.FullName 'an old or stray copy of our plugin (a DAW can list it instead of the new one)' }
        else { Say "  kept (not ours, only the same name): $($_.FullName)" }
      }
  }
}

# ---- 4. old program folders, empty old company folders, broken uninstall entries, dead shortcuts
foreach ($old in @((Join-Path $ProgramFiles 'Billet Audio\The Solution'), (Join-Path $ProgramFiles 'Fast Ray Media'))) {
  if (Test-Path -LiteralPath $old) { Add-Found 'folder' $old 'program folder from before the Billet Audio Works name' }
}
$Uninst = @()
if (-not $Test) {
  foreach ($hive in @('HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall', 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall', 'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall')) {
    Get-ChildItem $hive -ErrorAction SilentlyContinue | ForEach-Object {
      $k = Get-ItemProperty $_.PSPath -ErrorAction SilentlyContinue
      if (-not $k) { return }
      $mine = ($k.DisplayName -like 'The Solution*') -or ($Ours | Where-Object { "$($k.Publisher)" -like "$_*" })
      if (-not $mine) { return }
      $exe = "$($k.UninstallString)" -replace '^"([^"]+)".*$', '$1' -replace '^(\S+\.exe).*$', '$1'
      if ($exe -and [IO.Path]::IsPathRooted($exe) -and -not (Test-Path -LiteralPath $exe)) { $Uninst += $_; Add-Found 'registry' $_.Name "uninstall entry '$($k.DisplayName)' whose uninstaller is gone" }
    }
  }
}
# The Pit Wall right-click menu entries whose app is gone (failed install, or a copy deleted by hand)
if (-not $Test) {
  foreach ($root in @('HKLM:\SOFTWARE\Classes\SystemFileAssociations', 'HKCU:\SOFTWARE\Classes\SystemFileAssociations')) {
    Get-ChildItem $root -ErrorAction SilentlyContinue | ForEach-Object {
      $pw = Join-Path $_.PSPath 'shell\BilletPitWall'
      if (-not (Test-Path $pw)) { return }
      $cmd = (Get-ItemProperty (Join-Path $pw 'shell\1_18\command') -ErrorAction SilentlyContinue).'(default)'
      $exe = "$cmd" -replace '^"([^"]+)".*$', '$1'
      if (-not $exe -or -not (Test-Path -LiteralPath $exe) -or $Mode -eq 'Uninstall') {
        Add-Found 'registry' ((Get-Item $pw).Name) "The Pit Wall right-click menu entry whose app is gone"
      }
    }
  }
}
foreach ($sm in $StartMenus) {
  foreach ($g in @('Fast Ray Media', 'Billet Audio', 'Billet Audio Works', 'The Solution')) {
    $dir = Join-Path $sm $g
    if (-not (Test-Path -LiteralPath $dir)) { continue }
    Get-ChildItem -LiteralPath $dir -Recurse -Filter *.lnk -ErrorAction SilentlyContinue | ForEach-Object {
      $t = $null
      try { $t = (New-Object -ComObject WScript.Shell).CreateShortcut($_.FullName).TargetPath } catch { }
      if ($t -and -not (Test-Path -LiteralPath $t)) { Add-Found 'shortcut' $_.FullName "shortcut to a program that's gone ($t)" }
    }
  }
}

# ---- what it found
$big = @(Get-ChildItem -LiteralPath $LogDir -Filter *.txt -ErrorAction SilentlyContinue | Where-Object { $_.Length -gt 5MB })
Say ''
if ($Procs.Count) { Say "Running now: $(($Procs | ForEach-Object { $_.ProcessName } | Sort-Object -Unique) -join ', ')" 'Yellow' }
if (-not $Found.Count) { Say 'Nothing left over - all clean.' 'Green' }
else {
  Say "Found $($Found.Count) leftover(s):" 'Yellow'
  $Found | ForEach-Object { Say "  [$($_.Kind)] $($_.Path)   - $($_.Why)" }
}
foreach ($b in $big) { Say "  (kept: log over 5 MB - logs are never deleted: $($b.FullName))" }

# ---- remove
function Remove-ToBin([string] $path) {
  if ($Test) { Remove-Item -LiteralPath $path -Recurse -Force -ErrorAction Stop; return }
  Add-Type -AssemblyName Microsoft.VisualBasic
  if (Test-Path -LiteralPath $path -PathType Container) { [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory($path, 'OnlyErrorDialogs', 'SendToRecycleBin') }
  else { [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile($path, 'OnlyErrorDialogs', 'SendToRecycleBin') }
}
$go = $false
if ($Mode -eq 'Report') { Say 'Report only - nothing changed.' }
elseif ($Mode -eq 'Auto' -or $Yes) { $go = $true }
elseif ($Found.Count -or $Procs.Count) { $go = (Read-Host "`nType Y and press Enter to clean these up (they go to the Recycle Bin)") -match '^[Yy]' }

$removed = 0; $failed = 0
if ($go) {
  if ($Mode -ne 'Auto') { foreach ($p in $Procs) { try { Stop-Process -Id $p.Id -Force -ErrorAction Stop; Say "  stopped $($p.ProcessName)" } catch { Say "  couldn't stop $($p.ProcessName): $($_.Exception.Message)" 'Red' } } }
  foreach ($f in $Found) {
    if ($Mode -eq 'Auto' -and $f.Kind -eq 'shortcut') { continue }      # the installer leaves shortcuts to you
    try {
      if ($f.Kind -eq 'registry') {
        $file = Join-Path $LogDir ("uninstall entry backup $n " + ($f.Path -split '\\')[-1] + '.reg')
        & reg.exe export $f.Path $file /y | Out-Null
        Remove-Item -LiteralPath ('Registry::' + $f.Path) -Recurse -Force -ErrorAction Stop
        Say "  removed $($f.Path) (backup: $file)"
      } else { Remove-ToBin $f.Path; Say "  removed $($f.Path)" }
      $removed++
    } catch { $failed++; Say "  COULDN'T REMOVE $($f.Path): $($_.Exception.Message)  (close any DAW / plugin window and run this again)" 'Red' }
  }
  # old company folders left empty
  foreach ($e in @((Join-Path $CommonFiles 'VST3\Fast Ray Media'), (Join-Path $CommonFiles 'CLAP\Fast Ray Media'), (Join-Path $ProgramFiles 'Billet Audio'))) {
    if ((Test-Path -LiteralPath $e) -and -not (Get-ChildItem -LiteralPath $e -Force -ErrorAction SilentlyContinue)) { Remove-Item -LiteralPath $e -Force -ErrorAction SilentlyContinue; Say "  removed empty folder $e" }
  }
}

# ---- after an uninstall: your settings and saved data (asked separately; kept unless you say so)
if ($Mode -eq 'Uninstall') {
  $data = @(@((Join-Path $LocalApp 'Billet Audio Works\AI Stems'), (Join-Path $LocalApp 'Billet Audio Works\Crate'), (Join-Path $LocalApp 'Billet Audio Works\3D'),
            (Join-Path $ProgramData 'Billet Audio Works\The Solution'), (Join-Path $ProgramData 'Billet Audio\The Solution')) | Where-Object { Test-Path -LiteralPath $_ })
  $data += @(Get-ChildItem -Path (Join-Path (Get-RealOrTestPath $env:APPDATA) 'Billet Audio*') -Directory -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName })
  if ($data.Count) {
    Say ''; Say 'Your settings and saved data are still here (presets, The Crate library and saved splits, AI stems, 3D models):' 'Yellow'
    $data | ForEach-Object { Say "  $_" }
    $wipe = $Yes -or ((Read-Host 'Remove these too? Type Y to send them to the Recycle Bin, or just press Enter to keep them') -match '^[Yy]')
    if ($wipe) { foreach ($d in $data) { try { Remove-ToBin $d; Say "  removed $d" } catch { Say "  COULDN'T REMOVE ${d}: $($_.Exception.Message)" 'Red' } } }
    else { Say '  kept.' }
  }
  Say ('Logs are kept in: ' + $LogDir)
}

Say ''
Say "Done: $removed removed, $failed couldn't be removed. Log: $Log" $(if ($failed) { 'Red' } else { 'Green' })
if ($Mode -in 'Clean', 'Uninstall' -and -not $Yes -and -not $Test) { Read-Host 'Press Enter to close' | Out-Null }
exit $(if ($failed) { 1 } else { 0 })
