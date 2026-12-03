# Tests packaging/cleanup/SolutionCleanup.ps1 on a fake drive (run by the Windows build before the installer is made).
# Plants leftovers and look-alikes, then checks the cleanup removes exactly the leftovers and keeps everything else.
#   powershell -NoProfile -ExecutionPolicy Bypass -File tests/cleanup_test.ps1      exits 1 on any failure
$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot '..\packaging\cleanup\SolutionCleanup.ps1'
$root = Join-Path ([IO.Path]::GetTempPath()) ('solution_cleanup_test_' + [Guid]::NewGuid().ToString('N').Substring(0, 8))
function Under-TestRoot([string] $real) { Join-Path $root ($real -replace '^[A-Za-z]:\\', '') }
$CF = Under-TestRoot $(if ($env:CommonProgramW6432) { $env:CommonProgramW6432 } else { $env:CommonProgramFiles })
$PF = Under-TestRoot $(if ($env:ProgramW6432) { $env:ProgramW6432 } else { $env:ProgramFiles })
$LA = Under-TestRoot $env:LOCALAPPDATA; $TMP = Under-TestRoot $env:TEMP; $AD = Under-TestRoot $env:APPDATA
function Plant([string] $path, [string] $text) { New-Item -ItemType Directory -Force -Path (Split-Path $path) | Out-Null; Set-Content -LiteralPath $path -Value $text -NoNewline }
function Bundle([string] $dir, [string] $vendor) { Plant (Join-Path $dir ('Contents\x86_64-win\' + [IO.Path]::GetFileName($dir))) ("MZ...JUCE plugin by $vendor ...") }

# --- leftovers (must go)
Bundle (Join-Path $CF 'VST3\Fast Ray Media\The Stage.vst3') 'Fast Ray Media'
Plant  (Join-Path $CF 'CLAP\The Crate.clap') 'MZ... Billet Audio Works ...'
Bundle (Join-Path $LA 'Programs\Common\VST3\The Bridge.vst3') 'Billet Audio'
Plant  (Join-Path $PF 'Billet Audio\The Solution\Standalone\The Stage.exe') 'MZ'
Plant  (Join-Path $TMP 'BilletStems_ab12\in.wav') 'RIFF'
Plant  (Join-Path $TMP 'TheSolutionWebView2\EBWebView\Default\Cache\data_0') 'x'
$gone = @((Join-Path $CF 'VST3\Fast Ray Media\The Stage.vst3'), (Join-Path $CF 'CLAP\The Crate.clap'), (Join-Path $LA 'Programs\Common\VST3\The Bridge.vst3'),
          (Join-Path $PF 'Billet Audio'), (Join-Path $TMP 'BilletStems_ab12'), (Join-Path $TMP 'TheSolutionWebView2\EBWebView\Default\Cache'), (Join-Path $CF 'VST3\Fast Ray Media'))
# --- must stay
Bundle (Join-Path $CF 'VST3\The Solution\The Stage.vst3') 'Billet Audio Works'          # today's install
Plant  (Join-Path $CF 'CLAP\The Solution\The Crate.clap') 'MZ... Billet Audio Works ...'
Bundle (Join-Path $CF 'VST3\Other Company\The Void.vst3') 'Other Company'               # same name, not ours
Plant  (Join-Path $TMP 'TheSolutionWebView2\EBWebView\Default\Local Storage\leveldb\000003.log') 'x'
Plant  (Join-Path $LA 'Billet Audio Works\Crate\library.json') '{}'                      # his data
$big = Join-Path $LA 'Billet Audio Works\Logs\old big log.txt'; Plant $big ('x' * (6MB))  # a log over 5 MB: logs are never deleted
Plant  (Join-Path $AD 'Billet Audio Works\Settings\look_defaults.json') '{}'
$stay = @((Join-Path $CF 'VST3\The Solution\The Stage.vst3'), (Join-Path $CF 'CLAP\The Solution\The Crate.clap'), (Join-Path $CF 'VST3\Other Company\The Void.vst3'),
          (Join-Path $TMP 'TheSolutionWebView2\EBWebView\Default\Local Storage'), (Join-Path $LA 'Billet Audio Works\Crate\library.json'), $big,
          (Join-Path $AD 'Billet Audio Works\Settings\look_defaults.json'))

$fails = @()
# 1. Report changes nothing
& powershell -NoProfile -ExecutionPolicy Bypass -File $script -Mode Report -Root $root | Out-Null
foreach ($p in $gone + $stay) { if (-not (Test-Path -LiteralPath $p)) { $fails += "Report mode removed $p" } }
# 2. Auto (what the installer runs): leftovers go, everything else stays
& powershell -NoProfile -ExecutionPolicy Bypass -File $script -Mode Auto -Root $root | Out-Null
if ($LASTEXITCODE -ne 0) { $fails += "Auto mode exit code $LASTEXITCODE" }
foreach ($p in $gone) { if (Test-Path -LiteralPath $p) { $fails += "Auto mode left $p" } }
foreach ($p in $stay) { if (-not (Test-Path -LiteralPath $p)) { $fails += "Auto mode removed $p (must stay)" } }
$logs = @(Get-ChildItem -LiteralPath (Join-Path $LA 'Billet Audio Works\Logs') -Filter 'Solution cleanup log *.txt')
if ($logs.Count -ne 2) { $fails += "expected 2 numbered cleanup logs, found $($logs.Count)" }
if (-not (Select-String -LiteralPath $logs[-1].FullName -Pattern 'kept \(not ours' -Quiet)) { $fails += "the log doesn't say the other company's plugin was kept" }
# 3. Run again: nothing left
$out = & powershell -NoProfile -ExecutionPolicy Bypass -File $script -Mode Auto -Root $root
if (-not ($out -match 'Nothing left over')) { $fails += "second run still found leftovers: $($out -join ' | ')" }
# 4. Uninstall, saying yes to everything: his data goes, today's plugins and logs stay (the uninstaller removes those itself)
& powershell -NoProfile -ExecutionPolicy Bypass -File $script -Mode Uninstall -Yes -Root $root | Out-Null
if (Test-Path -LiteralPath (Join-Path $LA 'Billet Audio Works\Crate')) { $fails += 'Uninstall + yes kept the Crate data' }
if (Test-Path -LiteralPath (Join-Path $AD 'Billet Audio Works')) { $fails += 'Uninstall + yes kept the settings' }
if (-not (Test-Path -LiteralPath $big)) { $fails += 'Uninstall removed a log (logs are never deleted)' }

Remove-Item -LiteralPath $root -Recurse -Force -ErrorAction SilentlyContinue
if ($fails.Count) { Write-Host "FAIL:"; $fails | ForEach-Object { Write-Host "  $_" }; exit 1 }
Write-Host 'OK: cleanup removes old / stray copies, temp and cache files, old program folders; keeps the current install, other companies'' plugins, his data and every log'
exit 0
