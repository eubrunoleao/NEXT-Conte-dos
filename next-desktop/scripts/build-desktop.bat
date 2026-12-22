@echo off
echo ====================================
echo  BUILD NEXT DESKTOP - WINDOWS
echo ====================================

:: Verificar se estamos na pasta correta
if not exist "tauri.conf.json" (
    echo ERRO: Execute este script dentro da pasta src-tauri/ ou ajuste o caminho.
    pause
    exit /b 1
)

:: Verificar se o cargo está instalado
where cargo >nul 2>&1
if %errorlevel% neq 0 (
    echo ERRO: Rust (cargo) não encontrado. Instale em https://rustup.rs/
    pause
    exit /b 1
)

:: Verificar se o node está instalado
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ERRO: Node.js não encontrado. Instale em https://nodejs.org/
    pause
    exit /b 1
)

echo [1/4] Instalando dependências Node...
cd ..
npm install

echo [2/4] Build do frontend estático (Next.js)...
npm run build

echo [3/4] Build do aplicativo Tauri...
cd src-tauri
cargo build --release

echo [4/4] Gerando instalador...
cargo tauri build

echo ====================================
echo  BUILD CONCLUÍDO!
echo ====================================
echo O instalador .exe está em: src-tauri\target-release\bundle\msi\
echo ou na pasta installer/ do projeto.
echo ====================================
pause
