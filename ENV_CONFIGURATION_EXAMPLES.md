# MongoDB Atlas .env Configuration Examples

## What You'll Get From MongoDB Atlas

When you complete the Atlas setup, you'll receive a connection string that looks like this:

```
mongodb+srv://ecommerceuser:MySecurePass123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

---

## How to Properly Format It

### The String Breakdown

```
mongodb+srv://ecommerceuser:MySecurePass123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
│             │                              │ │                   │ │
│             │                              │ │                   │ └─ Options
│             │                              │ │                   └───── Database host
│             │                              │ └────────────────────────── Cluster name
│             └──────────────────────────────┴─────────────────────────── Credentials
└────────────────────────────────────────────────────────────────────────── Protocol
```

### Add Database Name

MongoDB Atlas gives you: `...mongodb.net/?...`

You need to change it to: `...mongodb.net/ecommerce?...`

```
BEFORE: ...mongodb.net/?retryWrites...
AFTER:  ...mongodb.net/ecommerce?retryWrites...
                      ^^^^^^^^^^
                      Add this database name
```

---

## Real Examples

### Example 1: Simple Password

**Your Atlas credentials:**
```
Username: ecommerceuser
Password: SecurePassword123
Cluster: cluster0.abcde12345
```

**Connection string from Atlas:**
```
mongodb+srv://ecommerceuser:SecurePassword123@cluster0.abcde12345.mongodb.net/?retryWrites=true&w=majority
```

**Your .env file:**
```env
MONGO_URI=mongodb+srv://ecommerceuser:SecurePassword123@cluster0.abcde12345.mongodb.net/ecommerce?retryWrites=true&w=majority
```

---

### Example 2: Password with @ Symbol

**Your Atlas credentials:**
```
Username: ecommerceuser
Password: MyPass@123
Cluster: cluster0.xyz789
```

**Connection string from Atlas:**
```
mongodb+srv://ecommerceuser:MyPass@123@cluster0.xyz789.mongodb.net/?retryWrites=true&w=majority
```

**The Problem:** Two @ symbols - confusing!

**Solution: Encode the @ in password**
```
MyPass@123 becomes MyPass%40123
(@ symbol = %40)
```

**Your .env file:**
```env
MONGO_URI=mongodb+srv://ecommerceuser:MyPass%40123@cluster0.xyz789.mongodb.net/ecommerce?retryWrites=true&w=majority
```

---

### Example 3: Complex Password

**Your Atlas credentials:**
```
Username: ecommerceuser
Password: P@ssw0rd!#$2024
Cluster: cluster0.test999
```

**Character encodings needed:**
```
@ → %40
! → %21
# → %23
$ → %24
```

**Original password:** `P@ssw0rd!#$2024`

**Encoded password:** `P%40ssw0rd%21%232024`

**Your .env file:**
```env
MONGO_URI=mongodb+srv://ecommerceuser:P%40ssw0rd%21%232024@cluster0.test999.mongodb.net/ecommerce?retryWrites=true&w=majority
```

---

## Complete .env File Examples

### Example 1: Basic Setup

File: `backend/.env`

```env
# Server Port
PORT=5000

# MongoDB Atlas - Simple Password
MONGO_URI=mongodb+srv://ecommerceuser:SecurePassword123@cluster0.abcde12345.mongodb.net/ecommerce?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=my_super_secret_jwt_key_here_12345

# Environment
NODE_ENV=development
```

---

### Example 2: With Special Characters

File: `backend/.env`

```env
# Server Port
PORT=5000

# MongoDB Atlas - Password with special chars
# Original password: Pass@123!
# Encoded: Pass%40123%21
MONGO_URI=mongodb+srv://ecommerceuser:Pass%40123%21@cluster0.xyz789.mongodb.net/ecommerce?retryWrites=true&w=majority

# JWT Secret (also complex)
JWT_SECRET=jWt_S3cr3t!@#$2024_Ch@ng3Th1s

# Environment
NODE_ENV=development
```

---

## How to Get Your Real Connection String

### Step 1: MongoDB Atlas Dashboard

```
https://www.mongodb.com/cloud/atlas
         ↓
    (Login to account)
         ↓
    Your Clusters Page
         ↓
    Find your cluster
         ↓
    [ CONNECT ] button
         ↓
    [ Drivers ] (Node.js)
         ↓
    [ COPY ] Connection String
```

---

### Step 2: What You'll See

It will look like ONE of these:

**Option A - Simple:**
```
mongodb+srv://ecommerceuser:MyPassword@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
```

**Option B - Multiple Nodes:**
```
mongodb+srv://ecommerceuser:MyPassword@cluster0.abcde.mongodb.net/,cluster0.fghij.mongodb.net/?...
```

---

### Step 3: Customize For Your App

