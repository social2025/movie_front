import { useAuthStore } from '@/stores/auth'

// API base URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// Helper function to make authenticated API calls
export async function apiCall(endpoint, options = {}) {
  const authStore = useAuthStore()
  
  // Default options
  const defaultOptions = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...authStore.getAuthHeader(), // Add authorization header if authenticated
      ...options.headers
    }
  }
  
  // Merge options
  const finalOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers
    }
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, finalOptions)
    
    // Handle unauthorized responses
    if (response.status === 401) {
      authStore.logout()
      // Optionally redirect to login page
      window.location.href = '/auth/signin'
      throw new Error('Session expired. Please log in again.')
    }
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('API call failed:', error)
    throw error
  }
}

// Utility function to convert Dailymotion URLs to embeddable format
export function convertToEmbeddableUrl(videoUrl) {
  if (!videoUrl || typeof videoUrl !== 'string') {
    console.warn('Invalid video URL provided:', videoUrl);
    return null;
  }
  
  try {
    // Validate URL format
    let validUrl;
    try {
      // Try to create URL object to validate format
      validUrl = videoUrl.startsWith('http') ? new URL(videoUrl) : new URL(`https://${videoUrl}`);
    } catch (urlError) {
      console.warn('Invalid URL format:', videoUrl);
      return null;
    }
    
    const urlString = validUrl.toString();
    
    // Handle Dailymotion URLs
    if (urlString.includes('dai.ly/')) {
      const videoId = urlString.split('/').pop()?.split('?')[0]; // Remove query params
      if (videoId && videoId.length > 3) {
        return `https://geo.dailymotion.com/player.html?video=${videoId}`;
      }
    }
    
    if (urlString.includes('dailymotion.com/video/')) {
      const videoId = urlString.split('/video/')[1]?.split('?')[0]?.split('_')[0];
      if (videoId && videoId.length > 3) {
        return `https://geo.dailymotion.com/player.html?video=${videoId}`;
      }
    }
    
    // Handle YouTube URLs
    if (urlString.includes('youtube.com/watch?v=')) {
      const videoId = urlString.split('v=')[1]?.split('&')[0];
      if (videoId && videoId.length === 11) {
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      }
    }
    
    if (urlString.includes('youtu.be/')) {
      const videoId = urlString.split('youtu.be/')[1]?.split('?')[0];
      if (videoId && videoId.length === 11) {
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      }
    }
    
    // Handle Vimeo URLs
    if (urlString.includes('vimeo.com/')) {
      const videoId = urlString.split('vimeo.com/')[1]?.split('?')[0];
      if (videoId && /^\d+$/.test(videoId)) {
        return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
      }
    }
    
    // Handle OK.ru (Odnoklassniki) URLs
    if (urlString.includes('ok.ru/')) {
      // Handle direct video URLs like https://ok.ru/video/11131153877726
      const videoMatch = urlString.match(/ok\.ru\/video\/(\d+)/);
      if (videoMatch && videoMatch[1]) {
        const videoId = videoMatch[1];
        return `https://ok.ru/videoembed/${videoId}?nochat=1`;
      }
      
      // Handle already embedded URLs like https://ok.ru/videoembed/11131153877726
      const embedMatch = urlString.match(/ok\.ru\/videoembed\/(\d+)/);
      if (embedMatch && embedMatch[1]) {
        const videoId = embedMatch[1];
        // Ensure it has the nochat parameter
        if (!urlString.includes('nochat=1')) {
          return `https://ok.ru/videoembed/${videoId}?nochat=1`;
        }
        return urlString; // Already properly formatted
      }
      
      // Handle URLs with just the video ID
      const idMatch = urlString.match(/(\d{11,})/); // OK.ru video IDs are typically 11+ digits
      if (idMatch && idMatch[1]) {
        const videoId = idMatch[1];
        return `https://ok.ru/videoembed/${videoId}?nochat=1`;
      }
    }
    
    // For direct video files or already embeddable URLs
    if (urlString.includes('embed') || urlString.includes('player') || 
        urlString.endsWith('.mp4') || urlString.endsWith('.webm') || urlString.endsWith('.ogg')) {
      return urlString;
    }
    
    console.warn('Unsupported video URL format:', videoUrl);
    return urlString; // Return original URL as fallback
  } catch (error) {
    console.error('Error converting video URL:', error);
    return videoUrl; // Return original URL as fallback
  }
}

// Specific API functions
export const authAPI = {
  register: (userData) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  
  login: (credentials) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),
  
  logout: () => apiCall('/auth/logout', {
    method: 'POST'
  }),
  
  getProfile: () => apiCall('/auth/profile'),
  
  updateProfile: (userData) => apiCall('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(userData)
  })
}

