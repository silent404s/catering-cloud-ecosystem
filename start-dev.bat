@echo off
title Elisabeth's Kitchen - Local Dev Server
echo Starting Elisabeth's Kitchen Local Dev Server at http://localhost:5050 ...
start "" "http://localhost:5050"
node "%~dp0dev.cjs"
pause
