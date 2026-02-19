Write-Host "Starting KodNest Premium Build System Server..." -ForegroundColor Green
Write-Host ""
Write-Host "Server will be available at: http://localhost:8000/example.html" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

Set-Location $PSScriptRoot
python -m http.server 8000
