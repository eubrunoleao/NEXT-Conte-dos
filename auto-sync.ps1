#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Auto-sync script for NEXTappPC - commits and pushes changes every 10 minutes
#>

$repoPath = "C:\IA Local\Concurso_Build\NEXTappPC"
$logFile = "$repoPath\auto-sync.log"

function Write-Log {
    param([string]$Message)
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    "$timestamp - $Message" | Out-File -FilePath $logFile -Append -Encoding UTF8
    Write-Host "$timestamp - $Message"
}

try {
    Set-Location $repoPath
    
    # Check if there are any changes
    $status = git status --porcelain
    
    if ($status) {
        Write-Log "Mudanças detectadas, commitando e enviando..."
        
        # Add all changes
        git add -A
        
        # Commit with timestamp
        $commitMsg = "Auto-sync: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
        git commit -m $commitMsg
        
        # Push to origin (branch master)
        git push origin master 2>&1 | ForEach-Object { Write-Log $_ }
        
        Write-Log "Sync concluído com sucesso"
    } else {
        Write-Log "Nenhuma mudança detectada"
    }
}
catch {
    Write-Log "ERRO: $($_.Exception.Message)"
    exit 1
}