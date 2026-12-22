$port = 5500
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$envFile = Join-Path $root ".env"
$configFile = Join-Path $root "scripts\supabase-config.js"

# Sync .env values into scripts/supabase-config.js if .env exists
if (Test-Path $envFile) {
    $url = ""
    $anonKey = ""
    foreach ($line in Get-Content $envFile) {
        if ($line -match '^\s*SUPABASE_URL\s*=\s*(.+)$') { $url = $matches[1].Trim().Trim('"').Trim("'") }
        if ($line -match '^\s*SUPABASE_ANON_KEY\s*=\s*(.+)$') { $anonKey = $matches[1].Trim().Trim('"').Trim("'") }
    }
    $js = @"
// Auto-generated from .env by run.ps1
window.CLASSMATE_SUPABASE_CONFIG = {
  url: "$url",
  anonKey: "$anonKey"
};
"@
    Set-Content -Path $configFile -Value $js -Encoding UTF8
}

if (Get-Command python -ErrorAction SilentlyContinue) {
    Write-Host "Starting Classmate at http://127.0.0.1:$port (Press Ctrl+C to stop)..." -ForegroundColor Green
    Start-Process "http://127.0.0.1:$port"
    python -m http.server $port --bind 127.0.0.1 --directory $root
} else {
    Write-Host "Opening Classmate directly in your default browser..." -ForegroundColor Green
    Start-Process (Join-Path $root "index.html")
}
