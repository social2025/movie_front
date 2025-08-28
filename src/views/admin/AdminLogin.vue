<template>
  <div class="min-h-screen flex items-center justify-center transition-colors duration-300"
       :class="themeStore.isDarkMode ? 'bg-gray-900' : 'bg-gray-50'">
    
    <div class="max-w-md w-full mx-4">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="flex justify-center mb-4">
          <div class="w-16 h-16 rounded-full flex items-center justify-center"
               :class="themeStore.isDarkMode ? 'bg-blue-600' : 'bg-blue-500'">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
        <h2 class="text-3xl font-bold"
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          Admin Login
        </h2>
        <p class="text-sm mt-2"
           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
          Access the MovieHub admin dashboard
        </p>
      </div>

      <!-- Login Form -->
      <div class="backdrop-blur-md rounded-xl p-8 shadow-lg border"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/30 border-gray-700/50' 
             : 'bg-white/30 border-gray-200/50'">
        
        <form @submit.prevent="handleLogin">
          <!-- Phone Number Field -->
          <div class="mb-6">
            <label for="phone" class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Phone Number
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                required
                class="w-full pl-10 pr-4 py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                :class="[
                  themeStore.isDarkMode 
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500',
                  errors.phone ? 'border-red-500' : 'border-gray-300'
                ]"
                placeholder="+1234567890" />
            </div>
            <p v-if="errors.phone" class="mt-1 text-sm text-red-500">{{ errors.phone }}</p>
          </div>

          <!-- Password Field -->
          <div class="mb-6">
            <label for="password" class="block text-sm font-medium mb-2"
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Password
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="w-full pl-10 pr-12 py-3 rounded-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                :class="[
                  themeStore.isDarkMode 
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500',
                  errors.password ? 'border-red-500' : 'border-gray-300'
                ]"
                placeholder="Enter your password" />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg v-if="!showPassword" class="h-5 w-5" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <svg v-else class="h-5 w-5" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              </button>
            </div>
            <p v-if="errors.password" class="mt-1 text-sm text-red-500">{{ errors.password }}</p>
          </div>

          <!-- Remember Me -->
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center">
              <input
                id="remember"
                v-model="form.remember"
                type="checkbox"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
              <label for="remember" class="ml-2 block text-sm"
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Remember me
              </label>
            </div>
          </div>

          <!-- Error Message -->
          <div v-if="loginError" class="mb-6 p-4 rounded-lg bg-red-100 border border-red-300">
            <p class="text-sm text-red-700">{{ loginError }}</p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isLoading"
            class="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            <div v-if="isLoading" class="flex items-center justify-center">
              <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Signing in...
            </div>
            <span v-else>Sign In</span>
          </button>
        </form>

        <!-- Back to Main Site -->
        <div class="mt-6 text-center">
          <router-link
            to="/"
            class="text-sm text-blue-500 hover:text-blue-600 transition-colors duration-300">
            ← Back to MovieHub
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useAuthStore } from '@/stores/auth'
import { authAPI } from '@/utils/api'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Reactive data
const isLoading = ref(false)
const showPassword = ref(false)
const loginError = ref('')

const form = reactive({
  phone: '',
  password: '',
  remember: false
})

const errors = reactive({
  phone: '',
  password: ''
})

// Methods
const validateForm = () => {
  errors.phone = ''
  errors.password = ''
  
  if (!form.phone) {
    errors.phone = 'Phone number is required'
    return false
  }
  
  // Basic phone number validation (check if it contains only digits, +, -, spaces, parentheses)
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/
  if (!phoneRegex.test(form.phone.replace(/\s/g, ''))) {
    errors.phone = 'Please enter a valid phone number'
    return false
  }
  
  if (!form.password) {
    errors.password = 'Password is required'
    return false
  }
  
  if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    return false
  }
  
  return true
}

const handleLogin = async () => {
  if (!validateForm()) return
  
  isLoading.value = true
  loginError.value = ''
  
  try {
    // Make API call to login endpoint
    const response = await authAPI.login({
      phoneNumber: form.phone,
      password: form.password
    })
    
    // Check if response is successful
    if (response.status === "200" && response.data) {
      const { token, username } = response.data
      
      // Parse JWT token to get role information
      let userRole = 'CUSTOMER' // default
      let isAdminUser = false
      
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        userRole = payload.role || 'CUSTOMER'
        isAdminUser = userRole === 'ADMIN' || username === 'admin'
      } catch (jwtError) {
        console.warn('Could not parse JWT token:', jwtError)
        // Check if username indicates admin
        isAdminUser = username === 'admin'
      }
      
      // Only allow admin users to access admin dashboard
      if (!isAdminUser) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      // Set user in auth store
      authStore.login(token, {
        username: username,
        phoneNumber: form.phone,
        role: userRole,
        isAdmin: isAdminUser
      })
      
      // Redirect to admin dashboard
      router.push('/admin/dashboard')
    } else {
      throw new Error('Invalid response format')
    }
  } catch (error) {
    // Handle different types of errors
    if (error.message.includes('Access denied')) {
      loginError.value = 'Access denied. Admin privileges required.'
    } else if (error.message.includes('401') || error.message.includes('Unauthorized')) {
      loginError.value = 'Invalid phone number or password. Please try again.'
    } else if (error.message.includes('Network')) {
      loginError.value = 'Network error. Please check your connection and try again.'
    } else {
      loginError.value = error.message || 'Login failed. Please try again.'
    }
    console.error('Login error:', error)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* Additional styles for the admin login */
.backdrop-blur-md {
  backdrop-filter: blur(12px);
}

/* Animation for the form */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.admin-login {
  animation: fadeInUp 0.6s ease-out;
}
</style>
