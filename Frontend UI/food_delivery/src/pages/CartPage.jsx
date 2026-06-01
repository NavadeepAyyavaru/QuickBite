import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, Trash2, Plus, Minus,
  MapPin, ChevronRight, ArrowLeft,
  Tag, AlertCircle, CheckCircle2
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { placeOrder } from '../api/orderApi'
import toast from 'react-hot-toast'

// Delivery fee logic
const DELIVERY_FEE    = 40
const FREE_DELIVERY   = 499   // free above this amount
const PLATFORM_FEE   = 10

export default function CartPage() {
  const navigate                          = useNavigate()
  const { user }                          = useAuth()
  const {
    cartItems,
    cartRestaurantId,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalAmount,
  } = useCart()

  const [address,   setAddress]   = useState('')
  const [loading,   setLoading]   = useState(false)
  const [coupon,    setCoupon]    = useState('')
  const [discount,  setDiscount]  = useState(0)
  const [couponMsg, setCouponMsg] = useState(null)

  // ── Price Calculations ────────────────────
  const deliveryFee = totalAmount >= FREE_DELIVERY ? 0 : DELIVERY_FEE
  const grandTotal  = totalAmount + deliveryFee + PLATFORM_FEE - discount

  // ── Coupon Logic ──────────────────────────
  const applyCoupon = () => {
    const COUPONS = {
      'SAVOUR10': { discount: totalAmount * 0.10, msg: '10% off applied!' },
      'FIRST50':  { discount: 50,                 msg: '₹50 off applied!' },
      'FREESHIP': { discount: deliveryFee,         msg: 'Free delivery!' },
    }

    const found = COUPONS[coupon.toUpperCase()]
    if (found) {
      setDiscount(found.discount)
      setCouponMsg({ type: 'success', text: found.msg })
    } else {
      setDiscount(0)
      setCouponMsg({ type: 'error', text: 'Invalid coupon code' })
    }
  }

  // ── Place Order ───────────────────────────
  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      toast.error('Please enter a delivery address')
      return
    }
    if (cartItems.length === 0) {
      toast.error('Your cart is empty')
      return
    }

    setLoading(true)
    try {
      // Build payload matching your Spring Boot Order entity
      const payload = {
        customerName:    user.email,
        restaurantName:  cartItems[0]?.restaurantName || '',
        totalAmount:     grandTotal,
        deliveryAddress: address,
        items: cartItems.map(i => ({
          menuItemId: i.id,
          name:       i.name,
          quantity:   i.quantity,
          price:      i.price,
        })),
      }

      await placeOrder(payload)

      clearCart()
      toast.success('Order placed successfully! 🎉')
      navigate('/orders')

    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  // ── Empty Cart ────────────────────────────
  if (cartItems.length === 0) {
    return (
      <div className="page-enter" style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '360px' }}>
          <div style={{
            width: '100px',
            height: '100px',
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--space-xl)',
            fontSize: '48px',
          }}>
            🛒
          </div>
          <h2 style={{ marginBottom: 'var(--space-sm)' }}>
            Your cart is empty
          </h2>
          <p style={{
            fontSize: '15px',
            marginBottom: 'var(--space-xl)',
          }}>
            Browse our restaurants and add something delicious
          </p>
          <Link to="/restaurants">
            <button className="btn btn-primary" style={{
              padding: '12px 32px',
              fontSize: '15px',
            }}>
              Browse Restaurants
              <ChevronRight size={16} />
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter">

      {/* ── Page Header ──────────────────── */}
      <div style={{
        background: 'var(--color-bg-card)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-xl) 0',
      }}>
        <div className="container">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(-1)}
            style={{ marginBottom: 'var(--space-md)', fontSize: '13px' }}
          >
            <ArrowLeft size={15} /> Back
          </button>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div>
              <h1 style={{ marginBottom: '4px' }}>Your Cart</h1>
              <p style={{ fontSize: '14px' }}>
                {totalItems} item{totalItems !== 1 ? 's' : ''} •{' '}
                ₹{totalAmount.toFixed(2)}
              </p>
            </div>
            <button
              className="btn btn-ghost"
              onClick={() => {
                clearCart()
                toast('Cart cleared', { icon: '🗑️' })
              }}
              style={{ fontSize: '13px', color: 'var(--color-error)' }}
            >
              <Trash2 size={14} />
              Clear Cart
            </button>
          </div>
        </div>
      </div>

      {/* ── Main Content ─────────────────── */}
      <div className="container" style={{
        padding: 'var(--space-xl) var(--space-lg)',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: 'var(--space-xl)',
          alignItems: 'flex-start',
        }}>

          {/* ════ LEFT COLUMN ════ */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-lg)',
          }}>

            {/* Cart Items Card */}
            <div className="card" style={{ overflow: 'visible' }}>
              <div style={{
                padding: 'var(--space-md) var(--space-lg)',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <h3 style={{ fontSize: '16px' }}>
                  <ShoppingCart
                    size={16}
                    style={{ marginRight: '8px', verticalAlign: 'middle' }}
                  />
                  Order Items
                </h3>
                <Link
                  to={`/menu/${cartRestaurantId}`}
                  style={{ fontSize: '13px', color: 'var(--color-primary)' }}
                >
                  + Add more
                </Link>
              </div>

              {/* Items list */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
              }}>
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-md)',
                      padding: 'var(--space-md) var(--space-lg)',
                      borderBottom: index < cartItems.length - 1
                        ? '1px solid var(--color-border)'
                        : 'none',
                      transition: 'background 0.2s ease',
                    }}
                  >
                    {/* Item emoji */}
                    <div style={{
                      width: '44px',
                      height: '44px',
                      background: 'var(--color-bg-elevated)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '22px',
                      flexShrink: 0,
                    }}>
                      🍽️
                    </div>

                    {/* Item info */}
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--color-text-primary)',
                        marginBottom: '2px',
                      }}>
                        {item.name}
                      </div>
                      <div style={{
                        fontSize: '13px',
                        color: 'var(--color-text-muted)',
                      }}>
                        ₹{item.price?.toFixed(2)} each
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        style={{
                          width: '28px',
                          height: '28px',
                          background: 'var(--color-bg-elevated)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--color-text-primary)',
                          transition: 'all 0.2s',
                        }}
                      >
                        <Minus size={12} />
                      </button>

                      <span style={{
                        fontSize: '15px',
                        fontWeight: '700',
                        color: 'var(--color-text-primary)',
                        minWidth: '20px',
                        textAlign: 'center',
                      }}>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        style={{
                          width: '28px',
                          height: '28px',
                          background: 'var(--color-primary)',
                          border: 'none',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#0F0F0F',
                        }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Line total */}
                    <div style={{
                      fontSize: '15px',
                      fontWeight: '700',
                      color: 'var(--color-primary)',
                      minWidth: '70px',
                      textAlign: 'right',
                    }}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--color-text-muted)',
                        padding: '4px',
                        display: 'flex',
                        borderRadius: 'var(--radius-sm)',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e =>
                        e.currentTarget.style.color = 'var(--color-error)'
                      }
                      onMouseLeave={e =>
                        e.currentTarget.style.color = 'var(--color-text-muted)'
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address Card */}
            <div className="card" style={{ padding: 'var(--space-lg)' }}>
              <h3 style={{
                fontSize: '16px',
                marginBottom: 'var(--space-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <MapPin size={16} color="var(--color-primary)" />
                Delivery Address
              </h3>

              <textarea
                className="input"
                placeholder="Enter your full delivery address..."
                value={address}
                onChange={e => setAddress(e.target.value)}
                rows={3}
                style={{
                  resize: 'vertical',
                  fontFamily: 'inherit',
                  lineHeight: '1.5',
                }}
              />

              {/* Quick address buttons */}
              <div style={{
                display: 'flex',
                gap: 'var(--space-sm)',
                marginTop: 'var(--space-sm)',
                flexWrap: 'wrap',
              }}>
                {[
                  'Home — Banjara Hills, Hyderabad',
                  'Work — HITEC City, Hyderabad',
                ].map(addr => (
                  <button
                    key={addr}
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setAddress(addr)}
                    style={{ fontSize: '12px', padding: '5px 12px' }}
                  >
                    {addr}
                  </button>
                ))}
              </div>
            </div>

            {/* Coupon Card */}
            <div className="card" style={{ padding: 'var(--space-lg)' }}>
              <h3 style={{
                fontSize: '16px',
                marginBottom: 'var(--space-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <Tag size={16} color="var(--color-primary)" />
                Coupon Code
              </h3>

              <div style={{
                display: 'flex',
                gap: 'var(--space-sm)',
              }}>
                <input
                  className="input"
                  placeholder="Enter coupon (e.g. SAVOUR10)"
                  value={coupon}
                  onChange={e => {
                    setCoupon(e.target.value)
                    setCouponMsg(null)
                  }}
                  style={{ flex: 1 }}
                />
                <button
                  className="btn btn-outline"
                  onClick={applyCoupon}
                  disabled={!coupon.trim()}
                >
                  Apply
                </button>
              </div>

              {/* Coupon feedback */}
              {couponMsg && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '8px',
                  fontSize: '13px',
                  color: couponMsg.type === 'success'
                    ? 'var(--color-success)'
                    : 'var(--color-error)',
                }}>
                  {couponMsg.type === 'success'
                    ? <CheckCircle2 size={14} />
                    : <AlertCircle size={14} />
                  }
                  {couponMsg.text}
                </div>
              )}

              {/* Hint chips */}
              <div style={{
                display: 'flex',
                gap: '6px',
                marginTop: 'var(--space-sm)',
                flexWrap: 'wrap',
              }}>
                {['SAVOUR10', 'FIRST50', 'FREESHIP'].map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCoupon(c)}
                    style={{
                      padding: '3px 10px',
                      background: 'rgba(200,168,118,0.08)',
                      border: '1px solid rgba(200,168,118,0.2)',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '11px',
                      color: 'var(--color-primary)',
                      cursor: 'pointer',
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ════ RIGHT COLUMN: Order Summary ════ */}
          <div style={{
            position: 'sticky',
            top: '80px',
          }}>
            <div className="card" style={{ padding: 'var(--space-lg)' }}>
              <h3 style={{
                fontSize: '17px',
                marginBottom: 'var(--space-lg)',
              }}>
                Order Summary
              </h3>

              {/* Price breakdown */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: 'var(--space-lg)',
              }}>
                <PriceRow
                  label={`Subtotal (${totalItems} items)`}
                  value={`₹${totalAmount.toFixed(2)}`}
                />
                <PriceRow
                  label="Delivery fee"
                  value={
                    deliveryFee === 0
                      ? <span style={{ color: 'var(--color-success)' }}>
                          FREE
                        </span>
                      : `₹${deliveryFee.toFixed(2)}`
                  }
                />
                <PriceRow
                  label="Platform fee"
                  value={`₹${PLATFORM_FEE.toFixed(2)}`}
                />
                {discount > 0 && (
                  <PriceRow
                    label="Coupon discount"
                    value={
                      <span style={{ color: 'var(--color-success)' }}>
                        − ₹{discount.toFixed(2)}
                      </span>
                    }
                  />
                )}

                {/* Divider */}
                <div style={{
                  height: '1px',
                  background: 'var(--color-border)',
                  margin: '4px 0',
                }} />

                {/* Grand total */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: 'var(--color-text-primary)',
                  }}>
                    Total
                  </span>
                  <span style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: 'var(--color-primary)',
                  }}>
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Free delivery progress */}
              {totalAmount < FREE_DELIVERY && (
                <div style={{
                  background: 'var(--color-bg-elevated)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-md)',
                  marginBottom: 'var(--space-lg)',
                }}>
                  <p style={{
                    fontSize: '12px',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '8px',
                  }}>
                    Add ₹{(FREE_DELIVERY - totalAmount).toFixed(2)} more
                    for <strong style={{ color: 'var(--color-success)' }}>
                      FREE delivery
                    </strong>
                  </p>
                  {/* Progress bar */}
                  <div style={{
                    height: '4px',
                    background: 'var(--color-border)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.min(
                        (totalAmount / FREE_DELIVERY) * 100,
                        100
                      )}%`,
                      background: 'var(--color-primary)',
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 0.4s ease',
                    }} />
                  </div>
                </div>
              )}

              {/* Address warning */}
              {!address.trim() && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px var(--space-md)',
                  background: 'rgba(232,168,56,0.08)',
                  border: '1px solid rgba(232,168,56,0.2)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: 'var(--space-md)',
                  fontSize: '13px',
                  color: 'var(--color-warning)',
                }}>
                  <AlertCircle size={14} />
                  Please add a delivery address
                </div>
              )}

              {/* Place Order Button */}
              <button
                className="btn btn-primary"
                onClick={handlePlaceOrder}
                disabled={loading || !address.trim()}
                style={{
                  width: '100%',
                  padding: '14px',
                  fontSize: '16px',
                  fontWeight: '600',
                }}
              >
                {loading ? (
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}>
                    <span style={{
                      width: '16px',
                      height: '16px',
                      border: '2px solid rgba(0,0,0,0.3)',
                      borderTop: '2px solid #0F0F0F',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                      display: 'inline-block',
                    }} />
                    Placing order...
                  </span>
                ) : (
                  <>
                    Place Order • ₹{grandTotal.toFixed(2)}
                    <ChevronRight size={16} />
                  </>
                )}
              </button>

              {/* Trust badges */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 'var(--space-lg)',
                marginTop: 'var(--space-md)',
              }}>
                {['🔒 Secure', '⚡ Fast', '✅ Trusted'].map(t => (
                  <span key={t} style={{
                    fontSize: '11px',
                    color: 'var(--color-text-muted)',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Helper Components ─────────────────────────────────────

function PriceRow({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span style={{
        fontSize: '14px',
        color: 'var(--color-text-secondary)',
      }}>
        {label}
      </span>
      <span style={{
        fontSize: '14px',
        fontWeight: '500',
        color: 'var(--color-text-primary)',
      }}>
        {value}
      </span>
    </div>
  )
}