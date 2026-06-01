import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft, Star, MapPin, Clock,
  ShoppingCart, Phone, ChevronRight
} from 'lucide-react'
import {
  getRestaurantById,
  getMenuByRestaurant
} from '../api/restaurantApi'
import MenuItemCard from '../components/MenuItemCard'
import Loader from '../components/Loader'
import { useCart } from '../context/CartContext'

const CATEGORIES = ['All', 'STARTER', 'MAIN', 'DESSERT', 'DRINK']

export default function MenuPage() {
  const { restaurantId } = useParams()
  const navigate         = useNavigate()
  const { totalItems, totalAmount, cartRestaurantId } = useCart()

  const [restaurant, setRestaurant] = useState(null)
  const [menuItems,  setMenuItems]  = useState([])
  const [loading,    setLoading]    = useState(true)
  const [category,   setCategory]   = useState('All')

  // Fetch restaurant info + menu items together
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restRes, menuRes] = await Promise.all([
          getRestaurantById(restaurantId),
          getMenuByRestaurant(restaurantId),
        ])
        setRestaurant(restRes.data)
        setMenuItems(menuRes.data)
      } catch (err) {
        // Restaurant not found → go back
        navigate('/restaurants')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [restaurantId])

  // Filter menu by selected category
  const filtered = category === 'All'
    ? menuItems
    : menuItems.filter(i => i.category === category)

  // Group items by category for sectioned display
  const grouped = CATEGORIES.filter(c => c !== 'All').reduce((acc, cat) => {
    const items = filtered.filter(i => i.category === cat)
    if (items.length > 0) acc[cat] = items
    return acc
  }, {})

  if (loading) return <Loader text="Loading menu..." />

  if (!restaurant) return null

  const showCartBar =
    totalItems > 0 && cartRestaurantId === Number(restaurantId)

  return (
    <div className="page-enter">

      {/* ── Restaurant Hero Banner ─────────── */}
      <div style={{
        background: `
          linear-gradient(180deg,
            rgba(200,168,118,0.1) 0%,
            transparent 100%),
          var(--color-bg-card)
        `,
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-2xl) 0',
      }}>
        <div className="container">

          {/* Back button */}
          <button
            className="btn btn-ghost"
            onClick={() => navigate(-1)}
            style={{
              marginBottom: 'var(--space-lg)',
              padding: '6px 12px',
              fontSize: '13px',
            }}
          >
            <ArrowLeft size={15} />
            Back
          </button>

          <div style={{
            display: 'flex',
            gap: 'var(--space-xl)',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
          }}>

            {/* Restaurant emoji icon */}
            <div style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, #1A1A1A, #2A2A2A)',
              borderRadius: 'var(--radius-xl)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              border: '1px solid var(--color-border)',
              flexShrink: 0,
            }}>
              🍽️
            </div>

            {/* Restaurant details */}
            <div style={{ flex: 1 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-sm)',
                marginBottom: '8px',
                flexWrap: 'wrap',
              }}>
                <h1 style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
                  {restaurant.name}
                </h1>
                <span className={`badge ${
                  restaurant.isOpen !== false
                    ? 'badge-success'
                    : 'badge-error'
                }`}>
                  {restaurant.isOpen !== false ? '● Open' : '● Closed'}
                </span>
              </div>

              <span className="badge badge-gold" style={{
                marginBottom: 'var(--space-md)',
                display: 'inline-flex',
              }}>
                {restaurant.cuisine}
              </span>

              {/* Meta info row */}
              <div style={{
                display: 'flex',
                gap: 'var(--space-lg)',
                flexWrap: 'wrap',
                marginTop: 'var(--space-md)',
              }}>
                {/* Rating */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  <Star
                    size={15}
                    color="var(--color-primary)"
                    fill="var(--color-primary)"
                  />
                  <span style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--color-text-primary)',
                  }}>
                    {restaurant.rating?.toFixed(1) || '4.0'}
                  </span>
                  <span style={{
                    fontSize: '13px',
                    color: 'var(--color-text-muted)',
                  }}>
                    rating
                  </span>
                </div>

                {/* Delivery time */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  <Clock size={15} color="var(--color-text-muted)" />
                  <span style={{
                    fontSize: '14px',
                    color: 'var(--color-text-secondary)',
                  }}>
                    25–35 min
                  </span>
                </div>

                {/* Address */}
                {restaurant.address && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}>
                    <MapPin size={15} color="var(--color-text-muted)" />
                    <span style={{
                      fontSize: '14px',
                      color: 'var(--color-text-secondary)',
                    }}>
                      {restaurant.address}
                    </span>
                  </div>
                )}

                {/* Phone */}
                {restaurant.phone && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}>
                    <Phone size={15} color="var(--color-text-muted)" />
                    <span style={{
                      fontSize: '14px',
                      color: 'var(--color-text-secondary)',
                    }}>
                      {restaurant.phone}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Category Tab Bar ──────────────── */}
      <div style={{
        background: 'var(--color-bg-card)',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: '64px',
        zIndex: 100,
      }}>
        <div className="container" style={{
          display: 'flex',
          gap: '4px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          padding: '12px 0',
        }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '7px 18px',
                borderRadius: 'var(--radius-full)',
                border: category === cat
                  ? '1px solid var(--color-primary)'
                  : '1px solid transparent',
                background: category === cat
                  ? 'rgba(200,168,118,0.12)'
                  : 'transparent',
                color: category === cat
                  ? 'var(--color-primary)'
                  : 'var(--color-text-secondary)',
                fontSize: '13px',
                fontWeight: category === cat ? '600' : '400',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {cat === 'All'
                ? `All (${menuItems.length})`
                : `${cat} (${menuItems.filter(i => i.category === cat).length})`
              }
            </button>
          ))}
        </div>
      </div>

      {/* ── Menu Items ────────────────────── */}
      <div className="container" style={{
        padding: 'var(--space-xl) var(--space-lg)',
        paddingBottom: showCartBar ? '100px' : 'var(--space-xl)',
      }}>
        {menuItems.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-3xl)',
            background: 'var(--color-bg-card)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
          }}>
            <div style={{ fontSize: '48px', marginBottom: 'var(--space-md)' }}>
              🍽️
            </div>
            <h3 style={{ marginBottom: '8px' }}>Menu not available</h3>
            <p style={{ fontSize: '14px' }}>
              This restaurant hasn't added any items yet
            </p>
          </div>
        ) : category === 'All' ? (
          /* Grouped by category */
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-2xl)',
          }}>
            {Object.entries(grouped).map(([cat, items]) => (
              <div key={cat}>
                {/* Category heading */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-md)',
                  marginBottom: 'var(--space-md)',
                }}>
                  <h3 style={{ fontSize: '18px' }}>
                    {cat.charAt(0) + cat.slice(1).toLowerCase()}s
                  </h3>
                  <div style={{
                    flex: 1,
                    height: '1px',
                    background: 'var(--color-border)',
                  }} />
                  <span style={{
                    fontSize: '12px',
                    color: 'var(--color-text-muted)',
                  }}>
                    {items.length} item{items.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Items grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: 'var(--space-md)',
                }}>
                  {items.map(item => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      restaurantId={Number(restaurantId)}
                      restaurantName={restaurant.name}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Single category filtered view */
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 'var(--space-md)',
          }}>
            {filtered.map(item => (
              <MenuItemCard
                key={item.id}
                item={item}
                restaurantId={Number(restaurantId)}
                restaurantName={restaurant.name}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Sticky Cart Bar ───────────────── */}
      {showCartBar && (
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'var(--color-bg-elevated)',
          borderTop: '1px solid rgba(200,168,118,0.3)',
          padding: 'var(--space-md)',
          zIndex: 500,
          animation: 'fadeUp 0.3s ease',
        }}>
          <div className="container" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-md)',
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: 'var(--color-primary)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <ShoppingCart size={16} color="#0F0F0F" />
              </div>
              <div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: 'var(--color-text-primary)',
                }}>
                  {totalItems} item{totalItems !== 1 ? 's' : ''} in cart
                </div>
                <div style={{
                  fontSize: '13px',
                  color: 'var(--color-text-muted)',
                }}>
                  ₹{totalAmount.toFixed(2)}
                </div>
              </div>
            </div>

            <Link to="/cart">
              <button className="btn btn-primary" style={{
                gap: '8px',
                padding: '10px 24px',
              }}>
                View Cart
                <ChevronRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}