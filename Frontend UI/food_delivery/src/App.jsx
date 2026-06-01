import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

import HomePage         from './pages/HomePage'
import LoginPage        from './pages/LoginPage'
import RegisterPage     from './pages/RegisterPage'
import RestaurantsPage  from './pages/RestaurantsPage'
import MenuPage         from './pages/MenuPage'
import CartPage         from './pages/CartPage'
import OrdersPage       from './pages/OrdersPage'
import AdminDashboard   from './pages/AdminDashboard'

export default function App() {
  const { isLoggedIn, isAdmin } = useAuth()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/"             element={<HomePage />} />
          <Route path="/restaurants"  element={<RestaurantsPage />} />
          <Route path="/menu/:restaurantId" element={<MenuPage />} />

          {/* Auth Routes — redirect to home if already logged in */}
          <Route path="/login"
            element={isLoggedIn ? <Navigate to="/" /> : <LoginPage />} />
          <Route path="/register"
            element={isLoggedIn ? <Navigate to="/" /> : <RegisterPage />} />

          {/* Protected Routes — must be logged in */}
          <Route path="/cart" element={
            <ProtectedRoute><CartPage /></ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute><OrdersPage /></ProtectedRoute>
          } />

          {/* Admin Only Route */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
          } />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}