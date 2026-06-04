# GitHub Setup Guide

This guide walks you through creating a public GitHub repository for Background Remover Pro.

## Prerequisites

- GitHub account (free tier available)
- Git installed locally
- GitHub CLI (optional, but recommended)

## Option 1: Using GitHub CLI (Recommended)

### Step 1: Install GitHub CLI

If you haven't already installed GitHub CLI:

```bash
# macOS
brew install gh

# Ubuntu/Debian
sudo apt install gh

# Windows
choco install gh
```

### Step 2: Authenticate

```bash
gh auth login
```

Follow the prompts to authenticate with your GitHub account.

### Step 3: Create Repository

From the project directory:

```bash
cd /home/ubuntu/bg-remover-pro
gh repo create bg-remover-pro --public --source=. --remote=origin --push
```

This will:
- Create a public repository named `bg-remover-pro`
- Set up the remote origin
- Push all commits to GitHub

### Step 4: Verify

```bash
git remote -v
```

You should see:
```
origin  https://github.com/yourusername/bg-remover-pro.git (fetch)
origin  https://github.com/yourusername/bg-remover-pro.git (push)
```

## Option 2: Using GitHub Web Interface

### Step 1: Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Fill in the repository details:
   - **Repository name**: `bg-remover-pro`
   - **Description**: Professional AI-powered background removal web application
   - **Visibility**: Public
   - **Initialize with**: None (we'll push existing code)
3. Click "Create repository"

### Step 2: Add Remote and Push

```bash
cd /home/ubuntu/bg-remover-pro
git remote add origin https://github.com/yourusername/bg-remover-pro.git
git branch -M main
git push -u origin main
```

## Repository Configuration

### Add .gitignore

The project already includes a `.gitignore` file. Verify it contains:

```
node_modules/
dist/
.env
.env.local
.DS_Store
*.log
```

### Add Topics

On GitHub, add these topics to improve discoverability:
- `background-removal`
- `ai`
- `image-processing`
- `react`
- `typescript`
- `vercel`

### Enable Features

1. Go to repository Settings
2. Under "Features", enable:
   - Issues
   - Discussions (optional)
   - Wiki (optional)

## Collaboration Settings

### Branch Protection

1. Go to Settings → Branches
2. Add rule for `main` branch:
   - Require pull request reviews before merging
   - Require status checks to pass
   - Include administrators

### Code Owners

Create `.github/CODEOWNERS`:

```
* @yourusername
```

## Continuous Integration

### GitHub Actions

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '22'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm test
```

## Deployment Integration

### Connect to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Configure build settings
4. Deploy

Vercel will automatically deploy on every push to `main`.

## Sharing Your Project

### Share Links

- **Repository**: `https://github.com/yourusername/bg-remover-pro`
- **Live Site**: `https://bg-remover-pro.vercel.app` (after deployment)
- **Issues**: `https://github.com/yourusername/bg-remover-pro/issues`

### Social Media

Share your project:

```
Check out Background Remover Pro - a professional AI-powered background removal web app built with React, TypeScript, and Vercel. Open source and free to use!

GitHub: https://github.com/yourusername/bg-remover-pro
Live: https://bg-remover-pro.vercel.app

#OpenSource #AI #WebDevelopment #React #Vercel
```

## Maintenance

### Regular Updates

```bash
# Pull latest changes
git pull origin main

# Create feature branch
git checkout -b feature/your-feature

# Make changes and commit
git add .
git commit -m "Add your feature"

# Push and create pull request
git push origin feature/your-feature
```

### Release Management

Create releases on GitHub:

1. Go to Releases
2. Click "Create a new release"
3. Tag version (e.g., `v1.0.0`)
4. Add release notes
5. Publish

## Troubleshooting

### Authentication Issues

```bash
# Re-authenticate with GitHub
gh auth logout
gh auth login
```

### Push Rejected

```bash
# Pull latest changes first
git pull origin main

# Then push
git push origin main
```

### Remote URL Issues

```bash
# Check current remote
git remote -v

# Update remote URL
git remote set-url origin https://github.com/yourusername/bg-remover-pro.git
```

## Next Steps

1. Create your GitHub repository
2. Push the code
3. Connect to Vercel for automatic deployments
4. Share with the community
5. Encourage contributions

---

Happy sharing! Your project is now ready for the world to see.
