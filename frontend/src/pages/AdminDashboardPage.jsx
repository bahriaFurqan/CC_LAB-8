import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner, ErrorMessage, SuccessMessage, ProtectedRoute } from '../components/SharedComponents';

export default function AdminDashboardPage() {
  const { user, token } = useAuth();
  const [summary, setSummary] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [tab, setTab] = useState('overview');
  const [productQuery, setProductQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  useEffect(() => {
    if (!user || !token) return;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [summaryResponse, productsResponse] = await Promise.all([
          axios.get('/api/admin/summary', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('/api/products')
        ]);

        setSummary(summaryResponse.data);
        const prodData = productsResponse.data;
        if (Array.isArray(prodData)) {
          setProducts(prodData);
        } else if (prodData && Array.isArray(prodData.products)) {
          setProducts(prodData.products);
        } else {
          console.warn('Unexpected /api/products response shape:', prodData);
          setProducts([]);
        }

        setOrders(summaryResponse.data.recentOrders || []);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load admin dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, token]);

  const filteredProducts = useMemo(() => {
    const query = productQuery.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) => {
      return [product.name, product.category, product.description]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query));
    });
  }, [products, productQuery]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') {
      return orders;
    }

    return orders.filter((order) => order.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await axios.delete(`/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(products.filter(p => p._id !== id));
      setMessage('Product deleted successfully');
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await axios.put(
        `/api/orders/${orderId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId ? { ...order, status } : order
        )
      );

      setMessage('Order status updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order status');
    }
  };

  const stats = summary?.metrics;

  return (
    <ProtectedRoute user={user} requiredRole="admin">
      <div className="container admin-shell">
        <section className="admin-hero">
          <div>
            <p className="eyebrow">Admin Portal</p>
            <h1>Store control center</h1>
            <p>
              Manage products, track live orders, and keep the storefront healthy from a single console.
            </p>
          </div>
          <a href="/admin/product" className="btn btn-primary">
            + Add Product
          </a>
        </section>

        {error && <ErrorMessage message={error} />}
        {message && <SuccessMessage message={message} />}
        {loading && <LoadingSpinner />}

        {!loading && stats && (
          <section className="metric-grid">
            <article className="metric-card accent-blue">
              <span>Total Products</span>
              <strong>{stats.productCount}</strong>
              <small>{stats.lowStockCount} need attention</small>
            </article>
            <article className="metric-card accent-gold">
              <span>Total Orders</span>
              <strong>{stats.orderCount}</strong>
              <small>{stats.pendingOrders} pending</small>
            </article>
            <article className="metric-card accent-green">
              <span>Revenue</span>
              <strong>${Number(stats.revenue || 0).toFixed(2)}</strong>
              <small>Across all orders</small>
            </article>
            <article className="metric-card accent-slate">
              <span>Customers</span>
              <strong>{stats.customerCount}</strong>
              <small>{stats.processingOrders} processing</small>
            </article>
          </section>
        )}

        <section className="dashboard-tabs">
          <button className={tab === 'overview' ? 'tab-button active' : 'tab-button'} onClick={() => setTab('overview')}>
            Overview
          </button>
          <button className={tab === 'products' ? 'tab-button active' : 'tab-button'} onClick={() => setTab('products')}>
            Products
          </button>
          <button className={tab === 'orders' ? 'tab-button active' : 'tab-button'} onClick={() => setTab('orders')}>
            Orders
          </button>
        </section>

        {!loading && tab === 'overview' && (
          <div className="admin-grid">
            <section className="panel">
              <div className="section-header">
                <div>
                  <h2>Recent orders</h2>
                  <p>Track fulfillment progress in real time.</p>
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="message empty">No orders available yet.</div>
              ) : (
                <div className="table-scroll">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Updated</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order._id}>
                          <td>#{order._id.slice(-6).toUpperCase()}</td>
                          <td>{order.user?.name || order.user?.email || 'Unknown'}</td>
                          <td>${Number(order.total || 0).toFixed(2)}</td>
                          <td>
                            <span className={`status-pill status-${order.status}`}>{order.status}</span>
                          </td>
                          <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="panel">
              <div className="section-header">
                <div>
                  <h2>Low stock items</h2>
                  <p>Products that need replenishing soon.</p>
                </div>
              </div>

              {summary?.lowStockProducts?.length ? (
                <div className="low-stock-list">
                  {summary.lowStockProducts.map((product) => (
                    <div className="low-stock-item" key={product._id}>
                      <div>
                        <strong>{product.name}</strong>
                        <p>{product.category}</p>
                      </div>
                      <span>{product.stock} left</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="message empty">All products are in healthy stock.</div>
              )}
            </section>
          </div>
        )}

        {!loading && tab === 'products' && (
          <section className="panel">
            <div className="section-header admin-toolbar">
              <div>
                <h2>Product management</h2>
                <p>Edit catalog details, pricing, and stock.</p>
              </div>
              <div className="toolbar-actions">
                <input
                  type="text"
                  className="form-input toolbar-search"
                  placeholder="Search products..."
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                />
                <a href="/admin/product" className="btn btn-primary">
                  Add product
                </a>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="message empty">No matching products found.</div>
            ) : (
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Rating</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product._id}>
                        <td>{product.name}</td>
                        <td>{product.category}</td>
                        <td>${product.price.toFixed(2)}</td>
                        <td>
                          <span className={product.stock <= 5 ? 'status-pill status-pending' : 'status-pill status-delivered'}>
                            {product.stock}
                          </span>
                        </td>
                        <td>{Number(product.rating || 0).toFixed(1)}★</td>
                        <td>
                          <div className="actions">
                            <a href={`/admin/product?id=${product._id}`} className="btn btn-secondary btn-sm">
                              Edit
                            </a>
                            <button onClick={() => handleDelete(product._id)} className="btn btn-danger btn-sm">
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {!loading && tab === 'orders' && (
          <section className="panel">
            <div className="section-header admin-toolbar">
              <div>
                <h2>Order tracking</h2>
                <p>Update status as orders move through fulfillment.</p>
              </div>
              <select className="form-input toolbar-select" value={orderStatusFilter} onChange={(e) => setOrderStatusFilter(e.target.value)}>
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="message empty">No orders match the selected status.</div>
            ) : (
              <div className="table-scroll">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Update</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order._id}>
                        <td>#{order._id.slice(-6).toUpperCase()}</td>
                        <td>
                          <strong>{order.user?.name || 'Unknown'}</strong>
                          <div style={{ color: '#667085', fontSize: '0.85rem' }}>{order.user?.email || ''}</div>
                        </td>
                        <td>{order.items?.length || 0}</td>
                        <td>${Number(order.total || 0).toFixed(2)}</td>
                        <td>
                          <span className={`status-pill status-${order.status}`}>{order.status}</span>
                        </td>
                        <td>
                          <select
                            className="form-input status-select"
                            value={order.status}
                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </ProtectedRoute>
  );
}
