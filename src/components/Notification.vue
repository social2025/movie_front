<template>
  <Transition
    enter-active-class="notification-enter-active"
    leave-active-class="notification-leave-active"
    enter-from-class="notification-enter-from"
    leave-to-class="notification-leave-to">
    <div v-if="show" 
         class="fixed top-20 left-1/2 transform -translate-x-1/2 z-60 transition-all duration-300">
      <div class="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 rounded-lg px-6 py-3 shadow-lg max-w-md">
        <div class="flex items-center gap-3 text-white">
          <div class="flex-shrink-0">
            <component :is="iconComponent" class="w-5 h-5" :class="iconClass" />
          </div>
          <div class="flex-1">
            <p class="text-sm font-medium">{{ message }}</p>
            <p v-if="subtitle" class="text-xs text-gray-300 mt-1">{{ subtitle }}</p>
          </div>
          <button v-if="dismissible" @click="$emit('close')" class="flex-shrink-0 text-gray-300 hover:text-white transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  message: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: null
  },
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
  },
  dismissible: {
    type: Boolean,
    default: true
  },
  autoHide: {
    type: Boolean,
    default: true
  },
  duration: {
    type: Number,
    default: 3000
  }
})

defineEmits(['close'])

// Auto-hide functionality
if (props.autoHide && props.show) {
  setTimeout(() => {
    emit('close')
  }, props.duration)
}

// Icon configuration based on type
const iconComponent = computed(() => {
  switch (props.type) {
    case 'success':
      return 'CheckCircleIcon'
    case 'error':
      return 'XCircleIcon'
    case 'warning':
      return 'ExclamationTriangleIcon'
    case 'info':
    default:
      return 'PlayIcon'
  }
})

const iconClass = computed(() => {
  switch (props.type) {
    case 'success':
      return 'text-green-400'
    case 'error':
      return 'text-red-400'
    case 'warning':
      return 'text-yellow-400'
    case 'info':
    default:
      return 'text-blue-400'
  }
})

// Icon components (inline SVGs for simplicity)
const PlayIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2A1 1 0 0010 6v2.798l-5.445-3.63z" clip-rule="evenodd" />
    </svg>
  `
}

const CheckCircleIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
    </svg>
  `
}

const XCircleIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
    </svg>
  `
}

const ExclamationTriangleIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
    </svg>
  `
}
</script>

<style scoped>
/* Notification animations */
@keyframes slideInDown {
  from {
    transform: translate(-50%, -100%);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}

@keyframes slideOutUp {
  from {
    transform: translate(-50%, 0);
    opacity: 1;
  }
  to {
    transform: translate(-50%, -100%);
    opacity: 0;
  }
}

.notification-enter-active {
  animation: slideInDown 0.3s ease-out;
}

.notification-leave-active {
  animation: slideOutUp 0.3s ease-in;
}

.notification-enter-from,
.notification-leave-to {
  opacity: 0;
  transform: translate(-50%, -100%);
}
</style>
