<template>
  <div class="min-h-screen transition-colors duration-300"
       :class="themeStore.isDarkMode ? 'bg-gray-900' : 'bg-gray-50'">
    
    <!-- Admin Header -->
    <AdminHeader @logout="handleLogout" />
    
    <!-- Main Content -->
    <div class="flex">
      <!-- Sidebar -->
      <AdminSidebar 
        :current-page="currentPage" 
        @navigate="handleNavigation" />
      
      <!-- Content Area -->
      <div class="flex-1 p-6">
        <!-- Dashboard Overview -->
        <div v-if="currentPage === 'dashboard'" class="space-y-6">
          <div class="flex items-center justify-between">
            <h1 class="text-3xl font-bold"
                :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
              Dashboard Overview
            </h1>
            <div class="flex items-center gap-4">
              <!-- Check Admin Status Button -->
              <button 
                @click="checkAdminStatus"
                class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Check Admin Status
              </button>
              <!-- Debug API Button -->
              <button 
                @click="testAdminAPI"
                class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Test Admin API
              </button>
              <div class="text-sm"
                   :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
                Last updated: {{ new Date().toLocaleString() }}
              </div>
            </div>
          </div>
          <!-- Stats Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard 
              title="Total Movies" 
              :value="stats.totalMovies" 
              icon="film"
              color="blue"
              :class="themeStore.isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'" />
            <StatsCard 
              title="Total TV Shows" 
              :value="stats.totalTvShows" 
              icon="tv"
              color="green"
              :class="themeStore.isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'" />
            <StatsCard 
              title="Total Episodes" 
              :value="stats.totalEpisodes" 
              icon="play"
              color="purple"
              :class="themeStore.isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'" />
            <StatsCard 
              title="Total Users" 
              :value="stats.totalUsers" 
              icon="users"
              color="orange"
              :class="themeStore.isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'" />
          </div>
          <!-- Recent Activity -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentActivity :activities="recentActivities" />
            <QuickActions @action="handleQuickAction" />
          </div>
        </div>
        
        <!-- Movies Management -->
        <MoviesManagement v-else-if="currentPage === 'movies'" />
        
        <!-- Episodes Management -->
        <EpisodesManagement v-else-if="currentPage === 'episodes'" />
        
        <!-- Users Management -->
        <UsersManagement v-else-if="currentPage === 'users'" />
        
        <!-- Categories Management -->
        <CategoriesManagement v-else-if="currentPage === 'categories'" />
        
        <!-- Settings -->
        <AdminSettings v-else-if="currentPage === 'settings'" />
      </div>
    </div>
    
    <!-- Loading Overlay -->
    <div v-if="isLoading" 
         class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 shadow-xl">
        <div class="flex items-center">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span class="ml-3 text-gray-700">Loading...</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useAuthStore } from '@/stores/auth'
import { moviesAPI, adminAPI } from '@/utils/api'

// Import admin components
import AdminHeader from '@/components/admin/AdminHeader.vue'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
import StatsCard from '@/components/admin/StatsCard.vue'
import RecentActivity from '@/components/admin/RecentActivity.vue'
import QuickActions from '@/components/admin/QuickActions.vue'
import MoviesManagement from '@/components/admin/MoviesManagement.vue'
import EpisodesManagement from '@/components/admin/EpisodesManagement.vue'
import UsersManagement from '@/components/admin/UsersManagement.vue'
import CategoriesManagement from '@/components/admin/CategoriesManagement.vue'
import AdminSettings from '@/components/admin/AdminSettings.vue'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Reactive data
const currentPage = ref('dashboard')
const isLoading = ref(false)
const stats = ref({
  totalMovies: 0,
  totalTvShows: 0,
  totalEpisodes: 0,
  totalUsers: 0
})

const recentActivities = ref([
  {
    id: 1,
    type: 'movie_added',
    title: 'New movie added: "Avatar: The Way of Water"',
    time: '2 hours ago',
    user: 'Admin'
  },
  {
    id: 2,
    type: 'episode_updated',
    title: 'Episode updated: "Breaking Bad S1E1"',
    time: '4 hours ago',
    user: 'Admin'
  },
  {
    id: 3,
    type: 'user_registered',
    title: 'New user registered: john@example.com',
    time: '6 hours ago',
    user: 'System'
  }
])

