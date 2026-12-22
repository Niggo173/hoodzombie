@echo off
setlocal
cd /d "%~dp0"
set "ASTRO_TELEMETRY_DISABLED=1"
set "npm_config_cache=%CD%\.npm-cache"
if not exist "artifacts\tmp" mkdir "artifacts\tmp"
set "TEMP=%CD%\artifacts\tmp"
set "TMP=%CD%\artifacts\tmp"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 24 LTS wird benoetigt. / Node.js 24 LTS is required.
  pause
  exit /b 1
)
if not exist "node_modules\astro\package.json" (
  call npm ci --no-audit
  if errorlevel 1 goto failed
)
if not exist "dist\site-config.json" (
  call npm run build
  if errorlevel 1 goto failed
)
node tools\open-preview.mjs
if errorlevel 1 goto failed
exit /b 0
:failed
echo Website konnte nicht gestartet werden. / Preview could not be started.
pause
exit /b 1
