import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UtensilsCrossed, Mail, Lock, Eye,
         EyeOff, LogIn, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { loginUser } from '../api/authApi'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const navigate  = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading,      setLoading]      = useState(false)
  const [errors,       setErrors]       = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.email)
      newErrors.email = 'Email is required'
    if (!formData.password)
      newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const response = await loginUser({
        email:    formData.email,
        password: formData.password,
      })

      const token   = response.data.token
      const payload = JSON.parse(atob(token.split('.')[1]))

      login({ email: formData.email, role: payload.role }, token)

      toast.success(`Welcome back! 👋`)
      navigate('/')

    } catch (err) {
      const message = err.response?.data?.message || 'Login failed'
      toast.error(message)

      // Map backend error to specific field
      if (message.toLowerCase().includes('password')) {
        setErrors({ password: 'Incorrect password' })
      } else if (message.toLowerCase().includes('user') ||
                 message.toLowerCase().includes('email')) {
        setErrors({ email: 'No account found with this email' })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-xl) var(--space-md)',
      background: `
        radial-gradient(ellipse at 80% 50%,
          rgba(200,168,118,0.05) 0%, transparent 60%),
        var(--color-bg)
      `,
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        animation: 'fadeUp 0.4s ease',
      }}>
        <div className="card" style={{ padding: 'var(--space-2xl)' }}>

          {/* Logo + Title */}
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
            <div style={{
              width: '52px',
              height: '52px',
              background: 'rgba(200,168,118,0.12)',
              border: '1px solid rgba(200,168,118,0.3)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto var(--space-md)',
            }}>
              <UtensilsCrossed size={22} color="var(--color-primary)" />
            </div>
            <h2 style={{ marginBottom: '6px' }}>Welcome Back</h2>
            <p style={{ fontSize: '14px' }}>
              Sign in to your Savour account
            </p>
          </div>

          {/* Quick Login Hint Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-sm)',
            marginBottom: 'var(--space-lg)',
          }}>
            {[
              { label: 'Customer',
                email: 'customer@test.com', password: 'test123' },
              { label: 'Admin',
                email: 'admin@test.com',    password: 'admin123' },
            ].map(({ label, email, password }) => (
              <button
                key={label}
                type="button"
                onClick={() => setFormData({ email, password })}
                style={{
                  padding: '8px',
                  background: 'var(--color-bg-elevated)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-text-muted)',
                  fontSize: '11px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--color-primary)'
                  e.currentTarget.style.color = 'var(--color-primary)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.color = 'var(--color-text-muted)'
                }}
              >
                <div style={{ fontWeight: '600', marginBottom: '2px' }}>
                  {label}
                </div>
                <div style={{ opacity: 0.7, fontSize: '10px' }}>{email}</div>
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-md)',
            }}>

              {/* Email */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}>
                <label style={{
                  fontSize: '13px',
                  fontWeight: '500',
                  color: 'var(--color-text-secondary)',
                }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                    pointerEvents: 'none',
                  }} />
                  <input
                    className="input"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      paddingLeft: '40px',
                      borderColor: errors.email
                        ? 'var(--color-error)'
                        : undefined,
                    }}
                  />
                </div>
                {errors.email && (
                  <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Password */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <label style={{
                    fontSize: '13px',
                    fontWeight: '500',
                    color: 'var(--color-text-secondary)',
                  }}>
                    Password
                  </label>
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                    pointerEvents: 'none',
                  }} />
                  <input
                    className="input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Your password"
                    value={formData.password}
                    onChange={handleChange}
                    style={{
                      paddingLeft: '40px',
                      paddingRight: '40px',
                      borderColor: errors.password
                        ? 'var(--color-error)'
                        : undefined,
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--color-text-muted)',
                      padding: 0,
                      display: 'flex',
                    }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>
                    {errors.password}
                  </span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '15px',
                  marginTop: 'var(--space-sm)',
                }}
              >
                {loading ? (
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}>
                    <span style={{
                      width: '14px',
                      height: '14px',
                      border: '2px solid rgba(0,0,0,0.3)',
                      borderTop: '2px solid #0F0F0F',
                      borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                      display: 'inline-block',
                    }} />
                    Signing in...
                    <style>{`
                      @keyframes spin {
                        to { transform: rotate(360deg); }
                      }
                    `}</style>
                  </span>
                ) : (
                  <>
                    <LogIn size={16} />
                    Sign In
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-md)',
            margin: 'var(--space-lg) 0',
          }}>
            <div style={{
              flex: 1,
              height: '1px',
              background: 'var(--color-border)',
            }} />
            <span style={{
              fontSize: '12px',
              color: 'var(--color-text-muted)',
            }}>
              OR
            </span>
            <div style={{
              flex: 1,
              height: '1px',
              background: 'var(--color-border)',
            }} />
          </div>

          {/* Register Link */}
          <p style={{ textAlign: 'center', fontSize: '14px' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{
              color: 'var(--color-primary)',
              fontWeight: '500',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              Create one <ArrowRight size={13} />
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}