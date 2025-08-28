<template>
  <div class="min-h-screen transition-colors duration-300"
       :class="themeStore.isDarkMode ? 'bg-gray-900' : 'bg-gray-50'">
    
    <!-- Loading State -->
    <div v-if="isLoading" class="flex justify-center items-center min-h-screen">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-8 shadow-lg">
        <div class="flex items-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
          <span class="ml-4 text-lg" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
            Loading movie...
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
            @click="loadMovie"
            class="bg-red-500/30 backdrop-blur-md border border-red-400/30 hover:bg-red-500/50 text-white px-6 py-2 rounded-lg transition-all duration-300 shadow-lg">
            Retry
          </button>
        </div>
      </div>
    </div>

    <!-- Watch Page Content -->
    <div v-else-if="movie" class="relative min-h-screen">
      <!-- Main Content Container with max-width -->
      <div class="max-w-7xl mx-auto">
        <!-- Navigation Bar -->
        <div class="relative z-50 p-4 bg-gradient-to-b from-black/50 to-transparent">
          <div class="flex items-center justify-between">
            <!-- Back Button -->
            <button 
              @click="goBack"
              class="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white p-2 rounded-full transition-all duration-300 shadow-lg">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <!-- Movie Title -->
            <div class="text-white text-center flex-1 mx-4">
              <h1 class="text-lg sm:text-xl md:text-2xl font-bold truncate">{{ movie.title }}</h1>
              <p v-if="currentEpisode" class="text-sm text-gray-300">
                Season {{ currentEpisode.season }}, Episode {{ currentEpisode.number }}: {{ currentEpisode.title }}
              </p>
            </div>
          </div>
        </div>

        <!-- Video Player Container -->
        <VideoPlayer
          :video-url="currentVideoUrl"
          :title="movie.title"
          :video-title="getVideoPlayerTitle()"
          :is-loading="videoLoading"
          :error="videoError"
          :show-auto-play="showAutoPlay"
          :next-episode="nextEpisode"
          :auto-play-countdown="autoPlayCountdown"
          @load="onVideoLoad"
          @error="handleVideoError"
          @retry="retryVideo"
          @play-next="playNextEpisode"
          @cancel-autoplay="cancelAutoPlay" />

        <!-- Episodes Section (for TV Shows) - Now below the video player -->
        <EpisodesList
          v-if="movie.type === 'tv' && availableSeasons.length > 0"
          v-model:selected-season="selectedSeason"
          :episodes="currentSeasonEpisodes"
          :available-seasons="availableSeasons"
          :current-episode="currentEpisode"
          :loading-episode-id="loadingEpisodeId"
          :fallback-image="movie.thumbnailUrl || movie.poster || '/moviehub.png'"
          @play-episode="playEpisode"
          class="mt-8 px-4" />


      </div>

      <!-- Episode Change Notification -->
      <Notification
        :show="showNotification"
        :message="notificationMessage"
        type="info"
        @close="showNotification = false" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useMoviesStore } from '@/stores/movies'
import { moviesAPI, convertToEmbeddableUrl } from '@/utils/api'

// Import components
import VideoPlayer from '@/components/VideoPlayer.vue'
import EpisodesList from '@/components/EpisodesList.vue'
import Notification from '@/components/Notification.vue'

const route = useRoute()
const router = useRouter()
const themeStore = useThemeStore()
const moviesStore = useMoviesStore()

// Reactive data
const movie = ref(null)
const isLoading = ref(true)
const error = ref(null)
const currentVideoUrl = ref('')
const videoLoading = ref(false)
const videoError = ref(null)
const showNotification = ref(false)
const notificationMessage = ref('')

// Auto-play functionality
const showAutoPlay = ref(false)
const autoPlayCountdown = ref(10)
const autoPlayTimer = ref(null)
const autoPlayCountdownInterval = ref(null)

// Episode data for TV shows
const currentEpisode = ref(null)
const selectedSeason = ref(1)
const episodesData = ref({})
const loadingEpisodeId = ref(null)

