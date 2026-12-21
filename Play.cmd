@echo off
cd /d "%~dp0"
if not exist "build\HungryHippos.exe" (
  echo Build this source release with build.ps1 first, or download the Windows playable ZIP from https://github.com/agammann/hungryhippos/releases/latest
  pause
  exit /b 1
)
start "" "%~dp0build\HungryHippos.exe"
