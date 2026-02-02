
# This script initializes the git repo and pushes to GitHub
# Run this in a NEW PowerShell terminal (to ensure Git is in your PATH)

Write-Host "Checking for Git..."
if (Get-Command git -ErrorAction SilentlyContinue) {
    Write-Host "Git is installed."
} else {
    Write-Host "Git not found in this terminal session. Please restart your terminal or computer."
    exit
}

# Initialize Git
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..."
    git init
}

# Add all files
Write-Host "Adding files..."
git add .

# Commit
Write-Host "Committing files..."
git commit -m "Initial commit with Supabase integration"

# Rename branch to main
git branch -M main

# Add remote
$remoteUrl = "https://github.com/shhnsmhmmed-17/superbase.git"
Write-Host "Adding remote $remoteUrl..."
git remote remove origin 2>$null
git remote add origin $remoteUrl

# Push
Write-Host "Pushing to GitHub..."
git push -u origin main

Write-Host "Done! If prompted, please log in to GitHub."
