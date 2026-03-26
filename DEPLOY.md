# Deployment Guide

This document describes how to develop, build, and deploy the Awesome AI/ML Resources documentation site.

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Docker (optional, for containerized deployment)

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

This will start a local development server at `http://localhost:3000` and open the site in your browser.

### 3. Build for Production

```bash
npm run build
```

This generates static content into the `build` directory.

### 4. Serve Production Build Locally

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

The site will be available at `http://localhost`.

### Using Docker Compose (Optional)

Create a `docker-compose.yml` file:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
```

Run with:

```bash
docker-compose up -d
```

## GitHub Pages Deployment

The project is configured for automatic deployment to GitHub Pages via GitHub Actions.

### Manual Deployment

1. Go to repository Settings > Pages
2. Set Source to "GitHub Actions"
3. Push to the `main` branch to trigger deployment

The site will be available at: `https://armankhondker.github.io/awesome-ai-ml-resources/`

## GitHub Container Registry

Docker images are automatically built and pushed to GitHub Container Registry.

### Pull the Image

```bash
docker pull ghcr.io/armankhondker/awesome-ai-ml-resources:latest
```

### Run the Pulled Image

```bash
docker run -p 80:80 ghcr.io/armankhondker/awesome-ai-ml-resources:latest
```

## CI/CD Pipeline

The project includes a GitHub Actions workflow (`.github/workflows/ci-cd.yml`) that:

1. **CI (Continuous Integration)**:
   - Triggers on push to `main` and pull requests
   - Installs dependencies
   - Builds the site
   - Uploads build artifacts

2. **CD (Continuous Deployment)**:
   - Deploys to GitHub Pages on successful CI (main branch only)
   - Builds and pushes Docker image to GitHub Container Registry

## Project Structure

```
awesome-ai-ml-resources/
├── docs/                    # Documentation pages
│   ├── introduction.md      # Main content
│   ├── books.md
│   ├── projects.md
│   ├── interviews.md
│   └── newsletters.md
├── src/
│   ├── components/          # React components
│   ├── css/                 # Custom styles
│   └── pages/               # Page components
├── static/
│   └── img/                 # Static images
├── docusaurus.config.js     # Docusaurus configuration
├── sidebars.js              # Sidebar configuration
├── package.json             # Dependencies and scripts
├── Dockerfile               # Docker configuration
├── nginx.conf               # Nginx configuration
└── .github/
    └── workflows/
        └── ci-cd.yml        # CI/CD pipeline
```

## Customization

### Update Site Configuration

Edit `docusaurus.config.js` to modify:
- Site title and tagline
- URL and base path
- Navigation bar items
- Footer links

### Add New Documentation

1. Create a new `.md` file in the `docs/` directory
2. Add the document to `sidebars.js`

### Update Styles

Edit `src/css/custom.css` to customize the site appearance.

## Troubleshooting

### Build Fails

1. Clear the Docusaurus cache:
   ```bash
   npm run clear
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### Docker Build Issues

Ensure Docker has sufficient memory allocated (at least 4GB recommended for Node.js builds).

### GitHub Pages 404 Error

Verify the `baseUrl` in `docusaurus.config.js` matches your repository name: `/awesome-ai-ml-resources/`
