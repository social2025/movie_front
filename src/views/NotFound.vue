<template>
  <div class="min-h-screen w-full flex items-center justify-center px-4 py-8 relative overflow-hidden">
    <!-- Background Pattern -->
    <div class="fixed inset-0 -z-10">
      <div class="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-purple-500/10"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.1),transparent_60%)]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.1),transparent_60%)]"></div>
    </div>

    <!-- Floating Elements -->
    <div class="absolute inset-0 -z-5 overflow-hidden">
      <div class="absolute top-20 left-10 w-16 h-16 bg-red-500/10 rounded-full backdrop-blur-sm animate-float"></div>
      <div class="absolute top-40 right-20 w-12 h-12 bg-purple-500/10 rounded-full backdrop-blur-sm animate-float-delayed"></div>
      <div class="absolute bottom-40 left-20 w-20 h-20 bg-blue-500/10 rounded-full backdrop-blur-sm animate-float"></div>
      <div class="absolute bottom-20 right-10 w-14 h-14 bg-pink-500/10 rounded-full backdrop-blur-sm animate-float-delayed"></div>
    </div>

    <!-- Main Content -->
    <div class="text-center max-w-2xl mx-auto">
      <!-- 404 Number -->
      <div class="mb-8">
        <h1 class="text-8xl md:text-9xl font-black mb-4 relative">
          <span class="bg-gradient-to-r from-red-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse-slow">
            404
          </span>
          <!-- Glitch effect overlay -->
          <span class="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent opacity-0 animate-glitch">
            404
          </span>
        </h1>
      </div>

      <!-- Movie Reel Icon -->
      <div class="mb-8 flex justify-center">
        <div class="relative">
          <div class="w-24 h-24 bg-gradient-to-br from-red-500/20 to-purple-500/20 rounded-full backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl animate-spin-slow">
            <svg class="w-12 h-12 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-3 5-3v6zm2-6h2v2h-2v-2zm0-4h2v2h-2V7zm4 4h2v2h-2v-2z"/>
            </svg>
          </div>
          <!-- Film strip decoration -->
          <div class="absolute -top-2 -left-2 w-6 h-28 bg-gradient-to-b from-red-500/30 to-transparent rounded-full backdrop-blur-sm"></div>
          <div class="absolute -top-2 -right-2 w-6 h-28 bg-gradient-to-b from-purple-500/30 to-transparent rounded-full backdrop-blur-sm"></div>
        </div>
      </div>

      <!-- Error Message -->
      <div class="backdrop-blur-xl border rounded-3xl p-8 mb-8 shadow-2xl transition-all duration-300"
           :class="themeStore.isDarkMode 
             ? 'bg-white/10 border-white/20 shadow-black/20' 
             : 'bg-white/80 border-white/30 shadow-gray-900/10'">
        
        <h2 class="text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300"
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          Oops! Movie Not Found
        </h2>
        
        <p class="text-lg mb-6 transition-colors duration-300"
           :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          The page you're looking for seems to have disappeared into the void. 
          It might have been moved, deleted, or you entered the wrong URL.
        </p>

        <!-- Search Suggestion -->
        <div class="mb-6">
          <p class="text-sm mb-3 transition-colors duration-300"
             :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
            Try searching for what you need:
          </p>
          <div class="relative max-w-md mx-auto">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search movies, TV shows..."
              class="w-full px-4 py-3 pl-12 pr-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500/50"
              :class="themeStore.isDarkMode 
                ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500'"
              @keyup.enter="handleSearch"
            />
            <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                 :class="themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <button 
              @click="handleSearch"
              class="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-all duration-200"
            >
              Search
            </button>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <router-link 
            to="/"
            class="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            <span>Go Home</span>
          </router-link>

          <router-link 
            to="/movies"
            class="flex items-center space-x-2 px-6 py-3 backdrop-blur-sm border rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
            :class="themeStore.isDarkMode 
              ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' 
              : 'bg-white/60 border-gray-300/50 text-gray-900 hover:bg-white/80'"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span>Browse Movies</span>
          </router-link>

          <button 
            @click="goBack"
            class="flex items-center space-x-2 px-6 py-3 backdrop-blur-sm border rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
            :class="themeStore.isDarkMode 
              ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' 
              : 'bg-white/60 border-gray-300/50 text-gray-900 hover:bg-white/80'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            <span>Go Back</span>
          </button>
        </div>
      </div>

      <!-- Popular Categories -->
      <div class="backdrop-blur-xl border rounded-3xl p-6 shadow-2xl transition-all duration-300"
           :class="themeStore.isDarkMode 
             ? 'bg-white/5 border-white/10 shadow-black/20' 
             : 'bg-white/60 border-white/20 shadow-gray-900/10'">
        
        <h3 class="text-xl font-semibold mb-4 transition-colors duration-300"
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          Popular Categories
        </h3>
        
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <router-link 
            v-for="category in popularCategories"
            :key="category.name"
            :to="category.path"
            class="flex flex-col items-center p-3 rounded-xl backdrop-blur-sm border transition-all duration-200 hover:scale-105 group"
            :class="themeStore.isDarkMode 
              ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20' 
              : 'bg-white/40 border-gray-200/30 hover:bg-white/60 hover:border-gray-300/50'"
          >
            <div class="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">
              {{ category.emoji }}
            </div>
            <span class="text-sm font-medium transition-colors duration-300"
                  :class="themeStore.isDarkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'">
              {{ category.name }}
            </span>
          </router-link>
        </div>
      </div>

      <!-- Fun Message -->
      <div class="mt-8">
        <p class="text-sm transition-colors duration-300"
           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
          "In the movies, every story has an ending. This one just needs a new beginning." 🎬
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useMoviesStore } from '@/stores/movies'

