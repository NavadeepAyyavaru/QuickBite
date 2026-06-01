import { useState } from 'react'
import { Plus, Minus, ShoppingCart, Flame } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const CATEGORY_COLORS = {
  STARTER:  { bg: 'rgba(156,124,70,0.1)',  color: 'var(--color-primary)' },
  MAIN:     { bg: 'rgba(91,143,212,0.1)',  color: 'var(--color-info)' },
  DESSERT:  { bg: 'rgba(212,83,126,0.1)',  color: '#D4537E' },
  DRINK:    { bg: 'rgba(76,175,130,0.1)',  color: 'var(--color-success)' },
}

export default function MenuItemCard({ item, restaurantId, restaurantName }) {
  const { cartItems, addToCart,
          updateQuantity, cartRestaurantId } = useCart()
  const { isLoggedIn }                       = useAuth()
  const navigate                             = useNavigate()

  // Check if this item is already in cart
  const cartItem = cartItems.find(i => i.id === item.id)
  const quantity = cartItem?.quantity || 0

  const categoryStyle =
    CATEGORY_COLORS[item.category] || CATEGORY_COLORS.MAIN

  const handleAdd = () => {
    if (!isLoggedIn) {
      toast.error('Please login to add items to cart')
      navigate('/login')
      return
    }

    // Warn if switching restaurants
    if (cartRestaurantId && cartRestaurantId !== restaurantId) {
      toast(
        'Cart cleared — you can only order from one restaurant at a time',
        { icon: '⚠️' }
      )
    }

    addToCart({ ...item, restaurantName }, restaurantId)
    toast.success(`${item.name} added to cart!`)
  }

  return (
    <div
      className="card"
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: 'var(--space-md)',
        gap: 'var(--space-md)',
        opacity: item.available === false ? 0.6 : 1,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-bg-card)',
      }}
    >
      {/* ── Left: Image Panel ────────────────── */}
      {item.imageUrl && (
        <div style={{
          width: '90px',
          height: '90px',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          flexShrink: 0,
          background: 'var(--color-bg-elevated)',
          border: '1px solid rgba(163, 127, 76, 0.1)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          position: 'relative',
        }}>
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="menu-item-image"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
            }}
          />
          {item.available === false && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(255, 255, 255, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '9px',
              fontWeight: '700',
              color: 'var(--color-error)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}>
              Sold Out
            </div>
          )}
        </div>
      )}

      {/* ── Center: Info ────────────────────── */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* Category + Veg indicator */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '6px',
        }}>
          <span style={{
            fontSize: '10px',
            fontWeight: '600',
            padding: '2px 8px',
            borderRadius: 'var(--radius-full)',
            background: categoryStyle.bg,
            color: categoryStyle.color,
            textTransform: 'uppercase',
            letterSpacing: '0.3px',
          }}>
            {item.category || 'MAIN'}
          </span>

          {item.isSpicy && (
            <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
              fontSize: '10px',
              color: 'var(--color-error)',
              fontWeight: '500',
            }}>
              <Flame size={12} fill="var(--color-error)" style={{ stroke: 'none' }} /> Spicy
            </span>
          )}
        </div>

        {/* Name */}
        <h4 style={{
          fontSize: '15px',
          fontWeight: '600',
          marginBottom: '4px',
          color: 'var(--color-text-primary)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {item.name}
        </h4>

        {/* Description */}
        {item.description && (
          <p style={{
            fontSize: '12px',
            color: 'var(--color-text-muted)',
            marginBottom: '8px',
            lineHeight: '1.4',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            height: '34px',
          }}>
            {item.description}
          </p>
        )}

        {/* Price */}
        <div style={{
          fontSize: '16px',
          fontWeight: '700',
          color: 'var(--color-primary)',
        }}>
          ₹{item.price?.toFixed(2)}
        </div>
      </div>

      {/* ── Right: Add to Cart ──────────────── */}
      <div style={{ flexShrink: 0 }}>
        {quantity === 0 ? (
          /* Not in cart — show Add button */
          <button
            className="btn btn-outline"
            onClick={handleAdd}
            disabled={item.available === false}
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              fontWeight: '600',
              borderRadius: 'var(--radius-md)',
              borderWidth: '1.5px',
            }}
          >
            <Plus size={13} style={{ strokeWidth: 3 }} />
            Add
          </button>
        ) : (
          /* In cart — show quantity controls */
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(163, 127, 76, 0.08)',
            border: '1px solid rgba(163, 127, 76, 0.2)',
            borderRadius: 'var(--radius-md)',
            padding: '3px',
          }}>
            <button
              onClick={() => updateQuantity(item.id, quantity - 1)}
              style={{
                width: '26px',
                height: '26px',
                background: 'var(--color-bg-card)',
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
              <Minus size={12} style={{ strokeWidth: 2.5 }} />
            </button>

            <span style={{
              fontSize: '14px',
              fontWeight: '700',
              color: 'var(--color-primary)',
              minWidth: '18px',
              textAlign: 'center',
            }}>
              {quantity}
            </span>

            <button
              onClick={() => handleAdd()}
              style={{
                width: '26px',
                height: '26px',
                background: 'var(--color-primary)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                transition: 'all 0.2s',
              }}
            >
              <Plus size={12} style={{ strokeWidth: 2.5 }} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}