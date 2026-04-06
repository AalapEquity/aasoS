# FURUKH SAHA - Production Deployment Guide

## Overview
This guide covers deploying the FURUKH SAHA restaurant website and admin panel to production using Firebase Hosting (recommended) or a traditional web server.

---

## Pre-Deployment Checklist

- [ ] Firebase project created and configured
- [ ] Firebase authentication enabled with admin user
- [ ] Realtime Database rules configured
- [ ] Cloud Storage rules configured
- [ ] Firebase config updated in `js/firebase-config.js`
- [ ] All images optimized for web
- [ ] Menu data populated in database
- [ ] WhatsApp business number configured
- [ ] Domain name registered
- [ ] SSL certificate ready (if not using Firebase)
- [ ] Backup of database created
- [ ] Team members briefed on admin panel

---

## Option 1: Firebase Hosting (RECOMMENDED)

### Step 1: Install Firebase CLI

```bash
# Install globally
npm install -g firebase-tools

# Verify installation
firebase --version
```

### Step 2: Initialize Firebase Project

```bash
# Navigate to project directory
cd "c:\Users\tofaj\Desktop\restaurant website"

# Login to Firebase
firebase login

# Initialize Firebase hosting
firebase init hosting
```

**When prompted:**
- Select your Firebase project from the list
- Public directory: `.` (current directory)
- Single-page app: `No` (we have multiple HTML files)
- Overwrite files: `No`

### Step 3: Configure firebase.json

Create/update `firebase.json`:

```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.{js,css}",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000"
          }
        ]
      },
      {
        "source": "*.html",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=3600"
          }
        ]
      },
      {
        "source": "**",
        "headers": [
          {
            "key": "X-Content-Type-Options",
            "value": "nosniff"
          },
          {
            "key": "X-Frame-Options",
            "value": "DENY"
          },
          {
            "key": "X-XSS-Protection",
            "value": "1; mode=block"
          }
        ]
      }
    ]
  }
}
```

### Step 4: Optimize Files for Production

```bash
# Remove development files
del ADMIN_SETUP.md
del DATABASE_STRUCTURE.md
del .env.example

# Minify CSS (optional - can use online tool)
# Minify JavaScript (optional - can use online tool)

# Verify final structure
dir /s /b
```

**Keep these files:**
- `index.html`
- `admin.html`
- `manifest-new.json`
- `sw.js`
- `css/styles.css`
- `css/admin.css`
- `js/script.js`
- `js/admin.js`
- `js/firebase-config.js`

### Step 5: Configure Custom Domain

1. In Firebase Console, go to **Hosting**
2. Click **Connect domain**
3. Enter your domain: `furukhsaha.com`
4. Follow DNS configuration steps
5. Firebase creates SSL certificate automatically

**DNS Setup** (may vary by registrar):
- Create CNAME record: `@ → yourdomain.web.app`
- Or use A records pointing to Firebase IP
- Verify domain ownership in Firebase console

### Step 6: Deploy to Firebase

```bash
# Deploy to Firebase hosting
firebase deploy

# Check deployment status
firebase open hosting:site
```

✅ **Deployment complete!**
Your site is now live at:
- Customer: `https://furukhsaha.com`
- Admin: `https://furukhsaha.com/admin.html`

---

## Option 2: Traditional Web Server

### Step 1: Choose Hosting Provider

Popular options:
- **Bluehost** (Easy WordPress setup)
- **SiteGround** (High performance)
- **DigitalOcean** (Full control)
- **AWS EC2** (Scalable)
- **Linode** (Budget-friendly)

### Step 2: Upload Files via FTP

```bash
# Using FileZilla FTP client:
1. Connect to server: sftp://your-ip
2. Username: your-username
3. Password: your-password
4. Upload all files to public_html/
5. Ensure index.html is in root
6. Ensure admin.html is accessible
7. Ensure all CSS/JS files are uploaded
```

### Step 3: Install SSL Certificate