const router = useRouter()
const themeStore = useThemeStore()
const moviesStore = useMoviesStore()

// Search functionality
const searchQuery = ref('')

// Load categories on mount
onMounted(async () => {
  if (moviesStore.categories.length === 0) {
    await moviesStore.fetchCategories()
  }
})

// Popular categories data from API
const popularCategories = computed(() => {
  const categoryEmojis = {
    'Action': '🎬',
    'Comedy': '😂', 
    'Drama': '🎭',
    'Sci-Fi': '🚀',
    'Horror': '👻',
    'Romance': '💕',
    'Thriller': '�',
    'Fantasy': '🧙‍♂️',
    'Adventure': '🗺️',
    'Animation': '🎨',
    'Crime': '�',
    'Documentary': '📽️'
  }
  
  return moviesStore.allCategories
    .slice(0, 8) // Show first 8 categories
    .map(category => ({
      name: category.name,
      emoji: categoryEmojis[category.name] || '🎥', // Default emoji
      path: `/movies?category=${category.name}`
    }))
})

// Methods
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/movies?search=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}

const goBack = () => {
  if (window.history.length > 1) {
    router.go(-1)
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
/* Custom animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes float-delayed {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

@keyframes glitch {
  0%, 90%, 100% {
    opacity: 0;
    transform: skew(0deg);
  }
  95% {
    opacity: 0.3;
    transform: skew(2deg);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 8s ease-in-out infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 3s ease-in-out infinite;
}

.animate-glitch {
  animation: glitch 8s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

/* Enhanced glass morphism */
.backdrop-blur-xl {
  backdrop-filter: blur(20px);
}

/* Enhanced focus states */
input:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* Smooth transitions for all interactive elements */
* {
  transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Enhanced button hover effects */
button:hover, a:hover {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* Mobile responsiveness */
@media (max-width: 640px) {
  .backdrop-blur-xl {
    backdrop-filter: blur(16px);
  }
  
  h1 {
    font-size: 4rem;
  }
}

/* Gradient text animation */
@keyframes gradient-x {
  0%, 100% {
    background-size: 200% 200%;
    background-position: left center;
  }
  50% {
    background-size: 200% 200%;
    background-position: right center;
  }
}

.bg-gradient-to-r {
  animation: gradient-x 3s ease infinite;
}
</style>
