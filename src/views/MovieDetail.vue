<template>
  <div class="min-h-screen transition-colors duration-300"
       :class="themeStore.isDarkMode ? 'bg-gray-900' : 'bg-gray-50'">
    
    <!-- Loading State -->
    <div v-if="isLoading" class="flex justify-center items-center min-h-screen">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-8 shadow-lg">
        <div class="flex items-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
          <span class="ml-4 text-lg" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
            Loading movie details...
          </span>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex justify-center items-center min-h-screen">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-8 shadow-lg">
        <div class="text-center">
          <div class="text-red-400 text-lg mb-4">{{ error }}</div>
          <button 
            @click="loadMovieDetails"
            class="bg-red-500/30 backdrop-blur-md border border-red-400/30 hover:bg-red-500/50 text-white px-6 py-2 rounded-lg transition-all duration-300 shadow-lg">
            Retry
          </button>
        </div>
      </div>
    </div>

    <!-- Movie Detail Content -->
    <div v-else-if="movie" class="pb-8">
      <!-- Banner Image -->
     
      <!-- Hero Section with Background -->
      <MovieHero
        :movie="movie"
        :latest-episode="latestEpisode"
        :watch-button-loading="watchButtonLoading"
        @go-back="goBack"
        @play-movie="playMovie"
        @play-episode="playEpisode"
      />

      <!-- Content Sections -->
      <div class="max-w-6xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8">
        <!-- Episodes Section (for TV Shows) -->
        <EpisodesSection
          v-if="movie.type === 'tv'"
          :loading-episodes="loadingEpisodes"
          :episodes-error="episodesError"
          :available-seasons="availableSeasons"
          v-model:selected-season="selectedSeason"
          :current-season-episodes="currentSeasonEpisodes"
          :fallback-image="movie.thumbnailUrl || movie.poster || '/moviehub.png'"
          @retry="loadEpisodes(movie.id)"
          @play-episode="playEpisode"
        />

        <!-- Movie Details Section -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <!-- Main Details -->
          <div class="lg:col-span-2">
            <MovieDetails
              :movie="movie"
              :total-episodes="calculateTotalEpisodes()"
            />
          </div>

          <!-- Sidebar -->
          <div>
            <RelatedContent
              :related-content="relatedContent"
              @navigate="navigateToMovie"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Video Player Modal -->
    <div v-if="showVideoPlayer" 
         ref="videoPlayerModal"
         class="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center"
         :class="[
           isFullscreen ? 'fullscreen-container css-fullscreen' : '',
           'transition-all duration-300'
         ]"
         @click="closeVideoPlayer">
      <div class="relative w-full h-full flex items-center justify-center"
           :class="isFullscreen ? 'max-w-none mx-0' : 'max-w-6xl mx-4'">
        
        <!-- Controls Bar -->
        <div class="absolute top-4 right-4 flex gap-2 z-10">
          <!-- Current Episode Info (only for TV shows) -->
          <div v-if="movie.type === 'tv' && currentEpisode" class="hidden md:flex items-center bg-black/30 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 text-white text-xs opacity-75">
            <span>S{{ currentEpisode.season }}E{{ currentEpisode.number }}</span>
            <span v-if="nextEpisode" class="ml-2 text-gray-400">• Next: S{{ nextEpisode.season }}E{{ nextEpisode.number }}</span>
          </div>
          
          <!-- Keyboard Shortcut Hint -->
          <div class="hidden lg:flex items-center bg-black/30 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 text-white text-xs opacity-75">
            <span>Press F for fullscreen • ESC to {{ isFullscreen ? 'exit fullscreen' : 'close' }}</span>
          </div>
          
          <!-- Auto-play Next Toggle (only for TV shows) -->
          <button 
            v-if="movie.type === 'tv' && nextEpisode"
            @click.stop="autoPlayNext = !autoPlayNext"
            class="backdrop-blur-md border border-white/20 text-white transition-all duration-300 p-2 rounded-full shadow-lg text-xs px-3"
            :class="autoPlayNext 
              ? 'bg-green-500/30 hover:bg-green-500/50 border-green-400/30' 
              : 'bg-white/10 hover:bg-white/20'"
            :title="autoPlayNext ? 'Disable Auto-play Next' : 'Enable Auto-play Next'">
            <div class="flex items-center gap-1">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798l-5.445-3.63z" />
              </svg>
              <span>Auto</span>
            </div>
          </button>
          
          <!-- Next Episode Button (only for TV shows) -->
          <button 
            v-if="movie.type === 'tv' && nextEpisode"
            @click.stop="playNextEpisode"
            class="bg-blue-500/30 backdrop-blur-md border border-blue-400/30 hover:bg-blue-500/50 text-white transition-all duration-300 p-2 rounded-full shadow-lg flex items-center gap-2 px-3"
            :title="`Next: S${nextEpisode.season}E${nextEpisode.number}`">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798l-5.445-3.63z" />
            </svg>
            <span class="text-xs">Next</span>
          </button>
          
          <!-- Fullscreen Toggle Button -->
          <button 
            @click.stop="toggleFullscreen"
            class="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white hover:text-gray-300 transition-all duration-300 p-2 rounded-full shadow-lg"
            :title="isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'">
            <svg v-if="!isFullscreen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9V4.5M9 9H4.5M9 9L3.5 3.5M15 9V4.5M15 9h4.5M15 9l5.5-5.5M9 15v4.5M9 15H4.5M9 15l-5.5 5.5M15 15v4.5m0 0h4.5m-4.5 0l5.5 5.5" />
            </svg>
          </button>
          
          <!-- Close Button -->
          <button 
            @click.stop="closeVideoPlayer"
            class="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white hover:text-gray-300 transition-all duration-300 p-2 rounded-full shadow-lg">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Video Player Container -->
        <div class="w-full bg-black/50 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden shadow-2xl"
             :class="isFullscreen ? 'h-full rounded-none border-0' : 'aspect-video'"
             @click.stop>
          
          <!-- Debug Information (only when no video URL) -->
          <div v-if="!currentVideoUrl" class="absolute top-4 left-4 bg-black/50 text-white p-2 rounded text-xs z-10 max-w-xs">
            <div>Original URL: {{ movie?.videoUrl || 'No URL' }}</div>
            <div>Converted URL: {{ currentVideoUrl || 'No converted URL' }}</div>
            <div>Movie ID: {{ movie?.id || 'No ID' }}</div>
            <div>Movie loaded from: {{ movie ? 'Success' : 'Failed' }}</div>
          </div>
          
          <!-- Responsive Video Container -->
          <div v-if="currentVideoUrl" class="relative w-full h-full" 
               :style="isFullscreen ? 'height: 100vh;' : 'padding-bottom: 56.25%; height: 0; overflow: hidden;'">
            <!-- Actual Video Player -->
            <iframe 
              ref="videoIframe"
              :src="currentVideoUrl"
              :class="isFullscreen ? 'w-full h-full' : 'w-full h-full absolute top-0 left-0'"
              :style="isFullscreen ? '' : 'position: absolute; left: 0px; top: 0px; overflow: hidden; border: none;'"
              frameborder="0"
              allowfullscreen
              webkitallowfullscreen
              mozallowfullscreen
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write; web-share"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox allow-fullscreen"
              :title="getVideoPlayerTitle()"
              loading="lazy"
              @load="onVideoLoad"
              @error="handleVideoError">
            </iframe>
          </div>
          
          <!-- Loading State -->
          <div v-if="videoLoading && currentVideoUrl" class="absolute inset-0 flex items-center justify-center text-white bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm">
            <div class="text-center">
              <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p class="text-lg font-semibold">Loading video...</p>
              <p class="text-sm text-gray-400 mt-2">{{ currentPlayingTitle }}</p>
            </div>
          </div>
          
          <!-- Next Episode Countdown Overlay -->
          <div v-if="nextEpisodeCountdown > 0" class="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-30">
            <div class="text-center text-white max-w-md mx-auto p-6">
              <div class="mb-6">
                <div class="text-6xl font-bold mb-2">{{ nextEpisodeCountdown }}</div>
                <p class="text-lg mb-4">Next episode starting in...</p>
              </div>
              
              <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4 mb-6">
                <h3 class="text-xl font-semibold mb-2">Up Next</h3>
                <p class="text-sm text-gray-300">
                  Season {{ nextEpisode?.season }}, Episode {{ nextEpisode?.number }}
                </p>
                <p class="font-medium">{{ nextEpisode?.title }}</p>
              </div>
              
              <div class="flex gap-3 justify-center">
                <button 
                  @click="cancelCountdown"
                  class="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300">
                  Cancel
                </button>
                <button 
                  @click="playNextEpisode"
                  class="bg-blue-500/30 backdrop-blur-md border border-blue-400/30 hover:bg-blue-500/50 text-white px-4 py-2 rounded-lg transition-all duration-300">
                  Play Now
                </button>
              </div>
            </div>
          </div>
          
          <!-- Error State -->
          <div v-if="videoError" class="absolute inset-0 flex items-center justify-center text-white bg-gradient-to-br from-red-900/50 to-black/50 backdrop-blur-sm">
            <div class="text-center max-w-md mx-auto p-6">
              <div class="bg-red-500/30 backdrop-blur-md border border-red-400/30 rounded-full p-6 mb-6 mx-auto w-fit shadow-lg">
                <svg class="w-12 h-12 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
              </div>
              <h3 class="text-xl font-semibold mb-3">Video Loading Error</h3>
              <p class="text-gray-300 mb-4 text-sm leading-relaxed">{{ videoError }}</p>
              <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3 mb-4 text-xs text-left">
                <p class="font-semibold mb-1">Troubleshooting:</p>
                <ul class="text-gray-400 space-y-1">
                  <li v-for="tip in videoTroubleshootingTips" :key="tip">• {{ tip }}</li>
                </ul>
              </div>
              <button 
                @click="videoError = null; videoLoading = true" 
                class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                Try Again
              </button>
            </div>
          </div>
          
          <!-- Fallback for invalid URLs -->
          <div v-else class="w-full h-full flex items-center justify-center text-white bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm">
            <div class="text-center">
              <div class="bg-red-500/30 backdrop-blur-md border border-red-400/30 rounded-full p-6 mb-6 mx-auto w-fit shadow-lg">
                <svg class="w-24 h-24 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2A1 1 0 0010 6v2.798l-5.445-3.63z" clip-rule="evenodd" />
                </svg>
              </div>
              <h3 class="text-2xl font-semibold mb-2">{{ currentPlayingTitle }}</h3>
              <p class="text-gray-300 mb-4">Unable to load video</p>
              <p class="text-sm text-gray-400 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 inline-block mb-4">
                Original URL: {{ movie?.videoUrl || 'No URL available' }}
              </p>
              <p class="text-sm text-gray-400 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 inline-block mb-4">
                Converted URL: {{ currentVideoUrl || 'Failed to convert' }}
              </p>
              <p class="text-sm text-gray-400 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 inline-block">
                Video URL may be invalid or unsupported
              </p>
            </div>
          </div>
        </div>
        
        <!-- Episodes List (only for TV shows and when not in fullscreen) -->
        <div v-if="movie.type === 'tv' && availableSeasons.length > 0 && !isFullscreen" 
             class="mt-6 max-w-6xl mx-auto px-4">
          <div class="backdrop-blur-md rounded-xl p-4 sm:p-6 shadow-lg border"
               :class="themeStore.isDarkMode 
                 ? 'bg-gray-800/30 border-gray-700/50' 
                 : 'bg-white/30 border-gray-200/50'">
            
            <!-- Episodes Header -->
            <div class="flex items-center justify-between mb-4 sm:mb-6">
              <h3 class="text-xl sm:text-2xl font-bold"
                  :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                Episodes
              </h3>
              
              <!-- Season Selector -->
              <select 
                v-model="selectedSeason"
                class="w-full sm:w-auto px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 backdrop-blur-md shadow-lg text-sm sm:text-base"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-800/50 border-gray-600/50 text-white' 
                  : 'bg-white/50 border-gray-300/50 text-gray-900'">
                <option v-for="season in availableSeasons" :key="season" :value="season">
                  Season {{ season }}
                </option>
              </select>
            </div>

            <!-- Episodes Grid (matching main page style) -->
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 max-h-96 overflow-y-auto">
              <EpisodeCard
                v-for="episode in currentSeasonEpisodes" 
                :key="episode.id"
                :episode="episode"
                :is-current-episode="currentEpisode?.id === episode.id"
                :fallback-image="movie.thumbnailUrl || movie.poster || '/moviehub.png'"
                @play="playEpisode"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useMoviesStore } from '@/stores/movies'
