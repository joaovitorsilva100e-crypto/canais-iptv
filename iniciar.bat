@echo off
cd /d %~dp0
start powershell -NoExit -Command "node server.js"
timeout /t 2 > nul
start http://localhost:8080/lista