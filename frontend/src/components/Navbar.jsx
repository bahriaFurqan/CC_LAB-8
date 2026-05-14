import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const displayName = user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'Admin';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const searchTerm = e.target.search.value;
    navigate(`/?search=${searchTerm}`);
  };

  return (
    <nav className="navbar">
      <a href="/" className="navbar-brand">
        🛍 E-Store
      </a>

      <form className="navbar-search" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          name="search"
          placeholder="Search products..."
        />
        <button type="submit">Search</button>
      </form>

      <div className="navbar-links">
        <a href="/cart">
          🛒 Cart
          {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
        </a>

        {user ? (
          <>
            <span>Hello, {displayName}</span>
            {user.role === 'admin' && (
              <>
                <a href="/admin">Admin</a>
                <a href="/admin/product">Add Product</a>
              </>
            )}
            <a href="/orders">Orders</a>
            <button
              onClick={handleLogout}
              className="btn btn-secondary"
              style={{ padding: '0.25rem 0.5rem' }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </>
        )}
      </div>
    </nav>
  );
}
