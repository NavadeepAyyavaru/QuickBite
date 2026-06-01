import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, RefreshCw, ClipboardList } from 'lucide-react'
import { getAllOrders } from '../api/orderApi'
import { useAuth } from '../context/AuthContext'
import OrderCard from '../components/OrderCard'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchOrders = async (showToast = false) => {
    try {
      if (showToast) setRefreshing(true)
      const res = await getAllOrders()
      
      // Filter orders by current user email
      const userEmail = user?.email
      const filtered = res.data.filter(order => order.customerName === userEmail)
      setOrders(filtered)
      
      if (showToast) toast.success("Orders refreshed")
    } catch (err) {
      toast.error("Failed to load orders")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const handleOrderCanceled = (updatedOrder) => {
    // Update local state to reflect the canceled status instantly
    setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o))
  }

  if (loading) {
    return <Loader text="Fetching your orders..." />
  }

  return (
    <div className="page-enter" style={{ minHeight: '80vh' }}>
      
      {/* ── Page Header ──────────────────────── */}
      <div style={{
        background: `
          linear-gradient(180deg,
            rgba(200,168,118,0.06) 0%,
            transparent 100%),
          var(--color-bg-card)
        `,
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
            <p style={{
              fontSize: '13px',
              color: 'var(--color-primary)',
              fontWeight: '600',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}>
              History
            </p>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginBottom: '8px' }}>
              My Orders
            </h1>
            <p>
              View and track all your premium food orders
            </p>
          </div>

          <button
            className="btn btn-ghost"
            onClick={() => fetchOrders(true)}
            disabled={refreshing}
            style={{ gap: '8px', padding: '10px 18px' }}
          >
            <RefreshCw size={14} className={refreshing ? 'spin-anim' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
              .spin-anim {
                animation: spin 1s linear infinite;
              }
            `}</style>
          </button>
        </div>
      </div>

      {/* ── Main Content ─────────────────────── */}
      <div className="container" style={{ padding: 'var(--space-2xl) var(--space-lg)' }}>
        {orders.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: 'var(--space-xl)',
          }}>
            {orders.map(order => (
              <OrderCard
                key={order.id}
                order={order}
                onOrderCanceled={handleOrderCanceled}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-3xl) var(--space-lg)',
            background: 'var(--color-bg-card)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
            maxWidth: '500px',
            margin: '0 auto',
          }}>
            <ClipboardList
              size={48}
              color="var(--color-text-muted)"
              style={{ marginBottom: 'var(--space-md)' }}
            />
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>
              No orders placed yet
            </h3>
            <p style={{ fontSize: '14px', marginBottom: 'var(--space-xl)' }}>
              You haven't ordered anything yet. Browse our premium restaurants to satisfy your cravings.
            </p>
            <Link to="/restaurants">
              <button className="btn btn-primary" style={{ padding: '12px 28px' }}>
                <ShoppingBag size={16} />
                Explore Restaurants
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        )}
      </div>
      
    </div>
  )
}