@echo off
chcp 65001 >nul
title Om Hashem - Local Preview
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed.
  echo  1. Open https://nodejs.org and download the LTS version
  echo  2. Install it, then double-click this file again.
  echo.
  start "" https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing packages for the first time - this takes 1-3 minutes...
  call npm install
  if errorlevel 1 ( echo Install failed. Check your internet connection. & pause & exit /b 1 )
)
echo.
echo  Starting... the browser will open at http://localhost:3000/ar
echo  Keep this window open. Close it to stop the site.
echo.
start "" cmd /c "timeout /t 6 >nul & start http://localhost:3000/ar"
call npm run dev
pause
