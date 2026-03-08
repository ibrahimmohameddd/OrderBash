import { useState , useEffect, useMemo } from 'react';
import rawOrders from '../data/orders.jsx';
import LoadingSpinner from '../components/LoadingSpinner';

async function fetchOrders() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(rawOrders), 1000)
    });
}

function transformOrders(rawOrders) {
    return rawOrders.map(order => {
        const {id, customer, items, status, timestamp} = order;
        const name = customer?.name ?? "Guest";
        const city = customer?.address?.city ?? "Unknown";
        const total = items.reduce((total, item) => total + item.price, 0);
        const active = status === "delivered" || status === "shipped";
        const date = new Date(timestamp).toLocaleDateString("en-US", {year: "numeric", month: "short", day: "numeric"});
        return { id, name, city, total, active, date, status, timestamp };
    })
}

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchOrders()
      .then(data => {
        setOrders(transformOrders(data))
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching orders:', err)
        setLoading(false)
        setError(err.message || 'Failed to load orders')
      })
  }, [])

  const highValueOrders = useMemo(() => {
    return orders.filter(order => order.total > 500 && order.active);
  }, [orders]);

  const totalRevenue = useMemo(() => {
    return orders.filter(order => order.status === "delivered").reduce((acc, order) => acc + order.total, 0);
  }, [orders]);

  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) => b.timestamp - a.timestamp);
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return sortedOrders.filter(order => order.name.toLowerCase().includes(search.toLowerCase()) || order.city.toLowerCase().includes(search.toLowerCase()));
  }, [sortedOrders, search]);

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) return <p>Error loading orders: {error}</p>

  return (
    <>
    <div className="container">
        <header>
            <h1>E-Commerce Admin Dashboard</h1>
            <p className="subtitle">Order Analytics Overview</p>
        </header>

        <section className="metrics-section">
            <div className="metric-card">
                <div className="metric-label">Total Revenue</div>
                <div className="metric-value">$<span id="total">{totalRevenue.toLocaleString()}</span></div>
            </div>
            <div className="metric-card">
                <div className="metric-label">High Value Orders</div>
                <div className="metric-value" id="high-orders">{highValueOrders.length} Orders</div>
            </div>
            <div className="metric-card">
                <div className="metric-label">Total Orders</div>
                <div className="metric-value" id="total-orders">{orders.length}</div>
            </div>

            <div className="metric-card">
                <div className="metric-label">Active Orders</div>
                <div className="metric-value" id="active-orders">{orders.filter(order => order.active).length}</div>
            </div>
        </section>

        <section className="table-section">
            <h2 className="section-title">Recent Orders</h2>
            <input className="search-input" type="text" placeholder="Search orders..." 
            value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="table-container">
                <table id="orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer Name</th>
                            <th>City</th>
                            <th>Status</th>
                            <th>Total ($)</th>
                            <th>Active</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.name}</td>
                                <td>{order.city}</td>
                                <td>
                                    <span className={`badge status-${order.status}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td>{order.total}</td>
                                <td className={`badge ${order.active ? "active-true" : "active-false"}`}>{order.active ? "Active" : "Inactive"}</td>
                                <td>{order.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>

        <section className="high-value-section">
            <h2 className="section-title">High Value Orders</h2>
            <div className="high-value-cards" id="high-orders-section">
                 {highValueOrders.map(order => (
                      <div key={order.id} className="high-value-card">
                          <div className="card-header">
                              <span className="card-id">Order #{order.id}</span>
                              <span className="card-amount">${order.total}</span>
                          </div>
                          <div className="card-details">
                              <div className="card-detail">
                                  <span className="detail-label">Customer:</span>
                                  <span className="detail-value">{order.name}</span>
                              </div>
                              <div className="card-detail">
                                  <span className="detail-label">City:</span>
                                  <span className="detail-value">{order.city}</span>
                              </div>
                              <div className="card-detail">
                                  <span className="detail-label">Status:</span>
                                  <span className="detail-value">{order.status}</span>
                              </div>
                              <div className="card-detail">
                                  <span className="detail-label">Date:</span>
                                  <span className="detail-value">{order.date}</span>
                              </div>
                          </div>
                      </div>
                  ))}
            </div>
        </section>
    </div>

    </>
  )
}

export default Dashboard
