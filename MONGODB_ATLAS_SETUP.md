# MongoDB Atlas Setup Guide

Complete guide to set up MongoDB Atlas cloud database and configure your project.

## Step 1: Create MongoDB Atlas Account

1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **Sign Up** (or **Sign In** if you have an account)
3. Choose sign up method:
   - Email & Password
   - Google
   - GitHub
4. Fill in your details:
   - First Name
   - Last Name
   - Email
   - Password (strong password recommended)
5. Accept terms and click **Create account**
6. Verify your email address

## Step 2: Create a Free Cluster

1. After signing in, click **Create** on the dashboard
2. Choose **Free** tier (M0 - FREE FOREVER)
3. Click **Create** button
4. Select your preferred cloud provider (AWS, Google Cloud, or Azure)
5. Select region closest to you (e.g., **us-east-1** for USA)
6. Keep default settings
7. Click **Create Deployment**

**Wait 5-10 minutes** for cluster to be created.

## Step 3: Create Database User (Credentials)

1. In the left sidebar, go to **Database Access**
2. Click **Add New Database User**
3. Fill in credentials:
   - **Username**: `ecommerceuser` (or your choice)
   - **Password**: Create strong password (copy it!)
   - **Authentication Method**: Password
4. Click **Add User**

**⚠️ Save your credentials securely - you'll need them for .env**

## Step 4: Allow Network Access

1. In left sidebar, go to **Network Access**
2. Click **Add IP Address**
3. Choose one:
   - **Allow access from anywhere** (0.0.0.0/0) - Easy for development
   - **Add current IP** - More secure

4. Click **Confirm**

## Step 5: Get Connection String

1. Go back to **Clusters** (main dashboard)
2. Find your cluster, click **Connect**
3. Choose **Drivers** (not MongoDB Shell)
4. Select:
   - **Driver**: Node.js
   - **Version**: 4.0 or later
5. Copy the connection string

It will look like:
```
mongodb+srv://ecommerceuser:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Replace:**
- `ecommerceuser` → your username
- `PASSWORD` → your actual password (no angle brackets)
- `cluster0.xxxxx` → your cluster name

## Step 6: Update .env File

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://ecommerceuser:your_actual_password@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_change_this_in_production_12345
NODE_ENV=development
```

**Key parts:**
- Replace `ecommerceuser` with your username
- Replace `your_actual_password` with your password (no spaces, special chars should be URL encoded)
- Replace `cluster0.xxxxx` with your cluster name
- Add `/ecommerce` before `?` to specify database name

### Example .env (REAL)
```env
PORT=5000
MONGO_URI=mongodb+srv://ecommerceuser:SecurePass123@cluster0.abcde.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_jwt_key_12345
NODE_ENV=development
```

## Step 7: Special Characters in Password

