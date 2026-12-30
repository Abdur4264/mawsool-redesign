@echo off
title Mawsool localhost - keep this window open
cd /d "%~dp0"

if not exist package.json (
  echo.
  echo  Please unzip the folder first: right-click the zip, choose Extract All,
  echo  then run start.bat from the extracted folder.
  echo.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed. Get the LTS version from https://nodejs.org
  echo  then run start.bat again.
  echo.
  pause
  exit /b 1
)

echo Node version:
node -v
echo Installing packages, this can take a minute the first time...
call npm install
if errorlevel 1 (
  echo.
  echo  Install failed. Send a screenshot of this window.
  pause
  exit /b 1
)

echo.
echo  Starting. Keep this window open while you view the site.
echo.
call npm run dev
echo.
echo  The server stopped. If you did not stop it, send a screenshot of this window.
pause
