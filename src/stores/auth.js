import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { tokenCookies } from '@/utils/cookies'

export const useAuthStore = defineStore('auth', () => {
  // State - Initialize from cookies with default values
  const token = ref(tokenCookies.getAuthToken())
  const user = ref({
    username: null,
    phoneNumber: null,
    role: null,
    isAdmin: false,
    ...tokenCookies.getUserData() // Merge with cookie data
  })

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const isLoggedIn = computed(() => isAuthenticated.value && user.value.username)
  const isAdmin = computed(() => {
    if (!isAuthenticated.value || !token.value) return false
    
    try {
      // Parse JWT token to get role from payload
      const tokenParts = token.value.split('.')
      if (tokenParts.length === 3) {
        const payload = JSON.parse(atob(tokenParts[1]))
        console.log('JWT Payload for admin check:', payload)
        
        // Check role from JWT token payload
        if (payload.role === 'ADMIN' || payload.role === 'admin') {
          return true
        }
      }
    } catch (error) {
      console.error('Error parsing JWT token for admin check:', error)
    }
    
    // Fallback to user object role check
    return user.value.isAdmin === true || user.value.role === 'ADMIN' || user.value.role === 'admin'
  })

  // Actions
  function login(authToken, userData = {}) {
    token.value = authToken
    
    // Parse JWT token to extract role information
    let jwtRole = null
    let jwtUsername = null
    try {
      const tokenParts = authToken.split('.')
      if (tokenParts.length === 3) {
        const payload = JSON.parse(atob(tokenParts[1]))
        console.log('JWT Payload on login:', payload)
        jwtRole = payload.role
        jwtUsername = payload.sub || payload.username
      }
    } catch (error) {
      console.error('Error parsing JWT token on login:', error)
    }
    
    user.value = {
      username: userData.username || jwtUsername || user.value.username,
      phoneNumber: userData.phoneNumber || user.value.phoneNumber,
      role: userData.role || jwtRole || user.value.role,
      isAdmin: userData.isAdmin || jwtRole === 'ADMIN' || jwtRole === 'admin' || userData.role === 'ADMIN' || userData.role === 'admin' || user.value.isAdmin || false
    }
    
    // Store in cookies for persistence
    tokenCookies.setAuthToken(authToken)
    tokenCookies.setUserData({
      username: user.value.username,
      phoneNumber: user.value.phoneNumber,
      role: user.value.role,
      isAdmin: user.value.isAdmin
    })
    
    console.log('User logged in:', user.value)
  }

  function setUser(userData) {
    user.value = { ...userData }
    token.value = 'admin-token-placeholder' // Temporary token for admin
    
    // Store in cookies for persistence
    tokenCookies.setAuthToken('admin-token-placeholder')
    tokenCookies.setUserData(userData)
  }

  function logout() {
    token.value = null
    user.value = { username: null, phoneNumber: null, isAdmin: false }
    
    // Clear all cookies
    tokenCookies.clearUserData()
  }

  function updateUser(userData) {
    user.value = { ...user.value, ...userData }
    
    // Update cookies
    tokenCookies.setUserData(userData)
  }

  // Check if token is valid (basic check - you might want to verify with backend)
  function isTokenValid() {
    if (!token.value) return false
    
    try {
      // Decode JWT token to check expiration (basic client-side check)
      const payload = JSON.parse(atob(token.value.split('.')[1]))
      const currentTime = Math.floor(Date.now() / 1000)
      
      if (payload.exp && payload.exp < currentTime) {
        // Token expired, clear it
        logout()
        return false
      }
      
      return true
    } catch (error) {
      console.error('Invalid token format:', error)
      logout()
      return false
    }
  }

  // Get authorization header for API calls
  function getAuthHeader() {
    return isTokenValid() ? { Authorization: `Bearer ${token.value}` } : {}
  }

  // Initialize - check token validity on store creation
  if (token.value && !isTokenValid()) {
    console.log('Token invalid on store initialization, logging out')
    logout()
  } else if (token.value) {
    console.log('Auth store initialized with valid token:', {
      hasToken: !!token.value,
      user: user.value,
      isAdmin: isAdmin.value
    })
  }

  return {
    // State
    token,
    user,
    
    // Getters
    isAuthenticated,
    isLoggedIn,
    isAdmin,
    
    // Actions
    login,
    logout,
    updateUser,
    setUser,
    isTokenValid,
    getAuthHeader
  }
})
