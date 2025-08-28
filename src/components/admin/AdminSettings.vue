<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold" 
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Admin Settings
      </h1>
      <button 
        @click="saveSettings"
        :disabled="!hasChanges"
        class="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        Save Changes
      </button>
    </div>

    <!-- Settings Sections -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- General Settings -->
      <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/30 border-gray-700/50' 
             : 'bg-white/30 border-gray-200/50'">
        <h2 class="text-xl font-semibold mb-4" 
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          General Settings
        </h2>
        
        <div class="space-y-4">
          <!-- Site Name -->
          <div>
            <label class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Site Name
            </label>
            <input
              v-model="settings.siteName"
              type="text"
              class="w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'"
              placeholder="Enter site name"
            />
          </div>

          <!-- Site Description -->
          <div>
            <label class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Site Description
            </label>
            <textarea
              v-model="settings.siteDescription"
              rows="3"
              class="w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'"
              placeholder="Enter site description"
            ></textarea>
          </div>

          <!-- Maintenance Mode -->
          <div class="flex items-center justify-between">
            <div>
              <label class="block text-sm font-medium"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Maintenance Mode
              </label>
              <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                Enable to temporarily disable access to the site
              </p>
            </div>
            <button
              @click="settings.maintenanceMode = !settings.maintenanceMode"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                settings.maintenanceMode ? 'bg-red-600' : 'bg-gray-200 dark:bg-gray-700'
              ]">
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  settings.maintenanceMode ? 'translate-x-6' : 'translate-x-1'
                ]"
              ></span>
            </button>
          </div>
        </div>
      </div>

      <!-- User Settings -->
      <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/30 border-gray-700/50' 
             : 'bg-white/30 border-gray-200/50'">
        <h2 class="text-xl font-semibold mb-4" 
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          User Settings
        </h2>
        
        <div class="space-y-4">
          <!-- Allow Registration -->
          <div class="flex items-center justify-between">
            <div>
              <label class="block text-sm font-medium"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Allow User Registration
              </label>
              <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                Allow new users to register accounts
              </p>
            </div>
            <button
              @click="settings.allowRegistration = !settings.allowRegistration"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                settings.allowRegistration ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'
              ]">
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  settings.allowRegistration ? 'translate-x-6' : 'translate-x-1'
                ]"
              ></span>
            </button>
          </div>

          <!-- Email Verification -->
          <div class="flex items-center justify-between">
            <div>
              <label class="block text-sm font-medium"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Require Email Verification
              </label>
              <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                Users must verify their email before accessing the site
              </p>
            </div>
            <button
              @click="settings.requireEmailVerification = !settings.requireEmailVerification"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                settings.requireEmailVerification ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
              ]">
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  settings.requireEmailVerification ? 'translate-x-6' : 'translate-x-1'
                ]"
              ></span>
            </button>
          </div>

          <!-- Max Login Attempts -->
          <div>
            <label class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Max Login Attempts
            </label>
            <input
              v-model.number="settings.maxLoginAttempts"
              type="number"
              min="1"
              max="10"
              class="w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'"
            />
          </div>
        </div>
      </div>

      <!-- Content Settings -->
      <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/30 border-gray-700/50' 
             : 'bg-white/30 border-gray-200/50'">
        <h2 class="text-xl font-semibold mb-4" 
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          Content Settings
        </h2>
        
        <div class="space-y-4">
          <!-- Auto-approve Content -->
          <div class="flex items-center justify-between">
            <div>
              <label class="block text-sm font-medium"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Auto-approve New Content
              </label>
              <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                Automatically approve new movies and episodes
              </p>
            </div>
            <button
              @click="settings.autoApproveContent = !settings.autoApproveContent"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                settings.autoApproveContent ? 'bg-green-600' : 'bg-gray-200 dark:bg-gray-700'
              ]">
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  settings.autoApproveContent ? 'translate-x-6' : 'translate-x-1'
                ]"
              ></span>
            </button>
          </div>

          <!-- Content per page -->
          <div>
            <label class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Items per Page
            </label>
            <select
              v-model.number="settings.itemsPerPage"
              class="w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'">
              <option :value="10">10 items</option>
              <option :value="20">20 items</option>
              <option :value="50">50 items</option>
              <option :value="100">100 items</option>
            </select>
          </div>

          <!-- Default Video Quality -->
          <div>
            <label class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Default Video Quality
            </label>
            <select
              v-model="settings.defaultVideoQuality"
              class="w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'">
              <option value="auto">Auto</option>
              <option value="1080p">1080p</option>
              <option value="720p">720p</option>
              <option value="480p">480p</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Security Settings -->
      <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/30 border-gray-700/50' 
             : 'bg-white/30 border-gray-200/50'">
        <h2 class="text-xl font-semibold mb-4" 
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          Security Settings
        </h2>
        
        <div class="space-y-4">
          <!-- Two-Factor Authentication -->
          <div class="flex items-center justify-between">
            <div>
              <label class="block text-sm font-medium"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Require 2FA for Admins
              </label>
              <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                Force two-factor authentication for admin accounts
              </p>
            </div>
            <button
              @click="settings.requireAdminTwoFactor = !settings.requireAdminTwoFactor"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                settings.requireAdminTwoFactor ? 'bg-red-600' : 'bg-gray-200 dark:bg-gray-700'
              ]">
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  settings.requireAdminTwoFactor ? 'translate-x-6' : 'translate-x-1'
                ]"
              ></span>
            </button>
          </div>

          <!-- Session Timeout -->
          <div>
            <label class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Session Timeout (minutes)
            </label>
            <input
              v-model.number="settings.sessionTimeout"
              type="number"
              min="15"
              max="1440"
              class="w-full px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'"
            />
          </div>

          <!-- API Rate Limiting -->
          <div class="flex items-center justify-between">
            <div>
              <label class="block text-sm font-medium"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Enable API Rate Limiting
              </label>
              <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                Limit API requests to prevent abuse
              </p>
            </div>
            <button
              @click="settings.enableRateLimit = !settings.enableRateLimit"
              :class="[
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                settings.enableRateLimit ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
              ]">
              <span
                :class="[
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  settings.enableRateLimit ? 'translate-x-6' : 'translate-x-1'
                ]"
              ></span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- System Information -->
    <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      <h2 class="text-xl font-semibold mb-4" 
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        System Information
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="text-center">
          <div class="text-2xl font-bold" :class="themeStore.isDarkMode ? 'text-blue-400' : 'text-blue-600'">
            v2.1.0
          </div>
          <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
            App Version
          </div>
        </div>
        <div class="text-center">
          <div class="text-2xl font-bold" :class="themeStore.isDarkMode ? 'text-green-400' : 'text-green-600'">
            {{ systemInfo.uptime }}
          </div>
          <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
            Uptime
          </div>
        </div>
        <div class="text-center">
          <div class="text-2xl font-bold" :class="themeStore.isDarkMode ? 'text-purple-400' : 'text-purple-600'">
            {{ systemInfo.storage }}
          </div>
          <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
            Storage Used
          </div>
        </div>
      </div>
    </div>

    <!-- Success Message -->
    <div v-if="showSuccessMessage" 
         class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
      </svg>
      Settings saved successfully!
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// Reactive data
const originalSettings = ref({})
const showSuccessMessage = ref(false)

