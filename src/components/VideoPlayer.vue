<template>
  <div class="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
    <!-- Main Video Player -->
    <div class="w-full h-full flex items-center justify-center">
      <div v-if="videoUrl" class="w-full h-full">
        <iframe 
          ref="videoIframe"
          :src="videoUrl"
          class="w-full h-full"
          frameborder="0"
          allowfullscreen
          webkitallowfullscreen
          mozallowfullscreen
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox allow-fullscreen"
          :title="videoTitle"
          @load="$emit('load')"
          @error="$emit('error', $event)">
        </iframe>
      </div>

      <!-- Video Loading State -->
      <VideoPlayerState
        v-else-if="isLoading"
        type="loading"
        :title="title"
        message="Loading video..." />

      <!-- Video Error State -->
      <VideoPlayerState
        v-else-if="error"
        type="error"
        :title="title"
        :message="error"
        @retry="$emit('retry')" />

      <!-- No Video Available -->
      <VideoPlayerState
        v-else
        type="no-video"
        :title="title"
        message="Video URL not found or invalid" />
    </div>

    <!-- Auto-play Next Episode Overlay -->
    <div v-if="showAutoPlay && nextEpisode" 
         class="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
      <div class="bg-gray-900/90 backdrop-blur-md rounded-xl p-8 max-w-md mx-4 text-center border border-gray-600 auto-play-overlay">
        <div class="mb-6">
          <h3 class="text-xl font-bold text-white mb-2">Episode Complete!</h3>
          <p class="text-gray-300 text-sm">Next episode will start automatically</p>
        </div>

        <div class="mb-6">
          <div class="text-6xl font-bold text-blue-400 mb-2 countdown-number">{{ autoPlayCountdown }}</div>
          <div class="w-full bg-gray-700 rounded-full h-2">
            <div class="bg-blue-500 h-2 rounded-full transition-all duration-1000" 
                 :style="{ width: `${(10 - autoPlayCountdown) * 10}%` }"></div>
          </div>
        </div>

        <div class="mb-6">
          <h4 class="text-lg font-semibold text-white mb-2">Up Next:</h4>
          <div class="text-left bg-gray-800/50 rounded-lg p-4 border border-gray-600">
            <div class="flex gap-3">
              <div class="w-16 h-12 bg-gray-700 rounded flex-shrink-0 flex items-center justify-center">
                <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-white truncate">
                  S{{ nextEpisode.season }}E{{ nextEpisode.number }}: {{ nextEpisode.title }}
                </p>
                <p class="text-xs text-gray-400 mt-1">{{ nextEpisode.duration || '45 min' }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="flex gap-3">
          <button @click="$emit('cancel-autoplay')"
                  class="flex-1 bg-gray-600/50 hover:bg-gray-600/70 text-white px-4 py-3 rounded-lg transition-all duration-300 font-medium">
            Cancel
          </button>
          <button @click="$emit('play-next')"
                  class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg transition-all duration-300 font-medium">
            Play Now
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VideoPlayerState from './VideoPlayerState.vue'

defineProps({
  videoUrl: {
    type: String,
    default: null
  },
  title: {
    type: String,
    required: true
  },
  videoTitle: {
    type: String,
    default: 'Video Player'
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: null
  },
  showAutoPlay: {
    type: Boolean,
    default: false
  },
  nextEpisode: {
    type: Object,
    default: null
  },
  autoPlayCountdown: {
    type: Number,
    default: 10
  }
})

defineEmits(['load', 'error', 'retry', 'play-next', 'cancel-autoplay'])

const videoIframe = ref(null)
</script>

<style scoped>
/* Video container */
.video-container {
  background: #000;
  position: relative;
  overflow: hidden;
}

/* Responsive iframe */
iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* Auto-play overlay animations */
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.auto-play-overlay {
  animation: slideUp 0.3s ease-out;
}

/* Pulse animation for countdown */
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.countdown-number {
  animation: pulse 1s ease-in-out infinite;
}
</style>
