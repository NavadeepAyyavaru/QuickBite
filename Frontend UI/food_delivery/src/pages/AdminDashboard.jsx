import { useState, useEffect, useMemo } from 'react'
import {
  TrendingUp, ShoppingBag, Store, Users,
  RefreshCw, Search, ShieldCheck, Check,
  Trash2, ToggleLeft, ToggleRight
} from 'lucide-react'
import { getAllOrders, updateOrderStatus, cancelOrder } from '../api/orderApi'
import { getAllRestaurants } from '../api/restaurantApi'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState('orders') // 'orders' | 'restaurants'

  // Filters
  const [orderSearch, setOrderSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const fetchData = async (showToast = false) => {
    try {
      if (showToast) setRefreshing(true)
      const [ordersRes, restRes] = await Promise.all([
        getAllOrders(),
        getAllRestaurants()
      ])
      setOrders(ordersRes.data)
      setRestaurants(restRes.data)
      if (showToast) toast.success("Dashboard metrics updated!")
    } catch (err) {
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Update order status handler
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await updateOrderStatus(orderId, newStatus)
      setOrders(prev => prev.map(o => o.id === orderId ? res.data : o))
      toast.success(`Order #${orderId} status updated to ${newStatus}`)
    } catch {
      toast.error("Failed to update status")
    }
  }

  // Delete/Cancel order
  const handleCancelOrder = async (orderId) => {
    if (!window.confirm(`Are you sure you want to cancel order #${orderId}?`)) {
      return
    }
    try {
      const res = await cancelOrder(orderId)
      setOrders(prev => prev.map(o => o.id === orderId ? res.data : o))
      toast.success(`Order #${orderId} canceled`)
    } catch {
      toast.error("Failed to cancel order")
    }
  }

  // Toggle restaurant open status (simulated client-side)
  const handleToggleRestaurantOpen = (restaurantId) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === restaurantId) {
        const updated = { ...r, isOpen: !r.isOpen }
        toast.success(`${r.name} is now ${updated.isOpen ? 'OPEN' : 'CLOSED'}`)
        return updated
      }
      return r
    }))
  }

  // Metrics calculations
  const metrics = useMemo(() => {
    const totalOrders = orders.length
    const totalRevenue = orders
      .filter(o => o.status === 'DELIVERED')
      .reduce((sum, o) => sum + (o.totalAmount || 0), 0)
    const totalRest = restaurants.length
    const uniqueCustomers = new Set(orders.map(o => o.customerName)).size

    return { totalRevenue, totalOrders, totalRest, uniqueCustomers }
  }, [orders, restaurants])

  // Filtered orders
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch = 
        String(o.id).includes(orderSearch) ||
        o.customerName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.restaurantName?.toLowerCase().includes(orderSearch.toLowerCase())
      
      const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [orders, orderSearch, statusFilter])

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'PLACED':
      case 'PENDING':
        return 'badge-warning'
      case 'PREPARING':
        return 'badge-info'
      case 'OUT_FOR_DELIVERY':
        return 'badge-gold'
      case 'DELIVERED':
        return 'badge-success'
      case 'CANCELED':
        return 'badge-error'
      default:
        return 'badge-ghost'
    }
  }

  if (loading) {
    return <Loader text="Loading admin analytics..." />
  }

  return (
    <div className="page-enter" style={{ minHeight: '85vh', paddingBottom: 'var(--space-3xl)' }}>
      
      {/* ── Page Header ──────────────────────── */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(200,168,118,0.05) 0%, transparent 100%), var(--color-bg-card)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-2xl) 0 var(--space-xl)',
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-md)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ShieldCheck size={16} color="var(--color-primary)" />
              <span style={{
                fontSize: '13px',
                color: 'var(--color-primary)',
                fontWeight: '600',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}>
                Management Console
              </span>
            </div>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: '8px' }}>
              Admin Dashboard
            </h1>
            <p>
              Overview of sales, order streams, and restaurant status
            </p>
          </div>

          <button
            className="btn btn-ghost"
            onClick={() => fetchData(true)}
            disabled={refreshing}
            style={{ gap: '8px' }}
          >
            <RefreshCw size={14} className={refreshing ? 'spin-anim' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh Database'}
          </button>
        </div>
      </div>

      {/* ── Analytics Metrics Row ─────────────── */}
      <div className="container" style={{ marginTop: 'var(--space-xl)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'var(--space-lg)',
          marginBottom: 'var(--space-2xl)',
        }}>
          {/* Revenue */}
          <div className="card" style={{ padding: 'var(--space-lg)', display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(76,175,130,0.1)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-success)',
            }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '500' }}>TOTAL SALES</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-success)' }}>
                ₹{metrics.totalRevenue.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Orders */}
          <div className="card" style={{ padding: 'var(--space-lg)', display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(200,168,118,0.1)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-primary)',
            }}>
              <ShoppingBag size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '500' }}>TOTAL ORDERS</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text-primary)' }}>
                {metrics.totalOrders}
              </div>
            </div>
          </div>

          {/* Restaurants */}
          <div className="card" style={{ padding: 'var(--space-lg)', display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(91,143,212,0.1)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-info)',
            }}>
              <Store size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '500' }}>RESTAURANTS</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text-primary)' }}>
                {metrics.totalRest}
              </div>
            </div>
          </div>

          {/* Users */}
          <div className="card" style={{ padding: 'var(--space-lg)', display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(232,168,56,0.1)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-warning)',
            }}>
              <Users size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '500' }}>UNIQUE USERS</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text-primary)' }}>
                {metrics.uniqueCustomers}
              </div>
            </div>
          </div>
        </div>

        {/* ── Tabs Navigation ──────────────────── */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--color-border)',
          marginBottom: 'var(--space-xl)',
          gap: 'var(--space-md)',
        }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '12px var(--space-md)',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'orders' ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeTab === 'orders' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Orders Stream ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('restaurants')}
            style={{
              padding: '12px var(--space-md)',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'restaurants' ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: activeTab === 'restaurants' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Restaurant Statuses ({restaurants.length})
          </button>
        </div>

        {/* ── Tab Content: Orders ─────────────── */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            
            {/* Orders Stream Controls */}
            <div style={{
              display: 'flex',
              gap: 'var(--space-md)',
              flexWrap: 'wrap',
              alignItems: 'center',
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              padding: 'var(--space-md) var(--space-lg)',
              borderRadius: 'var(--radius-lg)',
            }}>
              {/* Search */}
              <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
                <Search size={16} style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} />
                <input
                  className="input"
                  placeholder="Search by Order ID, customer email, or restaurant..."
                  value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                  style={{ paddingLeft: '38px', height: '40px' }}
                />
              </div>

              {/* Status Filter */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)', fontWeight: '500' }}>
                  Status:
                </span>
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  style={{
                    background: 'var(--color-bg-input)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--color-text-primary)',
                    padding: '8px 16px',
                    fontSize: '13px',
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PLACED">PLACED</option>
                  <option value="PENDING">PENDING</option>
                  <option value="PREPARING">PREPARING</option>
                  <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELED">CANCELED</option>
                </select>
              </div>
            </div>

            {/* Orders Table Container */}
            <div style={{
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              overflowX: 'auto',
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                textAlign: 'left',
                fontSize: '14px',
              }}>
                <thead>
                  <tr style={{
                    borderBottom: '1px solid var(--color-border)',
                    background: 'rgba(255,255,255,0.01)',
                  }}>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600' }}>ORDER ID</th>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600' }}>CUSTOMER</th>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600' }}>RESTAURANT</th>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600' }}>TOTAL</th>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600' }}>STATUS</th>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600' }}>TIMELINE LIFECYCLE</th>
                    <th style={{ padding: '16px var(--space-lg)', color: 'var(--color-text-muted)', fontWeight: '600', textAlign: 'center' }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map(order => (
                      <tr
                        key={order.id}
                        style={{
                          borderBottom: '1px solid var(--color-border)',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.005)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '14px var(--space-lg)', fontWeight: '700', color: 'var(--color-primary)' }}>
                          #{order.id}
                        </td>
                        <td style={{ padding: '14px var(--space-lg)', color: 'var(--color-text-primary)' }}>
                          {order.customerName}
                        </td>
                        <td style={{ padding: '14px var(--space-lg)', fontWeight: '500' }}>
                          {order.restaurantName}
                        </td>
                        <td style={{ padding: '14px var(--space-lg)', fontWeight: '700', color: 'var(--color-primary)' }}>
                          ₹{order.totalAmount?.toFixed(2)}
                        </td>
                        <td style={{ padding: '14px var(--space-lg)' }}>
                          <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td style={{ padding: '14px var(--space-lg)' }}>
                          {order.status !== 'DELIVERED' && order.status !== 'CANCELED' ? (
                            <select
                              value={order.status}
                              onChange={e => handleStatusChange(order.id, e.target.value)}
                              style={{
                                background: 'var(--color-bg-input)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-sm)',
                                color: 'var(--color-text-primary)',
                                padding: '4px 8px',
                                fontSize: '12px',
                                outline: 'none',
                                cursor: 'pointer',
                              }}
                            >
                              <option value="PLACED">Placed</option>
                              <option value="PREPARING">Preparing</option>
                              <option value="OUT_FOR_DELIVERY">Out For Delivery</option>
                              <option value="DELIVERED">Delivered</option>
                            </select>
                          ) : (
                            <span style={{
                              fontSize: '12px',
                              color: 'var(--color-text-muted)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}>
                              <Check size={12} color="var(--color-success)" />
                              Process finished
                            </span>
                          )}
                        </td>
                        <td style={{ padding: '14px var(--space-lg)', textAlign: 'center' }}>
                          {order.status !== 'DELIVERED' && order.status !== 'CANCELED' ? (
                            <button
                              onClick={() => handleCancelOrder(order.id)}
                              className="btn"
                              style={{
                                padding: '4px 8px',
                                fontSize: '11px',
                                color: 'var(--color-error)',
                                border: '1px solid rgba(224,85,85,0.2)',
                                background: 'transparent',
                              }}
                              onMouseEnter={e => e.currentTarget.style.background = 'rgba(224,85,85,0.08)'}
                              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >
                              <Trash2 size={12} style={{ marginRight: '2px' }} />
                              Cancel
                            </button>
                          ) : (
                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>—</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                        No matching orders stream found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Tab Content: Restaurants ────────── */}
        {activeTab === 'restaurants' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 'var(--space-lg)',
          }}>
            {restaurants.map(rest => (
              <div key={rest.id} className="card" style={{ padding: 'var(--space-lg)' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 'var(--space-md)'
                }}>
                  <div>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '4px' }}>{rest.name}</h3>
                    <span className="badge badge-gold">{rest.cuisine}</span>
                  </div>
                  <span className={`badge ${rest.isOpen ? 'badge-success' : 'badge-error'}`}>
                    {rest.isOpen ? '● ACTIVE' : '● INACTIVE'}
                  </span>
                </div>

                <div style={{
                  fontSize: '13px',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  borderBottom: '1px solid var(--color-border)',
                  paddingBottom: '12px',
                  marginBottom: '12px',
                }}>
                  <div>📍 {rest.address || 'Address not listed'}</div>
                  <div>📞 {rest.phone || 'Phone not listed'}</div>
                  <div>⭐ Rating: <strong>{rest.rating || '4.0'}</strong></div>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{ fontSize: '13px', color: 'var(--color-text-primary)', fontWeight: '500' }}>
                    Open Status Toggle:
                  </span>
                  <button
                    onClick={() => handleToggleRestaurantOpen(rest.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      color: rest.isOpen ? 'var(--color-success)' : 'var(--color-text-muted)',
                      padding: 0,
                    }}
                  >
                    {rest.isOpen ? <ToggleRight size={38} /> : <ToggleLeft size={38} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
      
    </div>
  )
}
