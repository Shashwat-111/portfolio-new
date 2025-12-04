# Vercel Deployment Guide

This guide will help you deploy your portfolio to Vercel and replace your existing portfolio.

## Prerequisites

1. A Vercel account (sign up at https://vercel.com if needed)
2. Your GitHub repository connected to Vercel
3. Environment variables set up (see below)

## Step 1: Push to GitHub

If you haven't already, push this repository to GitHub:

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

## Step 2: Connect to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Vite framework and use settings from `vercel.json` (for API routes and rewrites)

## Step 3: Configure Environment Variables

In your Vercel project settings, add these environment variables:

### Required (for contact form emails):
- `RESEND_API_KEY` - Your Resend API key (get one at https://resend.com)
- `NOTIFICATION_EMAIL` - Email address to receive contact form submissions (defaults to shashwatdubey111@gmail.com if not set)

### Optional:
- You can skip `RESEND_API_KEY` if you don't want email notifications (form will still work)

**To add environment variables:**
1. Go to your project in Vercel Dashboard
2. Click **Settings** → **Environment Variables**
3. Add each variable for **Production**, **Preview**, and **Development** environments
4. Click **Save**

## Step 4: Deploy

1. After connecting the repository, Vercel will automatically start deploying
2. Wait for the build to complete
3. Your site will be live at a URL like: `your-project.vercel.app`

## Step 5: Replace Your Existing Portfolio

If you already have a portfolio hosted on Vercel:

### Option A: Update Existing Project (Recommended)
1. Go to your existing Vercel project
2. Click **Settings** → **Git**
3. Update the connected repository to point to this new repository
4. Redeploy

### Option B: Use Custom Domain
1. In your new Vercel project, go to **Settings** → **Domains**
2. Add your custom domain (e.g., `yourname.com`)
3. Follow the DNS configuration instructions
4. Once DNS is configured, your new portfolio will be live on your domain

### Option C: Delete Old Project
1. Delete your old Vercel project
2. Use the same project name for the new one, or
3. Update your custom domain to point to the new project

## Project Structure

```
├── api/              # Vercel serverless functions
│   ├── contact.ts    # Contact form handler
│   └── health.ts     # Health check endpoint
├── client/           # React frontend
├── shared/           # Shared schemas
├── vercel.json       # Vercel configuration
└── package.json      # Dependencies
```

## API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check

## Build Configuration

- **Build Command**: `npm run build` (auto-detected by Vercel)
- **Output Directory**: `dist` (configured in `vercel.json`)
- **Framework**: Vite (auto-detected by Vercel)
- **API Routes**: Serverless functions in `/api` directory (auto-detected by Vercel)

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify `vercel.json` configuration
- Check build logs in Vercel dashboard

### Contact Form Not Working
- Verify `RESEND_API_KEY` is set in environment variables
- Check Vercel function logs for errors
- Ensure email is valid in `NOTIFICATION_EMAIL`

### 404 Errors
- Verify `vercel.json` rewrites are correct
- Check that `dist/index.html` exists after build

## Local Development

To test locally before deploying:

```bash
npm install
npm run dev
```

The contact form will work locally, but emails will only send if `RESEND_API_KEY` is set in a `.env` file.

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Set up environment variables
3. ✅ Test contact form
4. ✅ Configure custom domain (if needed)
5. ✅ Update any external links pointing to your old portfolio

