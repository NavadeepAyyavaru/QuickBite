import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search, SlidersHorizontal, X,
  ChevronDown, UtensilsCrossed
} from 'lucide-react'
import { getAllRestaurants } from '../api/restaurantApi'
import RestaurantCard from '../components/RestaurantCard'
import Loader from '../components/Loader'

const CUISINES  = ['All','Indian','Italian','Chinese','Mexican','American','Japanese']
const SORT_OPTIONS = [
  { value: 'rating',  label: 'Top Rated' },
  { value: 'name',    label: 'A → Z' },
  { value: 'default', label: 'Default' },
]

export default function RestaurantsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [restaurants, setRestaurants] = useState([])
  const [loading,     setLoading]     = useState(true)
  const [search,      setSearch]      = useState(
    searchParams.get('search') || ''
  )
  const [cuisine,     setCuisine]     = useState(
    searchParams.get('cuisine') || 'All'
  )
  const [sort,        setSort]        = useState('rating')
  const [showFilters, setShowFilters] = useState(false)
  const [onlyOpen,    setOnlyOpen]    = useState(false)

  // Fetch all restaurants once
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getAllRestaurants()
        setRestaurants(res.data)
      } catch {
        setRestaurants([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  // Apply filters + sort — recalculates only when deps change
  const filtered = useMemo(() => {
    let result = [...restaurants]

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(r =>
        r.name?.toLowerCase().includes(q) ||
        r.cuisine?.toLowerCase().includes(q) ||
        r.address?.toLowerCase().includes(q)
      )
    }

    // Cuisine filter
    if (cuisine !== 'All') {
      result = result.filter(r => r.cuisine === cuisine)
    }

    // Open only filter
    if (onlyOpen) {
      result = result.filter(r => r.isOpen !== false)
    }

    // Sort
    if (sort === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    } else if (sort === 'name') {
      result.sort((a, b) => a.name?.localeCompare(b.name))
    }

    return result
  }, [restaurants, search, cuisine, onlyOpen, sort])

  const clearFilters = () => {
    setSearch('')
    setCuisine('All')
    setOnlyOpen(false)
    setSort('rating')
    setSearchParams({})
  }

  const hasActiveFilters =
    search || cuisine !== 'All' || onlyOpen || sort !== 'rating'

  return (
    <div className="page-enter">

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
        <div className="container">
          <p style={{
            fontSize: '13px',
            color: 'var(--color-primary)',
            fontWeight: '600',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}>
            Explore
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 'var(--space-md)',
            marginBottom: 'var(--space-xl)',
          }}>
            <div>
              <h1 style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
                marginBottom: '8px',
              }}>
                All Restaurants
              </h1>
              <p>
                {loading
                  ? 'Loading...'
                  : `${filtered.length} restaurant${filtered.length !== 1 ? 's' : ''} found`
                }
              </p>
            </div>

            {/* Filter toggle button */}
            <button
              className={`btn ${showFilters ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setShowFilters(!showFilters)}
              style={{ gap: '8px' }}
            >
              <SlidersHorizontal size={16} />
              Filters
              {hasActiveFilters && (
                <span style={{
                  width: '6px',
                  height: '6px',
                  background: showFilters
                    ? '#0F0F0F'
                    : 'var(--color-primary)',
                  borderRadius: '50%',
                }} />
              )}
            </button>
          </div>

          {/* ── Search Bar ─────────────────────── */}
          <div style={{ position: 'relative', maxWidth: '600px' }}>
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
              placeholder="Search by name, cuisine, or location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                paddingLeft: '44px',
                paddingRight: search ? '44px' : '14px',
                height: '48px',
                fontSize: '15px',
              }}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-text-muted)',
                  display: 'flex',
                  padding: 0,
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Expanded Filter Panel ──────────── */}
      {showFilters && (
        <div style={{
          background: 'var(--color-bg-elevated)',
          borderBottom: '1px solid var(--color-border)',
          padding: 'var(--space-lg) 0',
          animation: 'fadeUp 0.2s ease',
        }}>
          <div className="container">
            <div style={{
              display: 'flex',
              gap: 'var(--space-xl)',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
            }}>

              {/* Cuisine Filter */}
              <div>
                <p style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  marginBottom: '10px',
                }}>
                  Cuisine
                </p>
                <div style={{
                  display: 'flex',
                  gap: 'var(--space-sm)',
                  flexWrap: 'wrap',
                }}>
                  {CUISINES.map(c => (
                    <button
                      key={c}
                      onClick={() => setCuisine(c)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        border: cuisine === c
                          ? '1px solid var(--color-primary)'
                          : '1px solid var(--color-border)',
                        background: cuisine === c
                          ? 'rgba(200,168,118,0.12)'
                          : 'transparent',
                        color: cuisine === c
                          ? 'var(--color-primary)'
                          : 'var(--color-text-secondary)',
                        fontSize: '13px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        fontWeight: cuisine === c ? '600' : '400',
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <p style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  marginBottom: '10px',
                }}>
                  Sort By
                </p>
                <div style={{ position: 'relative' }}>
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    style={{
                      appearance: 'none',
                      background: 'var(--color-bg-input)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                      color: 'var(--color-text-primary)',
                      padding: '8px 36px 8px 14px',
                      fontSize: '13px',
                      cursor: 'pointer',
                      outline: 'none',
                    }}
                  >
                    {SORT_OPTIONS.map(o => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                    pointerEvents: 'none',
                  }} />
                </div>
              </div>

              {/* Open Only Toggle */}
              <div>
                <p style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  marginBottom: '10px',
                }}>
                  Availability
                </p>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                }}>
                  <div
                    onClick={() => setOnlyOpen(!onlyOpen)}
                    style={{
                      width: '40px',
                      height: '22px',
                      background: onlyOpen
                        ? 'var(--color-primary)'
                        : 'var(--color-bg-input)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-full)',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: '2px',
                      left: onlyOpen ? '20px' : '2px',
                      width: '16px',
                      height: '16px',
                      background: 'white',
                      borderRadius: '50%',
                      transition: 'left 0.2s ease',
                      boxShadow: 'var(--shadow-sm)',
                    }} />
                  </div>
                  <span style={{
                    fontSize: '13px',
                    color: 'var(--color-text-secondary)',
                  }}>
                    Open now only
                  </span>
                </label>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <div style={{ marginLeft: 'auto', alignSelf: 'flex-end' }}>
                  <button
                    className="btn btn-ghost"
                    onClick={clearFilters}
                    style={{ fontSize: '13px' }}
                  >
                    <X size={14} />
                    Clear all
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Restaurant Grid ───────────────── */}
      <div className="container section">
        {loading ? (
          <Loader text="Fetching restaurants..." />
        ) : filtered.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 'var(--space-lg)',
          }}>
            {filtered.map(r => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        ) : (
          /* No results */
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-3xl)',
            background: 'var(--color-bg-card)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
          }}>
            <UtensilsCrossed
              size={48}
              color="var(--color-text-muted)"
              style={{ marginBottom: 'var(--space-md)' }}
            />
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>
              No restaurants found
            </h3>
            <p style={{ fontSize: '14px', marginBottom: 'var(--space-lg)' }}>
              Try adjusting your search or filters
            </p>
            <button className="btn btn-outline" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}