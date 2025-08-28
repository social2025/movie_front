<script setup>
import Navbar from './layout/Navbar.vue'
import Footer from './layout/Footer.vue'
import { onMounted, watch, computed } from 'vue'
import { useThemeStore } from './stores/theme.js'
import { useRoute } from 'vue-router'

const themeStore = useThemeStore()
const route = useRoute()

// Check if current route is an admin page
const isAdminPage = computed(() => {
  return route.path.startsWith('/admin/')
})

onMounted(() => {
  themeStore.initializeTheme()
})

// Watch for route changes and scroll to top
watch(
  () => route.path,
  () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    })
  }
)
</script>

<template>
  <div class="min-h-screen transition-all duration-300 flex flex-col" 
       :class="themeStore.isDarkMode 
         ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' 
         : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'">
    <!-- Background pattern for visual effect -->
    <div class="absolute inset-0 opacity-20">
      <div class="h-full w-full bg-gradient-to-r from-transparent via-white/5 to-transparent bg-repeat" 
           :style="themeStore.isDarkMode 
             ? 'background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px)'
             : 'background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px)'">
      </div>
    </div>
    
    <Navbar v-if="!isAdminPage" />
    
    <!-- Main content with proper top padding to account for fixed navbar -->
    <main class="relative z-10 flex-1" :class="!isAdminPage ? 'pt-16' : ''">
      <router-view />
    </main>

    <Footer v-if="!isAdminPage" />
  </div>
</template>

<style scoped></style>