import { useAuthStore } from '@/stores/auth'
import { moviesAPI, convertToEmbeddableUrl } from '@/utils/api'
import EpisodeCard from '@/components/EpisodeCard.vue'
import MovieHero from '@/components/MovieHero.vue'
import EpisodesSection from '@/components/EpisodesSection.vue'
import MovieDetails from '@/components/MovieDetails.vue'
import RelatedContent from '@/components/RelatedContent.vue'

const route = useRoute()
const router = useRouter()
const themeStore = useThemeStore()
const moviesStore = useMoviesStore()
const authStore = useAuthStore()

// Reactive data
const movie = ref(null)
const isLoading = ref(true)
const error = ref(null)
const selectedSeason = ref(1)
const episodesData = ref({})
const loadingEpisodes = ref(false)
const episodesError = ref(null)
const showVideoPlayer = ref(false)
const currentPlayingTitle = ref('')
const currentVideoUrl = ref('')
const isFullscreen = ref(false)
const videoPlayerModal = ref(null)
const videoIframe = ref(null)
const videoError = ref(null)
const videoLoading = ref(false)
const currentEpisode = ref(null)
const autoPlayNext = ref(true)
const watchButtonLoading = ref(false)
const nextEpisodeCountdown = ref(0)
const countdownTimer = ref(null)