// Methods
const handleNavigation = (page) => {
  currentPage.value = page
}

const handleLogout = () => {
  authStore.logout()
  router.push('/signin') // Use unified login page
}

const handleQuickAction = (action) => {
  switch (action) {
    case 'add_movie':
      currentPage.value = 'movies'
      break
    case 'add_episode':
      currentPage.value = 'episodes'
      break
    case 'view_users':
      currentPage.value = 'users'
      break
    case 'manage_categories':
      currentPage.value = 'categories'
      break
  }
}

const testAdminAPI = async () => {
  console.log('=== ADMIN API DEBUG TEST ===')
  
  // Decode JWT token to see what's inside
  if (authStore.token) {
    try {
      const tokenParts = authStore.token.split('.')
      const payload = JSON.parse(atob(tokenParts[1]))
      console.log('JWT Token Payload:', payload)
    } catch (error) {
      console.error('Error decoding JWT token:', error)
    }
  }
  
  console.log('Auth Store State:', {
    isAuthenticated: authStore.isAuthenticated,
    isAdmin: authStore.isAdmin,
    user: authStore.user,
    token: authStore.token?.substring(0, 20) + '...'
  })
  
  console.log('Auth Header:', authStore.getAuthHeader())
  console.log('API Base URL:', import.meta.env.VITE_API_BASE_URL)
  
  try {
    console.log('Testing admin/users/stats endpoint...')
    const response = await adminAPI.stats.getUsers()
    console.log('✅ Admin API Success:', response)
    alert('Admin API test successful! Check console for details.')
  } catch (error) {
    console.error('❌ Admin API Failed:', error)
    console.error('Error details:', {
      message: error.message,
      status: error.status,
      url: error.url
    })
    alert(`Admin API test failed: ${error.message}`)
  }
}

const checkAdminStatus = () => {
  console.log('=== ADMIN STATUS CHECK ===')
  
  // Decode JWT token
  let jwtPayload = null
  if (authStore.token) {
    try {
      const tokenParts = authStore.token.split('.')
      jwtPayload = JSON.parse(atob(tokenParts[1]))
      console.log('JWT Payload:', jwtPayload)
    } catch (error) {
      console.error('Error decoding JWT token:', error)
    }
  }
  
  const status = {
    hasToken: !!authStore.token,
    isAuthenticated: authStore.isAuthenticated,
    isAdmin: authStore.isAdmin,
    userObject: authStore.user,
    jwtPayload: jwtPayload,
    jwtRole: jwtPayload?.role,
    expectedRole: 'ADMIN'
  }
  
  console.log('Complete Admin Status:', status)
  
  let message = `Admin Status Check:\n\n`
  message += `✅ Has Token: ${status.hasToken}\n`
  message += `✅ Is Authenticated: ${status.isAuthenticated}\n`
  message += `${status.isAdmin ? '✅' : '❌'} Is Admin: ${status.isAdmin}\n`
  message += `📋 JWT Role: ${status.jwtRole || 'Not found'}\n`
  message += `📋 Expected Role: ${status.expectedRole}\n`
  message += `📋 User Role: ${status.userObject?.role || 'Not set'}\n\n`
  
  if (!status.isAdmin) {
    message += `❌ Problem: User does not have admin privileges.\n`
    message += `💡 Solution: Make sure your user has role='ADMIN' in the database.`
  } else {
    message += `✅ Admin access confirmed!`
  }
  
  alert(message)
}

