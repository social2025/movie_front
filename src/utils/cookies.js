// Cookie utility functions for secure token storage

/**
 * Set a cookie with optional security settings
 * @param {string} name - Cookie name
 * @param {string} value - Cookie value
 * @param {Object} options - Cookie options
 */
export function setCookie(name, value, options = {}) {
  const defaults = {
    path: '/',
    secure: window.location.protocol === 'https:', // Secure flag for HTTPS
    sameSite: 'Strict', // CSRF protection
    maxAge: 60 * 60 * 24 * 7 // 7 days in seconds
  }
  
  const settings = { ...defaults, ...options }
  
  let cookieString = `${name}=${encodeURIComponent(value)}`
  
  if (settings.maxAge) {
    cookieString += `; Max-Age=${settings.maxAge}`
  }
  
  if (settings.expires) {
    cookieString += `; Expires=${settings.expires.toUTCString()}`
  }
  
  if (settings.path) {
    cookieString += `; Path=${settings.path}`
  }
  
  if (settings.domain) {
    cookieString += `; Domain=${settings.domain}`
  }
  
  if (settings.secure) {
    cookieString += '; Secure'
  }
  
  if (settings.sameSite) {
    cookieString += `; SameSite=${settings.sameSite}`
  }
  
  if (settings.httpOnly) {
    // Note: HttpOnly can only be set by the server, not client-side JavaScript
    console.warn('HttpOnly flag can only be set by the server')
  }
  
  document.cookie = cookieString
}

/**
 * Get a cookie value by name
 * @param {string} name - Cookie name
 * @returns {string|null} - Cookie value or null if not found
 */
export function getCookie(name) {
  const nameEQ = name + '='
  const cookies = document.cookie.split(';')
  
  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i]
    
    // Remove leading spaces
    while (cookie.charAt(0) === ' ') {
      cookie = cookie.substring(1, cookie.length)
    }
    
    if (cookie.indexOf(nameEQ) === 0) {
      return decodeURIComponent(cookie.substring(nameEQ.length, cookie.length))
    }
  }
  
  return null
}

/**
 * Delete a cookie by setting its expiration to the past
 * @param {string} name - Cookie name
 * @param {Object} options - Cookie options (path, domain)
 */
export function deleteCookie(name, options = {}) {
  const settings = {
    path: '/',
    ...options,
    expires: new Date(0) // Set to past date
  }
  
  setCookie(name, '', settings)
}

/**
 * Check if a cookie exists
 * @param {string} name - Cookie name
 * @returns {boolean} - True if cookie exists
 */
export function hasCookie(name) {
  return getCookie(name) !== null
}

/**
 * Get all cookies as an object
 * @returns {Object} - Object with cookie names as keys and values as values
 */
export function getAllCookies() {
  const cookies = {}
  const cookieArray = document.cookie.split(';')
  
  for (let i = 0; i < cookieArray.length; i++) {
    let cookie = cookieArray[i]
    
    // Remove leading spaces
    while (cookie.charAt(0) === ' ') {
      cookie = cookie.substring(1, cookie.length)
    }
    
    const equalIndex = cookie.indexOf('=')
    if (equalIndex > 0) {
      const name = cookie.substring(0, equalIndex)
      const value = decodeURIComponent(cookie.substring(equalIndex + 1))
      cookies[name] = value
    }
  }
  
  return cookies
}

// Token-specific cookie functions
export const tokenCookies = {
  /**
   * Store authentication token in a secure cookie
   * @param {string} token - JWT token
   */
  setAuthToken(token) {
    setCookie('auth_token', token, {
      maxAge: 60 * 60 * 24 * 7, // 7 days
      secure: true, // Only send over HTTPS
      sameSite: 'Strict' // CSRF protection
    })
  },
  
  /**
   * Get authentication token from cookie
   * @returns {string|null} - Token or null if not found
   */
  getAuthToken() {
    return getCookie('auth_token')
  },
  
  /**
   * Remove authentication token cookie
   */
  removeAuthToken() {
    deleteCookie('auth_token')
  },
  
  /**
   * Store user data in cookies (non-sensitive data only)
   * @param {Object} userData - User data object
   */
  setUserData(userData) {
    if (userData.username) {
      setCookie('user_name', userData.username, { maxAge: 60 * 60 * 24 * 30 }) // 30 days
    }
    if (userData.phoneNumber) {
      setCookie('user_phone', userData.phoneNumber, { maxAge: 60 * 60 * 24 * 30 })
    }
    if (userData.role) {
      setCookie('user_role', userData.role, { maxAge: 60 * 60 * 24 * 30 })
    }
    if (userData.isAdmin !== undefined) {
      setCookie('user_is_admin', userData.isAdmin.toString(), { maxAge: 60 * 60 * 24 * 30 })
    }
  },
  
  /**
   * Get user data from cookies
   * @returns {Object} - User data object
   */
  getUserData() {
    const isAdminStr = getCookie('user_is_admin')
    return {
      username: getCookie('user_name'),
      phoneNumber: getCookie('user_phone'),
      role: getCookie('user_role'),
      isAdmin: isAdminStr === 'true'
    }
  },
  
  /**
   * Remove all user-related cookies
   */
  clearUserData() {
    deleteCookie('auth_token')
    deleteCookie('user_name')
    deleteCookie('user_phone')
    deleteCookie('user_role')
    deleteCookie('user_is_admin')
  }
}

export default {
  setCookie,
  getCookie,
  deleteCookie,
  hasCookie,
  getAllCookies,
  tokenCookies
}
