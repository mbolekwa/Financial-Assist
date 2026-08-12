# setup-frontend.ps1
# Scaffolds an Angular frontend (FinPilot.WebApp) with Tailwind CSS.
# Run this from the repository root in PowerShell.
# Requirements: Node.js (v24+ recommended), git, internet access.

Write-Output "Starting FinPilot frontend scaffold..."

# Check for node
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "Node.js not found. Install Node.js v24+ and re-run this script: https://nodejs.org/"
    exit 1
}

# Check npm
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Error "npm not found. Ensure Node.js is installed properly."
    exit 1
}

Write-Output "Node: $(node -v); npm: $(npm -v)"

# Create Angular app using npx
Write-Output "Creating Angular app FinPilot.WebApp (this will download @angular/cli if needed)..."

npx @angular/cli@latest new FinPilot.WebApp --routing --style css --strict --skip-git
if ($LASTEXITCODE -ne 0) {
    Write-Error "Angular CLI failed. Ensure you have network access and Node.js v24+ installed."
    exit $LASTEXITCODE
}

Set-Location FinPilot.WebApp

Write-Output "Installing npm dependencies..."
npm install
if ($LASTEXITCODE -ne 0) { Write-Error "npm install failed"; exit $LASTEXITCODE }

Write-Output "Installing Tailwind CSS and PostCSS..."
npm install -D tailwindcss postcss autoprefixer
if ($LASTEXITCODE -ne 0) { Write-Error "tailwind install failed"; exit $LASTEXITCODE }

Write-Output "Initializing Tailwind config..."
npx tailwindcss init -p

# Update tailwind.config.cjs to scan Angular files
$tcPath = Join-Path (Get-Location) "tailwind.config.cjs"
if (Test-Path $tcPath) {
    $content = Get-Content $tcPath -Raw
    # Replace content array if empty or adjust conservatively
    if ($content -match "content: \[\s*\]") {
        $content = $content -replace "content: \[\s*\]", "content: ['./src/**/*.{html,ts}']"
        Set-Content $tcPath $content
    } elseif ($content -match "content:\s*\[") {
        # If content exists, ensure ./src is present
        if ($content -notmatch "src/\*\*\/*") {
            $content = $content -replace "content:\s*\[", "content: ['./src/**/*.{html,ts}',"
            Set-Content $tcPath $content
        }
    }
}

# Add Tailwind directives to src/styles.css
$styles = Join-Path (Get-Location) "src/styles.css"
if (Test-Path $styles) {
    $tailwindDirectives = "@tailwind base;`n@tailwind components;`n@tailwind utilities;`n"
    if ((Get-Content $styles -Raw) -notmatch "@tailwind base;") {
        Add-Content $styles "`n$tailwindDirectives"
    }
}

# Copy proxy.conf.json from repo root if present
$rootProxy = Join-Path (Split-Path -Parent (Get-Location)) "proxy.conf.json"
# The above path is incorrect because after Set-Location we are in FinPilot.WebApp; compute repo root by going up one
$repoRoot = (Get-Location).Parent
$repoProxy = Join-Path $repoRoot.Path "proxy.conf.json"
if (Test-Path $repoProxy) {
    Copy-Item -Force $repoProxy -Destination (Join-Path (Get-Location) "proxy.conf.json")
}

# Update package.json start script to use proxy
$pkgPath = Join-Path (Get-Location) "package.json"
if (Test-Path $pkgPath) {
    $pkg = Get-Content $pkgPath -Raw | ConvertFrom-Json
    $pkg.scripts.start = "ng serve --proxy-config proxy.conf.json"
    $pkg | ConvertTo-Json -Depth 10 | Set-Content $pkgPath
}

Write-Output "Frontend scaffold created in FinPilot.WebApp"
Write-Output "Next steps (in repo root):"
Write-Output "  cd FinPilot.WebApp"
Write-Output "  npm start"
Write-Output "This will run the dev server and use proxy.conf.json to forward /api to the backend."

Write-Output "If you want the frontend to be added to the solution or pushed to git, run those steps locally after verifying everything."