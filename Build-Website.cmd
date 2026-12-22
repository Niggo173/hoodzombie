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
call npm run check
if errorlevel 1 goto failed
call npm run build
if errorlevel 1 goto failed
call npm test
if errorlevel 1 goto failed
echo Fertig: ausschliesslich dist ist der Website-Build. / Only dist is deployable.
pause
exit /b 0
:failed
echo Build fehlgeschlagen. / Build failed.
pause
exit /b 1
