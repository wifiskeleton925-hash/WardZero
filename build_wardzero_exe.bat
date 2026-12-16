@echo off
chcp 65001 >nul
echo Installing pywebview and pyinstaller for Python 3.11...
py -3.11 -m pip install pywebview pyinstaller
echo Building standalone WardZero.exe...
py -3.11 -m PyInstaller --noconfirm --onefile --windowed --name "WardZero" --add-data "WardZero_Final.html;." --add-data "wardzero_data.js;." wardzero_launcher.py
echo.
echo DONE! Your game is ready at: dist\WardZero.exe
pause
