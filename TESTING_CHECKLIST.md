# Testing Checklist & Lab Report Template

## Lab Submission Checklist

### GitHub Repository
- [ ] Code pushed to GitHub
- [ ] Repository is public
- [ ] README.md is complete
- [ ] .gitignore properly configured
- [ ] No sensitive data (passwords, API keys) in repo

### Backend Testing (Postman/cURL)

#### Authentication Endpoints
- [ ] POST /api/auth/register - creates new user with hashed password
- [ ] POST /api/auth/register - rejects duplicate email
- [ ] POST /api/auth/login - returns JWT token
- [ ] POST /api/auth/login - rejects invalid credentials
- [ ] GET /api/auth/me - returns logged-in user (with token)
- [ ] GET /api/auth/me - rejects request without token

#### Product Endpoints
- [ ] GET /api/products - returns all products as array
- [ ] GET /api/products?search=laptop - filters by search term
- [ ] GET /api/products?category=Electronics - filters by category
- [ ] GET /api/products/:id - returns single product by ID
- [ ] GET /api/products/:id - returns 404 for invalid ID
- [ ] POST /api/products - creates product (admin only)
- [ ] POST /api/products - rejects non-admin users
- [ ] PUT /api/products/:id - updates product (admin only)
- [ ] DELETE /api/products/:id - deletes product (admin only)
- [ ] DELETE /api/products/:id - returns 404 for invalid ID

#### Order Endpoints
- [ ] POST /api/orders - creates order for logged-in user
- [ ] POST /api/orders - rejects unauthenticated requests
- [ ] POST /api/orders - decreases product stock
- [ ] POST /api/orders - rejects if insufficient stock
- [ ] GET /api/orders/my - returns user's orders only
- [ ] GET /api/orders - returns all orders (admin only)
- [ ] GET /api/orders - rejects non-admin users
- [ ] PUT /api/orders/:id - updates order status (admin only)
- [ ] PUT /api/orders/:id - validates status enum

### Frontend Testing

#### Navigation
- [ ] Navbar displays correctly on all pages
- [ ] Navbar shows cart item count
- [ ] Cart count updates when items added
- [ ] Login/Register buttons show when not authenticated
- [ ] User name and logout button show when authenticated
- [ ] Admin link only shows for admin users
- [ ] Search bar works and filters products

#### Home Page
- [ ] Products load and display in grid
- [ ] Product cards show image, name, price, rating
- [ ] Search functionality filters products
- [ ] Out of stock products are labeled
- [ ] Page is responsive on mobile

#### Product Detail Page
- [ ] Product image, name, price, description display
- [ ] Stock status shows correctly (in/out of stock)
- [ ] Quantity selector works (buttons and input)
- [ ] Add to cart button works
- [ ] Back button works
- [ ] Page shows 404 for invalid product ID

#### Shopping Cart
- [ ] Cart items display with image, name, price
- [ ] Quantity controls update items
- [ ] Remove button deletes items
- [ ] Subtotal, tax, and total calculate correctly
- [ ] Cart persists after page refresh (localStorage)
- [ ] Empty cart shows appropriate message
- [ ] Place Order button works (redirects after order)

#### Authentication
- [ ] Register form validates all fields
- [ ] Register rejects mismatched passwords
- [ ] Register stores token in localStorage
- [ ] Login form validates email/password
- [ ] Login redirects to home page
- [ ] Logout clears token and cart
- [ ] Protected routes redirect unauthenticated users to login

#### Order History
- [ ] Shows all user's orders
- [ ] Displays order ID, date, items count, total, status
- [ ] Status badges have correct colors
- [ ] Empty order history shows message
- [ ] Only shows user's own orders

#### Admin Dashboard
- [ ] Admin-only route blocks non-admins
- [ ] Products table displays all products
- [ ] Edit button links to product form
- [ ] Delete button removes products
- [ ] Add Product button works
- [ ] Confirmation dialog before delete

#### Admin Product Form
- [ ] All required fields are validated
- [ ] Form submits with all field types
- [ ] Edit mode pre-fills form with product data
- [ ] Create mode starts with empty form
- [ ] Success message shows after submit
- [ ] Redirects to admin dashboard after submit
- [ ] Cancel button works

### Integration Testing

#### User Flow 1: Browse & Purchase
- [ ] User can see products on home page
- [ ] User can search and filter products
- [ ] User can view product details
- [ ] User can add products to cart
- [ ] User can view and modify cart
- [ ] User can register new account
- [ ] User can place order
- [ ] Order appears in order history

#### User Flow 2: Admin Management
- [ ] Admin can create new products
- [ ] Admin can edit product details
- [ ] Admin can delete products
- [ ] Stock decreases when order placed
- [ ] Admin can view all orders
- [ ] Admin can update order status

#### Security Testing
- [ ] Passwords are hashed (check MongoDB)
- [ ] JWT tokens expire (verify expiration time)
- [ ] Admin routes reject non-admin users
- [ ] Cart doesn't leak other users' data
- [ ] API requires Authorization header where needed

### Database Testing

#### MongoDB Collections
- [ ] Users collection has correct schema
- [ ] Products collection has all required fields
- [ ] Orders collection stores items with product refs
- [ ] Indexes exist for common queries
- [ ] Sample products were seeded correctly

```javascript
// Verify in MongoDB
db.products.count() // Should be 12+
db.users.findOne() // Check password is hashed
db.orders.findOne() // Check structure
```

