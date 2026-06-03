$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ROOT = Split-Path -Parent (Split-Path -Parent $PSCommandPath)

$h5Dir  = "$ROOT\H5"

Write-Host "========================================" -ForegroundColor Green
Write-Host "  Tea Shop - Build Script" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# ── data.js + md-data.js ──
Write-Host "[1/2] Building data.js and md-data.js..." -ForegroundColor Cyan
Push-Location $h5Dir
try {
    node build_md.js
    if ($LASTEXITCODE -ne 0) { throw "Build failed, exit code: $LASTEXITCODE" }
    Write-Host "      OK: data.js and md-data.js generated" -ForegroundColor Green
} finally { Pop-Location }
Write-Host ""

