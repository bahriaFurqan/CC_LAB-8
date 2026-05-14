# Get MongoDB URI in 30 Seconds

## Quick Copy-Paste Steps

### 1️⃣ Go to MongoDB Atlas
https://www.mongodb.com/cloud/atlas

### 2️⃣ Sign Up (FREE)
- Email + Password
- Verify email
- Create free cluster M0

### 3️⃣ Create User
Left sidebar → **Database Access**
```
Username: ecommerceuser
Password: Copy this! (keep safe)
[ ADD USER ]
```

### 4️⃣ Allow IP
Left sidebar → **Network Access**
```
[ Add IP Address ]
IP: 0.0.0.0/0
[ CONFIRM ]
```

### 5️⃣ Get Connection String
- Click cluster **[ CONNECT ]**
- Choose **Drivers** (Node.js)
- **COPY** the string

### 6️⃣ Update .env
```env
MONGO_URI=mongodb+srv://ecommerceuser:PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
```

**Replace:**
- `ecommerceuser` = your username
- `PASSWORD` = your password
- `cluster0.xxxxx` = your cluster name

### 7️⃣ Test
```powershell
cd backend
npm run seed
```

Done! ✅

---

## Your Connection String Will Look Like:

```
mongodb+srv://ecommerceuser:SecurePass123@cluster0.abcde12345.mongodb.net/ecommerce?retryWrites=true&w=majority
                  ↑ USERNAME                    ↑ PASSWORD ↑ CLUSTER NAME         ↑ DATABASE
```

---

## Special Characters in Password?

```
Use: MyPass@123
Replace @ with: %40
Result: MyPass%40123

mongodb+srv://ecommerceuser:MyPass%40123@cluster0...
```

---

## Full .env Example

```env
PORT=5000
MONGO_URI=mongodb+srv://ecommerceuser:SecurePass123@cluster0.abcde12345.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_key_12345
NODE_ENV=development
```

---

## Common Mistakes ❌

1. ❌ Missing `/ecommerce` at the end
   ✅ Should be: `...mongodb.net/ecommerce?retryWrites...`

2. ❌ Not replacing PASSWORD
   ✅ Don't use literal text, put your actual password

3. ❌ @ symbol not encoded
   ✅ Password@123 → Password%40123

4. ❌ Cluster name incomplete
   ✅ Should be full: `cluster0.abcde12345`

---

## Test Your Setup

```powershell
# 1. Go to backend folder
cd backend

# 2. Load and check .env
node -e "require('dotenv').config(); console.log(process.env.MONGO_URI)"

# 3. Should print your MongoDB URI

# 4. Seed database
npm run seed

# 5. Should say "12 products inserted"
```

---

## View Your Data

After seeding:

1. Go to MongoDB Atlas website
2. Click your cluster
3. Click **[ Browse Collections ]**
4. See:
   - Database: `ecommerce`
   - Collection: `products` (12 items)

---

## Stuck?

1. Verify MongoDB Atlas account created
2. Verify cluster is created (takes 5-10 min)
3. Verify Database Access user created
4. Verify Network Access allows 0.0.0.0/0
5. Verify connection string format
6. Check password doesn't have unencoded special chars

---

That's it! You're ready to use MongoDB Atlas! 🚀
