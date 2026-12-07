@echo off
chcp 65001 >nul
cd /d "%~dp0"
REM Admin key is generated once, saved in admin-key.txt (keep this file private).
if not exist admin-key.txt node -e "console.log(require('crypto').randomBytes(12).toString('hex'))" > admin-key.txt
set /p ADMIN_KEY=<admin-key.txt
echo.
echo  Store : http://localhost:3000
echo  Admin : http://localhost:3000/admin.html
echo  Admin key: %ADMIN_KEY%   (also saved in admin-key.txt)
echo.
node server.js
pause