# StudySphere AI - Deployment Guide

Complete guide to deploy StudySphere AI frontend and backend to production.

## 📋 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database setup and migration
- [ ] API endpoints tested
- [ ] Frontend build optimized
- [ ] SSL/HTTPS enabled
- [ ] CORS configured
- [ ] Error logging setup
- [ ] Monitoring enabled

## 🚀 Frontend Deployment (Vercel)

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Configure deployment
# - Select project
# - Enter project name
# - Choose framework: Vite
# - Build command: npm run build
# - Output directory: dist
```

### Option 2: GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select GitHub repository
5. Configure build settings
6. Deploy

### Vercel Configuration File

```javascript
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "VITE_API_URL": "@vite_api_url"
  },
  "rewrites": [
    {
      "source": "/:path*",
      "destination": "/"
    }
  ]
}
```

### Environment Variables (Vercel)

1. Go to Project Settings
2. Environment Variables
3. Add variables:

```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=StudySphere AI
VITE_APP_VERSION=1.0.0
```

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Your Repository

```bash
# Create server directory
mkdir server
cd server

# Initialize package.json
npm init -y

# Install dependencies
npm install express mongoose bcryptjs jsonwebtoken cors dotenv

# Create .gitignore
echo "node_modules\n.env\n*.log" > .gitignore
```

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com)
2. Sign up or login
3. Click "New" → "Web Service"
4. Select GitHub repository
5. Configure:
   - **Name**: studysphere-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Add environment variables
7. Create and deploy

### Render Environment Variables

Go to Environment → Add:

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/studysphere
JWT_SECRET=your_super_secret_key_here_with_random_string
NODE_ENV=production
PORT=3000
CORS_ORIGIN=https://yourdomain.vercel.app
```

### Health Check

Render uses `/health` endpoint. Add to your server:

```javascript
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});
```

## 🗄️ Database Setup (MongoDB Atlas)

### Create Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create account
3. Create free cluster
4. Wait for cluster to be ready
5. Create database user
6. Whitelist IP addresses
7. Get connection string

### Connection String Format

```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database?retryWrites=true&w=majority
```

### Initial Data Setup

```javascript
// scripts/seed.js
const mongoose = require('mongoose');
const User = require('../models/User');

mongoose.connect(process.env.MONGODB_URI);

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});

    // Add seed data
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashed_password',
        department: 'Computer Science',
        year: '3rd Year'
      }
    ]);

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    mongoose.disconnect();
  }
};

seedDatabase();
```

Run seed:
```bash
node scripts/seed.js
```

## 🔐 CORS Configuration

### Backend Setup

```javascript
const cors = require('cors');

const corsOptions = {
  origin: process.env.CORS_ORIGIN.split(','),
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
```

### Environment Variables

```env
CORS_ORIGIN=https://yourdomain.vercel.app,https://www.yourdomain.com
```

## 🔐 SSL/HTTPS

Both Vercel and Render provide automatic HTTPS/SSL certificates.

To verify:
```bash
# Test HTTPS
curl -I https://yourdomain.vercel.app
curl -I https://your-api.onrender.com
```

## 📊 Monitoring & Logging

### Vercel Monitoring

1. Go to Project Settings
2. Enable Analytics
3. Monitor:
   - Page load times
   - Error rates
   - Traffic patterns

### Render Monitoring

1. Go to Dashboard
2. View Logs
3. Set up alerts for:
   - Error rates
   - CPU usage
   - Memory usage

### Error Tracking (Sentry)

```javascript
const Sentry = require("@sentry/node");

Sentry.init({ dsn: process.env.SENTRY_DSN });
app.use(Sentry.Handlers.errorHandler());
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy StudySphere

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Vercel
        if: github.ref == 'refs/heads/main'
        run: npx vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## 🧪 Pre-Deployment Checklist

### Frontend

```bash
# Build locally
npm run build

# Preview build
npm run preview

# Test all routes
# - Login page
# - Dashboard
# - All feature pages
# - Responsive design

# Performance check
# - Lighthouse score > 90
# - No console errors
# - All images optimized
```

### Backend

```bash
# Run tests
npm test

# Test all endpoints
# - Authentication
# - CRUD operations
# - Error handling
# - Validation

# Check dependencies
npm audit

# Performance test
# - Database queries optimized
# - Response times < 500ms
```

## 🚨 Troubleshooting

### Build Fails on Vercel

```
Solution:
1. Check Node version: 18+
2. Verify environment variables
3. Check build command
4. Review build logs
```

### API Not Connecting

```
Solution:
1. Check CORS configuration
2. Verify API URL in .env
3. Check MongoDB connection
4. Verify JWT secret
```

### Database Connection Issues

```
Solution:
1. Check MongoDB URI format
2. Verify IP whitelist in MongoDB Atlas
3. Ensure username/password correct
4. Check network connectivity
```

### High Memory Usage

```
Solution:
1. Check for memory leaks
2. Optimize database queries
3. Implement caching
4. Increase server RAM
```

## 📈 Performance Optimization

### Frontend

```javascript
// Code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));

// Image optimization
<img src={url} alt="" loading="lazy" />

// Bundle analysis
npm install --save-dev webpack-bundle-analyzer
```

### Backend

```javascript
// Database indexing
userSchema.index({ email: 1 });

// Caching
const redis = require('redis');
const client = redis.createClient();

// Query optimization
User.find().select('name email').lean();
```

## 📊 Monitoring Setup

### Key Metrics

- Page load time < 2s
- API response time < 500ms
- Error rate < 0.1%
- Uptime > 99.9%

### Tools

- **Vercel Analytics** - Frontend performance
- **Render Logs** - Backend monitoring
- **MongoDB Atlas** - Database monitoring
- **Sentry** - Error tracking
- **New Relic** - Application monitoring

## 🔄 Update & Maintenance

### Regular Updates

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Security audit
npm audit fix
```

### Database Backups

```bash
# MongoDB Atlas automated backups
# - Weekly backups enabled
# - 30-day retention
```

### Deployment Schedule

- **Staging** → Test environment
- **Production** → Production environment
- **Rollback** → Previous version if needed

## 📱 Domain Setup

### Custom Domain on Vercel

1. Go to Project Settings → Domains
2. Add custom domain
3. Update DNS records:
   ```
   A Record: 76.76.19.20 (for root domain)
   CNAME: cname.vercel-dns.com
   ```

### Email Configuration (Optional)

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});
```

## 🎉 Post-Deployment

1. ✅ Test all features in production
2. ✅ Monitor error logs
3. ✅ Check performance metrics
4. ✅ Get user feedback
5. ✅ Plan future improvements

## 📞 Support

- **Documentation**: See README.md
- **Issues**: GitHub Issues
- **Email**: support@studysphere.ai

---

**Deployment Complete!** 🚀

Your StudySphere AI application is now live and accessible to users worldwide.