**Atlas gives:**
```
mongodb+srv://ecommerceuser:PASSWORD@CLUSTER.mongodb.net/?retryWrites=true&w=majority
```

**You need to add `/ecommerce` database:**
```
mongodb+srv://ecommerceuser:PASSWORD@CLUSTER.mongodb.net/ecommerce?retryWrites=true&w=majority
                                                          ^^^^^^^^^^
                                                          Add this
```

---

## Verifying Your .env File

### Check 1: Open backend/.env

```env
PORT=5000
MONGO_URI=mongodb+srv://ecommerceuser:MyPassword@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Should have:
- ✅ `mongodb+srv://` (NOT `mongodb://`)
- ✅ Username and password
- ✅ `/ecommerce` after .mongodb.net
- ✅ `?retryWrites=true&w=majority`

### Check 2: No Spaces

```
❌ WRONG:
MONGO_URI = mongodb+srv://...

✅ CORRECT:
MONGO_URI=mongodb+srv://...
```

### Check 3: No Quotes

```
❌ WRONG:
MONGO_URI="mongodb+srv://..."

✅ CORRECT:
MONGO_URI=mongodb+srv://...
```

---

## Test Your .env File

Run this command in PowerShell:

```powershell
cd backend
node -e "require('dotenv').config(); console.log('MONGO_URI:', process.env.MONGO_URI)"
```

**Expected output:**
```
MONGO_URI: mongodb+srv://ecommerceuser:MyPassword@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
```

If you see this, your .env is correct! ✅

---

## Common Mistakes

### ❌ Mistake 1: Local MongoDB URI

```env
MONGO_URI=mongodb://localhost:27017/ecommerce  ❌ WRONG
```

Should be:
```env
MONGO_URI=mongodb+srv://ecommerceuser:password@cluster0...  ✅ CORRECT
```

---

### ❌ Mistake 2: Missing Database Name

```env
MONGO_URI=mongodb+srv://ecommerceuser:pass@cluster0.xxxxx.mongodb.net?retryWrites=true  ❌ MISSING /ecommerce
```

Should be:
```env
MONGO_URI=mongodb+srv://ecommerceuser:pass@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true  ✅ HAS /ecommerce
```

---

### ❌ Mistake 3: Literal PASSWORD Text

```env
MONGO_URI=mongodb+srv://ecommerceuser:PASSWORD@cluster0...  ❌ WRONG
```

Should be:
```env
MONGO_URI=mongodb+srv://ecommerceuser:MyActualPassword123@cluster0...  ✅ CORRECT
```

---

### ❌ Mistake 4: Special Chars Not Encoded

```env
Password: Pass@123
MONGO_URI=mongodb+srv://ecommerceuser:Pass@123@cluster0...  ❌ TWO @ SYMBOLS - CONFUSING!
```

Should be:
```env
Password: Pass@123 → Encode to Pass%40123
MONGO_URI=mongodb+srv://ecommerceuser:Pass%40123@cluster0...  ✅ CORRECT
```

---

## Special Character Encoding Reference

```
Character    Encoded     In Password Like This:
-----------  ---------   ----------------------
  !          %21         Pass!123 → Pass%21123
  @          %40         Pass@123 → Pass%40123
  #          %23         Pass#123 → Pass%23123
  $          %24         Pass$123 → Pass%24123
  %          %25         Pass%123 → Pass%25123
  &          %26         Pass&123 → Pass%26123
  (          %28         Pass(123 → Pass%28123
  )          %29         Pass)123 → Pass%29123
  *          %2A         Pass*123 → Pass%2A123
  +          %2B         Pass+123 → Pass%2B123
  :          %3A         Pass:123 → Pass%3A123
  ;          %3B         Pass;123 → Pass%3B123
  <          %3C         Pass<123 → Pass%3C123
  =          %3D         Pass=123 → Pass%3D123
  >          %3E         Pass>123 → Pass%3E123
  ?          %3F         Pass?123 → Pass%3F123
  @          %40         Pass@123 → Pass%40123
  [          %5B         Pass[123 → Pass%5B123
  ]          %5D         Pass]123 → Pass%5D123
  /          %2F         Pass/123 → Pass%2F123
```

---

## Final Template

Copy this and fill in YOUR values:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=YOUR_SECRET_KEY_HERE
NODE_ENV=development
```

Replace:
- `YOUR_USERNAME` → ecommerceuser (or your chosen username)
- `YOUR_PASSWORD` → Your actual password (encode special chars!)
- `YOUR_CLUSTER` → Your cluster name from Atlas (e.g., cluster0.abcde12345)

---

## You're Ready! ✅

1. Get connection string from MongoDB Atlas
2. Add `/ecommerce` to the connection string
3. Put it in your `.env` file
4. Encode any special characters in password
5. Save file
6. Run `npm run seed`

That's it! 🎉
