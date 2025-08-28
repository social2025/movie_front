<template>
  <div class="w-full px-6 py-8">
    <!-- Page Header -->
    <div class="text-center mb-12">
      <h1
        class="text-4xl md:text-6xl font-bold mb-4 transition-colors duration-300"
        :class="
          themeStore.isDarkMode
            ? 'text-white bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent'
            : 'text-gray-900 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 bg-clip-text text-transparent'
        "
      >
        Browse Categories
      </h1>
      <p
        class="text-lg max-w-2xl mx-auto transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'"
      >
        Discover movies and TV shows by genre
      </p>
    </div>

    <!-- Search Bar for Categories -->
    <div class="max-w-md mx-auto mb-12">
      <div class="relative">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search categories..."
          class="w-full px-6 py-4 pl-12 rounded-2xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
          :class="
            themeStore.isDarkMode
              ? 'bg-white/10 border-white/20 text-white placeholder-gray-400'
              : 'bg-white/80 border-gray-200/50 text-gray-900 placeholder-gray-500'
          "
        />
        <svg
          class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300"
          :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-4.35-4.35M18 10.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
          />
        </svg>
      </div>
    </div>

    <!-- Categories Grid -->
    <div class="max-w-7xl mx-auto mb-16">
      <h2
        class="text-2xl md:text-3xl font-bold mb-8 transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
      >
        All Categories
      </h2>
      
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 justify-items-center">
        <CategoryCard
          v-for="category in filteredCategories"
          :key="category.id"
          :category="category"
          @click="navigateToCategory"
        />
      </div>
      
      <!-- Empty state for categories -->
      <div v-if="filteredCategories.length === 0 && searchQuery" class="text-center py-12">
        <div class="mb-4">
          <svg class="w-16 h-16 mx-auto opacity-50" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M18 10.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"/>
          </svg>
        </div>
        <h3 class="text-lg font-semibold mb-2" :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
          No categories found
        </h3>
        <p class="mb-4" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          Try adjusting your search terms
        </p>
        <button
          @click="searchQuery = ''"
          class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
        >
          Clear Search
        </button>
      </div>
    </div>

    <!-- Popular Categories Section -->
    <div class="max-w-7xl mx-auto">
      <h2
        class="text-2xl md:text-3xl font-bold mb-8 transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
      >
        Featured Collections
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <CategoryCard
          v-for="popular in filteredPopularCategories"
          :key="popular.id"
          :category="popular"
          card-size="large"
          @click="navigateToCategory"
        />
      </div>
      
      <!-- Empty state for popular categories -->
      <div v-if="filteredPopularCategories.length === 0 && searchQuery" class="text-center py-12">
        <p class="mb-4" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
          No featured collections match your search
        </p>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center py-12">
      <div
        class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"
      ></div>
      <p
        class="mt-4 transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'"
      >
        Loading categories...
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useMoviesStore } from '@/stores/movies'
import CategoryCard from '@/components/CategoryCard.vue'

const router = useRouter()
const themeStore = useThemeStore()
const moviesStore = useMoviesStore()
const searchQuery = ref('')

// Load categories and movies on component mount
onMounted(async () => {
  // Fetch categories if not already loaded
  if (moviesStore.categories.length === 0) {
    await moviesStore.fetchCategories()
  }
  
  // Fetch movies if not already loaded (needed for movie counts)
  if (moviesStore.movies.length === 0) {
    await moviesStore.fetchMovies()
  }
})

// Computed properties for filtering
const filteredCategories = computed(() => {
  if (!searchQuery.value) return moviesStore.allCategories
  return moviesStore.searchCategories(searchQuery.value)
})

// Create popular categories from the API data
const popularCategories = computed(() => {
  // Get categories with highest movie counts and add extra info
  return moviesStore.allCategories
    .filter(category => category.movieCount > 0)
    .sort((a, b) => b.movieCount - a.movieCount)
    .slice(0, 6)
    .map(category => ({
      ...category,
      description: `Discover amazing ${category.name.toLowerCase()} movies and shows`,
      bannerImage: `https://images.unsplash.com/photo-1489599263746-c5e02a1d4f64?w=600&h=300&fit=crop`,
      isTrending: category.movieCount > 10, // Mark as trending if many movies
    }))
})

const filteredPopularCategories = computed(() => {
  if (!searchQuery.value) return popularCategories.value
  return popularCategories.value.filter(category =>
    category.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// Loading state
const isLoading = computed(() => moviesStore.categoriesLoading || moviesStore.isLoading)

const navigateToCategory = (category) => {
  // Navigate to movies page with category filter
  router.push({
    path: '/movies',
    query: { category: category.name.toLowerCase() }
  })
}

const handleImageError = (event) => {
  event.target.src = '/moviehub.png' // Fallback image
}
</script>

<style scoped>
.category-card {
  min-height: 200px;
}

@media (max-width: 640px) {
  .category-card {
    min-height: 150px;
  }
}
</style>