const settings = reactive({
  siteName: 'MovieHub',
  siteDescription: 'Your ultimate destination for movies and TV shows',
  maintenanceMode: false,
  allowRegistration: true,
  requireEmailVerification: false,
  maxLoginAttempts: 5,
  autoApproveContent: false,
  itemsPerPage: 20,
  defaultVideoQuality: 'auto',
  requireAdminTwoFactor: false,
  sessionTimeout: 480,
  enableRateLimit: true
})

const systemInfo = reactive({
  uptime: '2d 14h 32m',
  storage: '2.4 GB',
  version: '2.1.0'
})

// Computed properties
const hasChanges = computed(() => {
  return JSON.stringify(settings) !== JSON.stringify(originalSettings.value)
})

// Methods
const saveSettings = () => {
  // Here you would make an API call to save the settings
  console.log('Saving settings:', settings)
  
  // Update original settings to reflect saved state
  originalSettings.value = { ...settings }
  
  // Show success message
  showSuccessMessage.value = true
  setTimeout(() => {
    showSuccessMessage.value = false
  }, 3000)
}

const loadSettings = () => {
  // Here you would load settings from API
  // For now, just store current settings as original
  originalSettings.value = { ...settings }
}

// Lifecycle
onMounted(() => {
  loadSettings()
})
</script>
