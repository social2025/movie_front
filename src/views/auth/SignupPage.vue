<template>
  <div class="min-h-screen w-full flex items-center justify-center px-4 py-8">
    <!-- Background Pattern -->
    <div class="fixed inset-0 -z-10">
      <div
        class="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"
      ></div>
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_60%)]"
      ></div>
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.1),transparent_60%)]"
      ></div>
    </div>

    <!-- Signup Container -->
    <div class="w-full max-w-md">
      <!-- Logo Section -->
      <div class="text-center mb-8">
        <div class="flex items-center justify-center mb-4">
          <div
            class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-xl"
          >
            <svg
              class="w-7 h-7 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
            </svg>
          </div>
        </div>
        <h1
          class="text-3xl font-bold mb-2 transition-colors duration-300"
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
        >
          Join MovieHub
        </h1>
        <p
          class="text-lg transition-colors duration-300"
          :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'"
        >
          Create your account and start exploring
        </p>
      </div>

      <!-- Signup Form -->
      <div
        class="backdrop-blur-xl border rounded-3xl p-8 shadow-2xl transition-all duration-300"
        :class="
          themeStore.isDarkMode
            ? 'bg-white/10 border-white/20 shadow-black/20'
            : 'bg-white/80 border-white/30 shadow-gray-900/10'
        "
      >
        <form @submit.prevent="handleSignup" class="space-y-6">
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

          <!-- Username Field -->
          <div>
            <label
              for="username"
              class="block text-sm font-medium mb-3 transition-colors duration-300"
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
            >
              Username
            </label>
            <div class="relative">
              <input
                id="username"
                v-model="form.username"
                type="text"
                required
                placeholder="Enter your username"
                class="w-full px-4 py-3 pl-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white placeholder-white/60'
                    : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500'
                "
              />
              <svg
                class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'
                "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          </div>

          <!-- Phone Number Field -->
          <div>
            <label
              for="phoneNumber"
              class="block text-sm font-medium mb-3 transition-colors duration-300"
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
            >
              Phone Number
            </label>
            <div class="relative">
              <input
                id="phoneNumber"
                v-model="form.phoneNumber"
                type="tel"
                required
                placeholder="Enter your phone number"
                class="w-full px-4 py-3 pl-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white placeholder-white/60'
                    : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500'
                "
              />
              <svg
                class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'
                "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
          </div>

          <!-- Password Field -->
          <div>
            <label
              for="password"
              class="block text-sm font-medium mb-3 transition-colors duration-300"
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
            >
              Password
            </label>
            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                required
                placeholder="Create a password"
                class="w-full px-4 py-3 pl-12 pr-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white placeholder-white/60'
                    : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500'
                "
              />
              <svg
                class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'
                "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-lg transition-all duration-200 hover:bg-white/10"
                :class="
                  themeStore.isDarkMode
                    ? 'text-white/60 hover:text-white'
                    : 'text-gray-500 hover:text-gray-700'
                "
              >
                <svg
                  v-if="showPassword"
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                  />
                </svg>
                <svg
                  v-else
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </button>
            </div>
            <!-- Password Strength Indicator -->
            <div class="mt-2 space-y-1">
              <div class="flex space-x-1">
                <div
                  class="h-1 flex-1 rounded-full transition-colors duration-300"
                  :class="
                    passwordStrength >= 1
                      ? 'bg-red-500'
                      : themeStore.isDarkMode
                      ? 'bg-white/20'
                      : 'bg-gray-300'
                  "
                ></div>
                <div
                  class="h-1 flex-1 rounded-full transition-colors duration-300"
                  :class="
                    passwordStrength >= 2
                      ? 'bg-orange-500'
                      : themeStore.isDarkMode
                      ? 'bg-white/20'
                      : 'bg-gray-300'
                  "
                ></div>
                <div
                  class="h-1 flex-1 rounded-full transition-colors duration-300"
                  :class="
                    passwordStrength >= 3
                      ? 'bg-yellow-500'
                      : themeStore.isDarkMode
                      ? 'bg-white/20'
                      : 'bg-gray-300'
                  "
                ></div>
                <div
                  class="h-1 flex-1 rounded-full transition-colors duration-300"
                  :class="
                    passwordStrength >= 4
                      ? 'bg-green-500'
                      : themeStore.isDarkMode
                      ? 'bg-white/20'
                      : 'bg-gray-300'
                  "
                ></div>
              </div>
              <p
                class="text-xs transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'
                "
              >
                {{ passwordStrengthText }}
              </p>
            </div>
          </div>

          <!-- Confirm Password Field -->
          <div>
            <label
              for="confirmPassword"
              class="block text-sm font-medium mb-3 transition-colors duration-300"
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
            >
              Confirm Password
            </label>
            <div class="relative">
              <input
                id="confirmPassword"
                v-model="form.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                required
                placeholder="Confirm your password"
                class="w-full px-4 py-3 pl-12 pr-12 rounded-xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"
                :class="[
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white placeholder-white/60'
                    : 'bg-white/60 border-gray-300/50 text-gray-900 placeholder-gray-500',
                  !passwordsMatch && form.confirmPassword
                    ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/50'
                    : '',
                ]"
              />
              <svg
                class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-white/60' : 'text-gray-500'
                "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <button
                type="button"
                @click="showConfirmPassword = !showConfirmPassword"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-lg transition-all duration-200 hover:bg-white/10"
                :class="
                  themeStore.isDarkMode
                    ? 'text-white/60 hover:text-white'
                    : 'text-gray-500 hover:text-gray-700'
                "
              >
                <svg
                  v-if="showConfirmPassword"
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                  />
                </svg>
                <svg
                  v-else
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </button>
            </div>
            <p
              v-if="!passwordsMatch && form.confirmPassword"
              class="mt-1 text-xs text-red-500"
            >
              Passwords do not match
            </p>
          </div>

          <!-- Terms & Marketing -->
          <div class="space-y-3">
            <label class="flex items-start space-x-3 cursor-pointer">
              <input
                v-model="form.agreeToTerms"
                type="checkbox"
                required
                class="w-4 h-4 mt-0.5 text-blue-500 bg-transparent border-2 rounded focus:ring-blue-500/50 transition-colors duration-200"
                :class="
                  themeStore.isDarkMode
                    ? 'border-white/30'
                    : 'border-gray-400/50'
                "
              />
              <span
                class="text-sm leading-5 transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'
                "
              >
                I agree to the
                <router-link
                  to="/terms"
                  class="text-blue-500 hover:text-blue-400 transition-colors duration-200"
                >
                  Terms of Service
                </router-link>
                and
                <router-link
                  to="/privacy"
                  class="text-blue-500 hover:text-blue-400 transition-colors duration-200"
                >
                  Privacy Policy
                </router-link>
              </span>
            </label>

            <label class="flex items-start space-x-3 cursor-pointer">
              <input
                v-model="form.subscribeToNewsletter"
                type="checkbox"
                class="w-4 h-4 mt-0.5 text-blue-500 bg-transparent border-2 rounded focus:ring-blue-500/50 transition-colors duration-200"
                :class="
                  themeStore.isDarkMode
                    ? 'border-white/30'
                    : 'border-gray-400/50'
                "
              />
              <span
                class="text-sm leading-5 transition-colors duration-300"
                :class="
                  themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'
                "
              >
                Subscribe to our newsletter for movie updates and exclusive
                content
              </span>
            </label>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isLoading || !isFormValid"
            class="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-medium rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            <span
              v-if="!isLoading"
              class="flex items-center justify-center space-x-2"
            >
              <span>Create Account</span>
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
            <span v-else class="flex items-center justify-center space-x-2">
              <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>Creating Account...</span>
            </span>
          </button>
        </form>

        <!-- Social Signup -->
        <div class="mt-8">
          <div class="relative">
            
            <div class="relative flex justify-center text-sm">
              <span
                class="px-4 text-sm transition-colors duration-300"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 rounded-xl text-gray-300'
                    : 'bg-white/80 rounded-xl  text-gray-600'
                "
              >
                Or sign up with
              </span>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3">
            <button
              @click="signUpWithGoogle"
              class="flex items-center justify-center px-4 py-3 rounded-xl backdrop-blur-sm border transition-all duration-200 hover:scale-[1.02]"
              :class="
                themeStore.isDarkMode
                  ? 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                  : 'bg-white/60 border-gray-300/50 text-gray-900 hover:bg-white/80'
              "
            >
              <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span class="text-sm font-medium">Google</span>
            </button>

            <button
              @click="signUpWithApple"
              class="flex items-center justify-center px-4 py-3 rounded-xl backdrop-blur-sm border transition-all duration-200 hover:scale-[1.02]"
              :class="
                themeStore.isDarkMode
                  ? 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                  : 'bg-white/60 border-gray-300/50 text-gray-900 hover:bg-white/80'
              "
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
                />
              </svg>
              <span class="text-sm font-medium">Apple</span>
            </button>
          </div>
        </div>

        <!-- Sign In Link -->
        <div class="mt-8 text-center">
          <p
            class="text-sm transition-colors duration-300"
            :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'"
          >
            Already have an account?
            <router-link
              to="/signin"
              class="font-medium text-blue-500 hover:text-blue-400 transition-colors duration-200 ml-1"
            >
              Sign in
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRouter } from "vue-router";
import { useThemeStore } from "@/stores/theme";
import { useAuthStore } from "@/stores/auth";
import { authAPI } from "@/utils/api";

