import { createContext, useContext, useState } from 'react'

// Step 1: Create the context
const AuthContext = createContext(null)

// Step 2: Provider component — wraps entire app
export function AuthProvider({ children }) {

  // Initialize from localStorage so user stays logged in on refresh
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem('user')) || null
  )
  const [token, setToken] = useState(
    () => localStorage.getItem('token') || null
  )

  // Called after successful login/register
  const login = (userData, jwtToken) => {
    setUser(userData)
    setToken(jwtToken)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', jwtToken)
  }

  // Called on logout button click
  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const isAdmin = user?.role === 'ROLE_ADMIN'
  const isLoggedIn = !!token

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  )
}

// Step 3: Custom hook — how any component accesses auth state
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}