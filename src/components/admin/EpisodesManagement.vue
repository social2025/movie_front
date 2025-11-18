<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold" 
          :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
        Episodes Management
      </h1>
      <button 
        @click="showAddForm = true"
        class="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add New Episode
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
              placeholder="Search episodes..."
              class="w-full pl-10 pr-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
            />
          </div>
        </div>
        


        <!-- Season Filter -->
        <select
          v-model="selectedSeason"
          class="px-4 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="themeStore.isDarkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-gray-900'">
          <option value="">All Seasons</option>
          <option v-for="season in availableSeasons" :key="season" :value="season">
            Season {{ season }}
          </option>
        </select>
      </div>
    </div>

    <!-- Episodes Table -->
    <div class="backdrop-blur-md rounded-xl shadow-lg border overflow-hidden"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      
      <!-- Loading State -->
      <div v-if="isLoading" class="p-8 text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-4"></div>
        <p :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">Loading episodes...</p>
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
                class="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all duration-200">
          Try Again
        </button>
      </div>

      <!-- Episodes List -->
      <div v-else-if="filteredEpisodes.length > 0" class="overflow-x-auto">
        <table class="w-full">
          <thead class="border-b" :class="themeStore.isDarkMode ? 'border-gray-700' : 'border-gray-200'">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Episode
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Show
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Season/Episode
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Duration
              </th>
              <th class="px-6 py-4 text-left text-sm font-medium" 
                  :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y" :class="themeStore.isDarkMode ? 'divide-gray-700' : 'divide-gray-200'">
            <tr v-for="episode in paginatedEpisodes" :key="episode.id" 
                class="hover:bg-gray-50/20 transition-colors duration-200">
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <img 
                    :src="episode.thumbnailUrl || '/moviehub.png'" 
                    :alt="episode.title"
                    class="w-16 h-10 object-cover rounded mr-4"
                    @error="handleImageError"
                  />
                  <div>
                    <div class="font-medium" 
                         :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                      {{ episode.title }}
                    </div>
                    <div class="text-sm" 
                         :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                      {{ episode.description ? episode.description.substring(0, 50) + '...' : 'No description' }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="font-medium" 
                      :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                  {{ episode.movieTitle || 'Unknown Show' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 mr-2">
                    S{{ episode.seasonNumber || 1 }}
                  </span>
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    E{{ episode.episodeNumber || 1 }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                  {{ episode.duration ? `${episode.duration} min` : 'N/A' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex space-x-2">
                  <button 
                    @click="editEpisode(episode)"
                    class="p-2 rounded-lg text-purple-600 hover:bg-purple-100 dark:hover:bg-purple-900/20 transition-all duration-200">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button 
                    @click="deleteEpisode(episode)"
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
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <p class="text-lg font-medium mb-2" :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
          No episodes found
        </p>
        <p class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-600'">
          {{ searchQuery || selectedSeason 
             ? 'Try adjusting your search or filters' 
             : 'Get started by adding your first episode' }}
        </p>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="filteredEpisodes.length > 0" 
         class="backdrop-blur-md rounded-xl p-4 shadow-lg border"
         :class="themeStore.isDarkMode 
           ? 'bg-gray-800/30 border-gray-700/50' 
           : 'bg-white/30 border-gray-200/50'">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <!-- Results info -->
        <div class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
          Showing {{ ((currentPage - 1) * itemsPerPage) + 1 }} to 
          {{ Math.min(currentPage * itemsPerPage, filteredEpisodes.length) }} of 
          {{ filteredEpisodes.length }} episodes
        </div>
        
        <!-- Pagination Controls -->
        <div class="flex items-center space-x-1">
          <!-- First Page Button -->
          <button 
            @click="currentPage = 1"
            :disabled="currentPage === 1 || totalPages <= 1"
            class="p-2 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="themeStore.isDarkMode 
              ? 'text-gray-300 hover:bg-gray-700 disabled:hover:bg-transparent' 
              : 'text-gray-700 hover:bg-gray-100 disabled:hover:bg-transparent'"
            title="First Page">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
            </svg>
          </button>
          
          <!-- Previous Button -->
          <button 
            @click="currentPage--"
            :disabled="currentPage === 1 || totalPages <= 1"
            class="px-3 py-2 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="themeStore.isDarkMode 
              ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 disabled:hover:bg-gray-700' 
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 disabled:hover:bg-white'">
            Previous
          </button>
          
          <!-- Page Numbers -->
          <div class="flex items-center space-x-1">
            <template v-for="page in visiblePages" :key="page">
              <span 
                v-if="page === '...'"
                class="px-2 py-1 text-sm" 
                :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-400'">
                ...
              </span>
              <button
                v-else
                @click="currentPage = page"
                class="px-3 py-2 text-sm rounded-lg border transition-all duration-200 min-w-[40px]"
                :class="currentPage === page 
                  ? (themeStore.isDarkMode 
                    ? 'bg-purple-600 border-purple-600 text-white' 
                    : 'bg-purple-500 border-purple-500 text-white')
                  : (themeStore.isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50')">
                {{ page }}
              </button>
            </template>
          </div>
          
          <!-- Next Button -->
          <button 
            @click="currentPage++"
            :disabled="currentPage === totalPages || totalPages <= 1"
            class="px-3 py-2 text-sm rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="themeStore.isDarkMode 
              ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 disabled:hover:bg-gray-700' 
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 disabled:hover:bg-white'">
            Next
          </button>
          
          <!-- Last Page Button -->
          <button 
            @click="currentPage = totalPages"
            :disabled="currentPage === totalPages || totalPages <= 1"
            class="p-2 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="themeStore.isDarkMode 
              ? 'text-gray-300 hover:bg-gray-700 disabled:hover:bg-transparent' 
              : 'text-gray-700 hover:bg-gray-100 disabled:hover:bg-transparent'"
            title="Last Page">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
        
        <!-- Items per page selector -->
        <div class="flex items-center space-x-2">
          <label class="text-sm" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-600'">
            Per page:
          </label>
          <select
            v-model="itemsPerPage"
            @change="currentPage = 1"
            class="px-2 py-1 text-sm rounded border transition-all duration-200"
            :class="themeStore.isDarkMode 
              ? 'bg-gray-700 border-gray-600 text-white' 
              : 'bg-white border-gray-300 text-gray-900'">
            <option :value="10">10</option>
            <option :value="20">20</option>
            <option :value="50">50</option>
            <option :value="100">100</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Add/Edit Episode Modal -->
    <div v-if="showAddForm || editingEpisode" 
         class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="backdrop-blur-md rounded-xl p-6 shadow-xl border max-w-2xl w-full max-h-[90vh] overflow-y-auto"
           :class="themeStore.isDarkMode 
             ? 'bg-gray-800/90 border-gray-700/50' 
             : 'bg-white/90 border-gray-200/50'">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold" 
              :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
            {{ editingEpisode ? 'Edit Episode' : 'Add New Episode' }}
          </h3>
          <button @click="closeForm" 
                  class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form @submit.prevent="saveEpisode" class="space-y-4">
          <!-- Movie Selection with Search -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              TV Show *
            </label>
            <div class="relative" data-movie-dropdown>
              <div class="relative">
                <input
                  v-model="movieSearchQuery"
                  type="text"
                  @focus="showMovieDropdown = true"
                  @input="filterMovies"
                  @keydown.escape="closeMovieDropdown"
                  class="w-full px-3 py-2 pr-10 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  :class="themeStore.isDarkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
                  placeholder="Search for TV shows..."
                />
                
                <!-- Clear button -->
                <button
                  v-if="movieSearchQuery"
                  @click="clearMovieSelection"
                  type="button"
                  class="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <svg class="w-4 h-4" :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              
              <!-- Dropdown for movie selection -->
              <div 
                v-if="showMovieDropdown"
                class="absolute top-full left-0 right-0 mt-1 backdrop-blur-md border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-800/90 border-gray-600/50' 
                  : 'bg-white/90 border-gray-200/50'"
              >
                <!-- Search results info -->
                <div v-if="movieSearchQuery.trim()" class="p-2 border-b" 
                     :class="themeStore.isDarkMode ? 'border-gray-600/50' : 'border-gray-200/50'">
                  <div class="text-xs font-medium" 
                       :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-600'">
                    {{ filteredTvShows.length }} TV show(s) found
                  </div>
                </div>
                
                <!-- Movie options -->
                <div v-if="filteredTvShows.length > 0" class="max-h-64 overflow-y-auto">
                  <div 
                    v-for="movie in filteredTvShows.slice(0, 15)" 
                    :key="movie.id"
                    @click="selectMovie(movie)"
                    class="flex items-center p-3 cursor-pointer transition-colors duration-200 border-b last:border-b-0"
                    :class="[
                      themeStore.isDarkMode 
                        ? 'hover:bg-gray-700/50 border-gray-700/30' 
                        : 'hover:bg-gray-100/80 border-gray-100/50',
                      formData.movieId === movie.id 
                        ? (themeStore.isDarkMode ? 'bg-purple-900/30' : 'bg-purple-100/50')
                        : ''
                    ]"
                  >
                    <img 
                      :src="movie.poster || '/moviehub.png'" 
                      :alt="movie.title"
                      class="w-12 h-16 object-cover rounded mr-3 flex-shrink-0"
                      @error="$event.target.src = '/moviehub.png'"
                    >
                    <div class="flex-1 min-w-0">
                      <div class="font-medium text-sm truncate"
                           :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                        {{ movie.title }}
                      </div>
                      <div class="text-xs mt-1 truncate"
                           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                        {{ movie.year || 'Unknown year' }} • {{ movie.genre || movie.categoryName || 'TV Show' }}
                      </div>
                    </div>
                    <div v-if="formData.movieId === movie.id" class="ml-2">
                      <svg class="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                      </svg>
                    </div>
                  </div>
                </div>
                
                <!-- No results message -->
                <div v-else-if="movieSearchQuery.trim()" class="p-4 text-center">
                  <div class="text-sm" 
                       :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                    No TV shows found for "{{ movieSearchQuery }}"
                  </div>
                  <div class="text-xs mt-1" 
                       :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-400'">
                    Try a different search term
                  </div>
                </div>
                
                <!-- Initial state - show all -->
                <div v-else-if="tvShows.length > 0" class="max-h-64 overflow-y-auto">
                  <div 
                    v-for="movie in tvShows.slice(0, 10)" 
                    :key="movie.id"
                    @click="selectMovie(movie)"
                    class="flex items-center p-3 cursor-pointer transition-colors duration-200 border-b last:border-b-0"
                    :class="[
                      themeStore.isDarkMode 
                        ? 'hover:bg-gray-700/50 border-gray-700/30' 
                        : 'hover:bg-gray-100/80 border-gray-100/50',
                      formData.movieId === movie.id 
                        ? (themeStore.isDarkMode ? 'bg-purple-900/30' : 'bg-purple-100/50')
                        : ''
                    ]"
                  >
                    <img 
                      :src="movie.poster || '/moviehub.png'" 
                      :alt="movie.title"
                      class="w-12 h-16 object-cover rounded mr-3 flex-shrink-0"
                      @error="$event.target.src = '/moviehub.png'"
                    >
                    <div class="flex-1 min-w-0">
                      <div class="font-medium text-sm truncate"
                           :class="themeStore.isDarkMode ? 'text-white' : 'text-gray-900'">
                        {{ movie.title }}
                      </div>
                      <div class="text-xs mt-1 truncate"
                           :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                        {{ movie.year || 'Unknown year' }} • {{ movie.genre || movie.categoryName || 'TV Show' }}
                      </div>
                    </div>
                    <div v-if="formData.movieId === movie.id" class="ml-2">
                      <svg class="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                      </svg>
                    </div>
                  </div>
                  
                  <div v-if="tvShows.length > 10" class="p-2 text-center border-t" 
                       :class="themeStore.isDarkMode ? 'border-gray-600/50' : 'border-gray-200/50'">
                    <div class="text-xs" 
                         :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                      Type to search through {{ tvShows.length }} TV shows
                    </div>
                  </div>
                </div>
                
                <!-- No TV shows available -->
                <div v-else class="p-4 text-center">
                  <div class="text-sm" 
                       :class="themeStore.isDarkMode ? 'text-gray-400' : 'text-gray-500'">
                    No TV shows available
                  </div>
                  <div class="text-xs mt-1" 
                       :class="themeStore.isDarkMode ? 'text-gray-500' : 'text-gray-400'">
                    Make sure movies are categorized as TV shows
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Season and Episode Numbers -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Season Number *
              </label>
              <input
                v-model="formData.seasonNumber"
                type="number"
                min="1"
                required
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
                placeholder="1"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Episode Number *
              </label>
              <input
                v-model="formData.episodeNumber"
                type="number"
                min="1"
                required
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
                placeholder="1"
              />
            </div>
          </div>

          <!-- Duration and Video URL -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Duration (minutes)
              </label>
              <input
                v-model="formData.duration"
                type="number"
                min="1"
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
                placeholder="45"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2" 
                     :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
                Video URL *
              </label>
              <input
                v-model="formData.videoUrl"
                type="url"
                required
                class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="themeStore.isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
                placeholder="https://example.com/video"
              />
            </div>
          </div>

          <!-- Thumbnail URL -->
          <div>
            <label class="block text-sm font-medium mb-2" 
                   :class="themeStore.isDarkMode ? 'text-gray-300' : 'text-gray-700'">
              Thumbnail URL
            </label>
            <input
              v-model="formData.thumbnailUrl"
              type="url"
              class="w-full px-3 py-2 rounded-lg border transition-all duration-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              :class="themeStore.isDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'"
              placeholder="https://example.com/thumbnail.jpg"
            />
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
          <button @click="saveEpisode"
                  type="button"
                  class="px-4 py-2 text-sm bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all duration-200">
            {{ editingEpisode ? 'Update' : 'Create' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useThemeStore } from '@/stores/theme'
import { adminAPI } from '@/utils/api'

const themeStore = useThemeStore()

// Reactive data
const episodes = ref([])
const tvShows = ref([])
const isLoading = ref(true)
const searchQuery = ref('')
const selectedSeason = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(20)
const showAddForm = ref(false)
const editingEpisode = ref(null)
const error = ref('')
const isDeleting = ref(false)

// Form data for add/edit
const formData = ref({
  movieId: '',
  seasonNumber: 1,
  episodeNumber: 1,
  duration: '',
  videoUrl: '',
  thumbnailUrl: ''
})

// Movie search functionality
const movieSearchQuery = ref('')
const showMovieDropdown = ref(false)
const selectedMovieTitle = ref('')
const filteredTvShows = ref([])

// Watch for search/filter changes to reset pagination
watch([searchQuery, selectedSeason, itemsPerPage], () => {
  currentPage.value = 1
})

// Computed properties
const filteredEpisodes = computed(() => {
  let filtered = episodes.value
  console.log('Starting with episodes count:', filtered.length)

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(episode => 
      episode.title?.toLowerCase().includes(query) ||
      episode.description?.toLowerCase().includes(query)
    )
    console.log('After search filter:', filtered.length)
  }



  if (selectedSeason.value) {
    filtered = filtered.filter(episode => episode.seasonNumber === parseInt(selectedSeason.value))
    console.log('After season filter:', filtered.length)
  }

  console.log('Final filtered episodes count:', filtered.length)
  return filtered
})

const paginatedEpisodes = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  const paginated = filteredEpisodes.value.slice(start, end)
  console.log(`Pagination: showing ${start + 1} to ${Math.min(end, filteredEpisodes.value.length)} of ${filteredEpisodes.value.length}`)
  console.log('Paginated episodes count:', paginated.length)
  return paginated
})

const totalPages = computed(() => {
  return Math.ceil(filteredEpisodes.value.length / itemsPerPage.value)
})

const availableSeasons = computed(() => {
  const seasons = [...new Set(episodes.value.map(ep => ep.seasonNumber).filter(Boolean))]
  return seasons.sort((a, b) => a - b)
})

const visiblePages = computed(() => {
  const pages = []
  const total = totalPages.value
  const current = currentPage.value
  
  if (total <= 7) {
    // Show all pages if total is 7 or less
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    // Always show first page
    pages.push(1)
    
    if (current <= 4) {
      // Show pages 2, 3, 4, 5, ..., last
      for (let i = 2; i <= 5; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    } else if (current >= total - 3) {
      // Show 1, ..., last-4, last-3, last-2, last-1, last
      pages.push('...')
      for (let i = total - 4; i <= total; i++) {
        pages.push(i)
      }
    } else {
      // Show 1, ..., current-1, current, current+1, ..., last
      pages.push('...')
      for (let i = current - 1; i <= current + 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    }
  }
  
  return pages
})

// Methods
const loadEpisodes = async () => {
  try {
    isLoading.value = true
    error.value = ''
    console.log('Loading episodes from admin API...')
    
    // Request all episodes with a large page size to get everything at once
    // Backend expects: page, size, sortBy, sortDir parameters
    const response = await adminAPI.episodes.getAll({
      page: 0,
      size: 1000, // Large size to get all episodes
      sortBy: 'id',
      sortDir: 'desc'
    })
    console.log('Episodes API response:', response)
    
    let episodesData = []
    
    // Handle Spring Boot Page<EpisodeDTO> response structure
    // Expected: { "status": "200", "message": "success", "data": { "content": [...], "totalElements": x, "totalPages": y } }
    if (response && response.data && response.data.content && Array.isArray(response.data.content)) {
      // Spring Boot paginated response
      episodesData = response.data.content
      console.log('Found paginated response with content array')
    } else if (Array.isArray(response)) {
      episodesData = response
    } else if (response && response.data && Array.isArray(response.data)) {
      episodesData = response.data
    } else if (response && response.data && typeof response.data === 'object') {
      // Handle other response structures
      const dataObj = response.data
      console.log('Data object structure:', Object.keys(dataObj))
      
      if (Array.isArray(dataObj.content)) {
        episodesData = dataObj.content
      } else if (Array.isArray(dataObj.episodes)) {
        episodesData = dataObj.episodes
      } else if (Array.isArray(dataObj.results)) {
        episodesData = dataObj.results
      } else if (Array.isArray(dataObj.list)) {
        episodesData = dataObj.list
      } else {
        console.log('Available properties in data object:', Object.keys(dataObj))
        console.log('Data object values:', dataObj)
        episodesData = []
      }
    } else {
      console.warn('Episodes response is not in expected format:', response)
      episodesData = []
    }
    
    console.log('Processed episodes data:', episodesData)
    console.log('Total episodes count:', episodesData.length)
    
    // Ensure each episode has the required properties
    episodes.value = episodesData.map(episode => ({
      ...episode,
      // Ensure we have these fields for the UI
      title: episode.title || `Episode ${episode.episodeNumber || 'Unknown'}`,
      description: episode.description || '',
      movieTitle: episode.movieTitle || episode.movie?.title || 'Unknown Show',
      seasonNumber: episode.seasonNumber || 1,
      episodeNumber: episode.episodeNumber || 1,
      duration: episode.duration || null,
      thumbnailUrl: episode.thumbnailUrl || episode.thumbnail || null,
      videoUrl: episode.videoUrl || episode.url || null
    }))
    
    console.log('Episodes stored in state:', episodes.value.length)
    console.log('Sample episode:', episodes.value[0])
    
  } catch (err) {
    console.error('Error loading episodes:', err)
    error.value = 'Failed to load episodes. Please check your admin permissions.'
    if (err.message.includes('401') || err.message.includes('403')) {
      error.value += ' You may need to log in again as an admin.'
    } else if (err.message.includes('500')) {
      error.value = 'Server error: The backend admin episodes endpoint may not be working properly.'
    }
    episodes.value = []
  } finally {
    isLoading.value = false
  }
}

const loadTVShows = async () => {
  try {
    console.log('Loading TV shows/movies for episodes...')
    const response = await adminAPI.movies.getAll()
    console.log('TV Shows API response:', response)
    
    let allMovies = []
    
    // Handle different response structures
    if (Array.isArray(response)) {
      allMovies = response
    } else if (response && Array.isArray(response.data)) {
      allMovies = response.data
    } else if (response && response.data && Array.isArray(response.data.content)) {
      allMovies = response.data.content
    } else if (response && response.data && response.data.movies && Array.isArray(response.data.movies)) {
      allMovies = response.data.movies
    } else if (response && response.data && typeof response.data === 'object') {
      const dataObj = response.data
      if (Array.isArray(dataObj.content)) {
        allMovies = dataObj.content
      } else if (Array.isArray(dataObj.movies)) {
        allMovies = dataObj.movies
      } else if (Array.isArray(dataObj.results)) {
        allMovies = dataObj.results
      } else if (Array.isArray(dataObj.list)) {
        allMovies = dataObj.list
      } else {
        console.log('Available properties in movies data object:', Object.keys(dataObj))
        allMovies = []
      }
    } else {
      console.warn('TV Shows response is not in expected format:', response)
      allMovies = []
    }
    
    // Filter for TV shows only - based on category structure
    tvShows.value = allMovies.filter(movie => {
      if (!movie) return false
      
      // Check various possible fields that might indicate TV shows
      const categoryIndicators = [
        // Category ID matching (TVshow category has ID: 1)
        movie.categoryId === 1,
        movie.category_id === 1,
        
        // Category name matching
        movie.categoryName === 'TVshow',
        movie.categoryName === 'TV Show',
        movie.categoryName === 'Series',
        movie.categoryName === 'TV Series',
        
        // Other possible fields
        movie.type === 'tv',
        movie.type === 'series',
        movie.genre === 'TV Show',
        movie.genre === 'Series', 
        movie.genre === 'TV Series',
        movie.category === 'TV Show',
        movie.category === 'Series',
        movie.category === 'TV Series',
        movie.category === 'TVshow'
      ]
      
      // Return true if any indicator matches
      return categoryIndicators.some(indicator => indicator === true)
    }) || []
    
    // Initialize filtered TV shows for search
    filteredTvShows.value = tvShows.value
    
    console.log('All movies loaded:', allMovies.length)
    console.log('Sample movie structure:', allMovies[0])
    console.log('Filtered TV shows:', tvShows.value.length)
    console.log('TV shows list:', tvShows.value)
    
  } catch (err) {
    console.error('Error loading TV shows:', err)
    tvShows.value = []
  }
}



const handleImageError = (event) => {
  event.target.src = '/moviehub.png'
}

// Movie search methods
const filterMovies = () => {
  const query = movieSearchQuery.value.toLowerCase().trim()
  
  if (query === '') {
    // Show all TV shows when search is empty
    filteredTvShows.value = tvShows.value
  } else {
    // Filter TV shows based on search query
    filteredTvShows.value = tvShows.value.filter(movie =>
      movie.title.toLowerCase().includes(query) ||
      (movie.genre && movie.genre.toLowerCase().includes(query)) ||
      (movie.categoryName && movie.categoryName.toLowerCase().includes(query)) ||
      (movie.year && movie.year.toString().includes(query))
    )
  }
  
  // Always show dropdown when typing
  showMovieDropdown.value = true
}

const selectMovie = (movie) => {
  formData.value.movieId = movie.id
  selectedMovieTitle.value = movie.title
  movieSearchQuery.value = movie.title
  showMovieDropdown.value = false
  console.log('Selected movie:', movie.title, 'ID:', movie.id)
}

// Clear selection
const clearMovieSelection = () => {
  formData.value.movieId = ''
  selectedMovieTitle.value = ''
  movieSearchQuery.value = ''
  filteredTvShows.value = tvShows.value
  showMovieDropdown.value = true
}

// Close dropdown when clicking outside
const closeMovieDropdown = () => {
  showMovieDropdown.value = false
  
  // If no movie is selected, clear the search
  if (!formData.value.movieId) {
    movieSearchQuery.value = ''
  } else {
    // Restore the selected movie title
    movieSearchQuery.value = selectedMovieTitle.value
  }
}

const editEpisode = (episode) => {
  editingEpisode.value = episode
  formData.value = {
    movieId: episode.movieId || '',
    seasonNumber: episode.seasonNumber || 1,
    episodeNumber: episode.episodeNumber || 1,
    duration: episode.duration || '',
    videoUrl: episode.videoUrl || '',
    thumbnailUrl: episode.thumbnailUrl || ''
  }
  
  // Set the selected movie title for display
  if (episode.movieId) {
    const selectedMovie = tvShows.value.find(movie => movie.id === episode.movieId)
    if (selectedMovie) {
      selectedMovieTitle.value = selectedMovie.title
      movieSearchQuery.value = selectedMovie.title
    }
  } else {
    selectedMovieTitle.value = ''
    movieSearchQuery.value = ''
  }
}

const deleteEpisode = async (episode) => {
  if (confirm(`Are you sure you want to delete "${episode.title}"?`)) {
    try {
      isDeleting.value = true
      await adminAPI.episodes.delete(episode.id)
      
      // Remove from local array
      const index = episodes.value.findIndex(e => e.id === episode.id)
      if (index > -1) {
        episodes.value.splice(index, 1)
      }
      
      // Show success message
      alert('Episode deleted successfully!')
    } catch (err) {
      console.error('Error deleting episode:', err)
      alert('Failed to delete episode: ' + (err.message || 'Unknown error'))
    } finally {
      isDeleting.value = false
    }
  }
}

const saveEpisode = async () => {
  try {
    if (!formData.value.movieId) {
      alert('Please select a TV show')
      return
    }
    if (!formData.value.videoUrl.trim()) {
      alert('Please enter a video URL')
      return
    }
    // Ensure correct types and defaults, and do NOT send posterUrl
    const { posterUrl, ...episodeData } = {
      ...formData.value,
      movieId: parseInt(formData.value.movieId),
      seasonNumber: formData.value.seasonNumber ? parseInt(formData.value.seasonNumber) : 1,
      episodeNumber: formData.value.episodeNumber ? parseInt(formData.value.episodeNumber) : 1,
      duration: formData.value.duration ? parseInt(formData.value.duration) : null,
      videoUrl: formData.value.videoUrl.trim(),
      thumbnailUrl: formData.value.thumbnailUrl ? formData.value.thumbnailUrl.trim() : null
    }
    if (editingEpisode.value) {
      // Update existing episode
      const response = await adminAPI.episodes.update(editingEpisode.value.id, episodeData)
      
      // Update local array
      const index = episodes.value.findIndex(e => e.id === editingEpisode.value.id)
      if (index > -1) {
        episodes.value[index] = { ...episodes.value[index], ...response.data || response }
      }
      
      alert('Episode updated successfully!')
    } else {
      // Create new episode
      const response = await adminAPI.episodes.create(episodeData)
      
      // Add to local array
      episodes.value.unshift(response.data || response)
      
      alert('Episode created successfully!')
    }
    
    closeForm()
  } catch (err) {
    console.error('Error saving episode:', err)
    if (err.response) {
      console.error('Backend response:', err.response)
    }
    alert('Failed to save episode: ' + (err.message || 'Unknown error'))
  }
}

const closeForm = () => {
  showAddForm.value = false
  editingEpisode.value = null
  formData.value = {
    movieId: '',
    seasonNumber: 1,
    episodeNumber: 1,
    duration: '',
    videoUrl: '',
    thumbnailUrl: ''
  }
  
  // Reset movie search
  selectedMovieTitle.value = ''
  movieSearchQuery.value = ''
  showMovieDropdown.value = false
}

const reloadData = async () => {
  await Promise.all([loadEpisodes(), loadTVShows()])
}

// Lifecycle
onMounted(() => {
  reloadData()
  
  // Add click outside listener for movie dropdown
  document.addEventListener('click', (event) => {
    const target = event.target
    const dropdown = document.querySelector('[data-movie-dropdown]')
    if (dropdown && !dropdown.contains(target)) {
      showMovieDropdown.value = false
    }
  })
})
</script>
