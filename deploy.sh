#!/bin/bash

# Network Support Philadelphia - Deployment Script
# This script helps deploy the website to GitHub Pages

echo "🚀 Starting deployment to GitHub Pages..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: Network Support Philadelphia website"
fi

# Check if remote origin exists
if git remote get-url origin > /dev/null 2>&1; then
    echo "Remote origin exists. Pushing to existing repository..."
else
    echo "❌ No remote repository configured!"
    echo "Please create a GitHub repository and run:"
    echo "git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo "Then run this script again."
    exit 1
fi

# Add all files
git add .

# Commit changes
echo "Creating commit..."
git commit -m "Deploy: Update Network Support Philadelphia website"

# Push to GitHub
echo "Pushing to GitHub..."
git push origin main

echo "✅ Deployment complete!"
echo ""
echo "🌐 To enable GitHub Pages:"
echo "1. Go to your repository on GitHub"
echo "2. Click Settings > Pages"
echo "3. Select 'Deploy from a branch'"
echo "4. Choose 'main' branch and '/ (root)' folder"
echo "5. Click Save"
echo ""
echo "Your site will be available at: https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/"
echo ""
echo "🔧 Don't forget to:"
echo "- Update Google Analytics ID"
echo "- Configure EmailJS settings"
echo "- Update contact information"
echo "- Change admin password"