const router = useRouter();
const themeStore = useThemeStore();
const authStore = useAuthStore();

// Form state
const form = ref({
  username: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  agreeToTerms: false,
  subscribeToNewsletter: false,
});

const showPassword = ref(false);
const showConfirmPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

// Password validation
const passwordStrength = computed(() => {
  const password = form.value.password;
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  return Math.min(strength, 4);
});

const passwordStrengthText = computed(() => {
  const texts = [
    "Very weak password",
    "Weak password",
    "Fair password",
    "Good password",
    "Strong password",
  ];
  return texts[passwordStrength.value] || "Enter a password";
});

const passwordsMatch = computed(() => {
  return form.value.password === form.value.confirmPassword;
});

const isFormValid = computed(() => {
  return (
    form.value.username &&
    form.value.phoneNumber &&
    form.value.password &&
    form.value.confirmPassword &&
    passwordsMatch.value &&
    passwordStrength.value >= 2 &&
    form.value.agreeToTerms
  );
});

// Methods
const handleSignup = async () => {
  if (!isFormValid.value) return;

  // Clear previous messages
  errorMessage.value = "";
  successMessage.value = "";
  isLoading.value = true;

  try {
    // Debug: Log the request data
    const requestData = {
      username: form.value.username,
      phoneNumber: form.value.phoneNumber,
      password: form.value.password,
    };
    console.log("Request data:", requestData);

    // Use the API utility for registration
    const data = await authAPI.register(requestData);
    
    console.log("Response data:", data);

    // Success - Extract token from response
    const token = data.data?.token;
    const returnedUsername = data.data?.username;
    if (token) {
      // Use auth store to handle login (stores in secure cookies)
      authStore.login(token, {
        username: returnedUsername || form.value.username, // Use returned username or fallback to form username
        phoneNumber: form.value.phoneNumber
      });
      
      console.log('User logged in successfully with token stored in cookies');
      console.log('Username:', returnedUsername || form.value.username);
    } else {
      console.warn('No token received in response');
    }
    
    successMessage.value = "Account created successfully!";
    console.log("Account created successfully:", data);

    // Wait a moment to show success message, then redirect to home page
    setTimeout(() => {
      router.push("/");
    }, 2000);
  } catch (error) {
    console.error("Signup error:", error);

    // Handle different types of errors
    if (error.name === "TypeError" && error.message.includes("fetch")) {
      errorMessage.value =
        "Network error: Unable to connect to server. Please check if the server is running.";
    } else if (error.message.includes("Failed to fetch")) {
      errorMessage.value =
        "Connection failed: Please check your internet connection and server status.";
    } else {
      errorMessage.value =
        error.message || "Registration failed. Please try again.";
    }
  } finally {
    isLoading.value = false;
  }
};