// Computed properties
const currentTitle = computed(() => {
  if (currentEpisode.value) {
    return `${movie.value.title} - S${currentEpisode.value.season}E${currentEpisode.value.number}: ${currentEpisode.value.title}`
  }
  return movie.value?.title || 'Unknown Movie'
})

const availableSeasons = computed(() => {
  return Object.keys(episodesData.value).map(Number).sort()
})

const currentSeasonEpisodes = computed(() => {
  return episodesData.value[selectedSeason.value] || []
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

// Methods
const resetStates = () => {
  // Reset all loading and error states
  isLoading.value = false
  videoLoading.value = false
  videoError.value = null
  error.value = null
  loadingEpisodeId.value = null
  
  // Reset video states
  currentVideoUrl.value = null
  currentEpisode.value = null
  
  // Reset UI states
  showNotification.value = false
  
  // Reset auto-play states
  clearAutoPlayTimers()
  showAutoPlay.value = false
  autoPlayCountdown.value = 10
  
  console.log('States reset for new navigation')
}

const clearAutoPlayTimers = () => {
  if (autoPlayTimer.value) {
    clearTimeout(autoPlayTimer.value)
    autoPlayTimer.value = null
  }
  if (autoPlayCountdownInterval.value) {
    clearInterval(autoPlayCountdownInterval.value)
    autoPlayCountdownInterval.value = null
  }
}

const startAutoPlayCountdown = () => {
  // Only start auto-play for TV shows with next episode available
  if (!movie.value || movie.value.type !== 'tv' || !nextEpisode.value) {
    return
  }

  console.log('Starting auto-play countdown for next episode')
  
  showAutoPlay.value = true
  autoPlayCountdown.value = 10

  // Start countdown interval
  autoPlayCountdownInterval.value = setInterval(() => {
    autoPlayCountdown.value--
    
    if (autoPlayCountdown.value <= 0) {
      playNextEpisode()
    }
  }, 1000)

  // Auto-play after 10 seconds
  autoPlayTimer.value = setTimeout(() => {
    playNextEpisode()
  }, 10000)
}

const playNextEpisode = () => {
  clearAutoPlayTimers()
  showAutoPlay.value = false
  
  const next = nextEpisode.value
  if (next) {
    playEpisode(next)
  }
}

const cancelAutoPlay = () => {
  clearAutoPlayTimers()
  showAutoPlay.value = false
  autoPlayCountdown.value = 10
  
  console.log('Auto-play cancelled by user')
}

const loadMovie = async () => {
  isLoading.value = true
  error.value = null
  
  try {
    const movieId = route.params.id
    const episodeId = route.query.episode
    
    // Try to get movie from API first
    try {
      const apiResponse = await moviesAPI.getMovieById(movieId)
      if (apiResponse.data) {
        movie.value = {
          ...apiResponse.data,
          type: (
            apiResponse.data.categoryName === 'TV Show' || 
            apiResponse.data.categoryName === 'TVshow' || 
            apiResponse.data.categoryName === 'tv' ||
            apiResponse.data.type === 'tv' ||
            (apiResponse.data.categoryName && apiResponse.data.categoryName.toLowerCase().includes('tv'))
          ) ? 'tv' : 'movie',
        }
        
        // Load episodes for TV shows
        if (movie.value.type === 'tv') {
          await loadEpisodes(movieId)
          
          // If specific episode requested, play it
          if (episodeId) {
            const episode = findEpisodeById(episodeId)
            if (episode) {
              playEpisode(episode)
              return
            }
          }
          
          // Otherwise play first episode
          if (availableSeasons.value.length > 0) {
            const firstSeason = availableSeasons.value[0]
            const firstSeasonEpisodes = episodesData.value[firstSeason]
            if (firstSeasonEpisodes && firstSeasonEpisodes.length > 0) {
              playEpisode(firstSeasonEpisodes[0])
              return
            }
          }
        }
        
        // For movies, start playing immediately
        if (movie.value.type === 'movie') {
          playMovie()
        }
        
        return
      }
    } catch (apiError) {
      console.warn('Failed to load movie from API, trying local store:', apiError)
    }
    
    // Fallback to local store
    if (moviesStore.movies.length === 0) {
      await moviesStore.fetchMovies()
    }
    
    const foundMovie = moviesStore.findMovieById(parseInt(movieId))
    
    if (foundMovie) {
      movie.value = foundMovie
      
      if (foundMovie.type === 'tv') {
        await loadEpisodes(movieId)
      }
      
      playMovie()
    } else {
      error.value = 'Movie not found'
    }
  } catch (err) {
    error.value = 'Failed to load movie'
    console.error('Error loading movie:', err)
  } finally {
    isLoading.value = false
  }
}

const loadEpisodes = async (movieId) => {
  try {
    console.log('Loading episodes for movieId:', movieId)
    const response = await moviesAPI.getEpisodes(movieId)
    console.log('Episodes API response:', response)
    
    const allEpisodes = response.data || response
    
    if (!allEpisodes || !Array.isArray(allEpisodes)) {
      console.warn('Episodes data is not an array:', allEpisodes)
      return
    }
    
    const movieEpisodes = allEpisodes.filter(episode => episode.movieId === parseInt(movieId))
    console.log('Filtered episodes for movie:', movieEpisodes)
    
    if (movieEpisodes.length === 0) {
      console.log('No episodes found for movie ID:', movieId)
      return
    }
    
    // Group episodes by season
    const episodesBySeason = movieEpisodes.reduce((acc, episode) => {
      const season = episode.seasonNumber || 1
      if (!acc[season]) {
        acc[season] = []
      }
      
      acc[season].push({
        id: episode.id,
        number: episode.episodeNumber,
        title: episode.title || `Episode ${episode.episodeNumber}`,
        description: episode.description || 'No description available.',
        duration: episode.duration || '45 min',
        airDate: episode.releaseDate || '',
        thumbnail: episode.thumbnailUrl,
        season: episode.seasonNumber || 1,
        free: episode.free !== false,
        videoUrl: episode.videoUrl
      })
      
      return acc
    }, {})
    
    episodesData.value = episodesBySeason
    
    const seasons = Object.keys(episodesBySeason).map(Number).sort()
    if (seasons.length > 0) {
      selectedSeason.value = seasons[0]
    }
  } catch (err) {
    console.error('Error loading episodes:', err)
  }
}

const findEpisodeById = (episodeId) => {
  for (const season of Object.values(episodesData.value)) {
    const episode = season.find(ep => ep.id === parseInt(episodeId))
    if (episode) return episode
  }
  return null
}

const playMovie = () => {
  const originalUrl = movie.value?.videoUrl
  const convertedUrl = convertToEmbeddableUrl(originalUrl)
  
  videoError.value = null
  videoLoading.value = true
  currentEpisode.value = null
  currentVideoUrl.value = convertedUrl
}

const playEpisode = (episode) => {
  console.log('Playing episode:', episode)
  
  // Prevent multiple clicks on the same episode
  if (loadingEpisodeId.value === episode.id || currentEpisode.value?.id === episode.id) return
  
  // Clear any existing auto-play timers
  clearAutoPlayTimers()
  showAutoPlay.value = false
  
  // Set loading state for the clicked episode
  loadingEpisodeId.value = episode.id
  
  // Add a small delay for better UX feedback
  setTimeout(() => {
    try {
      // Reset video states
      videoError.value = null
      videoLoading.value = true
      currentVideoUrl.value = null // Clear current video first
      
      // Update episode information
      currentEpisode.value = episode
      selectedSeason.value = episode.season
      
      const convertedUrl = convertToEmbeddableUrl(episode.videoUrl || movie.value.videoUrl)
      
      if (!convertedUrl) {
        throw new Error('Invalid video URL')
      }
      
      // Set the new video URL
      currentVideoUrl.value = convertedUrl
      
      // Show success feedback
      showEpisodeChangeNotification(episode)
      
      // Start auto-play countdown timer for TV shows with next episode
      if (movie.value && movie.value.type === 'tv' && nextEpisode.value) {
        // Estimate episode duration (default to 45 minutes for TV shows)
        const estimatedDuration = parseDuration(episode.duration) || (45 * 60 * 1000) // 45 minutes in milliseconds
        
        // Start auto-play countdown 30 seconds before estimated end
        const autoPlayDelay = Math.max(estimatedDuration - 30000, 60000) // At least 1 minute delay
        
        console.log(`Auto-play will start in ${autoPlayDelay / 1000} seconds`)
        
        setTimeout(() => {
          // Only start countdown if we're still watching the same episode
          if (currentEpisode.value && currentEpisode.value.id === episode.id && nextEpisode.value) {
            startAutoPlayCountdown()
          }
        }, autoPlayDelay)
      }
      
      console.log('Episode loaded successfully:', { episode: episode.id, url: convertedUrl })
    } catch (error) {
      console.error('Error playing episode:', error)
      videoError.value = 'Failed to load episode. Please try again.'
      
      // Show error notification
      notificationMessage.value = `Failed to load S${episode.season}E${episode.number}`
      showNotification.value = true
      setTimeout(() => {
        showNotification.value = false
      }, 3000)
    } finally {
      // Clear the episode loading state
      loadingEpisodeId.value = null
    }
  }, 300) // Small delay for visual feedback
}

// Helper function to parse duration string to milliseconds
const parseDuration = (duration) => {
  if (!duration) return null
  
  // Try to parse formats like "45 min", "1h 30m", "90 minutes", etc.
  const durationStr = duration.toLowerCase().replace(/[^\d\w\s]/g, '')
  
  let totalMs = 0
  
  // Check for hours
  const hoursMatch = durationStr.match(/(\d+)\s*h/)
  if (hoursMatch) {
    totalMs += parseInt(hoursMatch[1]) * 60 * 60 * 1000
  }
  
  // Check for minutes
  const minutesMatch = durationStr.match(/(\d+)\s*m/)
  if (minutesMatch) {
    totalMs += parseInt(minutesMatch[1]) * 60 * 1000
  }
  
  // If no specific format found, try to extract just the number and assume minutes
  if (totalMs === 0) {
    const numberMatch = durationStr.match(/(\d+)/)
    if (numberMatch) {
      totalMs = parseInt(numberMatch[1]) * 60 * 1000 // Assume minutes
    }
  }
  
  return totalMs > 0 ? totalMs : null
}

const retryVideo = () => {
  videoError.value = null
  videoLoading.value = true
  
  if (currentEpisode.value) {
    playEpisode(currentEpisode.value)
  } else {
    playMovie()
  }
}

const onVideoLoad = () => {
  console.log('Video iframe loaded successfully')
  videoLoading.value = false
  videoError.value = null
  
  // Clear any episode loading states since video is now ready
  loadingEpisodeId.value = null
}

const handleVideoError = (event) => {
  console.error('Video failed to load:', currentVideoUrl.value, event)
  videoError.value = 'Video failed to load. Please check your connection or try again later.'
  videoLoading.value = false
}

const getVideoPlayerTitle = () => {
  if (!currentVideoUrl.value) return 'Video Player'
  
  if (currentVideoUrl.value.includes('dailymotion')) {
    return 'Dailymotion Video Player'
  } else if (currentVideoUrl.value.includes('youtube')) {
    return 'YouTube Video Player'
  } else if (currentVideoUrl.value.includes('ok.ru')) {
    return 'OK.ru Video Player'
  } else {
    return 'Video Player'
  }
}

const goBack = () => {
  router.back()
}

const goToMovieDetail = () => {
  router.push(`/movie/${movie.value.id}`)
}

const showEpisodeChangeNotification = (episode) => {
  notificationMessage.value = `Now playing: S${episode.season}E${episode.number} - ${episode.title}`
  showNotification.value = true
  
  // Auto-hide notification after 3 seconds
  setTimeout(() => {
    showNotification.value = false
  }, 3000)
}

const handleImageError = (event) => {
  // Replace failed image with default placeholder
  event.target.src = '/moviehub.png'
}

const handleKeydown = (event) => {
  switch (event.key) {
    case 'Escape':
      event.preventDefault()
      goBack()
      break
    case ' ':
      event.preventDefault()
      // Play/pause functionality can be added here
      break
  }
}

// Watch for route changes to reload content when navigating to different movies/episodes
watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      // Reset state before loading new movie
      movie.value = null
      currentEpisode.value = null
      episodesData.value = {}
      error.value = null
      isLoading.value = true
      
      // Load the new movie
      loadMovie()
    }
  }
)

