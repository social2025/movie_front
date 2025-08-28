<template>
  <div class="w-full px-4 py-4">
    <!-- Page Header -->
    <div class="text-center mb-6">
      <h1
        class="text-4xl md:text-6xl font-bold mb-4 transition-colors duration-300"
        :class="
          themeStore.isDarkMode
            ? 'text-white bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent'
            : 'text-gray-900 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500 bg-clip-text text-transparent'
        "
      >
        Discover Movies
      </h1>
      <p
        class="text-lg transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'"
      >
        Search and explore thousands of movies and TV shows
      </p>
    </div>

    <!-- Search and Filters Section -->
    <div class="mb-6">
      <!-- Search Bar -->
      <div class="mb-6">
        <div class="relative max-w-2xl mx-auto">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search movies, TV shows, actors..."
            class="w-full px-6 py-4 pl-12 rounded-2xl backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
            :class="
              themeStore.isDarkMode
                ? 'bg-white/10 border-white/20 text-white placeholder-gray-400'
                : 'bg-white/80 border-gray-200/50 text-gray-900 placeholder-gray-500'
            "
            @input="handleSearch"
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
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <!-- Filter Toggles -->
      <div class="flex flex-wrap justify-center gap-4 mb-6">
        <!-- View Mode Toggle -->
        <div class="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border"
             :class="themeStore.isDarkMode
               ? 'bg-white/10 border-white/20'
               : 'bg-white/80 border-gray-200/50'">
          <button
            @click="viewMode = 'grid'"
            :class="[
              'p-1 rounded transition-all duration-200',
              viewMode === 'grid'
                ? 'bg-red-500 text-white'
                : themeStore.isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            ]"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
            </svg>
          </button>
          <button
            @click="viewMode = 'list'"
            :class="[
              'p-1 rounded transition-all duration-200',
              viewMode === 'list'
                ? 'bg-red-500 text-white'
                : themeStore.isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            ]"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 4h18v2H3V4zm0 7h18v2H3v-2zm0 7h18v2H3v-2z"/>
            </svg>
          </button>
        </div>

        <button
          @click="toggleFilters"
          class="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-105"
          :class="
            themeStore.isDarkMode
              ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white'
          "
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          Filters
        </button>

        <button
          @click="sortBy = 'popularity'"
          :class="[
            'px-4 py-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-105',
            sortBy === 'popularity'
              ? themeStore.isDarkMode
                ? 'bg-red-400/20 border-red-400/40 text-red-400'
                : 'bg-red-50 border-red-200 text-red-600'
              : themeStore.isDarkMode
              ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white',
          ]"
        >
          Popular
        </button>

        <button
          @click="sortBy = 'rating'"
          :class="[
            'px-4 py-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-105',
            sortBy === 'rating'
              ? themeStore.isDarkMode
                ? 'bg-red-400/20 border-red-400/40 text-red-400'
                : 'bg-red-50 border-red-200 text-red-600'
              : themeStore.isDarkMode
              ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white',
          ]"
        >
          Top Rated
        </button>

        <button
          @click="sortBy = 'year'"
          :class="[
            'px-4 py-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-105',
            sortBy === 'year'
              ? themeStore.isDarkMode
                ? 'bg-red-400/20 border-red-400/40 text-red-400'
                : 'bg-red-50 border-red-200 text-red-600'
              : themeStore.isDarkMode
              ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white',
          ]"
        >
          Latest
        </button>
      </div>

      <!-- Advanced Filters Panel -->
      <div v-if="showFilters" class="max-w-4xl mx-auto">
        <div
          class="backdrop-blur-sm border rounded-2xl p-6 transition-all duration-300"
          :class="
            themeStore.isDarkMode
              ? 'bg-white/10 border-white/20'
              : 'bg-white/80 border-gray-200/50'
          "
        >
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Genre Filter -->
            <div>
              <label
                class="block text-sm font-medium mb-3 transition-colors duration-300"
                :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
              >
                Genre
              </label>
              <select
                v-model="selectedGenre"
                class="w-full px-3 py-2 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/80 border-gray-200/50 text-gray-900'
                "
              >
                <option value="">All Genres</option>
                <option
                  v-for="genre in genreOptions"
                  :key="genre"
                  :value="genre"
                >
                  {{ genre }}
                </option>
              </select>
            </div>

            <!-- Year Filter -->
            <div>
              <label
                class="block text-sm font-medium mb-3 transition-colors duration-300"
                :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
              >
                Year
              </label>
              <select
                v-model="selectedYear"
                class="w-full px-3 py-2 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/80 border-gray-200/50 text-gray-900'
                "
              >
                <option value="">All Years</option>
                <option v-for="year in yearOptions" :key="year" :value="year">
                  {{ year }}
                </option>
              </select>
            </div>

            <!-- Rating Filter -->
            <div>
              <label
                class="block text-sm font-medium mb-3 transition-colors duration-300"
                :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
              >
                Minimum Rating
              </label>
              <select
                v-model="minRating"
                class="w-full px-3 py-2 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/80 border-gray-200/50 text-gray-900'
                "
              >
                <option value="">Any Rating</option>
                <option value="9.0">9.0+</option>
                <option value="8.0">8.0+</option>
                <option value="7.0">7.0+</option>
                <option value="6.0">6.0+</option>
                <option value="5.0">5.0+</option>
              </select>
            </div>

            <!-- Type Filter -->
            <div>
              <label
                class="block text-sm font-medium mb-3 transition-colors duration-300"
                :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
              >
                Type
              </label>
              <select
                v-model="selectedType"
                class="w-full px-3 py-2 rounded-lg backdrop-blur-sm border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                :class="
                  themeStore.isDarkMode
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/80 border-gray-200/50 text-gray-900'
                "
              >
                <option value="">Movies & TV Shows</option>
                <option value="movie">Movies Only</option>
                <option value="tv">TV Shows Only</option>
              </select>
            </div>
          </div>

          <!-- Clear Filters Button -->
          <div class="mt-6 text-center">
            <button
              @click="clearFilters"
              class="px-6 py-2 rounded-full backdrop-blur-sm border transition-all duration-200 hover:scale-105"
              :class="
                themeStore.isDarkMode
                  ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white'
              "
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Results Section -->
    <div class="mb-6 w-full">
      

      <!-- Movies Grid -->
      <div
        v-if="viewMode === 'grid'"
        :key="`grid-${currentPage}-${searchQuery}-${selectedGenre}-${selectedYear}-${minRating}-${selectedType}-${sortBy}`"
        class="w-full"
      >
        <!-- Screens >= 1178px: Desktop Grid with MovieCard -->
        <div v-if="screenWidth >= 1178" class="max-w-7xl mx-auto">
          <div class="grid grid-cols-3 gap-4 lg:gap-6">
            <MovieCard
              v-for="movie in paginatedMovies"
              :key="movie.id"
              :movie="movie"
              @play="handlePlayMovie"
              @show-details="handleShowDetails"
              @favorite-toggled="handleFavoriteToggled"
              @watchlist-toggled="handleWatchlistToggled"
            />
          </div>
        </div>

        <!-- Screens < 1178px: Flex Layout with MovieCardMobile -->
        <div v-else class="max-w-4xl mx-auto">
          <div class="flex flex-wrap gap-3 justify-center">
            <MovieCardMobile
              v-for="movie in paginatedMovies"
              :key="movie.id"
              :movie="movie"
              @play="handlePlayMovie"
              @show-details="handleShowDetails"
              @favorite-toggled="handleFavoriteToggled"
              @watchlist-toggled="handleWatchlistToggled"
            />
          </div>
        </div>
      </div>

      <!-- Movies List View -->
      <div v-else class="max-w-4xl mx-auto space-y-4">
        <div
          v-for="movie in paginatedMovies"
          :key="movie.id"
          class="flex gap-4 p-4 backdrop-blur-sm border rounded-xl transition-all duration-300 hover:scale-[1.02]"
          :class="
            themeStore.isDarkMode
              ? 'bg-white/10 border-white/20 hover:bg-white/15'
              : 'bg-white/80 border-gray-200/50 hover:bg-white'
          "
        >
          <img
            :src="movie.poster"
            :alt="movie.title"
            class="w-20 h-28 sm:w-24 sm:h-36 object-cover rounded-lg flex-shrink-0"
          />
          <div class="flex-1 min-w-0">
            <h3
              class="text-lg sm:text-xl font-bold mb-2 transition-colors duration-300 truncate"
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
            >
              {{ movie.title }}
            </h3>
            <p
              class="text-sm mb-2 transition-colors duration-300"
              :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'"
            >
              {{ movie.year }} • {{ movie.genre }} • {{ movie.duration }}
            </p>
            <p
              class="text-sm mb-4 transition-colors duration-300 line-clamp-2"
              :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'"
            >
              {{ movie.description }}
            </p>
            <div class="flex items-center justify-between">
              <span class="flex items-center gap-1">
                <svg
                  class="w-4 h-4 text-yellow-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <span class="text-sm font-medium">{{ movie.rating }}</span>
              </span>
              <button
                class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm transition-colors duration-200 flex-shrink-0"
              >
                Watch Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div
      v-if="totalPages > 1"
      class="flex justify-center items-center gap-2 mb-4"
    >
      <button
        @click="currentPage--"
        :disabled="currentPage === 1"
        class="px-4 py-2 rounded-lg backdrop-blur-sm border transition-all duration-200 disabled:opacity-50"
        :class="
          themeStore.isDarkMode
            ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white'
        "
      >
        Previous
      </button>

      <span
        class="px-4 py-2 transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
      >
        Page {{ currentPage }} of {{ totalPages }}
      </span>

      <button
        @click="currentPage++"
        :disabled="currentPage === totalPages"
        class="px-4 py-2 rounded-lg backdrop-blur-sm border transition-all duration-200 disabled:opacity-50"
        :class="
          themeStore.isDarkMode
            ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            : 'bg-white/80 border-gray-200/50 text-gray-700 hover:bg-white'
        "
      >
        Next
      </button>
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
        Loading movies...
      </p>
    </div>

    <!-- No Results -->
    <div v-else-if="filteredMovies.length === 0" class="text-center py-12">
      <svg
        class="w-16 h-16 mx-auto mb-4 transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <h3
        class="text-xl font-semibold mb-2 transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'"
      >
        No movies found
      </h3>
      <p
        class="transition-colors duration-300"
        :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'"
      >
        Try adjusting your search or filters
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useThemeStore } from "@/stores/theme";
import { useMoviesStore } from "@/stores/movies";
import MovieCard from "@/components/MovieCard.vue";
import MovieCardMobile from "@/components/MovieCardMobile.vue";

