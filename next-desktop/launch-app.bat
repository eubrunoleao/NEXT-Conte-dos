@echo off
chcp 65001 >nul
title NEXT - Plataforma de Estudos
echo ====================================
echo   NEXT - Plataforma de Estudos
echo   Versao 1.0.0 - Desktop Windows
echo ====================================
echo.

:: Diretorio do script
set SCRIPT_DIR=%~dp0
set PUBLIC_DIR=%SCRIPT_DIR%public

:: Verificar se existe o build estatico
if not exist "%PUBLIC_DIR%\index.html" (
    echo [ERRO] Build estatico nao encontrado em %PUBLIC_DIR%
    echo Rode primeiro o build: npm run build
    pause
    exit /b 1
)

:: Tentar usar Python para servir o app (melhor experiencia desktop)
where python >nul 2>&1
if %errorlevel% equ 0 (
    echo [INFO] Iniciando servidor local na porta 3000...
    cd /d "%PUBLIC_DIR%"
    start python -m http.server 3000
    timeout /t 2 >nul
    echo [INFO] Abrindo navegador...
    start "" "http://localhost:3000"
    echo.
    echo O NEXT esta rodando em: http://localhost:3000
    echo Pressione qualquer letra para encerrar o servidor.
    pause >nul
    taskkill /f /im python.exe >nul 2>&1
    exit /b 0
)

:: Se nao tiver Python, abrir o index.html diretamente no navegador
echo [INFO] Python nao encontrado. Abrindo arquivo diretamente no navegador...
start "" "%PUBLIC_DIR%\index.html"
echo.
echo O NEXT foi aberto no seu navegador.
echo Para melhor experiencia, instale o Python e rode este launcher novamente.
pause
