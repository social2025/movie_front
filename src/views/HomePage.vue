<template>
  <div class="w-full min-h-screen px-6 py-8">
    <div class="max-w-8xl mx-auto">
      <!-- Hero Section -->
      <section class="text-center py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 sm:mb-6 transition-colors duration-300 leading-tight"
            :class="themeStore.isDarkMode 
              ? 'text-white bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent' 
              : 'text-gray-900 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 bg-clip-text text-transparent'">
          Welcome to MovieHub
        </h1>
        <p class="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto transition-colors duration-300 px-2"
           :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          Discover amazing movies, TV shows, and documentaries. Your ultimate entertainment destination.
        </p>
        <button 
          @click="handleStartExploring"
          class="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-full text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg touch-manipulation">
          Start Exploring
        </button>
      </section>

      <!-- Loading State -->
      <div v-if="moviesStore.isLoading" class="flex justify-center items-center py-16">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
        <span class="ml-4 text-lg" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          Loading movies...
        </span>
      </div>

      <!-- Error State -->
      <div v-else-if="moviesStore.error" class="text-center py-16">
        <div class="text-red-500 text-lg mb-4">
          Failed to load movies: {{ moviesStore.error }}
        </div>
        <button 
          @click="fetchMovies"
          class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors">
          Retry
        </button>
      </div>

      <!-- Latest Movies Section -->
      <section v-else-if="allMovies.length > 0" class="py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-4 sm:mb-6">
          <SectionHeader 
            title="Latest Movies"
            category="latest-movies"
            @show-all-click="handleShowAllClick" />
          
          <!-- Navigation Arrows (hidden on mobile) -->
          <div class="hidden sm:block">
            <NavigationArrows 
              :can-scroll-left="canScrollLeft.latestMovies"
              :can-scroll-right="canScrollRight.latestMovies"
              @scroll-left="() => scrollLeft('latestMovies')"
              @scroll-right="() => scrollRight('latestMovies')" />
          </div>
        </div>
        
        <!-- Horizontal Scrolling Container -->
        <div class="relative">
          <div 
            ref="latestMoviesContainer"
            class="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            @scroll="() => updateScrollState('latestMovies')"
            style="scrollbar-width: none; -ms-overflow-style: none;">
            <div 
              v-for="movie in latestMovies" 
              :key="`latest-${movie.id}`"
              class="flex-none">
              <!-- Mobile Card for small screens -->
              <div class="block sm:hidden">
                <MovieCardMobile 
                  :movie="movie"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
              <!-- Regular Card for larger screens -->
              <div class="hidden sm:block">
                <MovieCard 
                  :movie="movie"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
            </div>
          </div>
          
          <!-- Gradient Overlays for scroll indication -->
          <div 
            v-if="canScrollLeft.latestMovies"
            class="absolute left-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-transparent' 
              : 'bg-gradient-to-r from-gray-50 to-transparent'">
          </div>
          <div 
            v-if="canScrollRight.latestMovies"
            class="absolute right-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-l from-gray-900 to-transparent' 
              : 'bg-gradient-to-l from-gray-50 to-transparent'">
          </div>
        </div>
      </section>

      <!-- TV Shows Section -->
      <section v-if="tvShows.length > 0" class="py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-4 sm:mb-6">
          <SectionHeader 
            title="TV Shows"
            category="tv-shows"
            @show-all-click="handleShowAllClick" />
          
          <!-- Navigation Arrows (hidden on mobile) -->
          <div class="hidden sm:block">
            <NavigationArrows 
              :can-scroll-left="canScrollLeft.tvShows"
              :can-scroll-right="canScrollRight.tvShows"
              @scroll-left="() => scrollLeft('tvShows')"
              @scroll-right="() => scrollRight('tvShows')" />
          </div>
        </div>
        
        <!-- Horizontal Scrolling Container -->
        <div class="relative">
          <div 
            ref="tvShowsContainer"
            class="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            @scroll="() => updateScrollState('tvShows')"
            style="scrollbar-width: none; -ms-overflow-style: none;">
            <div 
              v-for="show in tvShows" 
              :key="`tv-${show.id}`"
              class="flex-none">
              <!-- Mobile Card for small screens -->
              <div class="block sm:hidden">
                <MovieCardMobile 
                  :movie="show"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
              <!-- Regular Card for larger screens -->
              <div class="hidden sm:block">
                <MovieCard 
                  :movie="show"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
            </div>
          </div>
          
          <!-- Gradient Overlays -->
          <div 
            v-if="canScrollLeft.tvShows"
            class="absolute left-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-transparent' 
              : 'bg-gradient-to-r from-gray-50 to-transparent'">
          </div>
          <div 
            v-if="canScrollRight.tvShows"
            class="absolute right-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-l from-gray-900 to-transparent' 
              : 'bg-gradient-to-l from-gray-50 to-transparent'">
          </div>
        </div>
      </section>

      <!-- Drama Section -->
      <section v-if="dramaShows.length > 0" class="py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-4 sm:mb-6">
          <SectionHeader 
            title="Drama"
            category="drama"
            @show-all-click="handleShowAllClick" />
          
          <!-- Navigation Arrows (hidden on mobile) -->
          <div class="hidden sm:block">
            <NavigationArrows 
              :can-scroll-left="canScrollLeft.drama"
              :can-scroll-right="canScrollRight.drama"
              @scroll-left="() => scrollLeft('drama')"
              @scroll-right="() => scrollRight('drama')" />
          </div>
        </div>
        
        <!-- Horizontal Scrolling Container -->
        <div class="relative">
          <div 
            ref="dramaContainer"
            class="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            @scroll="() => updateScrollState('drama')"
            style="scrollbar-width: none; -ms-overflow-style: none;">
            <div 
              v-for="drama in dramaShows" 
              :key="`drama-${drama.id}`"
              class="flex-none">
              <!-- Mobile Card for small screens -->
              <div class="block sm:hidden">
                <MovieCardMobile 
                  :movie="drama"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
              <!-- Regular Card for larger screens -->
              <div class="hidden sm:block">
                <MovieCard 
                  :movie="drama"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
            </div>
          </div>
          
          <!-- Gradient Overlays -->
          <div 
            v-if="canScrollLeft.drama"
            class="absolute left-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-transparent' 
              : 'bg-gradient-to-r from-gray-50 to-transparent'">
          </div>
          <div 
            v-if="canScrollRight.drama"
            class="absolute right-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-l from-gray-900 to-transparent' 
              : 'bg-gradient-to-l from-gray-50 to-transparent'">
          </div>
        </div>
      </section>

      <!-- Action Movies Section -->
      <section v-if="actionMovies.length > 0" class="py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-4 sm:mb-6">
          <SectionHeader 
            title="Action Movies"
            category="action"
            @show-all-click="handleShowAllClick" />
          
          <!-- Navigation Arrows (hidden on mobile) -->
          <div class="hidden sm:block">
            <NavigationArrows 
              :can-scroll-left="canScrollLeft.action"
              :can-scroll-right="canScrollRight.action"
              @scroll-left="() => scrollLeft('action')"
              @scroll-right="() => scrollRight('action')" />
          </div>
        </div>
        
        <!-- Horizontal Scrolling Container -->
        <div class="relative">
          <div 
            ref="actionContainer"
            class="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            @scroll="() => updateScrollState('action')"
            style="scrollbar-width: none; -ms-overflow-style: none;">
            <div 
              v-for="movie in actionMovies" 
              :key="`action-${movie.id}`"
              class="flex-none">
              <!-- Mobile Card for small screens -->
              <div class="block sm:hidden">
                <MovieCardMobile 
                  :movie="movie"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
              <!-- Regular Card for larger screens -->
              <div class="hidden sm:block">
                <MovieCard 
                  :movie="movie"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
            </div>
          </div>
          
          <!-- Gradient Overlays -->
          <div 
            v-if="canScrollLeft.action"
            class="absolute left-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-transparent' 
              : 'bg-gradient-to-r from-gray-50 to-transparent'">
          </div>
          <div 
            v-if="canScrollRight.action"
            class="absolute right-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-l from-gray-900 to-transparent' 
              : 'bg-gradient-to-l from-gray-50 to-transparent'">
          </div>
        </div>
      </section>

      <!-- Hollywood Movies Section -->
      <section v-if="hollywoodMovies.length > 0" class="py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-4 sm:mb-6">
          <SectionHeader 
            title="Hollywood Movies"
            category="hollywood"
            @show-all-click="handleShowAllClick" />
          
          <!-- Navigation Arrows (hidden on mobile) -->
          <div class="hidden sm:block">
            <NavigationArrows 
              :can-scroll-left="canScrollLeft.hollywood"
              :can-scroll-right="canScrollRight.hollywood"
              @scroll-left="() => scrollLeft('hollywood')"
              @scroll-right="() => scrollRight('hollywood')" />
          </div>
        </div>
        
        <!-- Horizontal Scrolling Container -->
        <div class="relative">
          <div 
            ref="hollywoodContainer"
            class="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            @scroll="() => updateScrollState('hollywood')"
            style="scrollbar-width: none; -ms-overflow-style: none;">
            <div 
              v-for="movie in hollywoodMovies" 
              :key="`hollywood-${movie.id}`"
              class="flex-none">
              <!-- Mobile Card for small screens -->
              <div class="block sm:hidden">
                <MovieCardMobile 
                  :movie="movie"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
              <!-- Regular Card for larger screens -->
              <div class="hidden sm:block">
                <MovieCard 
                  :movie="movie"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
            </div>
          </div>
          
          <!-- Gradient Overlays -->
          <div 
            v-if="canScrollLeft.hollywood"
            class="absolute left-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-transparent' 
              : 'bg-gradient-to-r from-gray-50 to-transparent'">
          </div>
          <div 
            v-if="canScrollRight.hollywood"
            class="absolute right-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-l from-gray-900 to-transparent' 
              : 'bg-gradient-to-l from-gray-50 to-transparent'">
          </div>
        </div>
      </section>

      <!-- Anime Section -->
      <section v-if="animeContent.length > 0" class="py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8">
        <div class="flex items-center justify-between mb-4 sm:mb-6">
          <SectionHeader 
            title="Anime"
            category="anime"
            @show-all-click="handleShowAllClick" />
          
          <!-- Navigation Arrows (hidden on mobile) -->
          <div class="hidden sm:block">
            <NavigationArrows 
              :can-scroll-left="canScrollLeft.anime"
              :can-scroll-right="canScrollRight.anime"
              @scroll-left="() => scrollLeft('anime')"
              @scroll-right="() => scrollRight('anime')" />
          </div>
        </div>
        
        <!-- Horizontal Scrolling Container -->
        <div class="relative">
          <div 
            ref="animeContainer"
            class="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            @scroll="() => updateScrollState('anime')"
            style="scrollbar-width: none; -ms-overflow-style: none;">
            <div 
              v-for="anime in animeContent" 
              :key="`anime-${anime.id}`"
              class="flex-none">
              <!-- Mobile Card for small screens -->
              <div class="block sm:hidden">
                <MovieCardMobile 
                  :movie="anime"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
              <!-- Regular Card for larger screens -->
              <div class="hidden sm:block">
                <MovieCard 
                  :movie="anime"
                  @play="handlePlayMovie"
                  @show-details="handleShowDetails"
                  @favorite-toggled="handleFavoriteToggled"
                  @watchlist-toggled="handleWatchlistToggled"
                />
              </div>
            </div>
          </div>
          
          <!-- Gradient Overlays -->
          <div 
            v-if="canScrollLeft.anime"
            class="absolute left-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-transparent' 
              : 'bg-gradient-to-r from-gray-50 to-transparent'">
          </div>
          <div 
            v-if="canScrollRight.anime"
            class="absolute right-0 top-0 bottom-4 w-4 sm:w-6 md:w-8 pointer-events-none z-10"
            :class="themeStore.isDarkMode 
              ? 'bg-gradient-to-l from-gray-900 to-transparent' 
              : 'bg-gradient-to-l from-gray-50 to-transparent'">
          </div>
        </div>
      </section>

      <!-- Empty State -->
      <div v-else class="text-center py-16">
        <div class="text-gray-500 text-lg mb-4">
          No movies available
        </div>
        <button 
          @click="fetchMovies"
          class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors">
          Load Movies
        </button>
      </div>
    </div>
  </div>
  
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useMoviesStore } from '@/stores/movies'
import MovieCard from '@/components/MovieCard.vue'
import MovieCardMobile from '@/components/MovieCardMobile.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import NavigationArrows from '@/components/NavigationArrows.vue'

