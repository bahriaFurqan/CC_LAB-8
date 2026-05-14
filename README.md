# E-Commerce Web Application (Amazon Clone)

A full-stack e-commerce application built with React, Node.js/Express, and MongoDB.

## Project Structure

```
.
├── backend/          # Node.js Express server
│   ├── models/       # MongoDB schemas (Product, User, Order)
│   ├── routes/       # API endpoints
│   ├── middleware/   # Authentication middleware
│   ├── scripts/      # Database seed script
│   └── server.js     # Main server file
└── frontend/         # React Vite application
    ├── src/
    │   ├── pages/     # React pages
    │   ├── components/# Reusable components
    │   ├── context/   # Auth and Cart context
    │   └── styles/    # CSS styles
    └── index.html     # Entry HTML
```

## Features

### Customer Features
- Browse products with search and filtering
- View detailed product information
- Add products to cart
- User registration and login
- View order history
- Place orders with checkout

### Admin Features
- Create, read, update, and delete products
- Manage inventory/stock
- View all orders
- Update order status

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Edit `.env` file with your MongoDB connection:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

**For MongoDB Atlas Cloud:**
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
```

Create a dedicated admin bootstrap account in the same `.env` file:

```
ADMIN_NAME=Store Administrator
ADMIN_EMAIL=admin@estore.local
ADMIN_PASSWORD=Admin@12345
```

### 3. Seed Sample Products

```bash
npm run seed
```

This inserts sample products and creates or refreshes the admin account from `.env`.

### 4. Start Backend Server

```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Products
- `GET /api/products` - Get all products (supports ?search= and ?category=)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Orders
- `POST /api/orders` - Place order (protected)
- `GET /api/orders/my` - Get user's orders (protected)
- `GET /api/orders` - Get all orders (admin only)
- `PUT /api/orders/:id` - Update order status (admin only)

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm run preview
```

## Pages and Routes

| Route | Description |
|-------|-------------|
| `/` | Home - Product listing with search |
| `/products/:id` | Product detail page |
| `/cart` | Shopping cart |
| `/login` | User login |
| `/register` | User registration |
| `/orders` | Order history (protected) |
| `/admin` | Admin dashboard (admin only) |
| `/admin/product` | Add/Edit product (admin only) |

## Testing with Postman

### 1. Register User

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### 2. Login User

```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Save the returned token for authenticated requests.

### 3. Get Products

```
GET http://localhost:5000/api/products
```

### 4. Create Product (Admin)

```
POST http://localhost:5000/api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300",
  "stock": 50,
  "rating": 4.5
}
```

### 5. Place Order

```
POST http://localhost:5000/api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "product": {
        "_id": "product_id"
      },
      "quantity": 2
    }
  ]
}
```

## Authentication

JWT tokens are stored in localStorage on the frontend. Include the token in the Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Admin Account

The seed script creates the admin account automatically. Log in with the values you set in `.env`.

To rotate the admin identity later, update `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`, then run `npm run seed` again.

## State Management

### AuthContext
- Manages user login state
- Stores JWT token
- Provides login/logout functions

### CartContext
- Manages shopping cart items
- Persists cart to localStorage
- Provides add/remove/update functions

## Styling

The application uses custom CSS with:
- Flexbox and CSS Grid layouts
- Mobile-responsive design
- Amazon-inspired color scheme (orange #ff9900, dark blue #232f3e)
- No external UI framework required

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or Atlas is accessible
- Check MONGO_URI in .env file
- Verify network connectivity

### CORS Errors
- Backend CORS is configured to allow all origins
- Ensure frontend is making requests to correct API URL

### Authentication Issues
- Check that JWT_SECRET matches between requests
- Verify token is stored in localStorage
- Check Authorization header format: `Bearer <token>`

### Port Already in Use
- Backend default: 5000
- Frontend default: 3000
- Change in .env or vite.config.js

## Future Enhancements

- Payment integration (Stripe, PayPal)
- Email notifications
- Product reviews and ratings
- Wishlist feature
- Inventory management improvements
- Analytics dashboard
- User profile management
- Product categories and subcategories
- Advanced search filters

## License

MIT
