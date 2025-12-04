# NewJobsPK Headless WordPress - Complete Setup Guide

## Overview

This is a **Headless WordPress** setup for NewJobsPK job portal:

- **Backend:** WordPress (Admin Panel) - Manages all job data
- **Frontend:** React App - Beautiful UI that fetches data from WordPress
- **API:** REST API - Connects frontend to backend

## Architecture

```
┌─────────────────────────────────────┐
│   React Frontend (This Folder)      │
│   - Beautiful UI                    │
│   - Job listings & search           │
│   - Dark mode                       │
└──────────────┬──────────────────────┘
               │ REST API Calls
┌──────────────▼──────────────────────┐
│   WordPress Backend                 │
│   - Custom Plugin (Job Management)  │
│   - Admin Panel                     │
│   - Database                        │
└─────────────────────────────────────┘
```

## Installation & Setup

### Step 1: WordPress Backend Setup

#### 1.1 Install WordPress Plugin

1. Download the WordPress plugin from `/newjobspk-headless-wp-plugin/`
2. Upload to your WordPress hosting:
   - Via FTP: Upload folder to `/wp-content/plugins/`
   - Via WordPress Admin: Plugins → Add New → Upload Plugin
3. Activate the plugin in WordPress Admin

#### 1.2 Create Job Categories

1. Go to WordPress Admin
2. Navigate to: Jobs → Job Categories
3. Add categories like:
   - IT & Software
   - Sales & Marketing
   - HR & Recruitment
   - Finance & Accounting
   - Customer Service
   - Design & Creative

#### 1.3 Create Job Types

1. Go to WordPress Admin
2. Navigate to: Jobs → Job Types
3. Add types like:
   - Full-time
   - Part-time
   - Contract
   - Freelance
   - Internship

#### 1.4 Add Your First Job

1. Go to WordPress Admin → Jobs → Add New
2. Fill in:
   - **Title:** Job position name
   - **Description:** Full job description (HTML supported)
   - **Company:** (in Meta field)
   - **Location:** (in Meta field)
   - **Salary:** (in Meta field)
   - **Experience:** (in Meta field)
   - **Application Email:** (in Meta field)
3. Set category and type
4. Publish

### Step 2: React Frontend Setup

#### 2.1 Install Dependencies

```bash
cd newjobspk-headless-frontend
npm install
# or
yarn install
```

#### 2.2 Configure WordPress URL

Create a `.env` file in the frontend folder:

```
REACT_APP_WP_URL=https://your-wordpress-site.com
```

Replace `https://your-wordpress-site.com` with your actual WordPress URL.

#### 2.3 Run Development Server

```bash
npm start
# or
yarn start
```

The app will open at `http://localhost:3000`

#### 2.4 Build for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized build in the `build/` folder.

### Step 3: Deploy Frontend

#### Option A: Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variable:
   - `REACT_APP_WP_URL` = Your WordPress URL
5. Deploy

#### Option B: Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect your repository
4. Add environment variable:
   - `REACT_APP_WP_URL` = Your WordPress URL
5. Deploy

#### Option C: Deploy to Your Hosting

1. Build the app: `npm run build`
2. Upload the `build/` folder to your hosting via FTP
3. Configure your web server to serve `index.html` for all routes

### Step 4: Enable CORS (If Needed)

If you get CORS errors, add this to your WordPress `wp-config.php`:

```php
// Add after the database configuration
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

Or use a CORS plugin in WordPress.

## API Endpoints

All endpoints are available at: `https://your-wordpress-site.com/wp-json/newjobspk/v1/`

### Get All Jobs
```
GET /jobs?page=1&per_page=12&category=it-software&type=full-time
```

### Get Single Job
```
GET /jobs/{id}
```

### Search Jobs
```
GET /search?q=developer&location=karachi&page=1
```

### Get Categories
```
GET /categories
```

### Get Job Types
```
GET /types
```

## Features

✅ **Job Listings** - Browse all jobs with pagination
✅ **Search & Filter** - Search by title, location, category
✅ **Job Details** - Full job information with Urdu support
✅ **Dark Mode** - Toggle between light and dark themes
✅ **Responsive** - Works on mobile, tablet, and desktop
✅ **Fast** - Optimized React app with lazy loading
✅ **SEO Friendly** - Meta tags and structured data

## Customization

### Change Colors

Edit `src/styles/index.css`:

```css
:root {
  --primary: #FF7F50;        /* Main color */
  --secondary: #9B7EC4;      /* Secondary color */
  --bg-light: #FFF0F5;       /* Light background */
  --text-dark: #2C2C2C;      /* Dark text */
}
```

### Add More Pages

1. Create a new file in `src/pages/`
2. Add route in `src/App.js`:

```javascript
<Route path="/new-page" element={<NewPage />} />
```

### Modify Job Card

Edit `src/components/JobCard.js` to change how jobs are displayed.

## Troubleshooting

### "Cannot GET /" Error

Make sure your web server is configured to serve `index.html` for all routes.

### Jobs Not Loading

1. Check if WordPress plugin is activated
2. Verify `REACT_APP_WP_URL` is correct
3. Check browser console for errors
4. Verify CORS is enabled

### Dark Mode Not Working

Clear browser cache and local storage:
```javascript
localStorage.clear()
```

### Styling Issues

1. Clear browser cache
2. Restart development server
3. Check if CSS file is loaded

## File Structure

```
newjobspk-headless-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   └── JobCard.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── JobDetail.js
│   │   └── NotFound.js
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   └── api.js
│   ├── App.js
│   └── index.js
├── package.json
└── SETUP_GUIDE.md
```

## Performance Tips

1. **Use a CDN** - Serve static files from a CDN
2. **Enable Caching** - Cache API responses
3. **Optimize Images** - Compress job images
4. **Lazy Load** - Load images on scroll
5. **Minify Code** - Use production build

## Security Tips

1. **Use HTTPS** - Always use HTTPS for production
2. **Validate Input** - Validate all user input
3. **Protect API** - Consider adding authentication
4. **Update Dependencies** - Keep npm packages updated

## Support

For issues and support:
- Website: https://newjobspk.com
- Email: support@newjobspk.com

## License

GPL v2 or later

---

**Happy Job Hunting! 🎉**