// Environment variables
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

// Computed properties
const availableSeasons = computed(() => {
  return Object.keys(episodesData.value).map(Number).sort()
})

const currentSeasonEpisodes = computed(() => {
  return episodesData.value[selectedSeason.value] || []
})

const videoTroubleshootingTips = computed(() => {
  const domain = currentVideoUrl.value ? new URL(currentVideoUrl.value).hostname : ''
  const tips = [
    'Try disabling ad blockers temporarily',
    'Check browser security and tracking protection settings',
    'Clear browser cache and cookies',
    'Try a different browser (Chrome, Firefox, Safari)',
  ]
  
  if (domain.includes('dailymotion')) {
    tips.push('Dailymotion videos may be geo-restricted in some regions')
  } else if (domain.includes('youtube')) {
    tips.push('YouTube embedding may be restricted by the uploader')
  } else if (domain.includes('ok.ru')) {
    tips.push('OK.ru videos may be geo-restricted in some regions')
    tips.push('Ensure third-party cookies are enabled for OK.ru')
  }
  
  return tips
})

const relatedContent = computed(() => {
  if (!movie.value) return []
  
  // Get movies/shows from the same category
  return moviesStore.allMovies
    .filter(item => 
      item.id !== movie.value.id && 
      (item.categoryName === movie.value.categoryName || item.genre === movie.value.genre)
    )
    .slice(0, 5)
})

