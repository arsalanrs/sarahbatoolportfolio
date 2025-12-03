# Deployment Guide - GitHub & Render

## 🚀 Quick Deployment Steps

### 1. Initialize Git Repository

```bash
cd /Users/suniya/Desktop/sarahportfoliowebsite
git init
git add .
git commit -m "Initial commit - Portfolio website"
```

### 2. Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it: `sarah-portfolio` (or your choice)
4. Don't initialize with README (you already have one)
5. Click "Create repository"

### 3. Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/sarah-portfolio.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### 4. Deploy on Render

1. Go to [render.com](https://render.com) and sign up/login

2. Click **"New +"** → **"Web Service"**

3. Connect your GitHub account and select your repository

4. Configure:
   - **Name**: `sarah-portfolio`
   - **Environment**: `Node`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: Leave empty (default)
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or upgrade later)

5. Click **"Create Web Service"**

6. Render will automatically:
   - Install dependencies
   - Build your Next.js app
   - Deploy it

7. Your site will be live at: `https://sarah-portfolio.onrender.com` (or your chosen name)

## ✅ What's Included

- ✅ Complete Next.js website
- ✅ All sections: About Me, Reflection, Examinations, Algorithms
- ✅ Videos integrated
- ✅ Portfolio image
- ✅ Professional styling matching your design
- ✅ Responsive design
- ✅ Ready for production

## 🔧 Environment Variables

No environment variables needed for this project!

## 📝 Notes

- Free tier on Render spins down after 15 minutes of inactivity
- First deployment may take 5-10 minutes
- Subsequent deployments are faster
- Your site will auto-deploy when you push to GitHub

## 🎉 You're All Set!

Your portfolio website is now live and ready to share!

