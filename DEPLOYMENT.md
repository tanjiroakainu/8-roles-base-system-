# Deployment Guide for The Official Publication

**Developer:** Raminder Jangao - Fullstack Developer

This guide covers the complete deployment process for The Official Publication CMS to Vercel.

## Pre-Deployment Checklist

Before deploying, ensure you have:

- ✅ All code committed to Git
- ✅ `vercel.json` configured (already included)
- ✅ `.vercelignore` configured (already included)
- ✅ `package.json` dependencies up to date
- ✅ Build tested locally (`npm run build`)
- ✅ No console errors in production build
- ✅ Environment variables identified (if any)

## Deployment Methods

### Method 1: Vercel CLI (Recommended for First Deploy)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```
This will open your browser for authentication.

#### Step 3: Deploy to Preview
```bash
vercel
```
Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N** (for first deploy)
- What's your project's name? `official-publication` or your preferred name
- In which directory is your code located? `./`
- Want to override the settings? **N**

#### Step 4: Deploy to Production
Once preview looks good:
```bash
vercel --prod
```

### Method 2: GitHub Integration (Recommended for Continuous Deployment)

#### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### Step 2: Import to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect the configuration
5. Click "Deploy"

#### Step 3: Configure Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate will be auto-configured

### Method 3: Vercel Desktop App

1. Download Vercel Desktop from [vercel.com/download](https://vercel.com/download)
2. Drag and drop your project folder
3. Click "Deploy"

## Build Configuration (Auto-Detected)

The following settings are automatically configured via `vercel.json`:

```json
{
  "framework": "create-react-app",
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "installCommand": "npm install"
}
```

## Post-Deployment

### Verify Deployment

Check the following after deployment:

1. **Home Page** - `https://your-domain.vercel.app/`
2. **Navigation** - Test all section links (News, Editorial, Library, Feature, Sports)
3. **Login** - Test authentication flow
4. **Dashboard** - Test role-based dashboards
5. **Article Detail** - Test article viewing
6. **Responsive Design** - Test on mobile/tablet
7. **Browser Compatibility** - Test on Chrome, Firefox, Safari

### Test User Accounts

Use these demo credentials to test:

**Super Admin:**
- Email: `superadmin@gmail.com`
- Password: `password123`

**Admin:**
- Email: `admin@gmail.com`
- Password: `admin123`

**Sub Admin:**
- Email: `subadmin@gmail.com`
- Password: `subadmin123`

## Environment Variables (If Needed in Future)

Currently, the app uses localStorage and doesn't require environment variables. If you add backend API in future:

1. **Create `.env.production`**
```bash
REACT_APP_API_URL=https://your-api.com
REACT_APP_API_KEY=your-key
```

2. **Add to Vercel Dashboard**
   - Go to Project Settings → Environment Variables
   - Add each variable
   - Redeploy the project

## Custom Domain Setup

### Add Custom Domain

1. **In Vercel Dashboard:**
   - Navigate to Project Settings
   - Click "Domains"
   - Add your domain (e.g., `publication.com`)

2. **Update DNS Records:**
   - Add A record: `76.76.21.21`
   - Or CNAME: `cname.vercel-dns.com`

3. **Wait for DNS Propagation:**
   - Usually takes 5-60 minutes
   - SSL certificate auto-generated

## Monitoring & Analytics

### Built-in Vercel Analytics

Enable in project settings:
- Go to Analytics tab
- Enable Web Analytics
- Get insights on performance and visitors

### Performance Monitoring

Check these metrics:
- **Lighthouse Score**: Aim for 90+
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.9s
- **Largest Contentful Paint**: < 2.5s

## Troubleshooting

### Build Fails

**Issue:** Build command fails
```bash
# Test locally first
npm run build

# Check for errors
# Fix any TypeScript or ESLint errors
```

**Issue:** Out of memory
```bash
# In vercel.json, add:
{
  "build": {
    "env": {
      "NODE_OPTIONS": "--max-old-space-size=4096"
    }
  }
}
```

### Routing Issues

**Issue:** 404 on refresh
- ✅ Already handled by `vercel.json` rewrites
- Verifies all routes point to `index.html`

**Issue:** Assets not loading
- Check `public` folder structure
- Verify asset paths use relative URLs
- Check browser console for 404s

### Performance Issues

**Issue:** Slow loading
```bash
# Optimize build
npm run build

# Check build size
# Analyze bundle: npx source-map-explorer 'build/static/js/*.js'
```

## Rollback Procedure

If deployment has issues:

1. **Via Dashboard:**
   - Go to Deployments
   - Find previous stable deployment
   - Click "..." → "Promote to Production"

2. **Via CLI:**
```bash
vercel rollback
```

## CI/CD with GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Update Deployment

### For Future Updates

```bash
# Make your changes
git add .
git commit -m "Update: description of changes"
git push origin main
```

Vercel will automatically:
- Detect the push
- Run build
- Deploy to preview
- Promote to production (if main branch)

## Support & Resources

- **Vercel Documentation:** [vercel.com/docs](https://vercel.com/docs)
- **Vercel Discord:** [vercel.com/discord](https://vercel.com/discord)
- **Deployment Issues:** Check Vercel deployment logs

---

## Quick Reference Commands

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs

# Remove deployment
vercel remove

# Pull environment variables
vercel env pull

# Link project
vercel link
```

---

**Developed by Raminder Jangao**  
**Fullstack Developer**  
*For any deployment issues or questions, refer to this guide or Vercel documentation.*

