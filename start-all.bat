@echo off
title Actinura Tech Academy - Master Launcher
echo ========================================================
echo   Starting Actinura Tech Academy (Full-Stack)
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/2] Launching Backend Server (Port 5000)...
start "Actinura Backend [Port 5000]" cmd /k "cd /d "%~dp0backend" && echo Starting Actinura Backend API... && node src/server.js"

echo Waiting 3 seconds for Backend to initialize...
timeout /t 3 /nobreak >nul

echo [2/2] Launching Frontend Development Server (Port 5173)...
start "Actinura Frontend [Port 5173]" cmd /k "cd /d "%~dp0frontend" && echo Starting Vite Dev Server... && npm run dev"

echo Waiting 4 seconds for Frontend to become ready...
timeout /t 4 /nobreak >nul

echo.
echo ========================================================
echo   Actinura is now LIVE on Localhost!
echo   Main Website:      http://localhost:5173
echo   CMS Dashboard:     http://localhost:5173/admin/dashboard
echo   Registrations:     http://localhost:5173/admin/enquiries
echo   Backend API:       http://localhost:5000/api/health
echo ========================================================
echo.

start http://localhost:5173/

echo Press any key to exit this launcher window (servers will remain running).
pause >nul