// Watch for episode changes via query params
watch(
  () => route.query.episode,
  (newEpisodeId) => {
    if (newEpisodeId && movie.value && movie.value.type === 'tv') {
      const episode = findEpisodeById(newEpisodeId)
      if (episode && (!currentEpisode.value || currentEpisode.value.id !== episode.id)) {
        playEpisode(episode)
      }
    }
  }
)

// Lifecycle hooks
onMounted(() => {
  loadMovie()
  
  // Add event listeners
  document.addEventListener('keydown', handleKeydown)
  
  // Auto-hide controls after 3 seconds
  let controlsTimer = setTimeout(() => {
    // Controls removed, no need for timer
  }, 3000)
  
  // Show controls on mouse move
  const handleMouseMove = () => {
    // Controls removed, no need for mouse handling
  }
  
  document.addEventListener('mousemove', handleMouseMove)
  
  // Cleanup function
  onUnmounted(() => {
    clearTimeout(controlsTimer)
    document.removeEventListener('mousemove', handleMouseMove)
  })
})

onUnmounted(() => {
  // Remove event listeners
  document.removeEventListener('keydown', handleKeydown)
  
  // Clean up auto-play timers
  clearAutoPlayTimers()
})

// Watch for route changes - more comprehensive watchers
watch(() => route.params.id, (newId, oldId) => {
  if (newId !== oldId && newId) {
    console.log('Route ID changed:', { newId, oldId })
    // Reset all states before loading new movie
    resetStates()
    loadMovie()
  }
}, { immediate: false })

