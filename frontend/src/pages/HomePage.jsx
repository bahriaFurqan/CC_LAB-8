import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ProductCard, LoadingSpinner, ErrorMessage } from '../components/SharedComponents';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const search = searchParams.get('search') || '';
        const category = searchParams.get('category') || '';
        
        let url = '/api/products';
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (category) params.append('category', category);
        if (params.toString()) url += '?' + params.toString();

        const response = await axios.get(url);
        const data = response.data;
        // Ensure we only set an array for products to avoid runtime errors
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          console.warn('Unexpected /api/products response shape:', data);
          setProducts([]);
        }
        setError(null);
      } catch (err) {
        setError('Failed to fetch products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  return (
    <div className="container">
      <h1>Welcome to Our Store</h1>
      <p style={{ marginBottom: '2rem' }}>Browse our selection of quality products</p>

      {error && <ErrorMessage message={error} />}

      {loading && <LoadingSpinner />}

      {!loading && products.length === 0 && (
        <div className="message empty">
          No products found. Try a different search.
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