```bash
# Using Let's Encrypt (Free):
1. SSH into server
2. Install Certbot:
   sudo apt-get install certbot python3-certbot-nginx

3. Generate certificate:
   sudo certbot certonly --standalone -d furukhsaha.com -d www.furukhsaha.com

4. Auto-renew:
   sudo certbot renew --dry-run
```

### Step 4: Configure Web Server

**For Apache (.htaccess):**

```apache
# Create .htaccess in root:

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Route to index.html (for SPA-like behavior)
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [QSA,L]
  
  # Force HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  
  # Gzip compression
  <IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript
  </IfModule>
</IfModule>
```

**For Nginx:**

```nginx
server {
    listen 443 ssl http2;
    server_name furukhsaha.com;
    
    ssl_certificate /etc/letsencrypt/live/furukhsaha.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/furukhsaha.com/privkey.pem;
    
    root /var/www/html;
    index index.html;
    
    gzip on;
    gzip_types text/html text/css text/javascript application/javascript;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}

server {
    listen 80;
    server_name furukhsaha.com;
    return 301 https://$server_name$request_uri;
}
```

---

## Security Configuration

### Firebase Security Rules

**Realtime Database:**

```json
{
  "rules": {
    "categories": {
      ".read": true,
      ".write": "auth != null && root.child('admins').child(auth.uid).exists()"
    },
    "products": {
      ".read": true,
      ".write": "auth != null && root.child('admins').child(auth.uid).exists()"
    },
    "orders": {
      ".read": "auth != null && root.child('admins').child(auth.uid).exists()",
      ".write": true
    },
    "settings": {
      ".read": true,
      ".write": "auth != null && root.child('admins').child(auth.uid).exists()"
    }
  }
}
```

**Cloud Storage:**

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && 
                      request.resource.size < 5 * 1024 * 1024 &&
                      request.resource.contentType.matches('image/.*');
    }
  }
}
```

**Authentication:**

1. Enable only Email/Password auth
2. Set password requirements: Minimum 12 characters
3. Disable anonymous authentication
4. Enable 2FA for admin accounts

---

## Performance Optimization

### Enable Caching

**Firebase Hosting (automatic):**
```
- HTML: 3600 seconds (1 hour)
- CSS/JS: 31536000 seconds (1 year)
- Images: 2592000 seconds (30 days)
```

### Image Optimization

```bash
# Compress images before upload
# Using ImageMagick:
convert image.jpg -quality 85 -strip image-optimized.jpg

# Or use online tool:
https://tinypng.com
```

### Monitor Performance

```bash
# Use Firebase Console:
1. Go to Performance tab
2. View page speed metrics
3. Identify slow pages
4. Check database query times
```

---

## Monitoring & Alerts

### Firebase Monitoring

1. **Database**:
   - Monitor read/write operations
   - Check for spike in costs
   - Review security rules violations

2. **Storage**:
   - Monitor upload/download volumes
   - Check for unauthorized access
   - Review storage quota usage

3. **Authentication**:
   - Monitor login attempts
   - Check for suspicious IPs
   - Review failed auth attempts

4. **Analytics** (optional):
   - Track user behavior
   - Monitor conversion rates
   - Identify popular menu items

### Set Up Alerts

```javascript
// Monitor function calls (in Firestore):
firebase.functions()
  .httpsCallable('monitorPerformance')()
  .then(result => {
    console.log('Performance:', result.data);
  });
```

---

## Backup & Recovery

### Daily Backup to Cloud Storage

```bash
# Firebase automatic backups:
1. Firebase Console → Realtime Database
2. Backups tab → Check automatic backups enabled
3. Retention: 30 days (free tier)

# Manual backup:
firebase database:get / > backup.json
```

### Monthly Backup to External Storage

```bash
#!/bin/bash
# Save as backup.sh

DATE=$(date +%Y-%m-%d)
firebase database:get / > "backup-$DATE.json"
aws s3 cp "backup-$DATE.json" s3://my-backup-bucket/