const themeStore = useThemeStore();
const moviesStore = useMoviesStore();
const route = useRoute();
const router = useRouter();

// Search and filter state
const searchQuery = ref("");
const sortBy = ref("popularity");
const showFilters = ref(false);
const selectedGenre = ref("");
const selectedYear = ref("");
const minRating = ref("");
const selectedType = ref("");
const viewMode = ref("grid");

// Loading state from store
const isLoading = computed(() => moviesStore.isLoading);

// Screen width for responsive grid
const screenWidth = ref(window.innerWidth);

// Pagination
const currentPage = ref(1);
const itemsPerPage = 20;

// Computed properties
const filteredMovies = computed(() => {
  return moviesStore.filterMovies({
    search: searchQuery.value,
    genre: selectedGenre.value,
    year: selectedYear.value,
    minRating: minRating.value,
    type: selectedType.value,
    sortBy: sortBy.value,
  });
});

// Get filter options from store
const genreOptions = computed(() => moviesStore.uniqueGenres);
const yearOptions = computed(() => moviesStore.uniqueYears);

const totalPages = computed(() => {
  return Math.ceil(filteredMovies.value.length / itemsPerPage);
});

const paginatedMovies = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredMovies.value.slice(start, end);
});

// Methods
const toggleFilters = () => {
  showFilters.value = !showFilters.value;
};

