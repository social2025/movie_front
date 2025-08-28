<template>
  <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
       :class="themeStore.isDarkMode 
         ? 'bg-gray-800/30 border-gray-700/50' 
         : 'bg-white/30 border-gray-200/50'">
    
    <!-- Episodes Header -->
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-xl sm:text-2xl font-bold"
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Episodes
      </h3>
      
      <!-- Season Selector -->
      <select 
        :value="selectedSeason"
        @change="$emit('update:selectedSeason', parseInt($event.target.value))"
        class="px-4 py-2 rounded-lg border transition-all duration-300 backdrop-blur-md shadow-lg text-sm sm:text-base"
        :class="themeStore.isDarkMode 
          ? 'bg-gray-800/50 border-gray-600/50 text-white' 
          : 'bg-white/50 border-gray-300/50 text-gray-900'">
        <option v-for="season in availableSeasons" :key="season" :value="season">
          Season {{ season }}
        </option>
      </select>
    </div>

    <!-- Episodes Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
      <EpisodeCard
        v-for="episode in episodes" 
        :key="episode.id"
        :episode="episode"
        :is-current-episode="currentEpisode?.id === episode.id"
        :is-loading="loadingEpisodeId === episode.id"
        :fallback-image="fallbackImage"
        @play="$emit('playEpisode', episode)" />
    </div>

    <!-- No Episodes Message -->
    <div v-if="episodes.length === 0" class="text-center py-8">
      <div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-6 shadow-lg inline-block">
        <p :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          No episodes available for this season.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'
import EpisodeCard from './EpisodeCard.vue'

const themeStore = useThemeStore()

defineProps({
  episodes: {
    type: Array,
    required: true
  },
  availableSeasons: {
    type: Array,
    required: true
  },
  selectedSeason: {
    type: Number,
    required: true
  },
  currentEpisode: {
    type: Object,
    default: null
  },
  loadingEpisodeId: {
    type: [Number, String],
    default: null
  },
  fallbackImage: {
    type: String,
    default: '/moviehub.png'
  }
})

defineEmits(['update:selectedSeason', 'playEpisode'])
</script>