const router = useRouter()
const themeStore = useThemeStore()
const moviesStore = useMoviesStore()

// Computed property to get all movies from API
const allMovies = computed(() => moviesStore.allMovies)

// Computed properties for different content sections
const latestMovies = computed(() => {
  // Get latest movies from API endpoint (properly ordered)
  return moviesStore.latestMovies(20)
})

const tvShows = computed(() => {
  // Get latest TV shows from API endpoint
  return moviesStore.latestTVShowsData(20)
})

const dramaShows = computed(() => {
  // Get latest drama from API endpoint
  return moviesStore.latestDramaData(20)
})

const actionMovies = computed(() => {
  // Get latest action from API endpoint
  return moviesStore.latestActionData(20)
})

const hollywoodMovies = computed(() => {
  // Get latest Hollywood from API endpoint
  return moviesStore.latestHollywoodData(20)
})

const animeContent = computed(() => {
  // Get latest anime from API endpoint
  return moviesStore.latestAnimeData(20)
})

// Refs for multiple scroll containers
const latestMoviesContainer = ref(null)
const tvShowsContainer = ref(null)
const dramaContainer = ref(null)
const actionContainer = ref(null)
const hollywoodContainer = ref(null)
const animeContainer = ref(null)

// Scroll state for multiple sections
const canScrollLeft = ref({
  latestMovies: false,
  tvShows: false,
  drama: false,
  action: false,
  hollywood: false,
  anime: false
})

