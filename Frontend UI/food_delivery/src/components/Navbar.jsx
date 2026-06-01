import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, X, UtensilsCrossed, LogOut, User, Wifi, WifiOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { isMockMode, setMockMode, testBackendConnection } from '../api/backendStatus'
import toast from 'react-hot-toast'

export default function Navbar() {
  const { isLoggedIn, isAdmin, user, logout } = useAuth()
  const { totalItems } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  // Controls mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false)

  // Controls navbar background on scroll
  const [scrolled, setScrolled] = useState(false)

  // Connection and Mock State
  const [mockActive, setMockActive] = useState(isMockMode())
  const [backendConnected, setBackendConnected] = useState(false)
  const [checkingConnection, setCheckingConnection] = useState(false)

  // Listen to scroll — add background after 20px
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Check connection on mount and listen to changes
  useEffect(() => {
    const checkConnection = async () => {
      setCheckingConnection(true)
      const connected = await testBackendConnection()
      setBackendConnected(connected)
      setCheckingConnection(false)
    }

    checkConnection()

    // Periodically check every 15s
    const interval = setInterval(checkConnection, 15000)

    const handleMockChanged = () => {
      setMockActive(isMockMode())
    }

    window.addEventListener('mockModeChanged', handleMockChanged)

    return () => {
      clearInterval(interval)
      window.removeEventListener('mockModeChanged', handleMockChanged)
    }
  }, [])

  const handleToggleMock = async () => {
    if (mockActive) {
      setCheckingConnection(true)
      const connected = await testBackendConnection()
      setCheckingConnection(false)
      
      if (connected) {
        setMockMode(false)
        setBackendConnected(true)
        toast.success("Successfully connected to Spring Boot backend! 🟢")
        window.location.reload()
      } else {
        toast.error("Spring Boot backend is not running on http://localhost:8080. Keeping Demo Mode active.")
      }
    } else {
      setMockMode(true)
      toast.success("Switched to high-fidelity Demo Mode! ✨")
      window.location.reload()
    }
  }

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  // Helper — is this link the current page?
  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        // Transition from transparent to solid on scroll
        background: scrolled
          ? 'rgba(15, 15, 15, 0.95)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--color-border)'
          : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}>

          {/* ── LOGO ───────────────────────────────── */}
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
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
              <UtensilsCrossed size={18} color="#0F0F0F" />
            </div>
            <span style={{
              fontSize: '18px',
              fontWeight: '700',
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.3px',
            }}>
              Savour
            </span>
          </Link>

          {/* ── DESKTOP NAV LINKS ───────────────────── */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-xs)',
          }} className="desktop-nav">

            <NavLink to="/restaurants" active={isActive('/restaurants')}>
              Restaurants
            </NavLink>

            {isLoggedIn && (
              <NavLink to="/orders" active={isActive('/orders')}>
                Orders
              </NavLink>
            )}

            {isAdmin && (
              <NavLink to="/admin" active={isActive('/admin')}>
                Dashboard
              </NavLink>
            )}
          </div>

          {/* ── RIGHT SIDE ACTIONS ──────────────────── */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-sm)',
          }}>

            {/* Backend connection status pill */}
            <div style={{ marginRight: '4px' }} className="desktop-nav">
              {mockActive ? (
                <button
                  onClick={handleToggleMock}
                  className="badge badge-warning"
                  disabled={checkingConnection}
                  style={{
                    border: '1px solid rgba(232,168,56,0.3)',
                    cursor: 'pointer',
                    gap: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    fontFamily: 'inherit',
                    background: 'rgba(232,168,56,0.06)',
                  }}
                  title={backendConnected ? "Backend is online! Click to connect." : "Backend is offline. Running in premium Demo Mode. Click to retry connecting."}
                >
                  <WifiOff size={12} />
                  <span>✨ Demo Mode</span>
                  {backendConnected && (
                    <span style={{
                      width: '6px',
                      height: '6px',
                      background: 'var(--color-success)',
                      borderRadius: '50%',
                      marginLeft: '2px',
                    }} />
                  )}
                </button>
              ) : (
                <button
                  onClick={handleToggleMock}
                  className="badge badge-success"
                  style={{
                    border: '1px solid rgba(76,175,130,0.3)',
                    cursor: 'pointer',
                    gap: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    fontFamily: 'inherit',
                    background: 'rgba(76,175,130,0.06)',
                  }}
                  title="Connected to active backend on port 8080! Click to switch to offline Demo Mode."
                >
                  <Wifi size={12} />
                  <span>🟢 Active Backend</span>
                </button>
              )}
            </div>

            {/* Cart Button — always visible */}
            <Link to="/cart" style={{ position: 'relative', textDecoration: 'none' }}>
              <button className="btn btn-ghost" style={{ padding: '8px 12px' }}>
                <ShoppingCart size={18} />
                {/* Cart count badge */}
                {totalItems > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: 'var(--color-primary)',
                    color: '#0F0F0F',
                    borderRadius: 'var(--radius-full)',
                    width: '18px',
                    height: '18px',
                    fontSize: '10px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>
            </Link>

            {isLoggedIn ? (
              /* Logged in — show user info + logout */
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  background: 'var(--color-bg-elevated)',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-border)',
                }}>
                  <User size={14} color="var(--color-primary)" />
                  <span style={{
                    fontSize: '13px',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '120px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {user?.email?.split('@')[0]}
                  </span>
                </div>

                <button
                  className="btn btn-ghost"
                  onClick={handleLogout}
                  style={{ padding: '8px 12px' }}
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              /* Not logged in — show login + register */
              <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                <Link to="/login">
                  <button className="btn btn-ghost">Login</button>
                </Link>
                <Link to="/register">
                  <button className="btn btn-primary">Register</button>
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              className="btn btn-ghost mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ padding: '8px', display: 'none' }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* ── MOBILE MENU ─────────────────────────── */}
        {menuOpen && (
          <div style={{
            background: 'rgba(15,15,15,0.98)',
            backdropFilter: 'blur(12px)',
            borderTop: '1px solid var(--color-border)',
            padding: 'var(--space-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-sm)',
          }}>
            <MobileNavLink to="/restaurants">Restaurants</MobileNavLink>
            {isLoggedIn && <MobileNavLink to="/orders">My Orders</MobileNavLink>}
            {isAdmin   && <MobileNavLink to="/admin">Dashboard</MobileNavLink>}
            {isLoggedIn && (
              <button
                className="btn btn-outline"
                onClick={handleLogout}
                style={{ marginTop: 'var(--space-sm)' }}
              >
                <LogOut size={16} /> Logout
              </button>
            )}
            {!isLoggedIn && (
              <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                <Link to="/login" style={{ flex: 1 }}>
                  <button className="btn btn-ghost" style={{ width: '100%' }}>Login</button>
                </Link>
                <Link to="/register" style={{ flex: 1 }}>
                  <button className="btn btn-primary" style={{ width: '100%' }}>Register</button>
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Spacer so content doesn't hide behind fixed navbar */}
      <div style={{ height: '64px' }} />
    </>
  )
}

// ── SMALL HELPER COMPONENTS ─────────────────────────────

function NavLink({ to, active, children }) {
  return (
    <Link to={to} style={{
      padding: '6px 14px',
      borderRadius: 'var(--radius-md)',
      fontSize: '14px',
      fontWeight: active ? '600' : '400',
      color: active
        ? 'var(--color-primary)'
        : 'var(--color-text-secondary)',
      background: active
        ? 'rgba(200,168,118,0.08)'
        : 'transparent',
      textDecoration: 'none',
      transition: 'all 0.2s ease',
      borderBottom: active
        ? '1px solid var(--color-primary)'
        : '1px solid transparent',
    }}>
      {children}
    </Link>
  )
}

function MobileNavLink({ to, children }) {
  return (
    <Link to={to} style={{
      padding: '12px var(--space-md)',
      borderRadius: 'var(--radius-md)',
      fontSize: '15px',
      color: 'var(--color-text-primary)',
      textDecoration: 'none',
      background: 'var(--color-bg-elevated)',
      display: 'block',
    }}>
      {children}
    </Link>
  )
}