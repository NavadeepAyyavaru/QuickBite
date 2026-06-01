import { useState } from 'react'
import { Calendar, MapPin, Hash, ShoppingBag, XCircle } from 'lucide-react'
import { cancelOrder } from '../api/orderApi'
import toast from 'react-hot-toast'

export default function OrderCard({ order: initialOrder, onOrderCanceled }) {
  const [order, setOrder] = useState(initialOrder)
  const [canceling, setCanceling] = useState(false)

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return
    }

    setCanceling(true)
    try {
      const res = await cancelOrder(order.id)
      setOrder(res.data)
      toast.success("Order canceled successfully")
      if (onOrderCanceled) {
        onOrderCanceled(res.data)
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel order")
    } finally {
      setCanceling(false)
    }
  }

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

  const isCancelable = order.status === 'PLACED' || order.status === 'PENDING'

  return (
    <div className="card" style={{
      animation: 'fadeUp 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    }}>
      {/* ── Card Header ─────────────────────────── */}
      <div style={{
        padding: 'var(--space-md) var(--space-lg)',
        borderBottom: '1px solid var(--color-border)',
        background: 'rgba(255,255,255,0.01)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 'var(--space-sm)',
      }}>
        <div>
          <span style={{
            fontSize: '11px',
            color: 'var(--color-text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            marginBottom: '4px',
          }}>
            <Calendar size={12} />
            {new Date(order.createdAt).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '700',
            color: 'var(--color-primary)',
          }}>
            {order.restaurantName || "Delicious Restaurant"}
          </h3>
        </div>
        <span className={`badge ${getStatusBadgeClass(order.status)}`}>
          {order.status}
        </span>
      </div>

      {/* ── Card Body ───────────────────────────── */}
      <div style={{
        padding: 'var(--space-lg)',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-md)',
      }}>
        {/* Order Details: ID + Items count */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '13px',
          color: 'var(--color-text-secondary)',
          borderBottom: '1px dashed var(--color-border)',
          paddingBottom: '8px',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Hash size={13} color="var(--color-text-muted)" />
            Order ID: <strong>#{order.id}</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ShoppingBag size={13} color="var(--color-text-muted)" />
            {order.items?.length || 0} items
          </span>
        </div>

        {/* List of Items */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          maxHeight: '150px',
          overflowY: 'auto',
          paddingRight: '4px',
        }}>
          {order.items?.map((item, idx) => (
            <div key={idx} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '13px',
            }}>
              <span style={{ color: 'var(--color-text-primary)' }}>
                {item.name}{' '}
                <span style={{
                  color: 'var(--color-text-muted)',
                  fontSize: '11px',
                  fontWeight: '500',
                }}>
                  x {item.quantity}
                </span>
              </span>
              <span style={{
                color: 'var(--color-text-secondary)',
                fontWeight: '600',
              }}>
                ₹{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Address */}
        {order.deliveryAddress && (
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            fontSize: '12px',
            color: 'var(--color-text-secondary)',
            background: 'var(--color-bg-elevated)',
            padding: '10px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            marginTop: 'auto',
          }}>
            <MapPin size={14} style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }} />
            <span style={{
              lineHeight: '1.4',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}>
              {order.deliveryAddress}
            </span>
          </div>
        )}
      </div>

      {/* ── Card Footer ─────────────────────────── */}
      <div style={{
        padding: 'var(--space-md) var(--space-lg)',
        borderTop: '1px solid var(--color-border)',
        background: 'rgba(255,255,255,0.005)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Total Amount</div>
          <div style={{
            fontSize: '18px',
            fontWeight: '800',
            color: 'var(--color-primary)',
          }}>
            ₹{order.totalAmount?.toFixed(2)}
          </div>
        </div>

        {isCancelable && (
          <button
            className="btn btn-outline"
            onClick={handleCancel}
            disabled={canceling}
            style={{
              padding: '6px 14px',
              fontSize: '12px',
              color: 'var(--color-error)',
              borderColor: 'var(--color-error)',
              background: 'transparent',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(224,85,85,0.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
            }}
          >
            <XCircle size={14} />
            Cancel Order
          </button>
        )}
      </div>
    </div>
  )
}