const latestEpisode = computed(() => {
  if (!movie.value || movie.value.type !== 'tv' || !episodesData.value) {
    return null
  }
  
  // Find the highest season number
  const seasonNumbers = Object.keys(episodesData.value).map(Number).sort((a, b) => b - a)
  if (seasonNumbers.length === 0) return null
  
  const latestSeason = seasonNumbers[0]
  const latestSeasonEpisodes = episodesData.value[latestSeason] || []
  
  // Find the highest episode number in the latest season
  const sortedEpisodes = [...latestSeasonEpisodes].sort((a, b) => b.number - a.number)
  return sortedEpisodes.length > 0 ? sortedEpisodes[0] : null
})

const nextEpisode = computed(() => {
  if (!currentEpisode.value || !movie.value || movie.value.type !== 'tv') {
    return null
  }
  
  const currentSeasonNum = currentEpisode.value.season
  const currentEpisodeNum = currentEpisode.value.number
  
  // Try to find next episode in current season
  const currentSeasonEps = episodesData.value[currentSeasonNum] || []
  const nextInSeason = currentSeasonEps.find(ep => ep.number === currentEpisodeNum + 1)
  
  if (nextInSeason) {
    return nextInSeason
  }
  
  // If no next episode in current season, try first episode of next season
  const nextSeasonNum = currentSeasonNum + 1
  const nextSeason = episodesData.value[nextSeasonNum]
  
  if (nextSeason && nextSeason.length > 0) {
    return nextSeason[0]
  }
  
  return null
})

// Helper function to get video player title based on platform
const getVideoPlayerTitle = () => {
  if (!currentVideoUrl.value) return 'Video Player'
  
  if (currentVideoUrl.value.includes('dailymotion')) {
    return 'Dailymotion Video Player'
  } else if (currentVideoUrl.value.includes('youtube')) {
    return 'YouTube Video Player'
  } else if (currentVideoUrl.value.includes('vimeo')) {
    return 'Vimeo Video Player'
  } else if (currentVideoUrl.value.includes('ok.ru')) {
    return 'OK.ru Video Player'
  } else {
    return 'Video Player'
  }
}

