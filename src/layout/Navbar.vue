<template>
  <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" 
       :class="navbarClasses">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        
        <!-- Logo/Brand -->
        <div class="flex items-center space-x-3">
          <div class="flex-shrink-0">
            <img 
              src="/moviehub.png" 
              alt="MovieHub Logo" 
              class="w-10 h-10 object-contain"
            />
          </div>
          <span class="text-xl font-bold transition-colors duration-300"
                :class="themeStore.isDarkMode ? 'text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent' : 'text-gray-900 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent'">
            MovieHub
          </span>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link 
            to="/" 
            class="transition-colors duration-200 relative group"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
          >
            Home
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          
          <router-link 
            to="/movies" 
            class="transition-colors duration-200 relative group"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
          >
            Movies
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>
          
          <router-link 
            to="/categories" 
            class="transition-colors duration-200 relative group"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
          >
            Categories
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
          </router-link>

          <!-- Admin Dashboard Link (only for admin users) -->
          <router-link 
            v-if="authStore.isAdmin"
            to="/admin/dashboard" 
            class="flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 backdrop-blur-md border shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            :class="themeStore.isDarkMode 
              ? 'bg-blue-500/20 border-blue-400/30 text-blue-300 hover:bg-blue-500/30 hover:border-blue-400/50' 
              : 'bg-blue-500/20 border-blue-400/30 text-blue-700 hover:bg-blue-500/30 hover:border-blue-400/50'"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span class="font-medium">Dashboard</span>
          </router-link>
        </div>

        <!-- Search and User Actions -->
        <div class="hidden md:flex items-center space-x-4">
          <!-- Search Bar -->
          <div class="relative">
            <input 
              type="text" 
              placeholder="Search movies..."
              v-model="searchQuery"
              class="backdrop-blur-sm border rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent w-64 transition-all duration-200"
              :class="themeStore.isDarkMode 
                ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                : 'bg-gray-100/80 border-gray-300/50 text-gray-900 placeholder-gray-500'"
            >
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-200" 
                 :class="themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>

          <!-- Theme Toggle -->
          <button 
            @click="themeStore.toggleTheme"
            class="backdrop-blur-sm border rounded-full p-2 transition-all duration-200"
            :class="themeStore.isDarkMode 
              ? 'bg-white/10 border-white/20 hover:bg-white/20' 
              : 'bg-gray-100/80 border-gray-300/50 hover:bg-gray-200/80'"
            :title="themeStore.isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          >
            <!-- Sun icon for light mode -->
            <svg v-if="themeStore.isDarkMode" class="w-5 h-5 transition-colors duration-200"
                 :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-700'"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
            <!-- Moon icon for dark mode -->
            <svg v-else class="w-5 h-5 transition-colors duration-200"
                 :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-700'"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          </button>

          <!-- User Profile/Login -->
          <div class="relative" ref="userMenuRef">
            <!-- Show user menu when authenticated -->
            <div v-if="authStore.isAuthenticated" class="flex items-center space-x-3">
              <!-- User info -->
              <span class="text-sm transition-colors duration-300"
                    :class="themeStore.isDarkMode ? 'text-white/80' : 'text-gray-700'">
                {{ authStore.user.username || 'Welcome' }}
              </span>
              
              <!-- Profile button wrapper for proper dropdown positioning -->
              <div class="relative">
                <button 
                  @click="toggleUserMenu"
                  class="backdrop-blur-sm border rounded-full p-2 transition-all duration-200"
                  :class="themeStore.isDarkMode 
                    ? 'bg-white/10 border-white/20 hover:bg-white/20' 
                    : 'bg-gray-100/80 border-gray-300/50 hover:bg-gray-200/80'"
                >
                  <svg class="w-5 h-5 transition-colors duration-200"
                       :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-700'"
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </button>
                
                <!-- User Dropdown Menu -->
                <div 
                  v-if="showUserMenu"
                  class="absolute right-0 top-full mt-2 w-48 backdrop-blur-md border rounded-lg shadow-lg py-2 transition-all duration-200 z-50"
                  :class="themeStore.isDarkMode 
                    ? 'bg-black/80 border-white/10' 
                    : 'bg-white/90 border-gray-200/50'"
                >
                  <!-- Admin Dashboard Link (only for admin users) -->
                  <router-link 
                    v-if="authStore.isAdmin"
                    to="/admin/dashboard" 
                    class="block px-4 py-2 transition-colors duration-200"
                    :class="themeStore.isDarkMode 
                      ? 'text-blue-400 hover:text-blue-300 hover:bg-white/10' 
                      : 'text-blue-600 hover:text-blue-700 hover:bg-gray-100/50'"
                    @click="showUserMenu = false">
                    <div class="flex items-center space-x-2">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <span>Admin Dashboard</span>
                    </div>
                  </router-link>
                  
                  <a href="#" class="block px-4 py-2 transition-colors duration-200"
                     :class="themeStore.isDarkMode 
                       ? 'text-white/80 hover:text-white hover:bg-white/10' 
                       : 'text-gray-700/80 hover:text-gray-900 hover:bg-gray-100/50'">Profile</a>
                  <a href="#" class="block px-4 py-2 transition-colors duration-200"
                     :class="themeStore.isDarkMode 
                       ? 'text-white/80 hover:text-white hover:bg-white/10' 
                       : 'text-gray-700/80 hover:text-gray-900 hover:bg-gray-100/50'">Watchlist</a>
                  <a href="#" class="block px-4 py-2 transition-colors duration-200"
                     :class="themeStore.isDarkMode 
                       ? 'text-white/80 hover:text-white hover:bg-white/10' 
                       : 'text-gray-700/80 hover:text-gray-900 hover:bg-gray-100/50'">Settings</a>
                  <hr :class="themeStore.isDarkMode ? 'border-white/10' : 'border-gray-200/50'" class="my-2">
                  <button 
                    @click="handleLogout" 
                    class="w-full text-left block px-4 py-2 transition-colors duration-200"
                    :class="themeStore.isDarkMode 
                      ? 'text-red-400 hover:text-red-300 hover:bg-white/10' 
                      : 'text-red-600 hover:text-red-700 hover:bg-gray-100/50'">
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Show sign in/up buttons when not authenticated -->
            <div v-else class="flex items-center space-x-3">
              <router-link 
                to="/signin"
                class="px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg"
                :class="themeStore.isDarkMode 
                  ? 'text-white/80 hover:text-white hover:bg-white/10' 
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/50'"
              >
                Sign In
              </router-link>
              
              <router-link 
                to="/signup"
                class="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
              >
                Sign Up
              </router-link>
            </div>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button 
            @click="toggleMobileMenu"
            class="backdrop-blur-sm border rounded-lg p-2 transition-all duration-200"
            :class="themeStore.isDarkMode 
              ? 'bg-white/10 border-white/20 hover:bg-white/20' 
              : 'bg-gray-100/80 border-gray-300/50 hover:bg-gray-200/80'"
          >
            <svg v-if="!showMobileMenu" class="w-6 h-6 transition-colors duration-200"
                 :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-700'"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-6 h-6 transition-colors duration-200"
                 :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-700'"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div 
      v-if="showMobileMenu"
      class="md:hidden backdrop-blur-md border-t transition-all duration-200"
      :class="themeStore.isDarkMode 
        ? 'bg-black/80 border-white/10' 
        : 'bg-white/90 border-gray-200/50'"
    >
      <div class="px-4 py-4 space-y-4">
        <!-- Mobile Search -->
        <div class="relative">
          <input 
            type="text" 
            placeholder="Search movies..."
            v-model="searchQuery"
            class="w-full backdrop-blur-sm border rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent transition-all duration-200"
            :class="themeStore.isDarkMode 
              ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
              : 'bg-gray-100/80 border-gray-300/50 text-gray-900 placeholder-gray-500'"
          >
          <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-200"
               :class="themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'"
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>

        <!-- Mobile Navigation Links -->
        <div class="space-y-2">
          <router-link 
            to="/" 
            class="block py-2 transition-colors duration-200"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
            @click="closeMobileMenu"
          >
            Home
          </router-link>
          <router-link 
            to="/movies" 
            class="block py-2 transition-colors duration-200"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
            @click="closeMobileMenu"
          >
            Movies
          </router-link>
          <router-link 
            to="/categories" 
            class="block py-2 transition-colors duration-200"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
            @click="closeMobileMenu"
          >
            Categories
          </router-link>

          <!-- Admin Dashboard Link (only for admin users) -->
          <router-link 
            v-if="authStore.isAdmin"
            to="/admin/dashboard" 
            class="flex items-center space-x-2 py-2 px-3 rounded-lg backdrop-blur-md border transition-all duration-200 shadow-lg"
            :class="themeStore.isDarkMode 
              ? 'bg-blue-500/20 border-blue-400/30 text-blue-300 hover:bg-blue-500/30' 
              : 'bg-blue-500/20 border-blue-400/30 text-blue-700 hover:bg-blue-500/30'"
            @click="closeMobileMenu"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span class="font-medium">Admin Dashboard</span>
          </router-link>
        </div>

        <!-- Mobile Theme Toggle -->
        <div class="border-t pt-4"
             :class="themeStore.isDarkMode ? 'border-white/10' : 'border-gray-200/50'">
          <button 
            @click="themeStore.toggleTheme"
            class="flex items-center space-x-3 w-full py-2 transition-colors duration-200"
            :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'"
          >
            <svg v-if="themeStore.isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
            <span>{{ themeStore.isDarkMode ? 'Light Mode' : 'Dark Mode' }}</span>
          </button>
        </div>

        <!-- Mobile User Actions -->
        <div class="border-t pt-4 space-y-2"
             :class="themeStore.isDarkMode ? 'border-white/10' : 'border-gray-200/50'">
          <a href="#" class="block py-2 transition-colors duration-200"
             :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'">Profile</a>
          <a href="#" class="block py-2 transition-colors duration-200"
             :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'">Watchlist</a>
          <a href="#" class="block py-2 transition-colors duration-200"
             :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'">Settings</a>
          <a href="#" class="block py-2 transition-colors duration-200"
             :class="themeStore.isDarkMode ? 'text-white/80 hover:text-white' : 'text-gray-700/80 hover:text-gray-900'">Sign Out</a>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useThemeStore } from '../stores/theme.js'
import { useAuthStore } from '../stores/auth.js'

const searchQuery = ref('')
const showUserMenu = ref(false)
const showMobileMenu = ref(false)
const userMenuRef = ref(null)

// Use stores
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Computed classes for navbar based on theme
const navbarClasses = computed(() => {
  if (themeStore.isDarkMode) {
    return 'bg-black/20 backdrop-blur-md border-b border-white/10 shadow-lg'
  } else {
    return 'bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-lg'
  }
})

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const handleLogout = () => {
  authStore.logout()
  showUserMenu.value = false
  // Optionally redirect to home page
  // router.push('/')
}

// Close user menu when clicking outside
const handleClickOutside = (event) => {
  if (userMenuRef.value && !userMenuRef.value.contains(event.target)) {
    showUserMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* Additional styles for glass effect */
.router-link-active {
  color: white;
}

.router-link-active span {
  width: 100%;
}
</style>