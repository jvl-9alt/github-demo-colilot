# PowerShell script to run all Python server tests
# Equivalent to run-server-tests.sh

# Store initial and script directories
$INITIAL_DIR = Get-Location
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Definition

# If in scripts, client, or server, move up one directory
$current_directory = Split-Path -Leaf $INITIAL_DIR
if ($current_directory -in @('scripts', 'client', 'server')) {
    Set-Location ..
}

# Run environment setup
& "$SCRIPT_DIR/setup-env.ps1"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error running setup-env.ps1" -ForegroundColor Red
    exit 1
}

# Run Python tests
Set-Location server
. ../venv/Scripts/Activate.ps1
python -m unittest discover -s tests -p "test_*.py"
Set-Location $INITIAL_DIR