const signUpWithGoogle = () => {
  console.log("Sign up with Google");
  // Implement Google OAuth
};

const signUpWithApple = () => {
  console.log("Sign up with Apple");
  // Implement Apple OAuth
};

const testConnection = async () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  console.log("Testing connection to:", API_BASE_URL);

  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "OPTIONS",
    });
    console.log("OPTIONS request response:", response.status);
    successMessage.value = `Connection test: Server responded with status ${response.status}`;
  } catch (error) {
    console.error("Connection test failed:", error);
    errorMessage.value = `Connection test failed: ${error.message}`;
  }
};
</script>

<style scoped>
/* Custom styles for better glass morphism effect */
.backdrop-blur-xl {
  backdrop-filter: blur(20px);
}

/* Enhanced focus states */
input:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Custom checkbox styling */
input[type="checkbox"]:checked {
  background-color: rgb(59 130 246);
  border-color: rgb(59 130 246);
}

/* Smooth transitions for all interactive elements */
* {
  transition-property: background-color, border-color, color, fill, stroke,
    opacity, box-shadow, transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Enhanced button hover effects */
button:hover {
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* Password strength indicator animations */
.h-1 {
  transition: background-color 0.3s ease;
}

/* Mobile responsiveness */
@media (max-width: 640px) {
  .backdrop-blur-xl {
    backdrop-filter: blur(16px);
  }
}
</style>
