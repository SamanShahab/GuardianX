@echo off
setlocal
cd /d "%~dp0"
echo ========================================
echo GuardianX - dependency setup
echo ========================================
echo.
echo Installing frontend dependencies...
cd /d "%~dp0frontend"
call npm install
if errorlevel 1 goto failed

echo.
echo Installing backend dependencies...
cd /d "%~dp0backend"
call npm install
if errorlevel 1 goto failed

echo.
echo Dependencies installed successfully.
echo Next: copy backend\.env.example to backend\.env and configure MongoDB and JWT_SECRET.
echo Then run: cd backend ^&^& npm run seed:admin
echo Then start backend: npm run dev
echo Start frontend in another terminal: cd frontend ^&^& npm run dev
pause
exit /b 0
:failed
echo.
echo Installation failed. Check your internet connection and Node.js/npm installation.
pause
exit /b 1
