# FURUKH SAHA - Admin Panel Setup Guide

## Overview
FURUKH SAHA Admin Panel is a **Progressive Web App (PWA)** that allows restaurant administrators to manage categories, products, orders, and settings in real-time through Firebase.

## Features
✅ Full Admin Control (CMS)
✅ Mobile-First UI - Responsive & Touch-Friendly
✅ Real-Time Firebase Database Integration
✅ Image Upload to Cloud Storage
✅ Live Menu Updates
✅ Order Management
✅ PWA - Installable on Home Screen
✅ Royal Maroon & Gold Theme with Cairo Font

---

## Setup Instructions

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a new project"
3. Project Name: `furukh-saha` (or your choice)
4. Enable Google Analytics (optional)
5. Create Project

### Step 2: Set Up Authentication
1. Go to **Authentication** in left sidebar
2. Click **Get Started**
3. Enable **Email/Password** authentication
4. Create admin user:
   - Email: `admin@furukhsaha.com`
   - Password: (Create a strong password)

### Step 3: Set Up Realtime Database
1. Go to **Realtime Database**
2. Click **Create Database**
3. Choose **Start in test mode** (for development)
4. Select your region
5. Create

**Database Structure (Paste in Rules tab):**
```json
{
  "rules": {
    "categories": {
      ".read": true,
      ".write": "auth != null && auth.uid == root.child('admins').child(auth.uid).val()"
    },
    "products": {
      ".read": true,
      ".write": "auth != null && auth.uid == root.child('admins').child(auth.uid).val()"
    },
    "orders": {
      ".read": "auth != null",
      ".write": true
    },
    "settings": {
      ".read": true,
      ".write": "auth != null && auth.uid == root.child('admins').child(auth.uid).val()"
    }
  }
}
```

### Step 4: Set Up Cloud Storage
1. Go to **Storage**
2. Click **Get Started**
3. Choose your region
4. Click Done

**Firestore Storage Rules:**
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Step 5: Update Firebase Config
1. Go to **Project Settings** (⚙️ icon)
2. Scroll to **Your apps** section
3. Click **Web** app (or create if needed)
4. Copy the Firebase config

5. Update `js/firebase-config.js`:
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

---

## Using the Admin Panel

### Access Admin Panel
1. Open `/admin.html` on your device
2. Login with:
   - Email: `admin@furukhsaha.com`
   - Password: (Your password)

### Create Categories
1. Go to **Categories** tab
2. Click **+ New Category**
3. Fill in:
   - Category Name (e.g., "Main Course")
   - Description
   - Emoji/Icon (e.g., 🍗)
   - Upload Category Image
4. Click **Create Category**

### Add Products
1. Go to **Products** tab
2. Click **+ New Product**
3. Select Category
4. Fill in:
   - Product Name
   - Description
   - Price in SAR
   - Toggle Special Offer (optional)
   - Set Discount Price (if special)
   - Upload Product Image
5. Click **Create Product**

### Edit Products
1. In **Products** tab, click **Edit** on any product
2. Modify details
3. Click **Update Product**

### Delete Products
1. In **Products** tab, click **Edit**
2. Click **Delete Product**

### Manage Orders
1. Go to **Orders** tab
2. View all customer orders
3. Order details include:
   - Customer info
   - Items ordered
   - Total price
   - Order date/time

### Configure Settings
1. Go to **Settings** tab
2. Update:
   - WhatsApp Business Number
   - Restaurant Description
   - Operating Hours
3. Click **Update**

---

## PWA Installation

### On Android:
1. Open `admin.html` in Chrome
2. Chrome menu → **Install app**
3. App appears on home screen

### On iPhone:
1. Open `admin.html` in Safari
2. Share icon → **Add to Home Screen**
3. App appears on home screen

---

## Real-Time Updates

When you update menu items in the admin panel:
- Customer website updates **instantly**
- Changes are visible within **500ms**
- No need to refresh website

---

## File Structure

```
restaurant website/
├── admin.html                    # Admin Panel HTML
├── index.html                    # Customer Website
├── css/
│   ├── admin.css                 # Admin Styling
│   └── styles.css                # Customer Website Styling
├── js/
│   ├── admin.js                  # Admin Panel Logic
│   ├── firebase-config.js        # Firebase Configuration
│   └── script.js                 # Customer Website Logic
├── manifest-new.json             # PWA Manifest
├── sw.js                         # Service Worker
└── images/                       # Uploaded Images (local cache)
```

---

## Important Security Notes

1. **Never commit Firebase config to public repos**
2. **Use strong admin password**
3. **Enable Two-Factor Authentication on Firebase**
4. **Set up Firebase Security Rules properly**
5. **Regularly backup database**

---

## Troubleshooting

### Images Not Uploading
- Check Cloud Storage Rules
- Ensure user is authenticated
- Check file size (max 5MB)

### Menu Not Updating
- Clear browser cache (Ctrl+Shift+Delete)
- Check Firebase Realtime Database Rules
- Verify Firebase config is correct

### Can't Login
- Verify email and password
- Check user exists in Firebase Auth
- Clear cookies and try again

### PWA Not Installing
- Check manifest.json is linked in HTML
- Use HTTPS (not HTTP)
- Service Worker must be registered

---

## Contact & Support

For Firebase issues: [Firebase Documentation](https://firebase.google.com/docs)
For PWA issues: [PWA Documentation](https://web.dev/progressive-web-apps/)

---

**Last Updated**: April 2026
**Version**: 1.0.0