# Schedule via Cron:
0 2 1 * * /path/to/backup.sh  # Runs at 2 AM on 1st of month
```

### Disaster Recovery

```javascript
// Restore from backup:
const backup = require('./backup.json');
db.ref('/')
  .set(backup)
  .then(() => console.log('Restored!'))
  .catch(error => console.error('Restore failed:', error));
```

---

## Maintenance Schedule

### Daily
- Check order feed
- Monitor Firebase console
- Review error logs

### Weekly
- Create manual database backup
- Test admin login
- Check image uploads working

### Monthly
- Export order data for accounting
- Archive orders older than 3 months
- Update admin users (remove inactive)
- Review Firebase performance metrics

### Quarterly
- Security audit (Firebase rules)
- Update Firebase SDK
- Test disaster recovery
- Performance optimization review

---

## Troubleshooting Deployment

### Issue: 404 on /admin.html

**Solution:**
1. Verify `admin.html` exists in root directory
2. Check firebase.json rewrites config
3. Redeploy: `firebase deploy`

### Issue: Firebase config not loaded

**Solution:**
1. Check `js/firebase-config.js` is in root
2. Verify path in HTML: `<script src="/js/firebase-config.js"></script>`
3. Check browser console for errors

### Issue: Images not loading

**Solution:**
1. Verify Cloud Storage bucket name
2. Check Storage rules allow public read
3. Verify image URLs in database are correct
4. Test image upload from admin panel

### Issue: Service Worker not caching

**Solution:**
1. Verify `sw.js` is in root
2. Check HTTPS enabled
3. Look for service worker errors in console
4. Unregister old workers: DevTools → Application

---

## Cost Management

### Firebase Free Tier Limits
- Realtime Database: 1 GB storage
- Cloud Storage: 5 GB storage
- Hosting: 10 GB bandwidth
- Auth: 50K login attempts/day

### Upgrading to Paid Plan
- Only pay for usage OVER free tier
- Price: ~$5-50/month typical
- Enter billing details in Firebase Console

### Cost Optimization Tips
1. Archive old orders quarterly
2. Compress images before upload
3. Use Cloud CDN for frequently accessed images
4. Limit database listeners on customer site
5. Set appropriate database retention policies

---

## Custom Domain Setup Examples

### GoDaddy
1. Login to GoDaddy account
2. Go to DNS Management
3. Edit DNS records
4. Add Firebase CNAME or A records
5. Wait 24-48 hours for propagation

### Namecheap
1. Login to Namecheap
2. Go to Dashboard → Domain List
3. Click Manage
4. Go to Advanced DNS tab
5. Add Firebase records

### Google Domains
1. Go to Google Domains dashboard
2. Select your domain
3. Click DNS in left sidebar
4. Add custom records
5. Firebase auto-verifies

---

## Post-Deployment Checklist

- [ ] Domain points to Firebase/server
- [ ] HTTPS working on all pages
- [ ] Admin login functional
- [ ] Menu displaying correctly
- [ ] Images loading from Cloud Storage
- [ ] WhatsApp integration working
- [ ] Cart functionality operational
- [ ] Service Worker registered
- [ ] PWA installable on mobile
- [ ] Offline mode working
- [ ] Database backup created
- [ ] Admin users notified
- [ ] Alert monitoring enabled
- [ ] Analytics dashboard set up
- [ ] Support documentation accessible

---

## Support & Maintenance

### Getting Help
- Firebase Support: https://firebase.google.com/support
- Community Discord: web.dev/community
- GitHub Issues: Report bugs

### Emergency Support
- Firebase Console: Real-time status
- WhatsApp: +966596716622
- Email: admin@furukhsaha.com

---

## Version Control (Git)

```bash
# Initialize git repo
git init
git add .
git commit -m "Initial production deployment"

# Create main and dev branches
git branch dev
git checkout dev
# Make changes on dev, test, then merge to main

# Deploy from main branch only
git checkout main
firebase deploy
```

---

**Last Updated**: April 2026
**Deployment Version**: 1.0.0
**Status**: ✅ Ready for Production
