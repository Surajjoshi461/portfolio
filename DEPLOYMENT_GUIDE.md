# 🚀 GitHub Pages Deployment Guide

Your portfolio is ready to deploy for **FREE** on GitHub Pages!

## 📋 Prerequisites

1. ✅ GitHub account (create one at https://github.com if you don't have)
2. ✅ Git installed on your computer
3. ✅ Your portfolio code (already ready!)

---

## 🎯 Step-by-Step Deployment

### Step 1: Initialize Git Repository (if not already done)

```bash
cd d:\work\my\portfolio
git init
```

### Step 2: Create a New Repository on GitHub

1. Go to https://github.com/new
2. Repository name: **`portfolio`** (must match the name in package.json)
3. Description: "My Professional Portfolio Website"
4. Keep it **Public** (required for free GitHub Pages)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Step 3: Add Your Files to Git

```bash
# Add all files
git add .

# Commit the files
git commit -m "Initial commit: Professional portfolio website"
```

### Step 4: Connect to GitHub

Replace `Surajjoshi461` with your GitHub username if different:

```bash
# Add remote repository
git remote add origin https://github.com/Surajjoshi461/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

If prompted, enter your GitHub credentials.

### Step 5: Deploy to GitHub Pages

```bash
# This will build and deploy your site
npm run deploy
```

This command will:
- Build your portfolio (`npm run build`)
- Create/update the `gh-pages` branch
- Deploy to GitHub Pages automatically

### Step 6: Enable GitHub Pages (First Time Only)

1. Go to your repository: `https://github.com/Surajjoshi461/portfolio`
2. Click **"Settings"** tab
3. Click **"Pages"** in the left sidebar
4. Under "Source", select:
   - Branch: **`gh-pages`**
   - Folder: **`/ (root)`**
5. Click **"Save"**

### Step 7: Access Your Live Site! 🎉

Your portfolio will be live at:
```
https://surajjoshi461.github.io/portfolio/
```

⏱️ **Note**: It may take 2-5 minutes for the first deployment to complete.

---

## 🔄 How to Update Your Portfolio

Whenever you make changes:

```bash
# 1. Save your changes in the code files

# 2. Add changes to git
git add .

# 3. Commit with a message
git commit -m "Update portfolio content"

# 4. Push to GitHub
git push

# 5. Deploy the updates
npm run deploy
```

Your live site will update in 1-2 minutes!

---

## 🆓 Other Free Hosting Options

### Option 1: Vercel (Easiest!)

1. Go to https://vercel.com
2. Sign up with your GitHub account
3. Click **"New Project"**
4. Import your portfolio repository
5. Click **"Deploy"**
6. Done! You get: `https://portfolio-yourusername.vercel.app`

**Advantages:**
- Automatic deployments on every push
- Custom domain support
- Better performance
- Easier setup

### Option 2: Netlify

1. Go to https://netlify.com
2. Sign up with your GitHub account
3. Click **"Add new site" → "Import an existing project"**
4. Select your GitHub repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click **"Deploy site"**
8. Done! You get: `https://portfolio-yourusername.netlify.app`

### Option 3: Render

1. Go to https://render.com
2. Sign up with your GitHub account
3. Click **"New Static Site"**
4. Connect your GitHub repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click **"Create Static Site"**

---

## 🎨 Custom Domain (Optional)

If you want your own domain (e.g., `surajjoshi.com`):

### For GitHub Pages:
1. Buy a domain from Namecheap, GoDaddy, or Google Domains (~$10-15/year)
2. In your repository, go to Settings → Pages
3. Add your custom domain
4. Update your DNS settings (instructions provided by GitHub)

### For Vercel/Netlify:
1. Buy a domain
2. In Vercel/Netlify dashboard, go to your project settings
3. Add custom domain
4. Update DNS settings (super easy with their interface)

---

## 🐛 Troubleshooting

### Issue: "gh-pages not found" error
**Solution:**
```bash
npm install gh-pages --save-dev
```

### Issue: Changes not showing after deploy
**Solution:**
- Clear browser cache (Ctrl + Shift + R)
- Wait 2-3 minutes for deployment to complete
- Check GitHub Actions tab for deployment status

### Issue: 404 error on GitHub Pages
**Solution:**
- Check that `base: '/portfolio/'` is in vite.config.js ✅ (already done!)
- Verify repository name matches package.json homepage ✅ (already correct!)
- Make sure GitHub Pages is enabled in repository settings

### Issue: Git authentication failed
**Solution:**
Use Personal Access Token instead of password:
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select `repo` scope
4. Use token as password when pushing

---

## 📊 Deployment Summary

| Platform | URL Format | Deploy Time | Auto Deploy | Custom Domain |
|----------|-----------|-------------|-------------|---------------|
| **GitHub Pages** | username.github.io/repo | 2-5 min | ❌ Manual | ✅ Free |
| **Vercel** | project.vercel.app | 30 sec | ✅ Auto | ✅ Free |
| **Netlify** | project.netlify.app | 1 min | ✅ Auto | ✅ Free |
| **Render** | project.onrender.com | 2 min | ✅ Auto | ✅ Free |

**Recommendation:** Start with **Vercel** for the easiest experience!

---

## ✅ Pre-Deployment Checklist

Before deploying, make sure:
- ✅ Resume PDF is added to `public/Suraj_Joshi_Resume.pdf`
- ✅ All contact links work (email, phone, WhatsApp, LinkedIn, GitHub)
- ✅ Test on mobile view (use browser dev tools)
- ✅ Check for any console errors
- ✅ Test theme toggle (dark/light)
- ✅ All navigation links work

---

## 🎉 You're Ready!

Your portfolio is configured and ready to deploy. Choose your preferred platform and follow the steps above!

**Recommended Quick Start:**
1. Push code to GitHub (Steps 1-4)
2. Deploy with `npm run deploy` (Step 5)
3. Enable GitHub Pages (Step 6)
4. Share your live URL! 🚀

---

## 📧 Need Help?

If you encounter any issues:
1. Check the Troubleshooting section above
2. Google the error message
3. Ask on GitHub Discussions or Stack Overflow

**Your portfolio is production-ready and looks amazing! Time to show it to the world! 🌟**
