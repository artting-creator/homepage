@echo off
chcp 65001 >nul

echo ======================
echo.
echo Local http Serve (Official)
echo.
echo ======================
echo.
npx serve -l tcp://127.0.0.1:8080 --no-clipboard
pause
