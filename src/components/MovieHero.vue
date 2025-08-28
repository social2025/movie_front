<template>
  <div class="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden">
    <!-- Background Image -->
    <div class="absolute inset-0">
      <img 
        :src="movie.thumbnailUrl || '/moviehub.png'"
        :alt="movie.title"
        class="w-full h-full object-cover"
        @error="handleImageError"
      />
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
    </div>

    <!-- Back Button -->
    <button 
      @click="$emit('goBack')"
      class="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white p-2 sm:p-3 rounded-full transition-all duration-300 shadow-lg">
      <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- Hero Content -->
    <div class="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-12">
      <div class="max-w-6xl mx-auto">
        <div class="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8">
          <!-- Poster -->
          <div class="flex-shrink-0 self-center sm:self-start">
            <img 
              :src="movie.posterUrl || '/moviehub.png'"
              :alt="movie.title"
              class="w-32 h-48 sm:w-40 sm:h-60 lg:w-48 lg:h-72 object-cover rounded-lg shadow-2xl mx-auto sm:mx-0"
              @error="handleImageError"
            />
          </div>

          <!-- Movie Info -->
          <div class="flex-1 text-white text-center sm:text-left">
            <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-2 sm:mb-4">{{ movie.title }}</h1>
            
            <!-- Movie Meta -->
            <MovieMeta :movie="movie" />
            

            <!-- Description -->
            <p class="text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-3xl leading-relaxed">
              {{ movie.description || 'No description available.' }}
            </p>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
              <button 
                @click="$emit('playMovie')"
                :disabled="watchButtonLoading"
                class="bg-red-500/30 backdrop-blur-md border border-red-400/30 hover:bg-red-500/50 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none">
                <svg v-if="!watchButtonLoading" class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                </svg>
                <div v-else class="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
                <span class="text-sm sm:text-base">
                  {{ watchButtonLoading 
                      ? 'Loading...' 
                      : (movie.type === 'tv' ? 'Watch Episode 1' : 'Watch Movie') 
                  }}
                </span>
              </button>
              
              <!-- Quick Watch Latest Episode (for TV shows) -->
              <button 
                v-if="movie.type === 'tv' && latestEpisode"
                @click="$emit('playEpisode', latestEpisode)"
                class="bg-blue-500/30 backdrop-blur-md border border-blue-400/30 hover:bg-blue-500/50 text-white px-4 sm:px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798l-5.445-3.63z" />
                </svg>
                <span class="text-xs sm:text-sm">Latest Episode</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MovieMeta from './MovieMeta.vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  },
  latestEpisode: {
    type: Object,
    default: null
  },
  watchButtonLoading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['goBack', 'playMovie', 'playEpisode'])

const handleImageError = (event) => {
  event.target.src = '/moviehub.png'
}
</script>

<style scoped>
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
</style>
