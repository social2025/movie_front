<template>
  <div class="mb-8 sm:mb-12">
    <h2 class="text-xl sm:text-2xl font-bold mb-4 sm:mb-6" 
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
      Episodes
    </h2>
    
    <!-- Episodes Loading -->
    <div v-if="loadingEpisodes" class="flex justify-center items-center py-8">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-6 shadow-lg">
        <div class="flex items-center">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
          <span class="ml-4" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
            Loading episodes...
          </span>
        </div>
      </div>
    </div>
    
    <!-- Episodes Error -->
    <div v-else-if="episodesError" class="text-center py-8">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-6 shadow-lg inline-block">
        <div class="text-red-400 mb-4">{{ episodesError }}</div>
        <button 
          @click="$emit('retry')"
          class="bg-red-500/30 backdrop-blur-md border border-red-400/30 hover:bg-red-500/50 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-lg">
          Retry
        </button>
      </div>
    </div>
    
    <!-- Episodes Content -->
    <div v-else-if="availableSeasons.length > 0">
      <!-- Season Selector -->
      <div class="mb-4 sm:mb-6">
        <select 
          :value="selectedSeason"
          @input="$emit('update:selectedSeason', $event.target.value)"
          class="w-full sm:w-auto px-3 sm:px-4 py-2 rounded-lg border transition-all duration-300 backdrop-blur-md shadow-lg text-sm sm:text-base"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-800/50 border-gray-600/50 text-white' 
            : 'bg-white/50 border-gray-300/50 text-gray-900'">
          <option v-for="season in availableSeasons" :key="season" :value="season">
            Season {{ season }}
          </option>
        </select>
      </div>

      <!-- Episodes Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
        <EpisodeCard
          v-for="episode in currentSeasonEpisodes" 
          :key="episode.id"
          :episode="episode"
          :fallback-image="fallbackImage"
          @play="$emit('playEpisode', episode)"
        />
      </div>
    </div>
    
    <!-- No Episodes Available -->
    <div v-else class="text-center py-8">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-6 shadow-lg inline-block">
        <p :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          No episodes available for this show.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'
import EpisodeCard from './EpisodeCard.vue'

const themeStore = useThemeStore()

const props = defineProps({
  loadingEpisodes: {
    type: Boolean,
    default: false
  },
  episodesError: {
    type: String,
    default: null
  },
  availableSeasons: {
    type: Array,
    default: () => []
  },
  selectedSeason: {
    type: Number,
    required: true
  },
  currentSeasonEpisodes: {
    type: Array,
    default: () => []
  },
  fallbackImage: {
    type: String,
    default: '/moviehub.png'
  }
})

defineEmits(['retry', 'update:selectedSeason', 'playEpisode'])
</script>
