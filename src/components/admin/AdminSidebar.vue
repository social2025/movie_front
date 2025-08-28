<template>
  <aside class="w-64 border-r backdrop-blur-md"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/50 border-gray-700' 
           : 'bg-white/50 border-gray-200'">
    <div class="h-full flex flex-col">
      <!-- Navigation Menu -->
      <nav class="flex-1 px-4 py-6 space-y-2">
        <!-- Dashboard -->
        <button
          @click="navigate('dashboard')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'dashboard' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v10H8V5z" />
          </svg>
          Dashboard
        </button>

        <!-- Movies -->
        <button
          @click="navigate('movies')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'movies' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v1a1 1 0 01-1 1v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a1 1 0 01-1-1V5a1 1 0 011-1h4z" />
          </svg>
          Movies
          <span class="ml-auto bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            {{ movieCount }}
          </span>
        </button>

        <!-- TV Shows -->
        <button
          @click="navigate('episodes')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'episodes' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Episodes
          <span class="ml-auto bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
            {{ episodeCount }}
          </span>
        </button>

        <!-- Users -->
        <button
          @click="navigate('users')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'users' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
          Users
          <span class="ml-auto bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
            {{ userCount }}
          </span>
        </button>

        <!-- Categories -->
        <button
          @click="navigate('categories')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'categories' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          Categories
        </button>

        <!-- Divider -->
        <hr :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'" class="my-4" />

        <!-- Analytics -->
        <button
          @click="navigate('analytics')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'analytics' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Analytics
        </button>

        <!-- Reports -->
        <button
          @click="navigate('reports')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'reports' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Reports
        </button>

        <!-- Settings -->
        <button
          @click="navigate('settings')"
          :class="[
            'w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-300',
            currentPage === 'settings' 
              ? (themeStore.isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-900')
              : (themeStore.isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100')
          ]">
          <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Settings
        </button>
      </nav>

      <!-- Footer -->
      <div class="p-4 border-t" :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'">
        <div class="text-center">
          <p class="text-xs" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
            MovieHub Admin v1.0
          </p>
          <p class="text-xs" :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-400'">
            © 2025 All rights reserved
          </p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Props
const props = defineProps({
  currentPage: {
    type: String,
    default: 'dashboard'
  }
})

// Emits
const emit = defineEmits(['navigate'])

// Mock data - replace with actual API calls
const movieCount = ref(156)
const episodeCount = ref(2840)
const userCount = ref(1250)

// Methods
const navigate = (page) => {
  emit('navigate', page)
}
</script>

<style scoped>
/* Sidebar specific styles */
.backdrop-blur-md {
  backdrop-filter: blur(12px);
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* Hover effects */
button:hover {
  transform: translateX(2px);
}

/* Active state */
button.active {
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}
</style>
