## Postman Testing Guide

Below are all the API endpoints ready for testing in Postman.

### Setup in Postman

1. Create new Collection: "E-Commerce API"
2. Create Environment variables:
   - `base_url`: `http://localhost:5000`
   - `token`: (will be populated after login)

3. In each authenticated request, use header:
   ```
   Authorization: Bearer {{token}}
   ```

---

## Auth Endpoints

### 1. Register User
```
POST {{base_url}}/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
**Expected Response**: 201 Created
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Test User",
    "email": "test@example.com",
    "role": "customer"
  }
}
```

### 2. Login User
```
POST {{base_url}}/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```
**Expected Response**: 200 OK
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Test User",
    "email": "test@example.com",
    "role": "customer"
  }
}
```
**Action**: Copy token to environment variable `token`

### 3. Get Current User (Protected)
```
GET {{base_url}}/api/auth/me
Authorization: Bearer {{token}}
```
**Expected Response**: 200 OK
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Test User",
  "email": "test@example.com",
  "role": "customer",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Product Endpoints

### 4. Get All Products
```
GET {{base_url}}/api/products
```
**Expected Response**: 200 OK (array of products)

### 5. Get Products with Search
```
GET {{base_url}}/api/products?search=laptop
```
**Expected Response**: 200 OK (filtered products)

### 6. Get Products by Category
```
GET {{base_url}}/api/products?category=Electronics
```

### 7. Get Single Product
```
GET {{base_url}}/api/products/507f1f77bcf86cd799439011
```
**Expected Response**: 200 OK
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Wireless Headphones",
  "description": "High-quality wireless headphones",
  "price": 79.99,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300",
  "stock": 50,
  "rating": 4.5,
  "createdAt": "2024-01-10T10:00:00.000Z"
}
```

### 8. Create Product (Admin Only)
```
POST {{base_url}}/api/products
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "Gaming Laptop Pro",
  "description": "High-performance gaming laptop with RTX graphics",
  "price": 1499.99,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300?text=Gaming+Laptop",
  "stock": 15,
  "rating": 4.8
}
```
**Expected Response**: 201 Created
**Note**: Only works if user is admin

### 9. Update Product (Admin Only)
```
PUT {{base_url}}/api/products/507f1f77bcf86cd799439011
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "Wireless Headphones Pro",
  "description": "Updated description",
  "price": 89.99,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300",
  "stock": 45,
  "rating": 4.6
}
```

### 10. Delete Product (Admin Only)
```
DELETE {{base_url}}/api/products/507f1f77bcf86cd799439011
Authorization: Bearer {{token}}
```
**Expected Response**: 200 OK
```json
{
  "message": "Product deleted",
  "product": { ... }
}
```

---

## Order Endpoints

### 11. Create Order (Protected)
```
POST {{base_url}}/api/orders
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "items": [
    {
      "product": {
        "_id": "507f1f77bcf86cd799439011"
      },
      "quantity": 2
    },
    {
      "product": {
        "_id": "507f1f77bcf86cd799439012"
      },
      "quantity": 1
    }
  ]
}
```
**Expected Response**: 201 Created
```json
{
  "message": "Order placed successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439020",
    "user": "507f1f77bcf86cd799439011",
    "items": [
      {
        "product": "507f1f77bcf86cd799439011",
        "quantity": 2,
        "price": 79.99
      }
    ],
    "total": 159.98,
    "status": "pending",
    "createdAt": "2024-01-15T15:45:00.000Z"
  }
}
```

### 12. Get User's Orders (Protected)
```
GET {{base_url}}/api/orders/my
Authorization: Bearer {{token}}
```
**Expected Response**: 200 OK (array of user's orders)

### 13. Get All Orders (Admin Only)
```
GET {{base_url}}/api/orders
Authorization: Bearer {{token}}
```
**Expected Response**: 200 OK (all orders in system)

### 14. Update Order Status (Admin Only)
```
PUT {{base_url}}/api/orders/507f1f77bcf86cd799439020
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "status": "processing"
}
```
**Valid statuses**: "pending", "processing", "shipped", "delivered"

---

## Test Scenarios

### Scenario 1: Complete Customer Journey
1. Register new user → Copy token
2. Get all products
3. Get single product
4. Create order with 2 products
5. Get user's orders → Verify order exists

### Scenario 2: Admin Product Management
1. Login as admin user
2. Create new product
3. Get all products → Verify new product appears
4. Update product details
5. Delete product
6. Get all products → Verify product removed

### Scenario 3: Error Handling
1. Login with wrong password → Expect 401
2. Create product without admin role → Expect 403
3. Create order with invalid product ID → Expect 404
4. Get product that doesn't exist → Expect 404
5. Create order without authentication → Expect 401

### Scenario 4: Stock Management
1. Get product, note stock count (e.g., 50)
2. Create order for 20 units
3. Get same product → Stock should be 30

---

## Common Postman Features

### Environment Variables
1. Click "Environments" → "Create"
2. Add variables:
   - `base_url`: http://localhost:5000
   - `token`: (empty, set by login response)
   - `product_id`: (set from GET products response)
   - `order_id`: (set from POST orders response)

### Pre-request Scripts
For login, add script to save token:
```javascript
// POST /api/auth/login
let jsonData = pm.response.json();
pm.environment.set("token", jsonData.token);
```

### Tests
Add tests to verify responses:
```javascript
// Tests tab in each request
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has token", function () {
    let jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('token');
});
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Please fill in all fields"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "message": "Product not found"
}
```

### 409 Conflict
```json
{
  "message": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "message": "Error message",
  "error": "Detailed error"
}
```

---

## Testing Tips

1. **Save Response Data**: Use Postman tests to extract IDs from responses
2. **Reuse Tokens**: Store login token in environment for subsequent requests
3. **Test Order**: Follow the order above for smooth testing
4. **Check Stock**: Always verify stock decreases after orders
5. **Test Permissions**: Try admin endpoints with customer account
6. **Empty Cart**: Test order placement with empty items array
7. **Validate Data**: Check that all required fields are present in responses

---

## Quick Test Flow

```
1. POST /api/auth/register → Get token
2. GET /api/products → Get product ID
3. POST /api/orders → Create order
4. GET /api/orders/my → Verify order
5. DELETE /api/products/:id → Try without admin (expect 403)
```

This should verify all major functionality works correctly!
