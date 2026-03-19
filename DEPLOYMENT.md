# Deployment Guide - Smart Waste Management System

This guide covers multiple hosting options for your application.

## Option 1: Vercel (Recommended - Easiest)

**Vercel** is the easiest option with automatic deployments from Git.

### Steps:

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**:
   ```bash
   cd C:\Users\USER\CascadeProjects\smart-waste-management
   vercel
   ```
   - Follow the prompts
   - Your app will be live in ~1 minute

3. **Or Deploy via Web** (No CLI needed):
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub/GitLab/Bitbucket
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"

**Result**: You'll get a URL like `https://your-app.vercel.app`

---

## Option 2: Netlify

**Netlify** is another excellent free hosting option.

### Steps:

1. **Install Netlify CLI** (optional):
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy via CLI**:
   ```bash
   cd C:\Users\USER\CascadeProjects\smart-waste-management
   npm run build
   netlify deploy --prod
   ```

3. **Or Deploy via Web**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up
   - Drag and drop the `dist` folder (after running `npm run build`)
   - Or connect your Git repository for auto-deployments

**Result**: You'll get a URL like `https://your-app.netlify.app`

---

## Option 3: GitHub Pages

**GitHub Pages** is free and works well for static sites.

### Steps:

1. **Install gh-pages package**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json** - Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js** - Add base path:
   ```javascript
   export default defineConfig({
     base: '/smart-waste-management/',
     // ... rest of config
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**:
   - Go to your repo → Settings → Pages
   - Source: Deploy from branch `gh-pages`

**Result**: `https://yourusername.github.io/smart-waste-management/`

---

## Option 4: Render

**Render** offers free static site hosting.

### Steps:

1. Go to [render.com](https://render.com)
2. Sign up and create a "Static Site"
3. Connect your Git repository
4. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Click "Create Static Site"

**Result**: You'll get a URL like `https://your-app.onrender.com`

---

## Option 5: Firebase Hosting

**Firebase** provides fast global CDN hosting.

### Steps:

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login and initialize**:
   ```bash
   firebase login
   firebase init hosting
   ```
   - Select "Use an existing project" or create new
   - Public directory: `dist`
   - Single-page app: `Yes`
   - GitHub auto-deploy: Optional

3. **Build and deploy**:
   ```bash
   npm run build
   firebase deploy
   ```

**Result**: You'll get a URL like `https://your-app.web.app`

---

## Quick Comparison

| Platform | Free Tier | Custom Domain | Auto-Deploy | Speed | Best For |
|----------|-----------|---------------|-------------|-------|----------|
| **Vercel** | ✅ Generous | ✅ Yes | ✅ Yes | ⚡ Fast | Easiest option |
| **Netlify** | ✅ Generous | ✅ Yes | ✅ Yes | ⚡ Fast | Great features |
| **GitHub Pages** | ✅ Unlimited | ✅ Yes | ✅ Yes | 🔄 Good | Already using GitHub |
| **Render** | ✅ Limited | ✅ Yes | ✅ Yes | 🔄 Good | Simple setup |
| **Firebase** | ✅ Good | ✅ Yes | ⚠️ Manual | ⚡ Fast | Google ecosystem |

---

## Recommended: Vercel (Fastest Setup)

For the quickest deployment without any configuration:

### Method 1: Using Vercel CLI

```bash
# Install Vercel globally
npm install -g vercel

# Navigate to project
cd C:\Users\USER\CascadeProjects\smart-waste-management

# Deploy (first time)
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? (press Enter for default)
# - Directory? ./ (press Enter)
# - Override settings? No

# Your app is now live!
```

### Method 2: Using Vercel Website (No CLI)

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click "Deploy" (Vercel auto-configures everything)
5. Done! Your app is live

---

## Custom Domain Setup

After deploying to any platform:

1. Go to your hosting dashboard
2. Navigate to "Domains" or "Custom Domain"
3. Add your domain (e.g., `waste-management.yourdomain.com`)
4. Update your DNS records as instructed
5. SSL certificate is automatically provisioned

---

## Environment Variables (For Future IoT Integration)

When you connect real IoT APIs, add environment variables:

**Vercel/Netlify**:
- Dashboard → Settings → Environment Variables
- Add: `VITE_API_URL`, `VITE_API_KEY`, etc.

**In your code**:
```javascript
const API_URL = import.meta.env.VITE_API_URL;
```

---

## Continuous Deployment

All platforms support automatic deployments:

1. Connect your Git repository
2. Every push to `main` branch auto-deploys
3. Pull requests get preview URLs
4. Rollback to previous versions anytime

---

## Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Pages**: https://pages.github.com

Choose Vercel or Netlify for the easiest experience! 🚀
