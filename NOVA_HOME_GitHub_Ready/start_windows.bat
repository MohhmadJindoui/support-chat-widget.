@echo off
chcp 65001 >nul
cd /d "%~dp0"
start "NOVA HOME local server" cmd /k "py -3 -m http.server 8000"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8000/index.html"
start "" "http://localhost:8000/admin/index.html"
echo If the pages do not load, make sure Python 3 is installed and port 8000 is free.
pause
