import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useState } from 'react';
import { SuccessMessage, ErrorMessage, LoadingSpinner } from '../components/SharedComponents';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      setError('Cart is empty');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        '/api/orders',
        { items: cart },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage('Order placed successfully!');
      clearCart();
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Shopping Cart</h1>
        <div className="message empty">
          Your cart is empty. <a href="/">Continue shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {message && <SuccessMessage message={message} />}
      {error && <ErrorMessage message={error} />}
      {loading && <LoadingSpinner />}

      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.product._id} className="cart-item">
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
              />
              <div>
                <h3>{item.product.name}</h3>
                <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                  ${item.product.price.toFixed(2)} each
                </p>
                <div className="quantity-selector">
                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity - 1)
                    }
                    className="btn btn-secondary btn-sm"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(
                        item.product._id,
                        parseInt(e.target.value) || 1
                      )
                    }
                    min="1"
                  />
                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity + 1)
                    }
                    className="btn btn-secondary btn-sm"
                  >
                    +
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() => removeFromCart(item.product._id)}
                  className="btn btn-danger"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row">
            <span>Tax:</span>
            <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total:</span>
            <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '1rem', padding: '0.75rem' }}
            disabled={loading}
          >
            {user ? 'Place Order' : 'Login to Order'}
          </button>

          <a href="/" className="btn btn-secondary" style={{ display: 'block', textAlign: 'center', marginTop: '0.5rem' }}>
            Continue Shopping
          </a>
        </div>
      </div>
    </div>
  );
}
