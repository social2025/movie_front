<template>
  <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
       :class="themeStore.isDarkMode 
         ? 'bg-gray-800/30 border-gray-700/50' 
         : 'bg-white/30 border-gray-200/50'">
    <h3 class="text-lg font-semibold mb-4" 
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
      Quick Actions
    </h3>
    
    <div class="grid grid-cols-2 gap-3">
      <!-- Add Movie -->
      <button
        @click="$emit('action', 'add_movie')"
        class="p-4 rounded-lg border-2 border-dashed transition-all duration-300 hover:scale-105 group"
        :class="themeStore.isDarkMode 
          ? 'border-gray-600 hover:border-blue-500 hover:bg-blue-500/10' 
          : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'">
        <div class="text-center">
          <div class="w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center"
               :class="themeStore.isDarkMode ? 'bg-blue-600' : 'bg-blue-500'">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <p class="text-sm font-medium" 
             :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
            Add Movie
          </p>
        </div>
      </button>

      <!-- Add Episode -->
      <button
        @click="$emit('action', 'add_episode')"
        class="p-4 rounded-lg border-2 border-dashed transition-all duration-300 hover:scale-105 group"
        :class="themeStore.isDarkMode 
          ? 'border-gray-600 hover:border-green-500 hover:bg-green-500/10' 
          : 'border-gray-300 hover:border-green-500 hover:bg-green-50'">
        <div class="text-center">
          <div class="w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center"
               :class="themeStore.isDarkMode ? 'bg-green-600' : 'bg-green-500'">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v1a1 1 0 01-1 1v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a1 1 0 01-1-1V5a1 1 0 011-1h4z" />
            </svg>
          </div>
          <p class="text-sm font-medium" 
             :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
            Add Episode
          </p>
        </div>
      </button>

      <!-- View Users -->
      <button
        @click="$emit('action', 'view_users')"
        class="p-4 rounded-lg border-2 border-dashed transition-all duration-300 hover:scale-105 group"
        :class="themeStore.isDarkMode 
          ? 'border-gray-600 hover:border-purple-500 hover:bg-purple-500/10' 
          : 'border-gray-300 hover:border-purple-500 hover:bg-purple-50'">
        <div class="text-center">
          <div class="w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center"
               :class="themeStore.isDarkMode ? 'bg-purple-600' : 'bg-purple-500'">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <p class="text-sm font-medium" 
             :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
            View Users
          </p>
        </div>
      </button>

      <!-- Manage Categories -->
      <button
        @click="$emit('action', 'manage_categories')"
        class="p-4 rounded-lg border-2 border-dashed transition-all duration-300 hover:scale-105 group"
        :class="themeStore.isDarkMode 
          ? 'border-gray-600 hover:border-orange-500 hover:bg-orange-500/10' 
          : 'border-gray-300 hover:border-orange-500 hover:bg-orange-50'">
        <div class="text-center">
          <div class="w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center"
               :class="themeStore.isDarkMode ? 'bg-orange-600' : 'bg-orange-500'">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <p class="text-sm font-medium" 
             :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
            Categories
          </p>
        </div>
      </button>
    </div>

    <!-- Additional Actions -->
    <div class="mt-6 pt-6 border-t" :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'">
      <h4 class="text-sm font-medium mb-3" 
          :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
        System Actions
      </h4>
      <div class="space-y-2">
        <button
          class="w-full flex items-center justify-between p-3 rounded-lg transition-all duration-300"
          :class="themeStore.isDarkMode 
            ? 'text-gray-300 hover:bg-gray-700' 
            : 'text-gray-700 hover:bg-gray-100'">
          <div class="flex items-center">
            <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            <span class="text-sm">Export Data</span>
          </div>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button
          class="w-full flex items-center justify-between p-3 rounded-lg transition-all duration-300"
          :class="themeStore.isDarkMode 
            ? 'text-gray-300 hover:bg-gray-700' 
            : 'text-gray-700 hover:bg-gray-100'">
          <div class="flex items-center">
            <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span class="text-sm">View Analytics</span>
          </div>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button
          class="w-full flex items-center justify-between p-3 rounded-lg transition-all duration-300"
          :class="themeStore.isDarkMode 
            ? 'text-gray-300 hover:bg-gray-700' 
            : 'text-gray-700 hover:bg-gray-100'">
          <div class="flex items-center">
            <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="text-sm">System Settings</span>
          </div>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Emits
defineEmits(['action'])
</script>

<style scoped>
/* Quick action button animations */
@keyframes buttonPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.group:hover .action-icon {
  animation: buttonPulse 1s ease-in-out infinite;
}

/* Backdrop blur */
.backdrop-blur-md {
  backdrop-filter: blur(12px);
}
</style>