### Performance & UI

- [ ] Pages load in less than 2 seconds
- [ ] No console errors (F12)
- [ ] No console warnings
- [ ] Images load properly
- [ ] Forms are user-friendly
- [ ] Error messages are clear
- [ ] Loading spinners show during API calls
- [ ] Mobile responsive (test on mobile device)

## Lab Report Template

### Title
**Full-Stack E-Commerce Web Application (Amazon Clone)**

### Introduction
- Objectives of the project
- Technologies used (React, Node.js, MongoDB)
- Problem statement and solution

### Architecture & Design

#### Backend Architecture
```
Express Server (Port 5000)
├── Routes (REST API)
├── Controllers/Middleware
├── Models (Mongoose)
└── Database (MongoDB)
```

#### Frontend Architecture
```
React App (Port 3000)
├── Pages
├── Components
├── Context (Auth & Cart)
├── Axios (API calls)
└── React Router (Navigation)
```

#### Database Schema
- Product Schema (fields, validations)
- User Schema (fields, password hashing)
- Order Schema (structure, relationships)

### Implementation Details

#### Session 1: Setup & Database
- Initialized Node.js project
- Installed dependencies
- Created MongoDB schemas
- Seeded 12 sample products
- Tested database connection

#### Session 2: Backend API
- Implemented product CRUD routes
- Implemented authentication (register/login)
- Created JWT middleware
- Implemented order routes
- All endpoints tested with Postman

#### Session 3: Frontend & Integration
- Set up React with Vite
- Created all required pages
- Implemented Context API for state
- Built Navbar with search functionality
- Tested end-to-end flows

### Testing Results

#### API Endpoint Test Results
```
✓ GET /api/products - 200 OK
✓ POST /api/auth/register - 201 Created
✓ POST /api/auth/login - 200 OK
✓ POST /api/orders - 201 Created
... (include all tested endpoints)
```

#### Frontend Test Results
- Home page: ✓ Products load, search works
- Product detail: ✓ Add to cart works
- Cart: ✓ Total calculates correctly
- Auth: ✓ Login/Register works
- Orders: ✓ Shows user orders only
- Admin: ✓ CRUD operations work

### Screenshots (Required)
Include:
1. Home page with products
2. Product detail page
3. Shopping cart page
4. Login/Register form
5. Order history page
6. Admin dashboard
7. Postman API test results
8. MongoDB data in Compass

### Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| CORS errors | Configured CORS middleware in Express |
| JWT not persisting | Stored token in localStorage |
| Cart not updating | Used proper state management with Context |
| Stock not decreasing | Added stock update in order creation |

### Features Implemented

#### MVP (Required)
- ✓ Product listing with search
- ✓ Product detail page
- ✓ User registration & login
- ✓ Shopping cart
- ✓ Order placement
- ✓ Admin product management

#### Bonus Features (Optional)
- Search and category filtering
- Star ratings display
- Order status tracking
- Stock status indicators
- Responsive design
- Form validation
- Error handling

### Code Quality

- Modular code structure
- Proper error handling
- Input validation
- Consistent naming conventions
- Comments where necessary
- DRY principles followed

### Deployment (Optional)

If deployed, include:
- Backend URL (Heroku/Railway)
- Frontend URL (Vercel/Netlify)
- Live demo link
- Deployment steps

### Conclusion

Summary of:
- What was learned
- What worked well
- What could be improved
- Potential future enhancements

### Appendix

#### Key Files
- backend/server.js - Main server file
- backend/routes/*.js - API routes
- frontend/src/App.jsx - Main React component
- frontend/src/pages/*.jsx - Page components

#### Dependencies
```json
Backend: express, mongoose, jsonwebtoken, bcryptjs, cors
Frontend: react, react-router-dom, axios
```

#### Instructions to Run
1. MongoDB setup
2. Backend: npm install && npm run dev
3. Frontend: npm install && npm run dev
4. Visit http://localhost:3000

---

## How to Document Screenshots

1. **Home Page Screenshot**
   - Show product grid
   - Show search bar
   - Show navbar with cart count

2. **Postman Test**
   - Show successful POST /register
   - Show token in response
   - Show GET /products response

3. **MongoDB Compass**
   - Show products collection
   - Show users collection
   - Show orders collection

4. **Browser DevTools**
   - Show Network tab with API calls
   - Show localStorage with token
   - Show Console (no errors)

---

## Grading Rubric (100 Marks)

| Component | Marks |
|-----------|-------|
| **Backend (30)** | |
| - Models & Database schema | 5 |
| - Authentication routes | 8 |
| - Product CRUD routes | 8 |
| - Order routes | 9 |
| **Frontend (35)** | |
| - Pages & Navigation | 8 |
| - Components & Styling | 8 |
| - State Management | 8 |
| - Forms & Validation | 6 |
| - Responsive Design | 5 |
| **Integration (20)** | |
| - API Integration | 10 |
| - End-to-end flows | 10 |
| **Testing & Documentation (15)** | |
| - Postman tests | 5 |
| - Lab Report | 5 |
| - GitHub README | 5 |
| **Bonus (up to +10)** | |
| - Extra features | +5 |
| - Deployment | +5 |

---

## How to Submit

1. Push code to GitHub
2. Create GitHub release with version tag
3. Include in submission:
   - GitHub repository link
   - Live demo URL (if deployed)
   - Lab report PDF or markdown
   - Screenshots folder
   - Postman collection JSON export

Good luck with your submission!
