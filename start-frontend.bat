@echo off
title Actinura Frontend Server
echo Starting Vite Frontend on http://localhost:5173...
cd /d "%~dp0frontend"
npm run dev
pause
