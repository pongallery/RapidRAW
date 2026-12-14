@echo off
setlocal
cd /d "%~dp0" || goto failed
echo RapidRAW Thai - Windows x64 installer build
echo This downloads dependencies and compiles the app locally.
echo No installer will run automatically.
echo.
where node.exe >nul 2>&1 || goto missing
where npm.cmd >nul 2>&1 || goto missing
where cargo.exe >nul 2>&1 || goto missing
rustc -vV | findstr /C:"host: x86_64-pc-windows-msvc" >nul || goto missing
call npm.cmd ci || goto failed
call npm.cmd run i18n:runtime-check || goto failed
call npm.cmd run typecheck || goto failed
call npm.cmd run tauri -- build --bundles nsis -- --locked || goto failed
set "bundle=%CD%\src-tauri\target\release\bundle\nsis"
if not exist "%bundle%\*.exe" goto failed
for %%F in ("%bundle%\*.exe") do (
    certutil.exe -hashfile "%%~fF" SHA256 || goto failed
)
echo Installer ready in "%bundle%"
start "" explorer.exe "%bundle%"
pause
exit /b 0

:missing
echo Install Node.js 22, Rust stable x64 MSVC, C++ Build Tools with Windows SDK and WebView2.
echo See README.md for links. Reopen this file after installation.
pause
exit /b 1

:failed
echo Build failed. Please check the error above and the prerequisites in README.md.
pause
exit /b 1
