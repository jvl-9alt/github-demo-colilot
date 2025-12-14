# PowerShell script to start Flask API and Astro/Svelte client on Windows
# Equivalent to start-app.sh
#
# - Ensures environment setup
# - Starts backend and frontend servers
# - Handles process cleanup on exit

# Store initial and script directories
$INITIAL_DIR = Get-Location
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Definition

# If in scripts, client, or server, move up one directory
$current_directory = Split-Path -Leaf $INITIAL_DIR
if ($current_directory -in @('scripts', 'client', 'server')) {
    Set-Location ..
}

Write-Host "Starting API (Flask) server..." -ForegroundColor Green

# Run environment setup script
& "$SCRIPT_DIR/setup-env.ps1"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error running setup-env.ps1" -ForegroundColor Red
    exit 1
}

# Start Flask server
Set-Location server
$env:FLASK_DEBUG = "1"
$env:FLASK_PORT = "5100"

# Activate virtual environment and use its Python
$rootDir = Split-Path $PWD -Parent
. "$rootDir\venv\Scripts\Activate.ps1"

# Use the virtual environment's Python executable directly
$pythonExe = Join-Path $rootDir "venv\Scripts\python.exe"
$appPath = Join-Path $PWD 'app.py'

# Start Python process with proper environment
$serverProcess = Start-Process $pythonExe -ArgumentList $appPath -NoNewWindow -PassThru -WorkingDirectory $PWD

# Start Astro/Svelte client
Set-Location ../client
Write-Host "Starting client (Astro)..." -ForegroundColor Green
npm install
npm run dev 
#$clientProcess = Start-Process npm -NoNewWindow -PassThru -WorkingDirectory $PWD -ArgumentList 'run', 'dev' 

Start-Sleep -Seconds 5

Write-Host "`nServer (Flask) running at: http://localhost:5100" -ForegroundColor Green
Write-Host "Client (Astro) server running at: http://localhost:4321`n" -ForegroundColor Green
Write-Host "Ctrl-C to stop the servers"

# Cleanup function
function Cleanup {
    Write-Host "Shutting down servers..." -ForegroundColor Yellow
    if ($serverProcess -and !$serverProcess.HasExited) {
        Stop-Process -Id $serverProcess.Id -Force
    }
    if ($clientProcess -and !$clientProcess.HasExited) {
        Stop-Process -Id $clientProcess.Id -Force
    }
    Set-Location $INITIAL_DIR
    exit 0
}

# Trap Ctrl-C and exit
$null = Register-EngineEvent PowerShell.Exiting -Action { Cleanup }
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
} finally {
    Cleanup
}
