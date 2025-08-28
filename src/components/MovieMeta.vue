<template>
  <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 mb-4 sm:mb-6 text-xs sm:text-sm md:text-base">
    <div class="flex items-center gap-2">
      <svg class="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span>{{ validRating }}</span>
    </div>
    
    <span class="px-2 py-1 sm:px-3 sm:py-1 bg-red-500/30 backdrop-blur-sm border border-red-400/30 rounded-full text-xs sm:text-sm text-white shadow-lg">
      {{ movie.quality || 'HD' }}
    </span>
    
    <span class="hidden sm:inline">{{ movie.year || movie.releaseYear || 'N/A' }}</span>
    
    <span class="px-2 py-1 sm:px-3 sm:py-1 bg-blue-500/30 backdrop-blur-sm border border-blue-400/30 rounded-full text-xs sm:text-sm text-white shadow-lg">
      {{ movie.categoryName || movie.genre || 'Unknown' }}
    </span>
    
    <span v-if="movie.type === 'tv' && movie.episodes" class="hidden md:inline">
      {{ movie.episodes }} Episodes
    </span>
    
    <span v-if="movie.duration" class="hidden md:inline">{{ movie.duration }}</span>
    
    <span v-if="movie.free" class="px-2 py-1 sm:px-3 sm:py-1 bg-green-500/30 backdrop-blur-sm border border-green-400/30 rounded-full text-xs sm:text-sm text-white shadow-lg">
      FREE
    </span>
  </div>
</template>

<script setup>
const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const validRating = typeof props.movie.rating === 'number' && !isNaN(props.movie.rating)
  ? props.movie.rating
  : 0;
</script>