// Helper function to calculate total episodes across all seasons
const calculateTotalEpisodes = () => {
  if (!episodesData.value || Object.keys(episodesData.value).length === 0) {
    return 'Unknown'
  }
  
  let total = 0
  for (const season in episodesData.value) {
    total += episodesData.value[season].length
  }
  
  return total
}

// Methods
const loadMovieDetails = async () => {
  isLoading.value = true
  error.value = null
  
  try {
    const movieId = route.params.id
    // Try to get movie from API first
    try {
      const apiResponse = await moviesAPI.getMovieById(movieId)
      if (apiResponse.data) {
        movie.value = {
          ...apiResponse.data,
          poster: apiResponse.data.thumbnailUrl || apiResponse.data.poster || '/moviehub.png',
          genre: apiResponse.data.categoryName || apiResponse.data.genre || 'Unknown',
          type: (
            apiResponse.data.categoryName === 'TV Show' || 
            apiResponse.data.categoryName === 'TVshow' || 
            apiResponse.data.categoryName === 'tv' ||
            apiResponse.data.type === 'tv' ||
            (apiResponse.data.categoryName && apiResponse.data.categoryName.toLowerCase().includes('tv'))
          ) ? 'tv' : 'movie',
          year: apiResponse.data.releaseYear || apiResponse.data.year
        }
        
        // Always try to load episodes for TV shows
        await loadEpisodes(movieId)
        return
      }
    } catch (apiError) {
      console.warn('Failed to load movie from API, trying local store:', apiError)
    }
    
    // Fallback to local store
    // Ensure movies are loaded
    if (moviesStore.movies.length === 0) {
      await moviesStore.fetchMovies()
    }
    
    // Find the movie in local store
    const foundMovie = moviesStore.findMovieById(parseInt(movieId))
    
    if (foundMovie) {
      movie.value = foundMovie
      
      // Load episodes if it's a TV show
      if (foundMovie.type === 'tv') {
        await loadEpisodes(movieId)
      }
    } else {
      error.value = 'Movie not found'
    }
  } catch (err) {
    error.value = 'Failed to load movie details'
    console.error('Error loading movie details:', err)
  } finally {
    isLoading.value = false
  }
}

const loadEpisodes = async (movieId) => {
  loadingEpisodes.value = true
  episodesError.value = null
  
  try {
    console.log('Loading episodes for movieId:', movieId)
    const response = await moviesAPI.getEpisodes(movieId)
    console.log('Episodes API response:', response)
    
    // Check if response has data property (based on your API structure)
    const allEpisodes = response.data || response
    
    if (!allEpisodes || !Array.isArray(allEpisodes)) {
      console.warn('Episodes data is not an array:', allEpisodes)
      episodesData.value = {}
      return
    }
    
    console.log('All episodes:', allEpisodes)
    
    // Filter episodes for the current movie
    const movieEpisodes = allEpisodes.filter(episode => episode.movieId === parseInt(movieId))
    console.log('Filtered episodes for movie:', movieEpisodes)
    
    if (movieEpisodes.length === 0) {
      console.log('No episodes found for movie ID:', movieId)
      episodesData.value = {}
      return
    }
    
    // Group episodes by season, mapping API response to expected format
    const episodesBySeason = movieEpisodes.reduce((acc, episode) => {
      const season = episode.seasonNumber || 1
      if (!acc[season]) {
        acc[season] = []
      }
      
      // Map API response fields to expected format
      const mappedEpisode = {
        id: episode.id,
        number: episode.episodeNumber,
        title: episode.title || `Episode ${episode.episodeNumber}`,
        description: episode.description || 'No description available.',
        duration: episode.duration || '45 min',
        airDate: episode.releaseDate || '',
        thumbnail: episode.thumbnailUrl,
        season: episode.seasonNumber || 1,
        free: episode.free !== false, // Default to true if not specified
        movieId: episode.movieId,
        movieTitle: episode.movieTitle,
        videoUrl: episode.videoUrl // This was missing!
      }
      
      acc[season].push(mappedEpisode)
      return acc
    }, {})
    
    episodesData.value = episodesBySeason
    
    // Set the first available season if current selection is not available
    const seasons = Object.keys(episodesBySeason).map(Number).sort()
    if (seasons.length > 0 && !seasons.includes(selectedSeason.value)) {
      selectedSeason.value = seasons[0]
    }
  } catch (err) {
    console.error('Error loading episodes:', err)
    episodesError.value = `Failed to load episodes: ${err.message}`
    episodesData.value = {}
  } finally {
    loadingEpisodes.value = false
  }
}

