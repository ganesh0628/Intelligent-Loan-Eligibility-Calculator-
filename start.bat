@echo off
echo Starting Full-Stack Loan App...

:: Start MongoDB in a new window
start cmd /k "title MongoDB Database && ""D:\Downloads\bin\mongod.exe"" --dbpath backend\data"

:: Start Backend in a new window
start cmd /k "title Backend Server && cd backend && node index.js"

:: Start Frontend in a new window
start cmd /k "title Frontend Server && cd frontend && npm run dev"

echo All services are starting up in separate windows!
