@echo off
title Transcribe.ai Starter
echo ==========================================================
echo               Transcribe.ai Quick Starter
echo ==========================================================
echo.
echo Starting the Backend Server on http://localhost:5050...
start "Transcribe.ai Backend" cmd /k "cd backend && npm start"
echo.
echo Starting the Frontend Server on http://localhost:3000...
start "Transcribe.ai Frontend" cmd /k "cd frontend && npm start"
echo.
echo ==========================================================
echo Success: Both processes launched in separate windows!
echo Keep those command prompt windows open while using the app.
echo.
echo Tip: If you just updated the app, remember to refresh the
echo      browser page (or press Ctrl + F5) once loaded.
echo ==========================================================
pause
