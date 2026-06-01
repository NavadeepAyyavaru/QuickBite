import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([])
  const [cartRestaurantId, setCartRestaurantId] = useState(null)

  // Add item — enforce single restaurant rule
  const addToCart = (item, restaurantId) => {

    // If adding from a DIFFERENT restaurant → clear cart first
    if (cartRestaurantId && cartRestaurantId !== restaurantId) {
      setCartItems([])
      setCartRestaurantId(restaurantId)
    }

    setCartRestaurantId(restaurantId)

    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        // Item already in cart → increase quantity
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      // New item → add with quantity 1
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId) => {
    setCartItems(prev => prev.filter(i => i.id !== itemId))
  }

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }
    setCartItems(prev =>
      prev.map(i => i.id === itemId ? { ...i, quantity } : i)
    )
  }

  const clearCart = () => {
    setCartItems([])
    setCartRestaurantId(null)
  }

  // Derived values
  const totalItems    = cartItems.reduce((sum, i) => sum + i.quantity, 0)
  const totalAmount   = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{
      cartItems,
      cartRestaurantId,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalAmount,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}