If your password has special characters (!, @, #, etc.), URL encode them:

| Character | Encoded |
|-----------|---------|
| ! | %21 |
| @ | %40 |
| # | %23 |
| $ | %24 |
| % | %25 |
| & | %26 |
| ( | %28 |
| ) | %29 |

**Example:**
- Password: `MyPass@123!`
- Encoded: `MyPass%40123%21`
- URI: `mongodb+srv://user:MyPass%40123%21@cluster0...`

## Step 8: Test Connection

```bash
cd backend
npm install

# Test connection
node -e "require('dotenv').config(); console.log('MONGO_URI:', process.env.MONGO_URI)"
```

If output shows your connection string, it's correct!

## Step 9: Seed Database

```bash
npm run seed
```

This will:
- Create `ecommerce` database
- Create `products` collection
- Insert 12 sample products
- Output confirmation message

## Step 10: View Data in MongoDB Atlas

1. Go to Atlas dashboard
2. Click your cluster name
3. Click **Browse Collections**
4. You should see:
   - Database: `ecommerce`
   - Collections:
     - `products` (12 documents)
     - `users` (after first registration)
     - `orders` (after first order)

## MongoDB Atlas Dashboard Features

### View Collections
1. Click cluster **Browse Collections**
2. See all databases and collections
3. Click on collection to view documents
4. Edit documents directly

### Query Data
```javascript
// In MongoDB Atlas Web Console
db.products.find({})
db.products.find({ category: "Electronics" })
db.users.find({ email: "test@example.com" })
```

### Create Indexes (Optional)
```javascript
db.products.createIndex({ name: "text", description: "text" })
db.users.createIndex({ email: 1 }, { unique: true })
```

## Troubleshooting

### Connection Error: "MongooseError: Cannot connect"
- ✓ Check MONGO_URI in .env is correct
- ✓ Verify username and password are correct
- ✓ Check special characters are URL encoded
- ✓ Ensure IP is whitelisted (Network Access)
- ✓ Check internet connection

### Error: "connect ECONNREFUSED"
- This means local MongoDB is running
- Use Atlas URI instead
- Or stop local MongoDB: `mongod --shutdown`

### Error: "Authentication failed"
- Wrong username or password
- Special characters not encoded
- Go to Database Access and reset user password

### Collections Not Appearing
- Run seed script: `npm run seed`
- Check terminal output for errors
- Verify database is `ecommerce`

## Security Best Practices

1. **Don't commit .env to Git**
   - Add `.env` to `.gitignore`
   - Already done in project

2. **Use strong password**
   - At least 16 characters
   - Mix uppercase, lowercase, numbers, symbols

3. **Restrict Network Access**
   - Don't use 0.0.0.0/0 in production
   - Use specific IP addresses

4. **Change JWT_SECRET**
   - Update `JWT_SECRET` in .env
   - Use random string generator

5. **Use Environment Variables**
   - Never hardcode credentials
   - Load from .env file

## Production Setup

For production deployment (Heroku, Railway, etc.):

1. Create environment variables in hosting platform
2. Set `MONGO_URI` in platform settings
3. Set `JWT_SECRET` in platform settings
4. Set `NODE_ENV=production`
5. Don't push .env file to repository

## Example: Heroku Deployment

```bash
# Set environment variables on Heroku
heroku config:set MONGO_URI="mongodb+srv://..."
heroku config:set JWT_SECRET="your-secret-key"
heroku config:set NODE_ENV="production"
```

## MongoDB Atlas Limits (Free Tier)

| Feature | Limit |
|---------|-------|
| Storage | 512 MB |
| Data Transfer | 10 GB/month |
| Backup | Not included |
| Regions | 1 |
| Shared Cluster | Yes |

For lab project, this is more than enough!

## Backup Your Data

Atlas automatically backs up daily. To download:

1. Go to **Backup** in left sidebar
2. Click **Restore** on a backup
3. Choose **Download**
4. Select collections to backup

## Next Steps

1. ✅ Create Atlas account
2. ✅ Create free cluster
3. ✅ Create database user
4. ✅ Allow network access
5. ✅ Get connection string
6. ✅ Update .env file
7. ✅ Run seed script
8. ✅ Start backend: `npm run dev`
9. ✅ Start frontend: `npm run dev`
10. ✅ Test on http://localhost:3000

## Useful Links

- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Node.js Driver: https://www.mongodb.com/docs/drivers/node/
- Mongoose: https://mongoosejs.com/
- Connection String Format: https://www.mongodb.com/docs/manual/reference/connection-string/

---

## Quick Reference

### .env Template
```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Terminal Commands
```bash
# Install dependencies
npm install

# Seed database
npm run seed

# Start development
npm run dev

# Test connection
node -e "require('dotenv').config(); console.log(process.env.MONGO_URI)"
```

### Sample Credentials (DO NOT USE IN PRODUCTION)
```
Username: ecommerceuser
Password: EcommerceLab@2026
Database: ecommerce
```

---

If you have any issues, check the **Troubleshooting** section above!