const canScrollRight = ref({
  latestMovies: true,
  tvShows: true,
  drama: true,
  action: true,
  hollywood: true,
  anime: true
})

// Scroll functions
const scrollLeft = (section) => {
  const containerMap = {
    latestMovies: latestMoviesContainer.value,
    tvShows: tvShowsContainer.value,
    drama: dramaContainer.value,
    action: actionContainer.value,
    hollywood: hollywoodContainer.value,
    anime: animeContainer.value
  }
  
  const container = containerMap[section]
  if (container) {
    const scrollAmount = 300
    container.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    })
  }
}

const scrollRight = (section) => {
  const containerMap = {
    latestMovies: latestMoviesContainer.value,
    tvShows: tvShowsContainer.value,
    drama: dramaContainer.value,
    action: actionContainer.value,
    hollywood: hollywoodContainer.value,
    anime: animeContainer.value
  }
  
  const container = containerMap[section]
  if (container) {
    const scrollAmount = 300
    container.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    })
  }
}

const updateScrollState = (section) => {
  const containerMap = {
    latestMovies: latestMoviesContainer.value,
    tvShows: tvShowsContainer.value,
    drama: dramaContainer.value,
    action: actionContainer.value,
    hollywood: hollywoodContainer.value,
    anime: animeContainer.value
  }
  
  const container = containerMap[section]
  if (container) {
    const { scrollLeft: currentScroll, scrollWidth, clientWidth } = container
    canScrollLeft.value[section] = currentScroll > 0
    canScrollRight.value[section] = currentScroll < scrollWidth - clientWidth - 1
  }
}

