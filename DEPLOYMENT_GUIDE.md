# Deployment Guide for Laécio.AI

This guide will help you deploy your Laécio.AI application to Render.com

## Prerequisites

1. A GitHub account
2. A Render.com account (free tier available)

## Step-by-Step Deployment Instructions

### 1. Fork the Repository (if needed)

If you haven't already, fork the repository to your GitHub account:
1. Go to https://github.com/Enzomine456/Laecio.ai
2. Click the "Fork" button in the top right corner
3. Select your GitHub account as the destination

### 2. Sign up for Render.com

1. Visit https://render.com
2. Click "Get Started" or "Sign Up"
3. Sign up using your GitHub account (recommended) or email

### 3. Create a New Web Service

1. After logging in to Render, click "New" in the top navigation bar
2. Select "Web Service" from the dropdown menu

### 4. Connect Your Repository

1. If you signed up with GitHub, you should see a list of your repositories
2. Find and select your Laécio.ai repository (e.g., `yourusername/Laecio.ai`)
3. If you don't see your repository, click "Configure account" to grant Render access to your repositories

### 5. Configure Your Web Service

Fill in the following settings:
- **Name**: `laecio-ai` (or any name you prefer)
- **Region**: Choose the region closest to you
- **Branch**: `main` (or `master` if that's your default branch)
- **Root Directory**: Leave blank (root of repository)
- **Environment**: Select `Docker` (this is important!)
- **Instance Type**: `Free` (for testing) or `Starter` (for production)

### 6. Set Environment Variables (if needed)

For this application, no environment variables are required as the API key is hardcoded and the port is set in the Dockerfile.

### 7. Create Web Service

1. Click the "Create Web Service" button
2. Render will now:
   - Clone your repository
   - Build the Docker image using your Dockerfile
   - Deploy the application

### 8. Monitor the Build Process

1. You'll be taken to the service dashboard
2. Watch the build logs in the "Build" section
3. The deployment logs will appear in the "Deploy" section
4. This process typically takes 5-10 minutes for the first build

### 9. Access Your Application

1. Once deployment is complete, you'll see a success message
2. Your application will be available at: `https://your-service-name.onrender.com`
3. The exact URL will be displayed in the dashboard under "Domains"

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check the build logs for specific error messages
   - Ensure all dependencies are correctly specified in requirements.txt
   - Verify the Dockerfile is properly configured

2. **Application Not Responding**:
   - Check that the PORT environment variable is being used correctly
   - Ensure the application is binding to 0.0.0.0, not localhost
   - Check the application logs in the Render dashboard

3. **Frontend Not Loading**:
   - Verify that the frontend build is being copied correctly in the Dockerfile
   - Check that the static files are being served by FastAPI

### Updating Your Application

To update your deployed application after making changes:

1. Push your changes to your GitHub repository
2. Render will automatically detect the changes and start a new build
3. You can also manually trigger a deploy from the Render dashboard

## Scaling and Monitoring

### Scaling
- Render's free tier includes 1 web service with 512MB RAM
- Paid tiers offer more resources and autoscaling options

### Monitoring
- Render provides built-in logging
- You can view real-time logs in the dashboard
- Set up notifications for deploys and errors

## Custom Domain (Optional)

If you want to use a custom domain:

1. In your Render dashboard, go to your web service
2. Click on "Settings" tab
3. Scroll to the "Custom Domains" section
4. Follow Render's instructions to add your domain

## Support

If you encounter any issues:
1. Check Render's [documentation](https://render.com/docs)
2. Visit Render's [community forum](https://community.render.com/)
3. Contact Render support through the dashboard