<template>
  <button 
    class="text-sm font-medium px-3 py-1 rounded-full transition-all duration-200 hover:scale-105"
    :class="themeStore.isDarkMode 
      ? 'text-red-400 bg-red-400/10 hover:bg-red-400/20 border border-red-400/20' 
      : 'text-red-600 bg-red-50 hover:bg-red-100 border border-red-200'"
    @click="handleClick">
    Show All
  </button>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Define props if needed (e.g., for category type)
const props = defineProps({
  category: {
    type: String,
    default: ''
  }
})

// Define emits
const emit = defineEmits(['click'])

// Handle click event
const handleClick = () => {
  emit('click', props.category)
}
</script>
