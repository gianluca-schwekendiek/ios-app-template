# Richtet einen Windows-Rechner fuer dieses Projekt ein. Mehrfach ausfuehrbar.
#   powershell -ExecutionPolicy Bypass -File scripts/setup.ps1
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

$tools = [ordered]@{
    git  = 'Git.Git'
    node = 'OpenJS.NodeJS.LTS'
    gh   = 'GitHub.cli'
}
foreach ($tool in $tools.Keys) {
    if (Get-Command $tool -ErrorAction SilentlyContinue) {
        Write-Host "[ok]   $tool"
    } else {
        Write-Host "[neu]  $tool wird installiert"
        winget install --id $tools[$tool] --exact --accept-package-agreements --accept-source-agreements
        if ($LASTEXITCODE -ne 0) { throw "$tool konnte nicht installiert werden." }
        $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' +
            [Environment]::GetEnvironmentVariable('Path', 'User')
    }
}

npm ci
if ($LASTEXITCODE -ne 0) { throw 'npm ci ist fehlgeschlagen.' }

npx playwright install webkit
if ($LASTEXITCODE -ne 0) { throw 'WebKit konnte nicht installiert werden.' }

Write-Host ''
Write-Host 'Fertig. Vorschau im Browser: npm run web'
Write-Host 'Vorschau auf dem iPhone:     npm start (QR-Code mit der Kamera scannen)'
