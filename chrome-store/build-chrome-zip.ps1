# Builds chrome-store/check-host-chrome-1.0.0.zip from the chrome/ MV3 extension folder.
# Uses forward-slash entry names and verifies manifest_version == 3 and JS syntax.
# Usage:  powershell -ExecutionPolicy Bypass -File chrome-store\build-chrome-zip.ps1
$ErrorActionPreference = 'Stop'
$storeDir = $PSScriptRoot
$root = Split-Path -Parent $storeDir
$srcDir = Join-Path $root 'chrome'
$manifestPath = Join-Path $srcDir 'manifest.json'

# Validate manifest.json and MV3 constraints
$meta = node -e "
const fs = require('fs');
const m = JSON.parse(fs.readFileSync(process.argv[1], 'utf8'));
if (m.manifest_version !== 3) throw new Error('Expected manifest_version 3, got ' + m.manifest_version);
if (!m.name || m.name.length > 45) throw new Error('Name length invalid: ' + (m.name || '').length);
if (!m.description || m.description.length > 132) throw new Error('Description > 132 chars: ' + (m.description || '').length);
if (!m.background || !m.background.service_worker) throw new Error('Missing background.service_worker');
if (!m.action || !m.action.default_popup) throw new Error('Missing action.default_popup');
if (m.browser_specific_settings) throw new Error('Remove browser_specific_settings for Chrome');
console.log(m.version);
" $manifestPath
if ($LASTEXITCODE -ne 0) { throw 'chrome/manifest.json validation failed' }
$version = $meta.Trim()

node --check (Join-Path $srcDir 'background.js')
if ($LASTEXITCODE -ne 0) { throw 'chrome/background.js syntax error' }
node --check (Join-Path $srcDir 'popup.js')
if ($LASTEXITCODE -ne 0) { throw 'chrome/popup.js syntax error' }

$out = Join-Path $storeDir ("check-host-chrome-{0}.zip" -f $version)
if (Test-Path $out) { Remove-Item $out -Force }

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$files = Get-ChildItem $srcDir -Recurse -File
$zip = [System.IO.Compression.ZipFile]::Open($out, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($f in $files) {
    $rel = $f.FullName.Substring($srcDir.Length).TrimStart('\', '/').Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip, $f.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
} finally {
  $zip.Dispose()
}

# Verify archive integrity
$read = [System.IO.Compression.ZipFile]::OpenRead($out)
try {
  $bad = 0
  $hasManifest = $false
  foreach ($e in $read.Entries) {
    if ($e.FullName.Contains('\')) { $bad++; Write-Host "BAD entry: $($e.FullName)" }
    if ($e.FullName -eq 'manifest.json') { $hasManifest = $true }
  }
  $count = $read.Entries.Count
} finally {
  $read.Dispose()
}
if ($bad -gt 0) { throw "Archive contains $bad entries with backslashes" }
if (-not $hasManifest) { throw 'manifest.json is not at archive root' }

Write-Host ("check-host-chrome-{0}.zip built: {1} KB, {2} files, MV3 OK, forward slashes OK" -f $version, [Math]::Round((Get-Item $out).Length / 1KB), $count)
