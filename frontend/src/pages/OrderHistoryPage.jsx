import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner, ErrorMessage, ProtectedRoute } from '../components/SharedComponents';

export default function OrderHistoryPage() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user || !token) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/orders/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (err) {
        setError('Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token]);

  return (
    <ProtectedRoute user={user}>
      <div className="container">
        <h1>Order History</h1>

        {error && <ErrorMessage message={error} />}
        {loading && <LoadingSpinner />}

        {!loading && orders.length === 0 && (
          <div className="message empty">
            You haven't placed any orders yet. <a href="/">Start shopping</a>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order._id.slice(-8)}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>{order.items.length} item(s)</td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>
                      <span
                        style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '4px',
                          fontSize: '0.85rem',
                          fontWeight: 'bold',
                          backgroundColor:
                            order.status === 'delivered'
                              ? '#d4edda'
                              : order.status === 'shipped'
                              ? '#d1ecf1'
                              : order.status === 'processing'
                              ? '#fff3cd'
                              : '#f8d7da',
                          color:
                            order.status === 'delivered'
                              ? '#155724'
                              : order.status === 'shipped'
                              ? '#0c5460'
                              : order.status === 'processing'
                              ? '#856404'
                              : '#721c24'
                        }}
                      >
                        {order.status.charAt(0).toUpperCase() +
                          order.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
