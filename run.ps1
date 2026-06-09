# AURA.CO - MERN Startup Script
# Run this script to boot up both the backend Express API and the frontend Vite/React application.

$env:PATH = "C:\Program Files\nodejs;" + $env:PATH

Write-Host "==========================================" -ForegroundColor Gold
Write-Host "Starting MERN eCommerce Web App..." -ForegroundColor Gold
Write-Host "==========================================" -ForegroundColor Gold

# Check uploads folder
if (-not (Test-Path "server/uploads")) {
    New-Item -ItemType Directory -Force -Path "server/uploads" > $null
}

# Boot Server in a separate window
Write-Host "Launching Express API Server on http://localhost:5000..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:PATH='C:\Program Files\nodejs;'+`$env:PATH; cd server; npm run start"

# Boot Client in a separate window
Write-Host "Launching Vite/React Client on http://localhost:5173..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:PATH='C:\Program Files\nodejs;'+`$env:PATH; cd client; npm run dev"

Write-Host "`nReady! Two terminal windows have been opened for server and client logs." -ForegroundColor Gold
Write-Host "If you do not have MongoDB running, the server will automatically use the in-memory fallback database." -ForegroundColor Cyan
