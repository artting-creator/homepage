@echo off
chcp 65001 >nul
setlocal

set "PORT=8080"
set "LAN_IP="
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "$s=[System.Net.Sockets.Socket]::new(2,2,17);try{$s.Connect('192.0.2.1',1);$ip=$s.LocalEndPoint.Address.IPAddressToString;if($ip -like '192.168.*'){$ip}}catch{}finally{$s.Dispose()}"`) do set "LAN_IP=%%i"

echo ======================
echo.
echo Local http Serve (Official)
echo.
echo Local: http://127.0.0.1:%PORT%
if defined LAN_IP (
  echo LAN:   http://%LAN_IP%:%PORT%
) else (
  echo LAN:   未偵測到 192.168.* 位址，僅監聽本機
)
echo.
echo ======================
echo.
if defined LAN_IP (
  call npx serve -l tcp://127.0.0.1:%PORT% -l tcp://%LAN_IP%:%PORT% --no-clipboard
) else (
  call npx serve -l tcp://127.0.0.1:%PORT% --no-clipboard
)
pause
