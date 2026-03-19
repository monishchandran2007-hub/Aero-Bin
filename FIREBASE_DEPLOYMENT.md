# Firebase Hosting Deployment Guide

## Step-by-Step Instructions for Google Firebase (Free)

### Prerequisites
- Google account
- Node.js installed (you already have this)

---

## Step 1: Install Firebase CLI

Open PowerShell/Command Prompt and run:

```bash
npm install -g firebase-tools
```

---

## Step 2: Login to Firebase

```bash
firebase login
```

This will open your browser. Sign in with your Google account.

---

## Step 3: Navigate to Your Project

```bash
cd C:\Users\USER\CascadeProjects\smart-waste-management
```

---

## Step 4: Initialize Firebase

```bash
firebase init hosting
```

You'll be asked several questions:

1. **"Are you ready to proceed?"** → Press `Y` and Enter

2. **"Please select an option:"** → Choose `Create a new project`
   - Or select an existing project if you have one

3. **"What do you want to use as your public directory?"** → Type: `dist`

4. **"Configure as a single-page app?"** → Type: `y` (Yes)

5. **"Set up automatic builds with GitHub?"** → Type: `n` (No, for now)

6. **"File dist/index.html already exists. Overwrite?"** → Type: `n` (No)

---

## Step 5: Build Your Project

```bash
npm install
npm run build
```

This creates the `dist` folder with your production files.

---

## Step 6: Deploy to Firebase

```bash
firebase deploy
```

Wait for deployment to complete (usually 30-60 seconds).

---

## Step 7: Access Your Live Site

After deployment, you'll see:

```
✔  Deploy complete!

Hosting URL: https://your-project-id.web.app
```

**Your app is now live!** 🎉

---

## Quick Commands Reference

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy

# View your live site
firebase open hosting:site

# Check deployment status
firebase hosting:channel:list
```

---

## Updating Your Site

Whenever you make changes:

```bash
npm run build
firebase deploy
```

---

## Custom Domain (Optional)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Hosting → Add custom domain
4. Follow the instructions to connect your domain

---

## Troubleshooting

**Error: "Firebase CLI not found"**
- Restart your terminal after installing Firebase CLI
- Or use: `npx firebase-tools` instead of `firebase`

**Error: "Not authorized"**
- Run: `firebase logout`
- Then: `firebase login`

**Error: "dist folder not found"**
- Make sure you ran: `npm run build`

---

## Free Tier Limits

Firebase free tier includes:
- ✅ 10 GB storage
- ✅ 360 MB/day data transfer
- ✅ Custom domain
- ✅ SSL certificate
- ✅ Global CDN

This is more than enough for your waste management app!
