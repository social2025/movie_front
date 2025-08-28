<template>
  <button 
    class="group relative backdrop-blur-md border rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg text-left min-h-[100px] flex flex-col justify-between"
    :class="[
      themeStore.isDarkMode 
        ? 'bg-gray-800/30 border-gray-700/50 hover:bg-gray-700/50' 
        : 'bg-white/30 border-gray-200/50 hover:bg-white/50',
      isCurrentEpisode 
        ? 'ring-2 ring-blue-500 bg-blue-500/20 border-blue-400' 
        : '',
      isLoading ? 'opacity-70 cursor-not-allowed' : ''
    ]"
    @click="$emit('play', episode)"
    :disabled="isLoading">
    
    <!-- Background Thumbnail -->
    <div class="absolute inset-0 rounded-lg overflow-hidden">
      <img 
        :src="episode.thumbnail || fallbackImage"
        :alt="`Episode ${episode.number}`"
        class="w-full h-full object-cover opacity-30"
        @error="handleImageError"
      />
      <!-- Dark overlay for text readability -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
    </div>

    <!-- Loading overlay for clicked episode -->
    <div v-if="isLoading" 
         class="absolute inset-0 bg-blue-500/20 backdrop-blur-sm flex items-center justify-center z-20">
      <div class="flex flex-col items-center gap-2 text-white">
        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-400"></div>
        <span class="text-xs font-medium">Loading...</span>
      </div>
    </div>

    <!-- Content (positioned above background) -->
    <div class="relative z-10 p-3 flex flex-col justify-between h-full">
      <!-- Episode Number Badge (Glass Style) -->
      <div class="flex items-center justify-between mb-2">
        <span class="px-2 py-1 backdrop-blur-lg bg-white/20 border border-white/30 rounded-full text-xs font-semibold text-white shadow-lg">
          EP {{ episode.number }}
        </span>
        <div class="flex gap-1">
          <span v-if="isCurrentEpisode" class="px-1.5 py-0.5 backdrop-blur-lg bg-blue-500/20 border border-blue-400/30 rounded-full text-xs text-blue-200 shadow-lg">
            NOW
          </span>
        </div>
      </div>

      <!-- Episode Title -->
      <div>
        <h3 class="font-medium text-xs sm:text-sm line-clamp-2 mb-1 text-white drop-shadow-lg">
          {{ episode.title || `Episode ${episode.number}` }}
        </h3>
        <div class="flex items-center justify-between text-xs text-gray-200 drop-shadow">
          <span>{{ episode.duration || '45m' }}</span>
        </div>
      </div>
    </div>

    <!-- Play Icon Overlay (appears on hover) -->
    <div class="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center rounded-lg z-20">
      <div class="bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-3 shadow-lg">
        <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2A1 1 0 0010 6v2.798l-5.445-3.63z" clip-rule="evenodd" />
        </svg>
      </div>
    </div>
  </button>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

const props = defineProps({
  episode: {
    type: Object,
    required: true
  },
  isCurrentEpisode: {
    type: Boolean,
    default: false
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  fallbackImage: {
    type: String,
    default: '/moviehub.png'
  }
})

defineEmits(['play'])

const handleImageError = (event) => {
  event.target.src = props.fallbackImage
}
</script>

<style scoped>
/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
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

/* Loading spinner */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
