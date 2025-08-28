<template>
  <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border transition-all duration-300 hover:shadow-xl hover:scale-105"
       :class="[
         themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50',
         getColorClasses()
       ]">
    <div class="flex items-center">
      <!-- Icon -->
      <div class="flex-shrink-0">
        <div class="w-12 h-12 rounded-lg flex items-center justify-center"
             :class="getIconBgClass()">
          <!-- Film Icon -->
          <svg v-if="icon === 'film'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v1a1 1 0 01-1 1v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a1 1 0 01-1-1V5a1 1 0 011-1h4z" />
          </svg>
          
          <!-- TV Icon -->
          <svg v-else-if="icon === 'tv'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          
          <!-- Play Icon -->
          <svg v-else-if="icon === 'play'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M9 10V9a1 1 0 011-1h4a1 1 0 011 1v1M9 10v5a1 1 0 001 1h4a1 1 0 001-1v-5" />
          </svg>
          
          <!-- Users Icon -->
          <svg v-else-if="icon === 'users'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
          
          <!-- Default Icon -->
          <svg v-else class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
      </div>
      
      <!-- Content -->
      <div class="ml-4 flex-1">
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium" 
             :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
            {{ title }}
          </p>
          <div class="text-xs font-medium px-2 py-1 rounded-full"
               :class="getChangeBadgeClass()">
            +12%
          </div>
        </div>
        <div class="flex items-baseline">
          <p class="text-2xl font-bold" 
             :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
            {{ formattedValue }}
          </p>
          <p class="ml-2 text-sm" 
             :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
            total
          </p>
        </div>
        
        <!-- Mini Chart/Progress -->
        <div class="mt-3">
          <div class="w-full bg-gray-200 rounded-full h-1.5" 
               :class="themeStore.isDarkMode ? 'bg-gray-700' : 'bg-gray-200'">
            <div class="h-1.5 rounded-full transition-all duration-1000"
                 :class="getProgressBarClass()"
                 :style="{ width: getProgressWidth() }">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Props
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    default: 0
  },
  icon: {
    type: String,
    default: 'chart'
  },
  color: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'green', 'purple', 'orange', 'red'].includes(value)
  }
})

// Computed
const formattedValue = computed(() => {
  // Handle undefined/null values
  if (props.value === undefined || props.value === null || props.value === '') {
    return '0'
  }
  
  const num = Number(props.value)
  
  // Handle NaN
  if (isNaN(num)) {
    return '0'
  }
  
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toLocaleString()
})

// Methods
const getColorClasses = () => {
  const baseClass = 'group cursor-pointer'
  switch (props.color) {
    case 'blue':
      return `${baseClass} hover:bg-blue-50/20`
    case 'green':
      return `${baseClass} hover:bg-green-50/20`
    case 'purple':
      return `${baseClass} hover:bg-purple-50/20`
    case 'orange':
      return `${baseClass} hover:bg-orange-50/20`
    case 'red':
      return `${baseClass} hover:bg-red-50/20`
    default:
      return `${baseClass} hover:bg-blue-50/20`
  }
}

const getIconBgClass = () => {
  switch (props.color) {
    case 'blue':
      return 'bg-gradient-to-br from-blue-500 to-blue-600'
    case 'green':
      return 'bg-gradient-to-br from-green-500 to-green-600'
    case 'purple':
      return 'bg-gradient-to-br from-purple-500 to-purple-600'
    case 'orange':
      return 'bg-gradient-to-br from-orange-500 to-orange-600'
    case 'red':
      return 'bg-gradient-to-br from-red-500 to-red-600'
    default:
      return 'bg-gradient-to-br from-blue-500 to-blue-600'
  }
}

const getChangeBadgeClass = () => {
  switch (props.color) {
    case 'blue':
      return 'bg-blue-100 text-blue-800'
    case 'green':
      return 'bg-green-100 text-green-800'
    case 'purple':
      return 'bg-purple-100 text-purple-800'
    case 'orange':
      return 'bg-orange-100 text-orange-800'
    case 'red':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-blue-100 text-blue-800'
  }
}

const getProgressBarClass = () => {
  switch (props.color) {
    case 'blue':
      return 'bg-gradient-to-r from-blue-500 to-blue-600'
    case 'green':
      return 'bg-gradient-to-r from-green-500 to-green-600'
    case 'purple':
      return 'bg-gradient-to-r from-purple-500 to-purple-600'
    case 'orange':
      return 'bg-gradient-to-r from-orange-500 to-orange-600'
    case 'red':
      return 'bg-gradient-to-r from-red-500 to-red-600'
    default:
      return 'bg-gradient-to-r from-blue-500 to-blue-600'
  }
}

const getProgressWidth = () => {
  // Mock progress based on value - in real app, this would be based on actual data
  const num = Number(props.value)
  if (num > 1000) return '95%'
  if (num > 500) return '75%'
  if (num > 100) return '60%'
  return '40%'
}
</script>

<style scoped>
/* Card animation */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stats-card {
  animation: slideInUp 0.6s ease-out;
}

/* Hover effects */
.group:hover .scale-on-hover {
  transform: scale(1.1);
}

/* Progress bar animation */
.progress-bar {
  animation: progressGrow 1.5s ease-out;
}

@keyframes progressGrow {
  from {
    width: 0%;
  }
}
</style>
