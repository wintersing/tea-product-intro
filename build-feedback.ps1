$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ROOT = Split-Path -Parent (Split-Path -Parent $PSCommandPath)

$fnDir  = "$ROOT\cloudfunctions\feedback"
$zipPath = "$ROOT\cloudfunctions\feedback.zip"


# ── feedback.zip ──
Write-Host "[2/2] Packaging cloud function feedback..." -ForegroundColor Cyan
Compress-Archive -Path "$fnDir\index.js", "$fnDir\package.json", "$fnDir\scf_bootstrap" -DestinationPath $zipPath -Force
Write-Host "      OK: feedback.zip ready" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Green
Write-Host "  Build complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
