# PowerShell script to copy React app files from temp to frontend directory

# Define source and destination directories
$sourceDir = "src\temp"
$destDir = "src\frontend"

# Create destination directory if it doesn't exist
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force
}

# Copy package.json and package-lock.json
Copy-Item -Path "$sourceDir\package.json" -Destination "$destDir\package.json" -Force
Copy-Item -Path "$sourceDir\package-lock.json" -Destination "$destDir\package-lock.json" -Force

# Copy node_modules directory
if (-not (Test-Path "$destDir\node_modules")) {
    Copy-Item -Path "$sourceDir\node_modules" -Destination "$destDir\node_modules" -Recurse -Force
}

# Copy public directory (excluding files we've already created)
if (-not (Test-Path "$destDir\public")) {
    New-Item -ItemType Directory -Path "$destDir\public" -Force
}

# Copy public directory files that don't already exist in destination
Get-ChildItem -Path "$sourceDir\public" | ForEach-Object {
    $destFile = "$destDir\public\$($_.Name)"
    if (-not (Test-Path $destFile)) {
        Copy-Item -Path $_.FullName -Destination $destFile -Force
    }
}

# Copy any remaining necessary files from src directory
Get-ChildItem -Path "$sourceDir\src" -Exclude "App.js", "App.css", "index.js", "index.css" | ForEach-Object {
    $destFile = "$destDir\src\$($_.Name)"
    if (-not (Test-Path $destFile)) {
        Copy-Item -Path $_.FullName -Destination $destFile -Force -Recurse
    }
}

Write-Host "Frontend files copied successfully from $sourceDir to $destDir"