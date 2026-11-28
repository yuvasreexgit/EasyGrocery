@echo off
rem Starts the Expo web preview (used by the Claude browser preview).
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
if "%PORT%"=="" set "PORT=8081"
npx expo start --web --port %PORT%
