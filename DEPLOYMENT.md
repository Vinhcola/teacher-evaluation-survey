# Vercel Deployment Guide

## Prerequisites

1. **GitHub Account**: Your code should be pushed to a GitHub repository
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **Google Sheets Setup**: Complete the Google Sheet setup as described in `GOOGLE_SHEET_SETUP.md`

## Deployment Steps

### 1. Connect Repository to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Select the repository containing your Teacher Evaluation Survey

### 2. Configure Build Settings

Vercel should automatically detect this as a Vite project. The default settings should work:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 3. Set Environment Variables

In the Vercel dashboard, go to your project settings and add these environment variables:

```
VITE_GOOGLE_SHEET_ID=your_actual_google_sheet_id
VITE_GOOGLE_API_KEY=your_actual_google_api_key
```

**Important**: 
- Replace `your_actual_google_sheet_id` with your real Google Sheet ID
- Replace `your_actual_google_api_key` with your real Google API key
- Do NOT include quotes around the values

### 4. Deploy

1. Click "Deploy" in the Vercel dashboard
2. Wait for the build to complete (usually 1-2 minutes)
3. Your app will be available at `https://your-project-name.vercel.app`

### 5. Test Deployment

1. Visit your deployed URL
2. Test the login with your Google Sheet credentials
3. Verify that all features work correctly

## Domain Configuration (Optional)

### Custom Domain

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

### Environment-Specific Deployments

You can set up different environments:

- **Production**: Main deployment
- **Preview**: Automatic deployments for pull requests
- **Development**: Manual deployments for testing

## Troubleshooting

### Common Issues

1. **Build Fails**: Check that all dependencies are in `package.json`
2. **Environment Variables Not Working**: Ensure variables start with `VITE_`
3. **Google Sheets API Errors**: Verify your API key and Sheet ID are correct
4. **CORS Issues**: Make sure your Google API key has proper permissions

### Debug Steps

1. Check the Vercel build logs for errors
2. Verify environment variables are set correctly
3. Test the Google Sheets API directly
4. Check browser console for client-side errors

## Security Considerations

1. **API Key Security**: Your Google API key is exposed in the client-side code
2. **Rate Limiting**: Google Sheets API has rate limits
3. **Data Privacy**: Ensure your Google Sheet has appropriate sharing settings

### Recommended Security Measures

1. **Restrict API Key**: In Google Cloud Console, restrict your API key to:
   - Specific HTTP referrers (your domain)
   - Google Sheets API only
2. **Sheet Permissions**: Only share the Google Sheet with necessary users
3. **Regular Audits**: Review API usage in Google Cloud Console

## Performance Optimization

### Vercel Optimizations

1. **Edge Functions**: Consider using Vercel Edge Functions for API calls
2. **Caching**: Implement proper caching strategies
3. **CDN**: Vercel automatically provides global CDN

### Application Optimizations

1. **React Query**: Already implemented for efficient data fetching
2. **Code Splitting**: Vite automatically handles this
3. **Image Optimization**: Use Vercel's image optimization if needed

## Monitoring

### Vercel Analytics

1. Enable Vercel Analytics in your project
2. Monitor performance metrics
3. Track user interactions

### Error Tracking

Consider adding error tracking services:
- Sentry
- LogRocket
- Bugsnag

## Backup Strategy

1. **Code**: Already backed up in GitHub
2. **Data**: Google Sheets automatically backs up data
3. **Environment Variables**: Document them securely

## Updates and Maintenance

### Updating the Application

1. Push changes to GitHub
2. Vercel automatically redeploys
3. Test the new deployment

### Updating Dependencies

1. Update `package.json`
2. Test locally with `npm run dev`
3. Push to GitHub for automatic deployment

## Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Google Sheets API**: [developers.google.com/sheets](https://developers.google.com/sheets)
- **React Query**: [tanstack.com/query](https://tanstack.com/query)
