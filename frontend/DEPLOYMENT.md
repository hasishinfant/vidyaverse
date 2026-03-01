# VidyaVerse - Deployment Guide

## 🚀 Production Deployment

### Pre-Deployment Checklist

- [ ] All components tested locally
- [ ] Supabase project configured
- [ ] Environment variables set
- [ ] Build runs without errors
- [ ] No console errors in browser
- [ ] Responsive design tested
- [ ] Authentication flow works
- [ ] AI functions integrated (or mocked)

---

## 📦 Build Process

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### 3. Preview Build Locally
```bash
npm run preview
```

Visit `http://localhost:4173` to test the production build.

---

## ☁️ Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Free tier available
- Perfect for React apps

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Follow Prompts**
   - Link to existing project or create new
   - Set build command: `npm run build`
   - Set output directory: `dist`

4. **Set Environment Variables**
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

**Custom Domain:**
```bash
vercel domains add yourdomain.com
```

---

### Option 2: Netlify

**Why Netlify?**
- Drag-and-drop deployment
- Continuous deployment from Git
- Form handling
- Free tier available

**Steps:**

1. **Via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   cd frontend
   npm run build
   netlify deploy --prod
   ```

2. **Via Web Interface**
   - Go to [netlify.com](https://netlify.com)
   - Drag `dist` folder to deploy
   - Or connect Git repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Environment variables: Add in Netlify dashboard

**netlify.toml** (optional):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

**Steps:**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/vidyaverse",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default {
     base: '/vidyaverse/'
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

---

### Option 4: AWS S3 + CloudFront

**For Enterprise Scale**

1. **Build**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://vidyaverse-app
   ```

3. **Upload Files**
   ```bash
   aws s3 sync dist/ s3://vidyaverse-app --delete
   ```

4. **Configure Static Website Hosting**
   - Enable in S3 bucket settings
   - Set index.html as index document

5. **Create CloudFront Distribution**
   - Point to S3 bucket
   - Enable HTTPS
   - Set custom domain

---

## 🔐 Environment Variables

### Development (.env.local)
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_AI_API_KEY=your-ai-api-key
```

### Production
Set these in your hosting platform:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Build & Deploy → Environment
- GitHub Pages: Repository Settings → Secrets

### Update supabaseClient.js
```javascript
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
```

---

## 🗄️ Database Setup

### Supabase Tables

**1. users table**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  cci_score INTEGER DEFAULT 0,
  preferred_language TEXT DEFAULT 'en',
  created_at TIMESTAMP DEFAULT NOW()
);
```

**2. attempts table**
```sql
CREATE TABLE attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  question TEXT NOT NULL,
  user_answer TEXT NOT NULL,
  explanation TEXT NOT NULL,
  correct BOOLEAN NOT NULL,
  cci_gain INTEGER NOT NULL,
  hints_used INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**3. questions table**
```sql
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_text TEXT NOT NULL,
  correct_answer TEXT NOT NULL,
  difficulty TEXT DEFAULT 'medium',
  category TEXT,
  language TEXT DEFAULT 'en',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Row Level Security (RLS)

**Enable RLS:**
```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
```

**Policies:**
```sql
-- Users can read their own data
CREATE POLICY "Users can view own data"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own data
CREATE POLICY "Users can update own data"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Users can insert their own attempts
CREATE POLICY "Users can insert attempts"
  ON attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can view their own attempts
CREATE POLICY "Users can view own attempts"
  ON attempts FOR SELECT
  USING (auth.uid() = user_id);
```

---

## 🔧 Performance Optimization

### 1. Code Splitting
```javascript
// Lazy load routes
const Dashboard = lazy(() => import('./Dashboard'));
const Practice = lazy(() => import('./Practice'));
```

### 2. Image Optimization
- Use WebP format
- Compress images
- Lazy load images

### 3. Caching
```javascript
// Service Worker for offline support
// Add in vite.config.js
import { VitePWA } from 'vite-plugin-pwa'

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate'
    })
  ]
}
```

### 4. Bundle Analysis
```bash
npm run build -- --mode analyze
```

---

## 📊 Monitoring

### Analytics Setup

**Google Analytics:**
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

**Sentry Error Tracking:**
```bash
npm install @sentry/react
```

```javascript
// In main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production"
});
```

---

## 🧪 Testing Before Deploy

### Checklist

1. **Functionality**
   - [ ] Login works
   - [ ] Sign up works
   - [ ] Dashboard loads
   - [ ] Practice page works
   - [ ] Logout works

2. **Performance**
   - [ ] Page load < 3 seconds
   - [ ] No console errors
   - [ ] Smooth animations

3. **Responsive**
   - [ ] Mobile (375px)
   - [ ] Tablet (768px)
   - [ ] Desktop (1920px)

4. **Browsers**
   - [ ] Chrome
   - [ ] Firefox
   - [ ] Safari
   - [ ] Edge

5. **Security**
   - [ ] HTTPS enabled
   - [ ] No API keys in code
   - [ ] RLS enabled
   - [ ] Input validation

---

## 🚨 Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Blank Page After Deploy
- Check browser console for errors
- Verify base URL in vite.config.js
- Check routing configuration

### Supabase Connection Issues
- Verify environment variables
- Check Supabase project status
- Review CORS settings

### Slow Load Times
- Enable compression
- Use CDN
- Optimize images
- Implement code splitting

---

## 📈 Post-Deployment

### 1. Monitor Performance
- Use Lighthouse
- Check Core Web Vitals
- Monitor error rates

### 2. Gather Feedback
- User testing
- Analytics review
- Error tracking

### 3. Iterate
- Fix bugs
- Add features
- Optimize performance

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

**.github/workflows/deploy.yml**
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install Dependencies
        run: |
          cd frontend
          npm ci
      
      - name: Build
        run: |
          cd frontend
          npm run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
      
      - name: Deploy to Vercel
        run: |
          cd frontend
          npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 🎯 Production Checklist

- [ ] Build succeeds
- [ ] Environment variables set
- [ ] Database configured
- [ ] RLS policies enabled
- [ ] Custom domain configured
- [ ] HTTPS enabled
- [ ] Analytics installed
- [ ] Error tracking setup
- [ ] Performance optimized
- [ ] SEO meta tags added
- [ ] Favicon added
- [ ] 404 page created
- [ ] Terms of Service page
- [ ] Privacy Policy page

---

## 📞 Support

### Common Issues
- Check documentation
- Review error logs
- Test in incognito mode
- Clear browser cache

### Resources
- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)
- [Supabase Docs](https://supabase.com/docs)
- [Vercel Docs](https://vercel.com/docs)

---

**Your VidyaVerse app is now ready for the world! 🚀**
