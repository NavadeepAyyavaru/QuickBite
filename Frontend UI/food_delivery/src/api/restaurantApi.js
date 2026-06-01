import axiosInstance from './axiosInstance'

export const getAllRestaurants = async () => {
  return await axiosInstance.get('/api/restaurants/all')
}

export const getRestaurantById = async (id) => {
  return await axiosInstance.get(`/api/restaurants/${id}`)
}

export const getMenuByRestaurant = async (restaurantId) => {
  return await axiosInstance.get(`/api/menu/all?restaurantId=${restaurantId}`)
}

export const searchRestaurants = async (city) => {
  const query = city ? `?city=${city}` : ''
  return await axiosInstance.get(`/api/restaurants/search${query}`)
}