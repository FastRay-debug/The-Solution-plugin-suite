@echo off
title Billet Audio Works - remove AI stems
rem Cleanup: sends the AI stems helper (its private Python, PyTorch, Demucs and the model) and The Crate's saved splits
rem to the Recycle Bin. The Crate keeps working with FAST stems. Run "Set up AI stems.bat" again to bring CLEAN back.
rem Writes "cleanup log.txt" in your Temp folder (and shows where).
setlocal
set "BASE=%LOCALAPPDATA%\Billet Audio Works"
set "LOG=%TEMP%\Billet AI stems cleanup log.txt"
echo ===== Remove AI stems - %DATE% %TIME% =====>> "%LOG%"
echo Log file: %LOG%
echo This sends these to the Recycle Bin:
echo   %BASE%\AI Stems          (the helper, about 3 GB)
echo   %BASE%\Crate\Stem cache  (saved splits)
echo Close any DAW or Solution app that's open first.
set /p OK=Type Y and press Enter to go ahead:
if /i not "%OK%"=="Y" goto :cancel
set "T=%BASE%\AI Stems"
call :bin
set "T=%BASE%\Crate\Stem cache"
call :bin
echo Done. Anything still listed above as "couldn't" was in use - close it and run this again.
echo DONE>> "%LOG%"
pause
exit /b 0

:bin
if not exist "%T%" goto :binnone
powershell -NoProfile -Command "try { Add-Type -AssemblyName Microsoft.VisualBasic; [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory($env:T, 'OnlyErrorDialogs', 'SendToRecycleBin'); 'Recycled: ' + $env:T } catch { 'couldn''t remove ' + $env:T + ' - ' + $_.Exception.Message }" > "%TEMP%\billet_bin.txt" 2>&1
type "%TEMP%\billet_bin.txt"
type "%TEMP%\billet_bin.txt" >> "%LOG%"
del "%TEMP%\billet_bin.txt" >nul 2>&1
exit /b 0
:binnone
echo Not there (already gone): %T%
echo Not there: %T%>> "%LOG%"
exit /b 0

:cancel
echo Nothing removed.
echo Cancelled>> "%LOG%"
pause
exit /b 0
