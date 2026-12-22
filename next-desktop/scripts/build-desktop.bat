@echo off
chcp 65001 >nul
title NEXT - Build Desktop
echo ====================================
echo  BUILD NEXT DESKTOP - WINDOWS
echo ====================================

:: Diretorio raiz do projeto (pasta next-desktop)
set PROJECT_DIR=%~dp0..
cd /d "%PROJECT_DIR%"

echo [INFO] Diretorio do projeto: %PROJECT_DIR%
echo.

:: Verificar se o tauri.conf.json existe
if not exist "src-tauri\tauri.conf.json" (
    echo [ERRO] tauri.conf.json nao encontrado em %PROJECT_DIR%\src-tauri
    pause
    exit /b 1
)

:: Verificar se o cargo está instalado
where cargo >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Rust (cargo) nao encontrado.
    echo Instale em: https://rustup.rs/
    pause
    exit /b 1
)

:: Verificar se o node está instalado
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao encontrado.
    echo Instale em: https://nodejs.org/
    pause
    exit /b 1
)

:: Verificar se o tauri CLI está instalado
where tauri >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Tauri CLI nao encontrado. Instalando...
    cargo install tauri-cli --version 2
)

echo [1/4] Instalando dependencias Node...
npm install
if %errorlevel% neq 0 (
    echo [ERRO] Falha no npm install
    pause
    exit /b 1
)

echo [2/4] Build do frontend estatico (Next.js export)...
npm run build
if %errorlevel% neq 0 (
    echo [ERRO] Falha no build do Next.js
    pause
    exit /b 1
)

echo [3/4] Build do aplicativo Tauri (compilacao nativa)...
cd src-tauri
cargo build --release
if %errorlevel% neq 0 (
    echo [ERRO] Falha no build do Rust
    pause
    exit /b 1
)

echo [4/4] Gerando instalador MSI...
cargo tauri build
if %errorlevel% neq 0 (
    echo [ERRO] Falha na geracao do instalador
    pause
    exit /b 1
)

echo ====================================
echo  BUILD CONCLUIDO COM SUCESSO!
echo ====================================
echo O instalador MSI esta em: src-tauri\target\release\bundle\msi\
echo.
pause
