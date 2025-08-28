<template>
  <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
       :class="themeStore.isDarkMode 
         ? 'bg-gray-800/30 border-gray-700/50' 
         : 'bg-white/30 border-gray-200/50'">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold" 
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Recent Activity
      </h3>
      <button class="text-sm text-blue-500 hover:text-blue-600 transition-colors duration-300">
        View All
      </button>
    </div>
    
    <div class="space-y-4">
      <div v-for="activity in activities" :key="activity.id" 
           class="flex items-start space-x-3 p-3 rounded-lg transition-all duration-300"
           :class="themeStore.isDarkMode 
             ? 'hover:bg-gray-700/30' 
             : 'hover:bg-gray-100/50'">
        <!-- Activity Icon -->
        <div class="flex-shrink-0">
          <div class="w-8 h-8 rounded-full flex items-center justify-center"
               :class="getActivityIconBg(activity.type)">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="activity.type === 'movie_added'" 
                    stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              <path v-else-if="activity.type === 'episode_updated'" 
                    stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              <path v-else 
                    stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
        
        <!-- Activity Content -->
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium" 
             :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
            {{ activity.title }}
          </p>
          <div class="flex items-center mt-1">
            <p class="text-xs" 
               :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
              by {{ activity.user }}
            </p>
            <span class="mx-1 text-xs" 
                  :class="themeStore.isDarkMode ? 'text-gray-600' : 'text-gray-400'">
              •
            </span>
            <p class="text-xs" 
               :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
              {{ activity.time }}
            </p>
          </div>
        </div>
        
        <!-- Activity Menu -->
        <div class="flex-shrink-0">
          <button class="p-1 rounded-full transition-colors duration-300"
                  :class="themeStore.isDarkMode 
                    ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Show More Button -->
    <div class="mt-4 pt-4 border-t" :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'">
      <button class="w-full text-sm text-center py-2 rounded-lg transition-all duration-300"
              :class="themeStore.isDarkMode 
                ? 'text-gray-400 hover:text-white hover:bg-gray-700' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'">
        Load More Activities
      </button>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Props
defineProps({
  activities: {
    type: Array,
    default: () => []
  }
})

// Methods
const getActivityIconBg = (type) => {
  switch (type) {
    case 'movie_added':
      return 'bg-green-500'
    case 'episode_updated':
      return 'bg-blue-500'
    case 'user_registered':
      return 'bg-purple-500'
    default:
      return 'bg-gray-500'
  }
}
</script>

<style scoped>
/* Activity item animations */
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.activity-item {
  animation: slideInLeft 0.5s ease-out;
}

/* Stagger the animations */
.activity-item:nth-child(1) { animation-delay: 0.1s; }
.activity-item:nth-child(2) { animation-delay: 0.2s; }
.activity-item:nth-child(3) { animation-delay: 0.3s; }
</style>
