<template>
  <div class="absolute inset-0 flex items-center justify-center text-white bg-black">
    <div class="text-center max-w-md mx-auto p-6">
      <!-- Loading State -->
      <template v-if="type === 'loading'">
        <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-red-500 mx-auto mb-4"></div>
        <p class="text-lg font-semibold">{{ message }}</p>
        <p class="text-sm text-gray-400 mt-2">{{ title }}</p>
      </template>

      <!-- Error State -->
      <template v-else-if="type === 'error'">
        <div class="bg-red-500/30 backdrop-blur-md border border-red-400/30 rounded-full p-6 mb-6 mx-auto w-fit shadow-lg">
          <svg class="w-12 h-12 text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold mb-3">Video Loading Error</h3>
        <p class="text-gray-300 mb-4 text-sm">{{ message }}</p>
        <button 
          v-if="showRetryButton"
          @click="$emit('retry')" 
          class="bg-red-500/30 backdrop-blur-md border border-red-400/30 hover:bg-red-500/50 text-white px-4 py-2 rounded-lg transition-all duration-300">
          Try Again
        </button>
      </template>

      <!-- No Video State -->
      <template v-else-if="type === 'no-video'">
        <div class="bg-gray-500/30 backdrop-blur-md border border-gray-400/30 rounded-full p-6 mb-6 mx-auto w-fit shadow-lg">
          <svg class="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2A1 1 0 0010 6v2.798l-5.445-3.63z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold mb-3">No Video Available</h3>
        <p class="text-gray-300 mb-4">{{ message }}</p>
      </template>

      <!-- Custom State -->
      <template v-else>
        <slot></slot>
      </template>
    </div>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) => ['loading', 'error', 'no-video', 'custom'].includes(value)
  },
  title: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    required: true
  },
  showRetryButton: {
    type: Boolean,
    default: true
  }
})

defineEmits(['retry'])
</script>

<style scoped>
/* Loading spinner */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