watch(() => route.query.episode, (newEpisodeId, oldEpisodeId) => {
  if (newEpisodeId !== oldEpisodeId && newEpisodeId && movie.value && movie.value.type === 'tv') {
    console.log('Episode query changed:', { newEpisodeId, oldEpisodeId })
    const episode = findEpisodeById(newEpisodeId)
    if (episode && episode.id !== currentEpisode.value?.id) {
      playEpisode(episode)
    }
  }
}, { immediate: false })

// Watch for any route changes to handle navigation from MovieDetail
watch(() => route.fullPath, (newPath, oldPath) => {
  if (newPath !== oldPath && newPath.includes('/watch/')) {
    console.log('Full path changed:', { newPath, oldPath })
    // Only reload if we're not already loading
    if (!isLoading.value) {
      resetStates()
      loadMovie()
    }
  }
}, { immediate: false })
</script>

<style scoped>
/* Hide scrollbar for episodes list */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: rgba(156, 163, 175, 0.5) transparent;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: rgba(156, 163, 175, 0.5);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background-color: rgba(156, 163, 175, 0.7);
}

/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Smooth transitions */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

/* Video container */
.video-container {
  background: #000;
  position: relative;
  overflow: hidden;
}

/* Responsive iframe */
iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* Loading spinner */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Pulse animation for now playing indicator */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Episode button hover effects */
.episode-button {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.episode-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.episode-button:active {
  transform: translateY(0);
  transition: transform 0.1s;
}

/* Notification slide in animation */
@keyframes slideInDown {
  from {
    transform: translate(-50%, -100%);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}

@keyframes slideOutUp {
  from {
    transform: translate(-50%, 0);
    opacity: 1;
  }
  to {
    transform: translate(-50%, -100%);
    opacity: 0;
  }
}

.notification-enter-active {
  animation: slideInDown 0.3s ease-out;
}

.notification-leave-active {
  animation: slideOutUp 0.3s ease-in;
}

/* Improved scrollbar for better UX */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(59, 130, 246, 0.5) rgba(255, 255, 255, 0.1);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(59, 130, 246, 0.5);
  border-radius: 4px;
  transition: background 0.3s ease;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(59, 130, 246, 0.7);
}
</style>
