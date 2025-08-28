<template>
  <div class="backdrop-blur-xl border border-white/20 rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-105 group cursor-pointer h-78 w-96 flex flex-col shadow-xl"
       :class="themeStore.isDarkMode 
         ? 'bg-white/5 hover:bg-white/10 shadow-black/20' 
         : 'bg-white/10 hover:bg-white/20 shadow-gray-900/10'"
       @click="navigateToDetail">
    
    <!-- Movie Poster/Image -->
    <div class="relative h-56 bg-gradient-to-br from-gray-600 to-gray-800 overflow-hidden flex-shrink-0">
      <img 
        v-if="movie.poster" 
        :src="movie.poster" 
        :alt="movie.title"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-12 h-12 text-white/60" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </div>
      
      <!-- Overlay with play button on hover -->
      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
        <button 
          @click.stop="playMovie"
          class="bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-all duration-300 hover:bg-white/20 shadow-xl">
          <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
      </div>

      <!-- Rating badge -->
      <div class="absolute top-2 right-2 bg-black/30 backdrop-blur-md border border-white/20 rounded-lg px-2 py-1 flex items-center space-x-1 shadow-lg">
        <svg class="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
        <span class="text-white text-xs font-medium">{{ movie.rating }}</span>
      </div>

      <!-- Episode badge -->
      <div class="absolute top-2 left-2 bg-blue-500/30 backdrop-blur-md border border-blue-300/30 rounded-lg px-2 py-1 shadow-lg">
        <span class="text-white text-xs font-medium">{{ movie.episode || movie.episodes || 'EP15' }}</span>
      </div>
    </div>

    <!-- Movie Information - Simplified -->
    <div class="p-4 flex-1 flex flex-col backdrop-blur-sm bg-white/5 border-t border-white/10">
      <h3 class="font-semibold text-base mb-2 transition-colors duration-300 truncate"
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        {{ movie.title }}
      </h3>
      
      <div class="flex items-center justify-between">
        <p class="text-xs transition-colors duration-300 truncate flex-1 mr-2"
           :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          {{ movie.year }} • {{ movie.genre }}
        </p>
        <span class="text-xs px-2 py-1 rounded-lg bg-green-500/20 text-green-400 font-medium flex-shrink-0 backdrop-blur-sm border border-green-400/20">
          {{ movie.quality || 'HD' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '../stores/theme.js'
import { useRouter } from 'vue-router'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['play', 'showDetails'])

const themeStore = useThemeStore()
const router = useRouter()

const navigateToDetail = () => {
  router.push(`/movie/${props.movie.id}`)
}

const playMovie = () => {
  emit('play', props.movie)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