const clearFilters = () => {
  selectedGenre.value = "";
  selectedYear.value = "";
  minRating.value = "";
  selectedType.value = "";
  searchQuery.value = "";
  currentPage.value = 1;
};

const handleSearch = () => {
  currentPage.value = 1; // Reset to first page when searching
};

// Watch for filter changes to reset pagination
watch([selectedGenre, selectedYear, minRating, selectedType, sortBy], () => {
  currentPage.value = 1;
});

// Watch for route changes to handle category filtering
watch(() => route.query.category, (newCategory) => {
  if (newCategory) {
    selectedGenre.value = newCategory;
    currentPage.value = 1;
  }
});

// Event handlers for MovieCard interactions
const handlePlayMovie = (movie) => {
  console.log("Playing movie:", movie.title);
  // Navigate to watch page to play the movie/show with page reload
  const watchUrl = `/watch/${movie.id}`
  window.location.href = watchUrl
};

const handleShowDetails = (movie) => {
  console.log("Showing details for:", movie.title);
  // Navigate to movie detail page
  router.push(`/movie/${movie.id}`)
};

const handleFavoriteToggled = async ({ movie, isFavorite }) => {
  console.log(
    `${movie.title} ${isFavorite ? "added to" : "removed from"} favorites`
  );
  
  // Use API method for authenticated users, fallback to local for others
  try {
    await moviesStore.toggleFavoriteAPI(movie.id);
  } catch (error) {
    // Fallback to local toggle if API fails
    moviesStore.toggleFavorite(movie.id);
  }
};

const handleWatchlistToggled = async ({ movie, isInWatchlist }) => {
  console.log(
    `${movie.title} ${isInWatchlist ? "added to" : "removed from"} watchlist`
  );
  
  // Use API method for authenticated users, fallback to local for others
  try {
    await moviesStore.toggleWatchlistAPI(movie.id);
  } catch (error) {
    // Fallback to local toggle if API fails
    moviesStore.toggleWatchlist(movie.id);
  }
};

// Initialize
onMounted(async () => {
  // Handle category filtering from URL parameters
  if (route.query.category) {
    selectedGenre.value = route.query.category;
  }
  
  // Set up window resize listener for responsive grid
  const handleResize = () => {
    screenWidth.value = window.innerWidth;
  };
  
  window.addEventListener('resize', handleResize);
  
  // Clean up on unmount
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
  });
  
  // Fetch movies from API
  try {
    await moviesStore.fetchMovies();
    console.log("Movies fetched from API:", moviesStore.movies.length);
  } catch (error) {
    console.error("Failed to fetch movies:", error);
  }
  
  console.log("MoviePage mounted");
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