// Movies API
export const moviesAPI = {
  // Get all movies
  getMovies: (params = {}) => {
    const searchParams = new URLSearchParams()
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== '') {
        searchParams.append(key, params[key])
      }
    })
    const queryString = searchParams.toString()
    return apiCall(`/movies${queryString ? `?${queryString}` : ''}`)
  },
  
  // Get movie by ID
  getMovieById: (movieId) => apiCall(`/movies/${movieId}`),
  
  // Get latest movies
  getLatestMovies: () => apiCall('/movies/latest'),
  
  // Get latest by category (dynamic)
  getLatestByCategory: (categoryName) => apiCall(`/movies/latest/${categoryName}`),
  
  // Get episodes for a TV show (public endpoint)
  getEpisodes: async (movieId) => {
    try {
      // Use direct fetch for public endpoint
      const response = await fetch(`${API_BASE_URL}/episodes?movieId=${movieId}`)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Episodes API call failed:', error)
      throw error
    }
  },
  
  // User-specific endpoints (authenticated)
  getFavorites: () => apiCall('/movies/favorites'),
  
  addToFavorites: (movieId) => apiCall(`/movies/favorites/${movieId}`, {
    method: 'POST'
  }),
  
  removeFromFavorites: (movieId) => apiCall(`/movies/favorites/${movieId}`, {
    method: 'DELETE'
  }),
  
  getWatchlist: () => apiCall('/movies/watchlist'),
  
  addToWatchlist: (movieId) => apiCall(`/movies/watchlist/${movieId}`, {
    method: 'POST'
  }),
  
  removeFromWatchlist: (movieId) => apiCall(`/movies/watchlist/${movieId}`, {
    method: 'DELETE'
  })
}

// Categories API
export const categoriesAPI = {
  // Get all categories
  getCategories: () => apiCall('/categories')
}

// Admin API - requires ADMIN role authentication
export const adminAPI = {
  // Users Management
  users: {
    getAll: (params = {}) => {
      const searchParams = new URLSearchParams()
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== '') {
          searchParams.append(key, params[key])
        }
      })
      const queryString = searchParams.toString()
      return apiCall(`/admin/users${queryString ? `?${queryString}` : ''}`)
    },
    getStats: () => apiCall('/admin/users/stats'),
    getById: (userId) => apiCall(`/admin/users/${userId}`),
    getByPhone: (phoneNumber) => apiCall(`/admin/users/phone/${phoneNumber}`),
    create: (userData) => apiCall('/admin/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),
    update: (userId, userData) => apiCall(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    }),
    delete: (userId) => apiCall(`/admin/users/${userId}`, {
      method: 'DELETE'
    })
  },

  // Movies Management
  movies: {
    getAll: (params = {}) => {
      const searchParams = new URLSearchParams()
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== '') {
          searchParams.append(key, params[key])
        }
      })
      const queryString = searchParams.toString()
      return apiCall(`/admin/movies${queryString ? `?${queryString}` : ''}`)
    },
    getStats: () => apiCall('/admin/stats/movies'),
    getById: (movieId) => apiCall(`/admin/movies/${movieId}`),
    search: (query, params = {}) => {
      const searchParams = new URLSearchParams({ q: query, ...params })
      return apiCall(`/admin/movies/search?${searchParams.toString()}`)
    },
    getByCategory: (categoryId, params = {}) => {
      const searchParams = new URLSearchParams(params)
      return apiCall(`/admin/movies/category/${categoryId}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`)
    },
    create: (movieData) => apiCall('/admin/movies', {
      method: 'POST',
      body: JSON.stringify(movieData)
    }),
    update: (movieId, movieData) => apiCall(`/admin/movies/${movieId}`, {
      method: 'PUT',
      body: JSON.stringify(movieData)
    }),
    delete: (movieId) => apiCall(`/admin/movies/${movieId}`, {
      method: 'DELETE'
    }),
    updateStatus: (movieId, status) => apiCall(`/admin/movies/${movieId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    })
  },

  // Episodes Management
  episodes: {
    getAll: (params = {}) => {
      const searchParams = new URLSearchParams()
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== '') {
          searchParams.append(key, params[key])
        }
      })
      const queryString = searchParams.toString()
      return apiCall(`/admin/episodes${queryString ? `?${queryString}` : ''}`)
    },
    getStats: () => apiCall('/admin/stats/episodes'),
    getByMovieId: (movieId, params = {}) => {
      const searchParams = new URLSearchParams({ movieId, ...params })
      return apiCall(`/admin/episodes?${searchParams.toString()}`)
    },
    getById: (episodeId) => apiCall(`/admin/episodes/${episodeId}`),
    search: (query, params = {}) => {
      const searchParams = new URLSearchParams({ q: query, ...params })
      return apiCall(`/admin/episodes/search?${searchParams.toString()}`)
    },
    create: (episodeData) => apiCall('/admin/episodes', {
      method: 'POST',
      body: JSON.stringify(episodeData)
    }),
    update: (episodeId, episodeData) => apiCall(`/admin/episodes/${episodeId}`, {
      method: 'PUT',
      body: JSON.stringify(episodeData)
    }),
    delete: (episodeId) => apiCall(`/admin/episodes/${episodeId}`, {
      method: 'DELETE'
    })
  },

  // Categories Management
  categories: {
    getAll: () => apiCall('/admin/categories'),
    getById: (categoryId) => apiCall(`/admin/categories/${categoryId}`),
    create: (categoryData) => apiCall('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData)
    }),
    update: (categoryId, categoryData) => apiCall(`/admin/categories/${categoryId}`, {
      method: 'PUT',
      body: JSON.stringify(categoryData)
    }),
    delete: (categoryId) => apiCall(`/admin/categories/${categoryId}`, {
      method: 'DELETE'
    })
  },

  // Dashboard Stats
  stats: {
    getDashboard: () => apiCall('/admin/stats/dashboard'),
    getUsers: () => apiCall('/admin/users/stats'),
    getMovies: () => apiCall('/admin/stats/movies'),
    getEpisodes: () => apiCall('/admin/stats/episodes'),
    getActivity: () => apiCall('/admin/stats/activity'),
    getOverview: () => apiCall('/admin/stats/overview')
  }
}

export default {
  apiCall,
  authAPI,
  moviesAPI,
  categoriesAPI,
  adminAPI
}
