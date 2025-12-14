# PowerShell script to set up Python and Node environments
# Equivalent to setup-env.sh

# Store initial and script directories
$INITIAL_DIR = Get-Location
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Definition

# If in scripts, client, or server, move up one directory
$current_directory = Split-Path -Leaf $INITIAL_DIR
if ($current_directory -in @('scripts', 'client', 'server')) {
    Set-Location ..
}

# Python virtual environment setup
if (-Not (Test-Path "venv/Scripts/Activate.ps1")) {
    Write-Host "Creating Python virtual environment..." -ForegroundColor Green
    python -m venv venv
}

. ./venv/Scripts/Activate.ps1
pip install --upgrade pip
pip install -r server/requirements.txt

# Node.js dependencies for client
Set-Location client
if (-Not (Test-Path "node_modules")) {
    Write-Host "Installing Node.js dependencies..." -ForegroundColor Green
    npm install
}
Set-Location $INITIAL_DIR
