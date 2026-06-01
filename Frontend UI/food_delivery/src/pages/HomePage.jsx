import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search, ArrowRight, Star, Shield,
  Clock, Truck, ChevronRight, Flame,
  Utensils, Award
} from 'lucide-react'
import { getAllRestaurants } from '../api/restaurantApi'
import RestaurantCard from '../components/RestaurantCard'
import Loader from '../components/Loader'

// Cuisine filter options
const CUISINES = [
  { label: 'All',      emoji: '🍽️' },
  { label: 'Indian',   emoji: '🍛' },
  { label: 'Italian',  emoji: '🍝' },
  { label: 'Chinese',  emoji: '🥢' },
  { label: 'Mexican',  emoji: '🌮' },
  { label: 'American', emoji: '🍔' },
  { label: 'Japanese', emoji: '🍣' },
]

export default function HomePage() {
  const navigate = useNavigate()

  const [restaurants, setRestaurants] = useState([])
  const [loading,     setLoading]     = useState(true)
  const [search,      setSearch]      = useState('')
  const [cuisine,     setCuisine]     = useState('All')

  // Fetch restaurants on mount
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await getAllRestaurants()

        console.log("API Response:", res.data)

        setRestaurants(res.data)
      } catch {
        // If backend not running, show empty state gracefully
        setRestaurants([])
      } finally {
        setLoading(false)
      }
    }
    fetchRestaurants()
  }, [])

  // Handle search form submit
  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/restaurants?search=${search}`)
  }

  // Filter for featured section
  // (top 3 by rating, filtered by selected cuisine)
  const featured = Array.isArray(restaurants)
  ? restaurants
      .filter(r => cuisine === 'All' || r.cuisine === cuisine)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 3)
  : []

  return (
    <div className="page-enter">

      {/* ════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
      <section style={{
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: `
          radial-gradient(ellipse at 30% 50%,
            rgba(200,168,118,0.08) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 20%,
            rgba(200,168,118,0.04) 0%, transparent 45%),
          var(--color-bg)
        `,
      }}>

        {/* Decorative grid background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(200,168,118,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,168,118,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-3xl)',
            alignItems: 'center',
          }}>

            {/* ── LEFT: Text Content ──────────── */}
            <div>

              {/* Pill tag */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                background: 'rgba(200,168,118,0.08)',
                border: '1px solid rgba(200,168,118,0.2)',
                borderRadius: 'var(--radius-full)',
                marginBottom: 'var(--space-lg)',
              }}>
                <Flame size={13} color="var(--color-primary)" />
                <span style={{
                  fontSize: '13px',
                  color: 'var(--color-primary)',
                  fontWeight: '500',
                }}>
                  Premium Food Delivery
                </span>
              </div>

              {/* Main headline */}
              <h1 style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: '700',
                lineHeight: '1.1',
                marginBottom: 'var(--space-lg)',
                letterSpacing: '-1px',
              }}>
                Exceptional{' '}
                <span style={{
                  color: 'var(--color-primary)',
                  position: 'relative',
                }}>
                  Cuisine
                </span>
                <br />
                Delivered to{' '}
                <span style={{ color: 'var(--color-text-secondary)' }}>
                  Your Door
                </span>
              </h1>

              {/* Subheading */}
              <p style={{
                fontSize: '18px',
                color: 'var(--color-text-secondary)',
                lineHeight: '1.7',
                marginBottom: 'var(--space-xl)',
                maxWidth: '480px',
              }}>
                Discover the finest restaurants in your city.
                Fresh ingredients, expert chefs, and seamless
                delivery — all in one place.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} style={{
                display: 'flex',
                gap: 'var(--space-sm)',
                marginBottom: 'var(--space-xl)',
                maxWidth: '500px',
              }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <Search size={18} style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                    pointerEvents: 'none',
                  }} />
                  <input
                    className="input"
                    type="text"
                    placeholder="Search restaurants or cuisines..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{
                      paddingLeft: '44px',
                      height: '50px',
                      fontSize: '15px',
                      background: 'var(--color-bg-card)',
                      border: '1px solid var(--color-border)',
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ height: '50px', padding: '0 var(--space-lg)' }}
                >
                  Search
                </button>
              </form>

              {/* CTA Buttons */}
              <div style={{
                display: 'flex',
                gap: 'var(--space-md)',
                flexWrap: 'wrap',
              }}>
                <Link to="/restaurants">
                  <button className="btn btn-primary" style={{
                    padding: '12px 28px',
                    fontSize: '15px',
                  }}>
                    Browse Restaurants
                    <ArrowRight size={16} />
                  </button>
                </Link>
                <Link to="/register">
                  <button className="btn btn-ghost" style={{
                    padding: '12px 28px',
                    fontSize: '15px',
                  }}>
                    Create Account
                  </button>
                </Link>
              </div>
            </div>

            {/* ── RIGHT: Visual Card Stack ────── */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-md)',
              position: 'relative',
            }}>

              {/* Floating stat cards */}
              {[
                {
                  emoji: '⭐',
                  value: '4.9',
                  label: 'Average Rating',
                  color: 'var(--color-primary)',
                  delay: '0s',
                },
                {
                  emoji: '🚀',
                  value: '25 min',
                  label: 'Avg. Delivery',
                  color: 'var(--color-success)',
                  delay: '0.1s',
                },
                {
                  emoji: '🏪',
                  value: '200+',
                  label: 'Restaurants',
                  color: 'var(--color-info)',
                  delay: '0.2s',
                },
                {
                  emoji: '😊',
                  value: '50K+',
                  label: 'Happy Customers',
                  color: 'var(--color-warning)',
                  delay: '0.3s',
                },
              ].map(({ emoji, value, label, color, delay }) => (
                <div
                  key={label}
                  style={{
                    background: 'var(--color-bg-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-lg)',
                    animation: `fadeUp 0.5s ease ${delay} both`,
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = 'var(--shadow-gold)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div style={{ fontSize: '28px', marginBottom: '8px' }}>
                    {emoji}
                  </div>
                  <div style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color,
                    marginBottom: '4px',
                  }}>
                    {value}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--color-text-muted)',
                  }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          STATS BAR
      ════════════════════════════════════════ */}
      <section style={{
        background: 'var(--color-bg-card)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-xl) 0',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-lg)',
            textAlign: 'center',
          }}>
            {[
              { icon: <Award size={20} />, value: '200+', label: 'Partner Restaurants' },
              { icon: <Star  size={20} />, value: '50K+', label: 'Happy Customers' },
              { icon: <Clock size={20} />, value: '25min', label: 'Average Delivery' },
              { icon: <Shield size={20}/>, value: '100%', label: 'Safe & Secure' },
            ].map(({ icon, value, label }) => (
              <div key={label} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}>
                <div style={{ color: 'var(--color-primary)' }}>{icon}</div>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '700',
                  color: 'var(--color-text-primary)',
                }}>
                  {value}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: 'var(--color-text-muted)',
                }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CUISINE FILTER + FEATURED RESTAURANTS
      ════════════════════════════════════════ */}
      <section className="section">
        <div className="container">

          {/* Section Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'var(--space-xl)',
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
                Top Picks
              </p>
              <h2 style={{ marginBottom: '8px' }}>Featured Restaurants</h2>
              <p style={{ fontSize: '15px' }}>
                Hand-picked for quality, taste, and experience
              </p>
            </div>

            <Link to="/restaurants" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '14px',
              color: 'var(--color-primary)',
              fontWeight: '500',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}>
              View all <ChevronRight size={16} />
            </Link>
          </div>

          {/* Cuisine Filter Pills */}
          <div style={{
            display: 'flex',
            gap: 'var(--space-sm)',
            overflowX: 'auto',
            paddingBottom: 'var(--space-md)',
            marginBottom: 'var(--space-xl)',
            scrollbarWidth: 'none',
          }}>
            {CUISINES.map(({ label, emoji }) => (
              <button
                key={label}
                onClick={() => setCuisine(label)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-full)',
                  border: cuisine === label
                    ? '1px solid var(--color-primary)'
                    : '1px solid var(--color-border)',
                  background: cuisine === label
                    ? 'rgba(200,168,118,0.12)'
                    : 'var(--color-bg-card)',
                  color: cuisine === label
                    ? 'var(--color-primary)'
                    : 'var(--color-text-secondary)',
                  fontSize: '13px',
                  fontWeight: cuisine === label ? '600' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <span>{emoji}</span>
                {label}
              </button>
            ))}
          </div>

          {/* Restaurant Cards */}
          {loading ? (
            <Loader text="Loading restaurants..." />
          ) : featured.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 'var(--space-lg)',
            }}>
              {featured.map(r => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          ) : (
            /* Empty State */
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
              <h3 style={{ marginBottom: 'var(--space-sm)' }}>
                No restaurants yet
              </h3>
              <p style={{ fontSize: '14px', marginBottom: 'var(--space-lg)' }}>
                Start your Spring Boot backend to see restaurants here
              </p>
              <Link to="/restaurants">
                <button className="btn btn-outline">
                  Browse All Restaurants
                </button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════════ */}
      <section style={{
        background: 'var(--color-bg-card)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-3xl) 0',
      }}>
        <div className="container">

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <p style={{
              fontSize: '13px',
              color: 'var(--color-primary)',
              fontWeight: '600',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}>
              Simple Process
            </p>
            <h2>How It Works</h2>
          </div>

          {/* Steps */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-2xl)',
            position: 'relative',
          }}>

            {/* Connecting line */}
            <div style={{
              position: 'absolute',
              top: '32px',
              left: '20%',
              right: '20%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, var(--color-primary), transparent)',
              pointerEvents: 'none',
            }} />

            {[
              {
                step: '01',
                icon: <Search size={24} />,
                title: 'Browse & Choose',
                desc: 'Explore hundreds of restaurants and cuisines. Filter by rating, cuisine, or delivery time.',
              },
              {
                step: '02',
                icon: <Utensils size={24} />,
                title: 'Place Your Order',
                desc: 'Select your favourite dishes, customize your order, and checkout securely in seconds.',
              },
              {
                step: '03',
                icon: <Truck size={24} />,
                title: 'Fast Delivery',
                desc: 'Track your order in real time. Our delivery partners bring it fresh to your doorstep.',
              },
            ].map(({ step, icon, title, desc }) => (
              <div
                key={step}
                style={{ textAlign: 'center', position: 'relative' }}
              >
                {/* Step number + icon */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'rgba(200,168,118,0.1)',
                  border: '1px solid rgba(200,168,118,0.3)',
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto var(--space-lg)',
                  color: 'var(--color-primary)',
                  position: 'relative',
                }}>
                  {icon}
                  {/* Step number bubble */}
                  <div style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-8px',
                    width: '22px',
                    height: '22px',
                    background: 'var(--color-primary)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    fontWeight: '700',
                    color: '#0F0F0F',
                  }}>
                    {step}
                  </div>
                </div>

                <h4 style={{ marginBottom: 'var(--space-sm)' }}>{title}</h4>
                <p style={{ fontSize: '14px', lineHeight: '1.7' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          BOTTOM CTA BANNER
      ════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div style={{
            background: `
              linear-gradient(135deg,
                rgba(200,168,118,0.1) 0%,
                rgba(200,168,118,0.03) 100%)
            `,
            border: '1px solid rgba(200,168,118,0.2)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-3xl)',
            textAlign: 'center',
          }}>
            <h2 style={{ marginBottom: 'var(--space-md)' }}>
              Ready to Order?
            </h2>
            <p style={{
              fontSize: '16px',
              marginBottom: 'var(--space-xl)',
              maxWidth: '480px',
              margin: '0 auto var(--space-xl)',
            }}>
              Join thousands of food lovers who trust Savour
              for their daily meals.
            </p>
            <div style={{
              display: 'flex',
              gap: 'var(--space-md)',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <Link to="/restaurants">
                <button className="btn btn-primary" style={{
                  padding: '14px 32px',
                  fontSize: '15px',
                }}>
                  Order Now <ArrowRight size={16} />
                </button>
              </Link>
              <Link to="/register">
                <button className="btn btn-outline" style={{
                  padding: '14px 32px',
                  fontSize: '15px',
                }}>
                  Create Free Account
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}