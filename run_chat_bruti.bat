@echo off
echo Starting Chat'bruti...
echo.
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)
start http://localhost:5173
call npm run dev
