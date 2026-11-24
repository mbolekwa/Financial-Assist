Write-Output "Setting up FinPilot WebApp dependencies..."

if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "Node.js is required. Install Node.js 20.19 or newer."
    exit 1
}

if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Error "npm was not found. Ensure Node.js is installed correctly."
    exit 1
}

$webAppPath = Join-Path $PSScriptRoot "FinPilot.WebApp"
if (!(Test-Path (Join-Path $webAppPath "package.json"))) {
    Write-Error "FinPilot.WebApp/package.json is missing."
    exit 1
}

Push-Location $webAppPath
try {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Error "npm install failed."
        exit $LASTEXITCODE
    }
} finally {
    Pop-Location
}

Write-Output "Dependencies installed. Run 'npm start' from FinPilot.WebApp to launch the app."
