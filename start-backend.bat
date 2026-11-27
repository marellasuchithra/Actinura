@echo off
title Actinura Backend API Server
echo Starting Actinura API on http://localhost:5000...
cd /d "%~dp0backend"
node src/server.js
pause
