# Builds check-host.xpi from the extension files (store/, tools/ and README are not included).
# Archive entry names always use forward slashes (css/site.css): AMO's validator rejects
# entries like "css\site.css" ("Invalid file name in archive").
# Usage:  powershell -ExecutionPolicy Bypass -File tools\build-xpi.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'check-host.xpi'
$include = @('manifest.json', 'background.js', 'popup.html', 'popup.css', 'popup.js', 'css', 'icons', 'images')

# Validate manifest and JS syntax before packaging
node -e "JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')); console.log('manifest.json: OK')" (Join-Path $root 'manifest.json')
if ($LASTEXITCODE -ne 0) { throw 'manifest.json is not valid JSON' }
node --check (Join-Path $root 'background.js')
if ($LASTEXITCODE -ne 0) { throw 'background.js syntax error' }
node --check (Join-Path $root 'popup.js')
if ($LASTEXITCODE -ne 0) { throw 'popup.js syntax error' }

# Collect only extension files
$files = New-Object System.Collections.Generic.List[System.IO.FileInfo]
foreach ($item in $include) {
  $p = Join-Path $root $item
  if (Test-Path $p -PathType Container) {
    Get-ChildItem $p -Recurse -File | ForEach-Object { $files.Add($_) }
  } elseif (Test-Path $p -PathType Leaf) {
    $files.Add((Get-Item $p))
  } else {
    throw "Extension file not found: $item"
  }
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path $out) { Remove-Item $out -Force }
$zip = [System.IO.Compression.ZipFile]::Open($out, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($f in $files) {
    # path relative to the project root, forced to forward slashes
    $rel = $f.FullName.Substring($root.Length).TrimStart('\', '/').Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip, $f.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
} finally {
  $zip.Dispose()
}

# Verify: no backslashes in entry names, manifest.json is at the archive root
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
if ($bad -gt 0) { throw "Archive still contains $bad entries with backslashes" }
if (-not $hasManifest) { throw 'manifest.json is not at the archive root' }

Write-Host ("check-host.xpi built: {0} KB, {1} files, forward-slash paths OK, manifest.json at root OK" -f [Math]::Round((Get-Item $out).Length / 1KB), $count)