// Update all scroll states
const updateAllScrollStates = () => {
  const sections = ['latestMovies', 'tvShows', 'drama', 'action', 'hollywood', 'anime']
  sections.forEach(section => updateScrollState(section))
}

// Keyboard navigation (for latest movies section)
const handleKeydown = (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    
    if (event.key === 'ArrowLeft') {
      scrollLeft('latestMovies')
    } else {
      scrollRight('latestMovies')
    }
  }
}

// Touch/swipe support for mobile
let startX = 0
let startY = 0

const handleTouchStart = (event) => {
  startX = event.touches[0].clientX
  startY = event.touches[0].clientY
}

const handleTouchMove = (event) => {
  if (!startX || !startY) return

  const currentX = event.touches[0].clientX
  const currentY = event.touches[0].clientY
  
  const diffX = startX - currentX
  const diffY = startY - currentY

  if (Math.abs(diffX) > Math.abs(diffY)) {
    event.preventDefault()
    
    if (diffX > 50) {
      // Swipe left - scroll right
      scrollRight('latestMovies')
    } else if (diffX < -50) {
      // Swipe right - scroll left
      scrollLeft('latestMovies')
    }
  }

  startX = 0
  startY = 0
}

// Fetch movies from API
const fetchMovies = async () => {
  await moviesStore.fetchMovies()
  // After fetching, update scroll state for all sections
  await nextTick()
  updateAllScrollStates()
}

