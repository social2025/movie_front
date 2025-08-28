<template>
  <div class="min-h-screen w-full flex items-center justify-center px-4 py-8">
    <!-- Background Pattern -->
    <div class="fixed inset-0 -z-10">
      <div class="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-purple-500/10"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.1),transparent_60%)]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.1),transparent_60%)]"></div>
    </div>

    <!-- Signin Container -->
    <div class="w-full max-w-md">
      <!-- Logo Section -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-xl">
            <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>
        <h1 class="text-3xl font-bold mb-2 transition-colors duration-300"
            :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          Welcome Back
        </h1>
        <p class="text-lg transition-colors duration-300"
           :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          Sign in to continue to MovieHub
        </p>
      </div>

      <!-- Signin Form -->
      <div class="backdrop-blur-xl border rounded-3xl p-8 shadow-2xl transition-all duration-300"
           :class="themeStore.isDarkMode 
             ? 'bg-white/10 border-white/20 shadow-black/20' 
             : 'bg-white/80 border-white/30 shadow-gray-900/10'">
        
        <form @submit.prevent="handleSignin" class="space-y-6">
          <!-- Error Message -->
          <div
            v-if="errorMessage"
            class="p-4 rounded-xl border transition-all duration-300"
            :class="
              themeStore.isDarkMode
                ? 'bg-red-500/10 border-red-500/20 text-red-400'
                : 'bg-red-50 border-red-200 text-red-600'
            "
          >
            <div class="flex items-center space-x-2">
              <svg
                class="w-5 h-5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-sm">{{ errorMessage }}</span>
            </div>
          </div>

          <!-- Success Message -->
          <div
            v-if="successMessage"
            class="p-4 rounded-xl border transition-all duration-300"
            :class="
              themeStore.isDarkMode
                ? 'bg-green-500/10 border-green-500/20 text-green-400'
                : 'bg-green-50 border-green-200 text-green-600'
            "
          >
            <div class="flex items-center space-x-2">
              <svg
                class="w-5 h-5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-sm">{{ successMessage }}</span>
            </div>
          </div>

          <!-- Phone Number Field -->
          <div>
            <label for="phoneNumber" 
                   class="block text-sm font-medium mb-3 transition-colors duration-300"
                   :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
              Phone Number
            </label>
            <div class="relative">
              <input 
                id="phoneNumber"
                v-model="form.phoneNumber"
                type="tel" 
                required
                placeholder="Enter your phone number"
                class="w-full px-4 py-3 pl-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50"
                :class="themeStore.isDarkMode 
                  ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                  : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500'"
              />
              <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                   :class="themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'"
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
            </div>
          </div>

          <!-- Password Field -->
          <div>
            <label for="password" 
                   class="block text-sm font-medium mb-3 transition-colors duration-300"
                   :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
              Password
            </label>
            <div class="relative">
              <input 
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                required
                placeholder="Enter your password"
                class="w-full px-4 py-3 pl-12 pr-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50"
                :class="themeStore.isDarkMode 
                  ? 'bg-white/10 border-white/20 text-white placeholder-white/60' 
                  : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500'"
              />
              <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                   :class="themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'"
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              <button 
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-lg transition-all duration-200 hover:bg-white/10"
                :class="themeStore.isDarkMode ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-700'"
              >
                <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Remember Me & Forgot Password -->
          <div class="flex items-center justify-between">
            <label class="flex items-center space-x-2 cursor-pointer">
              <input 
                v-model="form.rememberMe"
                type="checkbox" 
                class="w-4 h-4 text-red-500 bg-transparent border-2 rounded focus:ring-red-500/50 transition-colors duration-200"
                :class="themeStore.isDarkMode ? 'border-white/30' : 'border-gray-400/50'"
              />
              <span class="text-sm transition-colors duration-300"
                    :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
                Remember me
              </span>
            </label>
            <router-link 
              to="/forgot-password"
              class="text-sm text-red-500 hover:text-red-400 transition-colors duration-200 font-medium"
            >
              Forgot password?
            </router-link>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit"
            :disabled="isLoading || !isFormValid"
            class="w-full py-3 px-6 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            <span v-if="!isLoading" class="flex items-center justify-center space-x-2">
              <span>Sign In</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </span>
            <span v-else class="flex items-center justify-center space-x-2">
              <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Signing In...</span>
            </span>
          </button>
        </form>

        <!-- Social Login -->
        <div class="mt-8">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t" 
                   :class="themeStore.isDarkMode ? 'border-white/20' : 'border-gray-300/50'"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-4 text-sm transition-colors duration-300"
                    :class="themeStore.isDarkMode 
                      ? 'bg-white/10 text-gray-300' 
                      : 'bg-white/80 text-gray-600'">
                Or continue with
              </span>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3">
            <button 
              @click="signInWithGoogle"
              class="flex items-center justify-center px-4 py-3 rounded-xl backdrop-blur-sm border transition-all duration-200 hover:scale-[1.02]"
              :class="themeStore.isDarkMode 
                ? 'bg-white/10 border-white/20 text-white hover:bg-white/15' 
                : 'bg-white/60 border-gray-300/50 text-gray-900 hover:bg-white/80'"
            >
              <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span class="text-sm font-medium">Google</span>
            </button>

            <button 
              @click="signInWithApple"
              class="flex items-center justify-center px-4 py-3 rounded-xl backdrop-blur-sm border transition-all duration-200 hover:scale-[1.02]"
              :class="themeStore.isDarkMode 
                ? 'bg-white/10 border-white/20 text-white hover:bg-white/15' 
                : 'bg-white/60 border-gray-300/50 text-gray-900 hover:bg-white/80'"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span class="text-sm font-medium">Apple</span>
            </button>
          </div>
        </div>

        <!-- Sign Up Link -->
        <div class="mt-8 text-center">
          <p class="text-sm transition-colors duration-300"
             :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
            Don't have an account?
            <router-link 
              to="/signup"
              class="font-medium text-red-500 hover:text-red-400 transition-colors duration-200 ml-1"
            >
              Sign up
            </router-link>
          </p>
        </div>
      </div>

      <!-- Security Notice -->
      <div class="mt-6 text-center">
        <p class="text-xs transition-colors duration-300"
           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
          By signing in, you agree to our 
          <router-link to="/terms" class="text-red-500 hover:text-red-400 transition-colors duration-200">
            Terms of Service
          </router-link>
          and
          <router-link to="/privacy" class="text-red-500 hover:text-red-400 transition-colors duration-200">
            Privacy Policy
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useAuthStore } from '@/stores/auth'
import { authAPI } from '@/utils/api'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()

