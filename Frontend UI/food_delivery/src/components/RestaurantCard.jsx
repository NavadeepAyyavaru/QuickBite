import { Link } from 'react-router-dom'
import { Star, Clock, MapPin, ChevronRight } from 'lucide-react'

// Cuisine → gradient map for card header visuals
const CUISINE_GRADIENTS = {
  Indian:     'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',
  Italian:    'linear-gradient(135deg, #1a472a 0%, #2d6a4f 100%)',
  Chinese:    'linear-gradient(135deg, #7B0000 0%, #C62828 100%)',
  Mexican:    'linear-gradient(135deg, #4A1942 0%, #7B2D8B 100%)',
  American:   'linear-gradient(135deg, #1B2A4A 0%, #2C4270 100%)',
  Japanese:   'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
  default:    'linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)',
}

// Cuisine → emoji map
const CUISINE_EMOJI = {
  Indian: '🍛', Italian: '🍝', Chinese: '🥢',
  Mexican: '🌮', American: '🍔', Japanese: '🍣',
  default: '🍽️',
}

export default function RestaurantCard({ restaurant }) {
  const {
    id,
    name,
    cuisine,
    rating,
    address,
    isOpen = true,
  } = restaurant

  const gradient = CUISINE_GRADIENTS[cuisine] || CUISINE_GRADIENTS.default
  const emoji    = CUISINE_EMOJI[cuisine]     || CUISINE_EMOJI.default

  return (
    <Link
      to={`/menu/${id}`}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <div className="card" style={{ cursor: 'pointer', height: '100%' }}>

        {/* ── Card Header — Cuisine Visual ──────── */}
        <div style={{
          height: '140px',
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Large emoji as visual */}
          <span style={{ fontSize: '56px', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))' }}>
            {emoji}
          </span>

          {/* Open/Closed badge */}
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
          }}>
            <span className={`badge ${isOpen ? 'badge-success' : 'badge-error'}`}>
              {isOpen ? '● Open' : '● Closed'}
            </span>
          </div>

          {/* Cuisine badge */}
          <div style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px',
          }}>
            <span className="badge badge-gold">{cuisine}</span>
          </div>
        </div>

        {/* ── Card Body ─────────────────────────── */}
        <div style={{ padding: 'var(--space-md)' }}>

          {/* Name + Arrow */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '8px',
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--color-text-primary)',
              flex: 1,
            }}>
              {name}
            </h4>
            <ChevronRight
              size={16}
              color="var(--color-text-muted)"
              style={{ flexShrink: 0, marginTop: '2px' }}
            />
          </div>

          {/* Address */}
          {address && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              marginBottom: '10px',
            }}>
              <MapPin size={12} color="var(--color-text-muted)" />
              <span style={{
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {address}
              </span>
            </div>
          )}

          {/* Rating + Delivery Time */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>

            {/* Rating */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
                background: 'rgba(200,168,118,0.1)',
                border: '1px solid rgba(200,168,118,0.2)',
                padding: '3px 8px',
                borderRadius: 'var(--radius-full)',
              }}>
                <Star
                  size={11}
                  color="var(--color-primary)"
                  fill="var(--color-primary)"
                />
                <span style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--color-primary)',
                }}>
                  {rating?.toFixed(1) || '4.0'}
                </span>
              </div>
            </div>

            {/* Delivery time estimate */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Clock size={12} color="var(--color-text-muted)" />
              <span style={{
                fontSize: '12px',
                color: 'var(--color-text-muted)',
              }}>
                25–35 min
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}