const loadStats = async () => {
  try {
    isLoading.value = true
    console.log('Loading admin dashboard stats...')
    console.log('Auth token:', authStore.token)
    console.log('Auth headers:', authStore.getAuthHeader())
    
    // Load dashboard overview stats
    try {
      console.log('Loading overview stats...')
      const overviewResponse = await adminAPI.stats.getOverview()
      console.log('Overview stats response:', overviewResponse)
      
      if (overviewResponse.data) {
        stats.value = {
          ...stats.value,
          ...overviewResponse.data
        }
      }
    } catch (overviewError) {
      console.warn('Overview stats not available, loading individual stats:', overviewError)
      
      // Load individual stats if overview endpoint not available
      try {
        console.log('Loading user stats...')
        const userStatsResponse = await adminAPI.stats.getUsers()
        console.log('User stats response:', userStatsResponse)
        
        // Handle different response structures for user stats
        let userStats = null
        if (userStatsResponse && userStatsResponse.data) {
          userStats = userStatsResponse.data
        } else if (userStatsResponse && typeof userStatsResponse === 'object') {
          userStats = userStatsResponse
        }
        
        if (userStats) {
          stats.value.totalUsers = userStats.total || userStats.totalUsers || userStats.count || 0
          if (userStats.active !== undefined) {
            stats.value.activeUsers = userStats.active || userStats.activeUsers || 0
          }
          console.log('Set user stats:', { total: stats.value.totalUsers, active: stats.value.activeUsers })
        } else {
          console.warn('No valid user stats found')
          stats.value.totalUsers = 0
        }
      } catch (userStatsError) {
        console.error('Failed to load user stats:', userStatsError)
        // If we get 403, it means the user doesn't have admin access
        if (userStatsError.message.includes('403')) {
          alert('Access denied: You do not have admin privileges')
          authStore.logout()
          router.push('/signin')
          return
        }
      }
      
      // Load movies stats
      try {
        console.log('Loading movies stats...')
        const moviesStatsResponse = await adminAPI.stats.getMovies()
        console.log('Movies stats response:', moviesStatsResponse)
        
        // Handle different response structures for movie stats
        let movieStats = null
        if (moviesStatsResponse && moviesStatsResponse.data) {
          movieStats = moviesStatsResponse.data
        } else if (moviesStatsResponse && typeof moviesStatsResponse === 'object') {
          movieStats = moviesStatsResponse
        }
        
        if (movieStats) {
          stats.value.totalMovies = movieStats.total || movieStats.totalMovies || movieStats.movies || 0
          stats.value.totalTvShows = movieStats.tvShows || movieStats.totalTvShows || movieStats.shows || 0
          console.log('Set movie stats:', { movies: stats.value.totalMovies, tvShows: stats.value.totalTvShows })
        } else {
          console.warn('No valid movie stats found')
        }
      } catch (moviesStatsError) {
        console.warn('Could not load movies stats:', moviesStatsError)
        
        // Fallback: Load all movies and count them
        try {
          const moviesResponse = await adminAPI.movies.getAll()
          console.log('Movies response for fallback:', moviesResponse)
          
          let movies = []
          
          // Handle different response structures
          if (Array.isArray(moviesResponse)) {
            movies = moviesResponse
          } else if (moviesResponse && Array.isArray(moviesResponse.data)) {
            movies = moviesResponse.data
          } else if (moviesResponse && moviesResponse.data && Array.isArray(moviesResponse.data.content)) {
            // Handle paginated response
            movies = moviesResponse.data.content
          } else if (moviesResponse && moviesResponse.data && moviesResponse.data.movies && Array.isArray(moviesResponse.data.movies)) {
            // Handle response where movies are nested in data.movies
            movies = moviesResponse.data.movies
          } else if (moviesResponse && moviesResponse.data && typeof moviesResponse.data === 'object') {
            // Handle response where data is an object with possible array properties
            const dataObj = moviesResponse.data
            if (Array.isArray(dataObj.content)) {
              movies = dataObj.content
            } else if (Array.isArray(dataObj.movies)) {
              movies = dataObj.movies
            } else if (Array.isArray(dataObj.results)) {
              movies = dataObj.results
            } else if (Array.isArray(dataObj.list)) {
              movies = dataObj.list
            } else {
              console.log('Available properties in movies fallback data:', Object.keys(dataObj))
              movies = []
            }
          } else {
            console.warn('Movies response is not an array:', moviesResponse)
            movies = []
          }
          
          console.log('Processed movies array:', movies)
          
          if (Array.isArray(movies) && movies.length > 0) {
            const movieCount = movies.filter(m => m && (m.type === 'movie' || m.categoryName !== 'TV Show')).length
            const tvShowCount = movies.filter(m => m && (m.type === 'tv' || m.categoryName === 'TV Show')).length
            
            stats.value.totalMovies = movieCount
            stats.value.totalTvShows = tvShowCount
            
            console.log(`Calculated stats: ${movieCount} movies, ${tvShowCount} TV shows`)
          } else {
            console.warn('No valid movies data found')
            stats.value.totalMovies = 0
            stats.value.totalTvShows = 0
          }
        } catch (moviesError) {
          console.warn('Could not load movies:', moviesError)
          stats.value.totalMovies = 0
          stats.value.totalTvShows = 0
        }
      }
      
      // Load episodes stats
      try {
        console.log('Loading episodes stats...')
        const episodesStatsResponse = await adminAPI.stats.getEpisodes()
        console.log('Episodes stats response:', episodesStatsResponse)
        
        // Handle different response structures for episode stats
        let episodeStats = null
        if (episodesStatsResponse && episodesStatsResponse.data) {
          episodeStats = episodesStatsResponse.data
        } else if (episodesStatsResponse && typeof episodesStatsResponse === 'object') {
          episodeStats = episodesStatsResponse
        }
        
        if (episodeStats) {
          stats.value.totalEpisodes = episodeStats.total || episodeStats.totalEpisodes || episodeStats.episodes || 0
          console.log('Set episode stats:', { episodes: stats.value.totalEpisodes })
        } else {
          console.warn('No valid episode stats found')
        }
      } catch (episodesStatsError) {
        console.warn('Could not load episodes stats:', episodesStatsError)
        
        // Fallback: Load all episodes and count them
        try {
          const episodesResponse = await adminAPI.episodes.getAll()
          console.log('Episodes response for fallback:', episodesResponse)
          
          let episodes = []
          
          // Handle different response structures
          if (Array.isArray(episodesResponse)) {
            episodes = episodesResponse
          } else if (episodesResponse && Array.isArray(episodesResponse.data)) {
            episodes = episodesResponse.data
          } else if (episodesResponse && episodesResponse.data && Array.isArray(episodesResponse.data.content)) {
            // Handle paginated response
            episodes = episodesResponse.data.content
          } else if (episodesResponse && episodesResponse.data && episodesResponse.data.episodes && Array.isArray(episodesResponse.data.episodes)) {
            // Handle response where episodes are nested in data.episodes
            episodes = episodesResponse.data.episodes
          } else if (episodesResponse && episodesResponse.data && typeof episodesResponse.data === 'object') {
            // Handle response where data is an object with possible array properties
            const dataObj = episodesResponse.data
            if (Array.isArray(dataObj.content)) {
              episodes = dataObj.content
            } else if (Array.isArray(dataObj.episodes)) {
              episodes = dataObj.episodes
            } else if (Array.isArray(dataObj.results)) {
              episodes = dataObj.results
            } else if (Array.isArray(dataObj.list)) {
              episodes = dataObj.list
            } else {
              console.log('Available properties in episodes fallback data:', Object.keys(dataObj))
              episodes = []
            }
          } else {
            console.warn('Episodes response is not an array:', episodesResponse)
            episodes = []
          }
          
          console.log('Processed episodes array:', episodes)
          stats.value.totalEpisodes = episodes.length
        } catch (episodesError) {
          console.warn('Could not load episodes:', episodesError)
          stats.value.totalEpisodes = 0
        }
      }
    }
    
    // Load recent activity
    try {
      console.log('Loading recent activity...')
      const activityResponse = await adminAPI.stats.getActivity()
      console.log('Activity response:', activityResponse)
      recentActivities.value = activityResponse.data || activityResponse || []
    } catch (activityError) {
      console.warn('Could not load recent activity:', activityError)
    }
    
  } catch (error) {
    console.error('Error loading dashboard stats:', error)
    alert(`Error loading dashboard: ${error.message}`)
  } finally {
    isLoading.value = false
  }
}

// Lifecycle
onMounted(() => {
  console.log('Admin Dashboard mounted')
  console.log('Auth status:', {
    isAuthenticated: authStore.isAuthenticated,
    isAdmin: authStore.isAdmin,
    user: authStore.user,
    token: authStore.token
  })
  
  // Check if user is authenticated and admin
  if (!authStore.isAuthenticated) {
    console.log('User not authenticated, redirecting to signin')
    router.push('/signin')
    return
  }
  
  if (!authStore.isAdmin) {
    console.log('User is not admin, redirecting to home')
    router.push('/')
    return
  }
  
  console.log('User is authenticated admin, loading dashboard')
  loadStats()
})
</script>

<style scoped>
/* Additional admin-specific styles */
.admin-container {
  min-height: 100vh;
}

/* Smooth transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