// Form state
const form = ref({
  phoneNumber: '',
  password: '',
  rememberMe: false
})

const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// Form validation
const isFormValid = computed(() => {
  return form.value.phoneNumber && form.value.password
})

// Methods
const handleSignin = async () => {
  if (!isFormValid.value) return

  // Clear previous messages
  errorMessage.value = ''
  successMessage.value = ''
  isLoading.value = true
  
  try {
    // Prepare login data
    const loginData = {
      phoneNumber: form.value.phoneNumber,
      password: form.value.password
    }

    console.log('Login data:', loginData)

    // Use the API utility for login
    const data = await authAPI.login(loginData)
    
    console.log('Login response:', data)

    // Success - Extract token and user data from response
    const token = data.data?.token
    const username = data.data?.username
    
    if (token) {
      // Parse JWT token to get role information
      let userRole = 'CUSTOMER' // default
      let isAdminUser = false
      
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        userRole = payload.role || 'CUSTOMER'
        isAdminUser = userRole === 'ADMIN' || username === 'admin'
        
        console.log('JWT Payload:', payload)
        console.log('User Role:', userRole)
        console.log('Is Admin:', isAdminUser)
      } catch (jwtError) {
        console.warn('Could not parse JWT token:', jwtError)
        // Fallback to username check
        isAdminUser = username === 'admin'
      }
      
      // Use auth store to handle login (stores in secure cookies)
      authStore.login(token, {
        username: username,
        phoneNumber: form.value.phoneNumber,
        role: userRole,
        isAdmin: isAdminUser
      })
      
      console.log('User logged in successfully with token stored in cookies')
      console.log('Username:', username)
      console.log('Role:', userRole)
      
      successMessage.value = isAdminUser ? 'Admin login successful!' : 'Login successful!'

      // Wait a moment to show success message, then redirect
      setTimeout(() => {
        if (isAdminUser) {
          // Redirect admin users to admin dashboard
          router.push('/admin/dashboard')
        } else {
          // Redirect regular users to home page
          router.push('/')
        }
      }, 1500)
    } else {
      console.warn('No token received in login response')
      errorMessage.value = 'Login failed: No authentication token received'
    }
  } catch (error) {
    console.error('Login error:', error)

    // Handle different types of errors
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      errorMessage.value = 'Network error: Unable to connect to server. Please check if the server is running.'
    } else if (error.message.includes('Failed to fetch')) {
      errorMessage.value = 'Connection failed: Please check your internet connection and server status.'
    } else if (error.message.includes('401') || error.message.includes('Unauthorized')) {
      errorMessage.value = 'Invalid phone number or password. Please try again.'
    } else {
      errorMessage.value = error.message || 'Login failed. Please try again.'
    }
  } finally {
    isLoading.value = false
  }
}

const signInWithGoogle = () => {
  console.log('Sign in with Google')
  // Implement Google OAuth
}

const signInWithApple = () => {
  console.log('Sign in with Apple')
  // Implement Apple OAuth
}
</script>

<style scoped>
/* Custom styles for better glass morphism effect */
.backdrop-blur-xl {
  backdrop-filter: blur(20px);
}

/* Enhanced focus states */
input:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

/* Custom checkbox styling */
input[type="checkbox"]:checked {
  background-color: rgb(239 68 68);
  border-color: rgb(239 68 68);
}

/* Smooth transitions for all interactive elements */
* {
  transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Enhanced button hover effects */
button:hover {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* Mobile responsiveness */
@media (max-width: 640px) {
  .backdrop-blur-xl {
    backdrop-filter: blur(16px);
  }
}
</style>
