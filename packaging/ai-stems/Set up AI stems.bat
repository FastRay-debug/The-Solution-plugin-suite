@echo off
title Billet Audio Works - set up AI stems (The Crate CLEAN)
rem One time, free: makes The Crate's CLEAN stems work. Puts a private Python + Demucs (an open-source AI model, MIT licence)
rem in %LOCALAPPDATA%\Billet Audio Works\AI Stems. Needs about 6 GB free on C: and an internet connection this one time.
rem Uses your NVIDIA graphics card if you have one. Run it again any time to repair it. Nothing here costs money.
rem Everything this window shows is also saved to a numbered log ("AI stems setup log 1.txt", 2, 3...) in
rem %LOCALAPPDATA%\Billet Audio Works\Logs - kept even if you remove AI stems. Send the newest one if something goes wrong.
setlocal
set "HERE=%~dp0"
set "TARGET=%LOCALAPPDATA%\Billet Audio Works\AI Stems"
if not exist "%TARGET%" mkdir "%TARGET%"
set "LOGS=%LOCALAPPDATA%\Billet Audio Works\Logs"
if not exist "%LOGS%" mkdir "%LOGS%"
set /a N=1
:nextlog
if not exist "%LOGS%\AI stems setup log %N%.txt" goto :gotlog
set /a N+=1
goto :nextlog
:gotlog
set "LOG=%LOGS%\AI stems setup log %N%.txt"
echo ===== Set up AI stems - %DATE% %TIME% =====>> "%LOG%"
set "TEE=powershell -NoProfile -Command "$input ^| ForEach-Object { $_; Add-Content -LiteralPath '%LOG%' -Value $_ }""
echo Log file: %LOG%
echo Installing to: %TARGET%>> "%LOG%"
powershell -NoProfile -Command "Get-PSDrive -PSProvider FileSystem | Where-Object { $_.Free -ne $null } | ForEach-Object { '{0}: {1:N1} GB free' -f $_.Name, ($_.Free / 1GB) }" 2>&1 | %TEE%
powershell -NoProfile -Command "if ((Get-PSDrive C).Free -lt 6GB) { exit 1 }"
if errorlevel 1 goto :nospace

echo === 1/5  Python ===
echo === 1/5  Python ===>> "%LOG%"
call :findpy
if defined PYEXE goto :havepy
echo No Python 3.10 - 3.12 found. Installing Python 3.12 (free, from python.org through Windows' winget)...
echo No Python 3.10 - 3.12 found, trying winget>> "%LOG%"
winget install -e --id Python.Python.3.12 --scope user --silent --accept-package-agreements --accept-source-agreements 2>&1 | %TEE%
call :findpy
if not defined PYEXE goto :nopy
:havepy
echo Python: %PYEXE%>> "%LOG%"
"%PYEXE%" --version 2>&1 | %TEE%

echo === 2/5  Private Python folder (venv) ===
echo === 2/5  venv ===>> "%LOG%"
if not exist "%TARGET%\venv\Scripts\python.exe" "%PYEXE%" -m venv "%TARGET%\venv" 2>&1 | %TEE%
set "VPY=%TARGET%\venv\Scripts\python.exe"
if not exist "%VPY%" goto :fail
"%VPY%" -m pip install --no-cache-dir --upgrade pip 2>&1 | %TEE%

echo === 3/5  PyTorch (about 2.5 GB with a graphics card, 200 MB without) ===
echo === 3/5  PyTorch ===>> "%LOG%"
set "TORCHURL=https://download.pytorch.org/whl/cpu"
where nvidia-smi >nul 2>&1 && set "TORCHURL=https://download.pytorch.org/whl/cu121"
echo PyTorch from %TORCHURL%>> "%LOG%"
"%VPY%" -m pip install --no-cache-dir torch==2.5.1 torchaudio==2.5.1 --index-url %TORCHURL% 2>&1 | %TEE%
if errorlevel 1 goto :fail

echo === 4/5  Demucs ===
echo === 4/5  Demucs ===>> "%LOG%"
"%VPY%" -m pip install --no-cache-dir demucs==4.0.1 soundfile 2>&1 | %TEE%
if errorlevel 1 goto :fail
copy /y "%HERE%billet_stems.py" "%TARGET%\billet_stems.py" >nul
if not exist "%TARGET%\billet_stems.py" goto :fail
if exist "%HERE%Remove AI stems.bat" copy /y "%HERE%Remove AI stems.bat" "%TARGET%\Remove AI stems.bat" >nul

echo === 5/5  Model download (80 MB) and a test split ===
echo === 5/5  Test ===>> "%LOG%"
"%VPY%" -u "%TARGET%\billet_stems.py" --check --log "%LOG%"
if errorlevel 1 goto :fail
echo.
echo DONE. AI stems are ready: in The Crate, press Shift+S (or click FAST) to pick CLEAN.
echo DONE>> "%LOG%"
echo To remove it later: "%TARGET%\Remove AI stems.bat"
pause
exit /b 0

:findpy
set "PYEXE="
for %%V in (3.12 3.11 3.10) do if not defined PYEXE ( py -%%V -c "import sys" >nul 2>&1 && for /f "delims=" %%P in ('py -%%V -c "import sys; print(sys.executable)"') do set "PYEXE=%%P" )
if defined PYEXE exit /b 0
for /f "delims=" %%P in ('python -c "import sys; print(sys.executable if (3,10) <= sys.version_info[:2] <= (3,12) else '')" 2^>nul') do set "PYEXE=%%P"
if defined PYEXE exit /b 0
for %%D in ("%LOCALAPPDATA%\Programs\Python\Python312" "%LOCALAPPDATA%\Programs\Python\Python311" "%LOCALAPPDATA%\Programs\Python\Python310") do if not defined PYEXE if exist "%%~D\python.exe" set "PYEXE=%%~D\python.exe"
exit /b 0

:nospace
echo Not enough room: AI stems need about 6 GB free on C:. Free some space and run this again.
echo FAILED: under 6 GB free on C:>> "%LOG%"
pause
exit /b 1

:nopy
echo Couldn't find or install Python 3.12. Install it from python.org (free), then run this again.
echo FAILED: no Python>> "%LOG%"
pause
exit /b 1

:fail
echo.
echo Something went wrong - nothing in your plugins changed and FAST stems still work.
echo Send this file: %LOG%
echo FAILED>> "%LOG%"
pause
exit /b 1
