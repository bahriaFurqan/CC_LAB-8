export function LoadingSpinner() {
  return <div className="spinner"></div>;
}

export function ErrorMessage({ message }) {
  return <div className="error-message">{message}</div>;
}

export function SuccessMessage({ message }) {
  return <div className="success-message">{message}</div>;
}

export function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  return (
    <span className="product-rating">
      {'★'.repeat(fullStars)}
      {hasHalfStar && '½'}
      {'☆'.repeat(5 - Math.ceil(rating))}
      {rating > 0 && <span> ({rating.toFixed(1)})</span>}
    </span>
  );
}

export function ProductCard({ product }) {
  return (
    <a href={`/products/${product._id}`} className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <StarRating rating={product.rating} />
        {product.stock === 0 && (
          <div style={{ color: '#d32f2f', fontWeight: 'bold', marginTop: '0.5rem' }}>
            Out of Stock
          </div>
        )}
      </div>
    </a>
  );
}

export function ProtectedRoute({ children, user, requiredRole = null }) {
  if (!user) {
    return (
      <div className="container">
        <div className="error-message">
          Please <a href="/login">login</a> to access this page.
        </div>
      </div>
    );
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="container">
        <div className="error-message">
          You do not have permission to access this page.
        </div>
      </div>
    );
  }

  return children;
}