const playMovie = () => {
  // Set loading state
  watchButtonLoading.value = true
  
  // Navigate to the dedicated watch page and reload
  try {
    const watchUrl = `/watch/${movie.value.id}`
    
    // Add a small delay for visual feedback
    setTimeout(() => {
      // Use window.location.href for a full page reload to ensure proper loading
      window.location.href = watchUrl
    }, 500)
  } catch (error) {
    console.error('Error navigating to watch page:', error)
    watchButtonLoading.value = false
  }
}

const playEpisode = (episode) => {
  // Add visual feedback for episode selection
  const episodeButton = event.target.closest('button')
  if (episodeButton) {
    episodeButton.style.opacity = '0.7'
    episodeButton.style.transform = 'scale(0.95)'
  }
  
  // Navigate to watch page with specific episode and reload
  const watchUrl = `/watch/${movie.value.id}?episode=${episode.id}`
  
  // Add a small delay for visual feedback
  setTimeout(() => {
    // Use window.location.href for a full page reload to ensure proper loading
    window.location.href = watchUrl
  }, 300)
}

const goBack = () => {
  router.back()
}

const navigateToMovie = (movieId) => {
  router.push(`/movie/${movieId}`)
}

const handleImageError = (event) => {
  event.target.src = '/moviehub.png'
}

const cancelCountdown = () => {
  if (countdownTimer.value) {
    clearInterval(countdownTimer.value)
    countdownTimer.value = null
  }
  nextEpisodeCountdown.value = 0
}

const handleVideoEnd = () => {
  // Handle video end logic for auto-play next episode
  if (autoPlayNext.value && nextEpisode.value) {
    startNextEpisodeCountdown()
  }
}

const startNextEpisodeCountdown = () => {
  nextEpisodeCountdown.value = 10 // 10 second countdown
  countdownTimer.value = setInterval(() => {
    nextEpisodeCountdown.value--
    if (nextEpisodeCountdown.value <= 0) {
      playNextEpisode()
    }
  }, 1000)
}

const closeVideoPlayer = () => {
  // Cancel any ongoing countdown
  cancelCountdown()
  
  // Exit fullscreen if currently in fullscreen mode
  if (isFullscreen.value) {
    exitFullscreen()
  }
  showVideoPlayer.value = false
  currentPlayingTitle.value = ''
  currentVideoUrl.value = ''
  currentEpisode.value = null
  videoError.value = null
  videoLoading.value = false
}

const playNextEpisode = () => {
  const next = nextEpisode.value
  if (next) {
    // Update selected season if next episode is in a different season
    if (next.season !== selectedSeason.value) {
      selectedSeason.value = next.season
    }
    
    playEpisode(next)
  } else {
    // Could show a "series complete" message or close player
    closeVideoPlayer()
  }
}

const toggleFullscreen = async () => {
  try {
    if (!isFullscreen.value) {
      await enterFullscreen()
    } else {
      await exitFullscreen()
    }
  } catch (error) {
    console.error('Fullscreen toggle failed:', error)
  }
}

const enterFullscreen = async () => {
  try {
    // Method 1: Try to make the iframe fullscreen (best for embedded videos)
    const iframe = videoIframe.value
    if (iframe && iframe.requestFullscreen) {
      try {
        await iframe.requestFullscreen()
        isFullscreen.value = true
        return
      } catch (iframeError) {
        console.log('Iframe fullscreen failed, trying modal fullscreen:', iframeError)
      }
    }
    
    // Method 2: Try to make the modal fullscreen
    const element = videoPlayerModal.value
    if (element) {
      try {
        if (element.requestFullscreen) {
          await element.requestFullscreen()
        } else if (element.webkitRequestFullscreen) {
          await element.webkitRequestFullscreen()
        } else if (element.mozRequestFullScreen) {
          await element.mozRequestFullScreen()
        } else if (element.msRequestFullscreen) {
          await element.msRequestFullscreen()
        }
        isFullscreen.value = true
        return
      } catch (modalError) {
        console.log('Modal fullscreen failed, using CSS fallback:', modalError)
      }
    }
    
    // Method 3: CSS-only fullscreen as final fallback
    isFullscreen.value = true
    console.log('Using CSS-only fullscreen mode')
  } catch (error) {
    console.error('All fullscreen methods failed:', error)
    // Still set fullscreen state for CSS fallback
    isFullscreen.value = true
  }
}

