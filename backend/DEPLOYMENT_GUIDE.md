# Deployment Guide

Complete guide for deploying the Smart Todo Backend API to production.

---

## 🚀 Deployment Options

1. **Heroku** - Easy deployment with free tier
2. **Railway** - Modern platform with simple deployment
3. **DigitalOcean** - App Platform or Droplets
4. **AWS** - EC2, Elastic Beanstalk, or Lambda
5. **Vercel** - Serverless functions
6. **Render** - Free tier available

---

## 📋 Pre-Deployment Checklist

- [ ] Environment variables configured
- [ ] MongoDB database setup (MongoDB Atlas recommended)
- [ ] JWT secret is secure and random
- [ ] CORS configured for production domain
- [ ] Error handling tested
- [ ] API endpoints tested
- [ ] Dependencies updated
- [ ] Security best practices followed

---

## 🌐 MongoDB Atlas Setup

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster (free tier available)

### 2. Configure Database Access
1. Go to "Database Access"
2. Add new database user
3. Set username and password
4. Save credentials securely

### 3. Configure Network Access
1. Go to "Network Access"
2. Add IP Address
3. For development: Add your current IP
4. For production: Add `0.0.0.0/0` (allow from anywhere)

### 4. Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database password
5. Replace `<dbname>` with your database name

Example:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/smart-todo-app?retryWrites=true&w=majority
```

---

## 🔧 Heroku Deployment

### 1. Install Heroku CLI
```bash
# macOS
brew tap heroku/brew && brew install heroku

# Windows
# Download from https://devcenter.heroku.com/articles/heroku-cli

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### 2. Login to Heroku
```bash
heroku login
```

### 3. Create Heroku App
```bash
cd backend
heroku create smart-todo-api
```

### 4. Set Environment Variables
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI="your-mongodb-atlas-connection-string"
heroku config:set JWT_SECRET="your-super-secure-random-string"
heroku config:set JWT_EXPIRE=7d
heroku config:set CLIENT_URL="https://your-frontend-domain.com"
```

### 5. Deploy
```bash
git add .
git commit -m "Prepare for deployment"
git push heroku main
```

### 6. Open App
```bash
heroku open
```

### 7. View Logs
```bash
heroku logs --tail
```

---

## 🚂 Railway Deployment

### 1. Install Railway CLI
```bash
npm install -g @railway/cli
```

### 2. Login to Railway
```bash
railway login
```

### 3. Initialize Project
```bash
cd backend
railway init
```

### 4. Add Environment Variables
```bash
railway variables set NODE_ENV=production
railway variables set MONGODB_URI="your-mongodb-connection-string"
railway variables set JWT_SECRET="your-secure-secret"
railway variables set JWT_EXPIRE=7d
railway variables set CLIENT_URL="https://your-frontend.com"
```

### 5. Deploy
```bash
railway up
```

### 6. Get Domain
```bash
railway domain
```

---

## 🌊 DigitalOcean App Platform

### 1. Create Account
Sign up at [DigitalOcean](https://www.digitalocean.com/)

### 2. Create New App
1. Go to "Apps" in dashboard
2. Click "Create App"
3. Connect your GitHub repository
4. Select the backend folder

### 3. Configure App
1. Set build command: `npm install`
2. Set run command: `npm start`
3. Set HTTP port: `5000`

### 4. Add Environment Variables
```
NODE_ENV=production
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-secure-secret
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend.com
```

### 5. Deploy
Click "Create Resources" and wait for deployment

---

## ☁️ AWS EC2 Deployment

### 1. Launch EC2 Instance
1. Choose Ubuntu Server 22.04 LTS
2. Select t2.micro (free tier)
3. Configure security group (allow ports 22, 80, 443, 5000)
4. Create and download key pair

### 2. Connect to Instance
```bash
ssh -i your-key.pem ubuntu@your-ec2-ip
```

### 3. Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 4. Install MongoDB (Optional - use Atlas instead)
```bash
# Skip if using MongoDB Atlas
```

### 5. Clone Repository
```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo/backend
```

### 6. Install Dependencies
```bash
npm install
```

### 7. Create .env File
```bash
nano .env
```

Add your environment variables:
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-secure-secret
JWT_EXPIRE=7d
CLIENT_URL=https://your-frontend.com
```

### 8. Install PM2
```bash
sudo npm install -g pm2
```

### 9. Start Application
```bash
pm2 start server.js --name smart-todo-api
pm2 save
pm2 startup
```

### 10. Configure Nginx (Optional)
```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/default
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo systemctl restart nginx
```

---

## 🔒 Security Best Practices

### 1. Environment Variables
- Never commit `.env` file
- Use strong, random JWT secret
- Rotate secrets regularly

### 2. CORS Configuration
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

### 3. Rate Limiting
Install and configure:
```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 4. Helmet for Security Headers
```bash
npm install helmet
```

```javascript
const helmet = require('helmet');
app.use(helmet());
```

### 5. MongoDB Security
- Use MongoDB Atlas with IP whitelist
- Enable authentication
- Use strong passwords
- Regular backups

---

## 📊 Monitoring

### 1. Application Monitoring
- **PM2 Monitoring**: `pm2 monit`
- **Heroku Logs**: `heroku logs --tail`
- **Railway Logs**: Check dashboard

### 2. Database Monitoring
- MongoDB Atlas provides built-in monitoring
- Set up alerts for high CPU/memory usage

### 3. Error Tracking
Consider using:
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Datadog** - Full-stack monitoring

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd backend
        npm install
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "smart-todo-api"
        heroku_email: "your-email@example.com"
        appdir: "backend"
```

---

## 🧪 Post-Deployment Testing

### 1. Health Check
```bash
curl https://your-api-domain.com/api/health
```

### 2. Test Authentication
```bash
curl -X POST https://your-api-domain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 3. Test Protected Routes
```bash
curl -X GET https://your-api-domain.com/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📝 Maintenance

### Regular Tasks
- [ ] Monitor server logs
- [ ] Check database performance
- [ ] Update dependencies monthly
- [ ] Review security advisories
- [ ] Backup database regularly
- [ ] Monitor API response times
- [ ] Check error rates

### Scaling Considerations
- Use load balancer for multiple instances
- Implement caching (Redis)
- Database indexing optimization
- CDN for static assets
- Horizontal scaling with container orchestration

---

## 🆘 Troubleshooting

### Common Issues

**Issue**: Cannot connect to MongoDB
- Check connection string
- Verify IP whitelist in MongoDB Atlas
- Check network connectivity

**Issue**: JWT token errors
- Verify JWT_SECRET is set
- Check token expiration
- Ensure consistent secret across instances

**Issue**: CORS errors
- Verify CLIENT_URL is correct
- Check CORS configuration
- Ensure credentials are enabled

**Issue**: 502 Bad Gateway
- Check if application is running
- Verify port configuration
- Check firewall rules

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] Connection string obtained
- [ ] Environment variables set
- [ ] Application deployed
- [ ] Health check endpoint working
- [ ] Authentication tested
- [ ] CRUD operations tested
- [ ] CORS configured correctly
- [ ] SSL/HTTPS enabled
- [ ] Monitoring setup
- [ ] Backup strategy in place
- [ ] Documentation updated

---

## 🎉 Success!

Your Smart Todo Backend API is now deployed and ready for production use!

**API Base URL**: `https://your-api-domain.com/api`

Remember to update your React Native app to use the production API URL!
