import axiosInstance from './axiosInstance'

export const placeOrder = async (data) => {
  // Map cart fields if needed, e.g. totalAmount to totalPrice is handled in backend Order model.
  // We'll also serialize items list to JSON string for MySQL storage.
  const payload = {
    customerName: data.customerName,
    restaurantName: data.restaurantName,
    totalAmount: data.totalAmount, 
    deliveryAddress: data.deliveryAddress,
    items: JSON.stringify(data.items), // Save full cart items as a string in the DB text column
    status: 'PLACED'
  }
  return await axiosInstance.post('/api/orders/place', payload)
}

export const getAllOrders = async () => {
  return await axiosInstance.get('/api/orders/all')
}

export const getOrderById = async (id) => {
  return await axiosInstance.get(`/api/orders/${id}`)
}

export const cancelOrder = async (id) => {
  return await axiosInstance.delete(`/api/orders/${id}`)
}

// Custom function for Admin Dashboard to update status
export const updateOrderStatus = async (id, status) => {
  return await axiosInstance.put(`/api/orders/${id}/status?status=${status}`)
}