const exitFullscreen = async () => {
  try {
    if (document.exitFullscreen) {
      await document.exitFullscreen()
    } else if (document.webkitExitFullscreen) {
      await document.webkitExitFullscreen()
    } else if (document.mozCancelFullScreen) {
      await document.mozCancelFullScreen()
    } else if (document.msExitFullscreen) {
      await document.msExitFullscreen()
    }
    isFullscreen.value = false
  } catch (error) {
    console.error('Failed to exit fullscreen:', error)
  }
}

const handleFullscreenChange = () => {
  const isCurrentlyFullscreen = !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement
  )
  isFullscreen.value = isCurrentlyFullscreen
  
  // If fullscreen was exited externally (e.g., pressing Escape), update our state
  if (!isCurrentlyFullscreen && showVideoPlayer.value) {
    isFullscreen.value = false
  }
}

const handleKeydown = (event) => {
  // Only handle keyboard shortcuts when video player is visible
  if (!showVideoPlayer.value) return
  
  // Prevent default behavior for handled keys
  if (event.key === 'f' || event.key === 'F' || event.key === 'Escape') {
    event.preventDefault()
  }
  
  switch (event.key) {
    case 'f':
    case 'F':
      // Toggle fullscreen
      toggleFullscreen()
      break
    case 'Escape':
      // Exit fullscreen if in fullscreen mode, otherwise close video player
      if (isFullscreen.value) {
        exitFullscreen()
      } else {
        closeVideoPlayer()
      }
      break
  }
}

const handleVideoError = (event) => {
  console.error('Video failed to load:', currentVideoUrl.value, event)
  videoError.value = 'Video failed to load. This may be due to ad blockers, browser security settings, or content restrictions.'
  videoLoading.value = false
}

const onVideoLoad = () => {
  videoLoading.value = false
  
  // Set up message listener for video events based on platform
  if (currentVideoUrl.value && currentVideoUrl.value.includes('dailymotion')) {
    setupDailymotionListener()
  } else if (currentVideoUrl.value && currentVideoUrl.value.includes('ok.ru')) {
    setupOkRuListener()
  }
}

const setupDailymotionListener = () => {
  // Listen for messages from the Dailymotion iframe
  const messageHandler = (event) => {
    // Accept messages from various Dailymotion domains
    if (!event.origin.includes('dailymotion.com')) {
      return
    }
    
    try {
      const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
      
      
      // Handle various video end event types
      if (
        data.type === 'video_end' || 
        data.event === 'video_end' || 
        data.event === 'ended' ||
        data.event === 'end' ||
        data.type === 'ended' ||
        (data.type === 'timeupdate' && data.end === true) ||
        (data.info && data.info.videoStatus === 'ended')
      ) {
        console.log('Video ended detected via message:', data)
        handleVideoEnd()
      }
      
      // Also listen for progress updates to detect when video is near the end
      if (data.type === 'timeupdate' && data.currentTime && data.duration) {
        const progress = data.currentTime / data.duration
        if (progress >= 0.98) { // When 98% complete
          console.log('Video nearly ended (98% complete), triggering end handler')
          handleVideoEnd()
        }
      }
    } catch (error) {
      // Ignore parsing errors for non-JSON messages
    }
  }
  
  window.addEventListener('message', messageHandler)
  
  // Also add a timer-based fallback to detect video end
  // This will check if the video should have ended based on duration
  let durationCheckTimer = null
  
  const startDurationCheck = () => {
    // Clear any existing timer
    if (durationCheckTimer) {
      clearTimeout(durationCheckTimer)
    }
    
    // For most episodes/movies, assume 30-90 minutes max
    // Add a timer that checks after a reasonable duration
    const estimatedDuration = currentEpisode.value ? 45 * 60 * 1000 : 120 * 60 * 1000 // 45 min for episodes, 2 hours for movies
    
    durationCheckTimer = setTimeout(() => {
      handleVideoEnd()
    }, estimatedDuration)
  }
  
  // Start the duration check when video loads
  startDurationCheck()
  
  // Clean up listeners when component unmounts
  const cleanup = () => {
    window.removeEventListener('message', messageHandler)
    if (durationCheckTimer) {
      clearTimeout(durationCheckTimer)
    }
  }
  
  // Store cleanup function for later use
  window.dailymotionCleanup = cleanup
}