onMounted(async () => {
  // Add global event listeners
  document.addEventListener('keydown', handleKeydown)
  
  // Fetch movies if not already loaded
  if (moviesStore.movies.length === 0) {
    await fetchMovies()
  }
  
  // Fetch latest movies
  if (moviesStore.latestMoviesData.length === 0) {
    await moviesStore.fetchLatestMovies()
  }
  
  // Fetch latest categories
  if (moviesStore.latestCategoriesLastFetched === null) {
    await moviesStore.fetchLatestCategories()
  }
  
  await nextTick()
  
  // Set up touch events for the main scroll container (latest movies)
  if (latestMoviesContainer.value) {
    latestMoviesContainer.value.addEventListener('touchstart', handleTouchStart, { passive: true })
    latestMoviesContainer.value.addEventListener('touchmove', handleTouchMove, { passive: false })
  }
  
  // Initial scroll state for all sections
  updateAllScrollStates()
})

onUnmounted(() => {
  // Remove global event listeners
  document.removeEventListener('keydown', handleKeydown)
  
  if (latestMoviesContainer.value) {
    latestMoviesContainer.value.removeEventListener('touchstart', handleTouchStart)
    latestMoviesContainer.value.removeEventListener('touchmove', handleTouchMove)
  }
})

// Event handlers for MovieCard interactions
const handlePlayMovie = (movie) => {
  console.log('Playing movie:', movie.title)
  // Navigate to watch page to play the movie/show with page reload
  const watchUrl = `/watch/${movie.id}`
  window.location.href = watchUrl
}

const handleShowDetails = (movie) => {
  console.log('Showing details for:', movie.title)
  // Here you would implement showing movie details
}

const handleFavoriteToggled = async ({ movie, isFavorite }) => {
  console.log(`${movie.title} ${isFavorite ? 'added to' : 'removed from'} favorites`)
  // Use API if available, otherwise local toggle
  if (moviesStore.toggleFavoriteAPI) {
    await moviesStore.toggleFavoriteAPI(movie.id)
  } else {
    moviesStore.toggleFavorite(movie.id)
  }
}

const handleWatchlistToggled = async ({ movie, isInWatchlist }) => {
  console.log(`${movie.title} ${isInWatchlist ? 'added to' : 'removed from'} watchlist`)
  // Use API if available, otherwise local toggle
  if (moviesStore.toggleWatchlistAPI) {
    await moviesStore.toggleWatchlistAPI(movie.id)
  } else {
    moviesStore.toggleWatchlist(movie.id)
  }
}

// Handle Show All button clicks
const handleShowAllClick = (category) => {
  console.log(`Show All clicked for category: ${category}`)
  // Here you would implement navigation to the category page
  // For example, using Vue Router:
  // router.push(`/category/${category}`)
}

// Handle Start Exploring button
const handleStartExploring = () => {
  if (latestMoviesContainer.value) {
    latestMoviesContainer.value.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>