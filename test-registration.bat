@echo off
title Actinura Registration Form and Email Test
echo ========================================================
echo   Submitting Test Registration and Verifying Dual Emails
echo ========================================================
echo.

cd /d "%~dp0"
node scripts/test-registration.mjs

echo.
echo Check your CMS Dashboard at: http://localhost:5173/admin/dashboard
echo Check your Registrations table at: http://localhost:5173/admin/enquiries
echo.
pause
