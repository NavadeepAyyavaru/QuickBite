import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* AuthProvider wraps everything — any component can access user/token */}
      <AuthProvider>
        {/* CartProvider wraps everything — any component can access cart */}
        <CartProvider>
          <App />
          {/* Toaster renders toast notifications globally */}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1A1A1A',
                color: '#F5F0E8',
                border: '1px solid #2E2E2E',
                borderRadius: '10px',
                fontSize: '14px',
              },
              success: {
                iconTheme: { primary: '#4CAF82', secondary: '#0F0F0F' }
              },
              error: {
                iconTheme: { primary: '#E05555', secondary: '#0F0F0F' }
              }
            }}
          />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)