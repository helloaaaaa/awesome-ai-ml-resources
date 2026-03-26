# Deployment Guide

This guide explains how to deploy the Awesome AI/ML Resources site.

## Local Development

### Prerequisites
- Node.js 20 or higher
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Build for Production

### Build the site:
```bash
npm run build
```

### Test the production build:
```bash
npm run serve
```

## Docker Deployment

### Build Docker Image
```bash
docker build -t awesome-ai-ml-resources .
```

### Run Docker Container
```bash
docker run -p 80:80 awesome-ai-ml-resources
```

The site will be available at `http://localhost`

## GitHub Pages Deployment

The site is automatically deployed to GitHub Pages via GitHub Actions when pushing to main branch.

### Manual Deployment
```bash
npm run deploy
```

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci-cd.yml) includes:
1. **Build and Test**: Runs on every push and pull request
2. **Deploy to GitHub Pages**: Deploys to GitHub Pages on main branch
3. **Build and Push Docker Image**: Pushes image to GitHub Container Registry

## Environment Variables

For Docker Hub / GitHub Container Registry:
- `GITHUB_TOKEN`: Automatically provided by GitHub Actions
- No additional secrets required

## Troubleshooting

### Build Issues:
1. Clear Docusaurus cache:
```bash
npm run clear
```

2. Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Docker Issues:
1. Check Docker logs:
```bash
docker logs <container-id>
```

2. Build with no cache:
```bash
docker build --no-cache -t awesome-ai-ml-resources .
```