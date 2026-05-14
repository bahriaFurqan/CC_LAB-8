# MongoDB Atlas Setup - Step by Step Visual Guide

## 📱 Quick Steps (5 minutes)

```
1. Sign up at MongoDB Atlas (FREE)
   ↓
2. Create free cluster (M0)
   ↓
3. Create database user
   ↓
4. Allow network access
   ↓
5. Get connection string
   ↓
6. Update .env file
   ↓
7. Run: npm run seed
```

---

## 🔧 Detailed Steps

### STEP 1: Sign Up (2 minutes)

Go to: https://www.mongodb.com/cloud/atlas

```
┌─────────────────────────────────────┐
│   MongoDB Atlas Sign Up             │
├─────────────────────────────────────┤
│                                     │
│  Email: your_email@example.com ───→│ (use your real email)
│  Password: StrongPassword123 ──────→│ (save this!)
│  First Name: John                   │
│  Last Name: Doe                     │
│                                     │
│  ☑ Accept Terms                     │
│  [ CREATE ACCOUNT ]                 │
│                                     │
└─────────────────────────────────────┘

VERIFY EMAIL → Check inbox → Click link
```

---

### STEP 2: Create Free Cluster (5 minutes)

After signing in:

```
Dashboard → [ Create ] Button

Choose Deployment:
┌─────────────────────────────────────┐
│  ○ Shared (Recommended) FREE ⭐⭐⭐  │
│  • Dedicated (Paid)                 │
│  • Serverless (Paid)                │
└─────────────────────────────────────┘

Select M0 FREE forever tier

┌─────────────────────────────────────┐
│  Cloud Provider:                    │
│  ⦿ AWS     ○ Google Cloud  ○ Azure  │
│                                     │
│  Region:                            │
│  us-east-1 (N. Virginia) ← CHOOSE  │
│  (or closest to you)                │
│                                     │
│  [ CREATE DEPLOYMENT ]              │
└─────────────────────────────────────┘

⏳ Wait 5-10 minutes for cluster creation
✓ Cluster is ready when you see it on dashboard
```

---

### STEP 3: Create Database User (3 minutes)

```
Left Sidebar → Database Access

[ Add New Database User ]

┌─────────────────────────────────────┐
│  Username: ecommerceuser ──────────→│ (remember this!)
│  Password: SecurePass@123 ────────→│ (copy this!)
│  Method: ⦿ Password                 │
│                                     │
│  ☑ Autogenerate Password            │
│  [ ADD USER ]                       │
└─────────────────────────────────────┘

⚠️ SAVE YOUR CREDENTIALS:
   Username: ecommerceuser
   Password: SecurePass@123
```

---

### STEP 4: Allow Network Access (2 minutes)

```
Left Sidebar → Network Access

[ Add IP Address ]

┌─────────────────────────────────────┐
│  For development, allow all:        │
│                                     │
│  IP Address: 0.0.0.0/0 ───────────→│ (allows anywhere)
│                                     │
│  Description: Development           │
│                                     │
│  [ CONFIRM ]                        │
└─────────────────────────────────────┘

Status: IP whitelist entry added ✓
```

---

### STEP 5: Get Connection String (2 minutes)

```
Clusters (Home)

Find your cluster → [ CONNECT ]

Connection method:
┌─────────────────────────────────────┐
│  ○ MongoDB Shell                    │
│  ⦿ Drivers (Node.js)                │
│  ○ MongoDB Compass                  │
└─────────────────────────────────────┘

Driver: Node.js
Version: 4.0 or later

┌─────────────────────────────────────┐
│  mongodb+srv://ecommerceuser:      │
│  PASSWORD@cluster0.xxxxx.mongodb   │
│  .net/?retryWrites=true&w=majority │
│                                     │
│  [ COPY ]                           │
└─────────────────────────────────────┘

Your string will look like:
mongodb+srv://ecommerceuser:PASSWORD@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
```

---

### STEP 6: Update .env File (2 minutes)

File: `backend/.env`

**BEFORE:**
```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_change_this_in_production_12345
NODE_ENV=development
```

**AFTER:** Replace with your real credentials

