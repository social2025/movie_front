<template>
  <div
    @click="$emit('click', category)"
    class="category-card group relative overflow-hidden rounded-2xl backdrop-blur-sm border transition-all duration-500 cursor-pointer hover:scale-105 shadow-lg hover:shadow-2xl"
    :class="[
      themeStore.isDarkMode
        ? 'border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30'
        : 'border-black/10 bg-black/5 hover:bg-black/10 hover:border-black/20',
      cardSize === 'large' ? 'h-64' : 'aspect-square'
    ]"
  >
    <!-- Background Image -->
    <div class="relative w-full h-full">
      <img
  :src="resolveImage(category.image || category.imageUrl)"
  :alt="category.name"
  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
  @error="handleImageError"
/>


      <!-- Gradient Overlay -->
      <div 
        :class="[
          'absolute inset-0 transition-opacity duration-300',
          cardSize === 'large' 
            ? 'bg-gradient-to-r from-black/80 via-black/40 to-transparent' 
            : 'bg-gradient-to-t from-black/80 via-black/30 to-transparent'
        ]"
      ></div>

      <!-- Hover Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

      <!-- Content -->
      <div 
        :class="[
          'absolute text-white transition-all duration-300',
          cardSize === 'large' 
            ? 'inset-0 flex flex-col justify-center p-6' 
            : 'bottom-0 left-0 right-0 p-4'
        ]"
      >
        <h3 
          :class="[
            'font-bold mb-2 transition-all duration-500 group-hover:text-red-300 drop-shadow-lg',
            cardSize === 'large' ? 'text-2xl mb-3' : 'text-base mb-1'
          ]"
        >
          {{ category.name }}
        </h3>

        <p 
          v-if="category.description && cardSize === 'large'"
          class="text-white/90 text-sm mb-4 line-clamp-2 drop-shadow-md"
        >
          {{ category.description }}
        </p>

        <div 
          :class="[
            'flex items-center gap-2 text-white/80',
            cardSize === 'large' ? 'text-sm' : 'text-xs'
          ]"
        >
          <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
          </svg>
          <span>{{ formatMovieCount(category.movieCount) }}</span>
        </div>
      </div>

      <!-- Play Icon Overlay -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
        <div class="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse group-hover:animate-none"
             :class="cardSize === 'large' ? 'p-4' : 'p-3'">
          <svg 
            :class="cardSize === 'large' ? 'w-8 h-8' : 'w-6 h-6'"
            class="text-white drop-shadow-lg" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M8 5v10l8-5-8-5z"/>
          </svg>
        </div>
      </div>

      <!-- Trending Badge -->
      <div 
        v-if="category.isTrending" 
        class="absolute top-3 left-3 bg-red-500/90 backdrop-blur-sm border border-red-400/50 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg"
      >
        🔥 Trending
      </div>

      <!-- New Badge -->
      <div 
        v-if="category.isNew" 
        class="absolute top-3 right-3 bg-green-500/90 backdrop-blur-sm border border-green-400/50 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg"
      >
        ✨ New
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

const props = defineProps({
  category: {
    type: Object,
    required: true
  },
  cardSize: {
    type: String,
    default: 'normal', // 'normal' or 'large'
    validator: (value) => ['normal', 'large'].includes(value)
  }
})

const emit = defineEmits(['click'])

// ✅ Handle missing or invalid images
const handleImageError = (event) => {
  event.target.src = '/moviehub.png'
}

// ✅ Resolve full image URL (support backend URLs or relative paths)
const resolveImage = (url) => {
  const img = url || props.category.categoryImageUrl
  if (!img) return '/moviehub.png'
  if (img.startsWith('http')) return img
  return `${import.meta.env.VITE_API_BASE_URL || ''}${img}`
}


// ✅ Format movie count (adds "movies" suffix)
const formatMovieCount = (count) => {
  if (count == null) return '0 movies'
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k movies`
  }
  return `${count} movie${count === 1 ? '' : 's'}`
}
</script>

<style scoped>
.category-card {
  min-height: 200px;
  max-width: 100%;
}

@media (max-width: 640px) {
  .category-card {
    min-height: 160px;
  }
}

@media (max-width: 480px) {
  .category-card {
    min-height: 140px;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.category-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border-radius: inherit;
  pointer-events: none;
  z-index: 1;
}

.category-card:hover {
  transform: translateY(-4px) scale(1.02);
}
</style>
