# Deployment Guide for Vercel

This guide walks you through deploying Background Remover Pro to Vercel.

## Prerequisites

- GitHub account with your repository
- Vercel account (free tier available)
- Environment variables ready

## Step 1: Prepare Your Repository

Ensure your code is pushed to GitHub:

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

## Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Connect your GitHub account
5. Select the `bg-remover-pro` repository

## Step 3: Configure Build Settings

Vercel should automatically detect the configuration:

- **Framework**: Next.js (or Custom)
- **Build Command**: `pnpm build`
- **Output Directory**: `dist`
- **Install Command**: `pnpm install`

If not auto-detected, set them manually in the project settings.

## Step 4: Set Environment Variables

In the Vercel project settings, add these environment variables:

### Required Variables

```
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret_key
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=your_owner_open_id
OWNER_NAME=your_name
```

### Optional Variables (Auto-provided by Manus)

```
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_ANALYTICS_ENDPOINT=your_analytics_endpoint
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

## Step 5: Deploy

1. Click "Deploy"
2. Vercel will build and deploy your application
3. Your app will be available at `https://your-project-name.vercel.app`

## Step 6: Custom Domain (Optional)

1. Go to project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Monitoring & Logs

### View Deployment Logs

1. Go to your Vercel project
2. Click "Deployments"
3. Select a deployment to view logs

### Monitor Performance

- Use Vercel Analytics (included)
- Check Core Web Vitals
- Monitor error rates

## Troubleshooting

### Build Fails

**Error**: "Cannot find module"
- Solution: Ensure all dependencies are in `package.json`
- Run `pnpm install` locally to verify

**Error**: "Port already in use"
- Solution: Vercel automatically assigns ports, this shouldn't occur

### Runtime Errors

**Error**: "Database connection failed"
- Solution: Verify `DATABASE_URL` is correct in environment variables
- Ensure database is accessible from Vercel's servers

**Error**: "API key invalid"
- Solution: Double-check environment variable values
- Ensure keys haven't expired

### Slow Performance

- Check database query performance
- Optimize image processing
- Enable caching headers
- Use Vercel Analytics to identify bottlenecks

## Best Practices

1. **Use Environment Variables** - Never commit secrets to git
2. **Enable Auto-deploy** - Deploy on every push to main
3. **Set Up Preview Deployments** - Test pull requests before merging
4. **Monitor Logs** - Check deployment logs for errors
5. **Test Locally First** - Run `pnpm dev` to test before deploying
6. **Use Git Branches** - Create feature branches for development
7. **Keep Dependencies Updated** - Regularly update packages

## Scaling & Performance

### Database Optimization

- Add indexes to frequently queried columns
- Use connection pooling
- Monitor query performance

### Image Processing

- Implement caching for processed images
- Use CDN for static assets
- Optimize image sizes

### API Rate Limiting

- Implement rate limiting on backend
- Use Vercel's built-in rate limiting
- Monitor API usage

## Security Checklist

- [ ] Environment variables are not in git
- [ ] HTTPS is enabled (automatic on Vercel)
- [ ] CORS is properly configured
- [ ] Database credentials are secure
- [ ] API keys are rotated regularly
- [ ] Input validation is implemented
- [ ] SQL injection protection is in place

## Rollback

If something goes wrong:

1. Go to Vercel project
2. Click "Deployments"
3. Find the previous working deployment
4. Click the three dots menu
5. Select "Promote to Production"

## Support

For Vercel-specific issues:
- Check [Vercel Documentation](https://vercel.com/docs)
- Visit [Vercel Community](https://vercel.com/community)
- Contact Vercel Support

For application issues:
- Check application logs
- Review error messages
- Test locally with `pnpm dev`

## Next Steps

After deployment:

1. Test all features on production
2. Set up monitoring and alerts
3. Configure custom domain
4. Set up analytics
5. Plan for scaling

---

Happy deploying!
