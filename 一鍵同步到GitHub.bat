@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   正在將「多益備考平台」同步推送到 GitHub...
echo ============================================
git push -u origin main
echo.
echo 若看到 Branch 'main' set up to track 'origin/main' 或 Everything up-to-date 即代表成功！
echo 你的網頁網址：https://taco741104-lang.github.io/TOEIC/
echo.
pause
