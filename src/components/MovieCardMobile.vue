<template>
  <div class="movie-card-mobile w-full max-w-[140px] sm:max-w-[160px] flex-shrink-0 backdrop-blur-sm rounded-xl p-2 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
       :class="themeStore.isDarkMode 
         ? 'border border-white/20 bg-white/5 hover:bg-white/10' 
         : 'border border-black/10 bg-black/5 hover:bg-black/10'"
       @click="navigateToDetail">
    <!-- Movie Poster -->
    <div class="relative aspect-[3/4] rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group">
      <img 
        :src="movie.poster" 
        :alt="movie.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        @error="handleImageError"
      />
      
      <!-- Glass Overlay on Hover -->
      <div class="absolute inset-0 bg-black/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
        <button 
          @click.stop="playMovie"
          class="bg-white/25 hover:bg-white/35 backdrop-blur-md border border-white/40 rounded-full p-3 transform scale-75 hover:scale-100 transition-all duration-200 touch-manipulation shadow-lg">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 5v10l8-5-8-5z"/>
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Movie Info -->
    <div class="mt-2">
      <h3 class="text-sm font-semibold truncate leading-tight mb-1 transition-colors duration-300"
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        {{ movie.title }}
      </h3>
      
      <!-- Year and Genre -->
      <div class="flex items-center justify-between text-xs mb-2"
           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
        <span>{{ movie.year }}</span>
        <span class="truncate ml-1">{{ movie.genre }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'
import { useRouter } from 'vue-router'

const themeStore = useThemeStore()
const router = useRouter()

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['play'])

const navigateToDetail = () => {
  router.push(`/movie/${props.movie.id}`)
}

const playMovie = () => {
  emit('play', props.movie)
}

const handleImageError = (event) => {
  event.target.src = '/moviehub.png' // Fallback image
}
</script>

<style scoped>
.movie-card-mobile {
  min-width: 140px;
}

@media (min-width: 640px) {
  .movie-card-mobile {
    min-width: 160px;
  }
}

/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
