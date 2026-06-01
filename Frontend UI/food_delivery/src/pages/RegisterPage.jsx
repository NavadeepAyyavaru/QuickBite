import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UtensilsCrossed, Mail, Lock, Eye, EyeOff,
         UserPlus, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { registerUser } from '../api/authApi'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const navigate  = useNavigate()
  const { login } = useAuth()

  // ── Form State ────────────────────────────────
  const [formData, setFormData] = useState({
    email:    '',
    password: '',
    confirm:  '',
    role:     'ROLE_CUSTOMER',
  })
  const [showPassword, setShowPassword]  = useState(false)
  const [showConfirm,  setShowConfirm]   = useState(false)
  const [loading,      setLoading]       = useState(false)
  const [errors,       setErrors]        = useState({})

  // ── Input Change Handler ──────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field as user types
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  // ── Frontend Validation ───────────────────────
  const validate = () => {
    const newErrors = {}

    if (!formData.email)
      newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Please enter a valid email'

    if (!formData.password)
      newErrors.password = 'Password is required'
    else if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters'

    if (!formData.confirm)
      newErrors.confirm = 'Please confirm your password'
    else if (formData.password !== formData.confirm)
      newErrors.confirm = 'Passwords do not match'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ── Submit Handler ────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Stop if frontend validation fails
    if (!validate()) return

    setLoading(true)
    try {
      const response = await registerUser({
        email:    formData.email,
        password: formData.password,
        role:     formData.role,
      })

      // Backend returns { token: "eyJ..." }
      const token = response.data.token

      // Decode role from JWT payload
      // JWT payload is base64: header.PAYLOAD.signature
      const payload = JSON.parse(atob(token.split('.')[1]))

      // Store in AuthContext + localStorage
      login({ email: formData.email, role: payload.role }, token)

      toast.success('Welcome to Savour! 🎉')
      navigate('/')

    } catch (err) {
      // Backend error message from GlobalExceptionHandler
      const message = err.response?.data?.message || 'Registration failed'
      toast.error(message)
      if (message.toLowerCase().includes('email')) {
        setErrors({ email: message })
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
        radial-gradient(ellipse at 20% 50%,
          rgba(200,168,118,0.05) 0%, transparent 60%),
        var(--color-bg)
      `,
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        animation: 'fadeUp 0.4s ease',
      }}>

        {/* ── Card ───────────────────────────── */}
        <div className="card" style={{
          padding: 'var(--space-2xl)',
          border: '1px solid var(--color-border)',
        }}>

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
            <h2 style={{ marginBottom: '6px' }}>Create Account</h2>
            <p style={{ fontSize: '14px' }}>
              Join Savour for premium food delivery
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-md)',
            }}>

              {/* Email Field */}
              <FormField
                label="Email Address"
                error={errors.email}
              >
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
              </FormField>

              {/* Password Field */}
              <FormField
                label="Password"
                error={errors.password}
              >
                <PasswordInput
                  name="password"
                  placeholder="Min. 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  show={showPassword}
                  onToggle={() => setShowPassword(!showPassword)}
                  error={errors.password}
                />
              </FormField>

              {/* Confirm Password */}
              <FormField
                label="Confirm Password"
                error={errors.confirm}
              >
                <PasswordInput
                  name="confirm"
                  placeholder="Repeat your password"
                  value={formData.confirm}
                  onChange={handleChange}
                  show={showConfirm}
                  onToggle={() => setShowConfirm(!showConfirm)}
                  error={errors.confirm}
                />
              </FormField>

              {/* Role Selector */}
              <FormField label="Account Type">
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 'var(--space-sm)',
                }}>
                  {[
                    { value: 'ROLE_CUSTOMER', label: '🛒 Customer' },
                    { value: 'ROLE_ADMIN',    label: '👑 Admin' },
                  ].map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, role: value }))}
                      style={{
                        padding: '10px',
                        borderRadius: 'var(--radius-md)',
                        border: formData.role === value
                          ? '1px solid var(--color-primary)'
                          : '1px solid var(--color-border)',
                        background: formData.role === value
                          ? 'rgba(200,168,118,0.1)'
                          : 'var(--color-bg-input)',
                        color: formData.role === value
                          ? 'var(--color-primary)'
                          : 'var(--color-text-secondary)',
                        fontSize: '13px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </FormField>

              {/* Submit Button */}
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
                  <LoadingDots text="Creating account" />
                ) : (
                  <>
                    <UserPlus size={16} />
                    Create Account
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
            <div style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
              OR
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
          </div>

          {/* Login Link */}
          <p style={{ textAlign: 'center', fontSize: '14px' }}>
            Already have an account?{' '}
            <Link to="/login" style={{
              color: 'var(--color-primary)',
              fontWeight: '500',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              Sign in <ArrowRight size={13} />
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

// ── HELPER COMPONENTS ─────────────────────────────────────

function FormField({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{
        fontSize: '13px',
        fontWeight: '500',
        color: 'var(--color-text-secondary)',
      }}>
        {label}
      </label>
      {children}
      {error && (
        <span style={{
          fontSize: '12px',
          color: 'var(--color-error)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          {error}
        </span>
      )}
    </div>
  )
}

function PasswordInput({ name, placeholder, value,
                         onChange, show, onToggle, error }) {
  return (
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
        type={show ? 'text' : 'password'}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          paddingLeft: '40px',
          paddingRight: '40px',
          borderColor: error ? 'var(--color-error)' : undefined,
        }}
      />
      <button
        type="button"
        onClick={onToggle}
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
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  )
}

function LoadingDots({ text }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span style={{
        width: '14px',
        height: '14px',
        border: '2px solid rgba(0,0,0,0.3)',
        borderTop: '2px solid #0F0F0F',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
        display: 'inline-block',
      }} />
      {text}...
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </span>
  )
}