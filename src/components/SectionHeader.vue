<template>
  <div class="flex items-center space-x-4">
    <h2 class="text-2xl font-bold transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
      {{ title }}
    </h2>
    <ShowAllButton 
      :category="category" 
      @click="handleShowAllClick" />
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'
import ShowAllButton from '@/components/ShowAllButton.vue'

const themeStore = useThemeStore()

// Define props
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  }
})

// Define emits
const emit = defineEmits(['show-all-click'])

// Handle Show All button clicks
const handleShowAllClick = (category) => {
  emit('show-all-click', category)
}
</script>
