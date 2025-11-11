# Deployment Guide - Agentic AI FDD Tool

## Overview

This guide covers deploying the Agentic AI FDD Tool to production environments. We'll cover multiple deployment options:

1. **Firebase Hosting + Cloud Functions** (Recommended for Firebase users)
2. **Heroku** (Simple, managed platform)
3. **AWS** (Scalable, enterprise-grade)
4. **Docker + Cloud Run** (Containerized deployment)
5. **Self-hosted VPS** (DigitalOcean, Linode, etc.)

---

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Firebase project created and configured
- [ ] AI API keys obtained and tested
- [ ] Database indexes created
- [ ] Security rules deployed
- [ ] All tests passing
- [ ] Build process verified
- [ ] Domain name registered (if needed)
- [ ] SSL certificate ready (for custom domains)
- [ ] Monitoring tools configured
- [ ] Backup strategy planned

---

## Option 1: Firebase Hosting + Cloud Functions (Recommended)

### Advantages
- Fully managed
- Auto-scaling
- Built-in CDN
- Easy SSL
- Integrated with Firebase services

### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
```

### Step 2: Initialize Firebase

```bash
cd agentic-fdd-tool
firebase init
```

Select:
- Hosting
- Functions
- Firestore

### Step 3: Configure Firebase Functions

Edit `firebase.json`:

```json
{
  "hosting": {
    "public": "frontend/build",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "/api/**",
        "function": "api"
      },
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "functions": {
    "source": "backend",
    "runtime": "nodejs18",
    "predeploy": [
      "npm --prefix \"$RESOURCE_DIR\" run build"
    ]
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}
```

### Step 4: Prepare Backend for Cloud Functions

Update `backend/index.js`:

```javascript
const functions = require('firebase-functions');
const express = require('express');
const app = require('./src/app');

// Export Express app as Cloud Function
exports.api = functions
  .region('us-central1')
  .runWith({
    timeoutSeconds: 540,
    memory: '2GB'
  })
  .https
  .onRequest(app);
```

### Step 5: Set Environment Variables

```bash
# Set Firebase Functions config
firebase functions:config:set \
  openai.key="YOUR_OPENAI_KEY" \
  jira.host="YOUR_JIRA_HOST" \
  jira.email="YOUR_EMAIL" \
  jira.token="YOUR_TOKEN" \
  smtp.host="smtp.gmail.com" \
  smtp.user="YOUR_EMAIL" \
  smtp.pass="YOUR_PASSWORD"

# OR use .env file with firebase-functions (requires setup)
```

### Step 6: Build Frontend

```bash
cd frontend
npm run build
```

### Step 7: Deploy

```bash
# Deploy everything
firebase deploy

# Or deploy individually
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore
```

### Step 8: Configure Custom Domain (Optional)

```bash
firebase hosting:channel:deploy production
# Follow prompts to add custom domain
```

### Step 9: Set Up CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd frontend && npm ci
          cd ../backend && npm ci
      
      - name: Run tests
        run: |
          cd frontend && npm test
          cd ../backend && npm test
      
      - name: Build frontend
        run: cd frontend && npm run build
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: your-project-id
```

---

## Option 2: Heroku Deployment

### Step 1: Create Heroku Account and Install CLI

```bash
# Install Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Login
heroku login
```

### Step 2: Create Heroku Apps

```bash
# Create backend app
heroku create agentic-fdd-backend

# Create frontend app (optional, can use Netlify/Vercel instead)
heroku create agentic-fdd-frontend
```

### Step 3: Configure Backend for Heroku

Create `Procfile` in backend directory:

```
web: node src/server.js
```

Update `backend/package.json`:

```json
{
  "scripts": {
    "start": "node src/server.js",
    "heroku-postbuild": "npm run build"
  },
  "engines": {
    "node": "18.x"
  }
}
```

### Step 4: Set Environment Variables

```bash
# Set config vars
heroku config:set OPENAI_API_KEY=your-key -a agentic-fdd-backend
heroku config:set FIREBASE_PROJECT_ID=your-project -a agentic-fdd-backend
heroku config:set NODE_ENV=production -a agentic-fdd-backend
# ... set all other environment variables
```

### Step 5: Deploy Backend

```bash
cd backend
git init
heroku git:remote -a agentic-fdd-backend
git add .
git commit -m "Initial commit"
git push heroku main
```

### Step 6: Deploy Frontend to Netlify/Vercel

**Netlify:**
```bash
npm install -g netlify-cli
cd frontend
netlify deploy --prod
```

**Vercel:**
```bash
npm install -g vercel
cd frontend
vercel --prod
```

### Step 7: Configure CORS

Update backend to allow frontend domain:

```javascript
const cors = require('cors');

app.use(cors({
  origin: 'https://your-frontend-domain.netlify.app',
  credentials: true
}));
```

---

## Option 3: AWS Deployment

### Architecture
- **Frontend:** S3 + CloudFront
- **Backend:** Elastic Beanstalk or ECS
- **Database:** Firebase (or migrate to DynamoDB)

### Step 1: Install AWS CLI

```bash
# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Configure
aws configure
```

### Step 2: Create S3 Bucket for Frontend

```bash
# Create bucket
aws s3 mb s3://agentic-fdd-frontend

# Enable static website hosting
aws s3 website s3://agentic-fdd-frontend \
  --index-document index.html \
  --error-document index.html

# Set bucket policy for public access
aws s3api put-bucket-policy \
  --bucket agentic-fdd-frontend \
  --policy file://bucket-policy.json
```

`bucket-policy.json`:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::agentic-fdd-frontend/*"
    }
  ]
}
```

### Step 3: Deploy Frontend to S3

```bash
cd frontend
npm run build
aws s3 sync build/ s3://agentic-fdd-frontend
```

### Step 4: Create CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name agentic-fdd-frontend.s3.amazonaws.com \
  --default-root-object index.html
```

### Step 5: Deploy Backend to Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize
cd backend
eb init

# Create environment
eb create agentic-fdd-production

# Deploy
eb deploy
```

### Step 6: Configure Environment Variables

```bash
eb setenv OPENAI_API_KEY=your-key \
  FIREBASE_PROJECT_ID=your-project \
  NODE_ENV=production
```

---

## Option 4: Docker + Google Cloud Run

### Step 1: Create Dockerfile for Backend

`backend/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port
EXPOSE 8080

# Start server
CMD ["node", "src/server.js"]
```

### Step 2: Create Dockerfile for Frontend

`frontend/Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

`frontend/nginx.conf`:

```nginx
server {
    listen 80;
    server_name localhost;
    
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://backend:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 3: Build and Push Images

```bash
# Build images
docker build -t gcr.io/YOUR_PROJECT/agentic-backend:latest ./backend
docker build -t gcr.io/YOUR_PROJECT/agentic-frontend:latest ./frontend

# Push to Google Container Registry
docker push gcr.io/YOUR_PROJECT/agentic-backend:latest
docker push gcr.io/YOUR_PROJECT/agentic-frontend:latest
```

### Step 4: Deploy to Cloud Run

```bash
# Deploy backend
gcloud run deploy agentic-backend \
  --image gcr.io/YOUR_PROJECT/agentic-backend:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars OPENAI_API_KEY=your-key

# Deploy frontend
gcloud run deploy agentic-frontend \
  --image gcr.io/YOUR_PROJECT/agentic-frontend:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Step 5: Configure Custom Domain

```bash
gcloud run domain-mappings create \
  --service agentic-frontend \
  --domain your-domain.com
```

---

## Option 5: Self-Hosted VPS (DigitalOcean/Linode)

### Step 1: Create Droplet/VPS

- Choose Ubuntu 22.04 LTS
- At least 2GB RAM
- Enable backups

### Step 2: Initial Server Setup

```bash
# SSH into server
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install Nginx
apt install -y nginx

# Install PM2
npm install -g pm2

# Install Git
apt install -y git
```

### Step 3: Clone Repository

```bash
cd /var/www
git clone https://github.com/your-org/agentic-fdd-tool.git
cd agentic-fdd-tool
```

### Step 4: Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with production values
nano .env
```

### Step 5: Setup Frontend

```bash
cd ../frontend
npm install
npm run build
```

### Step 6: Configure PM2

```bash
cd ../backend
pm2 start src/server.js --name agentic-backend
pm2 save
pm2 startup
```

### Step 7: Configure Nginx

`/etc/nginx/sites-available/agentic-fdd`:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    # Frontend
    location / {
        root /var/www/agentic-fdd-tool/frontend/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Enable site:
```bash
ln -s /etc/nginx/sites-available/agentic-fdd /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### Step 8: Setup SSL with Let's Encrypt

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your-domain.com
```

### Step 9: Configure Firewall

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
```

---

## Post-Deployment Steps

### 1. Health Checks

```bash
# Check backend
curl https://your-domain.com/api/health

# Check frontend
curl https://your-domain.com
```

### 2. Monitoring Setup

**Option A: Firebase Performance Monitoring**
```bash
# Already included in Firebase setup
```

**Option B: Custom Monitoring (PM2)**
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

**Option C: Third-party (New Relic, Datadog)**
```bash
npm install newrelic
# Configure as per New Relic docs
```

### 3. Set Up Logging

**Backend logging:**
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### 4. Database Backups

**Firebase automatic backups:**
```bash
firebase firestore:backup --project your-project-id
```

**Scheduled backups:**
Create Cloud Function for daily backups.

### 5. Performance Optimization

**Frontend:**
- Enable gzip compression
- Implement code splitting
- Add service worker for caching
- Use CDN for static assets

**Backend:**
- Implement Redis caching
- Add rate limiting
- Use connection pooling
- Enable response compression

### 6. Security Hardening

```bash
# Update security headers in Nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Strict-Transport-Security "max-age=31536000";

# Enable CSP
add_header Content-Security-Policy "default-src 'self'";
```

### 7. Set Up Alerts

Configure alerts for:
- High error rates
- API response times
- Server CPU/memory usage
- Database connection issues
- Rate limit exceeded

---

## Rollback Strategy

### Firebase
```bash
firebase hosting:rollback
```

### Heroku
```bash
heroku releases:rollback -a agentic-fdd-backend
```

### Docker
```bash
# Deploy previous version
gcloud run deploy agentic-backend \
  --image gcr.io/YOUR_PROJECT/agentic-backend:previous-tag
```

### Self-hosted
```bash
cd /var/www/agentic-fdd-tool
git reset --hard HEAD~1
pm2 restart agentic-backend
```

---

## Scaling Considerations

### Horizontal Scaling
- Add load balancer
- Deploy multiple backend instances
- Use Redis for session management
- Implement message queue (Bull/RabbitMQ)

### Vertical Scaling
- Increase server resources
- Upgrade database tier
- Optimize queries and indexes

### Caching Strategy
- Implement Redis for API responses
- Use CDN for static assets
- Cache Firebase queries
- Implement browser caching

---

## Cost Optimization

### Firebase
- Monitor usage dashboard
- Set budget alerts
- Use quotas and limits
- Archive old data

### Cloud Services
- Use spot instances (AWS)
- Right-size resources
- Enable auto-scaling
- Use reserved instances for predictable load

### AI API Costs
- Implement request caching
- Batch similar requests
- Use cheaper models for simple tasks
- Implement rate limiting per user

---

## Maintenance

### Regular Tasks
- Weekly: Review logs and errors
- Monthly: Update dependencies
- Quarterly: Security audit
- Yearly: Review architecture

### Updates
```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## Troubleshooting Production Issues

### High Memory Usage
```bash
# Check memory
pm2 monit

# Restart with more memory
pm2 delete agentic-backend
pm2 start src/server.js --name agentic-backend --max-memory-restart 1G
```

### Database Connection Issues
- Check Firestore quotas
- Verify service account permissions
- Review connection pool settings
- Check network connectivity

### API Rate Limiting
- Implement exponential backoff
- Cache responses
- Use multiple API keys
- Upgrade API tier

---

## Support and Documentation

- Production logs: `/var/log/nginx/` and PM2 logs
- Monitor Firebase Console
- Check API provider dashboards
- Review Google Analytics
- Monitor error tracking (Sentry)

---

## Conclusion

Your Agentic AI FDD Tool is now deployed! Remember to:
- Monitor performance regularly
- Keep dependencies updated
- Review security periodically
- Optimize costs
- Backup data regularly
- Document changes

For issues, check logs and monitoring dashboards first.
