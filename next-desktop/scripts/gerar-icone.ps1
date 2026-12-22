# Gerador de icone .ico para o NEXT Desktop
# Requisitos: Windows com PowerShell 5.1+ e .NET Framework
# Uso: powershell -ExecutionPolicy Bypass -File scripts\gerar-icone.ps1

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$srcSvg = Join-Path $scriptDir "..\src-tauri\icons\icon.svg"
$dstIco = Join-Path $scriptDir "..\src-tauri\icons\icon.ico"

Write-Host "Gerando icone .ico para o NEXT..." -ForegroundColor Cyan

if (!(Test-Path $srcSvg)) {
    Write-Error "Arquivo SVG nao encontrado: $srcSvg"
    exit 1
}

# Criar um icone .ico usando System.Drawing (desenho programatico)
Add-Type -AssemblyName System.Drawing

$size = 256
$bitmap = New-Object System.Drawing.Bitmap $size, $size
$graphic = [System.Drawing.Graphics]::FromImage($bitmap)
$graphic.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

# Fundo escuro (#0f172a)
$bgColor = [System.Drawing.Color]::FromArgb(15, 23, 42)
$graphic.Clear($bgColor)

# Circulo azul (#3b82f6)
$accentColor = [System.Drawing.Color]::FromArgb(59, 130, 246)
$brush = New-Object System.Drawing.SolidBrush ($accentColor)
$graphic.FillEllipse($brush, 38, 38, 180, 180)

# Letra N branca
$font = New-Object System.Drawing.Font("Arial", 110, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$textBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
$textFormat = New-Object System.Drawing.StringFormat
$textFormat.Alignment = [System.Drawing.StringAlignment]::Center
$textFormat.LineAlignment = [System.Drawing.StringAlignment]::Center

$graphic.DrawString("N", $font, $textBrush, ($size/2), ($size/2), $textFormat)

# Salvar como PNG temporario
$tempPng = Join-Path $scriptDir "temp-icon.png"
$bitmap.Save($tempPng, [System.Drawing.Imaging.ImageFormat]::Png)

$graphic.Dispose()
$bitmap.Dispose()

# Converter PNG para ICO
$png = [System.Drawing.Image]::FromFile($tempPng)

# Criar arquivo ICO
$iconStream = New-Object System.IO.FileStream $dstIco, ([System.IO.FileMode]::Create)
$binaryWriter = New-Object System.IO.BinaryWriter $iconStream

# Cabecalho ICO (padrao)
$binaryWriter.Write([byte]0)   # Reserved
$binaryWriter.Write([byte]0)   # Reserved
$binaryWriter.Write([byte]1)   # Type = 1 (icon)
$binaryWriter.Write([byte]1)   # Count = 1 imagem

# Entrada do diretorio da imagem
# No formato ICO, 0 representa 256 pixels
$binaryWriter.Write([byte]0)    # Width (0 = 256 pixels)
$binaryWriter.Write([byte]0)    # Height (0 = 256 pixels)
$binaryWriter.Write([byte]0)    # Color count
$binaryWriter.Write([byte]0)    # Reserved
$binaryWriter.Write([byte]1)    # Color planes
$binaryWriter.Write([byte]32)   # Bits per pixel

$imageData = [System.IO.File]::ReadAllBytes($tempPng)
$binaryWriter.Write([int32]$imageData.Length)  # Size of image data
$binaryWriter.Write([int32]22)   # Offset to image data

# Escrever dados do PNG (ICO moderno suporta PNG embutido)
$binaryWriter.Write($imageData)

$binaryWriter.Close()
$iconStream.Close()
$png.Dispose()

# Remover temp
if (Test-Path $tempPng) { Remove-Item $tempPng }

Write-Host "Icone gerado com sucesso: $dstIco" -ForegroundColor Green
Write-Host "Tamanho: $size x $size pixels" -ForegroundColor Gray
Write-Host "" -ForegroundColor Gray
Write-Host "Voce pode substituir este icone por um .ico profissional se desejar." -ForegroundColor Gray
