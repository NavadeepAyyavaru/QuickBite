// Disabled mock mode completely as database is now active
localStorage.setItem('useMockBackend', 'false')

export function isMockMode() {
  return false
}

export function setMockMode(active) {
  // Mock mode is deprecated, always keep it disabled
  localStorage.setItem('useMockBackend', 'false')
  window.dispatchEvent(new Event('mockModeChanged'))
}

// Check if the backend is actually reachable
export async function testBackendConnection() {
  try {
    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), 2000)
    
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
    const res = await fetch(`${baseUrl}/api/restaurants/all`, {
      signal: controller.signal
    })
    clearTimeout(id)
    
    return res.status === 200 || res.status === 401 || res.status === 403
  } catch {
    return false
  }
}
