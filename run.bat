@echo off
echo ================================
echo   AI Travel Itinerary Generator
echo   Starting application...
echo ================================

cd backend
call venv\Scripts\activate
start "FastAPI Backend" python main.py

timeout /t 3

cd ..\frontend
start index.html

echo ================================
echo   App is running!
echo   Backend : http://localhost:8000
echo   Frontend: opening in browser...
echo ================================
pause