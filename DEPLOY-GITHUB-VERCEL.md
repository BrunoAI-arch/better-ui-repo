# 🚀 Deploy to GitHub and Vercel

## Step 1: Initialize Git Repository

```bash
cd nextjs-dashboard
git init
git add .
git commit -m "Initial commit: Next.js Dashboard project"
```

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `nextjs-dashboard` (or your preferred name)
3. Description: "Modern Next.js 14 Dashboard with TypeScript, TailwindCSS, and shadcn/ui"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 3: Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nextjs-dashboard.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 4: Deploy to Vercel

### Option A: Via Vercel Dashboard

1. Go to https://vercel.com
2. Sign in with your GitHub account
3. Click **"Add New Project"**
4. Import your `nextjs-dashboard` repository
5. Vercel will auto-detect Next.js settings
6. Click **"Deploy"**

### Option B: Via Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts to deploy.

## Step 5: Environment Variables (Optional)

If you want to use a database later:

1. In Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add: `DATABASE_URL` with your PostgreSQL connection string

## Step 6: Build Settings

Vercel will automatically:
- Detect Next.js framework
- Run `npm install`
- Run `npm run build`
- Deploy to production

## Your Project Will Be Live At:

`https://your-project-name.vercel.app`

## Continuous Deployment

Every time you push to GitHub:
- Vercel will automatically rebuild and deploy
- You'll get a preview URL for each commit
- Production deploys on `main` branch

## ✅ Done!

Your Next.js Dashboard is now:
- ✅ On GitHub
- ✅ Deployed on Vercel
- ✅ Live and accessible worldwide

