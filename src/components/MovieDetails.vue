<template>
  <div class="backdrop-blur-md rounded-xl p-4 sm:p-6 shadow-lg border"
       :class="themeStore.isDarkMode 
         ? 'bg-gray-800/30 border-gray-700/50' 
         : 'bg-white/30 border-gray-200/50'">
    <h2 class="text-xl sm:text-2xl font-bold mb-3 sm:mb-4" 
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
      About {{ movie.type === 'tv' ? 'This Show' : 'This Movie' }}
    </h2>
    
    <div class="space-y-3 sm:space-y-4 text-sm sm:text-base" 
         :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
      <div class="flex flex-col sm:flex-row">
        <span class="font-semibold w-full sm:w-24 mb-1 sm:mb-0">Genre:</span>
        <span>{{ movie.categoryName || movie.genre || 'Unknown' }}</span>
      </div>
      <div class="flex flex-col sm:flex-row">
        <span class="font-semibold w-full sm:w-24 mb-1 sm:mb-0">Rating:</span>
        <span>{{ movie.rating || 'N/A' }}/10</span>
      </div>
      <div class="flex flex-col sm:flex-row">
        <span class="font-semibold w-full sm:w-24 mb-1 sm:mb-0">Quality:</span>
        <span>{{ movie.quality || 'HD' }}</span>
      </div>
      <div v-if="movie.type === 'tv'" class="flex flex-col sm:flex-row">
        <span class="font-semibold w-full sm:w-24 mb-1 sm:mb-0">Episodes:</span>
        <span>{{ movie.episodes || totalEpisodes }}</span>
      </div>
      <div v-else class="flex flex-col sm:flex-row">
        <span class="font-semibold w-full sm:w-24 mb-1 sm:mb-0">Duration:</span>
        <span>{{ movie.duration || 'N/A' }}</span>
      </div>
  
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

const props = defineProps({
  movie: {
    type: Object,
    required: true
  },
  totalEpisodes: {
    type: [String, Number],
    default: 'Unknown'
  }
})
</script>
