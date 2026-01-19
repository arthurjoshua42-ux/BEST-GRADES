@echo off
REM Start BEST GRADES Phonics App
REM This opens the app directly in your default browser

echo Starting BEST GRADES Phonics App...
echo.

REM Get the directory of this script
set SCRIPT_DIR=%~dp0

REM Open index.html in default browser
start "" "%SCRIPT_DIR%index.html"

echo App opened in browser!
echo.
echo Note: For enhanced ChatGPT features, see SETUP_GUIDE.md
pause
