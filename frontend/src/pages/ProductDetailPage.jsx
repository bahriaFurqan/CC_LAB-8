import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { LoadingSpinner, ErrorMessage, SuccessMessage, StarRating } from '../components/SharedComponents';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product.stock < quantity) {
      setError('Insufficient stock');
      return;
    }

    addToCart(product, quantity);
    setMessage(`Added ${quantity} to cart`);
    setTimeout(() => {
      navigate('/cart');
    }, 1500);
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="container">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container">
        <ErrorMessage message="Product not found" />
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} className="btn btn-secondary">
          ← Back
        </button>
      </div>

      {message && <SuccessMessage message={message} />}
      {error && <ErrorMessage message={error} />}

      <div className="product-detail">
        <div>
          <img src={product.imageUrl} alt={product.name} className="detail-image" />
        </div>

        <div className="detail-info">
          <h1>{product.name}</h1>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <StarRating rating={product.rating} />

          <div
            className={`stock-status ${product.stock > 0 ? 'stock-in' : 'stock-out'}`}
          >
            {product.stock > 0
              ? `${product.stock} in stock`
              : 'Out of Stock'}
          </div>

          <h3 style={{ marginBottom: '1rem' }}>Description</h3>
          <p style={{ lineHeight: '1.6', marginBottom: '2rem' }}>
            {product.description}
          </p>

          {product.stock > 0 && (
            <>
              <div className="quantity-selector">
                <label>Quantity:</label>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="btn btn-secondary btn-sm"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                  }
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="btn btn-secondary btn-sm"
                >
                  +
                </button>
              </div>

              <button onClick={handleAddToCart} className="btn btn-primary">
                Add to Cart
              </button>
            </>
          )}

          <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#666' }}>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Added:</strong> {new Date(product.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