const setupOkRuListener = () => {
  // Listen for messages from the OK.ru iframe
  const messageHandler = (event) => {
    // Accept messages from OK.ru domains
    if (!event.origin.includes('ok.ru')) {
      return
    }
    
    try {
      const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
      
      // Handle various video end event types for OK.ru
      if (
        data.type === 'video_end' || 
        data.event === 'ended' ||
        data.event === 'end' ||
        data.type === 'ended' ||
        (data.info && data.info.videoStatus === 'ended')
      ) {
        handleVideoEnd()
      }
      
      // Also listen for progress updates to detect when video is near the end
      if (data.type === 'timeupdate' && data.currentTime && data.duration) {
        const progress = data.currentTime / data.duration
        if (progress >= 0.98) { // When 98% complete
          handleVideoEnd()
        }
      }
    } catch (error) {
      // Ignore parsing errors for non-JSON messages
    }
  }
  
  window.addEventListener('message', messageHandler)
  
  // Also add a timer-based fallback to detect video end
  let durationCheckTimer = null
  
  const startDurationCheck = () => {
    // Clear any existing timer
    if (durationCheckTimer) {
      clearTimeout(durationCheckTimer)
    }
    
    // For most episodes/movies, assume 30-90 minutes max
    const estimatedDuration = currentEpisode.value ? 45 * 60 * 1000 : 120 * 60 * 1000 // 45 min for episodes, 2 hours for movies
    
    durationCheckTimer = setTimeout(() => {
      handleVideoEnd()
    }, estimatedDuration)
  }
  
  // Start the duration check when video loads
  startDurationCheck()
  
  // Clean up listeners when component unmounts
  const cleanup = () => {
    window.removeEventListener('message', messageHandler)
    if (durationCheckTimer) {
      clearTimeout(durationCheckTimer)
    }
  }
  
  // Store cleanup function for later use
  window.okruCleanup = cleanup
}

// Lifecycle hooks
onMounted(() => {
  loadMovieDetails()
  
  // Add event listeners for fullscreen changes
  document.addEventListener('fullscreenchange', handleFullscreenChange)
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
  document.addEventListener('mozfullscreenchange', handleFullscreenChange)
  document.addEventListener('MSFullscreenChange', handleFullscreenChange)
  
  // Add keyboard event listener
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  // Cancel any ongoing countdown
  cancelCountdown()
  
  // Clean up video platform listeners
  if (window.dailymotionCleanup) {
    window.dailymotionCleanup()
    delete window.dailymotionCleanup
  }
  
  if (window.okruCleanup) {
    window.okruCleanup()
    delete window.okruCleanup
  }
  
  // Remove event listeners for fullscreen changes
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
  document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
  document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
  document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
  
  // Remove keyboard event listener
  document.removeEventListener('keydown', handleKeydown)
})

// Watch for route changes (when navigating to different movies)
watch(() => route.params.id, (newId, oldId) => {
  if (newId !== oldId) {
    loadMovieDetails()
  }
})
</script>

<style scoped>
/* Hide scrollbar for horizontal scroll */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Line clamp utilities */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Custom animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.6s ease-out;
}

/* Fullscreen styles */
.fullscreen-container {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  max-width: none !important;
  max-height: none !important;
  margin: 0 !important;
  padding: 0 !important;
  border-radius: 0 !important;
  z-index: 9999 !important;
}

.fullscreen-container .aspect-video {
  aspect-ratio: unset !important;
  height: 100vh !important;
  width: 100vw !important;
}

/* Enhanced fullscreen iframe styles */
.fullscreen-container iframe {
  width: 100vw !important;
  height: 100vh !important;
  border: none !important;
  border-radius: 0 !important;
}

/* Ensure video controls are visible in fullscreen */
.fullscreen-container button {
  z-index: 10000 !important;
}

/* CSS-only fullscreen class for better compatibility */
.css-fullscreen {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  z-index: 9999 !important;
  background: black !important;
}

.css-fullscreen iframe {
  scrollbar-width: thin;
  scrollbar-color: rgba(156, 163, 175, 0.5) transparent;
}

.max-h-80.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.max-h-80.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.max-h-80.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: rgba(156, 163, 175, 0.5);
  border-radius: 3px;
}

.max-h-80.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background-color: rgba(156, 163, 175, 0.7);
}
</style>
