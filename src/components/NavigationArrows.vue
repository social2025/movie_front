<template>
  <div class="flex items-center space-x-2">
    <button 
      @click="scrollLeft"
      class="p-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-110"
      :class="themeStore.isDarkMode 
        ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' 
        : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white'"
      :disabled="!canScrollLeft">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>
    <button 
      @click="scrollRight"
      class="p-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-110"
      :class="themeStore.isDarkMode 
        ? 'bg-white/10 border-white/20 text-white hover:bg-white/20' 
        : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white'"
      :disabled="!canScrollRight">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Define props
const props = defineProps({
  canScrollLeft: {
    type: Boolean,
    default: false
  },
  canScrollRight: {
    type: Boolean,
    default: true
  }
})

// Define emits
const emit = defineEmits(['scroll-left', 'scroll-right'])

// Handle scroll actions
const scrollLeft = () => {
  emit('scroll-left')
}

const scrollRight = () => {
  emit('scroll-right')
}
</script>
