<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold" 
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Movies Management
      </h1>
      <button 
        @click="showAddForm = true"
        class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add New Movie
      </button>
    </div>

    <!-- Search and Filters -->
    <div class="backdrop-blur-md rounded-xl p-6 shadow-lg border"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      <div class="flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" 
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search movies..."
              class="w-full pl-10 pr-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
            />
          </div>
        </div>
        
        <!-- Category Filter -->
        <select
          v-model="selectedCategory"
          class="px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-gray-900'">
          <option value="">All Categories</option>
          <option v-for="category in categories" :key="category.id" :value="category.name">
            {{ category.name }}
          </option>
        </select>

        <!-- Type Filter -->
        <select
          v-model="selectedType"
          class="px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-gray-900'">
          <option value="">All Types</option>
          <option value="movie">Movies</option>
          <option value="tv">TV Shows</option>
        </select>
      </div>
    </div>

    <!-- Movies Table -->
    <div class="backdrop-blur-md rounded-xl shadow-lg border overflow-hidden"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      
      <!-- Loading State -->
      <div v-if="isLoading" class="p-8 text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">Loading movies...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="p-8 text-center">
        <div class="text-red-500 mb-4">
          <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <p class="text-lg font-medium">{{ error }}</p>
        </div>
        <button @click="reloadData" 
                class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-200">
          Try Again
        </button>
      </div>

      <!-- Movies List -->
      <div v-else-if="filteredMovies.length > 0" class="overflow-x-auto">
        <table class="w-full">
          <thead class="border-b" :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Movie
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Category
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Type
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Rating
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y" :class="themeStore.isDarkMode ? 'divide-gray-700' : 'divide-gray-200'">
            <tr v-for="movie in paginatedMovies" :key="movie.id" 
                class="hover:bg-gray-50/20 transition-colors duration-200">
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <img 
                    :src="movie.thumbnailUrl || '/moviehub.png'" 
                    :alt="movie.title"
                    class="w-12 h-16 object-cover rounded mr-4"
                    @error="handleImageError"
                  />
                  <div>
                    <div class="font-medium" 
                         :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                      {{ movie.title }}
                    </div>
                    <div class="text-sm" 
                         :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                      {{ movie.year || 'N/A' }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      :class="getCategoryBadgeClass(movie.categoryName)">
                  {{ movie.categoryName || 'Uncategorized' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      :class="movie.type === 'tv' || movie.categoryName === 'TV Show' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'">
                  {{ movie.type === 'tv' || movie.categoryName === 'TV Show' ? 'TV Show' : 'Movie' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <svg class="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                    {{ movie.rating || 'N/A' }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="flex space-x-2">
                  <button 
                    @click="editMovie(movie)"
                    class="p-2 rounded-lg text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/20 transition-all duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button 
                    @click="deleteMovie(movie)"
                    class="p-2 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 transition-all duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-else class="p-12 text-center">
        <svg class="mx-auto h-12 w-12 mb-4" :class="themeStore.isDarkMode ? 'text-gray-600' : 'text-gray-400'" 
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 011 1v1a1 1 0 01-1 1v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a1 1 0 01-1-1V5a1 1 0 011-1h4z" />
        </svg>
        <p class="text-lg font-medium mb-2" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
          No movies found
        </p>
        <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-600'">
          {{ searchQuery || selectedCategory || selectedType 
             ? 'Try adjusting your search or filters' 
             : 'Get started by adding your first movie' }}
        </p>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="filteredMovies.length > itemsPerPage" 
         class="flex items-center justify-between">
      <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
        Showing {{ ((currentPage - 1) * itemsPerPage) + 1 }} to 
        {{ Math.min(currentPage * itemsPerPage, filteredMovies.length) }} of 
        {{ filteredMovies.length }} results
      </div>
      <div class="flex space-x-2">
        <button 
          @click="currentPage--"
          :disabled="currentPage === 1"
          class="px-4 py-2 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'">
          Previous
        </button>
        <button 
          @click="currentPage++"
          :disabled="currentPage === totalPages"
          class="px-4 py-2 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'">
          Next
        </button>
      </div>
    </div>

    <!-- Add/Edit Movie Modal -->
    <div v-if="showAddForm || editingMovie" 
         class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="backdrop-blur-md rounded-xl p-6 shadow-xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/90 border-gray-700/50' 
             : 'bg-white/90 border-gray-200/50'">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold" 
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
            {{ editingMovie ? 'Edit Movie' : 'Add New Movie' }}
          </h3>
          <button @click="closeForm" 
                  class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form @submit.prevent="saveMovie" class="space-y-4">
          <!-- Title -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Title *
            </label>
            <input
              v-model="formData.title"
              type="text"
              required
              class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
              placeholder="Enter movie title"
            />
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Description
            </label>
            <textarea
              v-model="formData.description"
              rows="3"
              class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
              placeholder="Enter movie description"
            ></textarea>
          </div>

          <!-- Year and Rating -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Rating
              </label>
              <input
                v-model="formData.rating"
                type="number"
                min="0"
                max="10"
                step="0.1"
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
                placeholder="8.5"
              />
            </div>
          </div>

          <!-- Category and Type -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Category
              </label>
              <select
                v-model="formData.categoryId"
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'">
                <option value="">Select Category</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">
                  {{ category.name }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Type
              </label>
              <select
                v-model="formData.type"
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'">
                <option value="movie">Movie</option>
                <option value="tv">TV Show</option>
              </select>
            </div>
          </div>

          <!-- Thumbnail Upload -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Thumbnail Image
            </label>
            <Upload
              :uploadedImageUrl="formData.thumbnailUrl"
              @update:uploadedImageUrl="formData.thumbnailUrl = $event"
            />
          </div>

          <!-- Poster Upload -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Poster Image (Small)
            </label>
            <Upload
              :uploadedImageUrl="formData.posterUrl"
              @update:uploadedImageUrl="formData.posterUrl = $event"
            />
          </div>

          <!-- Video URL -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Video URL
            </label>
            <input
              v-model="formData.videoUrl"
              type="url"
              class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
              placeholder="https://example.com/video.mp4"
            />
          </div>

          <!-- Status -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Status
            </label>
            <select
              v-model="formData.status"
              class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </form>
        
        <div class="flex justify-end space-x-3 mt-6">
          <button @click="closeForm" 
                  type="button"
                  class="px-4 py-2 text-sm rounded-lg border transition-all duration-200"
                  :class="themeStore.isDarkMode 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'">
            Cancel
          </button>
          <button @click="saveMovie"
                  type="button"
                  class="px-4 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-200">
            {{ editingMovie ? 'Update' : 'Create' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { adminAPI, categoriesAPI } from '@/utils/api'
import Upload from '@/components/Upload.vue'

const themeStore = useThemeStore()

// Reactive data
const movies = ref([])
const categories = ref([])
const isLoading = ref(true)
const searchQuery = ref('')
const selectedCategory = ref('')
const selectedType = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const showAddForm = ref(false)
const editingMovie = ref(null)
const error = ref('')
const isDeleting = ref(false)

// Form data for add/edit
const formData = ref({
  title: '',
  description: '',
  year: '',
  rating: '',
  thumbnailUrl: '',
  posterUrl: '',
  videoUrl: '',
  categoryId: '',
  type: 'movie',
  status: 'active'
})

// Watch for search/filter changes to reset pagination
watch([searchQuery, selectedCategory, selectedType], () => {
  currentPage.value = 1
})

// Computed properties
const filteredMovies = computed(() => {
  let filtered = movies.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(movie => 
      movie.title?.toLowerCase().includes(query) ||
      movie.description?.toLowerCase().includes(query)
    )
  }

  if (selectedCategory.value) {
    filtered = filtered.filter(movie => movie.categoryName === selectedCategory.value)
  }

  if (selectedType.value) {
    const isTV = selectedType.value === 'tv'
    filtered = filtered.filter(movie => 
      isTV ? (movie.type === 'tv' || movie.categoryName === 'TV Show')
           : (movie.type !== 'tv' && movie.categoryName !== 'TV Show')
    )
  }

  return filtered
})

const paginatedMovies = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredMovies.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredMovies.value.length / itemsPerPage.value)
})

// Methods
const loadMovies = async () => {
  try {
    isLoading.value = true
    error.value = ''
    console.log('Loading movies from admin API...')
    
    const response = await adminAPI.movies.getAll()
    console.log('Movies API response:', response)
    
    let moviesData = []
    
    // Handle different response structures
    if (Array.isArray(response)) {
      moviesData = response
    } else if (response && Array.isArray(response.data)) {
      moviesData = response.data
    } else if (response && response.data && Array.isArray(response.data.content)) {
      // Handle paginated response
      moviesData = response.data.content
    } else if (response && response.data && response.data.movies && Array.isArray(response.data.movies)) {
      // Handle response where movies are nested in data.movies
      moviesData = response.data.movies
    } else if (response && response.data && typeof response.data === 'object') {
      // Handle response where data is an object with possible array properties
      console.log('Data object structure:', Object.keys(response.data))
      
      // Try to find an array property that might contain movies
      const dataObj = response.data
      if (Array.isArray(dataObj.content)) {
        moviesData = dataObj.content
      } else if (Array.isArray(dataObj.movies)) {
        moviesData = dataObj.movies
      } else if (Array.isArray(dataObj.results)) {
        moviesData = dataObj.results
      } else if (Array.isArray(dataObj.list)) {
        moviesData = dataObj.list
      } else {
        // Log all properties to help debug
        console.log('Available properties in data object:', Object.keys(dataObj))
        console.log('Data object values:', dataObj)
        moviesData = []
      }
    } else {
      console.warn('Movies response is not in expected format:', response)
      moviesData = []
    }
    
    console.log('Processed movies data:', moviesData)
    movies.value = moviesData
    
  } catch (err) {
    console.error('Error loading movies:', err)
    error.value = 'Failed to load movies. Please check your admin permissions.'
    if (err.message.includes('401') || err.message.includes('403')) {
      error.value += ' You may need to log in again as an admin.'
    } else if (err.message.includes('500')) {
      error.value = 'Server error: The backend admin movies endpoint may not be working properly.'
    }
    movies.value = []
  } finally {
    isLoading.value = false
  }
}

const loadCategories = async () => {
  try {
    console.log('Loading categories...')
    const response = await categoriesAPI.getCategories()
    console.log('Categories API response:', response)
    
    let categoriesData = []
    
    // Handle different response structures
    if (Array.isArray(response)) {
      categoriesData = response
    } else if (response && Array.isArray(response.data)) {
      categoriesData = response.data
    } else if (response && response.content && Array.isArray(response.content)) {
      categoriesData = response.content
    } else {
      console.warn('Categories response is not in expected format:', response)
      categoriesData = []
    }
    
    console.log('Processed categories data:', categoriesData)
    categories.value = categoriesData
    
  } catch (err) {
    console.error('Error loading categories:', err)
    categories.value = []
  }
}

const getCategoryBadgeClass = (category) => {
  const classes = {
    'Action': 'bg-red-100 text-red-800',
    'Comedy': 'bg-yellow-100 text-yellow-800',
    'Drama': 'bg-purple-100 text-purple-800',
    'Horror': 'bg-gray-100 text-gray-800',
    'Sci-Fi': 'bg-blue-100 text-blue-800',
    'TV Show': 'bg-green-100 text-green-800',
    'Adventure': 'bg-indigo-100 text-indigo-800',
    'Romance': 'bg-pink-100 text-pink-800',
    'Thriller': 'bg-orange-100 text-orange-800'
  }
  return classes[category] || 'bg-gray-100 text-gray-800'
}

const handleImageError = (event) => {
  event.target.src = '/moviehub.png'
}

const editMovie = (movie) => {
  editingMovie.value = movie
  formData.value = {
    title: movie.title || '',
    description: movie.description || '',
    year: movie.year || '',
    rating: movie.rating || '',
    thumbnailUrl: movie.thumbnailUrl || '',
    posterUrl: movie.posterUrl || '',
    videoUrl: movie.videoUrl || '',
    categoryId: movie.categoryId || '',
    type: movie.type || 'movie',
    status: movie.status || 'active'
  }
}

const deleteMovie = async (movie) => {
  if (confirm(`Are you sure you want to delete "${movie.title}"?`)) {
    try {
      isDeleting.value = true
      await adminAPI.movies.delete(movie.id)
      
      // Remove from local array
      const index = movies.value.findIndex(m => m.id === movie.id)
      if (index > -1) {
        movies.value.splice(index, 1)
      }
      
      // Show success message
      alert('Movie deleted successfully!')
    } catch (err) {
      console.error('Error deleting movie:', err)
      alert('Failed to delete movie: ' + (err.message || 'Unknown error'))
    } finally {
      isDeleting.value = false
    }
  }
}

const saveMovie = async () => {
  try {
    if (!formData.value.title.trim()) {
      alert('Please enter a movie title')
      return
    }

    // Ensure rating is always a number (default 0 if missing/invalid)
    let ratingNum = parseFloat(formData.value.rating)
    if (isNaN(ratingNum) || ratingNum < 0) ratingNum = 0
    if (ratingNum > 10) ratingNum = 10

    const movieData = {
      ...formData.value,
      year: formData.value.year ? parseInt(formData.value.year) : null,
      rating: ratingNum
    }

    if (editingMovie.value) {
      // Update existing movie
      const response = await adminAPI.movies.update(editingMovie.value.id, movieData)
      
      // Update local array
      const index = movies.value.findIndex(m => m.id === editingMovie.value.id)
      if (index > -1) {
        movies.value[index] = { ...movies.value[index], ...response.data || response }
      }
      
      alert('Movie updated successfully!')
    } else {
      // Create new movie
      const response = await adminAPI.movies.create(movieData)
      
      // Add to local array
      movies.value.unshift(response.data || response)
      
      alert('Movie created successfully!')
    }
    
    closeForm()
  } catch (err) {
    console.error('Error saving movie:', err)
    alert('Failed to save movie: ' + (err.message || 'Unknown error'))
  }
}

const closeForm = () => {
  showAddForm.value = false
  editingMovie.value = null
  formData.value = {
    title: '',
    description: '',
    year: '',
    rating: '',
    thumbnailUrl: '',
    posterUrl: '',
    videoUrl: '',
    categoryId: '',
    type: 'movie',
    status: 'active'
  }
}

const reloadData = async () => {
  await Promise.all([loadMovies(), loadCategories()])
}

// Lifecycle
onMounted(() => {
  reloadData()
})
</script>
