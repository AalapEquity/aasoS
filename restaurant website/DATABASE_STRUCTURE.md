# Firebase Database Structure

## Overview
This document outlines the complete Firebase Realtime Database structure for FURUKH SAHA.

---

## Database Schema

### Root Level
```
furukh-saha/
├── categories/
├── products/
├── orders/
├── settings/
└── admins/
```

---

## Collections

### 1. Categories
**Path:** `/categories/{categoryId}`

**Structure:**
```json
{
  "categoryId_1": {
    "id": "categoryId_1",
    "name": "Main Course",
    "description": "Grilled & Rice Dishes",
    "emoji": "🍗",
    "image": "https://storage.googleapis.com/...",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Fields:**
- `id` (string): Unique category ID (auto-generated)
- `name` (string): Category name in English
- `description` (string): Category description
- `emoji` (string): Category icon/emoji
- `image` (string): Cloud Storage URL for category image
- `createdAt` (string): ISO timestamp

---

### 2. Products
**Path:** `/products/{productId}`

**Structure:**
```json
{
  "productId_1": {
    "id": "productId_1",
    "categoryId": "categoryId_1",
    "name": "Chicken Mandi with Mandi Rice",
    "description": "Traditional Yemenite style grilled chicken served with aromatic mandi rice",
    "price": 95,
    "isSpecial": true,
    "discountPrice": 75,
    "image": "https://storage.googleapis.com/...",
    "createdAt": "2024-01-15T11:00:00.000Z"
  }
}
```

**Fields:**
- `id` (string): Unique product ID (auto-generated)
- `categoryId` (string): Reference to parent category
- `name` (string): Product name
- `description` (string): Detailed product description
- `price` (number): Regular price in SAR
- `isSpecial` (boolean): Whether item has a special offer
- `discountPrice` (number): Discounted price (if special)
- `image` (string): Cloud Storage URL for product image
- `createdAt` (string): ISO timestamp

---

### 3. Orders
**Path:** `/orders/{orderId}`

**Structure:**
```json
{
  "orderId_1": {
    "id": "orderId_1",
    "customerName": "Ahmed Mohammed",
    "customerPhone": "+966501234567",
    "customerAddress": "Riyadh, Saudi Arabia",
    "items": [
      {
        "name": "Chicken Mandi",
        "quantity": 2,
        "price": 95
      },
      {
        "name": "Mixed Salad",
        "quantity": 1,
        "price": 28
      }
    ],
    "total": 218,
    "status": "pending",
    "notes": "Add extra garlic sauce",
    "createdAt": "2024-01-15T12:00:00.000Z"
  }
}
```

**Fields:**
- `id` (string): Unique order ID (auto-generated)
- `customerName` (string): Customer full name
- `customerPhone` (string): Contact number
- `customerAddress` (string): Delivery address
- `items` (array): Array of ordered items
  - `name` (string): Item name
  - `quantity` (number): Quantity ordered
  - `price` (number): Price per unit
- `total` (number): Total order amount in SAR
- `status` (string): "pending", "confirmed", "preparing", "ready", "completed"
- `notes` (string): Special customer notes
- `createdAt` (string): ISO timestamp

---

### 4. Settings
**Path:** `/settings`

**Structure:**
```json
{
  "whatsappNumber": "+966596716622",
  "restaurantName": "FURUKH SAHA",
  "restaurantDescription": "Experience the finest Saudi Arabian cuisine...",
  "openingTime": "09:00",
  "closingTime": "23:00",
  "currency": "SAR",
  "deliveryFee": 10,
  "minimumOrder": 50,
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

**Fields:**
- `whatsappNumber` (string): Business WhatsApp number
- `restaurantName` (string): Restaurant name
- `restaurantDescription` (string): About restaurant
- `openingTime` (string): HH:mm format (24h)
- `closingTime` (string): HH:mm format (24h)
- `currency` (string): Currency code (SAR)
- `deliveryFee` (number): Delivery charge in SAR
- `minimumOrder` (number): Minimum order value in SAR
- `updatedAt` (string): ISO timestamp

---

### 5. Admins
**Path:** `/admins/{uid}`

**Structure:**
```json
{
  "uid_from_auth": {
    "email": "admin@furukhsaha.com",
    "role": "admin",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "lastLogin": "2024-01-15T10:30:00.000Z"
  }
}
```

**Fields:**
- `email` (string): Admin email
- `role` (string): "admin" or "superadmin"
- `createdAt` (string): ISO timestamp
- `lastLogin` (string): ISO timestamp

---

## Security Rules

Place these in **Firebase Realtime Database Rules** tab:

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
    },
    "admins": {
      ".read": false,
      ".write": false
    }
  }
}
```

---

## Indexes (if needed)

Firebase will prompt you to create indexes for complex queries. Accept the prompts automatically.

### Recommended Indexes:
1. **products**: `categoryId` + `createdAt` (descending)
2. **orders**: `createdAt` (descending)

---

## Data Relationships

```
Category
  ├── id
  ├── name
  └── image

Product ──→ Category (via categoryId)
  ├── id
  ├── categoryId (FK)
  ├── name
  ├── price
  └── image

Order
  ├── id
  ├── customerName
  ├── customerPhone
  ├── items (array with product names)
  └── total

Settings
  ├── whatsappNumber
  └── restaurantDescription
```

---

## Query Examples

### Get all products by category:
```javascript
database.ref('products')
  .orderByChild('categoryId')
  .equalTo('categoryId_1')
  .on('value', snapshot => { ... })
```

### Get recent orders:
```javascript
database.ref('orders')
  .orderByChild('createdAt')
  .limitToLast(10)
  .on('value', snapshot => { ... })
```

### Update product price:
```javascript
database.ref('products/productId_1').update({
  price: 85
})
```

---

## Best Practices

1. **Always validate** data before writing to database
2. **Use transactions** for critical updates
3. **Index frequently** queried fields
4. **Archive old orders** monthly (move to backup)
5. **Backup database** weekly to another location
6. **Monitor database size** (free tier has 1GB limit)

---

## Size Management

### Storage Limits (Free Tier):
- Database: 1 GB
- Storage: 5 GB
- Bandwidth: 1 GB/day

### Optimization Tips:
1. Delete old orders annually
2. Compress images before upload
3. Limit decimal places in prices (2 decimals)
4. Archive completed orders

---

**Last Updated**: April 2026
**Version**: 1.0.0