```env
PORT=5000
MONGO_URI=mongodb+srv://ecommerceuser:SecurePass@123@cluster0.abcde.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_key_12345
NODE_ENV=development
```

⚠️ **IF PASSWORD HAS @ SYMBOL:**
```
Password: MyPass@123
Becomes: MyPass%40123

MONGO_URI=mongodb+srv://ecommerceuser:MyPass%40123@cluster0...
```

**SAVE FILE!**

---

## 🔐 Special Characters Guide

If your password has special characters:

```
! → %21    & → %26    ( → %28
@ → %40    # → %23    ) → %29
$ → %24    % → %25
```

**Example:**
```
Password: Pass@123!$
Encoded: Pass%40123%21%24

mongodb+srv://user:Pass%40123%21%24@cluster0...
```

---

## ✅ Test Connection (1 minute)

Terminal:
```powershell
cd backend

# Test if .env is loaded correctly
node -e "require('dotenv').config(); console.log('✓ MONGO_URI loaded:', process.env.MONGO_URI)"
```

Expected output:
```
✓ MONGO_URI loaded: mongodb+srv://ecommerceuser:SecurePass@123@cluster0.abcde...
```

---

## 📦 Seed Database (1 minute)

Terminal:
```powershell
cd backend

npm run seed
```

Expected output:
```
Connected to MongoDB
Cleared existing products
12 products inserted successfully
```

✓ Now your database has sample data!

---

## 🎯 Verify Collections Created

Go to MongoDB Atlas Dashboard:

```
Your Cluster → [ Browse Collections ]

You should see:
├── ecommerce (database)
│   ├── products (12 documents)
│   ├── users (empty, will populate on signup)
│   └── orders (empty, will populate on purchase)
```

---

## 🚀 Start Your Application

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev

Output: Server running on port 5000
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev

Output: Local: http://localhost:3000
```

---

## ❌ Troubleshooting

### Problem: "Cannot connect to database"

**Solution:**
1. Check .env file format is correct
2. Verify username/password are right
3. Check special characters are encoded
4. Confirm IP is whitelisted (0.0.0.0/0)

```powershell
# Debug: Print your connection string
node -e "require('dotenv').config(); console.log(process.env.MONGO_URI)"
```

### Problem: "MongooseError: connect ECONNREFUSED"

**Solution:**
- This error = trying to use local MongoDB
- You're using MongoDB Atlas (cloud)
- Ignore this error, it's using Atlas instead

### Problem: "Authentication failed"

**Solution:**
- Wrong username or password
- Password contains special chars not encoded
- Go to Atlas → Database Access → Reset password

### Problem: "No collections appearing"

**Solution:**
```powershell
# Run seed script again
npm run seed

# Verify output shows "12 products inserted"
```

---

## 📝 .env Template

Copy-paste and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://ecommerceuser:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_123456
NODE_ENV=development
```

---

## 🔒 Security Checklist

- [ ] .env is in .gitignore (don't commit!)
- [ ] Password is strong (16+ chars, mix of types)
- [ ] Special chars in password are encoded
- [ ] Don't share .env with anyone
- [ ] JWT_SECRET is different from password
- [ ] IP whitelist is correct for development

---

## Complete File Layout

```
backend/
├── .env ← ⭐ UPDATE THIS FILE
├── .env.example (example only)
├── .gitignore
├── package.json
├── server.js
├── models/
│   ├── Product.js
│   ├── User.js
│   └── Order.js
├── routes/
├── middleware/
└── scripts/
    └── seed.js ← Run: npm run seed
```

---

## 📞 Still Need Help?

### Check:
1. MongoDB Atlas status (left sidebar - Overview)
2. Your cluster is created (shows "CONNECTED")
3. Network Access shows 0.0.0.0/0
4. Database User exists (Database Access)
5. .env has correct MONGO_URI format

### Test Commands:
```powershell
# Verify .env loads
node -e "require('dotenv').config(); console.log(process.env.MONGO_URI)"

# Check backend connection
cd backend && npm run dev
```

---

Done! Your MongoDB Atlas is ready to use! 🎉
