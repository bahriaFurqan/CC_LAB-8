# Quick Start Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Git

## Step 1: MongoDB Setup

### Option A: Local MongoDB
```bash
# Windows: Download from https://www.mongodb.com/try/download/community
# Or use chocolatey:
choco install mongodb-community

# Start MongoDB
mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Copy connection string
4. Update MONGO_URI in backend/.env

## Step 2: Backend Setup & Testing

```bash
cd backend
npm install
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key_123
NODE_ENV=development
```

Seed sample products:
```bash
npm run seed
```

Start backend:
```bash
npm run dev
```

### Test Backend with cURL

```bash
# Get all products
curl http://localhost:5000/api/products

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Login (save the token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## Step 3: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit: `http://localhost:3000`

## Step 4: Test the Application

1. **Home Page**
   - Browse products grid
   - Search products using search bar
   - Click on product to see details

2. **Product Details**
   - Adjust quantity
   - Click "Add to Cart"
   - Check cart count in navbar

3. **Cart**
   - Update quantities
   - Remove items
   - See total calculation

4. **Authentication**
   - Click "Register" in navbar
   - Fill form and submit
   - Should redirect to home and show user name

5. **Checkout**
   - Go to /cart
   - Click "Place Order"
   - Verify order in /orders page

6. **Admin Panel** (if admin user)
   - Go to /admin
   - View all products
   - Click "Edit" or "Delete"
   - Click "+ Add Product"
   - Fill form and submit

## Creating Test Admin Account

### Method 1: Using MongoDB Compass
1. Open MongoDB Compass
2. Connect to your database
3. Find the 'users' collection
4. Find your user document
5. Edit and change role from "customer" to "admin"
6. Save

### Method 2: Using MongoDB CLI
```bash
mongo
use ecommerce
db.users.updateOne(
  { email: "test@example.com" },
  { $set: { role: "admin" } }
)
```

## Common Issues & Solutions

### "Cannot GET /api/products"
- Backend not running on port 5000
- CORS not configured
- API routes not imported in server.js

### "MongoServerError: connect ECONNREFUSED"
- MongoDB not running
- Wrong MONGO_URI
- Database service not started

### Cart not persisting
- localStorage might be disabled
- Check browser console for errors
- Clear browser cache and retry

### Login not working
- Check email/password match in database
- Verify JWT_SECRET is set
- Check network tab in DevTools

### Admin routes not accessible
- Verify user role is set to "admin" in database
- Re-login after changing role
- Check Authorization header in requests

## Testing with Postman

1. Download Postman from https://www.postman.com/downloads/
2. Import the following requests:

### Register
```
POST http://localhost:5000/api/auth/register
Headers: Content-Type: application/json
Body: {
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "admin123",
  "confirmPassword": "admin123"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Headers: Content-Type: application/json
Body: {
  "email": "admin@test.com",
  "password": "admin123"
}
```
Response includes: `token` - copy this for authenticated requests

### Get Products
```
GET http://localhost:5000/api/products
```

### Create Product (use token from login)
```
POST http://localhost:5000/api/products
Headers: 
  Content-Type: application/json
  Authorization: Bearer <paste_token_here>
Body: {
  "name": "Test Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300",
  "stock": 10,
  "rating": 4.5
}
```

### Place Order
```
POST http://localhost:5000/api/orders
Headers: 
  Content-Type: application/json
  Authorization: Bearer <token>
Body: {
  "items": [
    {
      "product": {
        "_id": "<product_id_from_get_products>"
      },
      "quantity": 2
    }
  ]
}
```

## Project File Structure

```
WEB LAB 13/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── User.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── auth.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── seed.js
│   ├── .env
│   ├── .gitignore
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── OrderHistoryPage.jsx
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   └── AdminProductPage.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── SharedComponents.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Next Steps

After testing:
1. Customize colors and styling
2. Add real product images
3. Implement payment gateway
4. Set up email notifications
5. Deploy to production (Vercel, Heroku, AWS)
6. Add more features (wishlist, reviews, etc.)

## Deployment Hints

### Backend (Heroku/Railway)
1. Add Procfile: `web: node server.js`
2. Set environment variables in hosting platform
3. Use MongoDB Atlas for cloud database

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy dist folder
3. Update API URL for production

## Support

For issues, check:
- Browser console (F12)
- Backend terminal output
- MongoDB connection status
- Network tab in DevTools
- Check .env file configuration
