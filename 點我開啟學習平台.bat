@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在啟動多益互動學習平台本機伺服器 (http://localhost:8765)...
start "" "http://localhost:8765/index.html"
python -m http.server 8765
pause
