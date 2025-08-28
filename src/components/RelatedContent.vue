<template>
  <div class="backdrop-blur-md rounded-xl p-4 sm:p-6 shadow-lg border"
       :class="themeStore.isDarkMode 
         ? 'bg-gray-800/30 border-gray-700/50' 
         : 'bg-white/30 border-gray-200/50'">
    <h3 class="text-lg sm:text-xl font-bold mb-3 sm:mb-4" 
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
      More Like This
    </h3>
    
    <!-- Related Movies/Shows -->
    <div class="space-y-3 sm:space-y-4">
      <div 
        v-for="related in relatedContent" 
        :key="related.id"
        class="flex gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg cursor-pointer transition-all duration-300 backdrop-blur-sm border"
        :class="themeStore.isDarkMode 
          ? 'hover:bg-gray-700/50 border-gray-600/50' 
          : 'hover:bg-white/50 border-gray-300/50'"
        @click="$emit('navigate', related.id)">
      
      <img 
        :src="related.thumbnailUrl || related.poster || '/moviehub.png'"
        :alt="related.title"
        class="hidden sm:block w-12 h-18 sm:w-16 sm:h-24 object-cover rounded"
        @error="handleImageError"
      />
      
      <div class="flex-1 min-w-0">
        <h4 class="font-semibold mb-1 text-sm sm:text-base truncate" 
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          {{ related.title }}
        </h4>
        <p class="text-xs sm:text-sm mb-1" 
           :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          {{ related.year || related.releaseYear }}
        </p>
        <div class="flex items-center gap-1">
          <svg class="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span class="text-xs sm:text-sm" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
            {{ related.rating || 'N/A' }}
          </span>
        </div>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

const props = defineProps({
  relatedContent: {
    type: Array,
    default: () => []
  }
})

defineEmits(['navigate'])

const handleImageError = (event) => {
  event.target.src = '/moviehub.png'
}
</script>
